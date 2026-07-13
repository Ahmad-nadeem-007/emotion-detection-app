import { useCallback, useEffect, useRef, useState } from 'react'
import { FRAME_INTERVAL_MS, JPEG_QUALITY, WS_URL } from '../lib/config'
import type { ConnectionStatus, EmotionResult } from '../lib/types'

interface UseEmotionStream {
  status: ConnectionStatus
  result: EmotionResult | null
  fps: number
  error: string | null
  /** Size of the frame the backend processed, used to scale bounding boxes. */
  frameSize: { w: number; h: number }
  start: () => Promise<void>
  stop: () => void
}

/**
 * Captures webcam frames, streams them to the backend over WebSocket,
 * and returns the emotion predictions. The camera is mounted on `videoRef`.
 */
export function useEmotionStream(
  videoRef: React.RefObject<HTMLVideoElement | null>,
): UseEmotionStream {
  const [status, setStatus] = useState<ConnectionStatus>('idle')
  const [result, setResult] = useState<EmotionResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [fps, setFps] = useState(0)
  const [frameSize, setFrameSize] = useState({ w: 0, h: 0 })

  const wsRef = useRef<WebSocket | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const timerRef = useRef<number | null>(null)
  const busyRef = useRef(false) // true while a frame is awaiting its reply (backpressure)
  const frameCountRef = useRef(0)

  const cleanup = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    wsRef.current?.close()
    wsRef.current = null
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    busyRef.current = false
  }, [])

  const stop = useCallback(() => {
    cleanup()
    setStatus('closed')
    setResult(null)
    setFps(0)
  }, [cleanup])

  // Draw the current video frame to a canvas and send it as a JPEG data URL.
  const sendFrame = useCallback(() => {
    const ws = wsRef.current
    const video = videoRef.current
    if (!ws || ws.readyState !== WebSocket.OPEN || !video) return
    if (busyRef.current || video.videoWidth === 0) return

    const canvas = (canvasRef.current ??= document.createElement('canvas'))
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    setFrameSize({ w: video.videoWidth, h: video.videoHeight })

    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

    busyRef.current = true
    ws.send(canvas.toDataURL('image/jpeg', JPEG_QUALITY))
  }, [videoRef])

  const start = useCallback(async () => {
    setError(null)
    setStatus('connecting')
    try {
      // Request the webcam and mount it on the video element.
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
        audio: false,
      })
      streamRef.current = stream
      const video = videoRef.current
      if (video) {
        video.srcObject = stream
        await video.play().catch(() => {})
      }

      // Open the WebSocket and start sending frames on an interval.
      const ws = new WebSocket(WS_URL)
      wsRef.current = ws

      ws.onopen = () => {
        setStatus('live')
        timerRef.current = window.setInterval(sendFrame, FRAME_INTERVAL_MS)
      }

      ws.onmessage = (ev) => {
        busyRef.current = false
        frameCountRef.current += 1
        try {
          setResult(JSON.parse(ev.data) as EmotionResult)
        } catch {
          /* ignore malformed frame */
        }
      }

      ws.onerror = () => {
        setError('WebSocket error — is the backend running on port 8000?')
        setStatus('error')
      }

      ws.onclose = () => {
        if (timerRef.current) {
          clearInterval(timerRef.current)
          timerRef.current = null
        }
        setStatus((s) => (s === 'error' ? s : 'closed'))
      }
    } catch (e) {
      const msg =
        e instanceof DOMException && e.name === 'NotAllowedError'
          ? 'Camera permission denied. Allow camera access in your browser.'
          : `Could not start camera: ${(e as Error).message}`
      setError(msg)
      setStatus('error')
      cleanup()
    }
  }, [cleanup, sendFrame, videoRef])

  // Update the FPS counter once per second.
  useEffect(() => {
    const id = window.setInterval(() => {
      setFps(frameCountRef.current)
      frameCountRef.current = 0
    }, 1000)
    return () => clearInterval(id)
  }, [])

  // Tear everything down on unmount.
  useEffect(() => cleanup, [cleanup])

  return { status, result, fps, error, frameSize, start, stop }
}

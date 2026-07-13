import { useEffect, useRef } from 'react'
import type { ConnectionStatus, Prediction } from '../lib/types'
import { emotionMeta } from '../lib/emotions'

interface Props {
  videoRef: React.RefObject<HTMLVideoElement | null>
  predictions: Prediction[]
  frameSize: { w: number; h: number }
  status: ConnectionStatus
}

// Live camera feed with bounding boxes drawn over each detected face.
export function CameraView({ videoRef, predictions, frameSize, status }: Props) {
  const overlayRef = useRef<HTMLCanvasElement | null>(null)

  // Redraw boxes whenever a new prediction arrives.
  useEffect(() => {
    const canvas = overlayRef.current
    const video = videoRef.current
    if (!canvas || !video) return

    const dispW = video.clientWidth
    const dispH = video.clientHeight
    if (dispW === 0 || dispH === 0 || frameSize.w === 0) return

    canvas.width = dispW
    canvas.height = dispH
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, dispW, dispH)

    // Scale from the intrinsic frame size to the displayed element size.
    const sx = dispW / frameSize.w
    const sy = dispH / frameSize.h

    for (const p of predictions) {
      const meta = emotionMeta(p.main_emotion)
      const w = p.bbox.w * sx
      const h = p.bbox.h * sy
      const y = p.bbox.y * sy
      // The video is CSS-mirrored (selfie view), so mirror the box X to match.
      // Text is drawn on this un-mirrored canvas, so it stays readable.
      const x = dispW - p.bbox.x * sx - w

      // Box
      ctx.lineWidth = 3
      ctx.strokeStyle = meta.color
      ctx.shadowColor = meta.color
      ctx.shadowBlur = 12
      ctx.strokeRect(x, y, w, h)
      ctx.shadowBlur = 0

      // Label chip above the box
      const label = `${meta.emoji} ${meta.label}`
      ctx.font = '600 15px Inter, system-ui, sans-serif'
      const padX = 8
      const chipW = ctx.measureText(label).width + padX * 2
      const chipH = 24
      const chipY = y - chipH - 4 < 0 ? y + 4 : y - chipH - 4

      ctx.fillStyle = meta.color
      ctx.beginPath()
      ctx.roundRect(x, chipY, chipW, chipH, 6)
      ctx.fill()

      ctx.fillStyle = '#0a0a0f'
      ctx.textBaseline = 'middle'
      ctx.fillText(label, x + padX, chipY + chipH / 2 + 1)
    }
  }, [predictions, frameSize, videoRef])

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-glow">
      <video
        ref={videoRef}
        muted
        playsInline
        className="h-full w-full -scale-x-100 object-cover"
      />
      <canvas ref={overlayRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      {status !== 'live' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink-950/80 text-center">
          <div className="text-5xl">📷</div>
          <p className="max-w-xs text-sm text-slate-400">
            {status === 'connecting'
              ? 'Connecting to camera and server…'
              : 'Camera is off. Press Start below.'}
          </p>
        </div>
      )}

      {status === 'live' && (
        <div className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {predictions.length} face{predictions.length === 1 ? '' : 's'} detected
        </div>
      )}
    </div>
  )
}

import { useRef } from 'react'
import { useEmotionStream } from './hooks/useEmotionStream'
import { CameraView } from './components/CameraView'
import { EmotionBars } from './components/EmotionBars'
import { StatusPill } from './components/StatusPill'
import { emotionMeta } from './lib/emotions'

function App() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const { status, result, fps, error, frameSize, start, stop } = useEmotionStream(videoRef)

  const isLive = status === 'live'
  const predictions = result?.predictions ?? []

  // Show analytics for the first detected face.
  const primary = predictions[0]
  const mainEmotion = primary?.main_emotion ?? null
  const scores = primary?.all_scores ?? null
  const meta = mainEmotion ? emotionMeta(mainEmotion) : null

  return (
    <div className="mx-auto flex min-h-full max-w-6xl flex-col px-4 py-6 sm:px-6 lg:py-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand/20 text-2xl shadow-glow">
            🧠
          </div>
          <div>
            <h1 className="text-xl font-bold text-white sm:text-2xl">Emotion&nbsp;Vision</h1>
            <p className="text-xs text-slate-400 sm:text-sm">Real-time facial emotion detection</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <StatusPill status={status} />
          {isLive && (
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300">
              {fps} fps
            </span>
          )}
        </div>
      </header>

      {error && (
        <div className="mb-6 animate-fade-up rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          ⚠️ {error}
        </div>
      )}

      <div className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-4">
          <CameraView
            videoRef={videoRef}
            predictions={predictions}
            frameSize={frameSize}
            status={status}
          />
          {!isLive ? (
            <button
              onClick={start}
              disabled={status === 'connecting'}
              className="rounded-xl bg-brand px-5 py-3 font-semibold text-white shadow-glow transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'connecting' ? 'Connecting…' : '▶  Start Detection'}
            </button>
          ) : (
            <button
              onClick={stop}
              className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              ■  Stop
            </button>
          )}
        </div>

        <div className="flex flex-col gap-6">
          <div className="card animate-fade-up p-6">
            <p className="mb-1 text-xs uppercase tracking-wider text-slate-500">Dominant Emotion</p>
            {meta ? (
              <div className="flex items-center gap-4">
                <span className="text-6xl leading-none">{meta.emoji}</span>
                <div>
                  <div className="text-3xl font-bold" style={{ color: meta.color }}>
                    {meta.label}
                  </div>
                  <div className="font-mono text-sm text-slate-400">
                    {(scores?.[mainEmotion!] ?? 0).toFixed(1)}% confidence
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-4 text-slate-500">
                <span className="text-6xl leading-none opacity-40">🙂</span>
                <p className="text-sm">
                  {isLive ? 'No face detected — move into the frame.' : 'Start detection to begin.'}
                </p>
              </div>
            )}
          </div>

          <div className="card flex-1 p-6">
            <p className="mb-4 text-xs uppercase tracking-wider text-slate-500">All Emotions</p>
            <EmotionBars scores={scores} mainEmotion={mainEmotion} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

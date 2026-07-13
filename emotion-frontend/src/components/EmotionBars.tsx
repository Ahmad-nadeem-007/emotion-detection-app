import { EMOTION_ORDER, emotionMeta } from '../lib/emotions'

interface Props {
  scores: Record<string, number> | null
  mainEmotion: string | null
}

// A live percentage bar for each emotion.
export function EmotionBars({ scores, mainEmotion }: Props) {
  return (
    <div className="space-y-3">
      {EMOTION_ORDER.map((label) => {
        const meta = emotionMeta(label)
        const value = scores?.[label] ?? 0
        const isMain = mainEmotion === label
        return (
          <div key={label} className="group">
            <div className="mb-1 flex items-center justify-between text-sm">
              <span
                className={`flex items-center gap-2 ${
                  isMain ? 'font-semibold text-white' : 'text-slate-400'
                }`}
              >
                <span className="text-base">{meta.emoji}</span>
                {meta.label}
              </span>
              <span
                className="font-mono tabular-nums"
                style={{ color: value > 1 ? meta.color : '#475569' }}
              >
                {value.toFixed(1)}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
              <div
                className="h-full rounded-full transition-all duration-300 ease-out"
                style={{
                  width: `${Math.min(value, 100)}%`,
                  backgroundColor: meta.color,
                  boxShadow: isMain ? `0 0 12px ${meta.color}` : 'none',
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

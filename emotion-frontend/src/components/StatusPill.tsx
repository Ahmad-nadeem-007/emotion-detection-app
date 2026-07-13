import type { ConnectionStatus } from '../lib/types'

const MAP: Record<ConnectionStatus, { dot: string; text: string; label: string }> = {
  idle: { dot: 'bg-slate-500', text: 'text-slate-400', label: 'Idle' },
  connecting: { dot: 'bg-amber-400 animate-pulse-soft', text: 'text-amber-300', label: 'Connecting' },
  live: { dot: 'bg-emerald-400 animate-pulse-soft', text: 'text-emerald-300', label: 'Live' },
  closed: { dot: 'bg-slate-500', text: 'text-slate-400', label: 'Stopped' },
  error: { dot: 'bg-red-500', text: 'text-red-400', label: 'Error' },
}

export function StatusPill({ status }: { status: ConnectionStatus }) {
  const s = MAP[status]
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium ${s.text}`}
    >
      <span className={`h-2 w-2 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  )
}

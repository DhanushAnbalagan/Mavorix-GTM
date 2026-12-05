import { cn } from '@/lib/utils'
import type { AgentStatus } from '@/lib/data'

const tone: Record<AgentStatus, string> = {
  Running: 'text-primary',
  Idle: 'text-muted-foreground',
  Degraded: 'text-warning',
  Paused: 'text-info',
}

export function AgentStatusBadge({ status }: { status: AgentStatus }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-[11px] font-medium', tone[status])}>
      <span className={cn('size-1.5 rounded-full bg-current', status === 'Running' && 'animate-pulse')} />
      {status}
    </span>
  )
}

import Link from 'next/link'
import { agents } from '@/lib/data'
import { Panel } from '@/components/shared/primitives'
import { AgentStatusBadge } from '@/components/agents/agent-status'

export function AgentActivity() {
  const recent = agents
    .flatMap((a) => a.history.slice(0, 1).map((h) => ({ ...h, agent: a })))
    .slice(0, 6)

  return (
    <Panel
      title="Agent activity"
      description="Latest executions"
      actions={
        <Link href="/agents" className="text-xs text-muted-foreground hover:text-foreground">
          Control center
        </Link>
      }
      bodyClassName="p-0"
    >
      <ul className="divide-y divide-border">
        {recent.map((r) => (
          <li key={r.id} className="flex flex-col gap-1.5 px-4 py-3">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-[13px] font-medium">{r.agent.name.replace(' Agent', '')}</span>
              <AgentStatusBadge status={r.agent.status} />
            </div>
            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
              <span className="truncate">{r.task}</span>
              <span className="shrink-0 font-mono text-[10px]">
                {r.time} · {r.duration}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  )
}

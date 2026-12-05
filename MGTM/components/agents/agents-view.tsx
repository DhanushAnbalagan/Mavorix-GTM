'use client'

import { useState } from 'react'
import { CircleAlert, CircleCheck, CircleX, Pause, Play, RotateCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { agents as initialAgents, type Agent } from '@/lib/data'
import { Panel } from '@/components/shared/primitives'
import { AgentStatusBadge } from './agent-status'
import { cn } from '@/lib/utils'

const RESULT_ICON = {
  Success: <CircleCheck className="size-3.5 text-primary" aria-label="Success" />,
  Warning: <CircleAlert className="size-3.5 text-warning" aria-label="Warning" />,
  Failed: <CircleX className="size-3.5 text-destructive" aria-label="Failed" />,
}

export function AgentsView() {
  const [agents, setAgents] = useState<Agent[]>(initialAgents)
  const [activeId, setActiveId] = useState(initialAgents[0].id)
  const active = agents.find((a) => a.id === activeId)!

  const toggle = (id: string) =>
    setAgents((list) =>
      list.map((a) => (a.id === id ? { ...a, status: a.status === 'Paused' ? 'Running' : 'Paused' } : a)),
    )

  const totals = {
    running: agents.filter((a) => a.status === 'Running').length,
    tasks: agents.reduce((s, a) => s + a.tasksCompleted, 0),
    errors: agents.reduce((s, a) => s + a.errorCount, 0),
    queue: agents.reduce((s, a) => s + a.queue, 0),
  }

  return (
    <div className="flex flex-col gap-6">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
        {[
          ['Agents running', `${totals.running} / ${agents.length}`],
          ['Tasks completed (30d)', totals.tasks.toLocaleString('de-DE')],
          ['Errors (30d)', totals.errors],
          ['Queued tasks', totals.queue],
        ].map(([l, v]) => (
          <div key={l} className="flex flex-col gap-1 bg-card p-4">
            <dt className="text-xs text-muted-foreground">{l}</dt>
            <dd className="text-xl font-semibold tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
        <ul className="grid gap-3 md:grid-cols-2">
          {agents.map((a) => (
            <li key={a.id}>
              <article
                className={cn(
                  'flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-4 transition-colors',
                  a.id === activeId && 'border-primary/50',
                )}
              >
                <header className="flex items-start justify-between gap-3">
                  <button onClick={() => setActiveId(a.id)} className="flex flex-col gap-1 text-left">
                    <span className="text-[13px] font-medium hover:underline">{a.name}</span>
                    <AgentStatusBadge status={a.status} />
                  </button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => toggle(a.id)}
                    aria-label={a.status === 'Paused' ? `Resume ${a.name}` : `Pause ${a.name}`}
                  >
                    {a.status === 'Paused' ? <Play /> : <Pause />}
                  </Button>
                </header>
                <p className="text-xs leading-relaxed text-muted-foreground">{a.description}</p>
                <dl className="mt-auto grid grid-cols-4 gap-2 border-t border-border pt-3">
                  <div className="flex flex-col">
                    <dt className="text-[10px] text-muted-foreground">Last run</dt>
                    <dd className="text-xs whitespace-nowrap">{a.lastExecution}</dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="text-[10px] text-muted-foreground">Tasks</dt>
                    <dd className="font-mono text-xs tabular-nums">{a.tasksCompleted.toLocaleString('de-DE')}</dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="text-[10px] text-muted-foreground">Errors</dt>
                    <dd className={cn('font-mono text-xs tabular-nums', a.errorCount > 10 && 'text-warning')}>{a.errorCount}</dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="text-[10px] text-muted-foreground">Success</dt>
                    <dd className="font-mono text-xs tabular-nums">{a.successRate}%</dd>
                  </div>
                </dl>
              </article>
            </li>
          ))}
        </ul>

        <Panel
          title={active.name}
          description="Execution history"
          className="self-start lg:sticky lg:top-20"
          bodyClassName="p-0"
          actions={
            <Button variant="outline" size="sm" disabled={active.status === 'Paused'}>
              <RotateCw />
              Run now
            </Button>
          }
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3 text-xs">
            <AgentStatusBadge status={active.status} />
            <span className="text-muted-foreground">
              Queue <span className="font-mono text-foreground">{active.queue}</span>
            </span>
          </div>
          <ol className="divide-y divide-border">
            {active.history.map((r) => (
              <li key={r.id} className="flex items-center gap-3 px-4 py-2.5">
                {RESULT_ICON[r.result]}
                <span className="flex-1 truncate text-[13px]">{r.task}</span>
                <span className="font-mono text-[11px] text-muted-foreground">{r.duration}</span>
                <span className="w-10 text-right font-mono text-[11px] text-muted-foreground">{r.time}</span>
              </li>
            ))}
          </ol>
        </Panel>
      </div>
    </div>
  )
}

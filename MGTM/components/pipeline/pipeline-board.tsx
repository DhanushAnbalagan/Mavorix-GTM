'use client'

import { useState } from 'react'
import { CalendarClock } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PIPELINE_STAGES, companyById, formatEuro, leads as initialLeads, offerById, type Lead, type PipelineStage } from '@/lib/data'
import { CompanyAvatar, CountryTag, ScoreBar } from '@/components/shared/primitives'
import { cn } from '@/lib/utils'

export function PipelineBoard() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads)
  const [activeId, setActiveId] = useState<string | null>(null)
  const active = leads.find((l) => l.id === activeId)
  const activeCompany = active && companyById(active.companyId)

  const moveTo = (id: string, stage: PipelineStage) =>
    setLeads((ls) =>
      ls.map((l) =>
        l.id === id ? { ...l, stage, activity: [{ date: 'Just now', text: `Moved to ${stage}` }, ...l.activity] } : l,
      ),
    )

  return (
    <>
      <div className="-mx-4 overflow-x-auto px-4 pb-2 md:-mx-6 md:px-6">
        <div className="flex min-w-max gap-3">
          {PIPELINE_STAGES.map((stage) => {
            const col = leads.filter((l) => l.stage === stage)
            const total = col.reduce((s, l) => s + l.value, 0)
            return (
              <section key={stage} aria-label={stage} className="flex w-64 shrink-0 flex-col gap-2">
                <header className="flex items-center justify-between px-1">
                  <h2 className={cn('text-xs font-medium', stage === 'Won' && 'text-primary', stage === 'Lost' && 'text-muted-foreground')}>
                    {stage} <span className="ml-1 font-mono text-muted-foreground">{col.length}</span>
                  </h2>
                  <span className="font-mono text-[11px] text-muted-foreground">{total ? formatEuro(total) : '—'}</span>
                </header>
                <div className="flex min-h-40 flex-col gap-2 rounded-xl border border-border bg-card/50 p-2">
                  {col.map((l) => {
                    const c = companyById(l.companyId)!
                    return (
                      <button
                        key={l.id}
                        onClick={() => setActiveId(l.id)}
                        className="flex flex-col gap-2.5 rounded-lg border border-border bg-card p-3 text-left transition-colors hover:border-primary/40"
                      >
                        <span className="flex items-center gap-2">
                          <CompanyAvatar name={c.name} size="sm" />
                          <span className="truncate text-[13px] font-medium">{c.name}</span>
                        </span>
                        <span className="flex items-center justify-between text-xs">
                          <span className="font-mono tabular-nums">{formatEuro(l.value)}</span>
                          <span className="flex size-5 items-center justify-center rounded-full bg-elevated font-mono text-[9px]">
                            {l.owner}
                          </span>
                        </span>
                        <span className="flex items-center gap-1.5 border-t border-border pt-2 text-[11px] text-muted-foreground">
                          <CalendarClock className="size-3 shrink-0" />
                          <span className="truncate">{l.nextTask}</span>
                          <span className={cn('ml-auto shrink-0', l.due === 'Today' && 'text-warning')}>{l.due}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </section>
            )
          })}
        </div>
      </div>

      <Sheet open={!!active} onOpenChange={(o) => !o && setActiveId(null)}>
        <SheetContent className="w-full gap-0 sm:max-w-md">
          {active && activeCompany && (
            <>
              <SheetHeader className="border-b border-border">
                <div className="flex items-center gap-3">
                  <CompanyAvatar name={activeCompany.name} size="lg" />
                  <div className="flex flex-col gap-1">
                    <SheetTitle>{activeCompany.name}</SheetTitle>
                    <SheetDescription className="flex items-center gap-1.5">
                      <CountryTag country={activeCompany.country} /> {offerById(activeCompany.offerId)?.name}
                    </SheetDescription>
                  </div>
                </div>
              </SheetHeader>
              <div className="flex flex-col gap-6 overflow-y-auto p-4">
                <dl className="grid grid-cols-2 gap-4 text-[13px]">
                  <div className="flex flex-col gap-1">
                    <dt className="text-[11px] text-muted-foreground">Deal value</dt>
                    <dd className="font-mono">{formatEuro(active.value)}</dd>
                  </div>
                  <div className="flex flex-col gap-1">
                    <dt className="text-[11px] text-muted-foreground">ICP score</dt>
                    <dd>
                      <ScoreBar score={activeCompany.icpScore} />
                    </dd>
                  </div>
                </dl>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] text-muted-foreground">Stage</span>
                  <Select value={active.stage} onValueChange={(v) => v && moveTo(active.id, v as PipelineStage)}>
                    <SelectTrigger className="w-full" aria-label="Stage">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PIPELINE_STAGES.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-1.5 rounded-lg border border-border bg-background/40 p-3">
                  <span className="text-[11px] text-muted-foreground">Next task · due {active.due}</span>
                  <span className="text-[13px]">{active.nextTask}</span>
                </div>
                <div className="flex flex-col gap-3">
                  <span className="text-[11px] text-muted-foreground">Activity</span>
                  <ol className="flex flex-col gap-3 border-l border-border pl-4">
                    {active.activity.map((a, i) => (
                      <li key={`${a.date}-${i}`} className="relative flex flex-col gap-0.5">
                        <span className="absolute top-1.5 -left-[21px] size-2 rounded-full border-2 border-card bg-primary" />
                        <span className="text-[13px]">{a.text}</span>
                        <span className="font-mono text-[10px] text-muted-foreground">{a.date}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  )
}

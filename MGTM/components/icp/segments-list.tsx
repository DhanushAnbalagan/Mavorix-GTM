'use client'

import { useState } from 'react'
import { offerById, segments } from '@/lib/data'
import { Chip, Panel } from '@/components/shared/primitives'
import { cn } from '@/lib/utils'

export function SegmentsList() {
  const [industry, setIndustry] = useState<'all' | 'Construction' | 'Manufacturing'>('all')
  const rows = segments.filter((s) => industry === 'all' || s.industry === industry)

  return (
    <Panel
      title="Ideal customer segments"
      description="Clusters the ICP Scoring Agent has identified from closed-won patterns"
      bodyClassName="p-0"
      actions={
        <div role="group" aria-label="Industry" className="flex rounded-md border border-border p-0.5 text-[11px]">
          {(['all', 'Construction', 'Manufacturing'] as const).map((v) => (
            <button
              key={v}
              onClick={() => setIndustry(v)}
              aria-pressed={industry === v}
              className={cn('rounded px-2 py-1 text-muted-foreground', industry === v && 'bg-elevated text-foreground')}
            >
              {v === 'all' ? 'All' : v}
            </button>
          ))}
        </div>
      }
    >
      <ul className="divide-y divide-border">
        {rows.map((s) => (
          <li key={s.id} className="grid gap-3 px-4 py-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[13px] font-medium">{s.name}</span>
                <Chip>{s.industry}</Chip>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">{s.description}</p>
            </div>
            <dl className="grid grid-cols-4 gap-6 text-right">
              <div className="flex flex-col">
                <dt className="text-[10px] text-muted-foreground">Companies</dt>
                <dd className="font-mono text-sm tabular-nums">{s.companies}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-[10px] text-muted-foreground">Avg ICP</dt>
                <dd className="font-mono text-sm tabular-nums">{s.avgIcp}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-[10px] text-muted-foreground">High intent</dt>
                <dd className="font-mono text-sm tabular-nums text-primary">{s.highIntent}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-[10px] text-muted-foreground">Offer</dt>
                <dd className="whitespace-nowrap text-xs">{offerById(s.offerId)?.name}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </Panel>
  )
}

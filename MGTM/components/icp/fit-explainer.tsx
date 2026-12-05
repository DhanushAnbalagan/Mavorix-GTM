'use client'

import { useState } from 'react'
import { Check, Sparkles } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { companies, companyById, offerById } from '@/lib/data'
import { CompanyAvatar, CountryTag, Panel } from '@/components/shared/primitives'

const FACTORS = [
  { key: 'industryFit', label: 'Industry fit', weight: 25 },
  { key: 'sizeFit', label: 'Company size', weight: 20 },
  { key: 'signalStrength', label: 'Signal strength', weight: 30 },
  { key: 'techMaturity', label: 'Digital maturity gap', weight: 15 },
  { key: 'regionFit', label: 'Region fit', weight: 10 },
] as const

export function FitExplainer() {
  const [id, setId] = useState(companies[0].id)
  const c = companyById(id)!
  const offer = offerById(c.offerId)!

  return (
    <Panel
      title={
        <span className="flex items-center gap-2">
          <Sparkles className="size-3.5 text-primary" />
          Why is this company qualified?
        </span>
      }
      description="Explainable scoring — every point is traceable to a factor and its evidence"
      actions={
        <Select value={id} onValueChange={(v) => v && setId(v)}>
          <SelectTrigger size="sm" className="w-56" aria-label="Select company">
            <SelectValue>{(v: string) => companyById(v)?.name}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {companies.map((co) => (
              <SelectItem key={co.id} value={co.id}>
                {co.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-4 rounded-lg border border-border bg-background/40 p-4">
          <div className="flex items-center gap-3">
            <CompanyAvatar name={c.name} size="lg" />
            <div className="flex min-w-0 flex-col gap-1">
              <span className="truncate text-sm font-medium">{c.name}</span>
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <CountryTag country={c.country} /> {c.subIndustry}
              </span>
            </div>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-5xl font-semibold tracking-tight text-primary tabular-nums">{c.icpScore}</span>
            <span className="pb-1.5 text-xs text-muted-foreground">/ 100 ICP</span>
          </div>
          <div className="flex flex-col gap-1 border-t border-border pt-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Recommended offer</span>
            <span className="text-[13px] font-medium">{offer.name}</span>
            <span className="font-mono text-xs text-muted-foreground">{offer.priceBand}</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-medium text-muted-foreground">Factor breakdown</span>
          {FACTORS.map((f) => {
            const v = c.icp[f.key]
            return (
              <div key={f.key} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span>
                    {f.label} <span className="text-muted-foreground">· {f.weight}% weight</span>
                  </span>
                  <span className="font-mono tabular-nums">{v}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-elevated">
                  <div
                    className={v >= 80 ? 'h-full rounded-full bg-primary' : 'h-full rounded-full bg-info'}
                    style={{ width: `${v}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-medium text-muted-foreground">AI reasoning</span>
          <ul className="flex flex-col gap-2.5">
            {c.reasoning.map((r) => (
              <li key={r} className="flex gap-2 text-[13px] leading-relaxed">
                <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
                <span className="text-pretty">{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Panel>
  )
}

'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { companies, formatEuro, offers } from '@/lib/data'
import { Chip, CompanyAvatar, CountryTag, Panel, ScoreBar } from '@/components/shared/primitives'
import { CompanyProfileSheet } from '@/components/companies/company-profile-sheet'
import { cn } from '@/lib/utils'

export function OffersView() {
  const [offerId, setOfferId] = useState(offers[0].id)
  const [selected, setSelected] = useState<string | null>(null)
  const offer = offers.find((o) => o.id === offerId)!
  const matched = companies.filter((c) => c.offerId === offerId).sort((a, b) => b.icpScore - a.icpScore)

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
      <div className="flex flex-col gap-2" role="listbox" aria-label="Offers">
        {offers.map((o) => {
          const count = companies.filter((c) => c.offerId === o.id).length
          const active = o.id === offerId
          return (
            <button
              key={o.id}
              role="option"
              aria-selected={active}
              onClick={() => setOfferId(o.id)}
              className={cn(
                'flex flex-col gap-2 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/30',
                active && 'border-primary/50 bg-primary/5',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium">{o.name}</span>
                <span className="font-mono text-[11px] text-muted-foreground">{count} matched</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <Chip>{o.category}</Chip>
                <Chip>{o.industry === 'Both' ? 'Construction + Manufacturing' : o.industry}</Chip>
              </div>
              <span className="font-mono text-xs text-primary">{o.priceBand}</span>
            </button>
          )
        })}
      </div>

      <div className="flex min-w-0 flex-col gap-6">
        <Panel title={offer.name} description={offer.description}>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-muted-foreground">Price band recommendation</span>
              <span className="text-lg font-semibold tabular-nums">{offer.priceBand}</span>
              <span className="text-xs text-muted-foreground">Avg. deal {formatEuro(offer.avgDeal)}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-muted-foreground">Addressable pipeline</span>
              <span className="text-lg font-semibold tabular-nums">{formatEuro(offer.avgDeal * matched.length)}</span>
              <span className="text-xs text-muted-foreground">{matched.length} matched companies × avg. deal</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[11px] text-muted-foreground">Fit drivers</span>
              <ul className="flex flex-col gap-1.5">
                {offer.fitDrivers.map((d) => (
                  <li key={d} className="flex items-center gap-2 text-[13px]">
                    <Check className="size-3.5 text-primary" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Panel>

        <Panel title="Matched companies" description="Ranked by ICP score — click for the full profile" bodyClassName="p-0">
          <ul className="divide-y divide-border">
            {matched.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => setSelected(c.id)}
                  className="grid w-full gap-3 px-4 py-3 text-left transition-colors hover:bg-accent/50 md:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)_120px] md:items-center"
                >
                  <span className="flex items-center gap-2.5">
                    <CompanyAvatar name={c.name} size="sm" />
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate text-[13px] font-medium">{c.name}</span>
                      <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <CountryTag country={c.country} />
                        {c.subIndustry}
                      </span>
                    </span>
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground text-pretty">{c.reasoning[0]}</span>
                  <ScoreBar score={c.icpScore} />
                </button>
              </li>
            ))}
            {matched.length === 0 && (
              <li className="px-4 py-10 text-center text-sm text-muted-foreground">No companies currently matched.</li>
            )}
          </ul>
        </Panel>
      </div>
      <CompanyProfileSheet companyId={selected} onOpenChange={(o) => !o && setSelected(null)} />
    </div>
  )
}

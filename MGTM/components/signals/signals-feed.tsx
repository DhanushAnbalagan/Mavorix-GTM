'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Bookmark, BookmarkCheck, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { COUNTRY_LABEL, companyById, signals, type SignalType } from '@/lib/data'
import { CompanyAvatar, CountryTag, IntentBadge, Chip } from '@/components/shared/primitives'
import { FilterSelect } from '@/components/shared/filter-select'
import { CompanyProfileSheet } from '@/components/companies/company-profile-sheet'
import { cn } from '@/lib/utils'

const TYPES: SignalType[] = [
  'Tender awarded',
  'Hiring activity',
  'Company expansion',
  'New construction project',
  'Operational change',
  'Digital transformation',
]

export function SignalsFeed() {
  const [type, setType] = useState<string>('all')
  const [country, setCountry] = useState('all')
  const [relevance, setRelevance] = useState('all')
  const [sort, setSort] = useState<'newest' | 'confidence'>('newest')
  const [saved, setSaved] = useState<Set<string>>(new Set())
  const [selected, setSelected] = useState<string | null>(null)

  const counts = useMemo(
    () => Object.fromEntries(TYPES.map((t) => [t, signals.filter((s) => s.type === t).length])),
    [],
  )

  const rows = useMemo(
    () =>
      signals
        .filter((s) => {
          const c = companyById(s.companyId)
          return (
            (type === 'all' || s.type === type) &&
            (country === 'all' || c?.country === country) &&
            (relevance === 'all' || s.relevance === relevance)
          )
        })
        .sort((a, b) => (sort === 'newest' ? a.detectedDaysAgo - b.detectedDaysAgo : b.confidence - a.confidence)),
    [type, country, relevance, sort],
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Signal type">
        {(['all', ...TYPES] as const).map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            aria-pressed={type === t}
            className={cn(
              'inline-flex h-7 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs text-muted-foreground transition-colors hover:text-foreground',
              type === t && 'border-primary/40 bg-primary/10 text-foreground',
            )}
          >
            {t === 'all' ? 'All signals' : t}
            <span className="font-mono text-[10px] text-muted-foreground">{t === 'all' ? signals.length : counts[t]}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <FilterSelect
          label="Country"
          value={country}
          onChange={setCountry}
          options={(['DE', 'AT', 'CH'] as const).map((c) => ({ value: c, label: COUNTRY_LABEL[c] }))}
        />
        <FilterSelect
          label="Relevance"
          value={relevance}
          onChange={setRelevance}
          options={['High', 'Medium', 'Low'].map((v) => ({ value: v, label: v }))}
        />
        <div role="group" aria-label="Sort" className="ml-auto flex rounded-md border border-border bg-card p-0.5 text-xs">
          {(
            [
              ['newest', 'Newest'],
              ['confidence', 'Confidence'],
            ] as const
          ).map(([v, l]) => (
            <button
              key={v}
              onClick={() => setSort(v)}
              aria-pressed={sort === v}
              className={cn('rounded px-2.5 py-1 text-muted-foreground', sort === v && 'bg-elevated text-foreground')}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        {rows.map((s) => {
          const c = companyById(s.companyId)!
          const isSaved = saved.has(s.id)
          return (
            <article key={s.id} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4">
              <header className="flex items-start gap-3">
                <CompanyAvatar name={c.name} />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <button onClick={() => setSelected(c.id)} className="w-fit truncate text-left text-[13px] font-medium hover:underline">
                    {c.name}
                  </button>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <CountryTag country={c.country} />
                    <Chip>{s.type}</Chip>
                    <span className="font-mono text-[10px] text-muted-foreground">{s.detectedAt}</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={isSaved ? 'Remove from watchlist' : 'Save to watchlist'}
                  aria-pressed={isSaved}
                  onClick={() =>
                    setSaved((prev) => {
                      const next = new Set(prev)
                      if (next.has(s.id)) next.delete(s.id)
                      else next.add(s.id)
                      return next
                    })
                  }
                >
                  {isSaved ? <BookmarkCheck className="text-primary" /> : <Bookmark />}
                </Button>
              </header>

              <div className="flex flex-col gap-1.5">
                <h3 className="text-[15px] font-medium leading-snug text-balance">{s.title}</h3>
                <p className="text-[13px] leading-relaxed text-muted-foreground text-pretty">{s.summary}</p>
              </div>

              <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-border bg-border text-xs">
                <div className="flex flex-col gap-1.5 bg-background/40 p-2.5">
                  <dt className="text-[11px] text-muted-foreground">Confidence</dt>
                  <dd className="flex items-center gap-2">
                    <span className="font-mono tabular-nums">{s.confidence}%</span>
                    <span className="h-1 flex-1 overflow-hidden rounded-full bg-elevated">
                      <span className="block h-full rounded-full bg-primary" style={{ width: `${s.confidence}%` }} />
                    </span>
                  </dd>
                </div>
                <div className="flex flex-col gap-1.5 bg-background/40 p-2.5">
                  <dt className="text-[11px] text-muted-foreground">Business relevance</dt>
                  <dd>
                    <IntentBadge intent={s.relevance} label={s.relevance} />
                  </dd>
                </div>
                <div className="flex min-w-0 flex-col gap-1.5 bg-background/40 p-2.5">
                  <dt className="text-[11px] text-muted-foreground">Source evidence</dt>
                  <dd>
                    <a
                      href={s.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex max-w-full items-center gap-1 text-info hover:underline"
                    >
                      <ExternalLink className="size-3 shrink-0" />
                      <span className="truncate">{s.sourceLabel}</span>
                      <span className="sr-only">(opens in new tab)</span>
                    </a>
                  </dd>
                </div>
              </dl>

              <footer className="mt-auto flex items-center justify-between gap-3 rounded-lg bg-elevated/60 px-3 py-2">
                <div className="flex min-w-0 flex-col">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Suggested next action</span>
                  <span className="truncate text-[13px]">{s.nextAction}</span>
                </div>
                <Button size="sm" variant="outline" render={<Link href={`/outreach?company=${c.id}`} />}>
                  Act
                  <ArrowRight />
                </Button>
              </footer>
            </article>
          )
        })}
        {rows.length === 0 && (
          <p className="col-span-full rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
            No signals match these filters.
          </p>
        )}
      </div>

      <CompanyProfileSheet companyId={selected} onOpenChange={(o) => !o && setSelected(null)} />
    </div>
  )
}

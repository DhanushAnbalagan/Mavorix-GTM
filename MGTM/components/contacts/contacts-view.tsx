'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { PenLine, Search, ShieldAlert, ShieldCheck, ShieldX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { companyById, contacts, type Eligibility } from '@/lib/data'
import { Chip, CountryTag } from '@/components/shared/primitives'
import { FilterSelect } from '@/components/shared/filter-select'
import { cn } from '@/lib/utils'

const ELIGIBILITY = {
  Eligible: { icon: ShieldCheck, className: 'text-primary border-primary/30 bg-primary/10' },
  Restricted: { icon: ShieldAlert, className: 'text-warning border-warning/30 bg-warning/10' },
  'Do not contact': { icon: ShieldX, className: 'text-destructive border-destructive/30 bg-destructive/10' },
} satisfies Record<Eligibility, { icon: typeof ShieldCheck; className: string }>

export function EligibilityBadge({ eligibility }: { eligibility: Eligibility }) {
  const { icon: Icon, className } = ELIGIBILITY[eligibility]
  return (
    <span className={cn('inline-flex h-5 items-center gap-1 rounded border px-1.5 text-[11px] font-medium', className)}>
      <Icon className="size-3" />
      {eligibility}
    </span>
  )
}

export function ContactsView() {
  const [query, setQuery] = useState('')
  const [relevance, setRelevance] = useState('all')
  const [eligibility, setEligibility] = useState('all')
  const [activeId, setActiveId] = useState(contacts[0].id)

  const rows = useMemo(() => {
    const q = query.toLowerCase()
    return contacts.filter((c) => {
      const co = companyById(c.companyId)
      return (
        (!q || `${c.name} ${c.title} ${co?.name} ${c.department}`.toLowerCase().includes(q)) &&
        (relevance === 'all' || c.relevance === relevance) &&
        (eligibility === 'all' || c.eligibility === eligibility)
      )
    })
  }, [query, relevance, eligibility])

  const active = contacts.find((c) => c.id === activeId)!
  const activeCompany = companyById(active.companyId)!

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-56 flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <label htmlFor="contact-search" className="sr-only">
              Search decision makers
            </label>
            <input
              id="contact-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search people, titles, companies…"
              className="h-8 w-full rounded-md border border-border bg-card pl-8 text-[13px] placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none"
            />
          </div>
          <FilterSelect
            label="Relevance"
            value={relevance}
            onChange={setRelevance}
            options={['Economic buyer', 'Champion', 'Technical evaluator', 'Influencer'].map((v) => ({ value: v, label: v }))}
          />
          <FilterSelect
            label="Eligibility"
            value={eligibility}
            onChange={setEligibility}
            options={['Eligible', 'Restricted', 'Do not contact'].map((v) => ({ value: v, label: v }))}
          />
        </div>

        <ul className="flex flex-col overflow-hidden rounded-xl border border-border bg-card divide-y divide-border">
          {rows.map((c) => {
            const co = companyById(c.companyId)!
            return (
              <li key={c.id}>
                <button
                  onClick={() => setActiveId(c.id)}
                  aria-current={c.id === activeId}
                  className={cn(
                    'grid w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-accent/50 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto_auto]',
                    c.id === activeId && 'bg-accent/60',
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-elevated font-mono text-[11px]">
                      {c.initials}
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate text-[13px] font-medium">{c.name}</span>
                      <span className="truncate text-xs text-muted-foreground">{c.title}</span>
                    </span>
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-[13px]">{co.name}</span>
                    <span className="text-[11px] text-muted-foreground">{c.department}</span>
                  </span>
                  <Chip>{c.relevance}</Chip>
                  <EligibilityBadge eligibility={c.eligibility} />
                </button>
              </li>
            )
          })}
          {rows.length === 0 && <li className="px-4 py-12 text-center text-sm text-muted-foreground">No people match.</li>}
        </ul>
      </div>

      <aside className="flex flex-col gap-5 self-start rounded-xl border border-border bg-card p-5 lg:sticky lg:top-20" aria-label="Contact profile">
        <div className="flex items-start gap-3">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-elevated font-mono text-sm">
            {active.initials}
          </span>
          <div className="flex min-w-0 flex-col gap-1">
            <h2 className="text-base font-semibold">{active.name}</h2>
            <span className="text-[13px] text-muted-foreground">{active.title}</span>
            <span className="flex items-center gap-1.5 text-xs">
              {activeCompany.name} <CountryTag country={activeCompany.country} />
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Decision-making relevance · {active.relevance}</span>
            <span className="font-mono tabular-nums">{active.relevanceScore}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-elevated">
            <div className="h-full rounded-full bg-primary" style={{ width: `${active.relevanceScore}%` }} />
          </div>
        </div>

        <dl className="flex flex-col gap-4 text-[13px]">
          <div className="flex flex-col gap-1">
            <dt className="text-[11px] text-muted-foreground">Public professional information</dt>
            <dd className="leading-relaxed text-pretty">{active.publicInfo}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-[11px] text-muted-foreground">Research notes</dt>
            <dd className="leading-relaxed text-pretty">{active.notes}</dd>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <dt className="text-[11px] text-muted-foreground">Contact source</dt>
              <dd>{active.source}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-[11px] text-muted-foreground">Channel</dt>
              <dd>{active.channel}</dd>
            </div>
          </div>
        </dl>

        <div className="flex flex-col gap-2 rounded-lg border border-border bg-background/40 p-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-muted-foreground">Contact permission & outreach eligibility</span>
            <EligibilityBadge eligibility={active.eligibility} />
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">{active.eligibilityNote}</p>
        </div>

        <Button
          disabled={active.eligibility !== 'Eligible'}
          render={active.eligibility === 'Eligible' ? <Link href={`/outreach?contact=${active.id}`} /> : undefined}
        >
          <PenLine />
          {active.eligibility === 'Eligible' ? 'Draft outreach' : 'Outreach not permitted'}
        </Button>
      </aside>
    </div>
  )
}

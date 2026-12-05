'use client'

import Link from 'next/link'
import { ArrowUpRight, ExternalLink, Globe, MapPin, PenLine, Sparkles } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import {
  COUNTRY_LABEL,
  companyById,
  contacts,
  formatEuro,
  offerById,
  signals,
  type IcpBreakdown,
} from '@/lib/data'
import { cn } from '@/lib/utils'
import { Chip, CompanyAvatar, IntentBadge, StatusDot } from '@/components/shared/primitives'

const ICP_LABELS: Record<keyof IcpBreakdown, string> = {
  industryFit: 'Industry fit',
  sizeFit: 'Company size fit',
  signalStrength: 'Signal strength',
  techMaturity: 'Tech maturity',
  regionFit: 'Region fit',
}

const ICP_WEIGHTS: Record<keyof IcpBreakdown, number> = {
  industryFit: 25,
  sizeFit: 20,
  signalStrength: 30,
  techMaturity: 10,
  regionFit: 15,
}

export function IcpBreakdownList({ icp }: { icp: IcpBreakdown }) {
  return (
    <ul className="flex flex-col gap-3">
      {(Object.keys(icp) as (keyof IcpBreakdown)[]).map((k) => (
        <li key={k} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs">
            <span>
              {ICP_LABELS[k]} <span className="text-muted-foreground">· weight {ICP_WEIGHTS[k]}%</span>
            </span>
            <span className="font-mono tabular-nums">{icp[k]}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-elevated">
            <div
              className={cn('h-full rounded-full', icp[k] >= 80 ? 'bg-primary' : icp[k] >= 65 ? 'bg-info' : 'bg-muted-foreground/50')}
              style={{ width: `${icp[k]}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{title}</h3>
      {children}
    </section>
  )
}

export function CompanyProfileSheet({
  companyId,
  onOpenChange,
}: {
  companyId: string | null
  onOpenChange: (open: boolean) => void
}) {
  const company = companyId ? companyById(companyId) : undefined
  const offer = company ? offerById(company.offerId) : undefined
  const companySignals = company ? signals.filter((s) => s.companyId === company.id) : []
  const people = company ? contacts.filter((c) => c.companyId === company.id) : []

  return (
    <Sheet open={!!company} onOpenChange={onOpenChange}>
      <SheetContent className="w-full gap-0 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-2xl">
        {company && offer && (
          <>
            <SheetHeader className="gap-3 border-b border-border p-5">
              <div className="flex items-start gap-3 pr-8">
                <CompanyAvatar name={company.name} size="lg" />
                <div className="flex min-w-0 flex-col gap-1">
                  <SheetTitle className="text-lg font-semibold">{company.name}</SheetTitle>
                  <SheetDescription className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3" />
                      {company.city}, {COUNTRY_LABEL[company.country]}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Globe className="size-3" />
                      {company.domain}
                    </span>
                    <span>
                      {company.industry} · {company.subIndustry}
                    </span>
                  </SheetDescription>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <IntentBadge intent={company.intent} />
                <StatusDot status={company.status} />
                <span className="ml-auto flex items-center gap-2">
                  <Button size="sm" variant="outline" render={<Link href="/decision-makers" />}>
                    Contacts
                  </Button>
                  <Button size="sm" render={<Link href={`/outreach?company=${company.id}`} />}>
                    <PenLine />
                    Draft outreach
                  </Button>
                </span>
              </div>
            </SheetHeader>

            <Tabs defaultValue="overview" className="min-h-0 flex-1 gap-0">
              <TabsList variant="line" className="w-full justify-start gap-4 border-b border-border px-5">
                <TabsTrigger value="overview" className="flex-none px-0">Overview</TabsTrigger>
                <TabsTrigger value="signals" className="flex-none px-0">Signals ({companySignals.length})</TabsTrigger>
                <TabsTrigger value="people" className="flex-none px-0">Decision makers ({people.length})</TabsTrigger>
                <TabsTrigger value="timeline" className="flex-none px-0">Timeline</TabsTrigger>
              </TabsList>

              <div className="min-h-0 flex-1 overflow-y-auto p-5">
                <TabsContent value="overview" className="flex flex-col gap-7">
                  <Section title="Company overview">
                    <p className="text-sm leading-relaxed text-pretty">{company.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {company.activities.map((a) => (
                        <Chip key={a}>{a}</Chip>
                      ))}
                    </div>
                  </Section>

                  <Section title="Firmographics">
                    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
                      {[
                        ['Employees', company.employees.toLocaleString('de-DE')],
                        ['Revenue', `€${company.revenue}M`],
                        ['Founded', company.founded],
                        ['Website', company.domain],
                      ].map(([k, v]) => (
                        <div key={k} className="flex flex-col gap-1 bg-card p-3">
                          <dt className="text-[11px] text-muted-foreground">{k}</dt>
                          <dd className="truncate font-mono text-[13px]">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </Section>

                  <div className="grid gap-7 md:grid-cols-2">
                    <Section title={`ICP score · ${company.icpScore}`}>
                      <IcpBreakdownList icp={company.icp} />
                    </Section>
                    <Section title="Recommended offer">
                      <div className="flex flex-col gap-3 rounded-lg border border-primary/25 bg-primary/5 p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{offer.name}</span>
                          <span className="font-mono text-xs text-primary">{offer.priceBand}</span>
                        </div>
                        <p className="text-xs leading-relaxed text-muted-foreground">{offer.description}</p>
                        <p className="text-[11px] text-muted-foreground">
                          Expected deal size: <span className="text-foreground">{formatEuro(offer.avgDeal)}</span>
                        </p>
                      </div>
                    </Section>
                  </div>

                  <Section title="Why this company qualifies">
                    <ul className="flex flex-col gap-2">
                      {company.reasoning.map((r) => (
                        <li key={r} className="flex gap-2.5 text-sm leading-relaxed">
                          <Sparkles className="mt-1 size-3.5 shrink-0 text-primary" />
                          <span className="text-pretty">{r}</span>
                        </li>
                      ))}
                    </ul>
                  </Section>
                </TabsContent>

                <TabsContent value="signals" className="flex flex-col gap-3">
                  {companySignals.length === 0 && <p className="text-sm text-muted-foreground">No signals detected yet.</p>}
                  {companySignals.map((s) => (
                    <article key={s.id} className="flex flex-col gap-2 rounded-lg border border-border p-4">
                      <div className="flex items-center justify-between gap-2">
                        <Chip>{s.type}</Chip>
                        <span className="font-mono text-[11px] text-muted-foreground">{s.detectedAt} · {s.confidence}% conf.</span>
                      </div>
                      <h4 className="text-sm font-medium">{s.title}</h4>
                      <p className="text-xs leading-relaxed text-muted-foreground">{s.summary}</p>
                      <a
                        href={s.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center gap-1 text-xs text-info hover:underline"
                      >
                        <ExternalLink className="size-3" />
                        {s.sourceLabel}
                        <span className="sr-only">(opens in new tab)</span>
                      </a>
                    </article>
                  ))}
                </TabsContent>

                <TabsContent value="people" className="flex flex-col gap-3">
                  {people.length === 0 && (
                    <p className="text-sm text-muted-foreground">Decision-maker research has not run for this company yet.</p>
                  )}
                  {people.map((p) => (
                    <div key={p.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                      <span className="flex size-9 items-center justify-center rounded-full bg-elevated text-xs font-medium">{p.initials}</span>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <span className="text-sm font-medium">{p.name}</span>
                        <span className="text-xs text-muted-foreground">{p.title} · {p.relevance}</span>
                      </div>
                      <span className={cn('text-xs', p.eligibility === 'Eligible' ? 'text-primary' : 'text-destructive')}>
                        {p.eligibility}
                      </span>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="timeline">
                  <ol className="relative flex flex-col gap-5 border-l border-border pl-5">
                    {company.timeline.map((t) => (
                      <li key={t.label} className="relative flex flex-col gap-0.5">
                        <span
                          className={cn(
                            'absolute top-1.5 -left-[23.5px] size-2 rounded-full ring-4 ring-popover',
                            t.kind === 'signal' ? 'bg-primary' : t.kind === 'outreach' ? 'bg-info' : 'bg-muted-foreground',
                          )}
                        />
                        <span className="text-sm">{t.label}</span>
                        <span className="font-mono text-[11px] text-muted-foreground">{t.date}</span>
                      </li>
                    ))}
                  </ol>
                </TabsContent>
              </div>
            </Tabs>

            <div className="flex items-center justify-between border-t border-border px-5 py-3 text-[11px] text-muted-foreground">
              <span>Last updated {company.lastUpdated} · Demo data</span>
              <Link href="/pipeline" className="inline-flex items-center gap-1 hover:text-foreground">
                View in pipeline <ArrowUpRight className="size-3" />
              </Link>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

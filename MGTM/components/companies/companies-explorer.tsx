'use client'

import { useMemo, useState } from 'react'
import { ArrowDownUp, Download, Search, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { COUNTRY_LABEL, companies, offerById, type Company, type SignalType } from '@/lib/data'
import { CompanyAvatar, CountryTag, IntentBadge, ScoreBar } from '@/components/shared/primitives'
import { FilterSelect } from '@/components/shared/filter-select'
import { CompanyProfileSheet } from './company-profile-sheet'

const SIZE_BANDS = [
  { value: 's', label: '< 250', test: (n: number) => n < 250 },
  { value: 'm', label: '250 – 999', test: (n: number) => n >= 250 && n < 1000 },
  { value: 'l', label: '1,000+', test: (n: number) => n >= 1000 },
]
const REVENUE_BANDS = [
  { value: 's', label: '< €50M', test: (n: number) => n < 50 },
  { value: 'm', label: '€50M – €200M', test: (n: number) => n >= 50 && n < 200 },
  { value: 'l', label: '€200M+', test: (n: number) => n >= 200 },
]
const ICP_BANDS = [
  { value: '80', label: '80+' },
  { value: '65', label: '65+' },
  { value: '50', label: '50+' },
]
const SIGNAL_TYPES: SignalType[] = [
  'Tender awarded',
  'Hiring activity',
  'Company expansion',
  'New construction project',
  'Operational change',
  'Digital transformation',
]

type SortKey = 'icpScore' | 'employees' | 'name'

const initialFilters = {
  country: 'all',
  industry: 'all',
  size: 'all',
  revenue: 'all',
  icp: 'all',
  intent: 'all',
  signal: 'all',
}

export function CompaniesExplorer({ initialCompanyId }: { initialCompanyId?: string }) {
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState(initialFilters)
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: 'icpScore', dir: -1 })
  const [selected, setSelected] = useState<string | null>(initialCompanyId ?? null)

  const set = (key: keyof typeof initialFilters) => (value: string) => setFilters((f) => ({ ...f, [key]: value }))
  const activeCount = Object.values(filters).filter((v) => v !== 'all').length + (query ? 1 : 0)

  const rows = useMemo(() => {
    const q = query.toLowerCase().trim()
    const match = (c: Company) =>
      (!q || `${c.name} ${c.city} ${c.subIndustry} ${c.latestSignal}`.toLowerCase().includes(q)) &&
      (filters.country === 'all' || c.country === filters.country) &&
      (filters.industry === 'all' || c.industry === filters.industry) &&
      (filters.size === 'all' || SIZE_BANDS.find((b) => b.value === filters.size)!.test(c.employees)) &&
      (filters.revenue === 'all' || REVENUE_BANDS.find((b) => b.value === filters.revenue)!.test(c.revenue)) &&
      (filters.icp === 'all' || c.icpScore >= Number(filters.icp)) &&
      (filters.intent === 'all' || c.intent === filters.intent) &&
      (filters.signal === 'all' || c.signalCategory === filters.signal)
    return companies
      .filter(match)
      .sort((a, b) => {
        const av = a[sort.key]
        const bv = b[sort.key]
        return (typeof av === 'string' ? av.localeCompare(bv as string) : (av as number) - (bv as number)) * sort.dir
      })
  }, [query, filters, sort])

  const toggleSort = (key: SortKey) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === 1 ? -1 : 1 } : { key, dir: key === 'name' ? 1 : -1 }))

  const SortHead = ({ k, children, className }: { k: SortKey; children: React.ReactNode; className?: string }) => (
    <TableHead className={className} aria-sort={sort.key === k ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none'}>
      <button onClick={() => toggleSort(k)} className="inline-flex items-center gap-1 hover:text-foreground">
        {children}
        <ArrowDownUp className={sort.key === k ? 'size-3 text-primary' : 'size-3 opacity-40'} />
      </button>
    </TableHead>
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <label htmlFor="company-search" className="sr-only">
              Search companies
            </label>
            <input
              id="company-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, city, sub-industry or signal…"
              className="h-8 w-full rounded-md border border-border bg-background pl-8 text-[13px] placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-muted-foreground">
              {rows.length} of {companies.length} companies
            </span>
            {activeCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setFilters(initialFilters)
                  setQuery('')
                }}
              >
                <X />
                Clear {activeCount}
              </Button>
            )}
            <Button variant="outline" size="sm">
              <Download />
              Export
            </Button>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <FilterSelect
            label="Country"
            value={filters.country}
            onChange={set('country')}
            options={(['DE', 'AT', 'CH'] as const).map((c) => ({ value: c, label: COUNTRY_LABEL[c] }))}
          />
          <FilterSelect
            label="Industry"
            value={filters.industry}
            onChange={set('industry')}
            options={[
              { value: 'Construction', label: 'Construction' },
              { value: 'Manufacturing', label: 'Manufacturing' },
            ]}
          />
          <FilterSelect label="Employees" value={filters.size} onChange={set('size')} options={SIZE_BANDS} />
          <FilterSelect label="Revenue" value={filters.revenue} onChange={set('revenue')} options={REVENUE_BANDS} />
          <FilterSelect label="ICP score" value={filters.icp} onChange={set('icp')} options={ICP_BANDS} />
          <FilterSelect
            label="Intent"
            value={filters.intent}
            onChange={set('intent')}
            options={['High', 'Medium', 'Low'].map((v) => ({ value: v, label: v }))}
          />
          <FilterSelect
            label="Signal"
            value={filters.signal}
            onChange={set('signal')}
            options={SIGNAL_TYPES.map((v) => ({ value: v, label: v }))}
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <SortHead k="name" className="pl-4">
                Company
              </SortHead>
              <TableHead>Country</TableHead>
              <TableHead>Industry</TableHead>
              <SortHead k="employees" className="text-right">
                Employees
              </SortHead>
              <TableHead>Latest signal</TableHead>
              <SortHead k="icpScore">ICP score</SortHead>
              <TableHead>Recommended offer</TableHead>
              <TableHead className="pr-4">Last updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((c) => (
              <TableRow key={c.id} className="cursor-pointer" onClick={() => setSelected(c.id)}>
                <TableCell className="pl-4">
                  <button
                    className="flex items-center gap-2.5 text-left"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelected(c.id)
                    }}
                  >
                    <CompanyAvatar name={c.name} />
                    <span className="flex flex-col">
                      <span className="font-medium whitespace-nowrap">{c.name}</span>
                      <span className="text-[11px] text-muted-foreground">{c.city}</span>
                    </span>
                  </button>
                </TableCell>
                <TableCell>
                  <CountryTag country={c.country} />
                </TableCell>
                <TableCell>
                  <span className="flex flex-col">
                    <span>{c.industry}</span>
                    <span className="text-[11px] text-muted-foreground">{c.subIndustry}</span>
                  </span>
                </TableCell>
                <TableCell className="text-right font-mono tabular-nums">{c.employees.toLocaleString('de-DE')}</TableCell>
                <TableCell className="max-w-72">
                  <span className="flex flex-col gap-1">
                    <span className="truncate">{c.latestSignal}</span>
                    <IntentBadge intent={c.intent} label={c.signalCategory} />
                  </span>
                </TableCell>
                <TableCell>
                  <ScoreBar score={c.icpScore} />
                </TableCell>
                <TableCell className="whitespace-nowrap">{offerById(c.offerId)?.name}</TableCell>
                <TableCell className="pr-4 font-mono text-xs whitespace-nowrap text-muted-foreground">{c.lastUpdated}</TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={8} className="py-16 text-center text-sm text-muted-foreground">
                  No companies match these filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <CompanyProfileSheet companyId={selected} onOpenChange={(o) => !o && setSelected(null)} />
    </div>
  )
}

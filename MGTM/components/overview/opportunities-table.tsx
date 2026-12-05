'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { COUNTRY_LABEL, companies, offerById } from '@/lib/data'
import { CompanyAvatar, Panel, ScoreBar, StatusDot } from '@/components/shared/primitives'
import { CompanyProfileSheet } from '@/components/companies/company-profile-sheet'

export function OpportunitiesTable() {
  const [selected, setSelected] = useState<string | null>(null)
  const rows = companies.filter((c) => c.intent === 'High' || c.icpScore >= 80).slice(0, 7)

  return (
    <>
      <Panel
        title="High-intent opportunities"
        description="Companies with ICP ≥ 80 and a buying signal in the last 14 days"
        bodyClassName="p-0"
        actions={
          <Link href="/companies" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
            View all <ArrowRight className="size-3" />
          </Link>
        }
      >
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-4">Company</TableHead>
              <TableHead>Country</TableHead>
              <TableHead className="hidden md:table-cell">Industry</TableHead>
              <TableHead>Buying signal</TableHead>
              <TableHead>ICP</TableHead>
              <TableHead className="hidden lg:table-cell">Recommended offer</TableHead>
              <TableHead className="pr-4">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((c) => (
              <TableRow
                key={c.id}
                className="cursor-pointer"
                onClick={() => setSelected(c.id)}
              >
                <TableCell className="pl-4">
                  <button
                    className="flex items-center gap-2.5 text-left font-medium focus-visible:outline-none"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelected(c.id)
                    }}
                  >
                    <CompanyAvatar name={c.name} size="sm" />
                    <span className="whitespace-nowrap">{c.name}</span>
                  </button>
                </TableCell>
                <TableCell className="text-muted-foreground">{COUNTRY_LABEL[c.country]}</TableCell>
                <TableCell className="hidden text-muted-foreground md:table-cell">{c.industry}</TableCell>
                <TableCell className="max-w-64">
                  <span className="block truncate">{c.latestSignal}</span>
                </TableCell>
                <TableCell>
                  <ScoreBar score={c.icpScore} />
                </TableCell>
                <TableCell className="hidden lg:table-cell">{offerById(c.offerId)?.name}</TableCell>
                <TableCell className="pr-4">
                  <StatusDot status={c.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
      <CompanyProfileSheet companyId={selected} onOpenChange={(o) => !o && setSelected(null)} />
    </>
  )
}

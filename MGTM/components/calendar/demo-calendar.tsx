'use client'

import { useState } from 'react'
import { Clock, User } from 'lucide-react'
import { companyById, demos, offerById } from '@/lib/data'
import { Chip, CompanyAvatar, Panel } from '@/components/shared/primitives'
import { cn } from '@/lib/utils'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
// May 2026 starts on a Friday → 4 leading blanks in a Monday-first grid.
const LEADING = 4
const DAYS_IN_MONTH = 31
const TODAY = 12

const STATUS_TONE: Record<string, string> = {
  Confirmed: 'bg-primary/15 text-primary border-primary/30',
  Tentative: 'bg-info/15 text-info border-info/30',
  Proposed: 'bg-elevated text-muted-foreground border-border',
}

export function DemoCalendar() {
  const [selectedDay, setSelectedDay] = useState<number>(14)
  const cells = Array.from({ length: Math.ceil((LEADING + DAYS_IN_MONTH) / 7) * 7 }, (_, i) => i - LEADING + 1)
  const dayDemos = demos.filter((d) => d.day === selectedDay)

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
      <Panel title="May 2026" description={`${demos.length} demos scheduled`} bodyClassName="p-0">
        <div className="grid grid-cols-7 border-b border-border">
          {WEEKDAYS.map((d) => (
            <div key={d} className="px-2 py-2 text-[11px] text-muted-foreground">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {cells.map((day, i) => {
            const valid = day >= 1 && day <= DAYS_IN_MONTH
            const items = valid ? demos.filter((d) => d.day === day) : []
            return (
              <button
                key={i}
                disabled={!valid}
                onClick={() => setSelectedDay(day)}
                aria-label={valid ? `May ${day}, ${items.length} demos` : undefined}
                aria-pressed={valid ? selectedDay === day : undefined}
                className={cn(
                  'flex min-h-24 flex-col gap-1 border-r border-b border-border p-1.5 text-left transition-colors [&:nth-child(7n)]:border-r-0',
                  valid ? 'hover:bg-accent/40' : 'bg-background/30',
                  selectedDay === day && 'bg-accent/60',
                )}
              >
                {valid && (
                  <>
                    <span
                      className={cn(
                        'flex size-6 items-center justify-center rounded-full font-mono text-[11px]',
                        day === TODAY && 'bg-primary text-primary-foreground',
                      )}
                    >
                      {day}
                    </span>
                    {items.map((d) => (
                      <span key={d.id} className={cn('truncate rounded border px-1 py-0.5 text-[10px]', STATUS_TONE[d.status])}>
                        {d.time.slice(0, 5)} {companyById(d.companyId)?.name.split(' ')[0]}
                      </span>
                    ))}
                  </>
                )}
              </button>
            )
          })}
        </div>
      </Panel>

      <div className="flex flex-col gap-4">
        <Panel title={`May ${selectedDay}`} description={dayDemos.length ? `${dayDemos.length} demo` : 'No demos this day'}>
          <ul className="flex flex-col gap-3">
            {dayDemos.map((d) => {
              const c = companyById(d.companyId)!
              return (
                <li key={d.id} className="flex flex-col gap-3 rounded-lg border border-border bg-background/40 p-3">
                  <div className="flex items-center gap-2.5">
                    <CompanyAvatar name={c.name} size="sm" />
                    <span className="flex-1 truncate text-[13px] font-medium">{c.name}</span>
                    <span className={cn('rounded border px-1.5 py-0.5 text-[10px]', STATUS_TONE[d.status])}>{d.status}</span>
                  </div>
                  <div className="flex flex-col gap-1.5 text-xs text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <Clock className="size-3" /> {d.date} · {d.time}
                    </span>
                    <span className="flex items-center gap-2">
                      <User className="size-3" /> {d.contact} · owner {d.owner}
                    </span>
                  </div>
                  <Chip className="w-fit">{offerById(d.offerId)?.name}</Chip>
                </li>
              )
            })}
            {dayDemos.length === 0 && <li className="text-[13px] text-muted-foreground">Select a highlighted day to see details.</li>}
          </ul>
        </Panel>

        <Panel title="Upcoming" bodyClassName="p-0">
          <ul className="divide-y divide-border">
            {demos.map((d) => (
              <li key={d.id}>
                <button onClick={() => setSelectedDay(d.day)} className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-accent/40">
                  <span className="w-14 font-mono text-[11px] text-muted-foreground">{d.date.slice(5)}</span>
                  <span className="flex-1 truncate text-[13px]">{companyById(d.companyId)?.name}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">{d.time.slice(0, 5)}</span>
                </button>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  )
}

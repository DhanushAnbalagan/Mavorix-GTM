'use client'

import { useState } from 'react'
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { marketActivity } from '@/lib/data'
import { Panel } from '@/components/shared/primitives'
import { cn } from '@/lib/utils'

const config = {
  discovered: { label: 'Companies discovered', color: 'var(--chart-2)' },
  signals: { label: 'Buying signals', color: 'var(--chart-1)' },
} satisfies ChartConfig

type Series = 'both' | 'discovered' | 'signals'

export function MarketChart() {
  const [series, setSeries] = useState<Series>('both')
  const totalDiscovered = marketActivity.reduce((a, b) => a + b.discovered, 0)
  const totalSignals = marketActivity.reduce((a, b) => a + b.signals, 0)

  return (
    <Panel
      title="Market intelligence"
      description="Weekly company discovery and buying-signal activity across DACH"
      actions={
        <div role="group" aria-label="Series" className="flex rounded-md border border-border p-0.5 text-[11px]">
          {(['both', 'discovered', 'signals'] as Series[]).map((s) => (
            <button
              key={s}
              onClick={() => setSeries(s)}
              aria-pressed={series === s}
              className={cn(
                'rounded px-2 py-1 capitalize text-muted-foreground transition-colors',
                series === s && 'bg-elevated text-foreground',
              )}
            >
              {s === 'both' ? 'All' : s}
            </button>
          ))}
        </div>
      }
    >
      <div className="mb-4 flex flex-wrap gap-8">
        <div className="flex items-center gap-2.5">
          <span className="h-3 w-0.5 rounded bg-chart-2" />
          <div className="flex flex-col">
            <span className="text-[11px] text-muted-foreground">Discovered · 12 wks</span>
            <span className="font-mono text-base tabular-nums">{totalDiscovered.toLocaleString('de-DE')}</span>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="h-3 w-0.5 rounded bg-chart-1" />
          <div className="flex flex-col">
            <span className="text-[11px] text-muted-foreground">Signals · 12 wks</span>
            <span className="font-mono text-base tabular-nums">{totalSignals.toLocaleString('de-DE')}</span>
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] text-muted-foreground">Signal density</span>
          <span className="font-mono text-base tabular-nums">{((totalSignals / totalDiscovered) * 100).toFixed(1)}%</span>
        </div>
      </div>
      <ChartContainer config={config} className="aspect-auto h-64 w-full">
        <AreaChart data={marketActivity} margin={{ left: -16, right: 4, top: 4 }}>
          <defs>
            <linearGradient id="fillSignals" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-signals)" stopOpacity={0.28} />
              <stop offset="100%" stopColor="var(--color-signals)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="fillDiscovered" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-discovered)" stopOpacity={0.18} />
              <stop offset="100%" stopColor="var(--color-discovered)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
          <XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} fontSize={11} />
          <YAxis tickLine={false} axisLine={false} fontSize={11} width={48} />
          <ChartTooltip cursor={{ stroke: 'var(--border)' }} content={<ChartTooltipContent indicator="line" />} />
          {series !== 'signals' && (
            <Area
              dataKey="discovered"
              type="monotone"
              stroke="var(--color-discovered)"
              strokeWidth={1.75}
              fill="url(#fillDiscovered)"
            />
          )}
          {series !== 'discovered' && (
            <Area dataKey="signals" type="monotone" stroke="var(--color-signals)" strokeWidth={2} fill="url(#fillSignals)" />
          )}
        </AreaChart>
      </ChartContainer>
    </Panel>
  )
}

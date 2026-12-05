'use client'

import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { icpDistribution, industrySplit } from '@/lib/data'
import { Panel } from '@/components/shared/primitives'

const distConfig = { count: { label: 'Companies', color: 'var(--chart-1)' } } satisfies ChartConfig
const splitConfig = {
  construction: { label: 'Construction', color: 'var(--chart-1)' },
  manufacturing: { label: 'Manufacturing', color: 'var(--chart-2)' },
} satisfies ChartConfig

export function IcpDistributionChart() {
  return (
    <Panel title="ICP score distribution" description="2,840 tracked companies · bars ≥ 80 are qualified targets">
      <ChartContainer config={distConfig} className="aspect-auto h-60 w-full">
        <BarChart data={icpDistribution} margin={{ left: -16, right: 4, top: 4 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
          <XAxis dataKey="band" tickLine={false} axisLine={false} tickMargin={8} fontSize={11} />
          <YAxis tickLine={false} axisLine={false} fontSize={11} width={48} />
          <ChartTooltip cursor={{ fill: 'var(--elevated)' }} content={<ChartTooltipContent hideIndicator />} />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {icpDistribution.map((d) => (
              <Cell
                key={d.band}
                fill={d.band.startsWith('8') || d.band.startsWith('9') ? 'var(--chart-1)' : 'var(--chart-3)'}
              />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>
    </Panel>
  )
}

export function IndustrySplitChart() {
  return (
    <Panel title="Construction vs manufacturing" description="Tracked companies by country and industry">
      <ChartContainer config={splitConfig} className="aspect-auto h-60 w-full">
        <BarChart data={industrySplit} layout="vertical" margin={{ left: 8, right: 8 }}>
          <CartesianGrid horizontal={false} stroke="var(--border)" strokeDasharray="3 3" />
          <XAxis type="number" tickLine={false} axisLine={false} fontSize={11} />
          <YAxis type="category" dataKey="country" tickLine={false} axisLine={false} fontSize={11} width={76} />
          <ChartTooltip cursor={{ fill: 'var(--elevated)' }} content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="construction" stackId="a" fill="var(--color-construction)" barSize={22} />
          <Bar dataKey="manufacturing" stackId="a" fill="var(--color-manufacturing)" radius={[0, 4, 4, 0]} barSize={22} />
        </BarChart>
      </ChartContainer>
    </Panel>
  )
}

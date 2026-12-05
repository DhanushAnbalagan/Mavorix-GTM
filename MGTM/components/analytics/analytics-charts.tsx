'use client'

import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { Panel } from '@/components/shared/primitives'

const funnel = [
  { stage: 'Discovered', value: 2840 },
  { stage: 'Qualified', value: 612 },
  { stage: 'Researched', value: 318 },
  { stage: 'Approved', value: 164 },
  { stage: 'Engaged', value: 71 },
  { stage: 'Demo', value: 28 },
  { stage: 'Won', value: 9 },
]

const signalConversion = [
  { type: 'Tender', replyRate: 31, demoRate: 12 },
  { type: 'Expansion', replyRate: 27, demoRate: 10 },
  { type: 'Project', replyRate: 24, demoRate: 8 },
  { type: 'Hiring', replyRate: 18, demoRate: 6 },
  { type: 'Ops change', replyRate: 22, demoRate: 7 },
  { type: 'Digital', replyRate: 15, demoRate: 4 },
]

const pipelineTrend = [
  { month: 'Dec', pipeline: 210, won: 18 },
  { month: 'Jan', pipeline: 248, won: 24 },
  { month: 'Feb', pipeline: 296, won: 30 },
  { month: 'Mar', pipeline: 342, won: 42 },
  { month: 'Apr', pipeline: 418, won: 61 },
  { month: 'May', pipeline: 485, won: 78 },
]

const funnelConfig = { value: { label: 'Companies', color: 'var(--chart-1)' } } satisfies ChartConfig
const signalConfig = {
  replyRate: { label: 'Reply rate %', color: 'var(--chart-2)' },
  demoRate: { label: 'Demo rate %', color: 'var(--chart-1)' },
} satisfies ChartConfig
const trendConfig = {
  pipeline: { label: 'Pipeline (€k)', color: 'var(--chart-1)' },
  won: { label: 'Won (€k)', color: 'var(--chart-2)' },
} satisfies ChartConfig

export function FunnelChart() {
  return (
    <Panel title="Signal-to-revenue funnel" description="Last 90 days · all DACH markets">
      <ChartContainer config={funnelConfig} className="aspect-auto h-64 w-full">
        <BarChart data={funnel} layout="vertical" margin={{ left: 8, right: 24 }}>
          <CartesianGrid horizontal={false} stroke="var(--border)" strokeDasharray="3 3" />
          <XAxis type="number" scale="sqrt" tickLine={false} axisLine={false} fontSize={11} />
          <YAxis type="category" dataKey="stage" tickLine={false} axisLine={false} fontSize={11} width={76} />
          <ChartTooltip cursor={{ fill: 'var(--elevated)' }} content={<ChartTooltipContent hideIndicator />} />
          <Bar dataKey="value" fill="var(--color-value)" radius={[0, 4, 4, 0]} barSize={18} />
        </BarChart>
      </ChartContainer>
    </Panel>
  )
}

export function SignalConversionChart() {
  return (
    <Panel title="Conversion by signal type" description="Which signals turn into replies and demos">
      <ChartContainer config={signalConfig} className="aspect-auto h-64 w-full">
        <BarChart data={signalConversion} margin={{ left: -16, right: 4 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
          <XAxis dataKey="type" tickLine={false} axisLine={false} fontSize={11} tickMargin={8} />
          <YAxis tickLine={false} axisLine={false} fontSize={11} width={40} />
          <ChartTooltip cursor={{ fill: 'var(--elevated)' }} content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="replyRate" fill="var(--color-replyRate)" radius={[3, 3, 0, 0]} />
          <Bar dataKey="demoRate" fill="var(--color-demoRate)" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ChartContainer>
    </Panel>
  )
}

export function PipelineTrendChart() {
  return (
    <Panel title="Pipeline growth" description="Open pipeline vs. closed-won, €k">
      <ChartContainer config={trendConfig} className="aspect-auto h-64 w-full">
        <AreaChart data={pipelineTrend} margin={{ left: -16, right: 4, top: 4 }}>
          <defs>
            <linearGradient id="fillPipeline" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-pipeline)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="var(--color-pipeline)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={11} tickMargin={8} />
          <YAxis tickLine={false} axisLine={false} fontSize={11} width={40} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Area dataKey="pipeline" type="monotone" stroke="var(--color-pipeline)" fill="url(#fillPipeline)" strokeWidth={2} />
          <Area dataKey="won" type="monotone" stroke="var(--color-won)" fill="transparent" strokeWidth={2} />
        </AreaChart>
      </ChartContainer>
    </Panel>
  )
}

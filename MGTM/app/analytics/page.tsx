import { PageHeader, Panel } from '@/components/shared/primitives'
import { FunnelChart, PipelineTrendChart, SignalConversionChart } from '@/components/analytics/analytics-charts'
import { companies, formatEuro, offers } from '@/lib/data'

const stats = [
  { label: 'Outreach reply rate', value: '24.6%', hint: '+3.1 pts vs. Q1' },
  { label: 'Signal → demo', value: '8.4%', hint: 'Across 324 active signals' },
  { label: 'Avg. sales cycle', value: '41 days', hint: '−6 days vs. Q1' },
  { label: 'Win rate', value: '32%', hint: 'Demo to closed-won' },
]

export default function AnalyticsPage() {
  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-6">
      <PageHeader
        eyebrow="Analytics"
        title="What is working"
        description="Conversion performance from first signal to closed revenue, broken down by signal type and offer."
      />
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-1 bg-card p-4">
            <dt className="text-xs text-muted-foreground">{s.label}</dt>
            <dd className="text-2xl font-semibold tabular-nums">{s.value}</dd>
            <dd className="text-[11px] text-muted-foreground">{s.hint}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-6 lg:grid-cols-2">
        <FunnelChart />
        <SignalConversionChart />
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <PipelineTrendChart />
        <Panel title="Offer performance" bodyClassName="p-0">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-border text-left text-[11px] text-muted-foreground">
                <th className="px-4 py-2 font-normal">Offer</th>
                <th className="px-4 py-2 text-right font-normal">Matched</th>
                <th className="px-4 py-2 text-right font-normal">Avg. deal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {offers.map((o) => (
                <tr key={o.id}>
                  <td className="px-4 py-2.5">{o.name}</td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums">
                    {companies.filter((c) => c.offerId === o.id).length}
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums">{formatEuro(o.avgDeal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
    </div>
  )
}

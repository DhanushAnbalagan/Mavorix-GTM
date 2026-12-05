import Link from 'next/link'
import { Compass } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/primitives'
import { KpiGrid } from '@/components/overview/kpi-grid'
import { MarketChart } from '@/components/overview/market-chart'
import { OpportunitiesTable } from '@/components/overview/opportunities-table'
import { IntelligenceFeed } from '@/components/overview/intelligence-feed'
import { AgentActivity } from '@/components/overview/agent-activity'

export default function CommandCenterPage() {
  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-6">
      <PageHeader
        eyebrow="Command Center · DACH"
        title="Good morning. Here's your GTM intelligence."
        description="Your DACH market, buying signals and sales opportunities at a glance."
        actions={
          <>
            <Button variant="outline" render={<Link href="/outreach" />}>
              Review 3 drafts
            </Button>
            <Button render={<Link href="/companies" />}>
              <Compass />
              Discover Companies
            </Button>
          </>
        }
      />
      <KpiGrid />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex min-w-0 flex-col gap-6">
          <MarketChart />
          <OpportunitiesTable />
        </div>
        <div className="flex flex-col gap-6">
          <IntelligenceFeed />
          <AgentActivity />
        </div>
      </div>
    </div>
  )
}

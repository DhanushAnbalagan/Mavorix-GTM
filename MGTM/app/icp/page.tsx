import { Settings2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/primitives'
import { IcpDistributionChart, IndustrySplitChart } from '@/components/icp/icp-charts'
import { SegmentsList } from '@/components/icp/segments-list'
import { FitExplainer } from '@/components/icp/fit-explainer'

export default function IcpPage() {
  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-6">
      <PageHeader
        eyebrow="ICP & Segmentation"
        title="Know who to target"
        description="How your tracked market maps to your ideal customer profile — and the reasoning behind every score."
        actions={
          <Button variant="outline">
            <Settings2 />
            Edit ICP weights
          </Button>
        }
      />
      <FitExplainer />
      <div className="grid gap-6 lg:grid-cols-2">
        <IcpDistributionChart />
        <IndustrySplitChart />
      </div>
      <SegmentsList />
    </div>
  )
}

import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/primitives'
import { OffersView } from '@/components/offers/offers-view'

export default function OffersPage() {
  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-6">
      <PageHeader
        eyebrow="Offer Intelligence"
        title="Know what to offer"
        description="Your software portfolio, matched to the companies and signals where each product fits best."
        actions={
          <Button variant="outline">
            <Plus />
            Add offer
          </Button>
        }
      />
      <OffersView />
    </div>
  )
}

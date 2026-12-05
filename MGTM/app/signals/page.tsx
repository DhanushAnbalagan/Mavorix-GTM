import { SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/primitives'
import { SignalsFeed } from '@/components/signals/signals-feed'

export default function SignalsPage() {
  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-6">
      <PageHeader
        eyebrow="Buying Signals"
        title="Know when to act"
        description="Tender awards, expansions, hiring and transformation signals detected across DACH — each with source evidence and a recommended next step."
        actions={
          <Button variant="outline">
            <SlidersHorizontal />
            Signal sources
          </Button>
        }
      />
      <SignalsFeed />
    </div>
  )
}

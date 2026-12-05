import { PageHeader } from '@/components/shared/primitives'
import { PipelineBoard } from '@/components/pipeline/pipeline-board'
import { formatEuro, leads } from '@/lib/data'

export default function PipelinePage() {
  const open = leads.filter((l) => l.stage !== 'Won' && l.stage !== 'Lost')
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="CRM Pipeline"
        title="From signal to signed"
        description={`${open.length} open opportunities worth ${formatEuro(open.reduce((s, l) => s + l.value, 0))}. Click a card to see activity or move it to another stage.`}
      />
      <PipelineBoard />
    </div>
  )
}

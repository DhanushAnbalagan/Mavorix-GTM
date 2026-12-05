import { PageHeader } from '@/components/shared/primitives'
import { AgentsView } from '@/components/agents/agents-view'

export default function AgentsPage() {
  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-6">
      <PageHeader
        eyebrow="AI Agents"
        title="Your autonomous research team"
        description="Six specialised agents discover, research, score and draft — every outreach step still waits for a human."
      />
      <AgentsView />
    </div>
  )
}

import { PageHeader } from '@/components/shared/primitives'
import { SettingsView } from '@/components/settings/settings-view'

export default function SettingsPage() {
  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-6">
      <PageHeader
        eyebrow="Settings"
        title="Workspace settings"
        description="Scoring model, compliance guardrails and connected data sources."
      />
      <SettingsView />
    </div>
  )
}

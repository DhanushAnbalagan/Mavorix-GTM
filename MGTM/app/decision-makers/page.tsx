import { PageHeader } from '@/components/shared/primitives'
import { ContactsView } from '@/components/contacts/contacts-view'

export default function DecisionMakersPage() {
  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-6">
      <PageHeader
        eyebrow="Decision Maker Intelligence"
        title="The people behind the signal"
        description="Buyers and champions researched from public professional sources, with contact permission checked before any outreach."
      />
      <ContactsView />
    </div>
  )
}

import { PageHeader } from '@/components/shared/primitives'
import { OutreachStudio } from '@/components/outreach/outreach-studio'

export default async function OutreachPage({
  searchParams,
}: {
  searchParams: Promise<{ contact?: string; company?: string }>
}) {
  const { contact, company } = await searchParams
  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-6">
      <PageHeader
        eyebrow="Outreach Studio"
        title="Signal-led messages, human-approved"
        description="AI drafts grounded in real buying signals. Nothing is sent without your explicit approval and a permitted channel."
      />
      <OutreachStudio key={`${contact}-${company}`} initialContactId={contact} initialCompanyId={company} />
    </div>
  )
}

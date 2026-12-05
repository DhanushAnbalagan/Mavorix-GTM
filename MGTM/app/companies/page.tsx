import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/shared/primitives'
import { CompaniesExplorer } from '@/components/companies/companies-explorer'

export default async function CompaniesPage({ searchParams }: { searchParams: Promise<{ company?: string }> }) {
  const { company } = await searchParams
  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-6">
      <PageHeader
        eyebrow="Company Intelligence"
        title="Company database"
        description="Every construction and manufacturing company MAVORIX is tracking across Germany, Austria and Switzerland — enriched, scored and matched to an offer."
        actions={
          <Button>
            <Plus />
            Add company
          </Button>
        }
      />
      <CompaniesExplorer key={company ?? 'none'} initialCompanyId={company} />
    </div>
  )
}

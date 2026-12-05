import Link from 'next/link'
import { Building, Factory, FileCheck2, Gavel, UserSearch } from 'lucide-react'
import { feedEvents } from '@/lib/data'
import { Panel } from '@/components/shared/primitives'

const ICONS = {
  tender: Gavel,
  expansion: Factory,
  research: UserSearch,
  offer: FileCheck2,
  project: Building,
} as const

export function IntelligenceFeed() {
  return (
    <Panel
      title={
        <span className="flex items-center gap-2">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
          </span>
          AI Intelligence Feed
        </span>
      }
      actions={
        <Link href="/signals" className="text-xs text-muted-foreground hover:text-foreground">
          All signals
        </Link>
      }
      bodyClassName="p-0"
    >
      <ul className="divide-y divide-border">
        {feedEvents.map((e) => {
          const Icon = ICONS[e.kind]
          return (
            <li key={e.id}>
              <Link href={`/companies?company=${e.companyId}`} className="flex gap-3 px-4 py-3 transition-colors hover:bg-accent/50">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-elevated">
                  <Icon className="size-3.5 text-primary" />
                </span>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[13px] font-medium">{e.title}</span>
                    <span className="shrink-0 font-mono text-[10px] text-muted-foreground">{e.time}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground text-pretty">{e.detail}</p>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}

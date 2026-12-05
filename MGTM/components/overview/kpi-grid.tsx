import { ArrowUpRight } from 'lucide-react'
import { kpis } from '@/lib/data'

export function KpiGrid() {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3 xl:grid-cols-6 gap-px">
      {kpis.map((k, i) => (
        <div key={k.label} className="flex flex-col gap-3 bg-card p-4">
          <span className="text-xs text-muted-foreground">{k.label}</span>
          <span
            className={
              i === 5
                ? 'text-2xl font-semibold tracking-tight text-primary tabular-nums'
                : 'text-2xl font-semibold tracking-tight tabular-nums'
            }
          >
            {k.value}
          </span>
          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="inline-flex items-center gap-0.5 font-mono text-primary">
              <ArrowUpRight className="size-3" />
              {k.delta}
            </span>
            <span className="truncate text-muted-foreground">{k.hint}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

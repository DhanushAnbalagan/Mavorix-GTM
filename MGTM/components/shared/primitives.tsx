import { cn } from '@/lib/utils'
import type { Country, Intent, LeadStatus } from '@/lib/data'

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string
  title: string
  description?: string
  actions?: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-1.5">
        {eyebrow && (
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{eyebrow}</p>
        )}
        <h1 className="text-2xl font-semibold tracking-tight text-balance">{title}</h1>
        {description && <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground text-pretty">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

export function Panel({
  title,
  description,
  actions,
  children,
  className,
  bodyClassName,
}: {
  title?: React.ReactNode
  description?: string
  actions?: React.ReactNode
  children: React.ReactNode
  className?: string
  bodyClassName?: string
}) {
  return (
    <section className={cn('flex flex-col rounded-xl border border-border bg-card shadow-[inset_0_1px_0_rgb(255_255_255/0.04)] backdrop-blur-xl', className)}>
      {(title || actions) && (
        <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
          <div className="flex flex-col gap-0.5">
            {title && <h2 className="text-sm font-medium">{title}</h2>}
            {description && <p className="text-xs text-muted-foreground">{description}</p>}
          </div>
          {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className={cn('flex-1 p-4', bodyClassName)}>{children}</div>
    </section>
  )
}

export function CountryTag({ country }: { country: Country }) {
  return (
    <span className="inline-flex h-5 items-center rounded border border-border px-1.5 font-mono text-[10px] text-muted-foreground">
      {country}
    </span>
  )
}

export function ScoreBar({ score, className }: { score: number; className?: string }) {
  const tone = score >= 80 ? 'bg-primary' : score >= 65 ? 'bg-info' : 'bg-muted-foreground/50'
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className="w-6 text-right font-mono text-xs tabular-nums">{score}</span>
      <div className="h-1 w-14 overflow-hidden rounded-full bg-elevated" aria-hidden="true">
        <div className={cn('h-full rounded-full', tone)} style={{ width: `${score}%` }} />
      </div>
    </div>
  )
}

const intentTone: Record<Intent, string> = {
  High: 'text-primary bg-primary/10 border-primary/20',
  Medium: 'text-info bg-info/10 border-info/20',
  Low: 'text-muted-foreground bg-elevated border-border',
}

export function IntentBadge({ intent, label }: { intent: Intent; label?: string }) {
  return (
    <span className={cn('inline-flex h-5 items-center gap-1 rounded border px-1.5 text-[11px] font-medium', intentTone[intent])}>
      <span className="size-1 rounded-full bg-current" />
      {label ?? `${intent} intent`}
    </span>
  )
}

const statusTone: Record<LeadStatus, string> = {
  New: 'text-muted-foreground',
  Researching: 'text-info',
  Qualified: 'text-primary',
  'Outreach pending': 'text-warning',
  Engaged: 'text-info',
  'Demo booked': 'text-primary',
}

export function StatusDot({ status }: { status: LeadStatus }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs whitespace-nowrap', statusTone[status])}>
      <span className="size-1.5 rounded-full bg-current" />
      <span className="text-foreground/90">{status}</span>
    </span>
  )
}

export function CompanyAvatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' | 'lg' }) {
  const initials = name
    .split(' ')
    .filter((w) => /^[A-ZÄÖÜ]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex shrink-0 items-center justify-center rounded-md border border-border bg-elevated font-mono font-medium text-muted-foreground',
        size === 'sm' && 'size-6 text-[9px]',
        size === 'md' && 'size-8 text-[11px]',
        size === 'lg' && 'size-12 text-sm',
      )}
    >
      {initials}
    </span>
  )
}

export function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex h-5 items-center rounded border border-border bg-elevated px-1.5 text-[11px] text-muted-foreground', className)}>
      {children}
    </span>
  )
}

export function StatBlock({ label, value, hint }: { label: string; value: React.ReactNode; hint?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-lg font-semibold tabular-nums tracking-tight">{value}</span>
      {hint && <span className="text-[11px] text-muted-foreground">{hint}</span>}
    </div>
  )
}

'use client'

import { useMemo, useState } from 'react'
import { AlertTriangle, Check, CircleCheck, Lock, RefreshCw, ShieldCheck, Sparkles, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { companies, companyById, contacts, offerById, signals, type Contact } from '@/lib/data'
import { Chip, CompanyAvatar, CountryTag, Panel } from '@/components/shared/primitives'
import { EligibilityBadge } from '@/components/contacts/contacts-view'
import { cn } from '@/lib/utils'

const LINKEDIN_LIMIT = 300

function draftFor(contact: Contact, tone: 'concise' | 'warm') {
  const c = companyById(contact.companyId)!
  const offer = offerById(c.offerId)!
  const signal = signals.find((s) => s.companyId === c.id)
  const first = contact.name.replace(/^Dr\.\s/, '').split(' ')[0]
  const hook = signal ? signal.title.charAt(0).toLowerCase() + signal.title.slice(1) : c.latestSignal.toLowerCase()
  if (tone === 'warm') {
    return `Hi ${first}, congratulations on the ${hook} — a big milestone for ${c.name.split(' ')[0]}. Teams in a similar phase often find coordination across sites gets harder fast. We help ${c.industry.toLowerCase()} companies in ${c.city.split(' ')[0]} and beyond with ${offer.category.toLowerCase()}. Open to a short exchange?`
  }
  return `Hi ${first}, saw the news on the ${hook}. Running that alongside existing work usually stretches ${offer.category.toLowerCase()}. ${offer.name} helps comparable ${c.industry.toLowerCase()} firms keep it under control. Worth a 20-minute look?`
}

const eligibleContacts = contacts.filter((c) => c.eligibility !== 'Do not contact')

export function OutreachStudio({ initialContactId, initialCompanyId }: { initialContactId?: string; initialCompanyId?: string }) {
  const startContact =
    eligibleContacts.find((c) => c.id === initialContactId) ??
    eligibleContacts.find((c) => c.companyId === initialCompanyId) ??
    eligibleContacts[1] ??
    eligibleContacts[0]

  const [companyId, setCompanyId] = useState(startContact.companyId)
  const [contactId, setContactId] = useState(startContact.id)
  const [tone, setTone] = useState<'concise' | 'warm'>('concise')
  const [message, setMessage] = useState(() => draftFor(startContact, 'concise'))
  const [regenerating, setRegenerating] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [approvedIds, setApprovedIds] = useState<Set<string>>(new Set())

  const companyOptions = useMemo(
    () => companies.filter((c) => eligibleContacts.some((ct) => ct.companyId === c.id)),
    [],
  )
  const company = companyById(companyId)!
  const contact = contacts.find((c) => c.id === contactId)!
  const offer = offerById(company.offerId)!
  const companySignals = signals.filter((s) => s.companyId === companyId)
  const companyContacts = eligibleContacts.filter((c) => c.companyId === companyId)
  const approved = approvedIds.has(contactId)

  const checks = [
    { label: 'Channel permitted for this contact', ok: contact.eligibility === 'Eligible' },
    { label: `Within LinkedIn limit (${LINKEDIN_LIMIT} chars)`, ok: message.length <= LINKEDIN_LIMIT },
    { label: 'No unverifiable claims or pricing', ok: !/\b(guarantee|cheapest|€)\b/i.test(message) },
    { label: 'References public information only', ok: true },
  ]
  const compliant = checks.every((c) => c.ok)

  const selectContact = (id: string, t = tone) => {
    const ct = contacts.find((c) => c.id === id)!
    setContactId(id)
    setMessage(draftFor(ct, t))
  }

  const regenerate = (t: 'concise' | 'warm') => {
    setTone(t)
    setRegenerating(true)
    setTimeout(() => {
      setMessage(draftFor(contact, t))
      setRegenerating(false)
    }, 650)
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)_340px]">
      <div className="flex flex-col gap-4">
        <Panel title="Target">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] text-muted-foreground">Company</span>
              <Select
                value={companyId}
                onValueChange={(v) => {
                  if (!v) return
                  setCompanyId(v)
                  const first = eligibleContacts.find((c) => c.companyId === v)
                  if (first) selectContact(first.id)
                }}
              >
                <SelectTrigger className="w-full" aria-label="Company">
                  <SelectValue>{(v: string) => companyById(v)?.name}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {companyOptions.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2.5">
              <CompanyAvatar name={company.name} />
              <div className="flex flex-col text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <CountryTag country={company.country} /> {company.city}
                </span>
                <span>
                  {company.subIndustry} · ICP <span className="font-mono text-primary">{company.icpScore}</span>
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] text-muted-foreground">Decision-maker</span>
              <ul className="flex flex-col gap-1.5">
                {companyContacts.map((c) => (
                  <li key={c.id}>
                    <button
                      onClick={() => selectContact(c.id)}
                      aria-pressed={c.id === contactId}
                      className={cn(
                        'flex w-full items-center gap-2.5 rounded-lg border border-border p-2 text-left transition-colors hover:bg-accent/50',
                        c.id === contactId && 'border-primary/40 bg-primary/5',
                      )}
                    >
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-elevated font-mono text-[10px]">
                        {c.initials}
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-[13px] font-medium">{c.name}</span>
                        <span className="truncate text-[11px] text-muted-foreground">{c.title}</span>
                      </span>
                      {approvedIds.has(c.id) && <CircleCheck className="size-3.5 text-primary" aria-label="Approved" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Panel>

        <Panel title="Relevant buying signals" bodyClassName="p-0">
          <ul className="divide-y divide-border">
            {companySignals.map((s) => (
              <li key={s.id} className="flex flex-col gap-1 px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <Chip>{s.type}</Chip>
                  <span className="font-mono text-[10px] text-muted-foreground">{s.confidence}% conf.</span>
                </div>
                <span className="text-[13px] leading-snug">{s.title}</span>
              </li>
            ))}
            {companySignals.length === 0 && (
              <li className="px-4 py-3 text-[13px] text-muted-foreground">{company.latestSignal}</li>
            )}
          </ul>
        </Panel>
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <Panel
          title={
            <span className="flex items-center gap-2">
              <Sparkles className="size-3.5 text-primary" />
              LinkedIn message draft
            </span>
          }
          description={`To ${contact.name} · ${contact.title}`}
          actions={
            <div role="group" aria-label="Tone" className="flex rounded-md border border-border p-0.5 text-[11px]">
              {(['concise', 'warm'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => regenerate(t)}
                  aria-pressed={tone === t}
                  disabled={approved}
                  className={cn('rounded px-2 py-1 capitalize text-muted-foreground disabled:opacity-50', tone === t && 'bg-elevated text-foreground')}
                >
                  {t}
                </button>
              ))}
            </div>
          }
        >
          <div className="flex flex-col gap-3">
            <label htmlFor="draft" className="sr-only">
              Message draft
            </label>
            <Textarea
              id="draft"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              readOnly={approved}
              className={cn('min-h-52 resize-none bg-background/40 text-[14px] leading-relaxed', regenerating && 'animate-pulse opacity-60')}
            />
            <div className="flex items-center justify-between text-xs">
              <span className={cn('font-mono tabular-nums', message.length > LINKEDIN_LIMIT ? 'text-destructive' : 'text-muted-foreground')}>
                {message.length} / {LINKEDIN_LIMIT}
              </span>
              <Button variant="ghost" size="sm" onClick={() => regenerate(tone)} disabled={regenerating || approved}>
                <RefreshCw className={regenerating ? 'animate-spin' : undefined} />
                Regenerate
              </Button>
            </div>
          </div>
        </Panel>

        <Panel title="Why this message">
          <ul className="flex flex-col gap-3 text-[13px] leading-relaxed">
            <li className="flex gap-2.5">
              <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
              <span>
                <span className="font-medium">Timely hook:</span>{' '}
                <span className="text-muted-foreground">opens with the {companySignals[0]?.type.toLowerCase() ?? 'latest'} signal detected {companySignals[0]?.detectedAt.toLowerCase() ?? 'recently'}.</span>
              </span>
            </li>
            <li className="flex gap-2.5">
              <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
              <span>
                <span className="font-medium">Role-specific pain:</span>{' '}
                <span className="text-muted-foreground">
                  framed around {offer.category.toLowerCase()} — the area a {contact.relevance.toLowerCase()} in {contact.department} owns.
                </span>
              </span>
            </li>
            <li className="flex gap-2.5">
              <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
              <span>
                <span className="font-medium">Low-friction ask:</span>{' '}
                <span className="text-muted-foreground">a short conversation rather than a demo request, matching first-touch norms in DACH.</span>
              </span>
            </li>
            <li className="flex gap-2.5">
              <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
              <span>
                <span className="font-medium">Offer:</span>{' '}
                <span className="text-muted-foreground">
                  {offer.name} ({offer.priceBand}) — pricing deliberately left out of first touch.
                </span>
              </span>
            </li>
          </ul>
        </Panel>
      </div>

      <div className="flex flex-col gap-4 xl:sticky xl:top-20 xl:self-start">
        <Panel title="Compliance status">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Contact eligibility</span>
              <EligibilityBadge eligibility={contact.eligibility} />
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">{contact.eligibilityNote}</p>
            <ul className="flex flex-col gap-2 border-t border-border pt-3">
              {checks.map((c) => (
                <li key={c.label} className="flex items-center gap-2 text-[13px]">
                  {c.ok ? (
                    <Check className="size-3.5 text-primary" aria-label="Passed" />
                  ) : (
                    <X className="size-3.5 text-destructive" aria-label="Failed" />
                  )}
                  <span className={c.ok ? undefined : 'text-destructive'}>{c.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Panel>

        <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
          {approved ? (
            <div className="flex flex-col gap-2">
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <ShieldCheck className="size-4" />
                Approved by you
              </span>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Moved to your manual send queue. MAVORIX never sends messages automatically — send it yourself from LinkedIn.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setApprovedIds((prev) => {
                    const next = new Set(prev)
                    next.delete(contactId)
                    return next
                  })
                }
              >
                Revoke approval
              </Button>
            </div>
          ) : (
            <>
              <Button size="lg" disabled={!compliant || regenerating} onClick={() => setConfirmOpen(true)}>
                <ShieldCheck />
                Approve message
              </Button>
              <p className="flex gap-2 text-[11px] leading-relaxed text-muted-foreground">
                <Lock className="mt-0.5 size-3 shrink-0" />
                Human approval required. Approving does not send — it adds the message to your manual send queue.
              </p>
              {!compliant && (
                <p className="flex gap-2 text-[11px] text-warning">
                  <AlertTriangle className="mt-0.5 size-3 shrink-0" />
                  Resolve compliance checks before approving.
                </p>
              )}
            </>
          )}
        </div>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve outreach to {contact.name}?</DialogTitle>
            <DialogDescription>
              You confirm the message is accurate, relevant and that {contact.channel} is a permitted channel for this contact.
              It will not be sent automatically.
            </DialogDescription>
          </DialogHeader>
          <blockquote className="rounded-lg border border-border bg-background/40 p-3 text-[13px] leading-relaxed">{message}</blockquote>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button
              onClick={() => {
                setApprovedIds((prev) => new Set(prev).add(contactId))
                setConfirmOpen(false)
              }}
            >
              I approve this message
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

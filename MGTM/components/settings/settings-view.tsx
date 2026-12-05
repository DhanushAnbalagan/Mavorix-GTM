'use client'

import { useState } from 'react'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Panel } from '@/components/shared/primitives'

const WEIGHTS = [
  { key: 'industry', label: 'Industry fit', value: 25 },
  { key: 'size', label: 'Company size', value: 20 },
  { key: 'signal', label: 'Signal strength', value: 30 },
  { key: 'tech', label: 'Digital maturity gap', value: 15 },
  { key: 'region', label: 'Region fit', value: 10 },
]

const COMPLIANCE = [
  { key: 'approval', label: 'Require human approval for every message', desc: 'Locked on. MAVORIX never sends outreach automatically.', locked: true, on: true },
  { key: 'optout', label: 'Honour opt-out and do-not-contact lists', desc: 'Contacts flagged by source or CRM are excluded from drafting.', locked: true, on: true },
  { key: 'public', label: 'Use public professional information only', desc: 'Research is restricted to company sites, registries and public profiles.', locked: true, on: true },
  { key: 'email', label: 'Block cold email in Germany (UWG §7)', desc: 'Only LinkedIn or warm channels for DE contacts without consent.', locked: false, on: true },
  { key: 'retention', label: 'Delete unqualified contact data after 90 days', desc: 'GDPR data minimisation for contacts that never progress.', locked: false, on: true },
]

const INTEGRATIONS = [
  { name: 'LinkedIn Sales Navigator', desc: 'Profile research and manual message sending', connected: true },
  { name: 'HubSpot CRM', desc: 'Two-way sync of companies, deals and activity', connected: true },
  { name: 'TED / DTAD tender feeds', desc: 'Public procurement awards across EU and DACH', connected: true },
  { name: 'Handelsregister', desc: 'German commercial register filings', connected: false },
  { name: 'Google Calendar', desc: 'Demo scheduling and availability', connected: false },
]

export function SettingsView() {
  const [weights, setWeights] = useState(WEIGHTS)
  const [compliance, setCompliance] = useState(COMPLIANCE)
  const [integrations, setIntegrations] = useState(INTEGRATIONS)
  const total = weights.reduce((s, w) => s + w.value, 0)

  return (
    <Tabs defaultValue="icp" className="flex flex-col gap-6">
      <TabsList>
        <TabsTrigger value="icp">ICP scoring</TabsTrigger>
        <TabsTrigger value="compliance">Compliance</TabsTrigger>
        <TabsTrigger value="integrations">Integrations</TabsTrigger>
      </TabsList>

      <TabsContent value="icp">
        <Panel
          title="ICP factor weights"
          description="How much each factor contributes to the 0–100 ICP score"
          actions={
            <span className={total === 100 ? 'font-mono text-xs text-primary' : 'font-mono text-xs text-warning'}>
              Total {total}%
            </span>
          }
        >
          <div className="flex max-w-2xl flex-col gap-5">
            {weights.map((w) => (
              <div key={w.key} className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor={`w-${w.key}`}>{w.label}</label>
                  <span className="font-mono tabular-nums">{w.value}%</span>
                </div>
                <input
                  id={`w-${w.key}`}
                  type="range"
                  min={0}
                  max={50}
                  step={5}
                  value={w.value}
                  onChange={(e) =>
                    setWeights((ws) => ws.map((x) => (x.key === w.key ? { ...x, value: Number(e.target.value) } : x)))
                  }
                  className="accent-primary"
                />
              </div>
            ))}
            <div className="flex gap-2">
              <Button disabled={total !== 100}>Save weights</Button>
              <Button variant="ghost" onClick={() => setWeights(WEIGHTS)}>
                Reset
              </Button>
            </div>
            {total !== 100 && <p className="text-xs text-warning">Weights must add up to 100%.</p>}
          </div>
        </Panel>
      </TabsContent>

      <TabsContent value="compliance">
        <Panel title="Outreach guardrails" description="Applied to every agent and every user in this workspace" bodyClassName="p-0">
          <ul className="divide-y divide-border">
            {compliance.map((c) => (
              <li key={c.key} className="flex items-center justify-between gap-6 px-4 py-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor={`c-${c.key}`} className="text-[13px] font-medium">
                    {c.label}
                  </label>
                  <span className="text-xs text-muted-foreground">{c.desc}</span>
                </div>
                <Switch
                  id={`c-${c.key}`}
                  checked={c.on}
                  disabled={c.locked}
                  onCheckedChange={(on) => setCompliance((cs) => cs.map((x) => (x.key === c.key ? { ...x, on } : x)))}
                />
              </li>
            ))}
          </ul>
        </Panel>
      </TabsContent>

      <TabsContent value="integrations">
        <Panel title="Data sources & tools" bodyClassName="p-0">
          <ul className="divide-y divide-border">
            {integrations.map((i) => (
              <li key={i.name} className="flex items-center justify-between gap-6 px-4 py-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] font-medium">{i.name}</span>
                  <span className="text-xs text-muted-foreground">{i.desc}</span>
                </div>
                <Button
                  variant={i.connected ? 'outline' : 'default'}
                  size="sm"
                  onClick={() =>
                    setIntegrations((is) => is.map((x) => (x.name === i.name ? { ...x, connected: !x.connected } : x)))
                  }
                >
                  {i.connected ? 'Disconnect' : 'Connect'}
                </Button>
              </li>
            ))}
          </ul>
        </Panel>
      </TabsContent>
    </Tabs>
  )
}

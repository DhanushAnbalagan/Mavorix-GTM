// All data in this file is fictional demo data for the MAVORIX GTM prototype.

export type Country = 'DE' | 'AT' | 'CH'
export type Industry = 'Construction' | 'Manufacturing'
export type Intent = 'High' | 'Medium' | 'Low'
export type SignalType =
  | 'Tender awarded'
  | 'Hiring activity'
  | 'Company expansion'
  | 'New construction project'
  | 'Operational change'
  | 'Digital transformation'

export type LeadStatus =
  | 'New'
  | 'Researching'
  | 'Qualified'
  | 'Outreach pending'
  | 'Engaged'
  | 'Demo booked'

export const COUNTRY_LABEL: Record<Country, string> = {
  DE: 'Germany',
  AT: 'Austria',
  CH: 'Switzerland',
}

export type Offer = {
  id: string
  name: string
  category: string
  industry: Industry | 'Both'
  description: string
  priceBand: string
  avgDeal: number
  fitDrivers: string[]
}

export const offers: Offer[] = [
  {
    id: 'fieldops',
    name: 'FieldOps Suite',
    category: 'Site operations',
    industry: 'Construction',
    description: 'Digital site diaries, crew scheduling and subcontractor coordination for multi-site contractors.',
    priceBand: '€24k – €48k ARR',
    avgDeal: 36000,
    fitDrivers: ['3+ concurrent sites', 'Field crew > 80', 'Paper-based reporting'],
  },
  {
    id: 'tenderflow',
    name: 'TenderFlow',
    category: 'Bid management',
    industry: 'Construction',
    description: 'Public tender monitoring, bid calculation and compliance document assembly (VOB/A, ÖNORM).',
    priceBand: '€12k – €30k ARR',
    avgDeal: 21000,
    fitDrivers: ['Public-sector revenue share', 'Recent tender wins', 'Bid team in place'],
  },
  {
    id: 'plantsync',
    name: 'PlantSync MES',
    category: 'Manufacturing execution',
    industry: 'Manufacturing',
    description: 'Shop-floor execution, OEE tracking and machine connectivity for discrete manufacturers.',
    priceBand: '€60k – €140k ARR',
    avgDeal: 95000,
    fitDrivers: ['New production line', 'Multi-plant footprint', 'Legacy MES / spreadsheets'],
  },
  {
    id: 'qualityos',
    name: 'QualityOS',
    category: 'Quality management',
    industry: 'Manufacturing',
    description: 'CAPA workflows, supplier audits and ISO 9001 / IATF 16949 documentation.',
    priceBand: '€30k – €70k ARR',
    avgDeal: 48000,
    fitDrivers: ['Certification renewal', 'Automotive supply chain', 'Quality hiring'],
  },
  {
    id: 'predict',
    name: 'Predictive Maintenance',
    category: 'Asset intelligence',
    industry: 'Both',
    description: 'Sensor-driven failure prediction for production machinery and heavy construction equipment.',
    priceBand: '€40k – €90k ARR',
    avgDeal: 62000,
    fitDrivers: ['Large machine fleet', 'Downtime incidents', 'Maintenance team > 10'],
  },
]

export type IcpBreakdown = {
  industryFit: number
  sizeFit: number
  signalStrength: number
  techMaturity: number
  regionFit: number
}

export type TimelineEvent = {
  date: string
  label: string
  kind: 'signal' | 'research' | 'outreach' | 'meeting' | 'note'
}

export type Company = {
  id: string
  name: string
  domain: string
  country: Country
  city: string
  industry: Industry
  subIndustry: string
  employees: number
  revenue: number
  founded: number
  icpScore: number
  intent: Intent
  latestSignal: string
  signalCategory: SignalType
  offerId: string
  status: LeadStatus
  lastUpdated: string
  description: string
  activities: string[]
  icp: IcpBreakdown
  reasoning: string[]
  timeline: TimelineEvent[]
}

export const companies: Company[] = [
  {
    id: 'hartmann-bau',
    name: 'Hartmann Bau GmbH',
    domain: 'hartmann-bau.example',
    country: 'DE',
    city: 'Stuttgart',
    industry: 'Construction',
    subIndustry: 'Civil engineering',
    employees: 640,
    revenue: 182,
    founded: 1964,
    icpScore: 94,
    intent: 'High',
    latestSignal: 'Awarded €38M B10 bridge rehabilitation tender',
    signalCategory: 'Tender awarded',
    offerId: 'fieldops',
    status: 'Qualified',
    lastUpdated: '2h ago',
    description:
      'Family-owned civil engineering contractor specialising in bridge, road and tunnel infrastructure across Baden-Württemberg and Bavaria.',
    activities: ['Bridge construction', 'Road infrastructure', 'Tunnel rehabilitation', 'Public works'],
    icp: { industryFit: 98, sizeFit: 92, signalStrength: 96, techMaturity: 84, regionFit: 100 },
    reasoning: [
      'New multi-year public contract increases site coordination complexity across 4 concurrent sites.',
      'Job postings for 6 site managers mention "digitale Bautagebücher" as a requirement.',
      'Company size (640) sits in the core band where FieldOps has a 41% historical win rate.',
    ],
    timeline: [
      { date: 'Today, 09:14', label: 'Tender award detected via TED / Bund.de', kind: 'signal' },
      { date: 'Today, 09:20', label: 'ICP score recalculated: 88 → 94', kind: 'research' },
      { date: 'Yesterday', label: 'Decision-maker research completed (3 contacts)', kind: 'research' },
      { date: '3 days ago', label: 'Hiring signal: 6 site manager roles', kind: 'signal' },
    ],
  },
  {
    id: 'alpenwerk',
    name: 'Alpenwerk Präzision AG',
    domain: 'alpenwerk.example',
    country: 'CH',
    city: 'Winterthur',
    industry: 'Manufacturing',
    subIndustry: 'Precision components',
    employees: 410,
    revenue: 96,
    founded: 1981,
    icpScore: 91,
    intent: 'High',
    latestSignal: 'Commissioning second CNC production hall',
    signalCategory: 'Company expansion',
    offerId: 'plantsync',
    status: 'Researching',
    lastUpdated: '4h ago',
    description:
      'Manufacturer of high-precision turned and milled components for medtech and aerospace OEMs.',
    activities: ['CNC machining', 'Medtech components', 'Aerospace parts', 'Contract manufacturing'],
    icp: { industryFit: 95, sizeFit: 88, signalStrength: 93, techMaturity: 86, regionFit: 92 },
    reasoning: [
      'Building permit and press release confirm a 6,500 m² hall with 22 new machining centres.',
      'Current shop-floor tracking relies on a legacy in-house system (job posting evidence).',
      'Medtech traceability requirements raise urgency for an MES with full lot genealogy.',
    ],
    timeline: [
      { date: 'Today, 07:42', label: 'Expansion press release detected', kind: 'signal' },
      { date: 'Yesterday', label: 'Firmographics enriched', kind: 'research' },
      { date: '1 week ago', label: 'Hiring: MES / IT-OT integration engineer', kind: 'signal' },
    ],
  },
  {
    id: 'steiner-hochbau',
    name: 'Steiner Hochbau GmbH',
    domain: 'steiner-hochbau.example',
    country: 'AT',
    city: 'Linz',
    industry: 'Construction',
    subIndustry: 'Building construction',
    employees: 320,
    revenue: 74,
    founded: 1972,
    icpScore: 89,
    intent: 'High',
    latestSignal: 'Won Linz residential quarter (412 units)',
    signalCategory: 'New construction project',
    offerId: 'fieldops',
    status: 'Outreach pending',
    lastUpdated: '6h ago',
    description:
      'General contractor for residential and commercial buildings in Upper Austria and Salzburg.',
    activities: ['Residential construction', 'Commercial buildings', 'Timber hybrid'],
    icp: { industryFit: 96, sizeFit: 84, signalStrength: 90, techMaturity: 78, regionFit: 95 },
    reasoning: [
      'Largest project in company history — 412 units over 3 phases with 14 subcontractors.',
      'Site documentation currently paper-based according to a public interview with the COO.',
    ],
    timeline: [
      { date: 'Today, 05:10', label: 'Project award detected in regional press', kind: 'signal' },
      { date: 'Yesterday', label: 'Outreach draft generated — awaiting approval', kind: 'outreach' },
    ],
  },
  {
    id: 'rheinmetall-form',
    name: 'Rheinform Kunststofftechnik GmbH',
    domain: 'rheinform.example',
    country: 'DE',
    city: 'Düsseldorf',
    industry: 'Manufacturing',
    subIndustry: 'Plastics & injection moulding',
    employees: 780,
    revenue: 210,
    founded: 1958,
    icpScore: 87,
    intent: 'High',
    latestSignal: 'IATF 16949 recertification due Q3',
    signalCategory: 'Operational change',
    offerId: 'qualityos',
    status: 'Engaged',
    lastUpdated: '1d ago',
    description:
      'Tier-2 automotive supplier of injection-moulded interior and under-hood components.',
    activities: ['Injection moulding', 'Automotive tier-2', 'Tooling'],
    icp: { industryFit: 92, sizeFit: 90, signalStrength: 82, techMaturity: 80, regionFit: 98 },
    reasoning: [
      'Recertification audit window opens in Q3; 2 quality engineer roles open.',
      'Supplier audit backlog mentioned in annual report.',
    ],
    timeline: [
      { date: '1 day ago', label: 'Replied to LinkedIn message', kind: 'outreach' },
      { date: '4 days ago', label: 'Outreach approved & sent by J. Weber', kind: 'outreach' },
      { date: '2 weeks ago', label: 'Quality hiring signal', kind: 'signal' },
    ],
  },
  {
    id: 'bergmann-tiefbau',
    name: 'Bergmann Tiefbau AG',
    domain: 'bergmann-tiefbau.example',
    country: 'CH',
    city: 'Bern',
    industry: 'Construction',
    subIndustry: 'Civil & underground',
    employees: 260,
    revenue: 68,
    founded: 1990,
    icpScore: 84,
    intent: 'High',
    latestSignal: 'Hiring 4 bid calculators (Kalkulatoren)',
    signalCategory: 'Hiring activity',
    offerId: 'tenderflow',
    status: 'Qualified',
    lastUpdated: '1d ago',
    description: 'Underground and utilities contractor with strong public-sector exposure in the Bern canton.',
    activities: ['Utilities', 'Underground works', 'Municipal infrastructure'],
    icp: { industryFit: 94, sizeFit: 76, signalStrength: 86, techMaturity: 72, regionFit: 90 },
    reasoning: [
      '~70% of revenue from public tenders on simap.ch.',
      'Bid team expanding by 4 — strong indicator of tender volume growth.',
    ],
    timeline: [{ date: '1 day ago', label: 'Hiring signal detected', kind: 'signal' }],
  },
  {
    id: 'donau-stahl',
    name: 'Donau Stahlbau GmbH',
    domain: 'donau-stahlbau.example',
    country: 'AT',
    city: 'Krems',
    industry: 'Manufacturing',
    subIndustry: 'Steel fabrication',
    employees: 540,
    revenue: 128,
    founded: 1949,
    icpScore: 82,
    intent: 'Medium',
    latestSignal: 'Announced €12M digital factory programme',
    signalCategory: 'Digital transformation',
    offerId: 'predict',
    status: 'Researching',
    lastUpdated: '2d ago',
    description: 'Structural steel fabricator for industrial halls, bridges and energy infrastructure.',
    activities: ['Structural steel', 'Bridges', 'Energy infrastructure'],
    icp: { industryFit: 86, sizeFit: 88, signalStrength: 80, techMaturity: 74, regionFit: 88 },
    reasoning: ['Programme explicitly lists "condition monitoring" as phase-2 workstream.'],
    timeline: [{ date: '2 days ago', label: 'Digital programme press release', kind: 'signal' }],
  },
  {
    id: 'kessler-maschinen',
    name: 'Kessler Maschinenbau KG',
    domain: 'kessler-mb.example',
    country: 'DE',
    city: 'Augsburg',
    industry: 'Manufacturing',
    subIndustry: 'Machinery',
    employees: 1150,
    revenue: 340,
    founded: 1921,
    icpScore: 80,
    intent: 'Medium',
    latestSignal: 'New COO appointed from Siemens',
    signalCategory: 'Operational change',
    offerId: 'plantsync',
    status: 'New',
    lastUpdated: '2d ago',
    description: 'Builder of packaging and filling machinery for food & beverage producers.',
    activities: ['Packaging machinery', 'Filling lines', 'Aftermarket service'],
    icp: { industryFit: 88, sizeFit: 70, signalStrength: 78, techMaturity: 82, regionFit: 98 },
    reasoning: ['New operations leaders typically re-evaluate shop-floor tooling within 6 months.'],
    timeline: [{ date: '2 days ago', label: 'Leadership change detected', kind: 'signal' }],
  },
  {
    id: 'vogel-holzbau',
    name: 'Vogel Holzbau AG',
    domain: 'vogel-holzbau.example',
    country: 'CH',
    city: 'Luzern',
    industry: 'Construction',
    subIndustry: 'Timber construction',
    employees: 180,
    revenue: 41,
    founded: 2003,
    icpScore: 78,
    intent: 'Medium',
    latestSignal: 'Opened prefabrication plant in Emmen',
    signalCategory: 'Company expansion',
    offerId: 'fieldops',
    status: 'Demo booked',
    lastUpdated: '3d ago',
    description: 'Timber and modular construction specialist for schools and residential projects.',
    activities: ['Timber construction', 'Prefabrication', 'Modular schools'],
    icp: { industryFit: 90, sizeFit: 66, signalStrength: 80, techMaturity: 80, regionFit: 88 },
    reasoning: ['Prefab plant adds factory-to-site logistics that FieldOps covers natively.'],
    timeline: [
      { date: '3 days ago', label: 'Demo scheduled for 14 May', kind: 'meeting' },
      { date: '1 week ago', label: 'Positive reply from Head of Operations', kind: 'outreach' },
    ],
  },
  {
    id: 'brandl-elektro',
    name: 'Brandl Elektrotechnik GmbH',
    domain: 'brandl-elektro.example',
    country: 'AT',
    city: 'Graz',
    industry: 'Construction',
    subIndustry: 'Electrical contracting',
    employees: 220,
    revenue: 38,
    founded: 1988,
    icpScore: 74,
    intent: 'Medium',
    latestSignal: 'Framework contract with ASFINAG',
    signalCategory: 'Tender awarded',
    offerId: 'tenderflow',
    status: 'New',
    lastUpdated: '3d ago',
    description: 'Electrical installation contractor for infrastructure and industrial facilities.',
    activities: ['Electrical installation', 'Tunnel systems', 'Industrial facilities'],
    icp: { industryFit: 80, sizeFit: 70, signalStrength: 82, techMaturity: 66, regionFit: 90 },
    reasoning: ['Framework contract implies recurring call-off bids over 4 years.'],
    timeline: [{ date: '3 days ago', label: 'Framework award detected', kind: 'signal' }],
  },
  {
    id: 'lindner-guss',
    name: 'Lindner Gießerei GmbH',
    domain: 'lindner-guss.example',
    country: 'DE',
    city: 'Chemnitz',
    industry: 'Manufacturing',
    subIndustry: 'Foundry',
    employees: 390,
    revenue: 88,
    founded: 1936,
    icpScore: 71,
    intent: 'Medium',
    latestSignal: 'Hiring maintenance planner (Instandhaltung)',
    signalCategory: 'Hiring activity',
    offerId: 'predict',
    status: 'New',
    lastUpdated: '4d ago',
    description: 'Iron and aluminium foundry supplying housings for pumps and compressors.',
    activities: ['Iron casting', 'Aluminium casting', 'Machining'],
    icp: { industryFit: 78, sizeFit: 84, signalStrength: 66, techMaturity: 58, regionFit: 96 },
    reasoning: ['Two unplanned furnace outages reported in local press this year.'],
    timeline: [{ date: '4 days ago', label: 'Hiring signal detected', kind: 'signal' }],
  },
  {
    id: 'meier-infra',
    name: 'Meier Infrastruktur AG',
    domain: 'meier-infra.example',
    country: 'CH',
    city: 'Zürich',
    industry: 'Construction',
    subIndustry: 'Rail infrastructure',
    employees: 860,
    revenue: 240,
    founded: 1955,
    icpScore: 69,
    intent: 'Low',
    latestSignal: 'SBB maintenance tender shortlisted',
    signalCategory: 'Tender awarded',
    offerId: 'tenderflow',
    status: 'New',
    lastUpdated: '5d ago',
    description: 'Rail track and catenary construction contractor.',
    activities: ['Rail track', 'Catenary systems', 'Maintenance'],
    icp: { industryFit: 84, sizeFit: 62, signalStrength: 58, techMaturity: 70, regionFit: 72 },
    reasoning: ['Shortlist only — confidence lower until award confirmed.'],
    timeline: [{ date: '5 days ago', label: 'Shortlist detected', kind: 'signal' }],
  },
  {
    id: 'pichler-metall',
    name: 'Pichler Metallverarbeitung GmbH',
    domain: 'pichler-metall.example',
    country: 'AT',
    city: 'Wels',
    industry: 'Manufacturing',
    subIndustry: 'Sheet metal',
    employees: 140,
    revenue: 26,
    founded: 1997,
    icpScore: 63,
    intent: 'Low',
    latestSignal: 'ERP migration to SAP S/4HANA announced',
    signalCategory: 'Digital transformation',
    offerId: 'qualityos',
    status: 'New',
    lastUpdated: '1w ago',
    description: 'Sheet metal processing and laser cutting for agricultural machinery OEMs.',
    activities: ['Laser cutting', 'Bending', 'Welding'],
    icp: { industryFit: 74, sizeFit: 52, signalStrength: 60, techMaturity: 64, regionFit: 86 },
    reasoning: ['Below core size band; ERP project may absorb budget in 2026.'],
    timeline: [{ date: '1 week ago', label: 'ERP announcement detected', kind: 'signal' }],
  },
]

export const companyById = (id: string) => companies.find((c) => c.id === id)
export const offerById = (id: string) => offers.find((o) => o.id === id)

export type Signal = {
  id: string
  companyId: string
  type: SignalType
  title: string
  summary: string
  detectedAt: string
  detectedDaysAgo: number
  sourceLabel: string
  sourceUrl: string
  confidence: number
  relevance: Intent
  nextAction: string
}

export const signals: Signal[] = [
  {
    id: 's1',
    companyId: 'hartmann-bau',
    type: 'Tender awarded',
    title: '€38M B10 bridge rehabilitation contract awarded',
    summary: 'Contract award notice lists Hartmann Bau as lead contractor for a 3-year bridge rehabilitation programme with 4 concurrent sites.',
    detectedAt: 'Today, 09:14',
    detectedDaysAgo: 0,
    sourceLabel: 'TED Contract Award Notice',
    sourceUrl: 'https://ted.europa.eu/example-notice',
    confidence: 97,
    relevance: 'High',
    nextAction: 'Approve LinkedIn outreach to Head of Construction Operations',
  },
  {
    id: 's2',
    companyId: 'alpenwerk',
    type: 'Company expansion',
    title: 'Second CNC production hall (6,500 m²) commissioning',
    summary: 'Press release confirms 22 new machining centres and 60 new hires over 18 months.',
    detectedAt: 'Today, 07:42',
    detectedDaysAgo: 0,
    sourceLabel: 'Company press release',
    sourceUrl: 'https://alpenwerk.example/news/hall-2',
    confidence: 94,
    relevance: 'High',
    nextAction: 'Run decision-maker research for plant leadership',
  },
  {
    id: 's3',
    companyId: 'steiner-hochbau',
    type: 'New construction project',
    title: 'Linz residential quarter — 412 units, 3 phases',
    summary: 'Regional press reports Steiner Hochbau as general contractor; construction start in September.',
    detectedAt: 'Today, 05:10',
    detectedDaysAgo: 0,
    sourceLabel: 'Regional news article',
    sourceUrl: 'https://news.example.at/linz-quartier',
    confidence: 88,
    relevance: 'High',
    nextAction: 'Review pending outreach draft',
  },
  {
    id: 's4',
    companyId: 'bergmann-tiefbau',
    type: 'Hiring activity',
    title: '4 open roles for bid calculators (Kalkulator:in)',
    summary: 'Roles posted within 10 days on company careers page and jobs.ch, citing growing tender volume.',
    detectedAt: 'Yesterday',
    detectedDaysAgo: 1,
    sourceLabel: 'Careers page',
    sourceUrl: 'https://bergmann-tiefbau.example/jobs',
    confidence: 91,
    relevance: 'High',
    nextAction: 'Match TenderFlow offer and draft message to Head of Estimating',
  },
  {
    id: 's5',
    companyId: 'rheinmetall-form',
    type: 'Operational change',
    title: 'IATF 16949 recertification window opens Q3',
    summary: 'Certificate registry shows expiry in October; 2 quality engineer vacancies open.',
    detectedAt: '2 days ago',
    detectedDaysAgo: 2,
    sourceLabel: 'IATF certificate database',
    sourceUrl: 'https://iatf.example/registry',
    confidence: 86,
    relevance: 'High',
    nextAction: 'Prepare demo agenda focused on supplier audits',
  },
  {
    id: 's6',
    companyId: 'donau-stahl',
    type: 'Digital transformation',
    title: '€12M digital factory programme announced',
    summary: 'Programme phases include MES rollout (2025) and condition monitoring (2026).',
    detectedAt: '2 days ago',
    detectedDaysAgo: 2,
    sourceLabel: 'Annual report 2024',
    sourceUrl: 'https://donau-stahlbau.example/ir/report-2024.pdf',
    confidence: 82,
    relevance: 'Medium',
    nextAction: 'Monitor for condition-monitoring RFP',
  },
  {
    id: 's7',
    companyId: 'kessler-maschinen',
    type: 'Operational change',
    title: 'New COO appointed (ex-Siemens Digital Industries)',
    summary: 'Leadership change announced on company news page and LinkedIn.',
    detectedAt: '2 days ago',
    detectedDaysAgo: 2,
    sourceLabel: 'Company news',
    sourceUrl: 'https://kessler-mb.example/news/coo',
    confidence: 95,
    relevance: 'Medium',
    nextAction: 'Wait 30 days, then introduce PlantSync',
  },
  {
    id: 's8',
    companyId: 'vogel-holzbau',
    type: 'Company expansion',
    title: 'Prefabrication plant opened in Emmen',
    summary: 'New 9,000 m² facility for timber module prefabrication.',
    detectedAt: '3 days ago',
    detectedDaysAgo: 3,
    sourceLabel: 'Local business news',
    sourceUrl: 'https://news.example.ch/emmen-holzbau',
    confidence: 90,
    relevance: 'Medium',
    nextAction: 'Prepare demo for 14 May',
  },
  {
    id: 's9',
    companyId: 'brandl-elektro',
    type: 'Tender awarded',
    title: '4-year ASFINAG framework contract for tunnel electrics',
    summary: 'Framework award listed on the Austrian procurement portal.',
    detectedAt: '3 days ago',
    detectedDaysAgo: 3,
    sourceLabel: 'USP Procurement Portal',
    sourceUrl: 'https://procurement.example.gv.at/notice',
    confidence: 89,
    relevance: 'Medium',
    nextAction: 'Score ICP and research estimating team',
  },
  {
    id: 's10',
    companyId: 'lindner-guss',
    type: 'Hiring activity',
    title: 'Hiring maintenance planner for furnace operations',
    summary: 'Posting references "Reduzierung ungeplanter Stillstände".',
    detectedAt: '4 days ago',
    detectedDaysAgo: 4,
    sourceLabel: 'StepStone listing',
    sourceUrl: 'https://jobs.example.de/lindner-instandhaltung',
    confidence: 74,
    relevance: 'Medium',
    nextAction: 'Enrich maintenance leadership contacts',
  },
  {
    id: 's11',
    companyId: 'meier-infra',
    type: 'Tender awarded',
    title: 'Shortlisted for SBB track maintenance tender',
    summary: 'Shortlist only — award expected in 6 weeks.',
    detectedAt: '5 days ago',
    detectedDaysAgo: 5,
    sourceLabel: 'simap.ch',
    sourceUrl: 'https://simap.example.ch/notice',
    confidence: 61,
    relevance: 'Low',
    nextAction: 'Set watch for award decision',
  },
  {
    id: 's12',
    companyId: 'pichler-metall',
    type: 'Digital transformation',
    title: 'SAP S/4HANA migration announced',
    summary: 'Partner press release names Pichler as reference project.',
    detectedAt: '1 week ago',
    detectedDaysAgo: 7,
    sourceLabel: 'Partner press release',
    sourceUrl: 'https://partner.example/pichler-s4',
    confidence: 70,
    relevance: 'Low',
    nextAction: 'Deprioritise until ERP go-live',
  },
]

export type Relevance = 'Economic buyer' | 'Champion' | 'Technical evaluator' | 'Influencer'
export type Eligibility = 'Eligible' | 'Restricted' | 'Do not contact'

export type Contact = {
  id: string
  name: string
  initials: string
  title: string
  companyId: string
  department: string
  relevance: Relevance
  relevanceScore: number
  publicInfo: string
  notes: string
  source: string
  channel: string
  eligibility: Eligibility
  eligibilityNote: string
}

export const contacts: Contact[] = [
  {
    id: 'c1',
    name: 'Dr. Katrin Hartmann',
    initials: 'KH',
    title: 'Managing Director',
    companyId: 'hartmann-bau',
    department: 'Executive',
    relevance: 'Economic buyer',
    relevanceScore: 92,
    publicInfo: 'Third-generation owner. Speaker at Bauindustrie BW digitalisation forum 2024.',
    notes: 'Publicly advocates for digital site documentation. Final sign-off on software > €25k.',
    source: 'Company imprint, conference agenda',
    channel: 'LinkedIn',
    eligibility: 'Eligible',
    eligibilityNote: 'LinkedIn message permitted. No email consent recorded (UWG §7).',
  },
  {
    id: 'c2',
    name: 'Markus Feldner',
    initials: 'MF',
    title: 'Head of Construction Operations',
    companyId: 'hartmann-bau',
    department: 'Operations',
    relevance: 'Champion',
    relevanceScore: 96,
    publicInfo: '14 years at Hartmann. Leads site managers across 12 active projects.',
    notes: 'Posted about crew scheduling bottlenecks last month. Likely day-to-day owner of FieldOps.',
    source: 'Public LinkedIn profile',
    channel: 'LinkedIn',
    eligibility: 'Eligible',
    eligibilityNote: 'LinkedIn message permitted.',
  },
  {
    id: 'c3',
    name: 'Sabine Rüegg',
    initials: 'SR',
    title: 'Head of Production',
    companyId: 'alpenwerk',
    department: 'Production',
    relevance: 'Economic buyer',
    relevanceScore: 90,
    publicInfo: 'Quoted in the Hall 2 press release as project owner.',
    notes: 'Owns the expansion budget. Medtech traceability is a stated priority.',
    source: 'Press release',
    channel: 'LinkedIn',
    eligibility: 'Eligible',
    eligibilityNote: 'LinkedIn message permitted. Swiss UWG Art. 3 respected.',
  },
  {
    id: 'c4',
    name: 'Lukas Brunner',
    initials: 'LB',
    title: 'IT/OT Integration Lead',
    companyId: 'alpenwerk',
    department: 'IT',
    relevance: 'Technical evaluator',
    relevanceScore: 78,
    publicInfo: 'Joined 2023 from a machine builder. OPC UA contributor.',
    notes: 'Will evaluate machine connectivity. Prefers technical documentation over sales decks.',
    source: 'Public LinkedIn profile',
    channel: 'LinkedIn',
    eligibility: 'Eligible',
    eligibilityNote: 'LinkedIn message permitted.',
  },
  {
    id: 'c5',
    name: 'Thomas Steiner',
    initials: 'TS',
    title: 'Chief Operating Officer',
    companyId: 'steiner-hochbau',
    department: 'Executive',
    relevance: 'Economic buyer',
    relevanceScore: 94,
    publicInfo: 'Gave an interview on paper-based site processes to a trade magazine.',
    notes: 'Strong pain articulated publicly. Pending outreach draft awaiting approval.',
    source: 'Trade magazine interview',
    channel: 'LinkedIn',
    eligibility: 'Eligible',
    eligibilityNote: 'LinkedIn message permitted.',
  },
  {
    id: 'c6',
    name: 'Andrea Kowalski',
    initials: 'AK',
    title: 'Head of Quality Management',
    companyId: 'rheinmetall-form',
    department: 'Quality',
    relevance: 'Champion',
    relevanceScore: 88,
    publicInfo: 'IATF auditor certification. Active in VDA QMC working group.',
    notes: 'Replied positively. Asked for supplier audit module details.',
    source: 'Public LinkedIn profile',
    channel: 'LinkedIn + Email (opt-in)',
    eligibility: 'Eligible',
    eligibilityNote: 'Email opt-in recorded 02 May via webinar registration.',
  },
  {
    id: 'c7',
    name: 'Reto Bergmann',
    initials: 'RB',
    title: 'Head of Estimating',
    companyId: 'bergmann-tiefbau',
    department: 'Estimating',
    relevance: 'Champion',
    relevanceScore: 84,
    publicInfo: 'Hiring manager for the 4 open calculator roles.',
    notes: 'Bid team growth suggests capacity pressure.',
    source: 'Job postings',
    channel: 'LinkedIn',
    eligibility: 'Eligible',
    eligibilityNote: 'LinkedIn message permitted.',
  },
  {
    id: 'c8',
    name: 'Johann Gruber',
    initials: 'JG',
    title: 'Plant Manager',
    companyId: 'donau-stahl',
    department: 'Production',
    relevance: 'Influencer',
    relevanceScore: 70,
    publicInfo: 'Leads Krems plant (320 staff).',
    notes: 'Opted out of vendor contact via company policy page.',
    source: 'Company website',
    channel: '—',
    eligibility: 'Do not contact',
    eligibilityNote: 'Company-wide vendor contact opt-out published. Do not contact.',
  },
  {
    id: 'c9',
    name: 'Claudia Vogel',
    initials: 'CV',
    title: 'Head of Operations',
    companyId: 'vogel-holzbau',
    department: 'Operations',
    relevance: 'Champion',
    relevanceScore: 89,
    publicInfo: 'Co-founder. Leads the Emmen prefab plant launch.',
    notes: 'Demo booked for 14 May. Interested in factory-to-site logistics.',
    source: 'Company website',
    channel: 'Email (opt-in)',
    eligibility: 'Eligible',
    eligibilityNote: 'Email opt-in via demo request form.',
  },
  {
    id: 'c10',
    name: 'Stefan Lindner',
    initials: 'SL',
    title: 'Head of Maintenance',
    companyId: 'lindner-guss',
    department: 'Maintenance',
    relevance: 'Technical evaluator',
    relevanceScore: 72,
    publicInfo: 'Hiring manager for maintenance planner role.',
    notes: 'Only professional profile found; no direct channel verified yet.',
    source: 'Job posting',
    channel: '—',
    eligibility: 'Restricted',
    eligibilityNote: 'No verified channel. Research required before outreach.',
  },
]

export type AgentStatus = 'Running' | 'Idle' | 'Degraded' | 'Paused'

export type AgentRun = {
  id: string
  time: string
  task: string
  result: 'Success' | 'Warning' | 'Failed'
  duration: string
}

export type Agent = {
  id: string
  name: string
  description: string
  status: AgentStatus
  lastExecution: string
  tasksCompleted: number
  errorCount: number
  successRate: number
  queue: number
  history: AgentRun[]
}

export const agents: Agent[] = [
  {
    id: 'research',
    name: 'Company Research Agent',
    description: 'Enriches firmographics, business activities and web presence for discovered companies.',
    status: 'Running',
    lastExecution: '2 min ago',
    tasksCompleted: 1284,
    errorCount: 3,
    successRate: 99.2,
    queue: 18,
    history: [
      { id: 'r1', time: '09:31', task: 'Enrich Alpenwerk Präzision AG', result: 'Success', duration: '42s' },
      { id: 'r2', time: '09:24', task: 'Enrich Brandl Elektrotechnik GmbH', result: 'Success', duration: '38s' },
      { id: 'r3', time: '09:12', task: 'Enrich Meier Infrastruktur AG', result: 'Warning', duration: '1m 04s' },
      { id: 'r4', time: '08:58', task: 'Enrich Lindner Gießerei GmbH', result: 'Success', duration: '35s' },
    ],
  },
  {
    id: 'signals',
    name: 'Buying Signal Detection Agent',
    description: 'Monitors tender portals, press, job boards and registries across DACH.',
    status: 'Running',
    lastExecution: 'Just now',
    tasksCompleted: 6412,
    errorCount: 12,
    successRate: 98.1,
    queue: 64,
    history: [
      { id: 'g1', time: '09:33', task: 'Scan TED + Bund.de tender awards', result: 'Success', duration: '2m 11s' },
      { id: 'g2', time: '09:14', task: 'Detected: Hartmann Bau tender award', result: 'Success', duration: '4s' },
      { id: 'g3', time: '09:00', task: 'Scan simap.ch', result: 'Failed', duration: '30s' },
      { id: 'g4', time: '08:45', task: 'Scan StepStone / jobs.ch postings', result: 'Success', duration: '3m 40s' },
    ],
  },
  {
    id: 'icp',
    name: 'ICP Scoring Agent',
    description: 'Scores companies against your ideal customer profile with explainable factors.',
    status: 'Idle',
    lastExecution: '9 min ago',
    tasksCompleted: 2840,
    errorCount: 0,
    successRate: 100,
    queue: 0,
    history: [
      { id: 'i1', time: '09:20', task: 'Rescore Hartmann Bau (88 → 94)', result: 'Success', duration: '3s' },
      { id: 'i2', time: '07:50', task: 'Rescore Alpenwerk Präzision AG', result: 'Success', duration: '3s' },
      { id: 'i3', time: '06:00', task: 'Nightly batch rescoring (2,840)', result: 'Success', duration: '14m 02s' },
    ],
  },
  {
    id: 'offer',
    name: 'Offer Matching Agent',
    description: 'Maps buying signals and fit to the most relevant product offer and price band.',
    status: 'Running',
    lastExecution: '5 min ago',
    tasksCompleted: 942,
    errorCount: 1,
    successRate: 99.7,
    queue: 6,
    history: [
      { id: 'o1', time: '09:28', task: 'Match offer: Hartmann Bau → FieldOps Suite', result: 'Success', duration: '6s' },
      { id: 'o2', time: '09:02', task: 'Match offer: Bergmann Tiefbau → TenderFlow', result: 'Success', duration: '5s' },
    ],
  },
  {
    id: 'dm',
    name: 'Decision Maker Research Agent',
    description: 'Identifies relevant buyers from public professional sources and checks contact eligibility.',
    status: 'Degraded',
    lastExecution: '14 min ago',
    tasksCompleted: 612,
    errorCount: 9,
    successRate: 94.6,
    queue: 22,
    history: [
      { id: 'd1', time: '09:19', task: 'Research Alpenwerk plant leadership', result: 'Warning', duration: '2m 30s' },
      { id: 'd2', time: '08:40', task: 'Eligibility check: Donau Stahlbau', result: 'Success', duration: '12s' },
      { id: 'd3', time: '08:12', task: 'Research Lindner Gießerei maintenance', result: 'Failed', duration: '1m 50s' },
    ],
  },
  {
    id: 'outreach',
    name: 'Outreach Intelligence Agent',
    description: 'Drafts personalised messages for human review. Never sends automatically.',
    status: 'Paused',
    lastExecution: '1h ago',
    tasksCompleted: 318,
    errorCount: 0,
    successRate: 100,
    queue: 4,
    history: [
      { id: 'w1', time: '08:30', task: 'Draft: Steiner Hochbau → T. Steiner', result: 'Success', duration: '18s' },
      { id: 'w2', time: '08:22', task: 'Draft: Bergmann Tiefbau → R. Bergmann', result: 'Success', duration: '16s' },
    ],
  },
]

export const PIPELINE_STAGES = [
  'Discovered',
  'Qualified',
  'Research Completed',
  'Outreach Approved',
  'Engaged',
  'Demo Scheduled',
  'Opportunity',
  'Won',
  'Lost',
] as const
export type PipelineStage = (typeof PIPELINE_STAGES)[number]

export type Lead = {
  id: string
  companyId: string
  stage: PipelineStage
  value: number
  owner: string
  nextTask: string
  due: string
  activity: { date: string; text: string }[]
}

export const leads: Lead[] = [
  { id: 'l1', companyId: 'kessler-maschinen', stage: 'Discovered', value: 95000, owner: 'JW', nextTask: 'Review leadership signal', due: 'Today', activity: [{ date: '2d ago', text: 'Discovered via leadership change' }] },
  { id: 'l2', companyId: 'lindner-guss', stage: 'Discovered', value: 62000, owner: 'LM', nextTask: 'Verify contact channel', due: 'Tomorrow', activity: [{ date: '4d ago', text: 'Discovered via hiring signal' }] },
  { id: 'l3', companyId: 'brandl-elektro', stage: 'Discovered', value: 21000, owner: 'JW', nextTask: 'Run ICP scoring', due: 'Fri', activity: [{ date: '3d ago', text: 'Framework award detected' }] },
  { id: 'l4', companyId: 'hartmann-bau', stage: 'Qualified', value: 48000, owner: 'JW', nextTask: 'Approve outreach to M. Feldner', due: 'Today', activity: [{ date: 'Today', text: 'ICP score raised to 94' }, { date: 'Yesterday', text: 'Qualified by ICP Scoring Agent' }] },
  { id: 'l5', companyId: 'bergmann-tiefbau', stage: 'Qualified', value: 24000, owner: 'LM', nextTask: 'Review offer match', due: 'Tomorrow', activity: [{ date: '1d ago', text: 'Qualified — TenderFlow matched' }] },
  { id: 'l6', companyId: 'alpenwerk', stage: 'Research Completed', value: 120000, owner: 'SK', nextTask: 'Validate contact eligibility', due: 'Today', activity: [{ date: 'Today', text: '2 decision-makers identified' }] },
  { id: 'l7', companyId: 'donau-stahl', stage: 'Research Completed', value: 70000, owner: 'SK', nextTask: 'Find eligible contact', due: 'Thu', activity: [{ date: '2d ago', text: 'Plant manager marked do-not-contact' }] },
  { id: 'l8', companyId: 'steiner-hochbau', stage: 'Outreach Approved', value: 42000, owner: 'LM', nextTask: 'Follow up if no reply in 5 days', due: 'Mon', activity: [{ date: 'Yesterday', text: 'Draft approved by L. Meyer' }] },
  { id: 'l9', companyId: 'rheinmetall-form', stage: 'Engaged', value: 56000, owner: 'JW', nextTask: 'Send supplier audit one-pager', due: 'Today', activity: [{ date: '1d ago', text: 'A. Kowalski replied on LinkedIn' }, { date: '4d ago', text: 'Outreach sent after approval' }] },
  { id: 'l10', companyId: 'vogel-holzbau', stage: 'Demo Scheduled', value: 30000, owner: 'SK', nextTask: 'Prepare prefab logistics demo', due: '14 May', activity: [{ date: '3d ago', text: 'Demo booked with C. Vogel' }] },
  { id: 'l11', companyId: 'meier-infra', stage: 'Opportunity', value: 28000, owner: 'LM', nextTask: 'Send proposal v2', due: 'Wed', activity: [{ date: '1w ago', text: 'Proposal v1 sent' }] },
  { id: 'l12', companyId: 'pichler-metall', stage: 'Lost', value: 30000, owner: 'JW', nextTask: 'Revisit after ERP go-live', due: 'Q1', activity: [{ date: '2w ago', text: 'Lost — budget absorbed by ERP project' }] },
  { id: 'l13', companyId: 'hartmann-bau', stage: 'Won', value: 18000, owner: 'SK', nextTask: 'Expansion: FieldOps add-on', due: 'Jun', activity: [{ date: '1mo ago', text: 'TenderFlow pilot signed' }] },
]

export const marketActivity = [
  { week: 'W10', discovered: 142, signals: 58 },
  { week: 'W11', discovered: 168, signals: 71 },
  { week: 'W12', discovered: 155, signals: 64 },
  { week: 'W13', discovered: 190, signals: 88 },
  { week: 'W14', discovered: 214, signals: 96 },
  { week: 'W15', discovered: 205, signals: 102 },
  { week: 'W16', discovered: 238, signals: 117 },
  { week: 'W17', discovered: 262, signals: 131 },
  { week: 'W18', discovered: 251, signals: 140 },
  { week: 'W19', discovered: 289, signals: 158 },
  { week: 'W20', discovered: 312, signals: 171 },
  { week: 'W21', discovered: 336, signals: 189 },
]

export const icpDistribution = [
  { band: '0–19', count: 212 },
  { band: '20–39', count: 486 },
  { band: '40–59', count: 914 },
  { band: '60–69', count: 548 },
  { band: '70–79', count: 382 },
  { band: '80–89', count: 212 },
  { band: '90–100', count: 86 },
]

export const segments = [
  { id: 'civil', name: 'Mid-size civil contractors', industry: 'Construction' as Industry, companies: 412, avgIcp: 81, highIntent: 54, offerId: 'fieldops', description: '200–1,000 employees, >40% public-sector revenue, multi-site operations.' },
  { id: 'tender', name: 'Tender-driven specialists', industry: 'Construction' as Industry, companies: 386, avgIcp: 76, highIntent: 38, offerId: 'tenderflow', description: 'Utilities, electrical and underground contractors with recurring public bids.' },
  { id: 'precision', name: 'Precision & medtech suppliers', industry: 'Manufacturing' as Industry, companies: 298, avgIcp: 79, highIntent: 41, offerId: 'plantsync', description: 'Discrete manufacturers with traceability requirements and capacity expansion.' },
  { id: 'auto', name: 'Automotive tier-2 suppliers', industry: 'Manufacturing' as Industry, companies: 344, avgIcp: 74, highIntent: 33, offerId: 'qualityos', description: 'IATF-certified suppliers facing audit and recertification pressure.' },
  { id: 'heavy', name: 'Asset-heavy processors', industry: 'Manufacturing' as Industry, companies: 262, avgIcp: 68, highIntent: 20, offerId: 'predict', description: 'Foundries, steel and process plants with large machine fleets.' },
]

export const industrySplit = [
  { country: 'Germany', construction: 924, manufacturing: 1018 },
  { country: 'Austria', construction: 286, manufacturing: 214 },
  { country: 'Switzerland', construction: 198, manufacturing: 200 },
]

export const demos = [
  { id: 'd1', companyId: 'vogel-holzbau', contact: 'Claudia Vogel', date: 'Wed, 14 May', day: 14, time: '10:00 CET', offerId: 'fieldops', owner: 'Sven Krüger', status: 'Confirmed' },
  { id: 'd2', companyId: 'rheinmetall-form', contact: 'Andrea Kowalski', date: 'Thu, 15 May', day: 15, time: '14:30 CET', offerId: 'qualityos', owner: 'Julia Weber', status: 'Tentative' },
  { id: 'd3', companyId: 'meier-infra', contact: 'Procurement team', date: 'Mon, 19 May', day: 19, time: '09:00 CET', offerId: 'tenderflow', owner: 'Lena Meyer', status: 'Confirmed' },
  { id: 'd4', companyId: 'alpenwerk', contact: 'Sabine Rüegg', date: 'Wed, 21 May', day: 21, time: '11:00 CET', offerId: 'plantsync', owner: 'Sven Krüger', status: 'Proposed' },
  { id: 'd5', companyId: 'hartmann-bau', contact: 'Markus Feldner', date: 'Tue, 27 May', day: 27, time: '15:00 CET', offerId: 'fieldops', owner: 'Julia Weber', status: 'Proposed' },
]

export const feedEvents = [
  { id: 'f1', kind: 'tender', title: 'New tender opportunity detected', detail: 'Hartmann Bau GmbH awarded €38M bridge rehabilitation contract.', time: '9 min ago', companyId: 'hartmann-bau' },
  { id: 'f2', kind: 'expansion', title: 'Manufacturing expansion identified', detail: 'Alpenwerk Präzision AG commissioning a second CNC hall.', time: '1h ago', companyId: 'alpenwerk' },
  { id: 'f3', kind: 'research', title: 'Decision-maker research completed', detail: '2 eligible contacts found at Alpenwerk Präzision AG.', time: '1h ago', companyId: 'alpenwerk' },
  { id: 'f4', kind: 'offer', title: 'Offer recommendation generated', detail: 'TenderFlow matched to Bergmann Tiefbau AG (fit 84).', time: '2h ago', companyId: 'bergmann-tiefbau' },
  { id: 'f5', kind: 'project', title: 'New construction project', detail: 'Steiner Hochbau named GC for 412-unit Linz quarter.', time: '4h ago', companyId: 'steiner-hochbau' },
] as const

export const kpis = [
  { label: 'Companies Tracked', value: '2,840', delta: '+124', trend: 'up' as const, hint: 'vs. last 30 days' },
  { label: 'High-Intent Companies', value: '186', delta: '+18', trend: 'up' as const, hint: 'ICP ≥ 80 with active signal' },
  { label: 'Active Buying Signals', value: '324', delta: '+41', trend: 'up' as const, hint: 'Detected in last 14 days' },
  { label: 'Qualified Decision Makers', value: '412', delta: '+27', trend: 'up' as const, hint: 'Outreach-eligible' },
  { label: 'Demos Booked', value: '28', delta: '+6', trend: 'up' as const, hint: 'This quarter' },
  { label: 'Pipeline Value', value: '€485,000', delta: '+€62k', trend: 'up' as const, hint: 'Weighted, open opps' },
]

export const formatEuro = (n: number) =>
  new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)

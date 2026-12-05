import {
  LayoutGrid,
  Building2,
  Radar,
  Target,
  PackageCheck,
  Users,
  PenLine,
  Bot,
  KanbanSquare,
  CalendarDays,
  LineChart,
  Settings,
  type LucideIcon,
} from 'lucide-react'

export type NavItem = { href: string; label: string; icon: LucideIcon; badge?: string }

export const navSections: { title: string; items: NavItem[] }[] = [
  {
    title: 'Intelligence',
    items: [
      { href: '/', label: 'Overview', icon: LayoutGrid },
      { href: '/companies', label: 'Company Intelligence', icon: Building2 },
      { href: '/signals', label: 'Buying Signals', icon: Radar, badge: '12' },
      { href: '/icp', label: 'ICP & Segmentation', icon: Target },
      { href: '/offers', label: 'Offer Intelligence', icon: PackageCheck },
      { href: '/decision-makers', label: 'Decision Makers', icon: Users },
    ],
  },
  {
    title: 'Execution',
    items: [
      { href: '/outreach', label: 'Outreach Studio', icon: PenLine, badge: '3' },
      { href: '/agents', label: 'AI Agents', icon: Bot },
      { href: '/pipeline', label: 'CRM Pipeline', icon: KanbanSquare },
      { href: '/calendar', label: 'Demo Calendar', icon: CalendarDays },
      { href: '/analytics', label: 'Analytics', icon: LineChart },
    ],
  },
]

export const settingsItem: NavItem = { href: '/settings', label: 'Settings', icon: Settings }

export const allNavItems = [...navSections.flatMap((s) => s.items), settingsItem]

export function labelForPath(pathname: string) {
  const match = allNavItems.find((i) => (i.href === '/' ? pathname === '/' : pathname.startsWith(i.href)))
  return match?.label ?? 'Overview'
}

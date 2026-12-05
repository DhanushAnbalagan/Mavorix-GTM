'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { MavorixLogo } from './logo'
import { navSections, settingsItem, type NavItem } from './nav-config'

function NavLink({ item, onNavigate }: { item: NavItem; onNavigate?: () => void }) {
  const pathname = usePathname()
  const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
  const Icon = item.icon
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'group flex h-8 items-center gap-2.5 rounded-md px-2.5 text-[13px] text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground',
        active && 'bg-sidebar-accent text-foreground',
      )}
    >
      <Icon className={cn('size-4 shrink-0', active ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground')} />
      <span className="truncate">{item.label}</span>
      {item.badge && (
        <span className="ml-auto rounded-sm bg-elevated px-1.5 font-mono text-[10px] leading-4 text-muted-foreground">
          {item.badge}
        </span>
      )}
    </Link>
  )
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 items-center px-4">
        <MavorixLogo />
      </div>
      <nav aria-label="Main" className="flex flex-1 flex-col gap-5 overflow-y-auto px-2.5 py-3">
        {navSections.map((section) => (
          <div key={section.title} className="flex flex-col gap-0.5">
            <p className="px-2.5 pb-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70">
              {section.title}
            </p>
            {section.items.map((item) => (
              <NavLink key={item.href} item={item} onNavigate={onNavigate} />
            ))}
          </div>
        ))}
      </nav>
      <div className="flex flex-col gap-3 border-t border-sidebar-border p-2.5">
        <NavLink item={settingsItem} onNavigate={onNavigate} />
        <div className="rounded-lg border border-sidebar-border bg-background/40 p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium">DACH Coverage</span>
            <span className="font-mono text-[11px] text-primary">68%</span>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-elevated">
            <div className="h-full w-[68%] rounded-full bg-primary" />
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
            2,840 of ~4,200 target accounts mapped.
          </p>
        </div>
      </div>
    </div>
  )
}

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 border-r border-sidebar-border bg-sidebar backdrop-blur-2xl lg:block">
      <SidebarNav />
    </aside>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  Bell,
  CalendarRange,
  ChevronDown,
  ChevronRight,
  Menu,
  Search,
  Check,
  Radar,
  Bot,
  CalendarCheck,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { companies, COUNTRY_LABEL } from '@/lib/data'
import { labelForPath } from './nav-config'
import { SidebarNav } from './sidebar'

const RANGES = ['Last 7 days', 'Last 30 days', 'Last 90 days', 'Quarter to date', 'Year to date']
const WORKSPACES = ['DACH Expansion', 'Nordics Pilot', 'UK & Ireland']

const notifications = [
  { id: 1, icon: Radar, title: 'High-intent signal', text: 'Hartmann Bau GmbH awarded €38M tender', time: '9m', unread: true },
  { id: 2, icon: Bot, title: 'Agent degraded', text: 'Decision Maker Research Agent: 3 failures', time: '22m', unread: true },
  { id: 3, icon: CalendarCheck, title: 'Demo confirmed', text: 'Vogel Holzbau AG — Wed 14 May, 10:00', time: '3h', unread: false },
]

function GlobalSearch() {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const results = query.trim()
    ? companies
        .filter((c) => `${c.name} ${c.city} ${c.subIndustry}`.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 6)
    : []

  const go = (id: string) => {
    setQuery('')
    setOpen(false)
    router.push(`/companies?company=${id}`)
  }

  return (
    <div className="relative w-full max-w-sm">
      <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
      <label htmlFor="global-search" className="sr-only">
        Search companies
      </label>
      <input
        id="global-search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229 && results[0]) go(results[0].id)
          if (e.key === 'Escape') setOpen(false)
        }}
        placeholder="Search companies, cities, industries…"
        autoComplete="off"
        className="h-8 w-full rounded-md border border-border bg-card pr-12 pl-8 text-[13px] placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none"
      />
      <kbd className="pointer-events-none absolute top-1/2 right-2 hidden -translate-y-1/2 rounded border border-border px-1.5 font-mono text-[10px] text-muted-foreground sm:block">
        ⌘K
      </kbd>
      {open && results.length > 0 && (
        <div
          role="listbox"
          className="absolute top-10 right-0 left-0 z-50 overflow-hidden rounded-lg border border-border bg-popover shadow-xl"
        >
          {results.map((c) => (
            <button
              key={c.id}
              role="option"
              aria-selected={false}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => go(c.id)}
              className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-[13px] hover:bg-accent"
            >
              <span className="truncate">{c.name}</span>
              <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                {c.city}, {COUNTRY_LABEL[c.country]}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function Topbar() {
  const pathname = usePathname()
  const [range, setRange] = useState('Last 30 days')
  const [workspace, setWorkspace] = useState(WORKSPACES[0])
  const [mobileOpen, setMobileOpen] = useState(false)
  const [items, setItems] = useState(notifications)
  const unread = items.filter((n) => n.unread).length

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-background/50 px-4 backdrop-blur-2xl lg:px-6">
      <Button variant="ghost" size="icon-sm" className="lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
        <Menu />
      </Button>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-64 bg-sidebar p-0 backdrop-blur-2xl" showCloseButton={false}>
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SidebarNav onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-[13px] md:flex">
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-muted-foreground hover:bg-accent hover:text-foreground">
            <span className="flex size-4 items-center justify-center rounded-sm bg-info/20 font-mono text-[9px] text-info">
              {workspace.slice(0, 1)}
            </span>
            {workspace}
            <ChevronDown className="size-3" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-52">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
              {WORKSPACES.map((w) => (
                <DropdownMenuItem key={w} onClick={() => setWorkspace(w)}>
                  {w}
                  {w === workspace && <Check className="ml-auto size-3.5" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <ChevronRight className="size-3.5 text-muted-foreground/60" />
        <Link href={pathname} className="font-medium text-foreground">
          {labelForPath(pathname)}
        </Link>
      </nav>

      <div className="flex flex-1 justify-end md:justify-center">
        <GlobalSearch />
      </div>

      <div className="flex items-center gap-1.5">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="outline" size="sm" className="hidden gap-1.5 xl:inline-flex">
                <CalendarRange className="size-3.5" />
                {range}
                <ChevronDown className="size-3" />
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuRadioGroup value={range} onValueChange={(v) => setRange(v as string)}>
              {RANGES.map((r) => (
                <DropdownMenuRadioItem key={r} value={r}>
                  {r}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="icon-sm" className="relative" aria-label={`Notifications, ${unread} unread`}>
                <Bell />
                {unread > 0 && <span className="absolute top-1 right-1 size-1.5 rounded-full bg-primary" />}
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="flex items-center justify-between">
                Notifications
                <button
                  className="text-[11px] font-normal text-primary hover:underline"
                  onClick={() => setItems((all) => all.map((n) => ({ ...n, unread: false })))}
                >
                  Mark all read
                </button>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            {items.map((n) => (
              <DropdownMenuItem key={n.id} className="items-start gap-2.5 py-2">
                <n.icon className="mt-0.5 size-4 text-muted-foreground" />
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-[13px] font-medium">{n.title}</span>
                  <span className="text-xs text-muted-foreground">{n.text}</span>
                </div>
                <span className="font-mono text-[10px] text-muted-foreground">{n.time}</span>
                {n.unread && <span className="mt-1.5 size-1.5 rounded-full bg-primary" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger className="ml-1 flex items-center gap-2 rounded-md p-1 hover:bg-accent" aria-label="Account menu">
            <span className="flex size-7 items-center justify-center rounded-full bg-elevated text-[11px] font-medium">JW</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="flex flex-col">
                <span className="text-foreground">Julia Weber</span>
                <span className="text-xs font-normal text-muted-foreground">Head of Growth · Admin</span>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link href="/settings" />}>Settings</DropdownMenuItem>
            <DropdownMenuItem>Team & permissions</DropdownMenuItem>
            <DropdownMenuItem>Keyboard shortcuts</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

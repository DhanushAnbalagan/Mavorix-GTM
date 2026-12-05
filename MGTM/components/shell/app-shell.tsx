import { Sidebar } from './sidebar'
import { Topbar } from './topbar'
import { LiquidBackground } from './liquid-background'

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
    <LiquidBackground />
    <div className="relative z-10 flex min-h-dvh">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">{children}</main>
        <footer className="border-t border-border px-4 py-3 lg:px-8">
          <p className="font-mono text-[11px] text-muted-foreground">
            Prototype · All companies, people and signals shown are fictional demo data.
          </p>
        </footer>
      </div>
    </div>
    </>
  )
}

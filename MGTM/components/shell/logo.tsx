export function MavorixMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <rect width="24" height="24" rx="6" fill="var(--primary)" />
      <path
        d="M5.5 17V7.5l6.5 6 6.5-6V17"
        fill="none"
        stroke="var(--primary-foreground)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function MavorixLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <MavorixMark className="size-7" />
      <div className="flex flex-col leading-none">
        <span className="text-sm font-semibold tracking-[0.18em]">MAVORIX</span>
        <span className="mt-1 font-mono text-[10px] tracking-widest text-muted-foreground">GTM INTELLIGENCE</span>
      </div>
    </div>
  )
}

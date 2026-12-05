'use client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
}) {
  const items = [{ value: 'all', label: `All ${label.toLowerCase()}` }, ...options]
  return (
    <Select items={items} value={value} onValueChange={(v) => onChange((v as string) ?? 'all')}>
      <SelectTrigger size="sm" aria-label={label} className="min-w-32 bg-card text-[13px]">
        <span className="text-muted-foreground">{label}:</span>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

'use client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'

type Props = {
  label: string
  value: string
  items: readonly { id: string, label: string }[]
  onChange: (value: string) => void
}

export function Choice({ label, value, items, onChange }: Props) {
  return <Select value={value} onValueChange={value => onChange(value ?? '')}>
    <SelectTrigger aria-label={label}><SelectValue /></SelectTrigger>
    <SelectContent className="jyd-choices" side="bottom" align="start">
      {items.map(item => <SelectItem key={item.id} value={item.id}>{item.label}</SelectItem>)}
    </SelectContent>
  </Select>
}

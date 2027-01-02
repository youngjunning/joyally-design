'use client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'

type Props = {
  label: string
  value: string
  items: readonly { id: string, label: string }[]
  onChange: (value: string) => void
  container?: HTMLElement | null
}

export function Choice({ label, value, items, onChange, container }: Props) {
  return <Select value={value} onValueChange={onChange}>
    <SelectTrigger aria-label={label}><SelectValue /></SelectTrigger>
    <SelectContent container={container} className="jyd-choices" position="popper" align="start" collisionPadding={12}>
      {items.map(item => <SelectItem key={item.id} value={item.id}>{item.label}</SelectItem>)}
    </SelectContent>
  </Select>
}

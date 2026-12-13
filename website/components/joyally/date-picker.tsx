"use client"

import * as React from "react"
import { format } from "date-fns"
import { zhCN } from "date-fns/locale"
import { CalendarDays } from "lucide-react"
import { Button } from "@/components/joyally/ui/button"
import { Calendar } from "@/components/joyally/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/joyally/ui/popover"

type DatePickerProps = {
  value?: Date
  onChange?: (date: Date | undefined) => void
  placeholder?: string
  disabled?: boolean
}

export function DatePicker({ value, onChange, placeholder = "选择日期", disabled }: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  return <Popover open={open} onOpenChange={setOpen}>
    <PopoverTrigger asChild><Button type="button" variant="outline" disabled={disabled} className="min-w-40 justify-start font-normal">
      <CalendarDays className="size-4" aria-hidden="true" />{value ? format(value, "yyyy年M月d日", { locale: zhCN }) : placeholder}
    </Button></PopoverTrigger>
    <PopoverContent align="start" className="w-auto p-0"><Calendar mode="single" selected={value} onSelect={date => { onChange?.(date); setOpen(false) }} locale={zhCN} /></PopoverContent>
  </Popover>
}

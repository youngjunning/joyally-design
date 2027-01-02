"use client"

import * as React from "react"

export const Slot = {
  Root: React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement> & { children?: React.ReactNode }>(
    function SlotRoot({ children, ...props }, ref) {
      if (!React.isValidElement(children)) return <span {...props} ref={ref}>{children}</span>
      return React.cloneElement(children, { ...props, ref } as never)
    },
  ),
}

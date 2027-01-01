'use client'

import { useLinkStatus } from 'next/link'
import { createContext, useContext, useLayoutEffect, useState, useEffect, type Dispatch, type ReactNode, type SetStateAction } from 'react'

type Destination = { label: string; href: string }
const Pending = createContext<Destination | null>(null)
const Publish = createContext<Dispatch<SetStateAction<Destination | null>> | null>(null)

// A cold link can wait for the route tree before Next can render loading.tsx.
// Share its destination with both the navigation and an already pending page.
export function NavigationWaitProvider({ children }: { children: ReactNode }) {
  const [pending, publish] = useState<Destination | null>(null)
  return <Publish.Provider value={publish}><Pending.Provider value={pending}>
    {children}
  </Pending.Provider></Publish.Provider>
}

export function usePendingLink() {
  return useContext(Pending)
}

export function LinkWait({ label, href }: Destination) {
  const { pending } = useLinkStatus()
  const publish = useContext(Publish)
  useLayoutEffect(() => {
    if (!pending || !publish) return
    const target = { label, href }
    publish(target)
    return () => publish(current => current === target ? null : current)
  }, [pending, publish, label, href])
  return null
}

export function SlowAction({ children }: { children: ReactNode }) {
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), 8000)
    return () => window.clearTimeout(timer)
  }, [])
  return slow ? children : null
}

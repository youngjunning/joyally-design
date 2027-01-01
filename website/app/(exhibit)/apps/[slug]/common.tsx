'use client'
import { useEffect, useState, useRef } from 'react'
import { Check, Copy } from 'lucide-react'

export function useSaved<T>(key: string, initial: T) {
  const [state, set] = useState(initial)
  const [loaded, ready] = useState(false)
  const [error, fail] = useState(false)
  const name = 'jd:gallery:' + key
  useEffect(() => {
    try {
      const saved = localStorage.getItem(name)
      if (saved) set(JSON.parse(saved))
    } catch { fail(true) }
    ready(true)
  }, [name])
  useEffect(() => {
    if (!loaded) return
    try { localStorage.setItem(name, JSON.stringify(state)); fail(false) }
    catch { fail(true) }
  }, [loaded, state, name])
  return [state, set, error] as const
}

export function CopyText({ text, label = '复制', className }: {text:string;label?:string;className?:string}) {
  const [message, set] = useState('')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  return <button type="button" className={className} aria-live="polite" onClick={async () => {
    try { await navigator.clipboard.writeText(text); set('已复制') }
    catch { set('复制失败'); window.prompt('请手动复制', text) }
    clearTimeout(timer.current); timer.current = window.setTimeout(() => set(''), 1800)
  }}>{message === '已复制' ? <Check size={16}/> : <Copy size={16}/>}{message || label}</button>
}

export function download(name:string, content:string | Blob) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(typeof content === 'string' ? new Blob([content], {type:'text/plain;charset=utf-8'}) : content)
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 10000)
}

export const mountains = '/references/alpine-snow-mountains/'
export const sea = '/references/maldives/'
export const lake = '/references/qingshan-lake/'
export const gardens = '/references/suzhou-gardens/'

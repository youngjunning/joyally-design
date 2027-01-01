'use client'

import Link from 'next/link'
import {LinkWait, SlowAction, usePendingLink} from './navigation-wait'
import {usePathname} from 'next/navigation'
import {type ComponentProps, useEffect, useRef, useState} from 'react'
import {ArrowUpRight, ChevronDown, Menu, Search, X} from 'lucide-react'
import {apps} from '@/content/applications'
import AppearanceToggle from './appearance-toggle'
import SceneThemeSwitcher from './scene-theme-switcher'
import { directories, sections, sitePages } from './studio-links'
import { BrandMark } from './brand-mark'

const entries=[...sitePages,...apps.map(item=>[item.name+' · '+item.description,item.href,item.brand+' '+item.category.label])]
const repo='https://github.com/youngjunning/joyally-design'

function NavigationWait(){
  const target=usePendingLink()
  if(!target) return null
  return <div id="studio-link-feedback">
    <span className="studio-link-rail" role="progressbar" aria-label={'正在打开'+target.label}/>
    <SlowAction key={target.href}><a className="studio-direct" href={target.href}>直接打开{target.label} <ArrowUpRight size={14}/></a></SlowAction>
  </div>
}

function StudioLink({href,label,children,...props}: Omit<ComponentProps<typeof Link>,'href'> & {href:string; label:string}){
  return <Link href={href} {...props}>
    {children ?? label}<LinkWait label={label} href={href}/>
  </Link>
}

export function Brand(){
  return <StudioLink className="studio-brand" href="/" label="首页" aria-label="Joyally Design 首页">
    <BrandMark/>Joyally Design</StudioLink>
}

export default function Navigation(){
  const path=usePathname().replace(/\/$/,'')
  const [open,setOpen]=useState(false)
  const [query,search]=useState('')
  const header=useRef<HTMLElement>(null)
  const dialog=useRef<HTMLDialogElement>(null)
  const toggle=useRef<HTMLButtonElement>(null)
  const input=useRef<HTMLInputElement>(null)
  function close(){
    header.current?.querySelector('details[open]')?.removeAttribute('open')
    setOpen(false)
  }
  function find(){
    close();search('');dialog.current?.showModal();input.current?.focus()
  }
  useEffect(()=>{close();dialog.current?.close()},[path])
  useEffect(()=>{
    function outside(e:PointerEvent){if(!header.current?.contains(e.target as Node))close()}
    function key(e:KeyboardEvent){
      if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)){
        e.preventDefault();find()
      }
      if(e.key==='Escape' && !dialog.current?.open){
        const details=header.current?.querySelector('details[open]')
        if(details){details.removeAttribute('open');details.querySelector('summary')?.focus()}
        else if(toggle.current?.getAttribute('aria-expanded')==='true'){setOpen(false);toggle.current.focus()}
      }
    }
    document.addEventListener('pointerdown',outside)
    document.addEventListener('keydown',key)
    return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',key)}
  },[])
  const matches=entries.filter(([label,,extra])=>(label+' '+(extra||'')).toLowerCase().includes(query.trim().toLowerCase()))
  function navItem([label,href]:string[]){
    return <StudioLink key={href} href={href} label={label} aria-current={path===href?'page':undefined} onClick={close}/>
  }
  return <header className="studio-top" ref={header}>
    <NavigationWait/>
    <div className="studio-wrap top-row">
      <Brand/>
      <nav aria-label="主导航" id="studio-nav" data-open={open}>
        {sections.map(navItem)}
        {directories.map(({label,items})=><details key={label} name="studio-menu" onBlur={e=>{
          if(e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))e.currentTarget.open=false
        }}>
          <summary data-active={items.some(([,href])=>path===href)}>{label}<ChevronDown size={14}/></summary>
          <div>{items.map(navItem)}</div>
        </details>)}
      </nav>
      <div className="studio-tools">
        <button type="button" className="studio-find" aria-label="搜索站点" title="搜索 ⌘ K" onClick={find}><Search size={19}/></button>
        <SceneThemeSwitcher/><AppearanceToggle/>
        <a href={repo} aria-label="GitHub 源码" title="GitHub" target="_blank" rel="noreferrer">
          <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58l-.02-2.23c-3.34.73-4.04-1.41-4.04-1.41-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.08 1.83 2.82 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17a4.62 4.62 0 0 1 1.24 3.22c0 4.61-2.81 5.63-5.48 5.92.43.38.81 1.11.81 2.24l-.01 3.27c0 .32.21.69.82.57A12 12 0 0 0 12 0Z"/></svg>
        </a>
        <button type="button" className="studio-menu-button" ref={toggle} aria-expanded={open} aria-controls="studio-nav" aria-label="导航菜单" onClick={()=>setOpen(!open)}>{open?<X size={20}/>:<Menu size={20}/>}</button>
      </div>
    </div>
    <dialog className="studio-search" ref={dialog} aria-label="搜索站点" onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
      <div><label><Search size={19}/><input type="search" ref={input} value={query} placeholder="搜索应用、组件、主题和指南" aria-label="搜索内容" onChange={e=>search(e.target.value)} onKeyDown={e=>{
        if(e.key==='Enter'&&!e.nativeEvent.isComposing){
          e.preventDefault()
          dialog.current?.querySelector<HTMLAnchorElement>('a:not([hidden])')?.click()
        }
      }}/><button type="button" onClick={()=>dialog.current?.close()} aria-label="关闭搜索"><X size={19}/></button></label>
        {/* Keep a pending Link mounted if the user searches again. */}
        <div>{entries.map(entry=>{
          const [label,href]=entry
          return <StudioLink key={href} href={href} label={label.split(' · ')[0]} hidden={!matches.includes(entry)}
            onClick={()=>dialog.current?.close()}>{label}<ArrowUpRight size={16}/></StudioLink>
        })}
        {!matches.length&&<p>没有匹配结果，请换个关键词。</p>}</div>
      </div>
    </dialog>
  </header>
}

export function StudioFooter(){
  return <footer className="studio-foot"><div className="studio-wrap">
    <div><Brand/><p>由 <a href="https://youngjunning.com/">俊宁 <ArrowUpRight size={14} aria-hidden="true"/></a> 设计与维护</p></div>
    <div>{sections.map(([label,href])=><StudioLink key={href} href={href} label={label}/>)}<a href={repo} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true"/></a></div>
    {directories.map(({label,items})=><div key={label}>{items.slice(0,5).map(([label,href])=><StudioLink key={href} href={href} label={label}/>)}</div>)}
  </div></footer>
}

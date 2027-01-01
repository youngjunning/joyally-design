'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useEffect, useRef, useState} from 'react'
import {ArrowUpRight, ChevronDown, Menu, Search, X} from 'lucide-react'
import {apps} from '@/content/applications'
import AppearanceToggle from './appearance-toggle'
import SceneThemeSwitcher from './scene-theme-switcher'

const sections = [
  ['应用广场','/apps'],['主题画册','/themes'],
]
const directories = [
  { label:'设计资源', items:[
    ['视觉语言','/foundations'],['字体样张','/fonts'],['材质图鉴','/materials'],['组件库','/components'],
    ['AI Elements','/ai-elements'],['动效实验室','/motion'],['工作台布局','/layouts'],['UI 资源','/resources'],
    ['落地页模板','/landing-pages'],['Chrome 扩展','/chrome-extension-ui'],
  ]},
  { label:'Skill 指南', items:[
    ['安装与使用','/guide'],['任务示例','/examples'],['设计方法','/method'],['UI 技术与设计分层','/ui-layers','shadcn/ui AI Elements Lucian Magic UI 组件 分层'],['去 AI 味','/anti-ai'],
  ]},
]
const entries=[...sections,...directories.flatMap(g=>g.items),...apps.map(item=>[item.name+' · '+item.description,item.href,item.brand+' '+item.category.label])]
const repo='https://github.com/youngjunning/joyally-design'

export function Brand(){
  return <Link className="studio-brand" href="/" aria-label="Joyally Design 首页">
    <svg viewBox="0 0 40 40" width="34" height="34" fill="currentColor" aria-hidden="true">
      {Array.from({length:8},(_,i)=><path key={i} d="M20 20 C14 19 12 10 18 1 C24 2 28 11 20 20Z" transform={'rotate('+i*45+' 20 20)'}/>)}
    </svg>Joyally Design</Link>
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
    return <Link key={href} href={href} aria-current={path===href?'page':undefined} onClick={close}>{label}</Link>
  }
  return <header className="studio-top" ref={header}>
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
        if(e.key==='Enter'&&!e.nativeEvent.isComposing)dialog.current?.querySelector('a')?.click()
      }}/><button type="button" onClick={()=>dialog.current?.close()} aria-label="关闭搜索"><X size={19}/></button></label>
        <div>{matches.map(([label,href])=><Link key={href} href={href} onClick={()=>dialog.current?.close()}>{label}<ArrowUpRight size={16}/></Link>)}
        {!matches.length&&<p>没有匹配结果，请换个关键词。</p>}</div>
      </div>
    </dialog>
  </header>
}

export function StudioFooter(){
  return <footer className="studio-foot"><div className="studio-wrap">
    <div><Brand/><p>由 <a href="https://youngjunning.com/">俊宁 <ArrowUpRight size={14} aria-hidden="true"/></a> 设计与维护</p></div>
    <div>{sections.map(([label,href])=><Link href={href} key={href}>{label}</Link>)}<a href={repo} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} aria-hidden="true"/></a></div>
    {directories.map(({label,items})=><div key={label}>{items.slice(0,5).map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</div>)}
  </div></footer>
}

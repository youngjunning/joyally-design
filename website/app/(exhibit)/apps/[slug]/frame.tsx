'use client'
import Link from 'next/link'
import { useRef } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, X, ExternalLink } from 'lucide-react'
import { apps } from '@/content/applications'
import { CopyText } from './common'
import { Ridge, Minute } from './mobile'
import { Press, Atoll } from './landing'
import { Luma, Folio } from './desktop'
import { Pigment, Margin } from './extension'
import { Dispatch, Screen } from './console'

const views = {ridge:Ridge, minute:Minute, press:Press, atoll:Atoll, luma:Luma, folio:Folio,
  pigment:Pigment, margin:Margin, dispatch:Dispatch, screen:Screen}

const credits: Record<string, string[]> = {
  ridge: ['alpine-snow-mountains', 'qingshan-lake'],
  luma: ['alpine-snow-mountains', 'qingshan-lake', 'suzhou-gardens', 'maldives'],
  atoll: ['maldives'],
  margin: ['suzhou-gardens'],
}
const collections: Record<string, string> = {
  'alpine-snow-mountains': '雪山', 'qingshan-lake': '青山湖', 'suzhou-gardens': '苏州园林', maldives: '马尔代夫',
}

export default function ExhibitFrame({ slug }: {slug:string}) {
  const index = apps.findIndex(app => app.slug === slug)
  const item = apps[index], next = apps[(index + 1) % apps.length]
  const View = views[slug as keyof typeof views]
  const ref = useRef<HTMLDialogElement>(null)
  return <main className={'jd-demo demo-' + slug}>
    <header className="demo-toolbar">
      <Link href={'/apps/#' + item.category.id}><ArrowLeft size={17}/>应用广场</Link>
      <span><small>{item.category.label}　/　</small>{item.name}</span>
      <button onClick={() => ref.current?.showModal()}><BookOpen size={16}/>设计说明</button>
      <Link href={next.href} aria-label={'下一个应用，' + next.name} title={next.name}><span>下一个</span><ArrowRight size={16}/></Link>
    </header>
    <div className="sample-surface"><View/></div>
    <dialog className="demo-notes" ref={ref} onClick={e=>{if(e.target===ref.current)ref.current?.close()}} aria-label="设计说明">
      <article><button aria-label="关闭设计说明" onClick={()=>ref.current?.close()}><X/></button>
        <small>{item.category.label}　/　浏览器原型</small>
        <h1>{item.name} <i>{item.brand}</i></h1>
        <p>{item.goal}</p>
        <h2>设计取舍</h2><p>{item.design}</p>
        <Link href={'/ui-layers/#review-' + item.slug}>按十一层核对设计 <ArrowRight size={16}/></Link>
        <h2>把这个任务交给 AI</h2><blockquote>{item.prompt}</blockquote>
        <CopyText text={item.prompt} label="复制提示词"/>
        <a href={'https://github.com/youngjunning/joyally-design/blob/main/references/'+item.category.guide} target="_blank" rel="noreferrer">查看设计指南 <ExternalLink size={14}/></a>
        {credits[slug] && <><h2>照片署名与许可</h2>
          <p>{credits[slug].map(key => <a key={key} href={'/references/'+key+'/README.md'} target="_blank" rel="noreferrer">{collections[key]} ↗　</a>)}</p>
          {slug === 'luma' && <p>导出的是调色副本。分享前请按原图许可保留署名、来源和修改说明。</p>}
        </>}
        <p>仅供交互演示。数据保留在当前浏览器或会话中，不提交真实订单，也不需要安装客户端或扩展。</p>
      </article>
    </dialog>
  </main>
}

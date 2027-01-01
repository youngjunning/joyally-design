'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ArrowRight, PanelsTopLeft, Monitor, Smartphone, Puzzle, LayoutDashboard } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { apps, appCategories, type Exhibit } from '@/content/applications'

const icons=[Smartphone,PanelsTopLeft,Monitor,Puzzle,LayoutDashboard]

export function AppGrid({items}:{items:Exhibit[]}){
  const reduced=useReducedMotion()
  return <div className="studio-grid">
    {items.map((app,i)=><motion.article key={app.slug}
      initial={false} layout={reduced?false:'position'} transition={{duration:.28,ease:[.25,.8,.25,1]}}>
      <Link href={app.href} className="studio-work">
        <div><img width="1152" height="796" src={app.preview} alt={app.name+'交互原型'} loading={i<3?'eager':'lazy'}/></div>
        <span><b>{app.name}</b><i>{app.brand}</i><ArrowUpRight size={18}/></span>
        <p>{app.description}</p>
      </Link>
    </motion.article>)}
  </div>
}

export default function Gallery({home=false}:{home?:boolean}){
  const [filter,choose]=useState('')
  useEffect(()=>{
    if(home)return
    const read=()=>choose(appCategories.find(g=>'#'+g.id===location.hash)?.id||'')
    read()
    window.addEventListener('hashchange',read)
    window.addEventListener('popstate',read)
    return ()=>{window.removeEventListener('hashchange',read);window.removeEventListener('popstate',read)}
  },[home])
  function change(id:string){
    if(!home&&id!==filter)window.history.pushState(null,'',location.pathname+(id?'#'+id:''))
    choose(id)
  }
  const filtered=filter?apps.filter(item=>item.category.id===filter):apps
  const group=appCategories.find(g=>g.id===filter)
  return <section className="studio-gallery studio-wrap">
    {home?<header className="studio-section"><h2>应用广场</h2><Link href="/apps">全部应用 <ArrowRight size={17}/></Link></header>:
      <header className="studio-title"><h1>应用广场</h1><p>打开原型，亲手走完一个任务。每个应用都附有设计说明和可复制的提示词。</p></header>}
    <div className="studio-filters" role="group" aria-label="筛选应用类型">
      <button aria-pressed={!filter} onClick={()=>change('')}>{home?'精选':'全部'}<small>{home?5:apps.length}</small></button>
      {appCategories.map(({id,label,works},i)=>{
        const Icon=icons[i]
        return <button key={id} aria-pressed={filter===id} onClick={()=>change(id)}><Icon size={16}/>{label}<small>{works.length}</small></button>
      })}
    </div>
    <AppGrid items={home&&!filter?['ridge','press','luma','pigment','screen'].map(slug=>apps.find(app=>app.slug===slug)!):filtered}/>
    {group&&<div className="studio-context"><b>{group.platform}</b><p>{group.brief}</p><Link href={'/examples/#'+group.id}>从这个类型开始 <ArrowRight size={16}/></Link></div>}
    {home&&!filter&&<Link href="/apps" className="studio-more">浏览全部 {apps.length} 个原型 <ArrowRight size={17}/></Link>}
  </section>
}

'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Choice } from '@/components/joyally/choice'
import { ArrowUpRight } from 'lucide-react'
import { apps, appCategories, byType } from '@/content/applications'
import { applicationTask, modes } from '../../../scripts/application-task.mjs'
import { CopyText } from '../(exhibit)/apps/[slug]/common'

export default function TaskBuilder(){
  const [slug, choose]=useState(apps[0].slug)
  const [intent, setIntent]=useState('new')
  const [brief,write]=useState('')
  useEffect(()=>{
    const update=()=>{
      const type=location.hash.slice(1)
      const example=byType(type)[0]
      if(example)choose(example.slug)
    }
    update()
    window.addEventListener('hashchange',update)
    return ()=>window.removeEventListener('hashchange',update)
  },[])
  const app=apps.find(item=>item.slug===slug)!
  const prompt = applicationTask(app.category, app, intent, brief)
  return <div className="studio-task">
    <div>
      <div className="task-row">
        <label>应用类型<Choice label="应用类型" value={app.category.id} items={appCategories}
          onChange={type=>choose(byType(type)[0].slug)}/></label>
        <label>参考应用<Choice label="参考应用" value={app.slug} onChange={choose}
          items={byType(app.category.id).map(w=>({id:w.slug,label:w.name}))}/></label>
        <label>工作方式<Choice label="工作方式" value={intent} onChange={setIntent} items={modes}/></label>
      </div>
      <label>你的需求<textarea rows={3} value={brief} placeholder={app.goal} onChange={e=>write(e.target.value)}/></label>
      <p>{prompt}</p>
      <CopyText text={prompt} label="复制提示词"/>
    </div>
    <Link href={app.href}><img width="1152" height="796" src={app.preview} alt={app.name+'原型预览'}/>
      <span>体验{app.name} <ArrowUpRight size={17}/></span></Link>
  </div>
}

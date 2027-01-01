'use client'
import {useState} from 'react'
import {Check,Copy,Terminal} from 'lucide-react'
const command='npx skills add youngjunning/joyally-design -g'
export default function Install(){
  const [copied,set]=useState(false)
  return <button className="studio-install" type="button" title="复制安装命令" aria-label={copied?'已复制安装命令':'复制安装命令'} onClick={async()=>{
    try{await navigator.clipboard.writeText(command);set(true);window.setTimeout(()=>set(false),2000)}
    catch{window.prompt('请复制安装命令',command)}
  }}><Terminal size={18}/><code>{command}</code>{copied?<Check size={17}/>:<Copy size={17}/>}<span role="status">{copied?'已复制':''}</span></button>
}

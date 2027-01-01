import { useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, Bookmark, Check, CirclePlus, Download, Highlighter, Palette, PanelRight, Pipette, Trash2, X } from 'lucide-react'
import { CopyText, download, gardens, useSaved } from './common'
import './extension.css'

function Browser({open, toggle, name, children, title}:{open:boolean;toggle:()=>void;name:string;children:ReactNode;title:string}) {
  return <div className="browser-desk"><div className="browser">
    <header><i/><i/><i/><div>{title}　/　示例网页</div>
      <button aria-expanded={open} onClick={toggle} aria-label={'开关'+name}>{name==='色签'?<Palette size={18}/>:<PanelRight size={18}/>}{name}</button></header>
    <div className="browser-body">{children}</div>
  </div></div>
}

const inks=['#FFECAC','#FC5A37','#3425A4','#FCACCA','#12604E','#B4D8FF']
export function Pigment(){
  const [active,open]=useState(true)
  const [color,pick]=useState(inks[2])
  const [colors,set,error]=useSaved('pigment',inks.slice(0,3))
  const saved=colors.includes(color)
  return <Browser open={active} toggle={()=>open(!active)} name="色签" title="FORM　印刷通讯">
    <div className="color-print">
      <h1>Forms<span>®</span></h1><p>NO. 04　　COLOR STUDIES</p>
      <div>{inks.map((c,i)=><button key={c} style={{background:c}} aria-label={'拾取 '+c} onClick={()=>{pick(c);open(true)}}><i style={{background:inks[[1,2,3,4,0,2][i]]}}/></button>)}</div>
    </div>
    {active&&<section className="pigment-panel">
      <header><Pipette size={21}/><b>色签</b><button aria-label="关闭取色" onClick={()=>open(false)}><X size={18}/></button></header>
      <p>点击左侧色块，拾取背景色</p>
      <div className="pigment-swatch" style={{background:color}}/>
      <h2>{color}<CopyText label="复制" text={color}/></h2>
      <button className="pigment-save" aria-pressed={saved} onClick={()=>set(saved?colors.filter(c=>c!==color):[...colors,color])}>{saved?<Check size={17}/>:<CirclePlus size={17}/>}{saved?'已收集 · 点击移除':'收集颜色'}</button>
      <footer>我的色板　{colors.length}<button disabled={!colors.length} onClick={()=>download('pigment.css',':root {\n'+colors.map((c,i)=>'  --ink-'+(i+1)+': '+c+';').join('\n')+'\n}')}><Download size={14}/>CSS</button></footer>
      <div className="color-history">{colors.map(c=><button key={c} aria-label={'回看 '+c} onClick={()=>pick(c)} style={{background:c}}/>)}</div>
      {error&&<p role="alert">色板只在本次有效，请及时导出</p>}
    </section>}
  </Browser>
}

const passages=[
  '园林里最耐看的一笔，常常是墙上留出的一点空白。一扇洞门把曲折的路收进眼前，也把另一座庭院藏在身后。',
  '沿着长廊向西走，檐角时隐时现。相隔几步，同一块湖石就从窗的左边移到了右边。人在走，画也在换。',
  '午后落了一阵细雨。灰瓦下的水珠串成一排，把檐外的竹影切成许多细小的片段。',
  '离开时再回头看，来路只剩一小截。设计者把一座园子的尺度，藏进了每一次回望里。',
]
type Clip={index:number;note:string}
export function Margin(){
  const [active,open]=useState(true)
  const [clips,save,error]=useSaved<Clip[]>('margin',[{index:0,note:'从局部看到下一层空间。'}])
  const refs=useRef<(HTMLButtonElement|null)[]>([])
  function focus(index:number){const ref=refs.current[index]; ref?.scrollIntoView({block:'center'}); ref?.focus()}
  return <Browser open={active} toggle={()=>open(!active)} name="旁注" title="林下　建筑随笔">
    <article className="margin-article">
      <small className="demo-caps" data-joyally-waive="eyebrow:显示正在摘录的文章所属专栏和取景地">FIELD NOTES　/　SUZHOU</small><h1>借一扇窗，看一座园</h1>
      <img src={gardens+'garden-pavilion.jpg'} alt="苏州园林中的亭子"/>
      {passages.map((p,i)=>{
        const selected=clips.some(c=>c.index===i)
        return <button key={i} ref={el=>{refs.current[i]=el}} aria-label={'摘录第'+(i+1)+'段'} aria-pressed={selected} onClick={()=>{
          if(!selected)save([...clips,{index:i,note:''}])
          open(true)
        }}><span>{p}</span>{selected?<Bookmark size={15}/>:<Highlighter size={15}/>}</button>
      })}
    </article>
    {active&&<aside className="margin-aside">
      <header><Highlighter size={18}/><b>旁注 · {clips.length}</b><button aria-label="收起旁注" onClick={()=>open(false)}><X size={19}/></button></header>
      <p>{error?'本地保存失败，请导出摘录':'点击文章段落，收集原文。'}</p>
      <div>{clips.map(({index,note})=><section key={index}>
        <button onClick={()=>focus(index)}>第 {index+1} 段 <ArrowUpRight size={15}/></button>
        <button aria-label={'删除第'+(index+1)+'段摘录'} onClick={()=>save(clips.filter(c=>c.index!==index))}><Trash2 size={15}/></button>
        <blockquote>{passages[index]}</blockquote>
        <textarea placeholder="写下批注…" aria-label={'第'+(index+1)+'段批注'} value={note} onChange={e=>save(clips.map(c=>c.index===index?{...c,note:e.target.value}:c))}/>
      </section>)}</div>
      <button disabled={!clips.length} onClick={()=>download('旁注.md',clips.map(c=>'> '+passages[c.index]+'\n\n'+c.note).join('\n\n'))}><Download size={16}/>导出摘录</button>
    </aside>}
  </Browser>
}

import { useEffect, useRef, useState } from 'react'
import { Aperture, ArrowDownToLine, Columns2, Download, FileText, PenLine, Plus, RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import { download, gardens, lake, mountains, sea, useSaved } from './common'
import './desktop.css'

const reels = [
  [mountains+'eiger-moench-jungfrau-distant.jpg','暮色雪线'],
  [lake+'research-02.jpg','环湖晨光'],[sea+'lagoon-aerial.jpg','水色'],
  [gardens+'architectural-detail.jpg','瓦与墙'],[mountains+'research-01.jpg','峰顶'],
]
const neutral = [100,100,100,0]
const presets = [{name:'本色',settings:neutral},{name:'银盐',settings:[112,123,0,0]},{name:'暖阳',settings:[110,105,130,36]}]
function color(values:number[]) {
  const [b,c,s,t]=values
  return 'brightness('+b+'%) contrast('+c+'%) saturate('+s+'%) sepia('+t+'%)'
}

export function Luma(){
  const [index, select]=useState(0)
  const [all,set]=useState(reels.map(()=>neutral))
  const [before,toggle]=useState(false)
  const [error,warn]=useState('')
  const image=useRef<HTMLImageElement>(null)
  const values=all[index]
  function apply(next:number[]){toggle(false);set(all.map((v,k)=>k===index?next:v))}
  async function exportImage(){
    const img=image.current!
    const filter=color(values)
    const name=reels[index][1]
    try{
      await img.decode()
      const canvas=document.createElement('canvas')
      canvas.width=img.naturalWidth; canvas.height=img.naturalHeight
      const ctx=canvas.getContext('2d')!
      if(!('filter' in ctx))throw Error()
      ctx.filter=filter;ctx.drawImage(img,0,0)
      canvas.toBlob(blob=>blob?download(name+'.jpg',blob):warn('无法导出，请重试'),'image/jpeg',.94)
      warn('')
    }catch{warn('当前浏览器无法导出，请用 Chrome 重试')}
  }
  return <div className="window-bed luma-bed">
    <section className="luma">
      <header><b><Aperture/>Luma</b><span>{reels[index][1]}　·　{index+1} / 5</span>
        <button aria-pressed={before} onClick={()=>toggle(!before)}><Columns2 size={16}/>{before?'返回调整':'对照原图'}</button>
        <button onClick={exportImage}><Download size={16}/>导出</button>
      </header>
      <div className="luma-work">
        <div className="luma-photo"><img ref={image} key={index} src={reels[index][0]} style={{filter:color(before?neutral:values)}} alt={reels[index][1]}/>{before&&<span>原图</span>}</div>
        <aside><h2><SlidersHorizontal size={16}/>色调调整<button aria-label="重置参数" onClick={()=>apply(neutral)}><RotateCcw size={16}/></button></h2>
          <div className="luma-presets">{presets.map(p=><button key={p.name} onClick={()=>apply(p.settings)} aria-pressed={values.join()===p.settings.join()}><img style={{filter:color(p.settings)}} src={reels[index][0]} alt=""/>{p.name}</button>)}</div>
          {['亮度','对比度','饱和度','暖调'].map((label,k)=><label key={label}>{label}<span>{values[k]}</span>
            <input type="range" aria-label={label} min={k<2?40:0} max={[160,160,200,100][k]} value={values[k]} onChange={e=>apply(values.map((v,n)=>k===n?Number(e.target.value):v))}/>
          </label>)}
          {error&&<p role="alert">{error}</p>}
        </aside>
      </div>
      <div className="luma-strip">{reels.map(([src,name],k)=><button aria-pressed={index===k} key={src} onClick={()=>{select(k);toggle(false)}} aria-label={name}><img src={src} alt="" style={{filter:color(all[k])}}/></button>)}</div>
    </section>
  </div>
}

const notes=[
  {id:'1',title:'岛上来信',text:'从码头走到灯塔，大概需要四十分钟。\n\n去的那天风很大，商店门口的蓝色遮阳篷鼓起来，像一艘快要起航的帆船。沿海的小路没有路牌，偶尔有人推着自行车经过。\n\n我在尽头给你写了这封信。等墨水干的时候，日头已经落在海面以下。'},
  {id:'2',title:'雨中的庭院',text:'檐下的木头泛着微光。隔着一扇空窗看雨，比在屋里听更安静。'},
  {id:'3',title:'去山上过夜',text:'头灯、纸质地图、一双干袜子。还要带上那本没读完的书。'},
  {id:'4',title:'早班车',text:'六点半，车里只有我和一位带着花束的老人。'},
]
export function Folio(){
  const [items,set,error]=useSaved('folio',notes)
  const [id,select]=useState('')
  const [query,search]=useState('')
  const [read,preview]=useState(false)
  const bar=useRef<HTMLInputElement>(null), heading=useRef<HTMLInputElement>(null)
  const current = items.find(item=>item.id===id) ?? items[0]
  const results=items.filter(item=>(item.title+item.text).toLowerCase().includes(query.toLowerCase()))
  const edit=(data:Partial<typeof current>)=>set(items.map(item=>item.id===current.id?{...current,...data}:item))
  function add(){
    const item={id:Date.now().toString(),title:'',text:''}
    set([item,...items]);search('');select(item.id);preview(false)
    requestAnimationFrame(()=>heading.current?.focus())
  }
  useEffect(()=>{
    function key(e:KeyboardEvent){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();bar.current?.focus()}}
    window.addEventListener('keydown',key);return ()=>window.removeEventListener('keydown',key)
  },[])
  return <div className="window-bed folio-bed">
    <section className="folio">
      <aside><h2><PenLine size={21}/> Folio <button aria-label="新建手稿" onClick={add}><Plus/></button></h2>
        <label><Search size={15}/><input ref={bar} aria-label="搜索手稿" type="search" value={query} placeholder="搜索手稿　⌘ K" onChange={e=>search(e.target.value)}/></label>
        <small>全部手稿　{results.length}</small>
        <div>{results.map(n=><button key={n.id} aria-pressed={n.id===current.id} onClick={()=>select(n.id)}><strong>{n.title||'未命名'}</strong><span>{n.text||'空白手稿'}</span></button>)}{results.length===0&&<p>没有匹配的手稿</p>}</div>
      </aside>
      <div className="folio-paper">
        <header><FileText size={15}/><span>{error?'存储失败，请导出':'本地手稿'}</span><button onClick={()=>preview(!read)}>{read?'继续编辑':'阅读模式'}</button><button aria-label="导出 Markdown" title="导出 Markdown" onClick={()=>download((current.title||'未命名')+'.md','# '+current.title+'\n\n'+current.text)}><ArrowDownToLine size={17}/></button></header>
        <article>
          <small className="demo-caps">TRAVEL NOTES　 /　 {String(items.indexOf(current)+1).padStart(2,'0')}</small>
          {read?<><h1>{current.title||'未命名'}</h1><p>{current.text}</p></>:<>
            <input ref={heading} aria-label="手稿标题" placeholder="新的标题" value={current.title} onChange={e=>edit({title:e.target.value})}/>
            <textarea aria-label="手稿正文" placeholder="从这里写起…" value={current.text} onChange={e=>edit({text:e.target.value})}/>
          </>}
        </article>
        <footer>{current.text.trim().length} 字　·　Markdown</footer>
      </div>
    </section>
  </div>
}

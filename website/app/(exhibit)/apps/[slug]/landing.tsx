import { useRef, useState } from 'react'
import { Choice } from '@/components/joyally/choice'
import { ArrowRight, ArrowUpRight, ArrowLeft, Download, Layers, Palmtree, X } from 'lucide-react'
import { download, sea } from './common'
import './landing.css'

const palettes = [
  ['#fc512a','#2723ac'],['#e10063','#f89917'],['#009d78','#182e62'],['#913bec','#e34a21'],
]
const plates = ['日照','花期','水纹']

export function Press(){
  const [shape, setShape] = useState(0)
  const [ink, setInk] = useState(0)
  const poster = useRef<SVGSVGElement>(null)
  const [first,second] = palettes[ink]
  const title = ['SUNLIGHT','BLOSSOM','RIPPLE'][shape]
  return <div className="press">
    <header><b><Layers size={30} strokeWidth={2.8}/>叠印社</b><span className="demo-caps">RISO PRINT CLUB　/　杭州</span><a href="#print">海报工作室 <ArrowUpRight size={17}/></a></header>
    <div className="press-studio" id="print">
      <div className="press-copy">
        <h1>Over<br/>print<span style={{color:first}} data-joyally-waive="accentWord:句点实时显示所选的第一层油墨颜色">.</span></h1>
        <p>一张纸，两种油墨。<br/>叠出属于你的第三种颜色。</p>
        <div className="plate-options">{plates.map((p,i)=><button key={p} aria-pressed={shape===i} onClick={()=>setShape(i)}>{p}</button>)}</div>
        <div className="ink-options" aria-label="油墨组合">{palettes.map(([a,b],i)=><button aria-pressed={ink===i} aria-label={['橙与蓝','粉与黄','绿与靛','紫与红'][i]} key={a} onClick={()=>setInk(i)} style={{background:'linear-gradient(125deg,'+a+' 50%,'+b+' 50%)'}}/>)}</div>
        <button className="press-download" onClick={()=>download(title+'.svg',new Blob([new XMLSerializer().serializeToString(poster.current!)],{type:'image/svg+xml'}))}>下载海报 <Download size={18}/></button>
      </div>
      <div className="press-paper">
        <svg role="img" aria-label={plates[shape]+'海报'} ref={poster} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 580">
          <rect width="450" height="580" fill="#fff5d9"/>
          <g fill={second} fontFamily="Arial,sans-serif" fontSize="13" fontWeight="bold" letterSpacing="2">
            <text x="24" y="36">OVERPRINT™</text><text x="426" textAnchor="end" y="36">EDITION　0{shape+1}</text>
          </g>
          {shape===0?<circle cx="224" cy="236" r="175" fill={first}/>:shape===1?
            <g fill={first}>{Array.from({length:12},(_,i)=><ellipse key={i} cx="225" cy="157" rx="51" ry="106" transform={'rotate('+i*30+' 225 268)'}/>)}</g>:
            <g fill="none" stroke={first} strokeWidth="11">{Array.from({length:11},(_,i)=><circle key={i} cx="225" cy="258" r={14+i*17}/>)}</g>}
          <g style={{mixBlendMode:'multiply'}} stroke={second} fill="none" strokeWidth="8">
            {Array.from({length:18},(_,i)=><path key={i} d={['M24 362 Q109 190 224 327 T426 234','M24 410 Q225 145 426 410','M24 288 C180 506 292 70 426 288'][shape]} transform={'translate(0 '+i*(shape===1?4:7)+')'}/>)}
          </g>
          <text x="23" y="551" fill={second} fontSize="69" fontWeight="900" fontFamily="Arial,sans-serif" letterSpacing="-4" textLength="404" lengthAdjust="spacingAndGlyphs">{title}</text>
        </svg>
        <div className="demo-caps">{first.toUpperCase()}　×　{second.toUpperCase()}</div>
      </div>
    </div>
  </div>
}

const rooms = [
  {name:'环礁水屋',price:1680,photo:'island-aerial',subtitle:'踩着栈桥，走到海中央。'},
  {name:'椰林小院',price:980,photo:'palm-shore',subtitle:'在椰影下，听浪潮经过。'},
  {name:'泻湖套房',price:2180,photo:'lagoon-aerial',subtitle:'醒来时，窗外正好是潮水。'},
]

export function Atoll(){
  const [i,select]=useState(0)
  const [date,setDate]=useState('')
  const [nights,setNights]=useState(2)
  const [confirmed,confirm]=useState(false)
  const [dialog,setDialog]=useState<HTMLDialogElement | null>(null)
  const room=rooms[i]
  const cost=(room.price*nights).toLocaleString('zh-CN')
  const now=new Date()
  const today=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
  return <div className="atoll">
    <img key={i} src={sea+room.photo+'.jpg'} alt="马尔代夫海岛实景"/>
    <header><b><Palmtree size={27}/>Atoll</b><span>浮岛旅居</span><button onClick={()=>{confirm(false);dialog?.showModal()}}>计划入住 <ArrowUpRight size={17}/></button></header>
    <div className="atoll-hero"><small className="demo-caps" data-joyally-waive="eyebrow:标注房源位置与纬度">THE MALDIVES　/　04° N</small>
      <h1>Island time.</h1><p>{room.subtitle}</p></div>
    <div className="room-strip">
      <div><button aria-label="上一间" onClick={()=>select((i+2)%3)}><ArrowLeft/></button>
        <span>0{i+1} / 03</span><button aria-label="下一间" onClick={()=>select((i+1)%3)}><ArrowRight/></button></div>
      <div><b>{room.name}</b><span>¥{room.price.toLocaleString('zh-CN')} / 晚</span></div>
      <button onClick={()=>{confirm(false);dialog?.showModal()}}>查看费用 <ArrowRight size={18}/></button>
    </div>
    <dialog ref={setDialog} aria-label="计划入住"><form onSubmit={e=>{e.preventDefault();confirm(true)}}>
      <button type="button" aria-label="关闭行程" onClick={()=>dialog?.close()}><X/></button>
      <small className="demo-caps">ATOLL　/　{room.name}</small>
      <h2>{confirmed?'行程已生成':'计划入住'}</h2>
      {confirmed?<p>{date} 入住　·　{nights} 晚</p>:<>
        <label>入住日期<input type="date" min={today} required value={date} onChange={e=>setDate(e.target.value)}/></label>
        <label>住几晚<Choice label="住几晚" container={dialog} value={String(nights)} onChange={value=>setNights(Number(value))}
          items={Array.from({length:14},(_,k)=>({id:String(k+1),label:(k+1)+' 晚'}))}/></label>
      </>}
      <p>预计合计 <b>¥{cost}</b></p>
      <small>仅作行程演示，不会预订或扣款。</small>
      {confirmed?<><button type="button" onClick={()=>download('浮岛行程.txt',['浮岛旅居 · 演示行程',room.name,date+' 入住',nights+' 晚','预计 ¥'+cost].join('\n'))}>下载行程单</button>
      <button type="button" onClick={()=>confirm(false)}>修改行程</button></>:<button type="submit">生成行程单</button>}
    </form></dialog>
  </div>
}

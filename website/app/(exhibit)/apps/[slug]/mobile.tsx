import { useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Bookmark, Compass, History, Mountain, Pause, Play, RotateCcw, Square, X } from 'lucide-react'
import { lake, mountains, useSaved } from './common'
import './mobile.css'

const trails = [
  { name:'雪峰观景道', en:'Jungfrau', image:mountains+'research-02.jpg', level:'进阶', distance:8.6, climb:520, time:'3 h 40', stops:'杉林入口 · 冰川眺台 · 岩脊观景点' },
  { name:'湖畔晨雾线', en:'Qingshan', image:lake+'research-02.jpg', level:'轻松', distance:4.2, climb:68, time:'1 h 20', stops:'湖畔码头 · 林荫栈道 · 观鸟台' },
  { name:'阿莱奇冰川线', en:'Aletsch', image:mountains+'aletsch-glacier.jpg', level:'挑战', distance:12.3, climb:860, time:'5 h 10', stops:'缆车站 · 山口 · 冰川观测台' },
]

function Handset({children, brand, hint}:{children:ReactNode;brand:string;hint:string}) {
  return <div className="handset-stage"><aside><b>{brand}</b><span>{hint}</span></aside><div className="handset" data-joyally-waive="nestedCards:外框表示手机视口，内层是应用的图片和分段控件">{children}</div></div>
}

export function Ridge() {
  const [i, choose] = useState(0)
  const [saved, setSaved, error] = useSaved<number[]>('ridge', [])
  const [detail, show] = useState(false)
  const [collection, open] = useState(false)
  const trail = trails[i]
  const liked = saved.includes(i)
  return <Handset brand="Ridge." hint="TRAIL GUIDE  /  01">
    <div className="ridge">
      <header><h2><Mountain size={23} strokeWidth={2.7}/> Ridge.</h2><button onClick={()=>{open(!collection);show(false)}} aria-pressed={collection}><Bookmark size={17}/>收藏 {saved.length}</button></header>
      {error && <small role="alert">存储不可用，收藏仅本次有效</small>}
      {collection ? <section className="ridge-list">
        <button onClick={()=>open(false)}><ArrowLeft size={16}/>全部路线</button><h2>我的收藏</h2>
        {!saved.length && <p>还没有收藏，去找一条想走的路线吧。</p>}
        {saved.map(id=><button key={id} onClick={()=>{choose(id);open(false);show(true)}}><img src={trails[id].image} alt=""/>{trails[id].name}<ArrowRight size={16}/></button>)}
      </section> : <>
        <div className="ridge-view" key={i}>
          <img src={trail.image} alt={trail.name}/>
          <button aria-label={liked?'移出收藏':'收藏路线'} aria-pressed={liked} onClick={()=>setSaved(liked?saved.filter(v=>v!==i):[...saved,i])}><Bookmark size={19} fill={liked?'currentColor':'none'}/></button>
          <div><span className="demo-caps" role="status">{trail.en.toUpperCase()}　/　{trail.level}</span><h1>{trail.name}</h1></div>
        </div>
        <div className="ridge-stats"><p>距离<b>{trail.distance} <small>km</small></b></p><p>累计爬升<b>{trail.climb} <small>m</small></b></p><p>用时约<b>{trail.time}<small>m</small></b></p></div>
        {detail?<section className="ridge-chart"><h3>海拔剖面</h3>
          <svg viewBox="0 0 310 78" role="img" aria-label={trail.name+'地形起伏示意'}>
            <path fill="#dff0b5" stroke="#425827" strokeWidth="2" d={['M0 70 22 63 45 45 60 57 78 42 88 48 125 10 143 21 153 7 164 18 184 15 211 39 221 28 243 45 256 40 275 55 310 63','M0 64 39 56 73 63 106 53 119 59 141 47 187 60 217 48 245 56 280 48 310 60','M0 73 26 45 50 51 90 17 124 30 144 7 159 32 190 23 214 50 240 14 271 7 310 38'][i]+' V80 H0Z'}/>
          </svg><p>{trail.stops}</p><small>虚构路线，仅作界面演示</small>
        </section>:<div className="ridge-switch">{trails.map((v,k)=><button key={v.name} aria-label={v.name} aria-pressed={i===k} onClick={()=>choose(k)}><img src={v.image} alt=""/></button>)}</div>}
        <button className="ridge-action" onClick={()=>show(!detail)}>{detail?<ArrowLeft size={17}/>:<Compass size={18}/>}{detail?'返回路线':'查看路线'}{!detail && <ArrowRight size={19}/>}</button>
      </>}
    </div>
  </Handset>
}

type Session = {title:string; duration:number; until:number; left:number}
function clock(s:number){return [Math.floor(s/60),s%60].map(n=>String(n).padStart(2,'0')).join(':')}
export function Minute(){
  const [state, save, error] = useSaved('minute', {
    current:{title:'读完一章书',duration:1500,until:0,left:1500} as Session, log:[] as {title:string;seconds:number}[],
  })
  const {current, log}=state
  const {title,duration,until,left}=current
  const [history,show]=useState(false)
  const [now, tick]=useState(0)
  const timeLeft = (end:number)=>Math.max(0,Math.ceil((end-Date.now())/1000))
  const remaining = until && now ? Math.max(0,Math.ceil((until-now)/1000)) : left
  const update=(delta:Partial<Session>)=>save({...state,current:{...current,...delta}})
  const finish = () => {
    const seconds=duration-(until?timeLeft(until):left)
    save({...state,current:{...current,left:duration,until:0},log: seconds>0 ? [{title,seconds},...log].slice(0,40):log})
    show(true)
  }
  useEffect(()=>{
    if (!until) return
    const timer=window.setInterval(()=>tick(Date.now()),250)
    tick(Date.now())
    return ()=>clearInterval(timer)
  },[until])
  useEffect(()=>{if(until && !remaining) finish()},[until,remaining])
  return <Handset brand="Minute" hint="FOCUS TIMER  /  02">
    <div className="minute">
      <header><h2><i/> Minute</h2><button aria-label={history?'关闭记录':'专注记录'} onClick={()=>show(!history)}>{history?<X/>:<History/>}</button></header>
      {error && <small role="alert">记录仅本次有效</small>}
      {history ? <div className="minute-history"><h2>专注记录</h2><p>最近 {log.length} 次</p>{log.map((item,k)=><div key={k}>{item.title}<b>{clock(item.seconds)}</b></div>)}<button onClick={()=>show(false)}>回到计时器</button></div>:<>
        <input aria-label="专注任务" maxLength={24} value={title} disabled={!!until || left!==duration} onChange={e=>update({title:e.target.value})}/>
        <div className="minute-dial">
          <svg viewBox="0 0 300 300" aria-hidden="true">{Array.from({length:100},(_,n)=><path key={n} transform={'rotate('+n*3.6+' 150 150)'} d={'M150 6v'+(n%5===0?29:16)} stroke={n/100<remaining/duration?'#ed4b22':'#e0d5bc'} strokeWidth={n%5===0?4:2.5}/>)}</svg>
          <strong role="timer">{clock(remaining)}</strong><small>{until?'保持专注':left===duration?'准备开始':'已暂停'}</small>
        </div>
        <div className="minute-set">{[5,15,25,45].map(n=><button disabled={!!until || left!==duration} key={n} aria-pressed={duration===n*60} onClick={()=>update({duration:n*60,left:n*60})}>{n} 分</button>)}</div>
        <div className="minute-controls">
          <button aria-label="重置" onClick={()=>update({until:0,left:duration})}><RotateCcw size={20}/></button>
          <button disabled={!title.trim()} onClick={()=>{tick(Date.now()); update(until?{left:timeLeft(until),until:0}:{until:Date.now()+left*1000})}}>{until?<Pause size={19}/>:<Play size={19} fill="currentColor"/>}{until?'暂停':left===duration?'开始专注':'继续'}</button>
          <button aria-label="结束并记录" disabled={!until && left===duration} onClick={finish}><Square size={19}/></button>
        </div>
      </>}
    </div>
  </Handset>
}

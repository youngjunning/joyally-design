import { useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, Box, ChevronRight, CircleCheck, Film, LockKeyhole, PackageCheck, Search, Truck, Undo2, X } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/joyally/ui/button'
import { MagicCard } from '@/components/joyally/ui/magic-card'
import { Toaster } from '@/components/joyally/ui/sonner'
import './console.css'

function Stat({ label, children }:{ label:string; children:ReactNode }) {
  return <MagicCard className="ops-stat" gradientColor="#9d9fff" gradientOpacity={.18} gradientFrom="#707ef9" gradientTo="#8ebcfe">
    <span>{label}</span><strong>{children}</strong>
  </MagicCard>
}
const orders = [
 ['1018','手冲滤杯','杭州','128','2'],['1017','黄铜量勺','宁波','68','1'],['1016','玻璃分享壶','上海','198','1'],['1015','白瓷咖啡杯','嘉兴','98','4'],
 ['1014','原木手磨','苏州','399','1'],['1013','便携杯套','上海','42','3'],['1012','亚麻餐垫','杭州','36','4'],['1011','咖啡滤纸','湖州','25','2'],
]
const stages=['全部订单','待发货','已发货']
export function Dispatch(){
  const [filter,change]=useState(0), [q,search]=useState('')
  const [sent,ship]=useState(['1016','1013','1011'])
  const [selected,choose]=useState<string[]>([]),[last,keep]=useState<string[]>([])
  const [active,inspect]=useState<string[]>([])
  const ref=useRef<HTMLDialogElement>(null)
  const term = q.trim().toLowerCase()
  const visible = orders.filter(([id, item, city]) =>
    (!filter || sent.includes(id) === (filter === 2)) &&
    ['jw-' + id, item, city].some(field => field.toLowerCase().includes(term))
  )
  const pending=visible.map(row=>row[0]).filter(id=>!sent.includes(id))
  const items=orders.filter(row=>active.includes(row[0]))
  const canShip=active.every(id=>!sent.includes(id))
  function review(ids:string[]){inspect(ids);ref.current?.showModal()}
  function undo(){ship(sent.filter(id=>!last.includes(id)));keep([]);toast.success('已撤销上次发货')}
  function submit(){
    ship([...sent,...active]);keep(active);choose([]);ref.current?.close()
    toast.success(active.length+' 笔订单已发货',{description:'已更新订单状态，可在列表中回查。'})
  }
  return <div className="dispatch ops">
    <header><b><Box/>经纬</b><span>仓储管理 / 订单中心</span><small>华东一号仓</small></header>
    <div className="dispatch-body">
      <div className="dispatch-heading"><h1>出库订单</h1>
        {last.length>0&&<Button variant="outline" onClick={undo}><Undo2/>撤销上次发货</Button>}
        <Button className="ops-primary" disabled={!selected.length} onClick={()=>review(selected)}><Truck/>批量发货 {selected.length||''}</Button>
      </div>
      <div className="ops-stats">
        <Stat label="今日订单">{orders.length}<Box/></Stat><Stat label="待发货">{orders.length-sent.length}<Truck/></Stat>
        <Stat label="已发货">{sent.length}<PackageCheck/></Stat>
        <Stat label="完成率">{Math.round(sent.length/orders.length*100)}%<span className="ship-meter" style={{background:'conic-gradient(#555ce7 '+sent.length/orders.length*100+'%, #eeeefb 0%)'}}/></Stat>
      </div>
      <section>
        <div className="ops-filters">{stages.map((s,k)=><button key={s} aria-pressed={k===filter} onClick={()=>{change(k);choose([])}}>{s}</button>)}
          <label><Search size={15}/><input type="search" value={q} onChange={e=>{search(e.target.value);choose([])}} aria-label="搜索订单" placeholder="订单号、商品、城市"/></label>
        </div>
        <div className="ops-table"><table>
          <thead><tr><th><input type="checkbox" aria-label="全选可发货订单" checked={!!pending.length && selected.length===pending.length} disabled={!pending.length} onChange={e=>choose(e.target.checked?pending:[])}/></th>
          {['订单号','商品名称','收货城市','件数','金额','订单状态','明细'].map(h=><th key={h}>{h}</th>)}</tr></thead>
          <tbody>{visible.map(([id,item,city,price,count])=>{
            const done=sent.includes(id)
            return <tr key={id} data-chosen={selected.includes(id)}>
              <td><input type="checkbox" disabled={done} checked={selected.includes(id)} aria-label={'选择 '+id} onChange={e=>choose(e.target.checked?[...selected,id]:selected.filter(v=>v!==id))}/></td>
              <td><button onClick={()=>review([id])}>JW-{id}</button></td><td>{item}</td><td>{city}</td><td>{count}</td><td>¥{+price * +count}.00</td>
              <td><span className={done?'done':'ready'}>{done?'已发货':'待发货'}</span></td>
              <td><button aria-label={'查看 '+id} onClick={()=>review([id])}><ChevronRight size={18}/></button></td>
            </tr>})}</tbody>
        </table></div>
        {!visible.length&&<p>没有匹配的订单　<button onClick={()=>{change(0);search('')}}>清空筛选</button></p>}
      </section>
    </div>
    <dialog ref={ref} aria-label="订单明细"><h2>{canShip?'核对发货':'已发货'} · {items.length} 笔<button aria-label="关闭明细" onClick={()=>ref.current?.close()}><X/></button></h2>
      {items.map(([id,name,city,price,count])=><div key={id}><b>JW-{id}　{city}</b><p>{name} × {count}　¥{+price * +count}</p></div>)}
      <p>仅在本次演示中更新，不触发真实物流。</p>
      {canShip&&<Button className="ops-primary" onClick={submit}>确认发货</Button>}
    </dialog>
    <Toaster theme="light"/>
  </div>
}

const shows=['14:00　海岸线','16:30　静默之夏','20:00　明日信笺']
const seats=Array.from({length:80},(_,i)=>'ABCDEFGH'[Math.floor(i/10)]+String(i%10+1).padStart(2,'0'))
export function Screen(){
  const [current,switchTo]=useState(1)
  const [locks,assign]=useState<string[][]>([[],['C04','C05','D05','D06'],[]])
  const [selection,select]=useState<string[]>([])
  const locked=locks[current]
  const sold=seats.filter((_,i)=>(i*31+current*19)%13<3+current)
  const releasing=locked.includes(selection[0])
  function toggle(id:string){
    if(selection.includes(id))select(selection.filter(s=>s!==id))
    else if(selection.length&&releasing!==locked.includes(id)){
      toast.info('请先清空选择，再切换锁座或释放操作。')
    }else select([...selection,id])
  }
  function submit(){
    assign(locks.map((list,i)=>i!==current?list:releasing?list.filter(s=>!selection.includes(s)):[...list,...selection]))
    toast.success((releasing?'已释放 ':'已锁定 ')+selection.length+' 个座位')
    select([])
  }
  return <div className="screen ops">
    <header><b><Film/>放映室</b><span>春日影展　/　座位管理</span><small>02 号厅</small></header>
    <div className="screen-body"><h1>今日排片</h1>
      <div className="shows">{shows.map((name,i)=><button key={name} aria-pressed={i===current} onClick={()=>{switchTo(i);select([])}}>{name}</button>)}</div>
      <div className="screen-grid">
        <div className="seat-plan">
          <div className="projection" data-joyally-waive="nestedCards:弧线指示影厅银幕所在方位">银 幕</div>
          <div className="seat-rows">{seats.map(id=>{
            const taken=sold.includes(id), held=locked.includes(id), chosen=selection.includes(id)
            return <button key={id} disabled={taken} data-held={held} aria-pressed={chosen} aria-label={id+(taken?' 已售':held?' 已锁':' 可用')} onClick={()=>toggle(id)}>
              {chosen?<CircleCheck size={14}/>:held?<LockKeyhole size={13}/>:taken?'×':id}
            </button>
          })}</div>
          <div className="seat-key"><span>□ 空闲</span><span>× 已售</span><span><LockKeyhole size={13}/>已锁</span><span><CircleCheck size={13}/>已选</span></div>
        </div>
        <aside><Stat label="空闲座位">{seats.length-sold.length-locked.length} / {seats.length}<ArrowUpRight/></Stat>
          <div role="status">已售 {sold.length}　·　已锁 {locked.length}</div>
          <h2>已选 {selection.length} 席 <button disabled={!selection.length} onClick={()=>select([])}>清空</button></h2>
          <p aria-live="polite">{selection.join('　')||'选空位锁座，选已锁座位释放。'}</p>
          <Button className="ops-primary" disabled={!selection.length} onClick={submit}>{releasing?'释放座位':'锁定座位'}</Button>
        </aside>
      </div>
    </div>
    <Toaster theme="dark"/>
  </div>
}

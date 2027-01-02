'use client'

import { useState } from 'react'
import { BookOpen, CheckCircle2, ChevronDown, Clock3, Package, Truck } from 'lucide-react'
import { Button } from '@/components/joyally/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/joyally/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/joyally/ui/table'
import { Message, MessageContent } from '@/components/joyally/ui/message'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/joyally/ui/collapsible'
import { RadioGroup, RadioGroupItem } from '@/components/joyally/ui/radio-group'
import { trails, TrailProfile } from './trails'
import catalog from '../../../../assets/ui-layers.json'
import LayerOptions from './options'

function Order() {
  const [sent, setSent] = useState(false)
  const [failNext, setFailNext] = useState(false)
  const [failed, setFailed] = useState(false)
  function submit() {
    setFailed(failNext)
    setFailNext(false)
    if (!failNext) setSent(!sent)
  }
  const Illustration = sent ? Truck : Package
  const Status = sent ? CheckCircle2 : Clock3
  return <>
    <div className="layer-illustration" aria-hidden="true"><Illustration size={58} strokeWidth={1.3}/></div>
    <Table aria-label="订单发货示例">
      <TableHeader><TableRow><TableHead>订单号</TableHead><TableHead>状态</TableHead><TableHead>操作</TableHead></TableRow></TableHeader>
      <TableBody><TableRow>
        <TableCell>#2048</TableCell>
        <TableCell><span role="status"><Status size={15} aria-hidden="true"/>{sent ? '已发货' : '待发货'}</span></TableCell>
        <TableCell><Button onClick={submit}>{failed ? '重试发货' : sent ? '撤销发货' : '确认发货'}</Button></TableCell>
      </TableRow></TableBody>
    </Table>
    {failed && <p role="alert">发货失败，订单 #2048 仍待发货。请在原行重试。</p>}
    <label><input type="checkbox" disabled={sent || failed} checked={failNext}
      onChange={event => setFailNext(event.target.checked)}/>模拟下次发货失败</label>
  </>
}

function Answer() {
  return <>
    <Message align="end"><span className="layer-question">上周按时送达的订单占多少？</span></Message>
    <Message><MessageContent>
      <p>按时送达率为 <strong>96%</strong>。</p>
      <Collapsible>
        <CollapsibleTrigger><BookOpen size={16} aria-hidden="true"/>查看来源 · 配送周报<ChevronDown size={15} aria-hidden="true"/></CollapsibleTrigger>
        <CollapsibleContent>周报原文：“上周送达 250 单，其中 240 单按时送达。”</CollapsibleContent>
      </Collapsible>
    </MessageContent></Message>
  </>
}

function Landing() {
  const [route, select] = useState(trails[0].name)
  const trail = trails.find(t => t.name === route)!
  return <>
    <TrailProfile trail={trail}/>
    <RadioGroup aria-label="徒步路线" value={route} onValueChange={value => value != null && select(value)}>
      {trails.map(t => <label key={t.name}>
        <RadioGroupItem value={t.name} aria-label={t.name} onFocus={() => select(t.name)}/>{t.name}
      </label>)}
    </RadioGroup>
    <p role="status">{trail.facts}</p>
  </>
}

const previews = { order: Order, answer: Answer, landing: Landing }

export default function LayerExamples() {
  return <Tabs className="layer-examples" defaultValue={catalog.examples[0].id}>
    <TabsList variant="line" aria-label="示例场景">
      {catalog.examples.map(item => <TabsTrigger key={item.id} value={item.id}>{item.label}</TabsTrigger>)}
    </TabsList>
    {catalog.examples.map(({id, goal, decisions}) => {
      const Preview = previews[id as keyof typeof previews]
      return <TabsContent key={id} value={id}>
        <div className="layer-stage">
          <h2>{goal}</h2>
          <div className="layer-preview"><Preview/></div>
          <small>交互示例 · 使用模拟数据</small>
        </div>
        <dl>
          {catalog.layers.map(layer => <div key={layer.id}>
            <dt>{layer.label}<span>{layer.basis}</span></dt>
            <dd>{decisions[layer.id as keyof typeof decisions]}
              <LayerOptions options={layer.options} label={layer.label}/>
            </dd>
          </div>)}
        </dl>
      </TabsContent>
    })}
  </Tabs>
}

'use client'

import Link from 'next/link'
import { type KeyboardEvent, useEffect, useState } from 'react'
import { ArrowRight, ArrowRightLeft, BookOpen, Bookmark, Check, ChevronDown, CloudOff, Download, Map, Moon, RotateCcw, Sun } from 'lucide-react'
import { Button } from '@/components/joyally/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/joyally/ui/collapsible'
import { Message, MessageContent } from '@/components/joyally/ui/message'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/joyally/ui/tabs'
import catalog from '../../../../assets/ui-layers.json'
import LayerOptions from './options'
import { trails, TrailProfile } from './trails'
import { Confirmation, Feedback, Platform } from './workflows'
import { LakeScene } from './scene'
import { Review, reviewScenes, useReview } from './review'

type Props = { palette: Record<'light' | 'dark', { canvas: string, fill: string, label: string }> }

function Favorite() {
  const [saved, setSaved] = useState(false)
  return <div className="favorite-drawing">
    <span aria-hidden="true">图标</span>
    <span aria-hidden="true">操作文字</span>
    <Button aria-pressed={saved} onClick={() => setSaved(!saved)}>
      <Bookmark aria-hidden="true" fill={saved ? 'currentColor' : 'none'}/>收藏路线
    </Button>
    <code>aria-pressed="{String(saved)}"</code>
  </div>
}

function Evidence() {
  return <>
    <Message align="end"><span className="layer-question">哪条路线能在一小时内走完？</span></Message>
    <Message><MessageContent>
      <p>{trails[0].name}，全程约 <strong>{trails[0].duration}</strong>。</p>
      <Collapsible>
        <CollapsibleTrigger><BookOpen size={16} aria-hidden="true"/>路线资料 · 2 条<ChevronDown size={15} aria-hidden="true"/></CollapsibleTrigger>
        <CollapsibleContent>{trails.map(t => <div key={t.name}>{t.name} · {t.duration}</div>)}</CollapsibleContent>
      </Collapsible>
    </MessageContent></Message>
  </>
}

const saveStates = {
  ready: ['保存离线地图', '出发前保存地图，离线也能看。', Download],
  saving: ['保存中…', '正在下载地图。', Map],
  error: ['重试', '网络已断开，地图还未保存。', CloudOff],
  retrying: ['重试中…', '正在重新下载地图。', Map],
  done: ['重新演示', '地图已保存，现在可以离线查看。', RotateCcw],
} as const

function OfflineMap() {
  const [state, setState] = useState<keyof typeof saveStates>('ready')
  const busy = state === 'saving' || state === 'retrying'
  const [label, message, Icon] = saveStates[state]
  useEffect(() => {
    if (state !== 'saving' && state !== 'retrying') return
    const timer = setTimeout(() => setState(state === 'saving' ? 'error' : 'done'), 1000)
    return () => clearTimeout(timer)
  }, [state])
  function save() {
    if (busy) return
    setState(state === 'done' ? 'ready' : state === 'error' ? 'retrying' : 'saving')
  }
  return <div className="offline-map" data-state={state}>
    <b>{trails[0].name}</b>
    <svg aria-hidden="true" viewBox="0 0 260 72" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M19 56C62 -25 123 98 141 47S208 67 240 14" strokeDasharray="6 4"/>
      <circle cx="19" cy="56" r="6"/><circle cx="240" cy="14" r="6" fill="currentColor"/>
    </svg>
    <p role="status">{state === 'done' && <Check size={18} aria-hidden="true"/>}{message}</p>
    <Button aria-disabled={busy} onClick={save}><Icon aria-hidden="true"/>{label}</Button>
  </div>
}

function Comparison() {
  const [timed, setTimed] = useState(false)
  return <div className="trail-compare">
    <div role="status">
      {trails.map(t => <div key={t.name}><b>{t.name}</b>{timed && <span>{t.duration}</span>}</div>)}
    </div>
    <Button onClick={() => setTimed(!timed)}>
      <ArrowRightLeft aria-hidden="true"/>{timed ? '隐藏用时' : '显示用时'}
    </Button>
  </div>
}

function Tokens({ palette }: Props) {
  const [dark, setDark] = useState(false)
  const { canvas, fill, label } = dark ? palette.dark : palette.light
  const Icon = dark ? Sun : Moon
  return <>
    <div className="token-sample" style={{ backgroundColor: canvas }}>
      <span style={{ backgroundColor: fill, color: label }}>收藏路线</span>
    </div>
    <div className="token-pair" role="status">
      <span>底色 <code>{fill}</code></span><span>字色 <code>{label}</code></span>
    </div>
    <Button onClick={() => setDark(!dark)}>
      <Icon aria-hidden="true"/>{dark ? '切换到浅色样本' : '切换到深色样本'}
    </Button>
  </>
}

function RoutePage() {
  const [index, select] = useState(0)
  const [compare, setCompare] = useState(false)
  const trail = trails[index]
  return <>
    <label className="route-compare-toggle">
      <input type="checkbox" checked={compare} onChange={e => setCompare(e.target.checked)}/>
      并列比较
    </label>
    <div className="route-layout" data-compare={compare}>
      {(compare ? trails : [trail]).map(item => <div key={item.name} data-current={item === trail}>
        <TrailProfile trail={item}/>
        <b>{item.name}</b>
        {compare && [item.distance, item.duration, item.difficulty].map(fact => <span key={fact}>{fact}</span>)}
      </div>)}
    </div>
    <div className="trail-title" role="status"><b>已选 · {trail.name}</b>{trail.facts}</div>
    <Button onClick={() => select((index + 1) % trails.length)}>
      <ArrowRightLeft aria-hidden="true"/>切换路线
    </Button>
  </>
}

const demos = {
  base: Favorite, ai: Evidence, motion: OfflineMap, sources: Comparison, system: Tokens, page: RoutePage,
  patterns: Confirmation, feedback: Feedback, visual: LakeScene, acceptance: Review, platform: Platform,
} satisfies Record<keyof typeof catalog.examples[number]['decisions'], React.ElementType>

// Radix handles a single column. Follow the visible rows when the tabs wrap.
function moveBetweenLayers(event: KeyboardEvent<HTMLDivElement>) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !event.key.startsWith('Arrow')) return
  const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role=tab]'))
  const index = tabs.findIndex(tab => tab === event.target)
  if (index < 0) return
  const columns = tabs.filter(tab => tab.offsetTop === tabs[0].offsetTop).length
  if (columns === 1) return
  let next = index
  if (event.key === 'ArrowLeft') next--
  if (event.key === 'ArrowRight') next++
  if (event.key === 'ArrowDown') {
    next = index + columns
    if (next >= tabs.length) next = index % columns
  }
  if (event.key === 'ArrowUp') {
    next = index - columns
    if (next < 0) next = index + Math.floor((tabs.length - 1 - index) / columns) * columns
  }
  if (next === index) return
  event.preventDefault()
  tabs[(next + tabs.length) % tabs.length].focus()
}

export default function LayerStudio({ palette }: Props) {
  const [results, setResults] = useState<Record<string, string>>({})
  const [active, activate] = useState(catalog.layers[0].id)
  const review = useReview()
  const { select } = review
  useEffect(() => {
    function openLayer() {
      const id = location.hash.slice(1)
      const scene = reviewScenes.find(item => 'review-' + item.id === id)
      if (scene) {
        select(scene.id)
        activate('acceptance')
      } else if (catalog.layers.some(layer => layer.id === id)) {
        activate(id)
      } else return
      document.querySelector('.layer-studio')?.scrollIntoView({ block: 'start' })
    }
    openLayer()
    window.addEventListener('hashchange', openLayer)
    return () => window.removeEventListener('hashchange', openLayer)
  }, [select])
  function choose(id: string) {
    activate(id)
    const hash = id === 'acceptance' ? 'review-' + review.sceneId : id
    history.replaceState(history.state, '', '#' + hash)
  }
  return <Tabs className="layer-studio" orientation="vertical" value={active} onValueChange={choose}>
    <TabsList variant="line" aria-label="UI 设计十一层" onKeyDownCapture={moveBetweenLayers}>
      {catalog.layers.map(({ id, label }, i) => <TabsTrigger key={id} value={id}>
        <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
        <span>{label}</span>
        <ArrowRight aria-hidden="true"/>
      </TabsTrigger>)}
    </TabsList>
    {catalog.layers.map(layer => {
      const Demo = demos[layer.id as keyof typeof demos]
      return <TabsContent key={layer.id} value={layer.id}>
        <div className="layer-demo">
          <h2>{layer.demo.title}</h2>
          <div className="layer-preview"><Demo palette={palette} review={review}/></div>
          <p>{layer.demo.hint}</p>
        </div>
        <div className="layer-notes">
          <h3>{layer.question}</h3>
          <p>{layer.rule}</p>
          <dl>
            <div><dt>参考</dt><dd>{layer.basis}
              <LayerOptions options={layer.options} label={layer.label}/>
            </dd></div>
            <div><dt>依据</dt><dd>{layer.input}</dd></div>
            <div><dt>产出</dt><dd>{layer.output}</dd></div>
            <div><dt>验收</dt><dd>{layer.check}</dd></div>
            <div><dt>实测</dt><dd>
              <select aria-label={layer.label + '本次自测结果'} value={results[layer.id] ?? ''}
                onChange={event => setResults({ ...results, [layer.id]: event.target.value })}>
                <option value="">待验证</option>
                <option>符合预期</option>
                <option>需要修正</option>
              </select>
              <small> 本页自测 · 已记录 {Object.values(results).filter(Boolean).length}/11</small>
            </dd></div>
          </dl>
          <Link href={layer.href}>查看{layer.link}<ArrowRight size={16} aria-hidden="true"/></Link>
        </div>
      </TabsContent>
    })}
  </Tabs>
}

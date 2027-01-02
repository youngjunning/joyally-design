'use client'

import { useId, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/joyally/ui/select'
import { apps } from '@/content/applications'
import catalog from '../../../../assets/ui-layers.json'
import choices from '../../../../assets/app-layer-decisions.json'

type Layer = keyof typeof catalog.examples[number]['decisions']
type Scene = { id: string, label: string, href?: string, decisions: Record<Layer, string> }
export const reviewScenes: Scene[] = [
  ...catalog.examples,
  ...apps.map(app => ({
    id: app.slug, label: app.category.label + ' · ' + app.name, href: app.href,
    decisions: choices[app.slug as keyof typeof choices],
  })),
]

export function useReview() {
  const [sceneId, select] = useState('dispatch')
  const [layerId, inspect] = useState<Layer>('patterns')
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  return { sceneId, select, layerId, inspect, checked, setChecked }
}

type PickerProps = {
  label: string
  value: string
  items: { id: string, label: string }[]
  onChange: (id: string) => void
}

function Picker({ label, value, items, onChange }: PickerProps) {
  const id = useId()
  return <div className="review-picker">
    <span id={id}>{label}</span>
    <Select value={value} onValueChange={value => value != null && onChange(value)}>
      <SelectTrigger aria-labelledby={id}><SelectValue/></SelectTrigger>
      <SelectContent className="review-options" side="bottom" align="start">
        {items.map(item => <SelectItem key={item.id} value={item.id}>{item.label}</SelectItem>)}
      </SelectContent>
    </Select>
  </div>
}

export function Review({ review }: { review: ReturnType<typeof useReview> }) {
  const { sceneId, select, layerId, inspect, checked, setChecked } = review
  const scene = reviewScenes.find(item => item.id === sceneId)!
  const layer = catalog.layers.find(item => item.id === layerId)!
  const key = scene.id + '/' + layerId
  const count = catalog.layers.filter(layer => checked[scene.id + '/' + layer.id]).length
  return <div className="layer-review">
    <Picker label="场景" value={scene.id} items={reviewScenes} onChange={id => {
      select(id)
      history.replaceState(history.state, '', '#review-' + id)
    }}/>
    <Picker label="层级" value={layerId} items={catalog.layers} onChange={id => inspect(id as Layer)}/>
    <div className="review-choice" role="status">
      <p>{scene.decisions[layerId]}</p>
      <p><b>怎么验</b>　{layer.check}</p>
    </div>
    <div className="review-progress">
      <label>
        <input type="checkbox" checked={!!checked[key]}
          onChange={event => setChecked({ ...checked, [key]: event.target.checked })}/>
        核对本层
        <span role="status">{count} / {catalog.layers.length}</span>
      </label>
      {scene.href && <a href={scene.href} target="_blank" rel="noreferrer">打开案例<ArrowUpRight size={15} aria-hidden="true"/></a>}
    </div>
  </div>
}

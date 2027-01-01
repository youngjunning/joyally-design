'use client'

import { useEffect, useState } from 'react'
import { Check, TriangleAlert } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/joyally/ui/button'
import { Input } from '@/components/joyally/ui/input'
import { Toaster } from '@/components/joyally/ui/sonner'

const phrase = '确认变更 routes'

export function Confirmation() {
  const [value, edit] = useState('')
  const [done, finish] = useState(false)
  const matches = value === phrase
  return <div className="layer-confirm">
    <label htmlFor="confirm-change">修改路线表的字段注释，请输入</label>
    <code id="required-change">{phrase}</code>
    <Input id="confirm-change" value={value} autoComplete="off" spellCheck={false}
      readOnly={done} aria-invalid={!done && !!value && !matches}
      aria-describedby="required-change change-result" onChange={event => edit(event.target.value)}/>
    <span id="change-result" role="status">
      {done ? '模拟变更完成' : matches ? '文字一致，可以确认' : value ? '尚未匹配，请核对文字和空格' : '等待输入'}
    </span>
    <div className="layer-actions">
      <Button variant="outline" onClick={() => { edit(''); finish(false) }}>{done ? '重新演示' : '取消'}</Button>
      <Button disabled={!matches || done} onClick={() => finish(true)}>确认变更</Button>
    </div>
  </div>
}

const receiptId = 'layer-sql-result'

export function Feedback() {
  const [failed, fail] = useState(false)
  const [short, rename] = useState(false)
  useEffect(() => () => { toast.dismiss(receiptId) }, [])
  function run(success: boolean) {
    fail(!success)
    if (!success) {
      toast.dismiss(receiptId)
      return
    }
    rename(!short)
    toast.success('模拟执行成功 · 已更新 label 注释', { id: receiptId, toasterId: receiptId })
  }
  return <div className="layer-feedback">
    <strong>路线表 · 字段注释</strong>
    <div className="field-result"><code>label</code><span>{short ? '路线简称' : '路线名称'}</span></div>
    <div role="alert">{failed && <><TriangleAlert size={17} aria-hidden="true"/>写入失败，原注释已保留。请重试。</>}</div>
    <div className="layer-actions">
      <Button variant="outline" onClick={() => run(false)}>模拟失败</Button>
      <Button onClick={() => run(true)}>{failed ? '重试' : '模拟成功'}</Button>
    </div>
    <Toaster id={receiptId} position="bottom-right" duration={3200} toastOptions={{
      style: { background: 'var(--panel)', color: 'var(--type)', borderColor: 'var(--wire)' },
    }}/>
  </div>
}

const platforms = [
  { name: 'Web', placement: '列表行末', note: '用 Tab 定位、空格切换。刷新后核对记录。' },
  { name: '移动端', placement: '底部操作区', note: '拇指点按，避开底部安全区。返回时保留位置。' },
  { name: '桌面端', placement: '右侧检查器', note: '支持键盘和指针。重新打开窗口后找回选择。' },
  { name: '扩展', placement: '站点工具栏', note: '核对站点权限。弹窗关闭后重新打开，恢复已存项。' },
]

export function Platform() {
  const [index, choose] = useState(0)
  const [saved, save] = useState(false)
  const platform = platforms[index]
  return <div className="layer-platform">
    <div role="group" aria-label="切换平台">
      {platforms.map(({ name }, i) => <Button key={name} variant="outline" aria-pressed={index === i}
        onClick={() => choose(i)}>{name}</Button>)}
    </div>
    <div className="platform-surface" data-platform={platform.name}>
      <div><b>湖畔漫步</b><span>{platform.placement}</span></div>
      <Button aria-pressed={saved} onClick={() => save(!saved)}>
        {saved && <Check aria-hidden="true"/>}收藏
      </Button>
    </div>
    <p role="status">{platform.note}</p>
  </div>
}

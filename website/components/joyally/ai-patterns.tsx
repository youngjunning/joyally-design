"use client"

// Copyable AI interface compositions based on shadcn/ui AI Elements (MIT).
// https://ui.shadcn.com/docs/ai-elements
import * as React from "react"
import { ArrowUp, Check, ChevronRight, CircleCheck, CircleHelp, FileCode, FileText, Folder, Plus, X } from "lucide-react"
import { Attachment, AttachmentContent, AttachmentTitle } from "@/components/joyally/ui/attachment"
import { Badge } from "@/components/joyally/ui/badge"
import { Bubble, BubbleContent } from "@/components/joyally/ui/bubble"
import { Button } from "@/components/joyally/ui/button"
import { CodeBlock, CodeBlockContent } from "@/components/joyally/ui/code-block"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/joyally/ui/dropdown-menu"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/joyally/ui/hover-card"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from "@/components/joyally/ui/input-group"
import { Message, MessageContent, MessageHeader } from "@/components/joyally/ui/message"
import { MessageScroller, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from "@/components/joyally/ui/message-scroller"
import { Progress } from "@/components/joyally/ui/progress"
import { Trace, TraceCollapsible, TraceCollapsibleContent, TraceCollapsibleTrigger, TraceIcon, TraceLine, TraceTitle } from "@/components/joyally/ui/trace"
import type { AiPatternSlug } from "@/components/joyally/ai-pattern-catalog"

function Step({ children, status }: { children: React.ReactNode; status?: "running" | "error" | "pending" }) {
  return <TraceLine status={status}><TraceIcon>{status === "running" ? <CircleHelp /> : status === "error" ? <X /> : <CircleCheck />}</TraceIcon><TraceTitle>{children}</TraceTitle></TraceLine>
}

function Expandable({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  return <Trace><TraceCollapsible defaultOpen={defaultOpen}><TraceCollapsibleTrigger><Step>{title}</Step></TraceCollapsibleTrigger><TraceCollapsibleContent>{children}</TraceCollapsibleContent></TraceCollapsible></Trace>
}

function Output({ children }: { children: string }) {
  return <CodeBlock size="sm"><CodeBlockContent wrap>{children}</CodeBlockContent></CodeBlock>
}

function PromptComposer({ onSend }: { onSend?: (value: string) => void }) {
  const [text, setText] = React.useState("")
  const [file, setFile] = React.useState<File | null>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const formRef = React.useRef<HTMLFormElement>(null)
  function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!text.trim() && !file) return
    onSend?.(text.trim() || `已附加 ${file?.name}`)
    setText(""); setFile(null)
    if (inputRef.current) inputRef.current.value = ""
  }
  return <form ref={formRef} onSubmit={submit} className="jyd-ai-composer">
    <input ref={inputRef} type="file" className="sr-only" aria-label="选择附件" onChange={event => setFile(event.target.files?.[0] ?? null)} />
    <InputGroup>
      {file && <InputGroupAddon align="block-start"><Attachment size="xs"><AttachmentContent><AttachmentTitle>{file.name}</AttachmentTitle></AttachmentContent><Button type="button" size="icon-xs" variant="ghost" aria-label="移除附件" onClick={() => { setFile(null); if (inputRef.current) inputRef.current.value = "" }}><X /></Button></Attachment></InputGroupAddon>}
      <InputGroupTextarea value={text} onChange={event => setText(event.target.value)} placeholder="给 Agent 发送消息…" aria-label="消息" rows={2} onKeyDown={event => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); formRef.current?.requestSubmit() } }} />
      <InputGroupAddon align="block-end"><InputGroupButton type="button" size="icon-sm" variant="outline" aria-label="附加文件" onClick={() => inputRef.current?.click()}><Plus /></InputGroupButton><InputGroupButton type="submit" size="icon-sm" variant="default" className="ml-auto" aria-label="发送消息" disabled={!text.trim() && !file}><ArrowUp /></InputGroupButton></InputGroupAddon>
    </InputGroup>
  </form>
}

/** Each branch is a local, copyable composition. The data and outcomes are demo-only. */
export function AIElementPreview({ slug }: { slug: AiPatternSlug }) {
  const [confirmed, setConfirmed] = React.useState<"pending" | "approved" | "denied">("pending")
  const [message, setMessage] = React.useState<string | null>(null)
  const [model, setModel] = React.useState("示例模型 A")
  const [effort, setEffort] = React.useState("中")
  const [checkpoint, setCheckpoint] = React.useState(false)
  const [queueDone, setQueueDone] = React.useState(false)
  const [suggestion, setSuggestion] = React.useState("")
  const [folderOpen, setFolderOpen] = React.useState(true)
  switch (slug) {
    case "chain-of-thought": return <Expandable title="已调研 3 个步骤" defaultOpen><Trace><Step>读取构建日志</Step><Step>检索缓存策略</Step><Step>定位图片缓存键</Step></Trace><Output>install 41s · compile 38s · images 3m 52s</Output></Expandable>
    case "chat": return <div className="jyd-ai-chat"><MessageScrollerProvider autoScroll><MessageScroller className="h-52"><MessageScrollerViewport><MessageScrollerContent className="gap-4"><MessageScrollerItem messageId="question" scrollAnchor><Message align="end"><MessageContent><Bubble align="end" variant="muted"><BubbleContent>为什么部署变慢了？</BubbleContent></Bubble></MessageContent></Message></MessageScrollerItem><MessageScrollerItem messageId="answer"><Message><MessageContent><MessageHeader>Agent</MessageHeader><Bubble variant="ghost"><BubbleContent>图片优化占用了近四分钟；建议复查缓存键。</BubbleContent></Bubble></MessageContent></Message></MessageScrollerItem>{message && <MessageScrollerItem messageId="followup" scrollAnchor><Message align="end"><MessageContent><Bubble align="end" variant="muted"><BubbleContent>{message}</BubbleContent></Bubble></MessageContent></Message></MessageScrollerItem>}</MessageScrollerContent></MessageScrollerViewport></MessageScroller></MessageScrollerProvider><PromptComposer onSend={setMessage} /><small>本地示例会话，不连接模型。</small></div>
    case "checkpoint": return <div className="jyd-ai-stack"><Step>已保存：修改前的状态</Step><Button size="sm" variant="outline" onClick={() => setCheckpoint(true)}>返回这个检查点</Button>{checkpoint && <span role="status" className="jyd-ai-feedback">示例：已选择此检查点；实际恢复需由应用接入。</span>}</div>
    case "confirmation": return <div className="jyd-ai-stack"><Step status={confirmed === "pending" ? "pending" : undefined}>运行发布命令前确认</Step><Output>deploy --env preproduction</Output>{confirmed === "pending" ? <div className="jyd-ai-actions"><Button size="sm" onClick={() => setConfirmed("approved")}>批准</Button><Button size="sm" variant="outline" onClick={() => setConfirmed("denied")}>拒绝</Button></div> : <div role="status" className="jyd-ai-feedback">已{confirmed === "approved" ? "批准" : "拒绝"}示例请求；没有执行命令。 <Button size="sm" variant="ghost" onClick={() => setConfirmed("pending")}>重置</Button></div>}</div>
    case "context": return <div className="jyd-ai-stack"><div className="jyd-ai-split"><span>当前会话上下文</span><strong>48k / 128k tokens</strong></div><Progress value={38} aria-label="上下文已使用 38%" /><small>已使用 38% · 余量 80k</small></div>
    case "file-tree": return <div className="jyd-ai-stack"><Button variant="ghost" size="sm" className="justify-start" aria-expanded={folderOpen} onClick={() => setFolderOpen(!folderOpen)}>{folderOpen ? <ChevronRight className="rotate-90" /> : <ChevronRight />}<Folder />app/</Button>{folderOpen && <div className="jyd-ai-files"><span><FileCode /> page.tsx <Badge variant="secondary">修改</Badge></span><span><FileText /> theme.css <Badge variant="secondary">新增</Badge></span></div>}</div>
    case "inline-citation": return <p className="jyd-ai-prose">图片处理是这次构建的主要耗时项 <HoverCard><HoverCardTrigger asChild><a href="https://ui.shadcn.com/docs/ai-elements/base/inline-citation" target="_blank" rel="noreferrer" className="jyd-ai-citation">[1] 构建日志</a></HoverCardTrigger><HoverCardContent><strong>来源详情</strong><p>示例引用：构建日志中图片处理耗时 3 分 52 秒。</p></HoverCardContent></HoverCard>。悬停或聚焦引用查看详情。</p>
    case "message": return <div className="jyd-ai-stack"><Message align="end"><MessageContent><Bubble align="end" variant="muted"><BubbleContent>检查构建日志</BubbleContent></Bubble></MessageContent></Message><Message><MessageContent><MessageHeader>Agent</MessageHeader><Trace><Step>读取日志并定位慢步骤</Step></Trace><Bubble variant="ghost"><BubbleContent>图片优化耗时最高。</BubbleContent></Bubble></MessageContent></Message></div>
    case "model-selector": return <div className="jyd-ai-actions"><DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline" size="sm">模型：{model}</Button></DropdownMenuTrigger><DropdownMenuContent>{["示例模型 A", "示例模型 B", "自定义模型"].map(value => <DropdownMenuItem key={value} onSelect={() => setModel(value)}>{value}</DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu><DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline" size="sm">思考：{effort}</Button></DropdownMenuTrigger><DropdownMenuContent>{["低", "中", "高"].map(value => <DropdownMenuItem key={value} onSelect={() => setEffort(value)}>{value}</DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu></div>
    case "plan": return <div className="jyd-ai-stack"><div className="jyd-ai-split"><strong>部署排障</strong><Badge variant="secondary">2 / 3</Badge></div><Progress value={67} aria-label="计划完成 2/3" /><Trace><Step>读取构建日志</Step><Step>分析图片优化</Step><Step status="pending">验证缓存修复</Step></Trace></div>
    case "prompt-input": return <div className="jyd-ai-stack"><PromptComposer onSend={setMessage} />{message && <span className="jyd-ai-feedback" role="status">本地已输入：{message}</span>}<small>Enter 发送，Shift+Enter 换行；附件只保留在浏览器内。</small></div>
    case "queue": return <div className="jyd-ai-stack"><div className="jyd-ai-split"><strong>待处理</strong><Badge variant="outline">{queueDone ? 0 : 1}</Badge></div>{!queueDone && <Button size="sm" variant="outline" className="justify-start" onClick={() => setQueueDone(true)}>核对预发部署 <Check /></Button>}<div className="jyd-ai-split"><strong>已完成</strong><Badge variant="secondary">{queueDone ? 2 : 1}</Badge></div><Step>检查源码版本</Step>{queueDone && <Step>核对预发部署</Step>}</div>
    case "reasoning": return <Expandable title="已分析构建耗时" defaultOpen><p>先对比各阶段时间，再检查图片缓存策略。</p><Trace><Step>读取构建数据</Step><Step>识别耗时最长的阶段</Step></Trace></Expandable>
    case "sources": return <Expandable title="查看 2 个参考来源" defaultOpen><div className="jyd-ai-links"><a href="https://ui.shadcn.com/docs/ai-elements" target="_blank" rel="noreferrer">shadcn/ui · AI Elements ↗</a><a href="https://ui.shadcn.com/docs/components/trace" target="_blank" rel="noreferrer">shadcn/ui · Trace ↗</a></div></Expandable>
    case "stack-trace": return <Expandable title="读取配置失败" defaultOpen><Trace><Step status="error">readConfig · config.ts:42</Step><Step>loadProject · project.ts:18</Step></Trace><Output>ConfigError: missing preview environment</Output></Expandable>
    case "subagent": return <Expandable title="子任务：检查页面可访问性" defaultOpen><Trace><Step>扫描交互控件</Step><Step>检查键盘焦点</Step></Trace><Badge variant="secondary">已返回 2 条建议</Badge></Expandable>
    case "suggestion": return <div className="jyd-ai-stack"><div className="jyd-ai-actions"><Button size="sm" variant="outline" onClick={() => setSuggestion("检查图片缓存键")}>检查图片缓存键</Button><Button size="sm" variant="outline" onClick={() => setSuggestion("解释构建耗时")}>解释构建耗时</Button></div>{suggestion && <span className="jyd-ai-feedback" role="status">已选择：{suggestion}。接入会话输入框后即可发送。</span>}</div>
    case "task": return <Trace><Step>查找构建日志</Step><Step status="running">分析耗时阶段…</Step><Step status="pending">整理修复建议</Step></Trace>
    case "terminal": return <div className="jyd-ai-stack"><Step>运行本地检查</Step><Output>$ npm run typecheck
✓ 类型检查通过</Output></div>
    case "test-results": return <Expandable title="测试通过 · 12 / 12" defaultOpen><Trace><Step>组件状态 · 7 项通过</Step><Step>键盘交互 · 5 项通过</Step></Trace><Output>Test Suites: 2 passed
Tests: 12 passed</Output></Expandable>
    case "tool": return <Expandable title="调用工具：readFile" defaultOpen><p>输入</p><Output>{'{"path":"app/page.tsx"}'}</Output><p>输出</p><Output>读取 124 行，未发现错误。</Output></Expandable>
  }
  const missingPattern: never = slug
  return missingPattern
}

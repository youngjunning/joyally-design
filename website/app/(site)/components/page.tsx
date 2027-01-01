import ComponentGallery from './gallery';
import Link from 'next/link';
import CopyBlock from '../examples/copy-block';
import './components.css';
import './component-adaptation.css';
import './token-system.css';
import './typeset.css';
import '../examples/examples.css';

export default function ComponentsPage() {
  return <main id="main" className="jyd-doc-page jyd-components-page"><div className="jyd-wrap">
    <div className="jyd-page-head"><h1>组件</h1><p>按用途查找并操作预览，查看源码。已覆盖 <a href="https://ui.shadcn.com/docs/components" target="_blank" rel="noreferrer">shadcn/ui 官方目录 ↗</a> 的 66 个条目，Toast 采用 Base UI 实现，另保留 Form 和 Sonner；可切换各套主题。手绘主题直接映射 Looseleaf 的纸笔 token 与组件语法，其他主题不受影响。<Link href="/ai-elements">查看 21 个 AI Elements 组合模式 →</Link>　<Link href="/ui-layers">UI 技术与设计分层</Link></p></div>
    <ComponentGallery />
    <section className="jyd-component-policy" aria-labelledby="jyd-component-policy-title"><div><span className="jyd-overline">IMPLEMENTATION RULE</span><h2 id="jyd-component-policy-title">交互必须使用 Joyally Design 组件</h2><p>产品界面不得直接拼装原生 HTML 控件，如 <code>{'<button>'}</code>、<code>{'<input>'}</code>、<code>{'<select>'}</code>、<code>{'<textarea>'}</code> 与原生弹层。应优先使用本目录中对应的 Button、Input、Select、Textarea、Dialog、Menu 等组件，统一键盘操作、焦点、状态、主题和无障碍行为。</p></div><p>语义结构、内容排版和没有现成组件的极小范围实现仍可使用 HTML；新增控件前先补齐或复用 Joyally Design 组件。</p></section>
    <section className="jyd-agent-start" aria-labelledby="jyd-agent-start-title"><div><span className="jyd-overline">FOR CODING AGENTS</span><h2 id="jyd-agent-start-title">让 Agent 从组件走到可运行页面</h2><p>先检查目标项目，再按任务选用基础控件或组合，映射语义 tokens，验证操作与状态。上方目录提供逐项预览和源码入口。</p><a href="https://github.com/youngjunning/joyally-design" target="_blank" rel="noreferrer">查看 Joyally Design Skill ↗</a></div><div className="jyd-agent-start-commands"><CopyBlock label="安装 Skill" text="npx skills add youngjunning/joyally-design -g" /><CopyBlock label="交给编码 Agent" text="$joyally-design 在现有 React 工作台实现任务列表。先检查组件来源，使用 Joyally Design 的 Button、Input、Select、Table 与反馈组件；不要直接使用原生 HTML 控件。保留数据层，验证搜索、筛选、空状态、窄屏和键盘操作。" /></div></section>
  </div></main>;
}

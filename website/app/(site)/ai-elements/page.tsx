import type { Metadata } from "next"
import Link from "next/link"
import AIElementsGallery from "./gallery"
import "../components/components.css"
import "../components/component-adaptation.css"
import "../components/token-system.css"
import "./styles.css"

export const metadata: Metadata = {
  title: "AI Elements · Joyally Design",
  description: "基于 shadcn/ui 组件的 21 个 Agent 界面组合模式、依赖与交互预览。",
}

export default function AIElementsPage() {
  return <main id="main" className="jyd-doc-page jyd-ai-page"><div className="jyd-wrap">
    <div className="jyd-page-head"><span className="jyd-overline">AI ELEMENTS / AGENT 界面</span><h1>把 Agent 的过程，<br /><em>变成可理解的界面。</em></h1><p>收录 shadcn/ui 官方 AI Elements 目录的 21 个模式。它们是基于基础组件的可复制组合，并非另一个安装包。这里展示本地示例、依赖和源码；示例操作不连接真实模型、工具或发布服务。</p><div className="jyd-ai-intro-links"><Link href="/components">查看基础组件 →</Link><a href="https://ui.shadcn.com/docs/ai-elements" target="_blank" rel="noreferrer">查看官方说明 ↗</a></div></div>
    <section className="jyd-ai-intro-links" aria-label="主题应用示例">
      <Link href="/ai-elements/qingshan/">体验青山湖案例与任务 →</Link>
    </section>
    <AIElementsGallery />
  </div></main>
}

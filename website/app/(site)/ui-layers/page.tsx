import Link from 'next/link'
import { ArrowDown, ArrowRight } from 'lucide-react'
import tokens from '../../../../assets/joyally-design.tokens.json'
import LayerStudio from './studio'
import LayerExamples from './examples'
import './layers.css'
import './studio.css'

export const metadata = {
  title: 'UI 设计六层 · Joyally Design',
  description: '在徒步路线里逐层操作基础组件、AI 组件、交互动效、设计来源、设计规范和页面布局，再对照订单、问答与产品首页。',
}

export default function LayersPage() {
  const { color } = tokens
  return <main id="main" className="studio-page ui-layers">
    <div className="studio-wrap">
      <header className="studio-title">
        <div>
          <h1>UI 设计六层</h1>
          <p>用模拟的徒步路线逐层体验交互，查看设计依据、产出与验收方法。</p>
        </div>
        <a href="#framework">每次都要写 Next.js 吗？<ArrowDown size={16} aria-hidden="true"/></a>
      </header>
      <LayerStudio palette={{
        light: { canvas: color.canvas, fill: color.stoneAction, label: color.stoneLabel },
        dark: { canvas: color.darkCanvas, fill: color.darkStoneAction, label: color.darkStoneLabel },
      }}/>
      <header className="studio-section"><h2>六层怎样配合</h2><Link href="/method">完整设计流程 <ArrowRight size={16} aria-hidden="true"/></Link></header>
      <LayerExamples/>
      <section className="manual" id="framework">
        <h2>每次都要写 Next.js 吗？</h2>
        <div>
          <p>不用。新建 Joyally 自有 Web 中后台及其交互 Demo 时，默认使用 Next.js App Router。建项时确认一次，后续页面直接沿用。已有项目保留原框架和路由。只有想指定或更改技术栈时，才需要在需求中说明。</p>
          <p>在 Skill 目录运行 <code>node scripts/design-engine.mjs layers order --layer motion</code> 查看订单发货的交互与动效。去掉 <code>--layer motion</code> 可查看全部六层。</p>
          <Link href="/guide">安装与使用 <ArrowRight size={16} aria-hidden="true"/></Link>
        </div>
      </section>
    </div>
  </main>
}

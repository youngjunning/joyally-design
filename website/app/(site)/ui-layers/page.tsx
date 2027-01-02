import Link from 'next/link'
import { ArrowDown, ArrowRight } from 'lucide-react'
import tokens from '../../../../assets/joyally-design.tokens.json'
import LayerStudio from './studio'
import LayerExamples from './examples'
import './layers.css'
import './studio.css'
import './workflows.css'

export const metadata = {
  title: 'UI 设计十一层 · Joyally Design',
  description: '逐层体验组件、交互、反馈与视觉设计。对照业务模式和平台差异，按应用逐项核对设计选择。',
}

export default function LayersPage() {
  const { color } = tokens
  return <main id="main" className="studio-page ui-layers">
    <div className="studio-wrap">
      <header className="studio-title">
        <div>
          <h1>UI 设计十一层</h1>
          <p>从收藏一条路线到确认一次变更。逐层体验模拟操作，按场景核对设计。</p>
        </div>
        <a href="#framework">每次都要写 Next.js 吗？<ArrowDown size={16} aria-hidden="true"/></a>
      </header>
      <section className="web-foundation" aria-labelledby="foundation-title">
        <h2 id="foundation-title">Web 技术基座</h2>
        <dl>
          <div><dt>Next.js</dt><dd>App Router 组织路由和页面渲染</dd></div>
          <div><dt>React</dt><dd>组合组件，管理交互状态</dd></div>
          <div><dt>TypeScript</dt><dd>检查组件属性和数据类型</dd></div>
          <div><dt>Tailwind CSS</dt><dd>用工具类控制布局和样式</dd></div>
          <div><dt>Base UI</dt><dd>本页用它管理键盘操作和焦点</dd></div>
        </dl>
      </section>
      <LayerStudio palette={{
        light: { canvas: color.canvas, fill: color.stoneAction, label: color.stoneLabel },
        dark: { canvas: color.darkCanvas, fill: color.darkStoneAction, label: color.darkStoneLabel },
      }}/>
      <header className="studio-section"><h2>同一任务，十一层怎样配合</h2><Link href="/method">完整设计流程 <ArrowRight size={16} aria-hidden="true"/></Link></header>
      <LayerExamples/>
      <section className="manual" id="framework">
        <h2>每次都要写 Next.js 吗？</h2>
        <div>
          <p>不用。新建 Joyally 自有 Web 中后台及其交互 Demo 时，默认使用 Next.js App Router。建项时确认一次，后续页面直接沿用。已有项目保留原框架和路由。只有想指定或更改技术栈时，才需要在需求中说明。</p>
          <p>在 Skill 目录运行 <code>node scripts/design-engine.mjs layers dispatch --layer feedback</code> 查看批量发货的反馈。去掉 <code>--layer feedback</code> 查看全部十一层。用 <code>layers --check</code> 排查遗漏的场景选择。</p>
          <Link href="/guide">安装与使用 <ArrowRight size={16} aria-hidden="true"/></Link>
        </div>
      </section>
    </div>
  </main>
}

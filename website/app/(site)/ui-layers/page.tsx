import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import catalog from '../../../../assets/ui-layers.json'
import LayerExamples from './examples'
import './layers.css'

export const metadata = {
  title: 'UI 技术与设计分层 · Joyally Design',
  description: '从订单发货、AI 问答和产品首页，了解组件基础、交互实现、设计参考和原创布局如何配合。',
}

export default function LayersPage() {
  return <main id="main" className="studio-page ui-layers">
    <div className="studio-wrap">
      <header className="studio-title">
        <h1>UI 技术与设计分层</h1>
        <p>哪些控件可以复用？哪些交互值得借鉴？切换任务，看看页面为什么这样设计。</p>
      </header>
      <LayerExamples />
      <header className="studio-section"><h2>六项设计判断</h2><Link href="/method">完整设计流程 <ArrowRight size={16} aria-hidden="true"/></Link></header>
      <div className="studio-index-grid">
        {catalog.layers.map(layer => <Link href={layer.href} key={layer.id}>
          <b>{layer.label}</b><p>{layer.rule}</p><ArrowUpRight aria-hidden="true"/>
        </Link>)}
      </div>
      <section className="manual">
        <h2>在自己的项目里使用</h2>
        <div><p>先核对已有组件、品牌与交互规则。把参考中有用的部分写成操作要求，交给模型设计页面。真正引入外部代码时，再核对依赖、许可和可访问性。</p>
          <p>在 Skill 目录运行 <code>node scripts/design-engine.mjs layers answer</code> 查看 AI 问答示例。也可以换成 <code>order</code> 或 <code>landing</code>。</p>
          <Link href="/guide">安装与使用 <ArrowRight size={16} aria-hidden="true"/></Link>
        </div>
      </section>
    </div>
  </main>
}

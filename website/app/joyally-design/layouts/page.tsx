import type { Metadata } from 'next';
import Link from 'next/link';
import './layouts.css';

export const metadata: Metadata = {
  title: '布局 · Joyally Design',
  description: 'Joyally Design 布局目录，平铺展示后台工作台的布局方案。',
};

const layouts = [
  { id: 'A', title: '薄壳工作台', description: '导航收成窄码头，需要时展开完整目录。', href: '/samples/thinShell.html', kind: '原型' },
  { id: 'B', title: '分场景工作区', description: '执行、资产、治理各有自己的局部工作空间。', href: '/samples/workspace.html', kind: '原型' },
  { id: 'C', title: '对象桌面', description: '围绕当前对象展开资料、操作和关联记录。', href: '/samples/objectDesktop.html', kind: '原型' },
  { id: 'D', title: '任务收件箱', description: '按待处理、运行中和已完成组织跨模块工作。', href: '/samples/taskInbox.html', kind: '原型' },
  { id: 'E', title: '任务关系地图', description: '沿任务、技能、运行和结论查看依赖关系。', href: '/samples/flowMap.html', kind: '原型' },
  { id: '01', title: '顶栏 + 图标码头', description: '顶部导航、窄图标栏与不等宽指标网格。', href: '/joyally-design/workbench-layouts/overview', kind: '主题适配' },
  { id: '02', title: '双侧栏 + 每日回顾', description: '空间切换、项目导航、负载与个人日程四列并置。', href: '/joyally-design/workbench-layouts/team', kind: '主题适配' },
  { id: '03', title: '经营图表 + 对象表', description: '完整目录、并排分析与横贯主区的明细表。', href: '/joyally-design/workbench-layouts/commerce', kind: '主题适配' },
  { id: '04', title: '运行面板 + 动态队列', description: '业务导航、任务主区与持续可见的右侧队列。', href: '/joyally-design/workbench-layouts/operations', kind: '主题适配' },
  { id: '05', title: '宽画布 + 筛选栏', description: '轻量顶栏、宽分析画布与并置的条件面板。', href: '/joyally-design/workbench-layouts/analysis', kind: '主题适配' },
] as const;

export default function LayoutsPage() {
  return <main id="main" className="jyd-doc-page jyd-workshop-page"><div className="jyd-wrap">
    <header className="jyd-page-head"><span className="jyd-overline">LAYOUT LIBRARY / 布局</span><h1>布局，<em>按工作方式展开。</em></h1><p>这里平铺展示不同的空间组织方式。选择一张卡片查看对应原型或主题适配示例；内容与数值为演示。</p><div className="jyd-workshop-scope"><span>全局</span><span>后台工作台</span><small>共 {layouts.length} 种布局</small></div></header>
    <div className="jyd-workshop-grid">{layouts.map(item => <a key={item.id} href={item.href} target={item.kind === '原型' ? '_blank' : undefined} rel={item.kind === '原型' ? 'noreferrer' : undefined} className={`jyd-workshop-card${item.kind === '主题适配' ? ' jyd-workshop-card-reference' : ''}`} aria-label={`查看 ${item.title}布局`}>
      <span className="jyd-workshop-card-top"><small>{item.kind}</small><span aria-hidden="true">↗</span></span>
      <span className="jyd-workshop-shot"><img src={`/previews/${item.href.split('/').pop()?.replace('.html', '')}.jpg`} width={640} height={400} alt={`${item.title}的演示界面`} loading="lazy" /></span>
      <strong>{item.title}</strong><span className="jyd-workshop-description">{item.description}</span><span className="jyd-workshop-action">查看布局 <span aria-hidden="true">→</span></span>
    </a>)}</div>
    <div className="jyd-workshop-end"><span>想看实际应用？</span><Link href="/joyally-design/apps">前往应用广场 <span aria-hidden="true">→</span></Link></div>
  </div></main>;
}

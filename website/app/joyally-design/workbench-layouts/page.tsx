import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { studies } from './demos';
import { breakdowns } from './breakdown';
import './layouts.css';

export const metadata: Metadata = {
  title: '工作台布局 · Joyally Design',
  description: '五种独立的工作台布局详情，逐页展示工作台样例、原图配色、材质层次和关键组件映射。',
};

export default function WorkbenchLayoutsPage() {
  return <main id="main" className="jyd-doc-page jwl-page"><div className="jyd-wrap">
    <header className="jyd-page-head"><span className="jyd-overline">WORKBENCH LAYOUTS / 工作台布局</span><h1>五种结构，<em>逐一展开。</em></h1><p>从公众号案例中提取五种工作台结构。每页分别展示小可工作台样例、原图配色、三种材质层次与关键组件的映射。</p></header>
    <div className="jwl-gallery">{studies.map(study => <Link className="jwl-gallery-card" href={`/joyally-design/workbench-layouts/${study.id}`} key={study.id}><div className="jwl-gallery-shot"><img src={`/previews/${study.id}.jpg`} alt={`${study.title}样例`} width={640} height={400} loading="lazy" /></div><div className="jwl-gallery-copy"><small>{study.number} / 布局详情</small><h2>{study.title}</h2><p>{study.point}</p><div className="jwl-gallery-palette" aria-label={`${study.title}参考配色`}>{breakdowns[study.id].palette.map(color => <i key={color.name} style={{ backgroundColor: color.hex }} title={`${color.name} ${color.hex}`} />)}</div><small className="jwl-gallery-materials">材质：{breakdowns[study.id].materials.map(item => item.name).join(' · ')}</small><span>查看样例与拆解 <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" /></span></div></Link>)}</div>
    <div className="jwl-back"><Link href="/joyally-design/layouts">返回布局目录 <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" /></Link></div>
  </div></main>;
}

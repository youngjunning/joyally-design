import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ThemeTokens from './theme-tokens';
import '../components/component-adaptation.css';
import '../components/token-system.css';

const principles = [
  { number: '01', title: '留白与远近', text: '主要内容和动作在前景；导航与工具在中景；背景承接氛围。对齐、字号与间距先于图像和特效。' },
  { number: '02', title: '框景与路径', text: '边界帮助聚焦，动线组织阅读。主题可以借鉴疏林、长桥或游廊，但主要任务的入口始终清楚。' },
  { number: '03', title: '语义与材质', text: '主操作、成功、警告和错误保持各自职责；状态同时有文字或形状。表单、数据和长文使用清晰的不透明表面。' },
  { number: '04', title: '动效解释变化', text: '动效服务反馈与空间连续性。氛围运动停在阅读区外；系统要求减少动态效果时，内容和操作仍完整。' },
];

export default function FoundationsPage() {
  return <main id="main" className="jyd-doc-page"><div className="jyd-wrap">
    <div className="jyd-page-head"><span className="jyd-overline">FOUNDATIONS / 视觉语言</span><h1>从主题实践，<br /><em>沉淀共同语言。</em></h1><p>从画面、组件来源或明确的设计原则出发，每套主题都能找到自己的构图、色彩和材质。将它们并置，才能反复检验空间层级、阅读路径与操作语义；新的主题也会继续修订这些共性。本页展示共同的空间规则和当前主题的页面色值。<Link href="/themes/">查看视觉主题<ArrowRight size={15} aria-hidden="true" /></Link></p></div>
    <section className="jyd-doc-section"><div className="jyd-section-head"><div><span className="jyd-overline">SPATIAL RULES</span><h2>四条可检查的规则</h2></div></div><div className="jyd-principle-grid">{principles.map(item => <article key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
    <ThemeTokens />
    <div className="jyd-doc-end"><span>下一步</span><h2>把规则放进真实组件。</h2><Link className="jyd-button jyd-button-primary" href="/components">浏览组件 <ArrowRight size={15} aria-hidden="true" /></Link></div>
  </div></main>;
}

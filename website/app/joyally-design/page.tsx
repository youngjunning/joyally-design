import Link from 'next/link';
import Image from 'next/image';
import HeroScene from './hero-scene';
import HeroThemeIntro from './hero-theme-intro';
import SceneShowcase from './scene-showcase';
import { landingPages } from './landing-pages/cases';
import landingStyles from './landing-pages/home-shelf.module.css';
import './apps/apps.css';

const sections = [
  { number: '01', title: '视觉语言', en: 'FOUNDATIONS', text: '从持续增加的主题实践中提炼留白、远近、路径与语义。', href: '/joyally-design/foundations', mark: '景' },
  { number: '02', title: '材质图鉴', en: 'MATERIALS', text: '把所有材质放在一起，查看它们与不同主题的关系。', href: '/joyally-design/materials', mark: '质' },
  { number: '03', title: '组件与状态', en: 'COMPONENTS', text: '查看已接入的 shadcn/ui 基础控件与 Joyally 自有组合，操作状态可直接预览。', href: '/joyally-design/components', mark: '水' },
  { number: '04', title: '设计方法', en: 'METHOD', text: '从目标、信息结构、代表性页面到截图与验收，让设计判断进入交付过程。', href: '/joyally-design/method', mark: '序' },
];

export default function JoyallyDesignHome() {
  return <main id="main">
    <section className="jyd-hero">
      <HeroScene />
      <div className="jyd-fashion-editorial" aria-hidden="true"><span className="jyd-fashion-editorial-label">NO. 06 <i /> VISUAL EDITION</span><span className="jyd-fashion-editorial-mark">J / D</span></div>
      <div className="jyd-xiaoke-editorial" aria-hidden="true"><span className="jyd-xiaoke-editorial-label">NO. 10 <i /> XIAOKE EDITION</span></div>
      <div className="jyd-hero-content"><span className="jyd-kicker">JOYALLY DESIGN / 设计体系</span><h1>让界面有远近，<br /><em>让操作在眼前。</em></h1><p>每套主题从可追溯的参考或明确的设计原则提炼构图、色彩与质感。我们再从不断增加的主题中寻找共性：以留白承载内容，以远近建立层级，以路径组织阅读，让操作和状态始终清楚。</p><div className="jyd-actions"><Link className="jyd-button jyd-button-primary" href="#scenes">探索主题 <span aria-hidden="true">↗</span></Link><a className="jyd-button jyd-button-quiet" href="/guide.html">安装与首次使用 <span aria-hidden="true">→</span></a></div></div>
      <HeroThemeIntro />
    </section>

    <section className="jyd-intro jyd-wrap"><div><span className="jyd-overline">DESIGN PRINCIPLE</span><h2>从主题实践，<br />提炼设计语言。</h2></div><p>主题改变画面的气质与节奏，共同的设计语言守住内容层级、操作语义和可读性。新的主题加入时，我们也会用它检验并更新这些规则，让体系持续生长。</p></section>

    <SceneShowcase />

    <section className="jyd-wrap jyd-section" aria-labelledby="home-landing-pages">
      <div className="jyd-section-head">
        <h2 id="home-landing-pages">落地页案例</h2>
        <Link href="/joyally-design/landing-pages">浏览全部落地页案例 →</Link>
      </div>
      <div className={landingStyles.shelf}>{landingPages.map(item => (
        <a href={item.href} key={item.href}>
          <img src={item.preview} width="1120" height="548" loading="lazy" alt="" />
          <span>{item.title}</span>
        </a>
      ))}</div>
    </section>

    <section className="jyd-wrap jyd-section jyd-home-apps"><div className="jyd-section-head"><div><span className="jyd-overline">APPLICATIONS / 应用广场</span><h2>从设计语言，走进真实应用。</h2></div><p>打开可操作的作品，看看视觉、内容与交互如何在同一个任务里落地。</p></div><Link className="jyd-home-apps-card" href="/joyally-design/apps"><span className="jyd-home-apps-copy"><small>01 / H5 · 个人记账</small><strong>日日有数</strong><span>记下收支，回看月度统计和预算。</span><b>进入应用广场 ↗</b></span><span className="jyd-home-apps-image"><Image src="/joyally-design/apps/ledger-h5/cover-mobile.png" width={390} height={844} alt="日日有数记账应用手机界面" unoptimized /></span></Link></section>

    <section className="jyd-wrap jyd-section"><div className="jyd-section-head"><div><span className="jyd-overline">EXPLORE THE SYSTEM</span><h2>一套语言，四个入口</h2></div><span>从视觉到可验证的交付</span></div><div className="jyd-path-grid">{sections.map(section => <Link href={section.href} className="jyd-path-card" key={section.number}><span className="jyd-path-top"><small>{section.number} / {section.en}</small><b aria-hidden="true">↗</b></span><span className="jyd-path-mark" aria-hidden="true">{section.mark}</span><h3>{section.title}</h3><p>{section.text}</p></Link>)}</div></section>

    <section className="jyd-system-band"><div className="jyd-wrap jyd-band-content"><div><span className="jyd-overline">A LIVING SYSTEM</span><h2>同一语义，适应不同场景。</h2><p>网页、工作台、移动端与报告可以有不同密度和形态；操作、状态和可读性的意义保持一致。</p></div><div className="jyd-band-stack" aria-label="设计系统层级"><span>Seed <i>色彩与尺度</i></span><span>Map <i>主题与明暗</i></span><span>Alias <i>语义角色</i></span><span>Component <i>真实状态</i></span></div></div></section>

    <section className="jyd-wrap jyd-next"><span className="jyd-overline">QUICK START</span><h2>从一个真实任务开始。</h2><Link className="jyd-button jyd-button-primary" href="/joyally-design/examples">查看使用示例 <span aria-hidden="true">→</span></Link></section>
  </main>;
}

import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from './navigation';
import styles from './navigation.module.css';
import AppearanceToggle from './appearance-toggle';
import SceneThemeSwitcher from './scene-theme-switcher';
import './site.css';
import './dark.css';
import './design-refresh.css';
import './scene-themes.css';
import './alpine-snow.css';
import './space.css';
import './hand-drawn.css';
import './scene-layouts.css';
import './quiet-plain.css';
import './xiaoke-style.css';
import './fashion-tweed.css';
import './british-heritage.css';
import './editorial-themes.css';
import './appearance-transition.css';
import './foundations/foundations.css';
import './materials/materials.css';

export const metadata: Metadata = {
  title: 'Joyally Design · 设计语言与组件',
  description: 'Joyally Design 的视觉语言、组件状态、设计方法、应用广场与使用示例。',
};

export default function JoyallyDesignLayout({ children }: { children: React.ReactNode }) {
  return <div className="jyd-site" data-mode="light" data-scene="sparse-grove">
    <a className="jyd-skip" href="#main">跳到正文</a>
    <header className={`jyd-header ${styles.header}`}>
      <Link href="/joyally-design" className="jyd-brand" aria-label="Joyally Design 首页"><span className="jyd-mark" aria-hidden="true"><i /><i /><i /></span><span><strong>Joyally</strong><small>DESIGN</small></span></Link>
      <Navigation />
      <div className="jyd-header-actions"><SceneThemeSwitcher /><AppearanceToggle /></div>
    </header>
    {children}
    <footer className="jyd-footer"><div><span className="jyd-footer-brand">Joyally <i>Design</i></span><p>让操作清楚，让不同的视觉表达各有位置。</p></div><div><Link href="/joyally-design/examples">怎么用</Link><Link href="/joyally-design/apps">应用广场</Link><Link href="/joyally-design/landing-pages">落地页案例</Link><Link href="/joyally-design/layouts">布局</Link><Link href="/joyally-design/foundations">视觉语言</Link><Link href="/joyally-design/materials">材质</Link><Link href="/joyally-design/components">组件</Link><Link href="/joyally-design/ai-elements">AI Elements</Link><Link href="/joyally-design/motion">Motion</Link><Link href="/joyally-design/resources">UI 资源</Link><Link href="/joyally-design/method">设计方法</Link><Link href="/joyally-design/anti-ai">去 AI 味</Link><a href="https://github.com/youngjunning/joyally-design" target="_blank" rel="noreferrer">Skill 源码 ↗</a><a href="https://youngjunning.com/">俊宁的主页 ↗</a></div></footer>
  </div>;
}

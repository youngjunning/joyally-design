import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { appCategories } from './catalog';
import './apps.css';

export const metadata: Metadata = {
  title: '应用广场 · Joyally Design',
  description: '按 App、落地页、桌面应用、Chrome 扩展和企业中后台浏览 Joyally Design 的作品与交互原型。',
};

export default function AppsPage() {
  return <main id="main" className="jyd-doc-page">
    <div className="jyd-wrap">
      <header className="jyd-page-head">
        <h1>应用广场</h1>
        <nav className="jyd-plaza-jumps" aria-label="按应用类型浏览">
          {appCategories.map(group => <a key={group.id} href={'#' + group.id}>{group.label}</a>)}
        </nav>
      </header>
      {appCategories.map(group => <section key={group.id} id={group.id} className="jyd-plaza-section" aria-labelledby={'title-' + group.id}>
        <div className="jyd-plaza-heading">
          <h2 id={'title-' + group.id}>{group.label}</h2>
          {group.more && <Link href={group.more.href}>{group.more.label} <ArrowRight size={16} aria-hidden="true" /></Link>}
        </div>
        <div className="jyd-plaza-works">
          {group.works.map(work => <a className="jyd-plaza-work" href={work.href} key={work.href}>
            <div className={'jyd-plaza-preview jyd-plaza-preview-' + group.id}>
              <img src={work.preview} alt="" loading="lazy" />
            </div>
            <div className="jyd-plaza-caption">
              <small>{work.category}</small>
              <h3>{work.title} <ArrowRight size={18} aria-hidden="true" /></h3>
              <p>{work.description}</p>
            </div>
          </a>)}
        </div>
      </section>)}
    </div>
  </main>;
}

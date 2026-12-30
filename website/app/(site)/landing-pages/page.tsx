import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { landingPages } from './cases';
import { landingTemplates } from './templates';
import styles from './showcase.module.css';

export const metadata: Metadata = {
  title: '落地页案例 · Joyally Design',
  description: '预览和下载活动、定价、新书与实物产品落地页模板，浏览 Joyally Design 的完整案例。',
};

export default function LandingPages() {
  return (
    <main id="main" className={`jyd-wrap ${styles.page}`}>
      <header className={styles.intro}>
        <h1>落地页案例</h1>
        <p>按场景挑一个模板，下载后换成自己的内容。也可以打开完整案例，看看其他页面怎样介绍产品。</p>
        <nav className={styles.jump} aria-label="本页目录"><a href="#templates">可下载模板 ↓</a><a href="#works">完整案例 ↓</a></nav>
      </header>
      <section id="templates" className={styles.collection} aria-labelledby="template-heading">
        <h2 id="template-heading">可下载模板</h2>
        <p className={styles.note}>每份都是独立 HTML 文件，内含样式与交互，可离线打开。<a href="https://polyformproject.org/licenses/noncommercial/1.0.0">非商业使用许可</a></p>
        <div className={styles.templateGrid}>
          {landingTemplates.map(item => {
            const file = `/samples/templates/${item.slug}.html`;
            return <article key={item.slug}>
              <a className={styles.work} href={file} aria-label={`预览${item.title}`}>
                <img className={styles.preview} src={`/previews/${item.slug}.webp`} width="1120" height="548" alt="" />
                <div className={styles.caption}><p className={styles.category}>{item.type}</p>
                  <h3>{item.title}</h3><p>{item.description}</p>
                  <span className={styles.action}>打开预览<ArrowRight size={16} aria-hidden="true" /></span>
                </div>
              </a>
              <a className={styles.download} href={`${file}?download=1`} download={`${item.slug}.html`} aria-label={`下载${item.title}的 HTML 模板`}>下载 HTML</a>
            </article>;
          })}
        </div>
      </section>
      <section id="works" className={styles.collection} aria-labelledby="works-heading">
        <h2 id="works-heading">完整案例</h2>
        <p className={styles.note}><a href="/ai-elements/qingshan/">青山湖主题落地页示例</a></p>
        <div className={styles.gallery}>
          {landingPages.map((item, index) => (
            <article key={item.href}>
              <a className={styles.work} href={item.href} aria-labelledby={`work-title-${index}`}>
                <img className={styles.preview} src={item.preview} width="1120" height="548"
                  loading={index === 0 ? 'eager' : 'lazy'} alt="" />
                <div className={styles.caption}>
                  <p className={styles.category}>{item.category}</p>
                  <h3 id={`work-title-${index}`}>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className={styles.action}>{item.action}<ArrowRight size={16} aria-hidden="true" /></span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

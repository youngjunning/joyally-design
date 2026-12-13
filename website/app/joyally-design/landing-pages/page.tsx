import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { landingPages } from './cases';
import styles from './showcase.module.css';

export const metadata: Metadata = {
  title: '落地页案例 · Joyally Design',
  description: '浏览用 Joyally Design 制作的产品演示、品牌介绍和设计系统落地页，打开原作体验。',
};

export default function LandingPages() {
  return (
    <main id="main" className={`jyd-wrap ${styles.page}`}>
      <header className={styles.intro}>
        <h1>落地页案例</h1>
        <p>用 Joyally Design 做的落地页。打开原作，看看产品怎样演示，品牌怎样介绍自己。</p>
      </header>
      <div className={styles.gallery}>
        {landingPages.map((item, index) => (
          <article key={item.href}>
            <a className={styles.work} href={item.href} aria-labelledby={`work-title-${index}`}>
              <img className={styles.preview} src={item.preview} width="1120" height="548"
                loading={index === 0 ? 'eager' : 'lazy'} alt="" />
              <div className={styles.caption}>
                <p className={styles.category}>{item.category}</p>
                <h2 id={`work-title-${index}`}>{item.title}</h2>
                <p>{item.description}</p>
                <span className={styles.action}>{item.action}<ArrowRight size={16} aria-hidden="true" /></span>
              </div>
            </a>
          </article>
        ))}
      </div>
    </main>
  );
}

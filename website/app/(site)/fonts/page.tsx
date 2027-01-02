import Image from 'next/image';
import Link from 'next/link';
import fonts from '@/content/joyally-design/fonts.json';
import './fonts.css';

export const metadata = {
  title: '字体 · Joyally Design',
  description: '用真实字形样张对比中文字体在字标、页面标题和界面文字中的表现。',
};

const specimenAlt = '字标「山川有序」、标题「把复杂说明白」和界面文字「查看工作台 · 12 项」的样张';

export default function FontsPage() {
  return (
    <main id="main" className="jyd-doc-page jyd-fonts-page">
      <div className="jyd-wrap">
        <header className="jyd-page-head">
          <h1>字体</h1>
          <p>用真实字形样张比较中文字体和代码字体。先看字标与标题的轮廓，再看小字号和代码连字的清晰度。</p>
        </header>
        <nav className="jyd-font-jumps" aria-label="字体目录">
          {fonts.map(font => <a key={font.id} href={`#${font.id}`}>{font.title}</a>)}
        </nav>
        <div className="jyd-font-list">
          {fonts.map((font, index) => (
            <article className="jyd-font-entry" id={font.id} key={font.id} aria-labelledby={`font-${font.id}`}>
              <div className="jyd-font-info">
                <h2 id={`font-${font.id}`}>{font.title}</h2>
                <p>{font.summary}</p>
                <div className="jyd-font-links">
                  <a href={font.url} target="_blank" rel="noopener noreferrer">
                    {font.licenseUrl ? '原厂来源 ↗' : '原厂来源与授权 ↗'}
                  </a>
                  {font.licenseUrl && <a href={font.licenseUrl} target="_blank" rel="noopener noreferrer">字体授权 ↗</a>}
                </div>
              </div>
              <figure className="jyd-font-specimen">
                <Image
                  src={`/previews/fonts/${font.specimen}.png`}
                  width={720}
                  height={456}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  alt={`${font.title}的${specimenAlt}`}
                />
                <figcaption>{font.setting}</figcaption>
              </figure>
            </article>
          ))}
        </div>
        <Link className="jyd-font-resource-link" href="/resources/">返回 UI 资源</Link>
      </div>
    </main>
  );
}

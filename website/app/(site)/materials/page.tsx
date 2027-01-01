import type { Metadata } from 'next';
import Link from 'next/link';
import { sceneThemes } from '../scene-theme';
import { materials } from './catalog';

export const metadata: Metadata = {
  title: '材质图鉴 · Joyally Design',
  description: '集中浏览 Joyally Design 的主题材质与独立样本，以及材质和主题的多对多关系。',
};

export default function MaterialsPage() {
  return <main id="main" className="jyd-material-page">
    <div className="jyd-wrap">
      <header className="jyd-material-hero">
        <div><span className="jyd-overline">MATERIAL ATLAS / 材质图鉴</span><h1>材质有归处，<br /><em>也有更多可能。</em></h1><p>每套主题都有最能代表自己的材质，也可以采用其他材质；同一种材质还可以服务多个主题。这里先把现有选择和独立样本放在一起展示。</p></div>
        <div className="jyd-material-hero-count" aria-label={`${materials.length} 种材质、${sceneThemes.length} 套主题`}><strong>{String(materials.length).padStart(2, '0')}</strong><span>种材质<br />跨 {sceneThemes.length} 套主题</span></div>
      </header>
      <section className="jyd-material-intro" aria-label="材质关系说明"><span>主题首选</span><p>每个主题至少有一种代表性材质；“也适配”表示同一材质可以进入其他主题。</p><Link href="/themes/">查看全部主题 ↗</Link></section>
      <section className="jyd-material-grid" aria-label="全部材质">
        {materials.map((material, index) => <article className="jyd-material-card" id={`material-${material.id}`} key={material.id}>
          <div className={`jyd-material-stage jyd-material-stage--${material.id}`}
            data-joyally-theme={material.lakeFinish ? 'qingshan-lake' : undefined}
            data-finish={material.lakeFinish}
            aria-hidden="true"><span className="jyd-material-stage-number">{String(index + 1).padStart(2, '0')} / {material.en}</span><span className="jyd-material-form"><i /><i /><i /></span><span className="jyd-material-stage-caption">JOYALLY / MATERIAL STUDY</span></div>
          <div className="jyd-material-card-copy"><div className="jyd-material-card-title"><span>{String(index + 1).padStart(2, '0')}</span><h2>{material.name}</h2></div><p>{material.description}</p><small>{material.detail}</small></div>
          <div className="jyd-material-adoptions"><span className="jyd-material-adoptions-label">主题关系</span><div>{material.adoptions.length ? material.adoptions.map(adoption => {
            const theme = sceneThemes.find(item => item.id === adoption.theme);
            return <Link className="jyd-material-theme-link" key={adoption.theme} href={`/themes/#scene-${adoption.theme}`}><b>{adoption.role === 'primary' ? '首选' : '也适配'}</b>{theme?.label}<span aria-hidden="true">↗</span></Link>;
          }) : <span className="jyd-material-unassigned">待选用 · 尚无指定主题</span>}</div></div>
        </article>)}
      </section>
      <div className="jyd-material-end"><p>这些是材质视觉样本和当前主题关联，不是整站一键切换。实际页面仍需按内容与可读性决定使用位置。</p><Link href="/foundations">返回视觉语言 ↗</Link></div>
    </div>
  </main>;
}

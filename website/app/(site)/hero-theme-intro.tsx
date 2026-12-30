'use client';

import { useEffect, useState } from 'react';
import { isSceneTheme, type SceneTheme } from './scene-theme';

const introductions: Record<SceneTheme, { name: string; text: string }> = {
  'sparse-grove': { name: '青山湖', text: '从水上杉林的四季变化取色，以树列、湖面和雾白留出清楚的阅读路径。' },
  'long-bridge': { name: '西湖', text: '沿长堤与桥的水平视线展开，让湖面留白和远山层次承托内容。' },
  'framed-court': { name: '苏州园林', text: '借粉墙、门洞与曲廊层层取景，让浏览路径像游园一样自然转折。' },
  'coral-atoll': { name: '马尔代夫', text: '从环礁弧线与浅海色带出发，用明亮留白组织轻松的探索感。' },
  'alpine-snow': { name: '阿尔卑斯雪山', text: '沿雪脊和冰川谷地建立方向，以冷蓝、岩灰与雪白拉开远近。' },
  'fashion-tweed': { name: '香奈儿精致风', text: '以山茶白铺开书页，用珍珠灰细边收住画面，玫瑰色只点在标题与焦点上。' },
  'british-heritage': { name: '英伦老钱风', text: '从乡间书房的布面藏书取意，用墨绿书脊、酒红皮面与扉页双线安排阅读顺序。' },
  'orbital-horizon': { name: '太空', text: '以真实行星影像、深空底色和轨道弧线呈现尺度；操作仍落在清晰表面。' },
  'paper-notebook': { name: '手绘', text: '直接采用 Looseleaf 的纸笔语法与 shadcn 接口，让组件像铺在桌面上的纸张、便签与墨迹。' },
  'pencil-draft': { name: '铅笔稿', text: '从 Sketchbook UI 的纸面和铅笔轮廓取意。方格留在校样区，纸面承载内容，墨蓝标记下一步。' },
  'quiet-plain': { name: '素境', text: '让留白成为内容的间隔，以疏密分组、纸木石质感和清晰的操作层级形成安静的界面。' },
};

export default function HeroThemeIntro() {
  const [theme, setTheme] = useState<SceneTheme>('sparse-grove');

  useEffect(() => {
    const site = document.querySelector('.jyd-site');
    if (!site) return;
    const sync = () => {
      const next = site.getAttribute('data-scene');
      if (isSceneTheme(next)) setTheme(next);
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(site, { attributes: true, attributeFilter: ['data-scene'] });
    return () => observer.disconnect();
  }, []);

  const current = introductions[theme];
  return <aside className="jyd-hero-theme-intro" aria-label="当前视觉主题介绍">
    <span>{theme !== 'pencil-draft' && <small>THEME / 当前主题</small>}<strong>{current.name}</strong></span>
    {theme === 'pencil-draft' && <div className="jyd-draft-proof" aria-hidden="true"><i /><i /><i /></div>}
    <p>{current.text}</p>
  </aside>;
}

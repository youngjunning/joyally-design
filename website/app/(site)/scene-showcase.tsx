"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import SceneAlbum from './scene-album';
import spacePhotos from './space-reference-photos.json';
import { applySceneTheme, isSceneTheme, type SceneTheme } from './scene-theme';
import { materialsForTheme } from './materials/catalog';

type ThemeShowcase = {
  id: SceneTheme;
  name: string;
  en: string;
  idea: string;
  detail: string;
  primary: string;
  structure: string;
  count: number;
  images: { src: string; alt: string; season?: string }[];
  actionHref?: string;
  actionLabel?: string;
  sourceHref?: string;
};

const themes: ThemeShowcase[] = [
  {
    id: 'sparse-grove', name: '青山湖', en: 'QINGSHAN LAKE',
    idea: '四时同湖，树水相生', detail: '把春的新绿、夏的浓荫、秋的暖杉与冬的疏朗合为一套青山湖视觉；树列组织节奏，湖面和雾白留出阅读空间。画册保留可核实来源的实拍，季节判断随照片标注。',
    primary: '春芽绿 × 夏杉绿 × 秋杉铜 × 冬雾蓝灰', structure: '四季树列', count: 6,
    images: [
      { src: '/references/qingshan-lake/research-03.jpg', alt: '春季青山湖国家森林公园实景', season: '春 · 新绿' },
      { src: '/references/qingshan-lake/research-04.jpg', alt: '青山湖浮萍与水杉，夏季按画面推定', season: '夏 · 杉绿' },
      { src: '/references/qingshan-lake/research-02.jpg', alt: '冬季青山湖晨间水面实景', season: '冬 · 雾蓝灰' },
    ],
  },
  {
    id: 'long-bridge', name: '西湖', en: 'WEST LAKE',
    idea: '长堤连岸，视线舒展', detail: '从 20 张照片中观察湖面、桥、堤与远山；界面采用横向延展的视线、宽阔留白和冷蓝灰的石水层次。',
    primary: '湖蓝 × 石灰', structure: '水平长轴', count: 20,
    images: [
      { src: '/references/west-lake/west-lake-aerial.jpg', alt: '西湖群山与宽阔湖面的航拍全景' },
      { src: '/references/west-lake/west-lake-cover.jpg', alt: '西湖石桥、湖面与雷峰塔' },
      { src: '/references/west-lake/xiling-bridge.jpg', alt: '西湖西泠桥与游船' },
    ],
  },
  {
    id: 'framed-court', name: '苏州园林', en: 'SUZHOU GARDENS',
    idea: '粉墙取景，曲廊引路', detail: '结合拙政园与留园的 20 张画面，观察院落框景、曲廊转折与山石水院；界面以深黛线框、暖石色和连续的游览路径组织内容。',
    primary: '墨黛 × 暖石', structure: '框景与曲廊', count: 20,
    images: [
      { src: '/references/suzhou-gardens/garden-pavilion.jpg', alt: '拙政园院落与圆形门洞' },
      { src: '/references/suzhou-gardens/architectural-detail.jpg', alt: '拙政园白墙与曲线屋檐' },
      { src: '/references/lingering-garden/lingering-garden-11.jpg', alt: '留园曲廊与水院' },
    ],
  },
  {
    id: 'coral-atoll', name: '马尔代夫', en: 'MALDIVES',
    idea: '礁湖成环，浅海留白', detail: '从 20 张群岛照片观察岛屿边缘、礁盘色带和椰林白沙；界面以柔和弧线和明亮留白组织内容。',
    primary: '礁湖蓝 × 深海蓝', structure: '弧形岛缘', count: 20,
    images: [
      { src: '/references/maldives/island-aerial.jpg', alt: '马尔代夫白沙岛屿、礁湖与深海的航拍' },
      { src: '/references/maldives/reef-ring.jpg', alt: '马尔代夫环礁弧线与开阔海面' },
      { src: '/references/maldives/palm-shore.jpg', alt: '马尔代夫白沙与椰林岸线' },
    ],
  },
  {
    id: 'alpine-snow', name: '阿尔卑斯雪山', en: 'ALPINE SNOW MOUNTAINS',
    idea: '山脊定向，冰川引路', detail: '从少女峰地区的 20 张照片观察雪峰、岩雪交界和冰川谷地；界面以斜向路径、开阔留白与清晰的深蓝操作色组织内容。',
    primary: '冰川蓝 × 岩灰', structure: '斜向山脊', count: 20,
    images: [
      { src: '/references/alpine-snow-mountains/eiger-moench-jungfrau-distant.jpg', alt: '少女峰地区远处雪峰与云海' },
      { src: '/references/alpine-snow-mountains/jungfraujoch-view.jpg', alt: '少女峰山口的雪原与冰川谷地' },
      { src: '/references/alpine-snow-mountains/aletsch-glacier.jpg', alt: '阿莱奇冰川的弯曲路径与山脊' },
    ],
  },
  {
    id: 'fashion-tweed', name: '香奈儿精致风', en: 'CAMELLIA ATELIER',
    idea: '珍珠光泽与细滚边', detail: '以山茶花和珍珠作近景，用淡玫瑰、石墨和宽页边组织杂志式排版。包袋与花饰为 AI 生成的造型示意。',
    primary: '山茶白 × 珍珠灰 × 淡玫瑰', structure: '花饰近景 × 杂志留白', count: 20,
    images: [
      { src: '/illustrations/chanel-bag.webp', alt: 'AI 生成的黑色菱格包袋视觉示意' },
      { src: '/illustrations/chanel-camellia.webp', alt: 'AI 生成的白色山茶花、珍珠和织物视觉示意' },
    ],
  },
  {
    id: 'orbital-horizon', name: '太空', en: 'ORBITAL HORIZON',
    idea: '轨道定序，地平线留白', detail: '从 20 张 NASA 真实观测影像提炼行星地平线、弧线和深空留白；阅读与操作落在清晰的不透明表面。',
    primary: '夜空蓝 × 星光青', structure: '轨道弧线', count: 20,
    images: [
      { src: spacePhotos[10].src, alt: '阿波罗 8 号拍摄的地球升起' },
      { src: spacePhotos[2].src, alt: '卡西尼号拍摄的土星与光环' },
      { src: spacePhotos[8].src, alt: '旅行者 2 号拍摄的海王星' },
    ],
  },
  {
    id: 'paper-notebook', name: '手绘', en: 'LOOSELEAF',
    idea: '纸张承载，墨迹回应', detail: '直接采用 Looseleaf 官方浅色纸张 token、纸笔层级和 shadcn 兼容组件语法。123 个官方 registry 组件作为完整基线；本站只在选中手绘主题时启用，不改动其他主题。',
    primary: '纸白 × 马克橙 × 墨黑', structure: '桌面 × 纸张 × 便签', count: 123,
    images: [],
    actionHref: '/components',
    actionLabel: '查看 123 个手绘组件',
  },
  {
    id: 'pencil-draft', name: '铅笔稿', en: 'PENCIL DRAFT',
    idea: '方格校样，笔线标重点',
    detail: '从 Sketchbook UI 提炼纸面和铅笔描边。本站用校样边栏和纵向索引组织内容，表单、浮层与正文落在实色纸面。',
    primary: '暖纸 × 石墨 × 墨蓝', structure: '校样边栏 × 组件索引', count: 0,
    images: [],
    actionHref: '/components#preview-button',
    actionLabel: '操作组件预览',
    sourceHref: '/resources#7effb83123fa8cfc',
  },
  {
    id: 'quiet-plain', name: '素境', en: 'QUIET PLAIN',
    idea: '疏处可读，密处有序', detail: '从留白、虚实与朴素的设计原则出发：标题独处一侧，任务沿清晰的纵向顺序展开；素纸承载正文，木与石只在边缘留下轻微质感。主题示意由 CSS 绘制。',
    primary: '素纸 × 墨色 × 苔绿', structure: '静区 × 纵向次序', count: 0,
    images: [],
    actionHref: '/components',
    actionLabel: '查看组件状态',
  },
  {
    id: 'british-heritage', name: '英伦老钱风', en: 'COUNTRY LIBRARY',
    idea: '书脊为界，扉页展开', detail: '深绿书布与酒红皮革配合衬线标题，细双线沿页边划分章节。藏书与粗花呢静物为 AI 生成的视觉示意。',
    primary: '墨绿 × 酒红 × 羊皮纸', structure: '书脊 × 扉页双线', count: 0,
    images: [{ src: '/illustrations/british-library.webp', alt: '墨绿布面藏书、酒红皮革和粗花呢静物示意' }],
    actionHref: '/components', actionLabel: '查看组件状态',
  },
];

const sharedRules = [
  { name: '留白', detail: '让内容与操作有呼吸空间' },
  { name: '远近', detail: '前景行动，中景导航，远景氛围' },
  { name: '路径', detail: '用动线和节奏组织阅读顺序' },
  { name: '语义', detail: '状态、对比度与交互保持一致' },
];

export default function SceneShowcase() {
  const [selectedAlbum, setSelectedAlbum] = useState(0);
  const [previewTheme, setPreviewTheme] = useState<SceneTheme>('sparse-grove');

  useEffect(() => {
    const site = document.querySelector('.jyd-site');
    if (!site) return;
    const sync = () => {
      const scene = site.getAttribute('data-scene');
      if (isSceneTheme(scene)) setPreviewTheme(scene);
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(site, { attributes: true, attributeFilter: ['data-scene'] });
    return () => observer.disconnect();
  }, []);

  function showAlbum(index: number) {
    setSelectedAlbum(index);
    document.getElementById('jyd-album')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  return <section className="jyd-scene-section jyd-wrap" id="scenes" aria-labelledby="jyd-scene-title">
    <div className="jyd-section-head"><div><span className="jyd-overline">VISUAL THEMES / 视觉方向</span><h2 id="jyd-scene-title">不同灵感，同一套清晰的操作语言。</h2></div><p>{themes.length} 套并列主题中，七套有参考画面，手绘主题来自 Looseleaf 的完整 shadcn registry；素境从留白与疏密组织空间，英伦老钱风从书房的装帧与用材取意。每套主题都用结构、路径与语义检验最终界面。</p></div>
    <div className="jyd-scene-contract" aria-label="视觉体系共同规则">{sharedRules.map((rule, index) => <div key={rule.name}><small>0{index + 1}</small><strong>{rule.name}</strong><span>{rule.detail}</span></div>)}</div>
    <div className="jyd-theme-definition"><div><span className="jyd-overline">THEMES / 视觉主题</span><h3>灵感入画，主题成形。</h3></div><p>景观、时尚与太空主题从参考画面提炼构图和质感；手绘主题使用 Looseleaf 的纸笔语法；素境以留白和疏密组织空间，英伦老钱风用书脊与扉页组织章节。主题各有气质，内容层级、操作反馈和可读性沿用同一套设计语言。</p></div>
    <div className="jyd-scene-grid">{themes.map((theme, index) => <article className={`jyd-scene-card jyd-scene-${theme.id}`} id={`scene-${theme.id}`} key={theme.id}>
      <div className="jyd-scene-image">{theme.id === 'quiet-plain' && <div className="jyd-quiet-composition" aria-hidden="true"><span className="jyd-quiet-composition-rule" /><span className="jyd-quiet-composition-title">素</span><span className="jyd-quiet-composition-lines"><i /><i /><i /></span><span className="jyd-quiet-composition-stone" /></div>}{theme.images.map((picture, pictureIndex) => <div className="jyd-scene-image-cell" key={picture.src}><Image src={picture.src} alt={picture.alt} fill sizes="(max-width: 700px) 70vw, 22vw" unoptimized /><span className="jyd-scene-image-number">0{pictureIndex + 1}</span>{picture.season && <span className="jyd-scene-image-season">{picture.season}</span>}</div>)}{theme.id === 'sparse-grove' && <div className="jyd-scene-season-tile"><strong>秋 · 杉铜</strong><span>配色示意</span></div>}<span className="jyd-scene-image-index">THEME {String(index + 1).padStart(2, '0')} / {theme.en}</span></div>
      <div className="jyd-scene-card-body"><span className="jyd-overline">VISUAL THEME / 视觉主题</span><h3>{theme.name}</h3><strong>{theme.idea}</strong><p>{theme.detail}</p><div className="jyd-scene-card-rules"><span>{theme.primary}</span><span>{theme.structure}</span></div><div className="jyd-scene-materials"><span>主题材质</span><div>{materialsForTheme(theme.id).map(({ material, role }) => <a key={material.id} href={`/materials#material-${material.id}`}>{role === 'primary' ? '首选 · ' : ''}{material.name} ↗</a>)}</div></div></div>
      <div className="jyd-scene-card-bottom"><div className="jyd-scene-card-actions"><button type="button" aria-pressed={previewTheme === theme.id} onClick={() => applySceneTheme(theme.id)}>{previewTheme === theme.id ? '当前预览' : '预览此主题'} <span aria-hidden="true">↗</span></button>{theme.id === 'fashion-tweed' && <a className="jyd-scene-card-action" href="/xiaoke-platform/index.html">小可站点案例 ↗</a>}{theme.actionHref ? <Link className="jyd-scene-card-action" href={theme.actionHref} onClick={theme.id === 'pencil-draft' ? () => applySceneTheme(theme.id) : undefined}>{theme.actionLabel} <span aria-hidden="true">↗</span></Link> : <button type="button" onClick={() => showAlbum(index)}>查看 {theme.count} 张画面与说明 <span aria-hidden="true">↗</span></button>}{theme.sourceHref && <Link className="jyd-scene-card-action" href={theme.sourceHref}>设计来源 <span aria-hidden="true">↗</span></Link>}</div></div>
    </article>)}</div>
    <SceneAlbum selectedAlbum={selectedAlbum} onSelectAlbum={setSelectedAlbum} />
    <p className="jyd-scene-footnote">{themes.length} 种主题都可在本站切换预览。七套参考画面主题、铅笔稿、素境与英伦老钱风可查看浅色与深色状态；Looseleaf 官方目前提供完整浅色纸张体系，本站手绘主题的 Dark 切换保留该纸面。青山湖画册区分已核实拍摄日期与按画面推定的季节，太空画册单独标明多帧拼接和科学波段着色；素境以 CSS 示意空间规则。</p>
  </section>;
}

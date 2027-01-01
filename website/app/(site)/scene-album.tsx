"use client";

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useMemo, useState, type KeyboardEvent } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import Counter from 'yet-another-react-lightbox/plugins/counter';
import Download from 'yet-another-react-lightbox/plugins/download';
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen';
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import additionalPhotos from './reference-photos.json';
import spacePhotos from './space-reference-photos.json';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/captions.css';
import 'yet-another-react-lightbox/plugins/counter.css';
import 'yet-another-react-lightbox/plugins/thumbnails.css';

type AlbumImage = { src: string; title: string; note: string; credit: string; width: number; height: number; source?: string; license?: string; season?: string; seasonEvidence?: string };

const seasonGoal = 8;
const seasons = [
  { key: 'spring', label: '春', detail: '新绿、柔光与开阔湖面' },
  { key: 'summer', label: '夏', detail: '浓绿树冠与水面浮萍' },
  { key: 'autumn', label: '秋', detail: '渐变杉叶与暖色倒影' },
  { key: 'winter', label: '冬', detail: '清冷晨光与疏朗树列' },
] as const;

const albums: { title: string; location: string; description: string; images: AlbumImage[] }[] = [
  {
    title: '青山湖', location: '临安青山湖 · 水上森林与环湖绿道',
    description: '按原图拍摄日期或自然观察日期归季。缺少日期的照片标有「画面推定」。',
    images: additionalPhotos['qingshan-lake'],
  },
  {
    title: '西湖', location: '杭州西湖',
    description: '20 张西湖实景照片：从航拍全景到桥、堤、湖面与远山，比较水平视线和开阔留白。',
    images: [
      { src: '/references/west-lake/west-lake-cover.jpg', title: '雷峰塔与石桥', note: '桥的曲线、湖色与远塔', credit: 'Daniel Vorndran / DXR', width: 1920, height: 1272, source: 'https://commons.wikimedia.org/wiki/File:Leifeng_Pagoda_and_West_Lake,_Hangzhou_120529_2.jpg', license: 'CC BY-SA 3.0' },
      { src: '/references/west-lake/broken-bridge.jpg', title: '断桥与湖面', note: '长堤、树线与开阔天空', credit: 'Shujianyang', width: 2400, height: 1350, source: 'https://commons.wikimedia.org/wiki/File:West_Lake_2025.06_02.jpg', license: 'CC BY-SA 4.0' },
      { src: '/references/west-lake/su-causeway.jpg', title: '苏堤远望', note: '水面、岸线与远处城廓', credit: '钉钉', width: 4608, height: 2592, source: 'https://commons.wikimedia.org/wiki/File:West_Lake_seen_from_Su_Causeway.jpg', license: 'CC BY-SA 4.0' },
      { src: '/references/west-lake/xiling-bridge.jpg', title: '西泠桥与游船', note: '水平水面与桥的低矮弧线', credit: 'Windmemories', width: 1800, height: 1200, source: 'https://commons.wikimedia.org/wiki/File:20260424_West_Lake_and_Xiling_Bridge.jpg', license: 'CC BY-SA 4.0' },
      { src: '/references/west-lake/lotus-bridge.jpg', title: '荷塘与桥', note: '荷叶、石桥与近景水面', credit: 'Vmenkov', width: 1920, height: 1440, source: 'https://commons.wikimedia.org/wiki/File:Hangzhou_-_West_Lake_-_lotus_pond_and_bridge_-_CIMG2534.JPG', license: 'CC BY-SA 3.0' },
      { src: '/references/west-lake/west-lake-panorama.jpg', title: '西湖全景', note: '湖面、岸线与远山的宽幅层次', credit: 'Bjoertvedt', width: 1920, height: 1148, source: 'https://commons.wikimedia.org/wiki/File:West_Lake_IMG_8754_hangzhou_panorama.jpg', license: 'CC BY-SA 4.0' },
      { src: '/references/west-lake/west-lake-aerial.jpg', title: '西湖航拍', note: '群山、岛屿与大面积湖面留白', credit: 'Wanderingchina', width: 1920, height: 777, source: 'https://commons.wikimedia.org/wiki/File:Aerial_panorama_of_West_Lake_and_its_surrounding_mountains._December_2023.jpg', license: 'CC BY 4.0' },
      { src: '/references/west-lake/west-lake-sunset.jpg', title: '日落水岸', note: '夕光与湖岸的横向延伸', credit: 'Wanderingchina', width: 1920, height: 774, source: 'https://commons.wikimedia.org/wiki/File:The_coastline_of_Hangzhou%27s_West_Lake_during_sunset._December_2023.jpg', license: 'CC BY 4.0' },
      ...additionalPhotos['west-lake'],
    ],
  },
  {
    title: '苏州园林', location: '苏州园林 · 拙政园与留园',
    description: '20 张园林画面：结合拙政园的院落框景与留园的曲廊、山石和水院，观察粉墙黛瓦之间连续而有转折的游览路径。',
    images: [
      { src: '/references/suzhou-gardens/suzhou-garden-cover.jpg', title: '粉墙黛瓦', note: '曲线屋檐与园林植被', credit: 'Pascal3012', width: 1280, height: 855, source: 'https://commons.wikimedia.org/wiki/File:Jardin_%C3%A0_Suzhou.JPG', license: 'CC BY-SA 3.0' },
      { src: '/references/suzhou-gardens/garden-courtyard.jpg', title: '园中水院', note: '荷塘、树影与院落层次', credit: '韩笃一', width: 2304, height: 3072, source: "https://commons.wikimedia.org/wiki/File:Humble_Administrator's_Garden.JPG", license: '公有领域' },
      { src: '/references/suzhou-gardens/architectural-detail.jpg', title: '曲线屋檐', note: '黛瓦与白墙的轮廓', credit: '韩笃一', width: 3072, height: 2304, source: "https://commons.wikimedia.org/wiki/File:Details_of_architecture_in_Humble_Administrator's_Garden.JPG", license: '公有领域' },
      { src: '/references/suzhou-gardens/wavy-corridor.jpg', title: '临水游廊', note: '游廊、粉墙与漏窗形成连续边界', credit: 'Lamassu Design', width: 1920, height: 1440, source: 'https://commons.wikimedia.org/wiki/File:Admin_garden_wavy.jpg', license: 'CC BY-SA 3.0' },
      { src: '/references/suzhou-gardens/garden-pavilion.jpg', title: '院落圆门', note: '圆门与屋檐框住下一层空间', credit: 'Jakub Hałun', width: 1920, height: 1277, source: "https://commons.wikimedia.org/wiki/File:20090905_Suzhou_Humble_Administrator's_Garden_4550.jpg", license: 'CC BY-SA 4.0' },
      { src: '/references/suzhou-gardens/blue-pavilion.jpg', title: '蓝亭院景', note: '白墙、深瓦与庭院植被', credit: 'Lamassu Design', width: 1920, height: 1440, source: 'https://commons.wikimedia.org/wiki/File:Humble_garden_blue_pavilion.jpg', license: 'CC BY-SA 3.0' },
      { src: '/references/suzhou-gardens/lotus-pavilion.jpg', title: '荷亭水院', note: '建筑边框与水面深浅', credit: 'Lamassu Design', width: 1920, height: 1440, source: 'https://commons.wikimedia.org/wiki/File:Humble_garden_lotus_pavilion.jpg', license: 'CC BY-SA 3.0' },
      { src: '/references/suzhou-gardens/western-garden.jpg', title: '拙政园 · 园林西部', note: '曲廊、水院与建筑的疏密', credit: 'Josepha Richard', width: 1920, height: 1440, source: 'https://commons.wikimedia.org/wiki/File:Zhuozhengyuan,_Western_Part.JPG', license: 'CC BY-SA 3.0' },
      { src: '/references/lingering-garden/lingering-garden-01.jpg', title: '留园入口', note: '粉墙、黛瓦与对称入口', credit: 'Windmemories', width: 1800, height: 1200, source: 'https://commons.wikimedia.org/wiki/File:20240203_Lingering_Garden_01.jpg', license: 'CC BY-SA 4.0' },
      { src: '/references/lingering-garden/lingering-garden-06.jpg', title: '留园 · 水边亭台', note: '亭、山石与水面形成转折', credit: 'Windmemories', width: 1800, height: 1200, source: 'https://commons.wikimedia.org/wiki/File:20240203_Lingering_Garden_06.jpg', license: 'CC BY-SA 4.0' },
      { src: '/references/lingering-garden/lingering-garden-08.jpg', title: '留园 · 小蓬莱', note: '厅堂、池水与近景山石', credit: 'Windmemories', width: 1800, height: 1200, source: 'https://commons.wikimedia.org/wiki/File:20240203_Lingering_Garden_08.jpg', license: 'CC BY-SA 4.0' },
      { src: '/references/lingering-garden/lingering-garden-11.jpg', title: '留园 · 曲廊水院', note: '回廊、漏窗与水院的连续视线', credit: 'Windmemories', width: 1800, height: 1200, source: 'https://commons.wikimedia.org/wiki/File:20240203_Lingering_Garden_11.jpg', license: 'CC BY-SA 4.0' },
      ...additionalPhotos['suzhou-gardens'],
    ],
  },
  {
    title: '马尔代夫', location: '马尔代夫群岛',
    description: '20 张不同岛屿与海域的照片：比较环礁曲线、浅海到深海的色带，以及白沙与椰林。',
    images: [
      { src: '/references/maldives/island-aerial.jpg', title: '白沙岛屿', note: '岛屿边缘、水屋动线与礁湖色带；1280px 预览', credit: 'Dr. Ondřej Havelka', width: 1280, height: 638, source: 'https://commons.wikimedia.org/wiki/File:Aerial_shot_of_a_small_island_on_a_coral_reef_in_the_Maldives.jpg', license: 'CC BY-SA 4.0' },
      { src: '/references/maldives/lagoon-aerial.jpg', title: '浅海礁盘', note: '浅海、礁盘与深海的颜色边界', credit: 'B166-er', width: 1600, height: 1066, source: 'https://commons.wikimedia.org/wiki/File:Maldives_island_beach_1.jpg', license: '公有领域' },
      { src: '/references/maldives/reef-ring.jpg', title: '环礁色带', note: '弧形礁缘与开阔海面', credit: 'B166-er', width: 1600, height: 1066, source: 'https://commons.wikimedia.org/wiki/File:Maldives_island_beach_5.jpg', license: '公有领域' },
      { src: '/references/maldives/palm-shore.jpg', title: '椰林白沙', note: '树冠、浅色天空与沙岸', credit: 'Love Maldives', width: 1920, height: 1440, source: 'https://commons.wikimedia.org/wiki/File:Palm_trees_on_a_white_beach_(Unsplash).jpg', license: 'CC0 1.0' },
      ...additionalPhotos.maldives,
    ],
  },
  {
    title: '阿尔卑斯雪山', location: '伯尔尼阿尔卑斯山 · 少女峰地区',
    description: '20 张同一区域的画面：从远处雪峰、翁根山谷到少女峰山口与阿莱奇冰川，比较斜向山脊、岩雪交界与开阔留白。',
    images: [
      { src: '/references/alpine-snow-mountains/eiger-moench-jungfrau-distant.jpg', title: '远眺雪峰', note: '远峰、云海与少量晨光', credit: 'Jembewiki', width: 1920, height: 1147, source: 'https://commons.wikimedia.org/wiki/File:Eiger_M%C3%B6nch_and_Jungfrau.jpg', license: 'CC BY-SA 4.0' },
      { src: '/references/alpine-snow-mountains/jungfrau-winter.jpg', title: '冬季雪脊', note: '近景雪脊与岩面明暗', credit: 'Cws.csw', width: 1024, height: 768, source: 'https://commons.wikimedia.org/wiki/File:Jungfrau_at_winter_time.jpg', license: 'CC BY-SA 4.0' },
      { src: '/references/alpine-snow-mountains/wengen-summer.jpg', title: '翁根山谷', note: '铁路路径、林地与远处雪峰', credit: 'Wodgester', width: 1920, height: 1440, source: 'https://commons.wikimedia.org/wiki/File:Wengen_and_Jungfrau_in_summer.jpg', license: 'CC BY-SA 4.0' },
      { src: '/references/alpine-snow-mountains/jungfraujoch-view.jpg', title: '少女峰山口', note: '雪原、冰川谷地与斜向山脊', credit: 'Balise42', width: 1920, height: 1263, source: 'https://commons.wikimedia.org/wiki/File:View_from_the_Jungfraujoch.jpg', license: 'CC BY-SA 4.0' },
      { src: '/references/alpine-snow-mountains/aletsch-glacier.jpg', title: '阿莱奇冰川', note: '冰川弯曲路径与深蓝天空', credit: 'Gzzz', width: 1920, height: 1280, source: 'https://commons.wikimedia.org/wiki/File:Aletsch_Glacier_from_Jungfraujoch_%282%29.jpg', license: 'CC BY-SA 4.0' },
      ...additionalPhotos['alpine-snow-mountains'],
    ],
  },
  {
    title: '香奈儿精致风', location: '服装与织物细节参考',
    description: '这 20 张可追溯实拍用于观察短外套、滚边、纽扣与织纹等局部细节。主题主画面另以 AI 生成的包袋、珍珠和山茶花表达整体氛围。',
    images: additionalPhotos.xiaoxiang,
  },
  {
    title: '太空', location: 'NASA 航天器与望远观测影像',
    description: '20 张真实拍摄与观测影像：从行星、卫星、地球地平线到火星地表，观察宇宙尺度中的明暗、弧线与留白。部分画面由多帧拼接或按科学波段着色，逐张附原始出处。',
    images: spacePhotos,
  },
];

export default function SceneAlbum({ selectedAlbum, onSelectAlbum }: { selectedAlbum: number; onSelectAlbum: (index: number) => void }) {
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const [selectedSeason, setSelectedSeason] = useState<(typeof seasons)[number]['key']>('spring');
  useEffect(() => {
    const selectFromLink = () => {
      const match = seasons.find(s => location.hash === '#jyd-season-tab-' + s.key);
      if (match) setSelectedSeason(match.key);
    };
    selectFromLink();
    window.addEventListener('hashchange', selectFromLink);
    return () => window.removeEventListener('hashchange', selectFromLink);
  }, []);
  const album = albums[selectedAlbum];
  const season = seasons.find(item => item.key === selectedSeason) ?? seasons[0];
  const seasonalImages = album.images.map((image, index) => ({ image, index })).filter(item => item.image.season === selectedSeason);
  const seasonEvidence = [
    ['original', '原图日期'], ['observation', '观察日期'], ['visual', '画面推定'],
  ].map(([kind, label]) => {
    const count = seasonalImages.filter(({ image }) => (image.seasonEvidence ?? 'original') === kind).length;
    return count ? `${count} 张${label}` : null;
  }).filter(Boolean).join(' · ');
  const slides = useMemo(() => album.images.map(image => ({
    src: image.src,
    alt: `${album.location}：${image.title}，${image.note}`,
    width: image.width,
    height: image.height,
    title: image.title,
    description: <span className="jyd-lightbox-credit">
      {image.note} · {image.credit}
      {image.license === 'CC BY-NC 4.0'
        ? <> · <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="license noreferrer">{image.license}（限非商业使用）</a></>
        : image.license && ` · ${image.license}`}
      {image.source && <> · <a href={image.source} target="_blank" rel="noreferrer">照片来源 <ArrowUpRight size={14} aria-hidden="true" /></a></>}
    </span>,
    download: { url: image.src, filename: image.src.split('/').at(-1) || 'joyally-reference' },
  })), [album]);

  function selectAlbum(index: number) {
    setActiveImage(null);
    setSelectedSeason('spring');
    onSelectAlbum(index);
  }

  function handleSeasonKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === 'ArrowRight' ? (index + 1) % seasons.length
      : event.key === 'ArrowLeft' ? (index + seasons.length - 1) % seasons.length
      : event.key === 'Home' ? 0
      : event.key === 'End' ? seasons.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    setSelectedSeason(seasons[next].key);
    document.getElementById(`jyd-season-tab-${seasons[next].key}`)?.focus();
  }

  function renderTile(item: AlbumImage, index: number) {
    return <button type="button" className="jyd-album-tile" key={item.src} onClick={() => setActiveImage(index)} aria-label={`查看${item.title}${item.seasonEvidence === 'visual' ? '，季节按画面推定' : ''}，第 ${index + 1} 张，共 ${album.images.length} 张`}><span className="jyd-album-thumb"><Image src={item.src} alt="" fill sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 22vw" unoptimized /></span><span className="jyd-album-tile-label"><b>{item.title}{item.seasonEvidence === 'visual' && ' · 画面推定'}</b><small>{String(index + 1).padStart(2, '0')}</small></span></button>;
  }

  return <div className="jyd-album" id="jyd-album">
    <div className="jyd-album-head"><div><h2>参考画面</h2></div><p>逐张观察主题的构图、色彩与细节；每张画面附来源与使用说明。</p></div>
    <div className="jyd-album-tabs" role="group" aria-label="选择视觉主题画册">{albums.map((item, index) => <button type="button" aria-pressed={selectedAlbum === index} key={item.title} onClick={() => selectAlbum(index)}>{item.title}<small>{item.images.length} 张</small></button>)}</div>
    <div><div className="jyd-album-intro"><div><strong>{album.location}</strong><span>{album.images.length} 张参考画面</span></div><p>{album.description}</p></div>
      {selectedAlbum === 0 ? <section className="jyd-qingshan-seasons" data-reference-season={selectedSeason} aria-label="青山湖四季参考画面">
        <div className="season-progress"><b>已收录 {album.images.length} / {seasons.length * seasonGoal} 张实拍</b>
          <span>iNaturalist 照片仅供非商业使用</span>
          <a href="/references/qingshan-lake/README.md">照片来源与许可 <ArrowUpRight size={14} aria-hidden="true"/></a>
        </div>
        <div className="jyd-season-tabs" role="tablist" aria-label="选择青山湖季节">{seasons.map((item, index) => {
          const count = album.images.filter(image => image.season === item.key).length;
          return <button type="button" role="tab" id={`jyd-season-tab-${item.key}`} aria-controls="jyd-season-panel" aria-selected={selectedSeason === item.key} tabIndex={selectedSeason === item.key ? 0 : -1} key={item.key} onClick={() => setSelectedSeason(item.key)} onKeyDown={event => handleSeasonKeyDown(event, index)}><strong>{item.label}</strong><small>{count} / {seasonGoal}</small></button>;
        })}</div>
        <div className="jyd-season-panel" id="jyd-season-panel" role="tabpanel" aria-labelledby={`jyd-season-tab-${selectedSeason}`} tabIndex={0}>
          <div className="jyd-season-heading"><div><b>{season.label}</b><span>{season.detail}</span></div><small>{seasonEvidence}</small></div>
          <div className="jyd-album-grid">{seasonalImages.map(item => renderTile(item.image, item.index))}</div>
        </div>
      </section> : <div className="jyd-album-grid">{album.images.map(renderTile)}</div>}
    </div>
    <Lightbox
      className="jyd-lightbox"
      open={activeImage !== null}
      close={() => setActiveImage(null)}
      index={activeImage ?? 0}
      slides={slides}
      plugins={[Captions, Counter, Download, Fullscreen, Thumbnails, Zoom]}
      captions={{ descriptionMaxLines: 4 }}
      thumbnails={{ width: 96, height: 64, gap: 10, padding: 0, border: 1, borderRadius: 5, imageFit: 'cover' }}
      carousel={{ preload: 1, padding: '32px' }}
      labels={{ Close: '关闭画册', Next: '下一张', Previous: '上一张', Download: '保存图片', 'Enter Fullscreen': '全屏查看', 'Exit Fullscreen': '退出全屏', 'Zoom in': '放大', 'Zoom out': '缩小' }}
      controller={{ closeOnBackdropClick: true }}
    />
  </div>;
}

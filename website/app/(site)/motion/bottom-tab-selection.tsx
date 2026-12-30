'use client';

import { useState, type CSSProperties } from 'react';
import { Bell, Bookmark, Compass, House, UserRound } from 'lucide-react';
import styles from './bottom-tab-selection.module.css';

const patterns = [
  { id: 'pill', name: '胶囊滑块', guidance: '选中背景整体滑到目标标签。三个到四个并列入口，更容易看清它从哪儿移到哪儿。' },
  { id: 'dot', name: '指示点滑动', guidance: '小点沿底边移动，图标和文字留在原位。适合希望把视觉重心留给内容的信息流。' },
  { id: 'fill', name: '描边变实心', guidance: '选中时填充图标，轻微放大后回落。适合图标轮廓明确、需要快速确认选中态的工具型应用。' },
  { id: 'hop', name: '图标上跳', guidance: '选中图标抬起，标签留在原位。适合社区等反馈较活泼的场景，注意留出上跳空间。' },
  { id: 'expand', name: '选中项展开文字', guidance: '五个入口共享栏宽，只有当前项展开文字。适合图标容易辨认的入口，所有入口仍保留可访问名称。' },
  { id: 'glass', name: '悬浮玻璃栏', guidance: '栏体浮在内容上方，选中区随标签移动。滚动卡片可比较不同底色下的可读性，示例把栏体背景不透明度设为 94%。' },
] as const;

type Pattern = (typeof patterns)[number];

const destinations = [
  { name: '首页', icon: House, entries: ['周末散步路线', '街角的独立书店', '雨天可以去哪里', '河边的日落时间', '本周新开的展览'] },
  { name: '发现', icon: Compass, entries: ['城北新开的展览', '附近的骑行路线', '三家二手书店', '河岸夜市地图', '第一次去的公园'] },
  { name: '消息', icon: Bell, entries: ['展览预约已确认', '收到一条路线分享', '书店活动时间更新', '周末集合地点已更新', '新活动开放报名'] },
  { name: '我的', icon: UserRound, entries: ['我的路线', '最近浏览', '看过的展览', '去过的书店', '活动报名记录'] },
  { name: '收藏', icon: Bookmark, entries: ['下次想去的地方', '散步路线清单', '小型展览合集', '喜欢的街区', '常去的咖啡馆'] },
];

export default function BottomTabSelection() {
  const [pattern, setPattern] = useState<Pattern>(patterns[0]);
  const [selected, setSelected] = useState(0);
  const itemCount = pattern.id === 'expand' ? 5 : 4;
  const destination = destinations[selected];

  function choosePattern(next: Pattern) {
    setPattern(next);
    if (next.id !== 'expand' && selected === 4) setSelected(0);
  }

  return (
    <section className={styles.study} id="bottom-tab-selection" aria-labelledby="bottom-tab-selection-heading">
      <header className={styles.heading}>
        <h2 id="bottom-tab-selection-heading">底部导航选中态的六种动效</h2>
        <p>切换一种动效，再点预览里的底部标签，比较图标、文字和指示器各自怎么动。</p>
      </header>
      <div className={styles.comparison}>
        <div>
          <div className={styles.choices} role="group" aria-label="选中动效">
            {patterns.map(item => (
              <button key={item.id} type="button" aria-pressed={pattern.id === item.id} onClick={() => choosePattern(item)}>
                {item.name}
              </button>
            ))}
          </div>
          <p className={styles.guidance} aria-live="polite">{pattern.guidance}</p>
          <a className={styles.source} href="https://www.bilibili.com/video/BV1tqUzzcEFQ/" target="_blank" rel="noreferrer">
            参考视频 · BeiYu-北煜
          </a>
        </div>
        <div className={styles.preview} data-pattern={pattern.id}>
          <p className={styles.previewLabel}>移动端预览</p>
          <div className={styles.screen}>
            <div className={styles.feed} key={destination.name} role="region" aria-label={`${destination.name}预览内容`} tabIndex={0}>
              <h3>{destination.name}</h3>
              <ul>
                {destination.entries.map(title => <li key={title}>{title}</li>)}
              </ul>
            </div>
            <nav
              className={styles.bar}
              aria-label="底部导航预览"
              style={{ '--selected-tab': selected, '--tab-count': itemCount } as CSSProperties}
            >
              <span className={styles.indicator} aria-hidden="true" />
              {destinations.slice(0, itemCount).map(({ name, icon: Icon }, index) => (
                <button key={name} type="button" aria-label={name} aria-current={selected === index ? 'page' : undefined} onClick={() => setSelected(index)}>
                  <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
                  <span className={styles.label}>{name}</span>
                </button>
              ))}
            </nav>
          </div>
          <span className={styles.status} aria-live="polite">当前页面：{destination.name}</span>
        </div>
      </div>
    </section>
  );
}

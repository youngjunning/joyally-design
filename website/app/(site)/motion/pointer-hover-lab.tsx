'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';

const panels = [
  { title: '信息显影', kicker: 'REVEAL', description: '先保留页面节奏，指针进入后再显出补充信息。' },
  { title: '悬停手风琴', kicker: 'ACCORDION', description: '用面积变化表达当前焦点，其余选项仍保持可见。' },
  { title: '滑动指示器', kicker: 'INDICATOR', description: '让同一个指示块在选项之间移动，而不是让每项各自动画。' },
  { title: '指针轨迹', kicker: 'TRAIL', description: '把输入路径转成短暂反馈，离开区域后及时清除。' },
] as const;

const navItems = ['概览', '作品', '方法', '联系'] as const;
type Point = { x: number; y: number; id: number };

export default function PointerHoverLab() {
  const [activePanel, setActivePanel] = useState(1);
  const [activeNav, setActiveNav] = useState(0);
  const [points, setPoints] = useState<Point[]>([]);
  const reducedMotion = useRef(false);
  const frame = useRef<number | null>(null);
  const pendingPoint = useRef<Point | null>(null);
  const pointId = useRef(0);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      reducedMotion.current = preference.matches;
      if (preference.matches) setPoints([]);
    };
    sync();
    preference.addEventListener('change', sync);
    return () => {
      preference.removeEventListener('change', sync);
      if (frame.current !== null) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  function activatePanel(index: number, pointerType?: string) {
    if (!pointerType || pointerType === 'mouse' || pointerType === 'pen') setActivePanel(index);
  }

  function drawTrail(event: ReactPointerEvent<HTMLDivElement>) {
    if (reducedMotion.current || (event.pointerType !== 'mouse' && event.pointerType !== 'pen')) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pendingPoint.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, id: pointId.current++ };
    if (frame.current !== null) return;
    frame.current = window.requestAnimationFrame(() => {
      frame.current = null;
      if (!pendingPoint.current) return;
      const point = pendingPoint.current;
      pendingPoint.current = null;
      setPoints(current => [...current.slice(-8), point]);
    });
  }

  return (
    <section className="jyd-hover-lab" aria-labelledby="pointer-hover-title">
      <div className="jyd-hover-lab-heading">
        <div>
          <span className="jyd-overline">INTERACTION STUDY / 指针悬停</span>
          <h2 id="pointer-hover-title">悬停不是装饰，是焦点变化</h2>
          <p>把视频里的悬停手风琴、内容显影、共享指示器和指针轨迹整理成一组可操作样例。键盘聚焦与点击也能触发同样状态，触屏不依赖 hover。</p>
        </div>
        <a href="https://www.bilibili.com/video/BV1vzsg6XEmj" target="_blank" rel="noopener noreferrer">查看参考视频 ↗</a>
      </div>

      <div className="jyd-hover-accordion" aria-label="悬停手风琴示例">
        {panels.map((panel, index) => {
          const active = activePanel === index;
          return (
            <button
              type="button"
              className="jyd-hover-panel"
              data-active={active}
              aria-pressed={active}
              key={panel.title}
              onPointerEnter={event => activatePanel(index, event.pointerType)}
              onFocus={() => activatePanel(index)}
              onClick={() => setActivePanel(index)}
            >
              <span className="jyd-hover-panel-index">0{index + 1}</span>
              <span className="jyd-hover-panel-copy"><small>{panel.kicker}</small><strong>{panel.title}</strong><span>{panel.description}</span></span>
              <span className="jyd-hover-panel-mark" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <div className="jyd-hover-detail-grid">
        <article className="jyd-hover-indicator-card">
          <span className="jyd-overline">SHARED INDICATOR / 共享指示器</span>
          <h3>一个高亮块，跟随当前目标</h3>
          <div className="jyd-hover-nav" style={{ '--jyd-hover-index': activeNav } as CSSProperties}>
            <span className="jyd-hover-nav-indicator" aria-hidden="true" />
            {navItems.map((item, index) => <button type="button" key={item} aria-pressed={activeNav === index} onPointerEnter={event => { if (event.pointerType === 'mouse' || event.pointerType === 'pen') setActiveNav(index); }} onFocus={() => setActiveNav(index)} onClick={() => setActiveNav(index)}>{item}</button>)}
          </div>
          <p>共享指示器保留连续运动关系；聚焦、悬停与点击指向同一状态。</p>
        </article>

        <article className="jyd-hover-trail-card">
          <span className="jyd-overline">POINTER TRAIL / 指针轨迹</span>
          <h3>在限定区域里留下短暂轨迹</h3>
          <div className="jyd-hover-trail" role="img" aria-label="移动鼠标或触控笔可看到短暂的圆点轨迹；减少动态效果时不显示轨迹。" onPointerMove={drawTrail} onPointerLeave={() => setPoints([])}>
            <span>移动指针</span>
            {points.map((point, index) => <i key={point.id} style={{ left: point.x, top: point.y, opacity: (index + 1) / points.length }} />)}
          </div>
          <p>轨迹只在局部画布中出现，离开即清除；系统开启减少动态效果时保持静止。</p>
        </article>
      </div>
    </section>
  );
}

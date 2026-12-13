'use client';

import { Fragment, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { Bookmark, BookmarkPlus, Camera, ChevronUp, Compass, House, Map, Plus, UserRound } from 'lucide-react';
import './bottom-navigation.css';

const modes = [
  { id: 'slide', label: '滑动选中' },
  { id: 'elastic', label: '弹性伸缩' },
  { id: 'glass', label: '悬浮玻璃' },
  { id: 'quick', label: '快捷操作' },
  { id: 'context', label: '场景感知' },
] as const;

type Mode = (typeof modes)[number]['id'];

const pages = [
  { label: '首页', title: '下一站，去哪里', icon: House },
  { label: '探索', title: '探索附近', icon: Compass },
  { label: '收藏', title: '已收藏的地点', icon: Bookmark },
  { label: '我的', title: '我的足迹', icon: UserRound },
] as const;

const quickActions = [
  { label: '规划路线', icon: Map },
  { label: '拍照记录', icon: Camera },
  { label: '添加地点', icon: BookmarkPlus },
] as const;

export default function BottomNavigationDemo() {
  const [mode, setMode] = useState<Mode>('slide');
  const [selected, setSelected] = useState(1);
  const [quickOpen, setQuickOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [actionTitle, setActionTitle] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('当前：探索');
  const quickRef = useRef<HTMLButtonElement>(null);
  const firstActionRef = useRef<HTMLButtonElement>(null);
  const focusRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (quickOpen) firstActionRef.current?.focus();
  }, [quickOpen]);

  function switchMode(next: Mode) {
    setMode(next);
    setSelected(1);
    setQuickOpen(false);
    setCompact(false);
    setActionTitle(null);
    setAnnouncement('当前：探索');
  }

  function choosePage(index: number) {
    setSelected(index);
    setActionTitle(null);
    setAnnouncement(`当前：${pages[index].label}`);
    setQuickOpen(false);
  }

  function closeQuick(restoreFocus = false) {
    setQuickOpen(false);
    if (restoreFocus) quickRef.current?.focus();
  }

  function chooseAction(label: string) {
    setActionTitle(label);
    setAnnouncement(`已选择：${label}`);
    closeQuick(true);
  }

  function onStageClick(event: MouseEvent<HTMLDivElement>) {
    if (quickOpen && event.target instanceof Element && !event.target.closest('.quick-menu, .quick-main')) closeQuick();
  }

  return (
    <section className="jyd-bottom-nav-section" id="bottom-navigation" aria-labelledby="bottom-navigation-heading">
      <div className="jyd-bottom-nav-heading">
        <div>
          <span className="jyd-overline">INTERACTION STUDY / 导航交互</span>
          <h2 id="bottom-navigation-heading">底部导航的五种反馈</h2>
        </div>
        <p>点选导航，比较选中、伸缩、玻璃、快捷操作与场景收起。<a href="https://weixin.qq.com/sph/AU1KnkbRJq" target="_blank" rel="noreferrer">查看参考视频 ↗</a></p>
      </div>
      <div id="bottom-navigation-demo">
        <div
          className={`stage${compact && mode === 'context' ? ' is-compact' : ''}`}
          data-mode={mode}
          style={{ '--selected-index': selected } as CSSProperties}
          onClick={onStageClick}
          onKeyDown={event => {
            if (event.key === 'Escape' && quickOpen) {
              event.preventDefault();
              closeQuick(true);
            }
          }}
        >
          <div className="light" aria-hidden="true" />
          <div className="stage-top"><span className="brand"><span className="brand-mark" aria-hidden="true" /> AURA / PLACES</span></div>
          <div className="scene"><h3 className="scene-title">{actionTitle ?? pages[selected].title}</h3></div>
          {mode === 'context' && (
            <button
              ref={focusRef}
              className="focus-toggle"
              type="button"
              aria-pressed={compact}
              onClick={() => {
                setCompact(!compact);
                setAnnouncement(compact ? `当前：${pages[selected].label}` : '专注模式：导航已收起');
              }}
            >{compact ? '退出专注模式' : '进入专注模式'}</button>
          )}
          <div className="nav-wrap" inert={compact && mode === 'context'}>
            <nav className="nav-shell" aria-label="主导航">
              {mode === 'slide' && <span className="slide-indicator" aria-hidden="true" />}
              {pages.map((page, index) => <Fragment key={page.label}>
                {mode === 'quick' && index === 2 && <button
                  ref={quickRef}
                  className="quick-main"
                  type="button"
                  aria-label={quickOpen ? '关闭快捷操作' : '打开快捷操作'}
                  aria-expanded={quickOpen}
                  aria-controls="quick-actions"
                  onClick={() => setQuickOpen(!quickOpen)}
                ><Plus size={23} aria-hidden="true" /></button>}
                <button
                  className={`nav-btn${selected === index ? ' is-active' : ''}`}
                  type="button"
                  aria-label={page.label}
                  aria-current={selected === index ? 'page' : undefined}
                  onClick={() => choosePage(index)}
                ><page.icon size={19} strokeWidth={1.8} aria-hidden="true" /><span>{page.label}</span></button>
              </Fragment>)}
            </nav>
          </div>
          {mode === 'quick' && <div className={`quick-menu${quickOpen ? ' is-open' : ''}`} id="quick-actions" role="group" aria-label="快捷操作" inert={!quickOpen}>
            {quickActions.map((action, index) => <button
              key={action.label}
              ref={index === 0 ? firstActionRef : undefined}
              className="quick-option"
              type="button"
              onClick={() => chooseAction(action.label)}
            ><span className="quick-orb"><action.icon size={18} strokeWidth={1.8} aria-hidden="true" /></span><span className="quick-label">{action.label}</span></button>)}
          </div>}
          {mode === 'context' && <button
            className="compact-nav"
            type="button"
            aria-label="展开主导航"
            onClick={() => {
              setCompact(false);
              setAnnouncement(`当前：${pages[selected].label}`);
              focusRef.current?.focus();
            }}
          >{pages[selected].label} <ChevronUp size={17} aria-hidden="true" /></button>}
          <p className="state-line" aria-live="polite">{announcement}</p>
        </div>
        <div className="jyd-bottom-nav-choices" role="group" aria-label="切换底部导航方案">
          {modes.map(item => <button key={item.id} type="button" aria-pressed={mode === item.id} onClick={() => switchMode(item.id)}>{item.label}</button>)}
        </div>
      </div>
      <p className="jyd-bottom-nav-note">依据参考视频可见封面与文字说明制作的交互概念，非原片逐帧复刻。</p>
    </section>
  );
}

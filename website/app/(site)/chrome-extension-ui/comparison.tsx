'use client';

import { useEffect, useRef, useState } from 'react';

const folders = ['设计参考', '稍后阅读', '项目资料'] as const;
type Variant = 'daisy' | 'preline' | 'svelte';

const variants: { id: Variant; name: string; stack: string; character: string }[] = [
  { id: 'daisy', name: 'daisyUI', stack: 'TAILWIND CSS', character: '轻快、饱满的控件' },
  { id: 'preline', name: 'Preline UI', stack: 'HTML + JAVASCRIPT', character: '紧凑、清晰的工具界面' },
  { id: 'svelte', name: 'shadcn-svelte + Bits UI', stack: 'SVELTE', character: '克制、细致的内容界面' },
];

function Popup({ id: variant, name, stack, character }: (typeof variants)[number]) {
  const [selected, setSelected] = useState<(typeof folders)[number]>(folders[0]);
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);

  function openMenu(index?: number) {
    setOpen(true);
    requestAnimationFrame(() => optionRefs.current[index ?? folders.indexOf(selected)]?.focus());
  }

  function choose(folder: (typeof folders)[number]) {
    setSelected(folder);
    setSaved(false);
    setOpen(false);
    requestAnimationFrame(() => trigger.current?.focus());
  }

  function onOptionKey(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === 'ArrowDown') next = (index + 1) % folders.length;
    else if (event.key === 'ArrowUp') next = (index - 1 + folders.length) % folders.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = folders.length - 1;
    else if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      requestAnimationFrame(() => trigger.current?.focus());
      return;
    } else return;
    event.preventDefault();
    optionRefs.current[next]?.focus();
  }

  return (
    <article className={`jyd-ext-card jyd-ext-${variant}`}>
      <div className="jyd-ext-card-head"><span className="jyd-ext-index">0{variants.findIndex(item => item.id === variant) + 1}</span><div><h2>{name}</h2><p>{character}</p></div><span className="jyd-ext-stack">{stack}</span></div>
      <div className="jyd-ext-stage">
        <div className="jyd-ext-popup" aria-label={`${name} 收藏页面弹窗样稿`}>
          <div className="jyd-ext-popup-head"><div className="jyd-ext-app-mark" aria-hidden="true">J</div><div><strong>网页收藏</strong><small>保存值得再看的内容</small></div><span className="jyd-ext-popup-close" aria-hidden="true">×</span></div>
          <div className="jyd-ext-popup-body">
            <span className="jyd-ext-field-caption">当前页面</span>
            <div className="jyd-ext-page-preview"><span className="jyd-ext-site-icon" aria-hidden="true">D</span><div><strong>给复杂项目留一条线索</strong><small>design.example.com/notes/field-guide</small></div></div>
            <div className="jyd-ext-select-wrap" ref={root} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
              <span className="jyd-ext-field-caption" id={`folder-label-${variant}`}>保存到</span>
              <button ref={trigger} type="button" className="jyd-ext-select-trigger" aria-labelledby={`folder-label-${variant} folder-value-${variant}`} aria-expanded={open} aria-controls={`folder-menu-${variant}`} aria-haspopup="listbox" onClick={() => open ? setOpen(false) : openMenu()} onKeyDown={event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); openMenu(event.key === 'ArrowUp' ? folders.length - 1 : 0); } }}><span id={`folder-value-${variant}`}>{selected}</span><span className="jyd-ext-chevron" aria-hidden="true" /></button>
              {open && <div id={`folder-menu-${variant}`} className="jyd-ext-select-menu" role="listbox" aria-labelledby={`folder-label-${variant}`}>
                {folders.map((folder, index) => <button key={folder} ref={element => { optionRefs.current[index] = element; }} type="button" role="option" aria-selected={selected === folder} tabIndex={-1} onClick={() => choose(folder)} onKeyDown={event => onOptionKey(event, index)}>{folder}<span aria-hidden="true">{selected === folder ? '✓' : ''}</span></button>)}
              </div>}
            </div>
            <button className="jyd-ext-save" type="button" onClick={() => setSaved(true)}>{saved ? '已收藏' : '收藏页面'}<span aria-hidden="true">{saved ? '✓' : '→'}</span></button>
            <p className="jyd-ext-feedback" role="status">{saved ? `已保存到「${selected}」` : '保存后可在收藏夹中找到'}</p>
          </div>
        </div>
      </div>
      <p className="jyd-ext-card-foot">{variant === 'daisy' ? '饱满的色块与圆角让主操作醒目。' : variant === 'preline' ? '以分隔线和清晰的字段标签组织内容。' : '用低饱和配色和留白突出页面本身。'}</p>
    </article>
  );
}

export default function Comparison() {
  return <section className="jyd-ext-comparison" aria-label="三种扩展弹窗 UI 对照"><div className="jyd-ext-compare-head"><span>同一任务 / 三套候选</span><span>点击分类选择器，查看展开态</span></div><div className="jyd-ext-grid">{variants.map(item => <Popup key={item.id} {...item} />)}</div></section>;
}

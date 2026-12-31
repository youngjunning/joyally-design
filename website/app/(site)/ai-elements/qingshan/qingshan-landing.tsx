'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

const fontPresets = [
  ['puhuiti', '阿里巴巴普惠体', '普惠体使用本机字库，未安装时显示系统字体。'],
  ['noto-sans', 'Noto Sans SC', null],
  ['jinkai-02', '仓耳今楷 02 W05', '今楷用于展示标题。未安装时依次回退到系统楷体和界面字体。'],
  ['system', '系统无衬线', null],
] as const;
type FontPreset = (typeof fontPresets)[number][0];
const fontStorageKey = 'joyally-design-qingshan-font';

function subscribeAppearance(onChange: () => void) {
  const site = document.querySelector('.jyd-site');
  if (!site) return () => {};
  const observer = new MutationObserver(onChange);
  observer.observe(site, { attributes: true, attributeFilter: ['data-mode'] });
  return () => observer.disconnect();
}

function readMode() {
  return document.querySelector('.jyd-site')?.getAttribute('data-mode') === 'dark' ? 'dark' : 'light';
}

function initialMode() {
  return 'light';
}

export default function QingshanLanding() {
  const mode = useSyncExternalStore(subscribeAppearance, readMode, initialMode);
  const [font, setFont] = useState<FontPreset>('puhuiti');
  const fontNote = fontPresets.find(([id]) => id === font)?.[2];

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(fontStorageKey);
      const preset = fontPresets.find(([id]) => id === saved);
      if (preset) setFont(preset[0]);
    } catch {
      // The default font stays available without storage.
    }
  }, []);

  function selectFont(id: FontPreset) {
    setFont(id);
    try { window.localStorage.setItem(fontStorageKey, id); } catch { /* Session only. */ }
  }

  return (
    <section className="qsc-sample" data-joyally-theme="qingshan-lake" data-mode={mode} data-font={font} aria-labelledby="qsc-title">
      <header className="qsc-bar">
        <h1 id="qsc-title">青山湖落地页示例</h1>
        <div className="qsc-font-picker">
          <div className="qsc-font-options" role="group" aria-label="示例字体" aria-describedby={fontNote ? 'qsc-font-note' : undefined}>
            {fontPresets.map(([id, label]) => (
              <button key={id} type="button" data-lake="nav-item" aria-pressed={id === font} onClick={() => selectFont(id)}>
                {label}
              </button>
            ))}
          </div>
          <p id="qsc-font-note" className="qsc-font-note">{fontNote}</p>
        </div>
      </header>
      <div className="qsc-intro">
        <div className="qsc-intro-copy">
          <h2>活动报名到底<br />几点截止？</h2>
          <p>一位游客在活动介绍和报名页看到了两个时间。</p>
        </div>
        <article className="qsc-case" data-lake="reading">
          <h3>两处页面记录</h3>
          <dl className="qsc-records"><div><dt>活动介绍</dt><dd>周五 18:00</dd></div><div><dt>报名页</dt><dd>周五 17:00</dd></div></dl>
          <p>下一步是核对主办方的原始通知。</p>
        </article>
      </div>
      <p className="qsc-demo-note">此案例使用模拟数据。</p>
    </section>
  );
}

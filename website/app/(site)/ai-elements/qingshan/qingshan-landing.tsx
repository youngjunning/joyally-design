'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { applyLakeFinish, useLakeAppearance, type LakeFinish } from '../../lake-appearance';
import { lakeFinishes } from '../../scene-theme';

const fontPresets = [
  ['puhuiti', '阿里巴巴普惠体', '普惠体使用本机字库，未安装时显示系统字体。'],
  ['jinkai-02', '仓耳今楷 02', '展示标题使用 W05。未安装时依次回退到系统楷体和界面字体。'],
] as const;
type FontPreset = (typeof fontPresets)[number][0];
const fontStorageKey = 'joyally-design-qingshan-font';

export default function QingshanLanding() {
  const { mode, finish } = useLakeAppearance();
  const [checked, setChecked] = useState(false);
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
    <section className="qsc-sample" data-joyally-theme="qingshan-lake" data-mode={mode} data-finish={finish} data-font={font} aria-labelledby="qsc-title">
      <header className="qsc-bar">
        <h1 id="qsc-title">青山湖落地页示例</h1>
        <div className="qsc-font-picker">
          <div className="qsc-font-options" role="group" aria-label="青山湖材质">
            {(Object.keys(lakeFinishes) as LakeFinish[]).map(id => (
              <button key={id} type="button" data-lake="nav-item" aria-pressed={id === finish} onClick={() => applyLakeFinish(id)}>
                {lakeFinishes[id]}
              </button>
            ))}
          </div>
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
          <p className="qsc-location">临安青山湖 · 徒步报名模拟</p>
          <h2>活动报名到底<br />几点截止？</h2>
          <p>活动介绍和报名页写了两个时间。<br />查一查主办方的通知，看看该以哪个为准。</p>
        </div>
        <article className="qsc-case" data-lake="panel">
          <div className="qsc-view">
            <img src="/references/qingshan-lake/research-02.jpg" alt="晨雾笼罩着青山湖，群山向湖心延伸" />
            <a data-lake="chrome" href="/references/qingshan-lake/README.md">CatOnMars · CC BY 4.0 <ArrowUpRight size={13}/></a>
          </div>
          <div className="qsc-evidence" data-lake="reading">
            <h3>两处页面记录</h3>
            <dl className="qsc-records">
              <div><dt>活动介绍</dt><dd>周五 18:00</dd></div>
              <div><dt>报名页</dt><dd>周五 17:00</dd></div>
            </dl>
            <button type="button" data-lake="action" aria-controls="qsc-notice" aria-expanded={checked} onClick={() => setChecked(!checked)}>
              {checked ? '收起通知' : '核对主办方通知'}
            </button>
            <div id="qsc-notice" hidden={!checked}>
              <h4>主办方通知 · 模拟原文</h4>
              <p>周五 17:00 停止接收报名，18:00 公布参加名单。</p>
              <strong>报名截止时间为周五 17:00</strong>
            </div>
          </div>
        </article>
      </div>
      <p className="qsc-demo-note">此案例使用模拟数据。</p>
    </section>
  );
}

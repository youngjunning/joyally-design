'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, CircleCheck, FileSearch, MountainSnow, SlidersHorizontal } from 'lucide-react';
import { applyLakeFinish, useLakeAppearance, type LakeFinish } from '../../lake-appearance';
import { lakeFinishes } from '../../scene-theme';

const fontPresets = [
  ['puhuiti', '阿里巴巴普惠体', '普惠体使用本机字库，未安装时显示系统字体。'],
  ['jinkai-02', '仓耳今楷 02', '展示标题使用 W05。未安装时依次回退到系统楷体和界面字体。'],
] as const;
type FontPreset = (typeof fontPresets)[number][0];
const fontStorageKey = 'joyally-design-qingshan-font';

const topics = [
  {
    title: '报名截止', question: ['活动报名', '几点截止？'],
    detail: '活动介绍和报名页相差一小时。查一查主办方的通知，确认最晚报名时间。',
    records: ['周五 18:00', '周五 17:00'], confirmed: 1,
    notice: '周五 17:00 停止接收报名，18:00 公布参加名单。',
    result: '报名截止时间为周五 17:00',
  },
  {
    title: '集合地点', question: ['徒步当天', '在哪集合？'],
    detail: '两个页面各写了一个地点。到达湖边后，先去哪儿签到？',
    records: ['游客中心', '湖畔码头'], confirmed: 0,
    notice: '请在游客中心签到，随后由领队带队前往湖畔码头。',
    result: '先到游客中心集合',
  },
  {
    title: '出发时间', question: ['周六早上', '几点出发？'],
    detail: '两处时间相差半小时。哪个是签到时间，哪个是出发时间？',
    records: ['早上 08:00', '早上 08:30'], confirmed: 1,
    notice: '周六 08:00 开始签到，08:30 全队准时出发。',
    result: '周六早上 08:30 出发',
  },
] as const;

export default function QingshanLanding() {
  const { mode, finish } = useLakeAppearance();
  const [topic, setTopic] = useState<(typeof topics)[number]>(topics[0]);
  const [checked, setChecked] = useState(false);
  const [ready, setReady] = useState(false);
  const action = useRef<HTMLButtonElement>(null);
  const [font, setFont] = useState<FontPreset>('puhuiti');
  const fontNote = fontPresets.find(([id]) => id === font)?.[2];

  useEffect(() => {
    setReady(true);
    try {
      const saved = window.localStorage.getItem(fontStorageKey);
      const preset = fontPresets.find(([id]) => id === saved);
      if (preset) setFont(preset[0]);
    } catch {
      // The default font stays available without storage.
    }
  }, []);

  useEffect(() => {
    const button = action.current;
    if (checked && button && button.getBoundingClientRect().bottom > window.innerHeight) {
      button.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }, [checked]);

  function selectFont(id: FontPreset) {
    setFont(id);
    try { window.localStorage.setItem(fontStorageKey, id); } catch { /* Session only. */ }
  }

  return (
    <section className="qsc-sample" data-joyally-theme="qingshan-lake" data-mode={mode} data-finish={finish} data-font={font} aria-labelledby="qsc-title">
      <header className="qsc-bar">
        <h1 id="qsc-title">青山湖落地页示例</h1>
        <details>
          <summary><SlidersHorizontal size={16} />外观设置<ChevronDown size={15} /></summary>
          <div className="qsc-font-picker">
            <div className="qsc-font-options" role="group" aria-label="青山湖材质">
              {(Object.keys(lakeFinishes) as LakeFinish[]).map(id => (
                <button key={id} disabled={!ready} type="button" data-lake="nav-item" aria-pressed={id === finish} onClick={() => applyLakeFinish(id)}>
                  {lakeFinishes[id]}
                </button>
              ))}
            </div>
            <div className="qsc-font-options" role="group" aria-label="示例字体" aria-describedby="qsc-font-note">
              {fontPresets.map(([id, label]) => (
                <button key={id} disabled={!ready} type="button" data-lake="nav-item" aria-pressed={id === font} onClick={() => selectFont(id)}>
                  {label}
                </button>
              ))}
            </div>
            <p id="qsc-font-note">{fontNote}</p>
          </div>
        </details>
      </header>
      <div data-lake-layout="landing">
        <img data-lake-scene="" src="/references/qingshan-lake/research-02.jpg" alt="晨雾笼罩着青山湖，群山向湖心延伸" fetchPriority="high" />
        <div data-lake-stage="" data-joyally-journey="">
          <div className="qsc-intro-copy">
            <p className="qsc-location" data-joyally-waive="eyebrow:地点和模拟声明适用于三项核对，不随问题切换"><MountainSnow size={23} strokeWidth={1.7} />临安青山湖 · 徒步报名模拟</p>
            <h2 data-joyally-step="claim">{topic.question[0]}<br />{topic.question[1]}</h2>
            <p>{topic.detail}</p>
          </div>
          <article className="qsc-case" data-lake="panel" aria-label="行前信息核对">
            <div className="qsc-topics" role="group" aria-label="核对项目">
              {topics.map(item => (
                <button key={item.title} disabled={!ready} type="button" data-lake="nav-item" aria-pressed={item === topic}
                  onClick={() => {
                    if (item === topic) return;
                    setChecked(false);
                    setTopic(item);
                  }}>
                  {item.title}
                </button>
              ))}
            </div>
            <div className="qsc-evidence" aria-live="polite" aria-atomic="true">
              <h3>两处页面记录</h3>
              <dl className="qsc-records" key={topic.title} data-joyally-step="proof">
                {topic.records.map((value, i) => (
                  <div key={value} data-confirmed={checked && i === topic.confirmed}>
                    <dt>{i === 0 ? '活动介绍' : '报名页'}</dt>
                    <dd>{value}{checked && i === topic.confirmed && <Check aria-label="与通知一致" size={18} />}</dd>
                  </div>
                ))}
              </dl>
              <div id="qsc-notice" hidden={!checked}>
                <strong><CircleCheck size={18} />{topic.result}</strong>
                <p>主办方通知 · 模拟原文</p>
                <blockquote>{topic.notice}</blockquote>
              </div>
            </div>
            <button ref={action} disabled={!ready} type="button" data-lake={checked ? 'secondary' : 'action'} data-joyally-step="action"
              aria-controls="qsc-notice" aria-expanded={checked} onClick={() => setChecked(!checked)}>
              {checked ? <><ChevronDown className="qsc-up" size={18} />收起通知</> : <><FileSearch size={18} />核对主办方通知</>}
            </button>
          </article>
        </div>
        <div className="qsc-credit">
          <a data-lake="chrome" href="/references/qingshan-lake/README.md">摄影 CatOnMars · CC BY 4.0 <ArrowUpRight size={13} /></a>
        </div>
      </div>
    </section>
  );
}

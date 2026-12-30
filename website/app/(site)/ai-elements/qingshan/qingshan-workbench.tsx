'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowRight, ChevronDown, PanelLeft, PanelsLeftBottom, FileText } from 'lucide-react';
import { Button } from '@/components/joyally/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/joyally/ui/tabs';
import { defaultLakeFinish } from '../../scene-theme';

const tasks = [
  { name: '活动报名截止时间', title: '活动报名截止时间有两种说法', status: '待复核',
    prompt: '两个页面相差一小时。请先和主办方确认统一的截止时间。',
    records: [['活动介绍', '周五 18:00'], ['报名页', '周五 17:00']] },
  { name: '集合地点', title: '出发前在哪里集合？', status: '待确认',
    prompt: '行前短信只写了码头。请确认是否需要补充入口位置。',
    records: [['活动介绍', '北码头东门'], ['行前短信', '北码头']] },
  { name: '儿童票使用范围', title: '儿童票的年龄限制已统一', status: '已核对',
    prompt: '购票页与现场公告的年龄范围一致。',
    records: [['购票页', '6 至 12 周岁'], ['现场公告', '6 至 12 周岁']] },
];

const layoutKey = 'joyally-design:lake-sidebar';

function subscribeAppearance(onChange: () => void) {
  const site = document.querySelector('.jyd-site');
  if (!site) return () => {};
  const observer = new MutationObserver(onChange);
  observer.observe(site, { attributes: true, attributeFilter: ['data-mode', 'data-finish'] });
  return () => observer.disconnect();
}

function readAppearance() {
  const site = document.querySelector<HTMLElement>('.jyd-site');
  return `${site?.dataset.mode ?? 'light'}/${site?.dataset.finish ?? defaultLakeFinish}`;
}

function initialAppearance() {
  return `light/${defaultLakeFinish}`;
}

export default function QingshanWorkbench() {
  const [stage, setStage] = useState('intro');
  const [layout, setLayout] = useState('docked');
  const [index, setIndex] = useState(0);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [saved, setSaved] = useState<Record<number, string>>({});
  const task = tasks[index];
  const note = notes[index] ?? '';
  const focusTask = useRef(false);
  const taskHeading = useRef<HTMLHeadingElement>(null);
  const [mode, finish] = useSyncExternalStore(subscribeAppearance, readAppearance, initialAppearance).split('/');

  useEffect(() => {
    try {
      if (localStorage.getItem(layoutKey) === 'floating') setLayout('floating');
    } catch { /* Session-only controls still work. */ }
  }, []);

  function changeLayout(value: string) {
    setLayout(value);
    try { localStorage.setItem(layoutKey, value); } catch { /* Optional preference. */ }
  }

  useEffect(() => {
    if (stage !== 'workbench' || !focusTask.current) return;
    const frame = requestAnimationFrame(() => {
      taskHeading.current?.focus();
      focusTask.current = false;
    });
    return () => cancelAnimationFrame(frame);
  }, [stage]);

  function openTask() {
    setIndex(0);
    focusTask.current = true;
    setStage('workbench');
  }

  return (
    <section className="qsc-sample" data-joyally-theme="qingshan-lake" data-mode={mode} data-finish={finish} aria-labelledby="qsc-title">
      <Tabs value={stage} onValueChange={setStage} className="qsc-stages">
        <header className="qsc-bar">
          <h1 id="qsc-title">青山湖案例与任务</h1>
          <TabsList className="qsc-stage-list" aria-label="工作阶段">
            <TabsTrigger value="intro">看案例</TabsTrigger>
            <TabsTrigger value="workbench">接续任务</TabsTrigger>
          </TabsList>
        </header>

        <TabsContent value="intro" className="qsc-intro">
          <div className="qsc-intro-copy">
            <h2>活动报名到底<br />几点截止？</h2>
            <p>一位游客在活动介绍和报名页看到了两个时间。</p>
            <Button type="button" data-lake="action" onClick={openTask}>查看复核任务 <ArrowRight size={16} aria-hidden="true" /></Button>
          </div>
          <article className="qsc-case" data-lake="reading">
            <h3>两处页面记录</h3>
            <dl className="qsc-records"><div><dt>活动介绍</dt><dd>周五 18:00</dd></div><div><dt>报名页</dt><dd>周五 17:00</dd></div></dl>
            <p>下一步是核对主办方的原始通知。</p>
          </article>
        </TabsContent>

        <TabsContent value="workbench" forceMount className="qsc-workbench">
          <div className="qsc-layout" role="group" aria-label="侧栏布局">
            <button type="button" data-lake="nav-item" aria-pressed={layout === 'docked'} onClick={() => changeLayout('docked')}><PanelLeft size={16} />贴边</button>
            <button type="button" data-lake="nav-item" aria-pressed={layout === 'floating'} onClick={() => changeLayout('floating')}><PanelsLeftBottom size={16} />悬浮</button>
          </div>
          <div className="qsc-desk" data-layout={layout}>
            <nav className="qsc-recent" data-lake="sidebar" data-layout={layout} aria-label="最近任务">
              <h2>最近任务</h2>
              {tasks.map((item, i) => (
                <button type="button" key={item.name} data-lake="nav-item" aria-current={index === i || undefined}
                  onClick={() => { setIndex(i); taskHeading.current?.focus(); }}>
                  <FileText size={18} aria-hidden="true" /><span>{item.name}</span><small>{item.status}</small>
                </button>
              ))}
            </nav>
            <article className="qsc-task" data-lake="reading" aria-labelledby="qsc-task-heading">
              <p className="qsc-status">{task.status}</p>
              <h2 id="qsc-task-heading" ref={taskHeading} tabIndex={-1}>{task.title}</h2>
              <p>{task.prompt}</p>
              <details key={task.name} className="qsc-evidence">
                <summary>查看两处页面记录 <ChevronDown size={16} aria-hidden="true" /></summary>
                <dl className="qsc-records">{task.records.map(([page, value]) => <div key={page}><dt>{page}</dt><dd>{value}</dd></div>)}</dl>
              </details>
              <div className="qsc-note" data-lake="composer">
                <textarea rows={2} aria-label="复核备注" placeholder="写下核对结果…" value={note}
                  onChange={event => setNotes({ ...notes, [index]: event.target.value })} />
                <span role="status">{saved[index] === note && '已暂存，刷新后清除'}</span>
                <Button type="button" variant="secondary" data-lake="secondary" disabled={note === (saved[index] ?? '')}
                  onClick={() => setNotes({ ...notes, [index]: saved[index] ?? '' })}>撤销修改</Button>
                <Button type="button" data-lake="action" disabled={!note.trim() || note === saved[index]}
                  onClick={() => setSaved({ ...saved, [index]: note })}>暂存备注</Button>
              </div>
            </article>
          </div>
        </TabsContent>
      </Tabs>
      <p className="qsc-demo-note">交互示例使用模拟数据。</p>
    </section>
  );
}

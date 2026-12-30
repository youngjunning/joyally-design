'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/joyally/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/joyally/ui/tabs';
import { defaultLakeFinish } from '../../scene-theme';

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
  const focusTask = useRef(false);
  const taskHeading = useRef<HTMLHeadingElement>(null);
  const [mode, finish] = useSyncExternalStore(subscribeAppearance, readAppearance, initialAppearance).split('/');

  useEffect(() => {
    if (stage !== 'workbench' || !focusTask.current) return;
    const frame = requestAnimationFrame(() => {
      taskHeading.current?.focus();
      focusTask.current = false;
    });
    return () => cancelAnimationFrame(frame);
  }, [stage]);

  function openTask() {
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
          <nav className="qsc-recent" data-lake="reading" aria-label="最近任务">
            <h2>最近任务</h2>
            <Button type="button" data-lake="selected" aria-current="true" onClick={() => taskHeading.current?.focus()}><strong>活动报名截止时间</strong><small>待复核</small></Button>
          </nav>
          <article className="qsc-task" data-lake="reading" aria-labelledby="qsc-task-heading">
            <h2 id="qsc-task-heading" ref={taskHeading} tabIndex={-1}>活动报名截止时间有两种说法</h2>
            <p className="qsc-status">待复核</p>
            <p>两个页面相差一小时。请先和主办方确认统一的截止时间。</p>
            <details className="qsc-evidence">
              <summary>查看两处页面记录 <ChevronDown size={16} aria-hidden="true" /></summary>
              <dl className="qsc-records"><div><dt>活动介绍</dt><dd>周五 18:00</dd></div><div><dt>报名页</dt><dd>周五 17:00</dd></div></dl>
            </details>
          </article>
        </TabsContent>
      </Tabs>
      <p className="qsc-demo-note">交互示例使用模拟数据。</p>
    </section>
  );
}

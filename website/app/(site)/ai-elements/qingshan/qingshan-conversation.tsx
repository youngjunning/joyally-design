'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { ArrowRight, ArrowUp, ChevronDown, Leaf } from 'lucide-react';
import { Button } from '@/components/joyally/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/joyally/ui/tabs';
import { Textarea } from '@/components/joyally/ui/textarea';
import { defaultLakeFinish } from '../../scene-theme';

const sample = '帮我核对活动介绍与报名页的截止时间。';
const prompts = [sample, '帮我检查入园须知的入口是否好找。', '帮我对照路线图与活动集合地点。'];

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

export default function QingshanConversation() {
  const [stage, setStage] = useState('conversation');
  const [draft, setDraft] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [selected, setSelected] = useState<'sample' | 'draft'>('sample');
  const [replacement, setReplacement] = useState('');
  const [focusTarget, setFocusTarget] = useState<'composer' | 'task' | null>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const taskHeading = useRef<HTMLHeadingElement>(null);
  const [mode, finish] = useSyncExternalStore(subscribeAppearance, readAppearance, initialAppearance).split('/');

  useEffect(() => {
    if (!focusTarget) return;
    const frame = requestAnimationFrame(() => {
      const target = focusTarget === 'composer' ? input.current : taskHeading.current;
      target?.focus();
      setFocusTarget(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [focusTarget, stage]);

  function openComposer() {
    setStage('conversation');
    setFocusTarget('composer');
  }

  function usePrompt(prompt: string) {
    const needsReplacement = draft.trim() !== '' && draft !== prompt;
    setReplacement(needsReplacement ? prompt : '');
    if (!needsReplacement) setDraft(prompt);
    openComposer();
  }

  function createDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const goal = draft.trim();
    if (!goal) return;
    setSubmitted(goal);
    setSelected('draft');
    setReplacement('');
    setStage('workbench');
    setFocusTarget('task');
  }

  return (
    <section className="qsc-sample" data-joyally-theme="qingshan-lake" data-mode={mode} data-finish={finish} aria-labelledby="qsc-title">
      <header className="qsc-label">
        <h1 id="qsc-title">青山湖对话工作台</h1>
        <span>交互示例 · 模拟数据</span>
      </header>
      <Tabs value={stage} onValueChange={setStage} className="qsc-stages">
        <div className="qsc-bar" data-lake="chrome">
          <TabsList className="qsc-stage-list" aria-label="工作阶段">
            <TabsTrigger value="intro">看案例</TabsTrigger>
            <TabsTrigger value="conversation">发起对话</TabsTrigger>
            <TabsTrigger value="workbench">接续任务</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="intro" className="qsc-intro qsc-landscape">
          <div className="qsc-intro-copy">
            <h2>把说不清的疑问，<br />变成可复核的发现。</h2>
            <p>从一个游客的问题开始，沿着使用路径比对信息，留下能逐条检查的线索。</p>
          </div>
          <article className="qsc-case" data-lake="reading">
            <h3>活动的报名截止时间一致吗？</h3>
            <ol className="qsc-path" aria-label="检查路径"><li>活动介绍</li><li>报名页</li><li>核对提示</li></ol>
            <p>活动介绍写周五 18:00 截止，报名页显示周五 17:00。下一步核对主办方的原始通知。</p>
          </article>
          <Button type="button" data-lake="action" onClick={() => usePrompt(sample)}>用这个案例发起对话 <ArrowRight size={16} aria-hidden="true" /></Button>
        </TabsContent>

        <TabsContent value="conversation" forceMount className="qsc-conversation qsc-landscape">
          <div className="qsc-composer-column">
            <div className="qsc-greeting">
              <span className="qsc-role" aria-hidden="true"><Leaf size={24} strokeWidth={1.5} /></span>
              <div><h2>今天想核对哪一步？</h2><p>说说遇到的问题，我帮你整理检查目标。</p></div>
            </div>
            <form className="qsc-composer" data-lake="reading" onSubmit={createDraft}>
              <label className="qsc-visually-hidden" htmlFor="qsc-goal">要核对的目标</label>
              <Textarea id="qsc-goal" ref={input} rows={3} value={draft} onChange={event => { setDraft(event.target.value); setReplacement(''); }} placeholder="例如：两处报名截止时间写得不一样……" />
              {replacement && <div className="qsc-replace">
                <span role="status">输入框已有目标。</span>
                <Button type="button" data-lake="secondary" onClick={() => { setDraft(replacement); setReplacement(''); setFocusTarget('composer'); }}>用示例替换</Button>
                <Button type="button" data-lake="secondary" onClick={() => { setReplacement(''); setFocusTarget('composer'); }}>保留当前目标</Button>
              </div>}
              <div className="qsc-composer-actions"><Button type="submit" data-lake="action" disabled={!draft.trim()}>建立任务草稿 <ArrowUp size={16} aria-hidden="true" /></Button></div>
            </form>
            <div className="qsc-prompts" aria-label="示例目标">
              {prompts.map(prompt => <Button type="button" data-lake="secondary" key={prompt} onClick={() => usePrompt(prompt)}>{prompt}</Button>)}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="workbench" forceMount className="qsc-workbench">
          <nav className="qsc-recent" data-lake="reading" aria-label="最近任务">
            <h2>最近任务</h2>
            {submitted && <Button type="button" aria-current={selected === 'draft' ? 'true' : undefined} onClick={() => setSelected('draft')} data-lake={selected === 'draft' ? 'selected' : 'secondary'}><strong>{submitted}</strong><small>草稿</small></Button>}
            <Button type="button" aria-current={selected === 'sample' ? 'true' : undefined} onClick={() => setSelected('sample')} data-lake={selected === 'sample' ? 'selected' : 'secondary'}><strong>活动报名截止时间</strong><small>待复核</small></Button>
          </nav>
          <article className="qsc-task" data-lake="reading" aria-labelledby="qsc-task-heading">
            <h2 id="qsc-task-heading" ref={taskHeading} tabIndex={-1}>{selected === 'draft' ? submitted : '活动报名截止时间有两种说法'}</h2>
            <p className="qsc-status">{selected === 'draft' ? '草稿 · 待确认范围' : '待复核'}</p>
            {selected === 'draft' ? <>
              <p>先确认要核对的入口、比较范围和预期结果。</p>
              <Button type="button" data-lake="action" onClick={openComposer}>继续编辑目标 <ArrowRight size={16} aria-hidden="true" /></Button>
            </> : <>
              <p>两个页面相差一小时。请先和主办方确认统一的截止时间。</p>
              <details className="qsc-evidence">
                <summary>查看两处页面记录 <ChevronDown size={16} aria-hidden="true" /></summary>
                <dl><div><dt>活动介绍</dt><dd>周五 18:00</dd></div><div><dt>报名页</dt><dd>周五 17:00</dd></div></dl>
              </details>
            </>}
          </article>
        </TabsContent>
      </Tabs>
    </section>
  );
}

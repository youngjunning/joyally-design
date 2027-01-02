'use client';

import { useState } from 'react';
import { Choice } from '@/components/joyally/choice';
import { ArrowRight, Check, Columns3, FileText, Inbox, Moon, PanelsLeftRight, RotateCcw } from 'lucide-react';

const views = [
  { name: '线索收件箱', icon: Inbox, question: '先处理哪条线索？', note: '左侧保留队列，右侧展开选中记录。逐条处理时不用来回翻页，但其他线索的证据收在列表里。' },
  { name: '证据对照台', icon: PanelsLeftRight, question: '这条建议有依据吗？', note: '把任务原文和改进建议放在同一行，方便逐句核对。一次只展开一条线索，适合复核有争议的判断。' },
  { name: '交接看板', icon: Columns3, question: '哪些建议还没交接？', note: '每列代表一个处理阶段。看列就能找到积压，点击卡片再读证据，适合换班时核对进度。' },
] as const;

const stages = ['待核对', '待交接', '已交接'] as const;
type Stage = typeof stages[number];

const clues = [
  { id: 'K-014', title: '补齐检索用的别名', topic: '知识检索', time: '21:18', source: '知识库检索记录',
    evidence: '小界用“换班”检索，未找到条目。改用“交接班”后，命中了同一份交接说明。',
    proposal: '给交接说明补一个“换班”别名，并用两个词分别检索一次。', stage: '待核对' },
  { id: 'K-015', title: '在重试前核对回执', topic: '任务执行', time: '21:46', source: '提交与回执记录',
    evidence: '第一次提交后回执延迟。小界再次提交时，前一笔操作的成功回执才到达。',
    proposal: '重试前先按任务编号检查回执。回执已到时，直接展示第一次提交的结果。', stage: '待核对' },
  { id: 'K-016', title: '保留摘要的来源段落', topic: '知识整理', time: '22:05', source: '文档摘要记录',
    evidence: '小界给出了结论和文档名。复核人需要重新搜索全文，才能找到支持结论的那一段。',
    proposal: '在摘要后附上段落标题和原句，交接时可从结论直接找到依据。', stage: '待交接' },
  { id: 'K-017', title: '把时间范围写进交接单', topic: '交接反馈', time: '22:32', source: '交接单回读记录',
    evidence: '接班者读到“昨日汇总”，需要追问是自然日还是过去 24 小时。小界随后补发了起止时间。',
    proposal: '在交接单中写明本地起止时间，让下一班可以按同一范围复查。', stage: '已交接' },
] as const;
type Clue = typeof clues[number];

function Evidence({ clue }: { clue: Clue }) {
  return <section className="koko-evidence">
    <h4><FileText size={15} aria-hidden="true" />任务记录</h4>
    <p>{clue.evidence}</p>
    <small>{clue.source} · {clue.time}</small>
  </section>;
}

function Suggestion({ clue }: { clue: Clue }) {
  return <section className="koko-suggestion"><h4>小可的改进建议</h4><p>{clue.proposal}</p></section>;
}

export default function ReviewWorkbench() {
  const [view, setView] = useState(0);
  const [selected, setSelected] = useState(0);
  const initialStages = () => clues.map(clue => clue.stage as Stage);
  const [progress, setProgress] = useState<Stage[]>(initialStages);
  const [message, setMessage] = useState('');
  const clue = clues[selected];
  const stage = progress[selected];

  function advance() {
    if (stage === '已交接') return;
    const next = stage === '待核对' ? '待交接' : '已交接';
    setProgress(previous => previous.map((value, index) => index === selected ? next : value));
    setMessage(clue.title + ' · ' + next);
  }

  function select(index: number) {
    setSelected(index);
    setMessage('');
  }

  function reset() {
    setSelected(0);
    setProgress(initialStages());
    setMessage('已恢复四条线索的初始状态。');
  }

  function selector() {
    return <label className="koko-select">当前线索
      <Choice label="当前线索" value={String(selected)} onChange={value=>select(Number(value))}
        items={clues.map((item,index)=>({id:String(index),label:item.id+' · '+item.title}))}/>
    </label>;
  }

  function itemButton(item: Clue, index: number) {
    return <button type="button" className="koko-item" key={item.id} aria-pressed={selected === index} onClick={() => select(index)}>
      <span className="koko-item-meta"><span>{item.id}</span><span>{item.topic}</span></span>
      <strong>{item.title}</strong>
      {view === 0 && <small>{progress[index]}</small>}
    </button>;
  }

  return <section className="koko-lab" aria-label="小可工作台布局演示">
    <div className="koko-views" role="group" aria-label="选择布局">
      {views.map(({ name, icon: Icon, question }, index) => <button type="button" key={name}
        aria-pressed={view === index} onClick={() => setView(index)}>
        <Icon size={20} strokeWidth={1.6} aria-hidden="true" /><span><strong>{name}</strong><small>{question}</small></span>
      </button>)}
    </div>
    <div className="koko-window">
      <header className="koko-bar">
        <span><Moon size={18} aria-hidden="true" /><strong>夜班工作台</strong></span>
        <small>虚构记录 · 本页模拟</small>
        <button type="button" onClick={reset}><RotateCcw size={14} aria-hidden="true" />重置演示</button>
      </header>
      <div className={'koko-body koko-view-' + view}>
        {view === 0 && <aside className="koko-queue" aria-label="本轮线索">
          <h3>本轮线索 <small>{clues.length}</small></h3>
          <div className="koko-list">{clues.map(itemButton)}</div>
        </aside>}
        {view === 1 && selector()}
        {view === 2 && <div className="koko-board">
          {stages.map(column => {
            const members = clues.map((item, index) => ({ item, index })).filter(({ index }) => progress[index] === column);
            return <section key={column} aria-label={column}><h3>{column} <small>{members.length}</small></h3>
              {members.length ? members.map(({ item, index }) => itemButton(item, index)) : <p className="koko-empty">暂无此阶段线索</p>}
            </section>;
          })}
        </div>}
        <article className="koko-detail" aria-label="选中线索详情">
          <div className="koko-detail-meta"><span>{clue.id} / {clue.topic}</span><b>{stage}</b></div>
          <h2>{clue.title}</h2>
          <div className="koko-papers"><Evidence clue={clue} /><Suggestion clue={clue} /></div>
          <div className="koko-action">
            <button type="button" onClick={advance} aria-disabled={stage === '已交接'}>
              {stage === '已交接' && <Check size={16} aria-hidden="true" />}
              {stage === '已交接' ? '已放入小界的模拟交接单' : stage === '待核对' ? '确认线索' : '模拟交接给小界'}
              {stage !== '已交接' && <ArrowRight size={15} aria-hidden="true" />}
            </button>
          </div>
        </article>
      </div>
    </div>
    <aside className="koko-insight" aria-label="布局取舍"><strong>{views[view].name}的取舍</strong><p>{views[view].note}</p></aside>
    <p className="koko-announcement" role="status">{message}</p>
  </section>;
}

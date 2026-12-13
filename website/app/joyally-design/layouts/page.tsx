import type { Metadata } from 'next';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { studies } from '../workbench-layouts/demos';
import ReviewWorkbench from './review-workbench';
import './layouts.css';

export const metadata: Metadata = {
  title: '小可工作台的十种布局 · Joyally Design',
  description: '用小可的检索复核、知识维护与任务交接，比较十种工作台布局。每种布局都有独立示例。',
};

const prototypes = [
  { id: 'thinShell', title: '薄壳工作台', scene: '和小可复盘一次漏检，在侧边展开查询证据，继续读原会话。' },
  { id: 'workspace', title: '分场景工作区', scene: '从检索复核会话切到方法库，再去治理空间找待复核的记录。' },
  { id: 'objectDesktop', title: '对象桌面', scene: '从交接条目 K-014 出发，沿关联对象找到查询会话和评测方法。' },
  { id: 'taskInbox', title: '任务收件箱', scene: '早班接手小可的队列，先挑待复核的别名问题，再看运行中的任务。' },
  { id: 'flowMap', title: '任务关系地图', scene: '沿着检索任务追到评测方法、运行快照和建议，核对每一步的依据。' },
];

const studyScenes: Record<(typeof studies)[number]['id'], string> = {
  overview: '一眼看完小可的任务量、运行趋势和最近几次检索复核。',
  team: '把小组的评测负载与个人交接日程并排看，安排白班复核。',
  commerce: '从评测量的变化读到每种方法的调用次数、成本和完成率。',
  operations: '对照运行趋势和任务明细，同时留意右侧新到的复核请求。',
  analysis: '沿流向图追踪评测记录的去向，用右栏对照时间、执行方式和类别。',
};

type Entry = { id: string; title: string; scene: string; href: string };

function Gallery({ id, title, entries, action }: { id: string; title: string; entries: Entry[]; action: string }) {
  return (
    <section className="koko-collection" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <div className="koko-cards">
        {entries.map(item => (
          <a className="koko-card" href={item.href} key={item.id}>
            <div className="koko-preview"><img src={`/previews/${item.id}.jpg`} alt="" loading="lazy" width="720" height="405" /></div>
            <div className="koko-caption">
              <h3>{item.title}</h3><p>{item.scene}</p>
              <span>{action}<ArrowRight size={15} aria-hidden="true" /></span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function LayoutsPage() {
  return (
    <main id="main" className="koko-study">
      <div className="koko-wrap">
        <header className="koko-intro">
          <div>
            <p className="koko-context">布局案例 <span>/</span> 数字员工工作台</p>
            <h1>小可工作台的十种布局</h1>
            <p className="koko-lead">小可复核小界的任务记录，把改进建议交给下一班。打开五个交互原型，试试同一项工作怎样展开；再看五个工作台样例怎样安排图表、队列和明细。</p>
          </div>
          <a className="koko-profile" href="/joyally-design/xiaoke-platform/index.html">
            <img src="/joyally-design/xiaoke-platform/mark.svg" width="48" height="48" alt="" />
            <span><strong>认识小可</strong><small>数字员工自进化平台</small></span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </header>
        <nav className="koko-jumps" aria-label="布局目录">
          <a href="#prototypes">交互原型</a><a href="#structures">工作台结构</a><a href="#night-review">夜间复盘对照</a>
        </nav>
        <Gallery id="prototypes" title="五种交互原型" action="打开原型" entries={prototypes.map(item => ({ ...item, href: `/samples/${item.id}.html` }))} />
        <Gallery id="structures" title="五种工作台结构" action="查看样例与拆解" entries={studies.map(item => ({ ...item, scene: studyScenes[item.id], href: `/joyally-design/workbench-layouts/${item.id}/` }))} />
        <section className="koko-collection" aria-labelledby="night-review">
          <h2 id="night-review">小可的夜间复盘</h2>
          <p className="koko-lead">选中一条线索，再切换收件箱、证据对照台和交接看板，看看哪些信息会留在眼前。</p>
          <ReviewWorkbench />
        </section>
      </div>
    </main>
  );
}

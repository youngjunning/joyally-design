import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import ReviewWorkbench from './review-workbench';
import './layouts.css';

export const metadata: Metadata = {
  title: '小可的夜间复盘 · 布局案例 · Joyally Design',
  description: '用同一批小可评测线索，体验收件箱、证据对照台和交接看板三种工作台布局。',
};

export default function LayoutsPage() {
  return (
    <main id="main" className="koko-study">
      <div className="koko-wrap">
        <header className="koko-intro">
          <div>
            <p className="koko-context">布局案例 <span>/</span> 数字员工工作台</p>
            <h1>小可的夜间复盘</h1>
            <p className="koko-lead">小可从小界的任务记录里找出改进线索。用同一批线索试三种布局，看哪一种方便挑任务、核对证据，或接手下一班。</p>
          </div>
          <a className="koko-profile" href="/joyally-design/xiaoke-platform/index.html">
            <img src="/joyally-design/xiaoke-platform/mark.svg" width="48" height="48" alt="" />
            <span><strong>认识小可</strong><small>数字员工自进化平台</small></span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </header>
        <ReviewWorkbench />
        <a className="koko-archive" href="/joyally-design/workbench-layouts/">浏览往期布局参考 →</a>
      </div>
    </main>
  );
}

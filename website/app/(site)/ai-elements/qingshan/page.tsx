import type { Metadata } from 'next';
import QingshanWorkbench from './qingshan-workbench';
import './qingshan-workbench.css';

export const metadata: Metadata = {
  title: '青山湖案例与任务 · Joyally Design',
  description: '用同一个场景体验案例介绍与任务接续。',
};

export default function QingshanWorkbenchPage() {
  return <main id="main">
    <QingshanWorkbench />
  </main>;
}

import type { Metadata } from 'next';
import QingshanConversation from './qingshan-conversation';
import './qingshan-conversation.css';

export const metadata: Metadata = {
  title: '青山湖对话工作台 · Joyally Design',
  description: '用同一个场景体验案例入口、对话输入与任务接续。',
};

export default function QingshanConversationPage() {
  return <main id="main" className="qsc-page jyd-wrap">
    <QingshanConversation />
  </main>;
}

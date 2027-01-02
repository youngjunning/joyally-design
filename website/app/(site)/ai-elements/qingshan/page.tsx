import type { Metadata } from 'next';
import '../../../../../assets/qingshan-fonts.css';
import '../../../../../assets/qingshan-landing.css';
import QingshanLanding from './qingshan-landing';
import './qingshan-landing.css';

export const metadata: Metadata = {
  title: '青山湖落地页示例 · Joyally Design',
  description: '用活动报名案例展示青山湖主题的落地页布局。',
};

export default function QingshanLandingPage() {
  return <main id="main">
    <QingshanLanding />
  </main>;
}

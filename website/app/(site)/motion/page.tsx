import type { Metadata } from 'next';
import MotionPreview, { RoutePreview } from './preview';
import BottomNavigationDemo from './bottom-navigation-demo';
import BottomTabSelection from './bottom-tab-selection';
import PointerHoverLab from './pointer-hover-lab';
import ShapePhysics from '@/components/joyally/shape-physics';
import './motion.css';

export const metadata: Metadata = { title: 'Motion · Joyally Design' };

export default function MotionPage() {
  return (
    <main id="main" className="jyd-doc-page">
      <div className="jyd-wrap">
        <header className="jyd-page-head"><h1>Motion</h1><p>查看操作反馈与物理动效，体验暂停、拖拽和减少动态效果时的状态。</p></header>
        <RoutePreview />
        <MotionPreview />
        <BottomNavigationDemo />
        <BottomTabSelection />
        <PointerHoverLab />
        <ShapePhysics />
      </div>
    </main>
  );
}

import type { Metadata } from 'next';
import { defaultLakeFinish } from './scene-theme';
import Navigation, { StudioFooter } from './navigation';
import { NavigationWaitProvider } from './navigation-wait';
import './site.css';
import './dark.css';
import './design-refresh.css';
import './scene-themes.css';
import './alpine-snow.css';
import './space.css';
import './hand-drawn.css';
import './scene-layouts.css';
import './quiet-plain.css';
import './fashion-tweed.css';
import './british-heritage.css';
import './editorial-themes.css';
import './appearance-transition.css';
import './foundations/foundations.css';
import './materials/materials.css';
import '../../../assets/qingshan-lake.css';
import '../../../assets/qingshan-fonts.css';
import '../../../assets/openmono.css';
import './qingshan.css';
import './pencil-draft.css';
import './studio.css';
import './loading-scene.css';

export const metadata: Metadata = {
  title: 'Joyally Design · AI 设计工具箱',
  description: 'Joyally Design 的视觉语言、组件状态、设计方法、应用广场与使用示例。',
};

export default function JoyallyDesignLayout({ children }: { children: React.ReactNode }) {
  return <div className="jyd-site" data-mode="light" data-scene="sparse-grove" data-finish={defaultLakeFinish}>
    <a className="jyd-skip" href="#main">跳到正文</a>
    <NavigationWaitProvider>
      <Navigation />
      {children}
      <StudioFooter />
    </NavigationWaitProvider>
  </div>;
}

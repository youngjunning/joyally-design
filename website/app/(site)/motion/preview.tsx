'use client';

import { useState } from 'react';
import MusicRail from '@/components/music/music-rail';
import { LoadingScene } from '../loading-scene';
import { Button } from '@/components/joyally/ui/button';

export function RoutePreview() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="jyd-motion-example" id="route-loading" aria-labelledby="route-preview-heading">
      <div className="jyd-motion-stage" id="route-preview" data-paused={paused}>
        <LoadingScene label="正在打开主题画册" preview />
      </div>
      <div className="jyd-motion-copy">
        <h2 id="route-preview-heading">页面切换</h2>
        <p>导航留在原位，正文区展示目标页面的名称。青山湖用船影和水纹提示等待，切换其他主题可以看到花瓣转动。内容一到，动效就结束。</p>
        <Button type="button" variant="outline" className="jyd-button jyd-button-quiet" aria-controls="route-preview" onClick={() => setPaused(!paused)}>
          {paused ? '继续播放' : '暂停动效'}
        </Button>
        <p className="route-static-note">已跟随系统设置，显示静态画面。</p>
      </div>
    </section>
  );
}

export default function MotionPreview() {
  const [active, setActive] = useState(false);

  return (
    <section className="jyd-motion-example" aria-labelledby="motion-rail">
      <div className="jyd-motion-stage"><MusicRail active={active} /></div>
      <div className="jyd-motion-copy">
        <h2 id="motion-rail">音乐播放边栏</h2>
        <p>生产接入读取实时频谱：底部为低频、顶部为高频，以对数频段显示各自能量；整体光晕只跟随平均能量，不制造额外节奏。这里展示同一组件的录音响度回退，浮层不接收点击，窄屏时移到页面底部。开启减少动态效果时显示静态刻度。</p>
        <Button type="button" variant="outline" className="jyd-button jyd-button-quiet" onClick={() => setActive(!active)}>{active ? '暂停预览' : '预览动效'}</Button>
      </div>
    </section>
  );
}

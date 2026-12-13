'use client';

import { useState } from 'react';
import MusicRail from '@/components/music/music-rail';
import { Button } from '@/components/joyally/ui/button';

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

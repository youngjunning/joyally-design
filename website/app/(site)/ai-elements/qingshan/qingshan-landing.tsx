'use client';

import { useSyncExternalStore } from 'react';

function subscribeAppearance(onChange: () => void) {
  const site = document.querySelector('.jyd-site');
  if (!site) return () => {};
  const observer = new MutationObserver(onChange);
  observer.observe(site, { attributes: true, attributeFilter: ['data-mode'] });
  return () => observer.disconnect();
}

function readMode() {
  return document.querySelector('.jyd-site')?.getAttribute('data-mode') === 'dark' ? 'dark' : 'light';
}

function initialMode() {
  return 'light';
}

export default function QingshanLanding() {
  const mode = useSyncExternalStore(subscribeAppearance, readMode, initialMode);

  return (
    <section className="qsc-sample" data-joyally-theme="qingshan-lake" data-mode={mode} aria-labelledby="qsc-title">
      <header className="qsc-bar"><h1 id="qsc-title">青山湖落地页示例</h1></header>
      <div className="qsc-intro">
        <div className="qsc-intro-copy">
          <h2>活动报名到底<br />几点截止？</h2>
          <p>一位游客在活动介绍和报名页看到了两个时间。</p>
        </div>
        <article className="qsc-case" data-lake="reading">
          <h3>两处页面记录</h3>
          <dl className="qsc-records"><div><dt>活动介绍</dt><dd>周五 18:00</dd></div><div><dt>报名页</dt><dd>周五 17:00</dd></div></dl>
          <p>下一步是核对主办方的原始通知。</p>
        </article>
      </div>
      <p className="qsc-demo-note">此案例使用模拟数据。</p>
    </section>
  );
}

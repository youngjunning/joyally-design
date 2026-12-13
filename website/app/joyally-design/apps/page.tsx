import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import './apps.css';

export const metadata: Metadata = {
  title: '应用广场 · Joyally Design',
  description: '体验 Joyally Design 完成的应用与原型，包括日日有数、小可产品原型，与工作台布局。',
};

export default function AppsPage() {
  return <main id="main" className="jyd-doc-page jyd-apps-page">
    <div className="jyd-wrap">
      <header className="jyd-page-head">
        <span className="jyd-overline">APPLICATIONS / 应用广场</span>
        <h1>看看设计，<em>如何用起来。</em></h1>
        <p>这里收录可以亲手操作的应用与原型。记下一笔收支，体验小可，并比较平台视觉与应用界面。</p>
      </header>

      <section className="jyd-app-feature" aria-labelledby="jyd-ledger-title">
        <div className="jyd-app-feature-copy">
          <span className="jyd-app-eyebrow">01 / 可交互应用 · H5</span>
          <span className="jyd-app-icon" aria-hidden="true">日</span>
          <h2 id="jyd-ledger-title">日日有数</h2>
          <p className="jyd-app-lead">把每天的收支记下来，月底回看时心里更有数。</p>
          <dl className="jyd-app-details">
            <div><dt>记录</dt><dd>收入、支出、分类、备注与日期</dd></div>
            <div><dt>回看</dt><dd>月度统计、搜索、预算与 CSV 导出</dd></div>
            <div><dt>整理</dt><dd>编辑、删除与撤销</dd></div>
          </dl>
          <a className="jyd-button jyd-button-primary" href="/joyally-design/apps/ledger-h5/index.html" target="_blank" rel="noreferrer">打开应用 <span aria-hidden="true">↗</span></a>
          <p className="jyd-app-fineprint">首次打开有可清除的虚构演示账单。新增记录只保存在当前浏览器。</p>
        </div>
        <a className="jyd-app-preview" href="/joyally-design/apps/ledger-h5/index.html" target="_blank" rel="noreferrer" aria-label="打开日日有数记账应用">
          <span className="jyd-app-preview-label">LIVE APP / 点击体验</span>
          <span className="jyd-app-device"><Image src="/joyally-design/apps/ledger-h5/cover-mobile.png" width={390} height={844} alt="日日有数记账应用的手机界面" priority unoptimized /></span>
        </a>
      </section>

      <section className="jyd-koko-feature" aria-labelledby="jyd-koko-title">
        <div className="jyd-koko-copy">
          <span className="jyd-koko-eyebrow">02 / 可交互产品原型 · WEB</span>
          <Image src="/joyally-design/xiaoke-platform/mark.svg" width={58} height={58} alt="" unoptimized className="jyd-koko-mark" />
          <h2 id="jyd-koko-title">小可</h2>
          <p className="jyd-koko-position">数字员工自进化平台</p>
          <p className="jyd-koko-lead">集中查看小界任务评测、待处理改进和送达反馈。知识库保存有出处的经验，帮助下一轮判断。</p>
          <div className="jyd-koko-capabilities"><span>知识库</span><span>自进化</span><span>评测</span></div>
          <a className="jyd-koko-action" href="/joyally-design/xiaoke-platform/index.html" target="_blank" rel="noreferrer">查看小可平台设计 <span aria-hidden="true">↗</span></a>
          <Link className="jyd-koko-landing-link" href="/joyally-design/xiaoke-platform/index.html#mission">了解小可的平台使命 <span aria-hidden="true">→</span></Link>
          <p className="jyd-koko-fineprint">公开示例展示平台定位、标识与界面构图。</p>
        </div>
        <a className="jyd-koko-preview" href="/joyally-design/xiaoke-platform/index.html" target="_blank" rel="noreferrer" aria-label="打开小可平台形象示例">
          <span className="jyd-koko-preview-label">KOKO / 产品原型</span>
          <span className="jyd-koko-window" aria-hidden="true"><span className="jyd-koko-window-side"><b>小可</b><i>产品原型</i><i>评测</i><i>自进化</i><i>知识库</i></span><span className="jyd-koko-window-main"><small>小可 / 产品原型</small><strong>产品原型</strong><span className="jyd-koko-window-cards"><span>任务记录<br /><b>28</b></span><span>改进线索<br /><b>3</b></span><span>小界已收到<br /><b>1</b></span></span><span className="jyd-koko-window-review"><b>夜间任务评测</b><small>RUN-DEMO-1126 · 演示完成</small><em>查看评测详情 →</em></span></span></span>
        </a>
      </section>



      <div className="jyd-app-end"><span>想看小可的工作台怎样布局？</span><Link href="/joyally-design/layouts">浏览十种工作台布局 <span aria-hidden="true">→</span></Link></div>
    </div>
  </main>;
}

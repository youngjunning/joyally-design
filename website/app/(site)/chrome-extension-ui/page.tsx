import type { Metadata } from 'next';
import Link from 'next/link';
import Comparison from './comparison';
import './styles.css';

export const metadata: Metadata = {
  title: 'Chrome 扩展 UI 三方案对照 · Joyally Design',
  description: '用同一条网页收藏任务，对照 daisyUI、Preline UI 和 shadcn-svelte + Bits UI 的扩展弹窗界面。',
};

export default function ChromeExtensionUiPage() {
  return (
    <main id="main" className="jyd-ext-page">
      <div className="jyd-wrap">
        <header className="jyd-ext-head">
          <div className="jyd-ext-breadcrumb"><Link href="/apps/#extension">应用广场</Link><span aria-hidden="true">/</span>Chrome 扩展</div>
          <span className="jyd-overline">CHROME EXTENSION / UI STUDY</span>
          <h1>同一件事，三种界面</h1>
          <p>以「收藏当前页」为共同任务。三栏使用相同的页面、分类和操作；点开分类、切换选项并保存，比较信息层级和操作反馈。</p>
          <div className="jyd-ext-contract" role="note">
            <strong>对照范围</strong>
            <span>这是运行在本站的视觉与交互样稿，分别呈现三套候选的设计方向。尚未接入各库组件，也不代表 Chrome 扩展安装包的验收结果。</span>
          </div>
        </header>

        <Comparison />

        <section className="jyd-ext-notes" aria-labelledby="jyd-ext-notes-title">
          <div><span className="jyd-overline">HOW TO CHOOSE</span><h2 id="jyd-ext-notes-title">选型时再核对实现约束</h2></div>
          <div className="jyd-ext-note-grid">
            <article><h3>daisyUI</h3><p>适合已有 Tailwind、希望轻量组装的扩展。实际落地时应检查选择器展开层，避免只给原生 select 的收起态换皮。</p><a href="https://daisyui.com/" target="_blank" rel="noreferrer">查看官方文档 ↗</a></article>
            <article><h3>Preline UI</h3><p>适合静态 HTML 或少量原生 JavaScript 的扩展。实际落地时需核对交互插件初始化、打包内容及许可边界。</p><a href="https://preline.co/" target="_blank" rel="noreferrer">查看官方文档 ↗</a></article>
            <article><h3>shadcn-svelte + Bits UI</h3><p>适合采用 Svelte、愿意维护组件源码的扩展。实际落地时需检查弹出层、焦点和键盘行为在 popup 内是否正常。</p><div className="jyd-ext-note-links"><a href="https://www.shadcn-svelte.com/" target="_blank" rel="noreferrer">shadcn-svelte ↗</a><a href="https://www.bits-ui.com/" target="_blank" rel="noreferrer">Bits UI ↗</a></div></article>
          </div>
        </section>
      </div>
    </main>
  );
}

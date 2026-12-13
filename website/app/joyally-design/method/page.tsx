import Link from 'next/link';

const steps = [
  { number: '01', title: '认识任务', detail: '确认读者、对象、内容、设备和约束。看见真实界面与使用路径，找出主要决策。', output: '任务与信息层级' },
  { number: '02', title: '确定结构', detail: '按页面类型选择骨架。新页面先做代表性画面；存量页面先定位共同变量与流程问题。', output: '页面骨架与组件状态' },
  { number: '03', title: '制作与打磨', detail: '把视觉语言落到 tokens、内容、组件与操作反馈。比较方案时固定事实与品牌语义。', output: '可运行的代表性页面' },
  { number: '04', title: '真实验收', detail: '在桌面、窄屏与关键状态中看画面、走操作；核对键盘、错误恢复与减少动态效果。', output: '截图、问题与修正' },
  { number: '05', title: '沉淀与扩展', detail: '将确认过的规则写入项目规范，后续页面复用语义变量和组件，再核对跨页面一致性。', output: '可维护的设计规范' },
];

const scopes = [
  { title: '品牌与内容页面', text: '先让内容和主张成为画面主角；首屏骨架贯穿整页。', tag: 'LANDING / CONTENT' },
  { title: '产品工作台', text: '以对象、判断字段、动作与反馈组织密度，保留连续操作的上下文。', tag: 'WORKSPACE' },
  { title: '已有产品升级', text: '从真实任务出发，修共享规则和流程根因，再处理局部视觉。', tag: 'EXISTING PRODUCT' },
  { title: '跨平台界面', text: '共享语义与状态契约，同时服从 Web、macOS、iOS、Android 的原生交互。', tag: 'MULTI PLATFORM' },
];

const capabilities = [
  ['方向探索', '在同一品牌语义下比较结构、密度、图像与信息顺序。'],
  ['内容与工作台', '分别处理浏览对象和高频操作对象的页面骨架。'],
  ['存量改造', '从真实任务与共享来源定位问题，保留已确认的身份。'],
  ['组件与状态', '在真实尺寸中打磨操作、输入、反馈和恢复路径。'],
  ['素材与动效', '决定图像承担的职责，以动效解释反馈和空间变化。'],
  ['截图与评审', '桌面、窄屏及关键状态取证，分开检查视觉与操作。'],
  ['规范与铺开', '从代表页提炼 tokens、组件和样板页，再扩展到多页。'],
  ['报告与交互图表', '生成可离线阅读的 HTML 报告、演示和可缩放、可探索的交互图表。'],
  ['质量与健壮性', '核对中文长文、权限、慢请求、无障碍和可复现问题。'],
];

export default function MethodPage() {
  return <main id="main" className="jyd-doc-page"><div className="jyd-wrap">
    <div className="jyd-page-head"><span className="jyd-overline">METHOD / 设计方法</span><h1>从判断开始，<br /><em>以画面验证。</em></h1><p>Joyally Design 是一套跨平台工作方法。它连接任务理解、结构、视觉、状态与验收，而不是一份固定的页面模板。</p></div>
    <section className="jyd-doc-section"><div className="jyd-section-head"><div><span className="jyd-overline">PROCESS</span><h2>五步走到可交付</h2></div></div><div className="jyd-step-list">{steps.map(step => <article key={step.number}><span className="jyd-step-num">{step.number}</span><div><h3>{step.title}</h3><p>{step.detail}</p></div><small>{step.output}</small></article>)}</div></section>
    <section className="jyd-doc-section"><div className="jyd-section-head"><div><span className="jyd-overline">WHERE IT WORKS</span><h2>同一方法，不同密度</h2></div></div><div className="jyd-scope-grid">{scopes.map(scope => <article key={scope.title}><span>{scope.tag}</span><h3>{scope.title}</h3><p>{scope.text}</p></article>)}</div></section>
    <section className="jyd-doc-section"><div className="jyd-section-head"><div><span className="jyd-overline">FULL PRACTICE</span><h2>覆盖完整的设计过程</h2></div><p>按任务选择需要的能力，最终回到同一套视觉语言、语义变量和验收标准。</p></div><div className="jyd-capability-grid">{capabilities.map(([title, description], index) => <article key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></section>
    <section className="jyd-source"><div><span className="jyd-overline">USE THE SKILL</span><h2>把设计方法带进项目</h2><p>安装公开 Joyally Design Skill 后，以产品目标、平台和当前界面为输入，让设计语言随项目落地。</p><code>npx skills add youngjunning/joyally-design -g</code></div><a className="jyd-button jyd-button-quiet" href="https://github.com/youngjunning/joyally-design" target="_blank" rel="noreferrer">查看源码 ↗</a></section>
    <div className="jyd-doc-end"><span>下一步</span><h2>选一个任务试一遍。</h2><Link className="jyd-button jyd-button-primary" href="/joyally-design/examples">查看使用示例 <span aria-hidden="true">→</span></Link></div>
  </div></main>;
}

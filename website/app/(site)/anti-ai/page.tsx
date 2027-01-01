import type { Metadata } from 'next';
import Link from 'next/link';
import { Bookmark, BookOpen, CornerDownLeft, Layers, Search } from 'lucide-react';
import './anti-ai.css';

export const metadata: Metadata = {
  title: '去 AI 味 · Joyally Design',
  description: '从任务、内容、结构、交互与视觉检查模板感：四处画面精修、七类常见问题及场景细则。',
};

const workflow = [
  { number: '01', title: '先定方向', detail: '写清谁在用、要处理什么、首屏先看什么，以及品牌、组件和设备约束；选一个有产品依据的视觉方向。' },
  { number: '02', title: '带着约束生成', detail: '把方向与界面需求一起交给 Codex，让容器、装饰和文案各有职责；先完成一个方向的首屏。' },
  { number: '03', title: '对照画面复核', detail: '保持同一内容与视口，检查下方七类问题及场景细则；发现问题后按内容、结构、交互、视觉的顺序修正。' },
];

const craftPasses = [
  { number: '01', title: '间距与对齐', detail: '同级内容检查边界、基线和间距关系；有主次权重时保留有理由的不等宽。' },
  { number: '02', title: '视觉降噪', detail: '彩色外框、光效和阴影逐一说明职责；保留品牌、状态和焦点所需的强调。' },
  { number: '03', title: '图标与图表', detail: '功能图标要能识别；图表保留真实点位、单位、图例和异常，装饰不改变数据含义。' },
  { number: '04', title: '字体与文案', detail: '口号改成对象和动作；金额、时间与指标检查位数、单位、对齐及更新时的跳动。' },
];

const checks = [
  {
    number: '01',
    title: '任务焦点错位',
    problem: '最大、最亮的区域只展示一个数字，真正要判断的对象和下一步被推到下方。',
    action: '先排对象、依据与动作，再决定哪个数字值得放大。',
    example: '工单页把“累计 128 条”缩为辅助信息，让待处理原因和处理入口进入首屏。',
  },
  {
    number: '02',
    title: '重复容器',
    problem: '卡片套卡片、同一标题反复出现，连续内容被拆成许多边框。',
    action: '独立入口才用卡片；连续日志和表格用分组、行与留白。',
    example: '“运行日志”里不再套“本次日志”和逐条小卡片，改为一个区域里的时间分组。',
  },
  {
    number: '03',
    title: '无语义强调线',
    problem: '横线或竖线从局部控件旁突兀伸出，或在同级分组中重复出现，却不表达完整边界、状态或当前位置。',
    action: '每条线先说明它分隔或标记什么；说不清就用间距、对齐或文字状态，必要分隔线只落在共同容器边界上。',
    example: '按钮后的开放说明不用一条延伸到容器末端的横线；当前步骤可以保留有标签的短侧线。',
  },
  {
    number: '04',
    title: '通用样式误套场景',
    problem: '组件库默认皮肤或社交主页、营销首屏的结构，被直接套在操作工作区。',
    action: '以产品既有品牌、真实对象和任务路径决定版式与组件。',
    example: '处置工作台先呈现对象状态、异常依据和操作，而非大头像与欢迎语。',
  },
  {
    number: '05',
    title: '解释性文案占据版面',
    problem: '英文小标签、标题和说明反复解释同一件事，挤走了真正要看的对象。',
    action: '删去不影响理解的重复说明；必要的操作提示放在使用它的位置。',
    example: '“数据总览中心 · 全方位监控平台运行状态”改为直接展示“今日请求量”与依据。',
  },
  {
    number: '06',
    title: '空泛文案与整齐假数据',
    problem: '每行都叫“示例项目”，数字整齐、按钮都叫“了解更多”，无法检查边界。',
    action: '用获准的真实内容，或标明为示例的模拟数据覆盖长值、空值和异常。',
    example: '分别用长名称、缺失时间和异常状态检查列表；按钮写清要打开什么。',
  },
  {
    number: '07',
    title: '装饰代替反馈',
    problem: '保存后只变色、发光或出现一个徽章，用户不知道结果和恢复方式。',
    action: '明确写出状态、作用对象与下一步，颜色和动效只做辅助。',
    example: '显示“草稿已保存 · 14:32”；失败时说明原因并给“重试保存”。',
  },
];

const details = [
  { title: '页面骨架', items: [
    '工作区先露出当前对象、判断依据和主动作；说服型页面先明确主张与行动，不互套骨架。',
    '同一层级只保留一次标题和边界；连续日志、表格按阅读顺序组织。',
    '分隔线只落在共同容器的真实分组边界上；短控件后的说明不让长线从控件旁伸出。',
    '同一处分隔不用双线、边框和侧条叠加；间距能分组时不补线。',
    '留白用来分组；必要信息不能为了显得空旷而消失。',
    '组件库只提供基础结构，布局、密度和状态仍按产品任务与品牌决定。',
  ] },
  { title: '文字与示例', items: [
    '标题已经说清时，删去同义英文眉题、空泛副标题和重复说明。',
    '“高级”“简洁”等模糊词要落实为可观察的排版、色彩、密度和删减决定。',
    '小号全大写宽字距、渐变文字、标题单词单独强调，都先问是否有品牌职责。',
    '按钮写清动作与对象；避免满页“了解更多”“立即开始”。',
    '示例数据标明模拟身份，包含长短名称、不同时间、空值和异常；不排整齐的整数。',
    '同一页面的多处演示共用连贯场景，不各写一条“示例项目”。',
    '重要名称不能被固定高度裁掉；截断时可查看全称。',
  ] },
  { title: '列表、表单与状态', items: [
    '表格列要能回答“用来识别、比较、看状态还是操作”；无用途的列删去。',
    '表格不把每个单元格做成迷你卡片，也不默认所有列等宽居中。',
    '只读详情不铺满禁用输入框；字段用常驻标签，错误在字段旁说明。',
    '可撤销操作优先提供撤销；一两个字段无需强拆多步向导。',
    '加载只覆盖变化区域；空状态说明原因与下一步，错误留在原处直到解决。',
    '保存、复制和发送要指出实际对象与结果；必要但不可用的动作说明原因。',
    '搜索无结果时保留查询条件，并提供放宽或清除入口。',
    '当前项已清晰可辨时，去掉多余的侧条、局部描边和装饰性阴影。搜索列表先试着遮住沿大圆角弯曲的单侧描边，再用方向键切换，检查能否一眼看出按回车会打开哪一项。',
  ] },
  { title: '视觉、图像与动效', items: [
    '普通卡片不各配不同强调色、粗边框和重阴影；颜色与材质要有固定用途。',
    '图标统一尺寸、线宽和来源；Emoji 不充当功能图标，陌生图标配文字。',
    '箭头表达真实去向；原地动作不用外链箭头，静态标签不伪装按钮。',
    '每张主图要能说明对象、关系或品牌；纯数据任务不硬塞气氛图。',
    '不以通用紫蓝光团、颗粒、流光或持续装饰动画补救结构问题。',
    '动效说明状态来路或操作结果；高频操作立即响应，可中断且支持减少动态效果。',
  ] },
  { title: '真实画面验收', items: [
    '在目标视口和实际字体下检查中文断行、长名称、数字单位、对比度与控件挤压。',
    '核对触屏与键盘入口、焦点和选中态；主动作不能只在悬停时出现。',
    '核对加载、空值、错误和恢复；首屏内容不能停留在透明状态。',
    '存量页面保留必要链接、字段和操作；视觉好看与任务走通分别验收。',
    '只修真实画面中观察到的问题；有任务或品牌依据的视觉手法可保留。',
  ] },
];
const detailCount = details.reduce((count, group) => count + group.items.length, 0);

const sources = [
  { title: 'NN/g · 宽泛提示如何造成混乱布局', url: 'https://www.nngroup.com/articles/vague-prototyping/' },
  { title: 'NN/g · AI 原型在真实设计任务中的局限', url: 'https://www.nngroup.com/articles/ai-prototyping/' },
  { title: 'NN/g · 界面信噪比', url: 'https://www.nngroup.com/articles/signal-noise-ratio/' },
  { title: 'USWDS · 卡片的使用边界', url: 'https://designsystem.digital.gov/components/card/' },
  { title: 'W3C · 不只靠颜色传达信息', url: 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html' },
  { title: 'oil欧呦 · 如何使用 AI 做出有高级感的设计（文案示例）', url: 'https://www.bilibili.com/video/av117608837946786' },
  { title: '吴哲轩 Chris · chris-skills / de-ai-ui（MIT）', url: 'https://github.com/tinydesign-wq/chris-skills/tree/16a248fb9cab6c9ebb033fe638c5f867304c4d50' },
];

function SearchExample({ before = false }: { before?: boolean }) {
  return <figure>
    <figcaption>{before ? '问题画面' : '调整后'}</figcaption>
    <div className="jyd-anti-sample jyd-anti-search">
      <div className="jyd-anti-search-prompt"><Search size={16} aria-hidden="true" />搜索站内内容</div>
      <div className="jyd-anti-search-row jyd-anti-search-current" data-before={before}>
        <Layers size={17} aria-hidden="true" />
        <div><strong>知识库</strong><small>查找笔记与资料</small></div>
        <CornerDownLeft size={16} role="img" aria-label="按回车打开当前项" />
      </div>
      <div className="jyd-anti-search-row">
        <BookOpen size={17} aria-hidden="true" />
        <div><strong>博客</strong><small>阅读最新文章</small></div>
      </div>
      <div className="jyd-anti-search-row">
        <Bookmark size={17} aria-hidden="true" />
        <div><strong>收藏</strong><small>查看保存的链接</small></div>
      </div>
    </div>
  </figure>;
}

export default function AntiAiPage() {
  return <main id="main" className="jyd-anti-page jyd-doc-page"><div className="jyd-wrap">
    <header className="jyd-anti-head">
      <span className="jyd-overline">Joyally Design · 界面检查</span>
      <h1>去掉模板感，<br /><em>保留有用的设计。</em></h1>
      <p>“AI 味”是对模板化画面的主观简称，不能判断制作来源。先看用户任务与产品事实，再用七类问题和场景细则检查实际界面。</p>
      <a className="jyd-button jyd-button-quiet" href="#checks">查看七类问题</a>
    </header>

    <section className="jyd-anti-thesis" aria-labelledby="jyd-anti-thesis-title">
      <div><h2 id="jyd-anti-thesis-title">先回答用户来做什么。</h2></div>
      <p>对象是什么，要判断什么，需要哪些依据，下一步能做什么？内容与顺序先成立，再决定容器、材质和点缀。品牌色、圆角、渐变和卡片都有正当用途；关键是它们在此处承担什么职责。</p>
    </section>

    <section className="jyd-anti-workflow" id="workflow" aria-labelledby="jyd-anti-workflow-title">
      <div className="jyd-section-head"><div><h2 id="jyd-anti-workflow-title">从方向到画面</h2></div><p>写界面前锁定任务，交付时用真实画面复核。</p></div>
      <ol>{workflow.map(step => <li key={step.number}><span className="jyd-anti-number">{step.number}</span><h3>{step.title}</h3><p>{step.detail}</p></li>)}</ol>
      <div className="jyd-anti-workflow-prompt"><strong>给 Codex 的约束</strong><p>谁使用、处理什么对象、首屏先看什么依据、主动作是什么？沿用项目品牌与组件，选一个有产品依据的方向；让容器、文案和装饰各有职责，再按真实画面修正。</p><a href="https://github.com/youngjunning/joyally-design/blob/main/references/anti-ai-taste.md" target="_blank" rel="noreferrer">查看反模板感检查 ↗</a></div>
    </section>

    <section className="jyd-anti-craft" aria-labelledby="jyd-anti-craft-title">
      <div className="jyd-section-head"><div><h2 id="jyd-anti-craft-title">画面精修的四处检查</h2></div><p>借鉴 chris-skills 的四步顺序，按当前产品的任务、品牌和数据判断；不套固定色板或像素值。</p></div>
      <ol>{craftPasses.map(pass => <li key={pass.number}><span className="jyd-anti-number">{pass.number}</span><h3>{pass.title}</h3><p>{pass.detail}</p></li>)}</ol>
    </section>

    <section className="jyd-anti-checks" id="checks" aria-labelledby="jyd-anti-checks-title">
      <div className="jyd-section-head"><div><h2 id="jyd-anti-checks-title">七类常见问题</h2></div><p>指出具体位置与后果，再判断是否需要修改。</p></div>
      <ol>{checks.map(check => <li key={check.number}>
        <span className="jyd-anti-number">{check.number}</span>
        <div className="jyd-anti-check-main"><h3>{check.title}</h3><p>{check.problem}</p></div>
        <div className="jyd-anti-check-action"><strong>怎么改</strong><p>{check.action}</p><small>例：{check.example}</small></div>
      </li>)}</ol>
    </section>

    <section className="jyd-anti-details" aria-labelledby="jyd-anti-details-title">
      <div className="jyd-section-head"><div><h2 id="jyd-anti-details-title">按场景复核的 {detailCount} 条细则</h2></div><p>来自技能中的视觉、交互、素材、动效与质量规则；不是所有页面都要逐条套用。</p></div>
      <div className="jyd-anti-detail-grid">{details.map(group => <section key={group.title}><h3>{group.title}</h3><ol>{group.items.map(item => <li key={item}>{item}</li>)}</ol></section>)}</div>
    </section>

    <section className="jyd-anti-examples" aria-labelledby="jyd-anti-examples-title">
      <div className="jyd-section-head"><div><h2 id="jyd-anti-examples-title">八组前后对比</h2></div><p>均为虚构、不可操作的示意；每组保留同一任务与信息。</p></div>
      <div className="jyd-anti-compare">
        <article>
          <div className="jyd-anti-compare-copy"><span>01 / 任务焦点</span><h3>让待处理对象先进入视野</h3><p>累计数量不能代替当前要处理的工单。把原因和处理入口放到首屏，统计数字作为辅助信息。</p></div>
          <div className="jyd-anti-compare-pair">
            <figure><figcaption>问题画面</figcaption><div className="jyd-anti-sample jyd-anti-focus-before"><small>工单工作台</small><strong>128</strong><span>累计工单</span><small>订单退款失败 · 支付状态未同步 · 查看处理依据</small></div></figure>
            <figure><figcaption>调整后</figcaption><div className="jyd-anti-sample jyd-anti-focus-after"><div><strong>待处理工单</strong><small>累计 128 条</small></div><p>订单退款失败 <small>· 支付状态未同步</small></p><span>查看处理依据 →</span></div></figure>
          </div>
        </article>
        <article>
          <div className="jyd-anti-compare-copy"><span>02 / 线条职责</span><h3>每条线都要落在自己的边界上</h3><p>线从按钮旁伸出，却没有分隔两个完整区域，看起来会像残留的控件边框。状态说明用圆点和文字即可，真正的分组边界再使用完整分隔线。</p></div>
          <div className="jyd-anti-compare-pair">
            <figure><figcaption>问题画面</figcaption><div className="jyd-anti-sample jyd-anti-divider-before"><strong>开始第一节 →</strong><span /><small>现在开放 Lesson 01</small></div></figure>
            <figure><figcaption>调整后</figcaption><div className="jyd-anti-sample jyd-anti-divider-after"><strong>开始第一节 →</strong><small><i aria-hidden="true" />现在开放 Lesson 01</small></div></figure>
          </div>
        </article>
        <article>
          <div className="jyd-anti-compare-copy"><span>03 / 容器层级</span><h3>连续内容保持连续</h3><p>日志要按时间阅读，层层卡片会打断顺序。一层区域配清楚的行分隔即可。</p></div>
          <div className="jyd-anti-compare-pair">
            <figure><figcaption>问题画面</figcaption><div className="jyd-anti-sample jyd-anti-nested"><div><b>运行日志</b><div><b>本次日志</b><span>14:32 开始检查</span><span>14:33 读取状态</span></div></div></div></figure>
            <figure><figcaption>调整后</figcaption><div className="jyd-anti-sample jyd-anti-log"><strong>运行日志</strong><div><time>14:32</time>开始检查</div><div><time>14:33</time>读取状态</div></div></figure>
          </div>
        </article>
        <article>
          <div className="jyd-anti-compare-copy"><span>04 / 场景适配</span><h3>工作区先呈现处置依据</h3><p>欢迎语与头像无法帮助判断航班状态。相同航班信息应按状态、待办与处理动作组织。</p></div>
          <div className="jyd-anti-compare-pair">
            <figure><figcaption>问题画面</figcaption><div className="jyd-anti-sample jyd-anti-generic"><span aria-hidden="true">◯</span><strong>欢迎回来</strong><small>航班处置工作台</small><p>MU2047 · 延误 35 分钟 · 12 位旅客待通知</p></div></figure>
            <figure><figcaption>调整后</figcaption><div className="jyd-anti-sample jyd-anti-workspace"><strong>MU2047 · 延误 35 分钟</strong><p>12 位旅客待通知</p><span>查看旅客与通知记录 →</span></div></figure>
          </div>
        </article>
        <article>
          <div className="jyd-anti-compare-copy"><span>05 / 解释文案</span><h3>别让说明盖过数据</h3><p>重复的标签与口号没有增加判断依据。保留指标名称、数值和必要的时间范围。</p></div>
          <div className="jyd-anti-compare-pair">
            <figure><figcaption>问题画面</figcaption><div className="jyd-anti-sample jyd-anti-verbose"><small>DATA OVERVIEW CENTER</small><strong>数据总览中心</strong><p>全方位监控平台运行状态</p><span>今日请求量 · 2,416 次</span></div></figure>
            <figure><figcaption>调整后</figcaption><div className="jyd-anti-sample jyd-anti-concise"><strong>今日请求量</strong><span>2,416 <small>次</small></span><small>截至 14:32</small></div></figure>
          </div>
        </article>
        <article>
          <div className="jyd-anti-compare-copy"><span>06 / 示例内容</span><h3>让长值和异常真实地占位</h3><p>整齐的占位数据看不出列表的边界。示意数据也要标明身份，并覆盖不同名称长度和状态。</p></div>
          <div className="jyd-anti-compare-pair">
            <figure><figcaption>问题画面</figcaption><div className="jyd-anti-sample jyd-anti-data"><small>模拟数据</small><div>示例项目 <span>100% · 了解更多</span></div><div>示例项目 <span>100% · 了解更多</span></div></div></figure>
            <figure><figcaption>调整后</figcaption><div className="jyd-anti-sample jyd-anti-data"><small>模拟数据</small><div>夜间对账任务 <span>失败 · 查看原因</span></div><div>华东区域订单状态同步检查 <span>时间缺失 · 查看记录</span></div></div></figure>
          </div>
        </article>
        <article>
          <div className="jyd-anti-compare-copy"><span>07 / 反馈内容</span><h3>结果要能读懂，也能继续</h3><p>色彩可以帮忙辨认，但不能代替完成状态、时间和失败后的恢复入口。</p></div>
          <div className="jyd-anti-compare-pair">
            <figure><figcaption>问题画面</figcaption><div className="jyd-anti-sample jyd-anti-color-only"><span>草稿</span></div></figure>
            <figure><figcaption>调整后</figcaption><div className="jyd-anti-sample jyd-anti-status"><strong>草稿已保存</strong><span>14:32 · 本次修改已同步</span></div></figure>
          </div>
        </article>
        <article id="search-selection">
          <div className="jyd-anti-compare-copy"><span>08 / 选中态</span><h3>去掉选中行左侧的弯边</h3><p>左侧描边沿着圆角弯成了一个醒目的括号。去掉它，保留整行底色和右侧的回车提示，依然能一眼看出按回车会打开「知识库」。</p></div>
          <div className="jyd-anti-compare-pair">
            <SearchExample before />
            <SearchExample />
          </div>
        </article>
      </div>
    </section>

    <section className="jyd-anti-sources" aria-labelledby="jyd-anti-sources-title">
      <div><h2 id="jyd-anti-sources-title">依据与边界</h2><p>外部研究和案例支持部分观察；七类问题及场景细则是 Joyally Design 结合产品任务形成的检查方法，不是研究原文的逐条结论。命中一条只提示复核，不能据此推断界面由 AI 制作。</p></div>
      <ul>{sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title} <span aria-hidden="true">↗</span></a></li>)}</ul>
    </section>

    <div className="jyd-doc-end"><span>把规则用于项目</span><h2>从一张真实截图开始检查。</h2><Link className="jyd-button jyd-button-primary" href="/examples">查看使用示例 <span aria-hidden="true">→</span></Link></div>
  </div></main>;
}

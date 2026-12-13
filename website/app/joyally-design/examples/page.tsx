import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CopyBlock from './copy-block';
import DeckStarter from './deck-starter';
import SystemMapExamples from './system-map-examples';
import './examples.css';

export const metadata: Metadata = {
  title: '怎么用 · Joyally Design',
  description: '从安装到第一次交付，按落地页、移动端、中后台、组件、改版与可分享的设计产物选择任务。',
};

const previews = {
  website: { label: '查看设计系统落地页示例', href: '/samples/website.html' },
  form: { label: '预览表单前后对照', href: '/samples/form.html' },
  workspace: { label: '体验分场景工作区原型', href: '/samples/workspace.html' },
  thinShell: { label: '体验薄壳工作台原型', href: '/samples/thinShell.html' },
  objectDesktop: { label: '体验对象桌面原型', href: '/samples/objectDesktop.html' },
  taskInbox: { label: '体验任务收件箱原型', href: '/samples/taskInbox.html' },
  flowMap: { label: '体验任务关系地图原型', href: '/samples/flowMap.html' },
  xiaokePlatform: { label: '查看小可平台形象提案', href: '/joyally-design/xiaoke-platform/index.html' },
  report: { label: '预览客服响应复盘', href: '/samples/report.html' },
  diagram: { label: '预览交互流程图', href: '/samples/diagram.html' },
  deck: { label: '预览六页 HTML PPT', href: '/samples/deck.html' },
} as const;

const reportPrompt = '$joyally-design 请把以下虚构工单数据做成给运营和值班负责人看的 HTML 周报，采用青山湖主题，交付可离线打开、可打印的单文件报告。上周 96 件、本周 112 件；人工首响中位数 46→34 分钟；60 分钟内响应 78→98 件；本周夜间 31 件，其中 8 件超时，日间 81 件，其中 6 件超时。首屏先说结论，再呈现同口径对比、计算方法与下周行动；标明所有数据均为虚构，不推断夜班超时原因。';

function PreviewLink({ id }: { id: keyof typeof previews }) {
  const { label, href } = previews[id];
  return (
    <a className="jyd-example-preview" href={href} target="_blank" rel="noreferrer">
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}

function hasPreview(id: string): id is keyof typeof previews {
  return id in previews;
}

const examples = [
  {
    id: 'xiaokePlatform',
    category: '平台形象',
    title: '让小可拥有清晰的平台身份',
    prompt: '$joyally-design 为小可设计数字员工自进化平台的视觉形象：用标识、视觉语言和后台概念界面讲清知识库、自动化与可验证自进化的方向，不把愿景画成已上线功能。',
    output: '平台标识、视觉规则与响应式概念页面。',
    href: '/joyally-design/xiaoke-platform/index.html',
    link: '查看小可平台形象',
  },
  {
    id: 'website',
    category: '落地页',
    title: '用一次漏检讲清小可能做什么',
    prompt: '$joyally-design 给值班负责人做小可的产品落地页。用同一份交接说明，展示小界搜「换班」漏检、小可建议补别名、小界用原词复验的过程。标明模拟数据，让访客能对照结果并进入复盘工作台。检查手机阅读顺序和键盘操作。',
    output: '可切换的检索对照、复验结果和工作台入口。',
    href: '/samples/koko-landing.html',
    link: '体验小可落地页',
  },
  {
    id: 'mobile',
    category: '移动端',
    title: '把一件事做成手机多屏流程',
    prompt: '$joyally-design 为手机上的个人记账任务设计「录入一笔支出、核对分类、查看本月账单」三屏流程。先明确每屏主操作与返回路径，再实现可点击原型；检查 390px 窄屏、键盘、输入校验和保存后的反馈。',
    output: '多屏原型、关键状态和窄屏验收。',
    href: '/joyally-design/apps',
    link: '查看移动端作品',
  },
  {
    id: 'directions',
    category: '方向探索',
    title: '用同一内容比较三种布局',
    prompt: '$joyally-design 用同一组真实内容，为现有工作台做三种结构明显不同的布局方案。保持任务、对象和功能不变，放进同屏对比页，分别检查桌面与手机；说明每种方案如何找到入口、完成任务和返回。选定方向后再深化。',
    output: '可比较的方向、选择依据和可点击原型。',
    href: '#example-workspace',
    link: '查看小可的三种布局',
  },
  {
    id: 'existing',
    category: '老项目改造',
    title: '缩短现有后台的操作路径',
    prompt: '$joyally-design 请走查现有后台的「找到待处理项、查看上下文、批量确认」流程，记录实际点击与跨页次数。保留接口、权限和校验规则，先给出可改范围，再用现有组件改进布局与状态反馈，最后重新走一遍任务并对比。',
    output: '现状与改后路径、界面改动和走查证据。发任务时附页面路径。',
    href: '#example-workspace',
    link: '查看工作台改造原型',
  },
  {
    id: 'form',
    category: '中后台',
    title: '把中后台表单改清楚',
    prompt: '$joyally-design 精修截图里的中后台项目设置表单。保留字段、保存逻辑和现有组件库。让主要操作更容易找到，并核对校验失败、提交中和提交成功三种状态。',
    output: '表单改动、状态说明和前后对比。发任务时可附截图或页面路径。',
    href: '/joyally-design/components',
    link: '体验中后台组件状态',
  },
  {
    id: 'component',
    category: '组件精修',
    title: '把一个复杂卡片做完整',
    prompt: '$joyally-design 精修项目列表中的任务卡片。让标题、负责人、截止时间和下一步操作有清楚层级，补齐默认、悬停、聚焦、选中、加载、错误与空状态；在真实列表密度中检查长标题和手机布局。',
    output: '可复用组件、完整状态和真实列表中的检查结果。',
    href: '/joyally-design/components',
    link: '查看组件与状态',
  },
  {
    id: 'antiAi',
    category: '视觉精修',
    title: '给现有页面去掉 AI 味',
    prompt: '$joyally-design 检查这个页面的真实截图和主任务，找出抢走注意力的口号、装饰、重复卡片或虚构指标。保留内容与功能，调整视觉层级和文案，并用改前改后截图核对主操作是否更容易找到。',
    output: '具体问题、页面改动和前后截图。发任务时附截图或页面路径。',
    href: '/joyally-design/anti-ai',
    link: '查看去 AI 味方法',
  },
  {
    id: 'learning',
    category: '互动学习',
    title: '把知识点变成可操作练习',
    prompt: '$joyally-design 设计一个「通过拖动半径理解圆面积」的互动学习界面。分开呈现讲解、动手尝试和结果反馈；让学习者能重试，说明错误输入如何恢复，并检查手机触控与键盘操作。',
    output: '可操作的练习界面、反馈状态和交互验收。',
    href: '/joyally-design/method',
    link: '查看设计方法',
  },
  {
    id: 'report',
    category: '报告',
    title: '把周报做成 HTML',
    prompt: reportPrompt,
    output: '可离线打开的单文件报告，包含结论、数据和行动项。',
    href: '#report',
    link: '查看报告制作要求',
  },
  {
    id: 'deck',
    category: 'HTML PPT',
    title: '把一次分享做成可播放的演示稿',
    prompt: '$joyally-design 把这份产品复盘做成 6 页 HTML PPT，面向团队分享。每页只讲一个判断，保留数据出处；使用青山湖主题，检查逐页播放、手机阅读、离线打开与 PDF 导出。',
    output: '可播放演示稿、源稿和离线交付文件。发任务时附复盘正文。',
    href: '#deck',
    link: '填写演示稿制作要求',
  },
  {
    id: 'mindmap',
    category: '思维导图',
    title: '先用脑图盘点系统范围',
    prompt: '$joyally-charts 请把团队任务平台的产品入口、业务能力、技术支撑与交付观测整理为思维导图。保持分支层级一致，交付可编辑的 Markmap Markdown 与可折叠 HTML；分类线不表示调用关系。',
    output: '可编辑脑图和可折叠页面。',
    href: '#system-map-examples',
    link: '比较三种系统图',
  },
  {
    id: 'layered',
    category: '分层架构图',
    title: '按职责画出系统分层',
    prompt: '$joyally-charts 请把团队任务平台画成分层架构图：入口、业务能力、服务、数据四层，身份与日志作为横向支撑。标清每层职责，交付可编辑 HTML 与静态导出；不要把上下排列误写成直接调用。',
    output: '可编辑分层图和静态导出。',
    href: '#system-map-examples',
    link: '查看分层图示例',
  },
  {
    id: 'relationships',
    category: '关系架构图',
    title: '画清系统之间的真实连接',
    prompt: '$joyally-charts 请把 Web 工作台、API、数据库、对象存储与日志平台做成关系架构图。只画已确认的请求、读写、上传和日志关系，每条线标方向与动作，交付 architecture JSON 源文件和可缩放 HTML。',
    output: '可编辑关系定义和可缩放架构图。',
    href: '#system-map-examples',
    link: '查看关系图示例',
  },
  {
    id: 'diagram',
    category: '交互图表',
    title: '把流程做成可交互图表',
    prompt: '$joyally-charts 把工具调用流程做成可缩放的交互流程图。用户提出请求，Agent 规划并选择工具，再通过审批决定执行或返回修改。区分主路径和审批未通过的分支，交付 JSON 源文件与可独立打开的 HTML。',
    output: '可编辑的流程定义、交互图表和校验结果。',
    href: '#diagram',
    link: '查看流程图制作要求',
  },
] as const;

const artifacts = [
  {
    id: 'report',
    title: 'HTML 报告',
    headline: '用同一组数据讲清速度与夜班风险',
    command: reportPrompt,
    description: '先看虚构工单数据做成的完整报告，再复制制作要求，把数字换成自己的材料。',
    alt: '客服响应复盘的实际页面，首屏呈现结论、首响中位数与夜间超时。',
  },
  {
    id: 'diagram',
    title: '交互流程图',
    headline: '把 Agent 的执行路径摊开看',
    command: '$joyally-charts 把请求、审批与执行画成可交互的工具调用流程图，保留语义源文件并验证跳转。',
    description: '打开成品，缩放画布、聚焦节点、查看执行路径；再复制任务制作自己的版本。',
    alt: '工具调用流程图的实际页面，展示用户请求、规划、审批和工具执行。',
  },
] as const;

export default function ExamplesPage() {
  return (
    <main id="main" className="jyd-doc-page jyd-examples-page">
      <div className="jyd-wrap">
        <header className="jyd-page-head">
          <span className="jyd-overline">QUICK START / 使用示例</span>
          <h1>怎么用 <em>Joyally Design</em></h1>
          <p>装好后，在对话里输入 <code>$joyally-design</code>，再说明要交付什么、给谁用、哪些地方要保留。可以从页面、组件、流程、改版或可分享的设计产物开始。</p>
        </header>

        <section className="jyd-example-install" aria-label="安装技能">
          <CopyBlock label="安装 Joyally Design" text="npx skills add youngjunning/joyally-design -g" />
          <details><summary>制作思维导图、架构图或流程图时，安装 Joyally Charts</summary><CopyBlock label="安装 Joyally Charts" text="npx skills add youngjunning/joyally-skills --skill joyally-charts -g" /></details>
        </section>

        <section className="jyd-doc-section" aria-labelledby="example-tasks">
          <div className="jyd-section-head">
            <div><span className="jyd-overline">TRY A TASK</span><h2 id="example-tasks">按你要做的事，挑一个任务</h2></div>
            <p>复制制作要求，替换为自己的材料。有本站成品的任务可直接预览；其他任务可查看对应方法和案例。</p>
          </div>
          <div className="jyd-example-grid">
            {examples.map(example => (
              <article className="jyd-example-card" key={example.id}>
                <span className="jyd-overline">{example.category}</span>
                <h3>{example.title}</h3>
                <details className="jyd-example-prompt"><summary>查看并复制制作要求 <span aria-hidden="true">＋</span></summary><CopyBlock label={`${example.title}制作要求`} text={example.prompt} /></details>
                <p><strong>你会拿到</strong> {example.output}</p>
                <div className="jyd-example-links">
                  {hasPreview(example.id) && <PreviewLink id={example.id} />}
                  <Link href={example.href}>{example.link} <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <SystemMapExamples />

        <section className="jyd-doc-section" aria-labelledby="example-workspace"><div className="jyd-section-head"><div><span className="jyd-overline">LAYOUT STUDIES / 布局</span><h2 id="example-workspace">用三种布局复盘小可的任务</h2></div><p>用同一批虚构线索比较收件箱、证据对照台和交接看板。</p></div><Link className="jyd-button jyd-button-primary" href="/joyally-design/layouts/#night-review">体验小可工作台 <span aria-hidden="true">→</span></Link></section>

        <section className="jyd-doc-section" aria-labelledby="example-cli">
          <div className="jyd-section-head">
            <div><span className="jyd-overline">SEE THE OUTPUT</span><h2 id="example-cli">先看成品，再动手生成</h2></div>
            <p>点击画面查看完整示例；需要自己制作时，再展开对应说明。</p>
          </div>
          <div className="jyd-artifact-list">
            {artifacts.map((artifact, index) => (
              <article className="jyd-artifact-feature" id={artifact.id} key={artifact.id}>
                <div className="jyd-artifact-story">
                  <span className="jyd-overline">{String(index + 1).padStart(2, '0')} / {artifact.title}</span>
                  <h3>{artifact.headline}</h3>
                  <p>{artifact.description}</p>
                  <PreviewLink id={artifact.id} />
                </div>
                <a className="jyd-artifact-visual" href={previews[artifact.id].href} target="_blank" rel="noreferrer" aria-label={previews[artifact.id].label}>
                  <Image src={`/joyally-examples/${artifact.id}.webp`} alt={artifact.alt} width={960} height={640} unoptimized
                    sizes="(max-width: 760px) 92vw, 780px" />
                  <span>打开完整示例 <span aria-hidden="true">↗</span></span>
                </a>
                <details className="jyd-artifact-command">
                  <summary>{artifact.id === 'report' ? '复制报告制作要求' : `复制${artifact.title}制作要求`}<span aria-hidden="true">＋</span></summary>
                  <CopyBlock label={artifact.id === 'report' ? '报告制作要求' : `${artifact.title}制作要求`} text={artifact.command} />
                </details>
              </article>
            ))}
          </div>
        </section>

        <section id="deck" className="jyd-doc-section jyd-deck-example" aria-labelledby="example-deck">
          <div className="jyd-section-head">
            <div><span className="jyd-overline">PRESENTATION</span><h2 id="example-deck">制作 HTML PPT</h2></div>
            <p>写下要讲的内容，选择主题，复制制作要求给 Codex。示例数据为虚构内容，可先预览成品。</p>
          </div>
          <DeckStarter previewHref={previews.deck.href} />
        </section>

      </div>
    </main>
  );
}

---
name: joyally-design
description: 设计产品落地页、品牌官网和发布页。新建、精修或评审 Web、macOS、iOS、Android 和 React Native 界面，按场景选择通知、操作反馈和动效。把现有材料排成可打印的 HTML 报告、可播放的 HTML 演示稿或社交卡片。按用户想拿到的结果选择实现和验收方式。
metadata:
  author: 杨俊宁
  email: luozhu2021@gmail.com
---

# Joyally Design

把用户想完成的操作或想交付的材料做成可检查的结果。用户可以直接说“帮我改这个页面”或“把这份材料做成演示稿”。首次使用的对话示例见[快速上手](README.md#快速上手)。

## 接到请求

**Web 组件和动效按需读取内置官方 Skill。** 涉及 shadcn/ui、Magic UI 或 Motion 时，按[任务与原版文件对照表](references/official-skills.md)加载对应指南。保留项目自身的组件变体、依赖版本和操作权限。仅需基础 CSS 的任务无需加载整套资料。

**单选菜单不显示对号。** 主题、材质、环境等选择器用底色和字重标明当前项。移除组件库默认的对号和占位，保留选中语义和独立的键盘焦点。交付前展开菜单，按[选中态检查](references/anti-ai-taste.md#选中态的重复强调)验收。

**Web 控件的焦点只画一层。** 接入或更新 shadcn/ui、主题和组合控件时，按[单层焦点指示](references/interaction-and-state.md#单层焦点指示)清理重复光环并验证键盘焦点。

**后台默认检查动效与反馈选型。** 所有 Web 管理后台和运营控制台任务，包括单页、局部精修、交互 Demo 和只读评审，都按[动效与反馈选型](references/admin-workspace.md#动效与反馈选型)检查本次涉及的操作，无需用户点名。其他 Web 界面涉及操作反馈或过渡时按[场景指南](references/feedback-and-motion.md)选型。

涉及项目界面时，先运行 `node <本 Skill 目录>/scripts/design-engine.mjs themes <项目根目录>`。按[项目主题一致性](references/project-themes.md)核对全部主题、默认值、作用区域和现有差异。共享控件逐主题验收，改公共主题时反查受影响项目。青山湖 Web 使用[公共材质](assets/qingshan-lake.css)。

1. 从用户给的项目、页面、截图或材料确认对象、使用者和目标。已有页面先走一遍主要操作，已有内容先核对事实、来源和必须保留项。项目已有的品牌、组件、技术栈优先。
2. 选下表的一条路径。用户已说明交付物时直接推进；只有缺少的信息会改变核心结果时才询问。实现、方案与只读评审分别按所请范围交付。
3. 给出能打开的文件、页面或可复现的评审位置，说明实际验证过的操作。示例数据标明用途，交付路径默认在本地，外部发布按用户授权办理。
4. 改按钮、主题、共享样式或移动操作区时，必须做[按钮状态验收](references/validation.md#button-state-contrast)。Web 用 `shoot.mjs --gates` 逐个检查悬停、键盘焦点、按下和已呈现的禁用态。文字和图标分开测，低对比度先修复，未测出数值的状态需人工复核。

## 按交付物选路径

| 用户想要的结果 | 从哪里做起 | 怎样验收 |
| --- | --- | --- |
| **产品落地页、品牌官网或发布页** | 从[落地页专项指南](references/web-landing-page.md)开始。先找出访客要判断什么、哪份材料能证明主张、看完能做什么，再定首屏和整页。改版沿用现有品牌与有效入口；只读评审用同一指南核对现页。 | 从首屏读懂用途，沿案例找到依据，实际走到主行动的结果；在手机上复走一遍。 |
| **Web 管理后台或运营控制台** | 确定代表任务时同步完成[动效与反馈选型](references/admin-workspace.md#动效与反馈选型)。按[后台实现要求](references/admin-workspace.md#后台实现要求)确定布局和窄屏行为，按[控件选型](references/admin-workspace.md#控件选型)复用项目组件。 | 按[后台实现审查](references/admin-workspace.md#后台实现审查)核对组件来源、对齐和尺寸，复走操作、失败恢复和减少动态效果下的反馈，记录未验证项。 |
| **新界面或新流程** | 按[完整设计流程](DESIGN_PROCESS.md#选择领域)选工作区、内容浏览或游玩领域，再用[轻路径](references/light-path.md)完成代表页。跨平台从[平台约定](references/design-contracts.md#跨平台路径)选一项。 | 打开实际入口，完成主操作；检查窄屏、键盘或原生触控及相关反馈。 |
| **Chrome 扩展** | 从[扩展专项](references/chrome-extension-ui.md)确定 popup、side panel、options、独立窗口或网页内浮层的职责，再选 UI 组件、框架、构建方式与 Manifest V3 入口；现有扩展先核对其技术栈。 | 安装实际构建包，在涉及的入口完成操作，检查组件展开态、权限与状态恢复；核对包内资源和 CSP。 |
| **App 微交互与手势动效** | 先按[动效](references/motion.md)确定反馈职责和手感；需要完成反馈、勾选联动、叠卡、吸附时间线、惯性滚轮或圆形转场时，按[六种 App 交互配方](references/app-interactions.md)写状态、时间线与平台实现。 | 在目标设备完成正向、反向、快速重复和中途打断操作；检查减少动态效果与辅助技术状态。 |
| **已有界面更好用** | 点名改法的小改直接做。局部精修看[已有页面](references/existing-polish.md)，改流程看[存量项目](references/existing-project.md)，明确重做看[重设计](references/task-redesign.md)。 | 用相同内容、视口和操作前后对照，核对原有行为、异常与恢复。 |
| **只评审界面** | 沿着真实任务做[只读评审](references/task-review.md)。 | 交付按影响排序的问题、复现条件和改法，保留项目现状。 |
| **可阅读、可打印的报告** | 按[HTML 报告](references/html-reports.md)组织结论、证据和行动；用 `report` 生成后填入用户材料。 | 打开 HTML，核对来源、窄屏和打印分页。 |
| **现场播放的演示稿** | 按[演示文稿](references/presentations.md)编写逐页源稿，用 `deck` 生成 HTML。 | 翻页、查看讲稿、检查离线资源；要求导出时验收 PDF 或 PNG。可编辑 PPTX 需另选格式工具。 |
| **可分享的图文卡片** | 按[社交卡片](references/social-cards.md)选择构图，用 `social-card` 排版、`social-render` 导出。 | 打开 PNG 核对裁切、文字和署名，并交回 HTML 源文件。 |

## 设计与协作

选择字体、建立文字样式或修复中英混排、换行和可读性问题时，读[字体与排版](references/typography.md)。用真实文案比较字形，确定项目的文字角色与回退策略，再到目标界面验证。

新建或重排界面时，用[网格方法](references/grid-systems.md)决定阅读顺序和布局。对照[反模板感检查](references/anti-ai-taste.md)判断每个视觉元素的职责。使用现成主题、跨平台 tokens 或多个专业技能时，才展开[主题与交付约定](references/design-contracts.md)。整套主题设计另用 `joyally-theme` 核对同内容下的状态与差异。

其他 React Web 场景按[组件工作流](references/component-workflow.md)选型并验收。[Looseleaf 手绘](references/hand-drawn.md)是可选主题，明确选定后启用。

使用 Joyally Design 新建或改造 Web 后台（含可交互 Demo）时，必须组合使用 shadcn/ui 和 Magic UI。shadcn/ui 提供布局与操作控件，Magic UI 组件须在代表流程中实际渲染并承担信息呈现或操作反馈。21st.dev Community 可用于选型，Lucian UX/UI 可按需参考局部交互。页面结构由业务任务决定。

按用户请求的成品选一个负责人。Joyally Design 负责页面、版式与交互。需要改写文稿时用 `joyally-writing`，生成或编辑像素素材用 `joyally-image`，数据图表用 `joyally-charts`，架构图、流程图、思维导图和交互结构图用 `joyally-diagrams`，独立图标用 `joyally-icons`。需要时查找对应技能并说明缺少的能力，已有材料可以直接使用。

## 工具与进一步参考

- [任务与工具索引](references/capability-routing.md)列出各平台、组件、主题、截图和校验工具。已知目标时只读对应项。
- 在 Skill 目录运行 `node scripts/design-engine.mjs --help` 查看命令；从其他目录调用时使用脚本的实际路径。生成产物放进新的输出目录。
- 按[验收约定](references/validation.md)分别记录已检查的源码、实际画面、交互和导出格式。交互控件须在实际操作中验证渲染、键盘行为和结果回读。需托管时使用用户已配置并授权的渠道，上传后回读并比对文件。

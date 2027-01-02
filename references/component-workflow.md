# React 组件工作流

按[UI 设计十一层](ui-layers.md)先确定任务、内容顺序和操作结果，再决定复用什么、组合什么、哪些部分值得原创。涉及 shadcn/ui、Magic UI 或 Motion 实现时，按[内置官方 Skill](official-skills.md)读取对应规则。

## 选择组件和组合方式

Joyally 自有 React Web 统一采用项目内维护的 shadcn/ui 组件层，基础库使用 Base UI。初始化时建立本地组件基线，添加组件后检查导入，避免业务页面直接引入 Base UI、Radix 或其他底层 primitive。外部存量项目遵循其既有协议。Ant Design 用于参考中后台密度、表单布局和设计变量分层。仅需展示代码时复用 Code Block，需要编辑和补全时再评估 Monaco Editor。

1. **确认项目基础。** 读项目指令、`components.json`、实际组件目录、主题变量与包管理器。先查真实页面的用例，保留现有 API、业务变体、路由和数据契约。H5 和 [Chrome 扩展](chrome-extension-ui.md)先按平台选技术，采用 React Web 后再走本流程。React Native、静态报告与 HTML 演示稿沿各自路径。
2. **补齐基础控件。** Joyally 自有新中后台与交互 Demo 使用 Next.js App Router。新建 Joyally React Web 项目用官方 CLI 的 `add --all` 建立完整 [shadcn/ui 基础](https://ui.shadcn.com/docs/components)，选定[手绘主题](hand-drawn.md)时改用 `@looseleaf/looseleaf` 完整 registry。存量项目优先复用，仅补缺项。安装前查看项目对应 CLI 的 `--help`，更新后逐文件审查差异。
3. **按业务组合。** 例如用 Table 组合筛选、排序与空状态，用 Calendar 和 Popover 组合日期选择。对话或 Agent 任务按需采用 [shadcn/ui AI Elements](https://ui.shadcn.com/docs/ai-elements) 模式，用本地组件组合消息、来源和工具状态。由业务数据决定可显示的引用、操作和进度，保留取消、失败与恢复路径。
4. **完成页面设计。** 按[项目主题与组件状态](react-design-system.md)和 [token 契约](token-contract.md)统一颜色、密度、排版与焦点。业务页面只能使用项目内 shadcn/ui 组件层，不能裸写 `button`、`input`、`textarea`、`select`、`label`、`dialog`、`details`、`summary` 或直接使用底层 primitive。模型可依任务原创布局、内容层级和交互，复用成熟控件的键盘与辅助技术行为。处理[反馈与动效](feedback-and-motion.md)先明确状态和恢复方式。状态清楚可直接更新，需要过渡先看内置行为与 CSS，再按需选 Motion。

## 参考与接入分开判断

[后台设计候选](admin-workspace.md#后台设计候选)中的 Magic UI、Lucian UX/UI 等，以及 [React Bits](https://www.reactbits.dev/) 都可提供局部设计参考。后台、交互 Demo 和展示页均可完全用项目已有组件完成。

| 本次选择 | 交付时核对 |
| --- | --- |
| 借鉴交互或视觉 | 说明借鉴了哪个细节、如何适配项目。用现有组件实现即可。 |
| 采用或移植外部源码 | 核对上游链接、版本、许可与署名，记录目标文件、改动和实际渲染位置。 |
| 引入运行时依赖 | 另查现有能力能否覆盖，核对引入包、版本、构建与性能影响。 |

例如参考活动列表的逐项呈现后，可让现有列表用 CSS 高亮新到记录。时间顺序和状态文字在关闭动画后仍清晰，且无需安装示例库。

## 在使用入口验收

在真实页面检查桌面、窄屏、键盘和减少动态效果。核对主题样式及默认、悬停、聚焦、禁用、加载、空态、失败与成功等适用状态。手绘主题另核对 registry 覆盖、同类控件外观和 seed 生成的 SVG 在 SSR 与 hydration 后的一致性。分别记录源码、构建、实际操作和结果回查，验证目录链接可读。通知、持续状态与错误恢复见[反馈选型](feedback-and-motion.md)。

## Joyally Design 组件展示

[组件库](https://joyally-design.youngjunning.com/components/)展示具有独立用途的 Joyally 组合组件，提供真实预览、可复制源码与适配说明。基础控件和 AI 组合模式直接链接上游文档，项目仍可复用已有实现。

工作台页头需要把标题、摘要和一幅插画放在同一构图内时，可使用 [ScenicBanner](../website/components/joyally/scenic-banner.tsx) 和[配套 CSS](../website/components/joyally/scenic-banner.module.css)。标题层级由 `heading` 指定。插画放进 `artwork`，文字、状态和可操作内容放在 `children`。保留标题背后的远景，局部提高文字对比度。默认显示浅边框，使用 `bordered={false}` 去掉外框。窄容器会将图像下移。

实现后台页面前按[后台实现要求](admin-workspace.md#后台实现要求)确定共享组件、间距、表格列和窄屏策略，并按[控件选型](admin-workspace.md#控件选型)接入交互。交付验证见[后台实现审查](admin-workspace.md#后台实现审查)。

给编码 Agent 的任务可以这样写：

> `$joyally-design 在这个 React 中后台实现任务列表。先检查现有组件与主题；选用 Button、Input、Select、Table 和反馈组件，在现有数据层上组合搜索、筛选、分页与空状态。保留项目业务逻辑，验证窄屏、键盘和错误恢复，并列出实际使用的组件源码路径。`

选用外部源码时查阅 [Magic UI 安装入口](https://magicui.design/docs/installation)或 [React Bits 安装入口](https://www.reactbits.dev/get-started/installation)，保留对应许可。[React Bits 许可](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md)使用 MIT + Commons Clause，组件源码留在使用它的应用内，不随 Joyally Design 技能或独立组件包再分发。

---
name: joyally-design
description: 设计、新建、精修、重做或评审移动 App、落地页、桌面应用、Chrome 扩展与企业中后台。支持 Web、macOS、iOS、Android 和 React Native。按场景选择组件、通知、反馈和动效，创建或重做整套视觉主题，核验语义色、组件状态与可访问性。也可将材料排成 HTML 报告、演示稿和分享卡片。
metadata:
  author: 杨俊宁
  email: luozhu2021@gmail.com
---

# Joyally Design

从一个使用者要完成的任务开始，交付能打开、能操作、能查验结果的作品。用户只要求方案或评审时保持相应范围。参见[快速上手](README.md#快速上手)和[设计流程](DESIGN_PROCESS.md)。

## 1. 明确任务

先读用户提供的项目、截图或原稿。说清谁从哪里进入、要做什么、完成后应看到什么。只有缺失信息会改变核心结果且无法核实时才询问。

- **新建**用[轻路径](references/light-path.md)做一条有真实内容的代表流程。原型用明示的示例数据，接入业务前核对现有权限、组件与接口。
- **改进现有页面**先实际操作。指定的局部修复直接做；按需选择[精修](references/existing-polish.md)、[调整流程](references/existing-project.md)或[整体重做](references/task-redesign.md)。保留有效功能、数据和入口。
- **只读评审**按[评审方法](references/task-review.md)复走任务，交付按影响排序的问题、位置、复现条件和改法。保持项目和业务数据原状。

## 2. 选择界面

选最接近的一个入口。在本 Skill 目录运行 `node scripts/design-engine.mjs apps` 查看全部任务。用 `apps dispatch --mode review` 取得特定评审任务、验收要点、离线指南路径和在线案例。示例的配色、文案和技术栈服从目标项目。

| 应用类型 | 先决定什么 | 交付时实际检查 |
| --- | --- | --- |
| 移动 App · `app` | 按运行环境选 [H5](references/h5-ui.md)、[iOS](references/ios.md)、[Android](references/android.md) 或 [React Native](references/react-native.md) | 单手操作、安全区、返回、软键盘与中断恢复 |
| 落地页 · `landing` | [品牌与产品页面](references/web-landing-page.md)先明确访客判断、证明材料和主行动。改版先[复走旧版任务](references/web-landing-page.md#换主题时保留好用的布局)，再选构图。[场景叙事型 Hero](references/scenic-narrative-hero.md) 由 joyally-illust 维护和主导，含静态版。整页由 Design 集成并验收 | 手机与桌面首屏能看懂用途、看到依据并开始操作。切换示例后验证结果和去向 |
| 桌面应用 · `desktop` | [桌面工作区](references/direction-workspace.md)区分导航、工作对象和检查器；[macOS](references/macos.md)优先原生约定 | 调整窗口、切换对象、用快捷键操作、重新打开保存内容 |
| Chrome 扩展 · `extension` | [扩展专项](references/chrome-extension-ui.md)按任务时长与页面关系选 popup、侧栏、设置页、独立窗口或浮层 | 真实扩展安装后查入口、权限、CSP、失焦与状态恢复 |
| 企业中后台 · `enterprise` | 新建 Joyally 自有 Web 中后台及其交互 Demo 默认使用 Next.js App Router。存量沿用现有框架。[工作台](references/admin-workspace.md)围绕一条业务记录安排搜索、批量操作与回查 | 查权限、空态、部分失败、恢复、通知与键盘焦点 |

其他产品按[领域](DESIGN_PROCESS.md#选择领域)选工作区、内容浏览或游玩。跨平台共用[设计约定](references/design-contracts.md#跨平台路径)，按目标端分别实现和验收。

**材料交付**从读者和输出格式选择。[报告](references/html-reports.md)用 `report` 排结论、证据与行动，核对窄屏和打印分页。[演示稿](references/presentations.md)用 `deck` 生成逐页 HTML，试播、查讲稿和离线资源，按需检查导出件；可编辑 PPTX 另选格式工具。[卡片](references/social-cards.md)用 `social-card` 排版、`social-render` 导出，核对 PNG 的裁切、文字与署名，交回源文件。

## 3. 组织视觉

- 涉及项目界面，先运行 `node <本 Skill 目录>/scripts/design-engine.mjs themes <项目根目录>`。按[项目主题](references/project-themes.md)核对默认值、作用区域和现有差异。共享控件逐主题验收，改公共主题反查消费者。青山湖 Web 用[公共材质](assets/qingshan-lake.css)。
- 用户说「卡片」时先看框里重复的单元。文件、模板、搜索结果等需要连续扫读的对象，先试[一组资源行](references/resource-rows.md)，保留可识别的图标、名称与判断依据，把常用动作排在同一端。查找项目已有的好例子，用长短不同的多条内容比较。换主题也保留有效的结构。独立展示的内容查[卡片构型](references/cards.md)。
- 新建或重排时先按[布局选型与压力测试](references/grid-systems.md#布局选型与压力测试)比较同一批真实内容的两种排布，说明保留方案的理由。再用[网格](references/grid-systems.md)和[排版](references/typography.md)确定主次、阅读顺序、回退字体与换行。用[视觉检查](references/anti-ai-taste.md)去掉无职责的装饰。整套主题按[主题制作](references/theme-creation.md)对照同一任务下的布局、组件与语义色，[手绘主题](references/hand-drawn.md)按选定需求启用。
- 浅色 App 需要重新安排信息层次时，使用[浅色 App 层次指令](references/light-app-hierarchy.md)把淡彩分组、操作聚焦、任务分区、内容优先和调节有序写成可实现的布局、Token、交互与验收要求。它服务于界面层次，不能用来替代真实业务状态或只靠装饰制造优先级。
- 用 [UI 设计十一层](references/ui-layers.md)划分职责。基础组件层、AI 组件层与交互与动效层决定如何操作。设计来源层、设计规范层和页面设计层确定依据与布局。业务交互模式层明确流程和风险，反馈与状态层安排等待、结果和恢复，视觉表现层负责插画与场景叙事。平台适配层核对宿主约束，设计验收层串起证据。只展开相关层。
- 视觉组织贯穿从容感、秩序感与克制感。先让任务、内容、状态和下一步稳定可见，再用主题、材质与动效建立气质；每项装饰都要有职责，去掉它后仍须能完成任务。具体判断见[主题与交付约定](references/design-contracts.md#从容感秩序感与克制感)。
- Joyally 自有 React Web 统一使用项目内维护的 shadcn/ui 组件层，基础库采用 Base UI，按需组合 AI Elements。这条组件基础规则只约束 React Web，不强加给 H5 或浏览器扩展。React Web 业务页面不得直接写原生交互控件，也不得直接引入 Base UI、Radix 或其他底层 primitive；按钮、表单、菜单、弹窗、抽屉、标签页、选择器和反馈都从项目内组件层接入。H5 和浏览器扩展按各自平台专项选定并维护一套组件基础，选择后同样禁止逐页手写默认交互外观。过渡按需用 CSS 或 Motion。Motion 不等于装饰，先用它表达空间连续、状态因果和品牌节奏，再检查减弱动效和无动画状态。解决确认、通知、加载或主题串色问题时查[职责与验收对照](references/ui-layers.md#常见问题怎么分层)。
- Lucian、Magic UI 等提供可选参考。允许模型自主构图和原创业务交互，遵循目标项目的主题与行为约定。参考案例不要求安装或渲染该库。实际采用源码时再按[组件工作流](references/component-workflow.md)和[官方 Skill 索引](references/official-skills.md)核对实现。

## 4. 设计反馈

**Web 下拉**（含局部修改、筛选、对象切换和示例）先找项目共享 Select，需搜索时用 Combobox。触发器和展开面板都由组件绘制，禁止用可见原生 `<select>`、NativeSelect 或只换箭头的包装。保留组件内部隐藏的表单同步节点。按[控件选型](references/admin-workspace.md#控件选型)实测展开、键盘、取消与选值结果。

**后台默认检查[动效与反馈选型](references/admin-workspace.md#动效与反馈选型)**，覆盖单页、局部精修、交互 Demo 和只读评审。逐项判断结果是否可见、是否持续、能否撤销与如何恢复。其他 Web 任务按[反馈场景](references/feedback-and-motion.md)选型。可见状态就地更新，短回执可用通知，持续错误留在受影响的位置。避免反馈推动工作区跳动。

遇到异步内容，默认检查[加载与切页](references/feedback-and-motion.md#加载与切页)。区分页面首次进入、站内跳转、局部加载、后台刷新与操作提交。保留还可用的导航和内容，按最终布局预留空间，核对快速完成、慢网和中途改道时的真实画面。

过渡需要解释状态变化。按[动效](references/motion.md)检查快速重复、中断、反向与减少动态效果。复杂惯性、物体运动或循环衔接需要专项调试时，可请 `joyally-motion` 协作。手机手势按[交互配方](references/app-interactions.md)写状态与时间线。Web 控件保留[一层键盘焦点](references/interaction-and-state.md#单层焦点指示)。

检查搜索列表、菜单和侧栏中[选中态的重复强调](references/anti-ai-taste.md#选中态的重复强调)。当前项已清晰可辨时，去掉多余的侧条、局部描边和装饰性阴影，优先检查沿大圆角弯曲的单侧描边。单选菜单用底色和字重标明当前项，移除默认对号和占位，保留选中语义。

## 5. 验证结果

Web 下拉在数据加载后运行 `shoot.mjs --gates`，关闭和展开各验一次。记录使用的组件路径、展开画面和选值后的业务变化。只有触发器截图时，展开态仍待验证。

按场景核对分层选择与跳过理由。用 `node scripts/design-engine.mjs layers dispatch` 查看批量发货的十一层，追加 `--layer feedback` 只看反馈。维护应用案例时运行 `node scripts/design-engine.mjs layers --check` 查缺项，另行实测。

从实际入口操作，覆盖主流程、取消、失败和恢复。对照原有功能，检查窄屏、键盘或触控、辅助技术和减少动态效果。改按钮、主题、共享样式或移动操作区时执行[按钮状态验收](references/validation.md#button-state-contrast)。Web 用 `shoot.mjs --gates` 分开检查文字、图标在悬停、键盘焦点、按下与禁用态的对比度，低对比度先修复，无数值的状态人工复核。

按[验收约定](references/validation.md)交付可打开的页面、文件或可复现的问题，分别报告源码检查、画面、实际操作、设备和导出结果，标明假设与未验证项。生成文件放在新输出目录，外部发布按授权办理并回读。

[专项与工具索引](references/capability-routing.md)收录深度方法和命令。页面、版式与交互由本 Skill 负责。按需交给 `joyally-writing` 改稿、`joyally-image` 处理像素素材、`joyally-charts` 做数据图表、`joyally-diagrams` 做结构图、`joyally-icons` 做独立图标。已有材料可直接使用。

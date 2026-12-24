# Chrome 扩展界面

从 [主入口](../SKILL.md) 进入 Chrome 扩展的 popup、options、side panel、独立窗口或网页内浮层设计与实现时读取。这里单独规定扩展的入口职责、UI、技术栈和安装包验收；业务 API、数据模型与服务端归目标项目管理。扩展图标的独立设计、尺寸适配与真实工具栏验收交给 `joyally-icons`。

## 先定入口与职责

按用户完成任务时需要停留的时长和网页上下文选入口，不把同一功能复制到所有表面。[Chrome 扩展 UI 文档](https://developer.chrome.com/docs/extensions/develop/ui)列出这些入口：

| 入口 | 适合承载 | 设计检查 |
| --- | --- | --- |
| Popup | 点击工具栏图标后的短操作和当前页状态 | 关闭后任务能否恢复；长流程是否应转到 side panel 或独立页 |
| Side panel | 浏览网页时持续参考、比较或编辑 | 页面与面板的上下文同步、窄宽、滚动与切换标签后的状态 |
| Options | 低频设置、账户与偏好 | 保存反馈、错误恢复和重新打开后的值 |
| 独立窗口／扩展页 | 需要更大空间的多步骤任务 | 导航、返回、窗口尺寸和多实例状态 |
| 网页内浮层 | 必须贴近页面对象的标注、选择或操作 | 与宿主页面的样式、层级、焦点和事件隔离；受限页面上的可用性 |

交付前写明本次涉及哪些入口、各自唯一的主任务，以及 popup、页面和后台之间传递什么状态。

### 侧栏底部导航

悬浮在滚动列表上的底部 Tab 使用接近不透明的主题背景，保留轻微透底。背景不透明度可从 94% 起调，只调整背景层。滚动内容经过导航栏下方时，在浅色和深色主题下分别检查文字、图标、激活态和键盘焦点是否清楚。

## 技术栈决策

Joyally 自有**新扩展**默认使用 Manifest V3、TypeScript 和 [WXT](https://wxt.dev/guide/essentials/entrypoints.html) 管理 popup、options、side panel、background 与 content script 入口。WXT 负责扩展构建和入口，不是 UI 框架；UI 仍按下表选择，不因入口数量增加就默认引入 React 或 Vue。

| UI 组织方式 | 选择条件 | 样式与交付约束 |
| --- | --- | --- |
| 原生 DOM + TypeScript | 少量视图、表单、状态和事件；新扩展的默认起点 | 同时支持下文的 daisyUI 与 Preline UI；按实际画面和交互选一套组件基础，不逐页手写基础控件 |
| [Lit](https://lit.dev/docs/) Web Components | 需要跨入口复用产品特有组件，或网页内浮层特别需要组件级样式隔离 | 自有组件使用语义 tokens；引入第三方 Web Components 前验收主题与实际画面，Shadow DOM 不会自动接收页面级样式 |
| [Svelte](https://svelte.dev/docs/svelte/overview) | 有较多相互联动的状态和组件，希望由编译器生成界面更新代码 | 使用 WXT 的 Svelte 集成；需要可定制的完整组件时优先试 shadcn-svelte |

React、Vue 等适合已有代码复用、团队现行标准或特定组件依赖；仅有一个 popup 不构成采用它们的理由。先确认当前项目的源码、维护者熟悉度和需要复用的组件，再固定选择。

**存量扩展**先读取 `manifest.json`、构建配置、锁文件、现有组件、权限和目标 Chrome 版本，沿用稳定的框架与构建链；技术栈迁移另立范围和回归门禁。只有单入口、无现成构建链且确有简化收益时，才选择手管 Manifest 的轻量方案，并明确 TypeScript 与 CSS 的编译、打包和验收命令。不要把设计组件的选择误当作必须迁移运行时框架。

Manifest V3 的 background 是事件驱动的 service worker，不能把持久状态只放在全局变量；按用途使用扩展存储并让 popup、side panel、content script 通过明确的消息契约交互。[Chrome 生命周期文档](https://developer.chrome.com/docs/extensions/develop/concepts/service-workers/lifecycle)说明 worker 可能停止并重启。网页内浮层由 content script 接入，按需要隔离样式与事件，不把扩展 UI 的全局样式直接铺到宿主页面；WXT 的 [Shadow Root UI](https://wxt.dev/guide/essentials/content-scripts)可作为隔离容器，但要核对样式、字体尺寸和焦点在目标网页中的实际效果。[Chrome content script 文档](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts)说明其隔离执行环境。申请权限时按实际功能核对 `permissions`、`host_permissions` 和触发时机，不为方便预授予所有站点。

## 组件基础

不要把“组件行为完整”等同于“外观符合品牌”，也不要替用户给所有扩展选同一套 UI。daisyUI、Preline UI、shadcn-svelte + Bits UI 是三条并列的实施路径。先用同一份真实长度内容，在 popup 与最长流程所在入口比较按钮、表单、打开的选择器、弹层和空／错误状态；核对品牌 tokens、改造成本、安装包与许可，再为目标项目定一套组件基础：

| 候选 | 适用范围 | 必须核对 |
| --- | --- | --- |
| [daisyUI](https://daisyui.com/docs/install/) | 原生 DOM + TypeScript 或现有 Tailwind 项目，重视轻量、主题切换与直接使用 HTML | 原生 [Select](https://daisyui.com/components/select/) 的展开菜单可能沿用系统外观；需要统一菜单表面时补充成熟的行为组件并验证表单值，不能只给 `<select>` 加类名 |
| [Preline UI](https://preline.co/docs/) | 原生 DOM + TypeScript，希望比 daisyUI 有更多现成的页面模式、交互插件与视觉样板 | Tailwind 构建与 JS 初始化；[Advanced Select](https://preline.co/docs/components/advanced-select.html)等插件的展开态、键盘与包体；[MIT 与 Fair Use 双许可](https://preline.co/docs/license.html)是否适合目标项目 |
| [shadcn-svelte](https://www.shadcn-svelte.com/docs/components/select) + [Bits UI](https://bits-ui.com/docs/components/select) | 接受 Svelte，希望沿用 shadcn 风格并能改组件源码 | WXT 的 Svelte 集成、组件依赖、Popup 体积与内容脚本隔离；Select 的键盘、焦点与选值回填 |

三套可分别用于不同扩展，也可用于同一需求的并排方案对比；单个正式页面只采用定稿的一套组件基础。产品明确要 Material 3 时再评估 [mdui 2](https://www.mdui.org/en/)；Web Awesome Core 不作为默认 UI。不得为了一个下拉框把两套完整组件库装进同一页面。

## 控件外观硬门禁

语义 HTML 是组件结构，不是默认皮肤。面向用户的按钮、输入、选择、文本域、弹窗及其他可操作元素，必须使用选定组件库的完整组件、项目共享组件或经过实际验收的完整变体；只有一个无实际样式的 class 名不算通过。普通文本和只读结构可以使用语义 HTML，但页面不得出现浏览器裸按钮、裸输入框、裸下拉框或其他默认交互外观。

浏览器或操作系统拥有的内部表面不冒充可完全换肤：原生日期／时间／颜色面板、文件选择器、`select` 展开菜单、Chrome 权限弹窗和工具栏菜单可能仍由 Chrome 或系统绘制。先完整设计调用它们的外层控件；产品确实要求控制内部画面时，改用具备键盘、焦点、读屏和恢复行为的成熟自定义组件，并单独验收，不以隐藏默认箭头或 `appearance: none` 充当完成。

从 npm 只引入实际使用的组件、插件和样式，核对构建后的包体、字体、图标与许可文件。使用 Tailwind 时，状态或变体 class 应使用可静态发现的完整字符串映射，不用 `btn-${state}`、`bg-${color}` 一类运行时拼接；生成的 CSS 随安装包本地提供。安装方式以当前组件官方文档和项目锁文件为准，不照抄旧版配置。

扩展页面中的生成 CSS、脚本、字体和图标随 Manifest V3 安装包本地提供，不在运行时从 CDN 加载代码。构建产物只包含本扩展实际使用的样式与资源；核对打包清单、CSP 和相对路径。

保留项目已有的值、事件、表单提交和状态恢复语义。在源码检查所有交互元素均命中获准组件类，并将实际构建包以解压方式安装到目标 Chrome，逐一打开本次涉及的 popup、side panel、options、独立窗口和网页内浮层，检查 default、hover、focus-visible、disabled、loading、error、长文本和窄宽状态；展开选择器和菜单，核对键盘、焦点、读屏名称、选值回填和弹层裁切。关闭重开 popup、切换标签页并重启 background 后，回读应保留的状态。最终安装包回读 Manifest、权限、编译 CSS、脚本与资源，核对 CSP 和相对路径；源码中有 class 或依赖已安装都不算实际渲染通过。选择手绘主题时完整使用 Looseleaf registry，并把字体、SVG 绘制层和组件依赖一起打入扩展包；不得在运行时从外部站点加载代码或字体。

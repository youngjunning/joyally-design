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

## 技术栈决策

Joyally 自有**新扩展**默认使用 Manifest V3、TypeScript 和 [WXT](https://wxt.dev/guide/essentials/entrypoints.html) 管理 popup、options、side panel、background 与 content script 入口；UI 使用下文的 Tailwind CSS + daisyUI。简单页面优先用原生 DOM + TypeScript；只有跨入口共享复杂状态、组件组合或既有产品代码需要时才选 React、Vue 等框架。不要因扩展有多个入口就默认加入 React。

**存量扩展**先读取 `manifest.json`、构建配置、锁文件、现有组件、权限和目标 Chrome 版本，沿用稳定的框架与构建链；技术栈迁移另立范围和回归门禁。只有单入口、无现成构建链且确有简化收益时，才选择手管 Manifest 的轻量方案，并明确 TypeScript 与 CSS 的编译、打包和验收命令。不要把设计组件的选择误当作必须迁移运行时框架。

Manifest V3 的 background 是事件驱动的 service worker，不能把持久状态只放在全局变量；按用途使用扩展存储并让 popup、side panel、content script 通过明确的消息契约交互。[Chrome 生命周期文档](https://developer.chrome.com/docs/extensions/develop/concepts/service-workers/lifecycle)说明 worker 可能停止并重启。网页内浮层由 content script 接入，按需要隔离样式与事件，不把扩展 UI 的全局样式直接铺到宿主页面。[Chrome content script 文档](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts)说明其隔离执行环境。申请权限时按实际功能核对 `permissions`、`host_permissions` 和触发时机，不为方便预授予所有站点。

## 组件基础

Joyally 自有 Chrome 扩展新界面使用 [Tailwind CSS](https://tailwindcss.com/docs/styling-with-utility-classes) + [daisyUI](https://daisyui.com/docs/install/)：daisyUI 是 Tailwind 的组件层，不是二选一。按钮、输入、选择、文本域、复选、单选、切换、菜单、标签页、弹窗与提示等基础控件先使用 daisyUI 组件类；Tailwind utilities 用于布局、响应式、密度和确有必要的局部变体，不用 utilities 为每个页面重新手写一套基础控件。React、Vue 与原生 HTML/JavaScript 扩展共用这条组件基线，框架只决定组合方式。

存量扩展已有成熟组件体系时先沿用，不为统一名称强制迁移；本次新增或触达的控件必须继续使用该体系的组件或完整变体。只有现有基础无法满足需求且迁移范围已经确认时才切换到 Tailwind CSS + daisyUI。主题从项目语义 tokens 派生为自有 daisyUI theme，不把内置主题皮肤直接当作产品设计完成。

## 控件外观硬门禁

语义 HTML 是组件结构，不是默认皮肤。面向用户的 `<button>`、`<input>`、`<select>`、`<textarea>`、`<dialog>` 及其他可操作元素，必须命中 daisyUI 组件类、项目共享组件类或现有组件库的完整样式；只有一个无实际样式的 class 名不算通过。普通文本和只读结构可以使用语义 HTML，但页面不得出现浏览器裸按钮、裸输入框、裸下拉框或其他默认交互外观。

浏览器或操作系统拥有的内部表面不冒充可完全换肤：原生日期／时间／颜色面板、文件选择器、`select` 展开菜单、Chrome 权限弹窗和工具栏菜单可能仍由 Chrome 或系统绘制。先完整设计调用它们的外层控件；产品确实要求控制内部画面时，改用具备键盘、焦点、读屏和恢复行为的成熟自定义组件，并单独验收，不以隐藏默认箭头或 `appearance: none` 充当完成。

Tailwind 会从源码中的完整 class token 生成实际 CSS。状态或变体 class 使用可静态发现的完整字符串映射，不用 `btn-${state}`、`bg-${color}` 一类运行时拼接。编译后的 CSS 随扩展安装包本地提供；沿用轻量方案时也要有确定的 CSS 构建步骤。安装方式以当前 [daisyUI 官方文档](https://daisyui.com/docs/install/)和项目锁文件为准，不照抄旧版配置。

扩展页面中的生成 CSS、脚本、字体和图标随 Manifest V3 安装包本地提供，不在运行时从 CDN 加载代码。构建产物只包含本扩展实际使用的样式与资源；核对打包清单、CSP 和相对路径。

保留项目已有的值、事件、表单提交和状态恢复语义。在源码检查所有交互元素均命中获准组件类，并将实际构建包以解压方式安装到目标 Chrome，逐一打开本次涉及的 popup、side panel、options、独立窗口和网页内浮层，检查 default、hover、focus-visible、disabled、loading、error、长文本和窄宽状态；展开选择器和菜单，核对键盘、焦点、读屏名称、选值回填和弹层裁切。关闭重开 popup、切换标签页并重启 background 后，回读应保留的状态。最终安装包回读 Manifest、权限、编译 CSS、脚本与资源，核对 CSP 和相对路径；源码中有 class 或依赖已安装都不算实际渲染通过。选择手绘主题时完整使用 Looseleaf registry，并把字体、SVG 绘制层和组件依赖一起打入扩展包；不得在运行时从外部站点加载代码或字体。

# Chrome 扩展界面

从 [主入口](../SKILL.md) 进入 Chrome 扩展的 popup、options、side panel 或独立窗口设计时读取。扩展图标的独立设计、尺寸适配与真实工具栏验收交给 `joyally-icons`。

## 组件基础

Joyally 自有 Chrome 扩展新界面使用 [Tailwind CSS](https://tailwindcss.com/docs/styling-with-utility-classes) + [daisyUI](https://daisyui.com/docs/install/)：daisyUI 是 Tailwind 的组件层，不是二选一。按钮、输入、选择、文本域、复选、单选、切换、菜单、标签页、弹窗与提示等基础控件先使用 daisyUI 组件类；Tailwind utilities 用于布局、响应式、密度和确有必要的局部变体，不用 utilities 为每个页面重新手写一套基础控件。React、Vue 与原生 HTML/JavaScript 扩展共用这条组件基线，框架只决定组合方式。

存量扩展已有成熟组件体系时先沿用，不为统一名称强制迁移；本次新增或触达的控件必须继续使用该体系的组件或完整变体。只有现有基础无法满足需求且迁移范围已经确认时才切换到 Tailwind CSS + daisyUI。主题从项目语义 tokens 派生为自有 daisyUI theme，不把内置主题皮肤直接当作产品设计完成。

## 控件外观硬门禁

语义 HTML 是组件结构，不是默认皮肤。面向用户的 `<button>`、`<input>`、`<select>`、`<textarea>`、`<dialog>` 及其他可操作元素，必须命中 daisyUI 组件类、项目共享组件类或现有组件库的完整样式；只有一个无实际样式的 class 名不算通过。普通文本和只读结构可以使用语义 HTML，但页面不得出现浏览器裸按钮、裸输入框、裸下拉框或其他默认交互外观。

浏览器或操作系统拥有的内部表面不冒充可完全换肤：原生日期／时间／颜色面板、文件选择器、`select` 展开菜单、Chrome 权限弹窗和工具栏菜单可能仍由 Chrome 或系统绘制。先完整设计调用它们的外层控件；产品确实要求控制内部画面时，改用具备键盘、焦点、读屏和恢复行为的成熟自定义组件，并单独验收，不以隐藏默认箭头或 `appearance: none` 充当完成。

Tailwind 会从源码中的完整 class token 生成实际 CSS。状态或变体 class 使用可静态发现的完整字符串映射，不用 `btn-${state}`、`bg-${color}` 一类运行时拼接。编译后的 CSS 随扩展安装包本地提供；JavaScript 可以继续采用 zero-bundler，CSS 编译是独立、确定性的构建步骤，不要求为运行时代码引入 bundler。

扩展页面中的生成 CSS、脚本、字体和图标随 Manifest V3 安装包本地提供，不在运行时从 CDN 加载代码。构建产物只包含本扩展实际使用的样式与资源；核对打包清单、CSP 和相对路径。

保留项目已有的值、事件、表单提交和状态恢复语义。在源码检查所有交互元素均命中获准组件类，并在实际 popup、side panel、options 与独立窗口检查 default、hover、focus-visible、disabled、loading、error、长文本和窄宽状态；同时核对键盘操作、焦点、读屏名称和弹层裁切。最终安装包回读编译 CSS 与资源，不把依赖已安装或源码中出现 class 当成实际渲染通过。选择手绘主题时完整使用 Looseleaf registry，并把字体、SVG 绘制层和组件依赖一起打入扩展包；不得在运行时从外部站点加载代码或字体。

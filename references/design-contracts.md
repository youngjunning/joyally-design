# 主题与交付约定

需要选择品牌主题、在目标平台映射组件，或协调多种交付物时，按相应小节取用。任务分流见 [Agent 入口](../SKILL.md)。

## 视觉主题与角色

Joyally Design 是跨平台的设计方法与实现契约：从产品目标、读者、品牌和使用情境出发，形成语义 tokens、组件行为、内容层级和可验证的交付。现有并列主题包括「青山湖」「西湖」「苏州园林」「马尔代夫」「阿尔卑斯雪山」、[香奈儿精致风](fashion-xiaoxiang.md)、[太空](space.md)、[Looseleaf 手绘](hand-drawn.md)、[素境](quiet-plain.md)与[英伦老钱风](british-heritage.md)。青山湖画册收录四季各 8 张实拍，季节依据和授权范围见[参考目录](../assets/references/qingshan-lake/README.md)；西湖、苏州园林、马尔代夫、阿尔卑斯雪山、香奈儿精致风与太空各有 20 张可追溯参考画面。前五套按[景观视觉规则](visual-language.md)观察地点，香奈儿精致风观察包袋、山茶花、巴黎夜景、服装细节与编辑呈现；太空主题从真实拍摄与观测影像中的轨道、行星地平线和空间关系建立视觉方向；多帧拼接或科学波段着色需说明。手绘主题以 [Looseleaf](https://github.com/kevintngo/looseleaf) 的完整 shadcn registry、纸笔视觉语法和可访问状态为实现来源，核对记录见[来源目录](../assets/references/looseleaf/README.md)。各主题共用操作语义、组件状态与可读性契约。既有参考画面位于[青山湖](../assets/references/qingshan-lake/README.md)、[西湖](../assets/references/west-lake/README.md)、[苏州园林](../assets/references/suzhou-gardens/README.md)、[马尔代夫](../assets/references/maldives/README.md)、[阿尔卑斯雪山](../assets/references/alpine-snow-mountains/README.md)、[香奈儿精致风](../assets/references/xiaoxiang/README.md)与[太空](../assets/references/space/README.md)；苏州园林同时包含[留园画面](../assets/references/lingering-garden/README.md)。服务其他品牌时保留设计方法和语义契约，视觉按该品牌派生。三位角色的参考素材随包保留，产品服务和上传配置由使用项目管理。

当用户明确需要小界、小萌或小南时，按[角色参考素材](character-assets.md)取用随包全身像、上半身图与头像；通用设计不默认植入角色。

## 跨平台路径

按[平台适配层](ui-layers.md#11-平台适配层--platform)映射同一任务在各端的操作、权限、退出与恢复。

先盘点产品任务、既有 tokens、共享组件、输入方式和信息密度，保留平台原生导航。交付界面先确定组件来源：已有项目使用现行组件库和样式体系；没有组件基础时按目标平台选定并记录，不把逐页手写原生控件样式当作默认方案。Joyally Design 管理语义 tokens、共享组件变体、交互状态和页面组合，具体控件由所选平台组件基础承载。所有平台先读 [统一 token 契约](token-contract.md) 与 [验收](validation.md)，再选择对应参考：

按 [UI 设计十一层](ui-layers.md)组织 Web 界面。新建 Joyally React Web 项目默认采用 shadcn/ui，Agent 界面按需选用其中的 AI Elements 组合模式。视觉主题按产品品牌与任务选择，[Looseleaf 手绘](hand-drawn.md)是其中一个可选主题。

| 目标 | 参考 |
| --- | --- |
| macOS / SwiftUI / AppKit | [macOS](macos.md) |
| iPhone / iPad | [iOS](ios.md) |
| Android 原生 App / Compose | [Android](android.md)；使用 Jetpack Compose Material 3 |
| React Native / Expo | [React Native](react-native.md) |
| H5 页面 | [H5 界面](h5-ui.md)；Joyally 自有 React 新界面使用 shadcn/ui，非 React 或存量项目沿用现有组件基础 |
| 中后台／工作台（Next.js Web） | 从[后台工作台](admin-workspace.md)确定框架、组件和代表流程。需要详细的组件语义、密度及状态实现时读 [React 设计系统](react-design-system.md) |
| 落地页（含官网首页、产品介绍页） | [Landing page](web-landing-page.md)。按实际平台选组件基础，围绕产品证据和主行动组织页面。制作产品界面演示、Banner 或 Bento 展示素材时读 [StageShow 接入](stageshow.md) |
| Chrome 扩展 | [扩展专项](chrome-extension-ui.md)；Joyally 自有新扩展默认 Manifest V3 + TypeScript + WXT，daisyUI、Preline UI、shadcn-svelte + Bits UI 三条 UI 路径均受支持，按入口、品牌和交互实测选定；存量扩展沿用成熟技术栈与组件基础，所有面向用户的交互控件都须有完整组件样式 |
| Chrome 扩展图标 | `joyally-icons`；本 Skill 只负责扩展页面视觉系统与图标在页面中的集成 |

Joyally 自有的 Next.js Web 产品和可交互 Demo 在项目内维护基础控件和业务组合组件。HTML 报告、静态介绍页和 HTML PPT 按各自交付模式处理。H5 与 Chrome 扩展按平台路径处理触控、尺寸、CSP 和打包。存量项目沿用已有组件体系并按获准范围升级。验收时从实际页面核对组件源码、导入、渲染状态和关键交互，仅作设计参考的来源单列。

组件门禁随平台走。React Web 使用项目内 shadcn/ui 组件层和 Base UI 基础，H5 使用项目现有或按移动场景选定的组件基础，浏览器扩展使用扩展专项选定的 daisyUI、Preline UI、shadcn-svelte + Bits UI 或其他获准方案。各平台都禁止逐页手写默认交互外观，平台原生能力只在对应专项明确允许的日期、时间、颜色、文件、权限或导航场景中保留。

移动端保留原生触控热区与字体缩放；桌面根据任务选择信息密度。先布局与层级，再语义颜色、表面、组件状态，最后加入品牌氛围与动效。原生示例和随包湖色预设见 [平台视觉参考](native-visual-system.md)。

## 设计契约

内容和可读性先于氛围。正文、表格、日志与证据使用足够清晰的表面；品牌色、材质、字体与图像由具体项目确定。Joyally 品牌先按任务和已有品牌环境选择视觉主题；选用前五套景观主题时读[景观视觉规则](visual-language.md)，选用香奈儿精致风时读[香奈儿精致风主题](fashion-xiaoxiang.md)和[参考画面](../assets/references/xiaoxiang/README.md)，选用太空时读[太空主题](space.md)，选用手绘时读[手绘主题](hand-drawn.md)并让 React Web 的完整组件基线来自 Looseleaf umbrella registry。选用英伦老钱风时读[书房取材与配色](british-heritage.md)。选用素境时读[素境主题](quiet-plain.md)与[语义 token 样本](../assets/quiet-plain-theme.tokens.json)；选用阿尔卑斯雪山时读[雪山主题细则](alpine-snow-mountains.md)，[平台视觉参考](native-visual-system.md)提供现有青山湖预设的具体映射。青山湖从四季画面提炼一套主题，不按季节切换；随包清玻璃、磨砂玻璃、青瓷釉和哑光青石 token 是该主题的材质样本。香奈儿精致风与太空分别提供独立的浅色与深色[语义 token 样本](../assets/xiaoxiang-theme.tokens.json)和[语义 token 样本](../assets/space-theme.tokens.json)；手绘提供与 Looseleaf 官方浅色纸张体系对应的[语义 token 样本](../assets/hand-drawn-theme.tokens.json)，深色模式须在目标项目另行完成变量、组件和对比度验收。其他主题进入产品时要完整映射相同语义 token 并验证。其他项目从自身品牌素材派生视觉语言。图表与报告共用语义配色。避免嵌套玻璃卡片、持续装饰动画与颜色单独表示状态。

### 从容感、秩序感与克制感

从容感、秩序感与克制感是跨主题的设计判断，不是新的视觉主题或装饰风格。它们共同要求界面让用户看得懂当前状况、知道下一步，并在完成任务时少做无关判断。

| 判断 | 设计落点 | 验收问题 |
| --- | --- | --- |
| 从容感 | 给主要内容、操作和反馈留出稳定空间。加载、展开和提交保留原有上下文，不用突然跳动、抢占式动效或密集提示催促用户。 | 用户能否在不追赶界面的情况下看清当前状态并继续操作？ |
| 秩序感 | 用单一清楚的标题层、对齐轴线、间距节奏和语义状态建立优先级。导航、主要内容、支持信息和危险操作各自有明确位置。 | 用户能否凭层级和位置判断先看什么、做什么以及结果在哪里？ |
| 克制感 | 每个颜色、材质、图像、圆角、阴影和动效都承担明确职责。完成层级和状态表达后，移除重复强调与无关装饰。 | 去掉背景、装饰或动效后，任务、状态和下一步是否仍然清楚？ |

设计时先固定用户任务、内容顺序和主操作，再用间距、表面、组件状态和动效表达这三项判断。它们不能削弱触控热区、键盘焦点、错误恢复、对比度或品牌辨识度。不同平台可以有不同密度和材料，但应保留同样的操作语义与验收问题。

新建界面在写 UI 或生成效果图前，先按[反模板感检查](anti-ai-taste.md)的“生成前约束”锁定产品对象、首屏主角与动作、视觉方向和要避免的无职责模板元素；将这些约束与界面需求一起交给生成工具。精修时先从实际画面定位问题，不凭风格标签重起方向。交付前再按同一检查核对任务焦点、内容顺序、容器职责、装饰语义、示例数据与状态反馈。把“AI 味”当作需要定位的可观察问题，不用颜色、圆角或渐变推断界面来源；具体问题和改法对照同一内容与视口验证。

语义 tokens 分为 seed、map、alias、component。Ant Design 提供分层与密度参考，Material 3 提供语义状态角色。Data Table、Date Picker 等由项目基础控件组合，沿用其键盘和无障碍行为。官网与中后台都可参考 Magic UI、Lucian UX/UI 或 React Bits，按目标产品的主题、状态和密度统一呈现。实际引入源码时按 [React 组件工作流](component-workflow.md)核对依赖、许可和交互。

页面按任务组织上下文、局部工具、主要内容与支持信息。多模块新布局先按[网格系统](grid-systems.md)确定内容量、对齐轴线、跨度和窄屏阅读顺序，再落实[间距契约](layout.md)；不以固定格数代替内容判断。只保留一个稳定标题层；selected、focus、loading 不推动布局。组件覆盖 default、hover、pressed、selected、focus、disabled、loading、empty、error、success，以及窄屏、reduced motion 和打印状态。

## 跨技能交接

- 每个联合任务只设一个主导 Skill。主导 Skill 按用户要求的最终交付物选定，负责拆分、组装、整体验收与交付；支持 Skill 只完成明确的子产物，不重新规划整个任务。
- `joyally-writing` 是读者、事实、论点、叙事结构与准确文案的责任人；Joyally Design 是视觉方向、构图规则、信息层级、版式与字体、品牌适配、交互、语义 tokens、组件状态与设计验收的责任人；`joyally-image` 是像素落成、角色身份连续性、生图/改图、图像格式与技术质量的责任人。
- 跨域变更回到对应责任人。本 Skill 可调整容器中的排版、换行与展示层级，但不自行改写已核定的事实、论点、长文案或图像内容；需要变更时提出具体约束并请原责任人返回新版。
- 交接使用最小可验收契约：用途与读者、已锁定内容、可变项、尺寸/格式、必须保留项和验收条件。支持产物返回后，主导 Skill 只验证集成与整体效果，不越界重做子产物。

用户明确指定一个 Skill 时，它默认为主导 Skill；同时指定多个时，按最终交付物确定唯一主导 Skill。若指定内容与所需交付物不匹配，保留用户意图并说明建议的交接，不由多个 Skill 并行争夺主导权。

当图像任务需要新建或改变视觉方向、构图体系、品牌语言、版式字体或审美标准时，由 Joyally Design 主导设计阶段，将经验收的设计 brief 交给 `joyally-image` 落成。已有明确设计 brief 的直接生图、局部改图、格式转换与图像技术修复无需重复设计。

## 静态与打印交付

给出用途与读者、锁定的事实和文案、页数或尺寸、阅读距离、打印要求和可编辑源文件格式。选择报告、逐页演示或社交卡片的一种路径，先用内容最密的一页试排。成品要检查长标题、图像比例、表格断页、来源和打印对比度。交付可编辑 PPTX 时需另选具备该格式能力的工具，并验证实物文件。

# 主题与交付约定

需要选择品牌主题、在目标平台映射组件，或协调多种交付物时，按相应小节取用。任务分流见 [Agent 入口](../SKILL.md)。

## 视觉主题与角色

Joyally Design 是跨平台的设计方法与实现契约：从产品目标、读者、品牌和使用情境出发，形成语义 tokens、组件行为、内容层级和可验证的交付。现有并列主题包括「青山湖」「西湖」「苏州园林」「马尔代夫」「阿尔卑斯雪山」、[香奈儿精致风](fashion-xiaoxiang.md)、[太空](space.md)、[手绘](hand-drawn.md)、[素境](quiet-plain.md)、[英伦老钱风](british-heritage.md)与[小可风格](xiaoke-style.md)。青山湖正在按四季各 5 张授权实拍重建参考画册，已核实数量和缺口见[参考目录](../assets/references/qingshan-lake/README.md)；西湖、苏州园林、马尔代夫、阿尔卑斯雪山、香奈儿精致风与太空各有 20 张可追溯参考画面。前五套按[景观视觉规则](visual-language.md)观察地点，香奈儿精致风观察包袋、山茶花、巴黎夜景、服装细节与编辑呈现；太空主题从真实拍摄与观测影像中的轨道、行星地平线和空间关系建立视觉方向；多帧拼接或科学波段着色需说明。手绘主题以 [Looseleaf](https://github.com/kevintngo/looseleaf) 的完整 shadcn registry、纸笔视觉语法和可访问状态为实现来源，核对记录见[来源目录](../assets/references/looseleaf/README.md)。各主题共用操作语义、组件状态与可读性契约。既有参考画面位于[青山湖](../assets/references/qingshan-lake/README.md)、[西湖](../assets/references/west-lake/README.md)、[苏州园林](../assets/references/suzhou-gardens/README.md)、[马尔代夫](../assets/references/maldives/README.md)、[阿尔卑斯雪山](../assets/references/alpine-snow-mountains/README.md)、[香奈儿精致风](../assets/references/xiaoxiang/README.md)与[太空](../assets/references/space/README.md)；苏州园林同时包含[留园画面](../assets/references/lingering-garden/README.md)。服务其他品牌时保留设计方法和语义契约，视觉按该品牌派生。三位角色的参考素材随包保留，产品服务和上传配置由使用项目管理。

当用户明确需要小界、小萌或小南时，按[角色参考素材](character-assets.md)取用随包全身像、上半身图与头像；通用设计不默认植入角色。

## 跨平台路径

先盘点产品任务、既有 tokens、共享组件、输入方式和信息密度，保留平台原生导航。交付界面先确定组件来源：已有项目使用现行组件库和样式体系；没有组件基础时按目标平台选定并记录，不把逐页手写原生控件样式当作默认方案。Joyally Design 管理语义 tokens、共享组件变体、交互状态和页面组合，具体控件由所选平台组件基础承载。所有平台先读 [统一 token 契约](token-contract.md) 与 [验收](validation.md)，再选择对应参考：

| 目标 | 参考 |
| --- | --- |
| macOS / SwiftUI / AppKit | [macOS](macos.md) |
| iPhone / iPad | [iOS](ios.md) |
| Android 原生 App / Compose | [Android](android.md)；使用 Jetpack Compose Material 3 |
| React Native / Expo | [React Native](react-native.md) |
| H5 页面 | [H5 界面](h5-ui.md)；Joyally 自有 React 新界面使用 shadcn/ui，非 React 或存量项目沿用现有组件基础 |
| 中后台／工作台（Next.js Web） | Joyally 自有中后台与可交互 Demo 使用 Next.js App Router；读 [React 设计系统](react-design-system.md) 与[工作台](web-dashboard.md)。基础控件来自项目维护的 Joyally 组件库，使用 shadcn/ui 作为组件基线；同时按页面任务实际接入 Magic UI 组件，承担信息呈现或操作反馈的明确职责。不能只用原生 HTML、CSS、JavaScript 仿造产品界面。存量非 Next.js 项目的框架迁移单独评估 |
| 落地页（含官网首页、产品介绍页） | [Landing page](web-landing-page.md)；按实际平台选组件基础，需要展示或交互动效时再考虑 Magic UI、React Bits；制作产品界面演示、Banner 或 Bento 展示素材时读 [StageShow 接入](stageshow.md) |
| Chrome 扩展界面 | [扩展界面](chrome-extension-ui.md)；Joyally 自有新界面使用 Tailwind CSS + daisyUI，存量扩展沿用成熟组件基础，但所有面向用户的交互控件必须使用组件样式，不能呈现裸 HTML 默认外观 |
| Chrome 扩展图标 | `joyally-icons`；本 Skill 只负责扩展页面视觉系统与图标在页面中的集成 |

按交付场景选组件基础：Joyally Design 自有的 Next.js Web 产品界面在本地维护 shadcn/ui 基线和 Joyally 业务组合组件，中后台及其可交互 Demo 同时接入合适的 Magic UI 组件；HTML 报告、静态介绍页和 HTML PPT 仍按各自交付模式处理。H5 与 Chrome 扩展的新界面按平台路径处理触控、尺寸、CSP 和打包；存量其他项目先沿用已有组件体系并按获准范围升级。验收时核对组件源码、导入、实际渲染状态和关键交互，不把安装依赖或手写相似外观当成接入。

移动端保留原生触控热区与字体缩放；桌面根据任务选择信息密度。先布局与层级，再语义颜色、表面、组件状态，最后加入品牌氛围与动效。原生示例和随包湖色预设见 [平台视觉参考](native-visual-system.md)。

## 设计契约

内容和可读性先于氛围。正文、表格、日志与证据使用足够清晰的表面；品牌色、材质、字体与图像由具体项目确定。Joyally 品牌先按任务和已有品牌环境选择视觉主题；选用前五套景观主题时读[景观视觉规则](visual-language.md)，选用香奈儿精致风时读[香奈儿精致风主题](fashion-xiaoxiang.md)和[参考画面](../assets/references/xiaoxiang/README.md)，选用太空时读[太空主题](space.md)，选用手绘时读[手绘主题](hand-drawn.md)并让 React Web 的完整组件基线来自 Looseleaf umbrella registry。选用英伦老钱风时读[书房取材与配色](british-heritage.md)。选用素境时读[素境主题](quiet-plain.md)与[语义 token 样本](../assets/quiet-plain-theme.tokens.json)；选用小可风格时读[小可风格主题](xiaoke-style.md)与[语义 token 样本](../assets/xiaoke-style.tokens.json)；选用阿尔卑斯雪山时读[雪山主题细则](alpine-snow-mountains.md)，[平台视觉参考](native-visual-system.md)提供现有青山湖预设的具体映射。青山湖从四季画面提炼一套主题，不按季节切换；随包青瓷釉和玻璃 token 是该主题的材质样本。香奈儿精致风与太空分别提供独立的浅色与深色[语义 token 样本](../assets/xiaoxiang-theme.tokens.json)和[语义 token 样本](../assets/space-theme.tokens.json)；手绘提供与 Looseleaf 官方浅色纸张体系对应的[语义 token 样本](../assets/hand-drawn-theme.tokens.json)，深色模式须在目标项目另行完成变量、组件和对比度验收。其他主题进入产品时要完整映射相同语义 token 并验证。其他项目从自身品牌素材派生视觉语言。图表与报告共用语义配色。避免嵌套玻璃卡片、持续装饰动画与颜色单独表示状态。

新建界面在写 UI 或生成效果图前，先按[反模板感检查](anti-ai-taste.md)的“生成前约束”锁定产品对象、首屏主角与动作、视觉方向和要避免的无职责模板元素；将这些约束与界面需求一起交给生成工具。精修时先从实际画面定位问题，不凭风格标签重起方向。交付前再按同一检查核对任务焦点、内容顺序、容器职责、装饰语义、示例数据与状态反馈。把“AI 味”当作需要定位的可观察问题，不用颜色、圆角或渐变推断界面来源；具体问题和改法对照同一内容与视口验证。

语义 tokens 分为 seed、map、alias、component。Ant Design 提供分层与密度参考，Material 3 提供语义状态角色，Radix 提供无障碍行为，shadcn/ui 是 Joyally Design 的 React Web 主组件体系。Joyally 自有 React 新界面以完整 shadcn/ui 基础组件集建立组件库；手绘主题使用接口兼容的 Looseleaf 完整 registry 替换该基线，而不是只给部分控件加装饰。其他项目先沿用现有组件并按任务补齐。Data Table、Date Picker 等可由基础组件组合，保留升级路径。Magic UI 借鉴 shadcn/ui，React Bits 提供可定制动画与微交互；两者都可通过 shadcn CLI 按组件接入 React 项目，官网与中后台均按任务选用。安装、许可、操作状态和动效验收见 [React 组件工作流](component-workflow.md)。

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

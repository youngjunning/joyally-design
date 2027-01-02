# Joyally Design

[独立版本与更新记录](CHANGELOG.md) · [统一技能目录](https://github.com/youngjunning/joyally-skills)

Joyally Design 是给 Codex 等编程 Agent 用的设计技能（Skill）。在自己的项目里，你可以让它做一个能操作的页面、改进一段难用的流程，或评审现有界面。手头只有文稿和数据时，也可以用它做 HTML 报告、演示稿和分享卡片。

[设计官网](https://joyally-design.youngjunning.com/) · [使用手册](https://joyally-design.youngjunning.com/guide/) · [按任务找示例](https://joyally-design.youngjunning.com/examples/)

## 快速上手

Web 下拉用项目的 Select 或 Combobox。打开选择器，试长名称、键盘选择和取消，确认实际结果。普通截图会提示可见原生下拉，`node scripts/shoot.mjs <页面> --gates` 会拦截。详见[控件选型](references/admin-workspace.md#控件选型)。

给已有产品换主题时，先看[青山湖落地页](https://joyally-design.youngjunning.com/ai-elements/qingshan/)。切换三个问题，核对页面记录和主办方通知，再试试不同材质。[改版方法](references/web-landing-page.md#换主题时保留好用的布局) · [青山湖布局与接入](references/project-themes.md#青山湖布局)

做文件目录、模板卡片或多操作列表时，先看[资源行示例](https://joyally-design.youngjunning.com/samples/resource-rows.html)。可切换明暗、材质和容器宽度，展开说明，下载示例文件。[设计方法与验收](references/resource-rows.md) · [浅色 App 层次指令](references/light-app-hierarchy.md) · [离线样例](assets/resource-rows.html)

**1. 在终端安装。** 需要 Node.js 和 npm。

```sh
npx skills add youngjunning/joyally-design -g
```

**2. 在编程助手中打开项目。** 第一次试用可以选空目录，复制下面的需求。

> $joyally-design 做一个手机徒步应用。用户能比较路线、查看海拔和收藏路线，重新打开后还能找回。用示例数据，给我能在浏览器操作的版本。

**3. 验证操作。** 打开一条路线，收藏，刷新后在收藏夹里找回，再取消收藏。也可以直接体验[山径](https://joyally-design.youngjunning.com/apps/ridge/)。

## 创建或改造主题

直接使用 `$joyally-design`。例如「保留订单数据和操作流程，为订单列表设计一套新主题，对比同一视口下的布局、按钮状态与语义色」。[主题制作](references/theme-creation.md)和[项目主题一致性](references/project-themes.md)随 Design 安装。只调整局部颜色时，检查相应组件和已有主题即可。

## UI 设计十一层

打开[十一层交互示例](https://joyally-design.youngjunning.com/ui-layers/)，先看顶部的 Web 技术基座，了解 Next.js、React、项目内 shadcn/ui 组件层与 Base UI 的分工。十一层从基础组件、AI 组件、交互与动效、设计来源、设计规范和页面设计开始。继续操作高风险确认、失败恢复与湖畔场景，了解业务交互模式、反馈与状态、视觉表现、设计验收和平台适配。每层都能展开选型参考、操作示例并记录本页自测结果。刷新会清空自测记录。

订单发货、AI 问答、产品首页和应用广场的案例都有[分层核对清单](https://joyally-design.youngjunning.com/ui-layers/#review-dispatch)。任务只展开相关层。清单说明设计选择和跳过理由，实测结果需要另行核对。

新建 Joyally 自有 Web 中后台及其交互 Demo 默认用 Next.js App Router，项目初始化时确认一次即可。存量项目复用已有框架和路由。组件、设计参考和页面创作的边界见[分层指南](references/ui-layers.md)。

```sh
node scripts/design-engine.mjs layers
node scripts/design-engine.mjs layers --layer system
node scripts/design-engine.mjs layers order --layer motion --json
node scripts/design-engine.mjs layers dispatch --layer feedback
node scripts/design-engine.mjs layers --check
```

## 应用广场

五类应用，每类两个可操作的浏览器原型。点开「设计说明」可查看取舍和提示词。在[任务示例](https://joyally-design.youngjunning.com/examples/)切换新建、改版或只读评审，并填入自己的目标。

| 应用类型 | 案例一 | 案例二 |
| --- | --- | --- |
| 移动 App | [山径 · 收藏路线](https://joyally-design.youngjunning.com/apps/ridge/) | [一刻 · 专注计时](https://joyally-design.youngjunning.com/apps/minute/) |
| 落地页 | [叠印社 · 印制海报](https://joyally-design.youngjunning.com/apps/press/) | [浮岛 · 规划旅行](https://joyally-design.youngjunning.com/apps/atoll/) |
| 桌面应用 | [光栅 · 照片调色](https://joyally-design.youngjunning.com/apps/luma/) | [纸间 · 编辑手稿](https://joyally-design.youngjunning.com/apps/folio/) |
| Chrome 扩展 | [色签 · 弹窗取色](https://joyally-design.youngjunning.com/apps/pigment/) | [旁注 · 侧栏摘录](https://joyally-design.youngjunning.com/apps/margin/) |
| 企业中后台 | [经纬 · 批量发货](https://joyally-design.youngjunning.com/apps/dispatch/) | [放映室 · 座位管理](https://joyally-design.youngjunning.com/apps/screen/) |

## 用在自己的项目里

| 手头有什么 | 可以怎样开口 | 交付物 |
| --- | --- | --- |
| 一个要介绍的产品 | 给独立印刷工作室做落地页。访客可以切换海报配色，看到效果后保存作品。 | 带可操作示例的落地页，见[制作指南](references/web-landing-page.md)和[叠印社](https://joyally-design.youngjunning.com/apps/press/) |
| 一个想让人记住的品牌 | 为修复旧书的工作室设计首屏。让访客看懂一处破损怎么补好，也能直接查看修复案例。画法和构图由你决定。 | 可请 `joyally-illust` 设计[场景叙事型 Hero](references/scenic-narrative-hero.md)，在手机上暂停画面也能看清修补细节和案例入口 |
| 一个要做的新页面 | 给活动做一个报名页，访客能看时间地点、报名并看到结果。沿用项目现有组件。 | 项目中可运行的页面 |
| 一个管理后台需求 | 做一个工单后台。能筛出待处理工单、查看详情、指派并核对结果；指派失败时保留操作上下文。 | 可运行的代表流程与状态验收，默认包含[动效与反馈选型](references/admin-workspace.md#动效与反馈选型) |
| 反馈和动效 | 保存后不要把表格往下推。让用户看得出哪些设置已保存、哪些还要处理，并让详情展开更自然。 | 按[反馈与动效选型](references/feedback-and-motion.md)确定通知、就地提示和过渡，验证失败恢复、连续操作与减少动态效果 |
| 一个 Chrome 扩展需求 | 做一个收藏当前页的扩展：popup 完成收藏，side panel 浏览记录，options 管理偏好。先确定各入口职责，再选 UI 与构建栈。 | 可安装的扩展包与各入口操作验证，见[扩展专项](references/chrome-extension-ui.md) |
| 一个难用的页面 | 改进设置页。保存失败后，让用户能找到出错字段并重试，保留现有字段和接口。 | 修改后的页面与操作验证 |
| 一个待评审的流程 | 只评审结算流程。沿着提交订单走一遍，指出最容易误操作的地方。 | 按影响排序的问题、复现位置和改法 |
| 一份工单数据 | 做成给运营看的周报，保留统计口径，适合打印。 | 可阅读、打印的 HTML 报告 |
| 一份分享提纲 | 把这份提纲做成六页演示稿，每页配讲稿。 | 可播放的 HTML 演示稿 |
| 一段文案和署名 | 把这段定稿排成一张 3:4 的分享卡片，保留署名。 | 可编辑的 HTML 卡片和 PNG 成图 |

改现有页面时，给出页面路径和用户要完成的操作。做报告或演示稿时，附上材料，并说明谁会看、看完要做什么决定。

## 看成品和设计方法

- **比较布局** — 打开小可的五个交互原型和五个工作台结构样例；在夜间复盘里，用同一条线索比较收件箱、证据对照台与交接看板。[工作台布局](https://joyally-design.youngjunning.com/layouts/) · [交互网格练习](https://joyally-design.youngjunning.com/grid)
- **选择视觉风格** — 浏览[十一套主题](https://joyally-design.youngjunning.com/themes/)的配色、构图和参考画面，再看组件在界面里的状态。[视觉语言](https://joyally-design.youngjunning.com/foundations/) · [场景横幅 ScenicBanner · 预览与源码](https://joyally-design.youngjunning.com/components/)
- **查看实拍参考** — [青山湖四季画册](https://joyally-design.youngjunning.com/themes/#jyd-album)收录春夏秋冬各 8 张实拍。查看逐图[来源、季节依据与许可](assets/references/qingshan-lake/README.md)。
- **把材料做成成品** — 打开客服周报核对结论与数据，或逐页播放一次项目汇报。[客服响应复盘](https://joyally-design.youngjunning.com/samples/report.html) · [六页演示稿](https://joyally-design.youngjunning.com/samples/deck.html)

## 在本地运行

要直接使用生成器，或修改官网，先克隆仓库并进入项目根目录。

```sh
git clone https://github.com/youngjunning/joyally-design.git
cd joyally-design
```

**取得离线任务与验收要点**。命令与网站共用[应用目录](assets/applications.json)。只指定类型可以比较同类的两个设计，指定应用可以生成一条完整提示词。

```sh
node scripts/design-engine.mjs apps
node scripts/design-engine.mjs apps desktop --mode redesign
node scripts/design-engine.mjs apps dispatch --mode review --json
```

**生成一份报告样稿**（macOS 或 Linux）。命令会创建一个临时目录，输出带占位内容的报告并校验 HTML。用浏览器打开输出的 `index.html`，即可查看版式。

```sh
report_dir=$(mktemp -d)
node scripts/design-engine.mjs report "$report_dir/report" --title "工单响应周报"
node scripts/validate-joyally-html.mjs "$report_dir/report/index.html"
```

**预览官网**（Node.js 24、npm 和 Python 3）。运行后访问 `http://localhost:8000`。官网源码在 [website/](website/)，构建产物在 `website/out/`。

```sh
npm ci --prefix website
npm --prefix website run build
python3 -m http.server 8000 --bind 127.0.0.1 --directory website/out
```

修改 Skill 时，从 [SKILL.md](SKILL.md) 查看任务如何分派，从[设计流程](DESIGN_PROCESS.md)和[工具索引](references/capability-routing.md)进入具体实现。演示稿的逐页源稿与导出方式见[演示文稿指南](references/presentations.md)。

## 内置官方 Skill

一次安装包含 shadcn/ui、Magic UI、Motion 官方入口和 Motion 动画指南。按任务读取原文，无需分别安装。项目运行依赖与在线 MCP 服务另行配置。维护者可用统一入口核对官方 Skill 和设计源包，每周自动检查 Skill 更新，通过评审后合入。详见[任务对照与同步命令](references/official-skills.md)。

## 许可

项目原创代码、设计方法、文档和素材采用 [PolyForm Noncommercial 1.0.0](LICENSE)，商业使用需另行授权。第三方照片、组件和其他素材遵循各自许可，见[第三方声明](THIRD_PARTY_NOTICES.md)。

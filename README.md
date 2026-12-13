# Joyally Design

把要做的页面、要改的地方或要呈现的材料交给设计 Agent。它可以在现有项目中实现界面，也可以生成独立打开的 HTML 报告、演示稿和社交卡片。

## 快速上手

1. 在终端安装 Skill（需要 Node.js、npm 和支持 Skills 的 Agent）：

   ```sh
   npx skills add youngjunning/joyally-design -g
   ```

2. 在 Codex 等支持 Skills 的工具里打开一个可写的项目目录。在对话中选择 `$joyally-design`，或者直接粘贴下面这句。这个例子无需准备素材：

   > $joyally-design 做一个可以在浏览器打开的网格排版练习页。让我在 8、20、32 个字段之间切换，看同一段标题、正文和插图如何重排。请实现页面，并检查手机和键盘操作。

3. 打开 Agent 返回的页面，切换字段数量，检查内容和阅读顺序。这里有一个可以直接操作的[网格练习示例](https://joyally-design.youngjunning.com/grid)。你可以继续在同一对话里指出要改的地方。

## 换成你的任务

| 想做什么 | 在项目对话里这样说 | 完成时看什么 |
| --- | --- | --- |
| 新做一个界面 | `$joyally-design 在当前项目做一个活动报名页。访客要能看时间地点、填写报名并看到结果。沿用现有组件。` | 在目标项目打开页面，走通报名或约定的演示流程 |
| 精修现有页面 | `$joyally-design 精修附图里的设置页。保留字段和保存逻辑，让我能找到校验失败的字段并重新提交。` | 附页面路径或截图，有代码时直接验证出错和重试 |
| 只做设计评审 | `$joyally-design 只评审这个结算页。沿着确认订单这条路径，标出容易误操作的位置和改法。` | 收到按影响排序的问题、位置和依据 |
| 做阅读型报告 | `$joyally-design 把附件里的工单数据做成可打印的 HTML 周报。给运营负责人看，保留统计口径和来源。` | 在浏览器阅读结论、查证据、打开打印预览 |
| 做现场演示 | `$joyally-design 把这份提纲做成能离线播放的 HTML 演示稿，每页配讲稿。` | 可以翻页、查看讲稿，按需导出 PDF 或 PNG |
| 做社交卡片 | `$joyally-design 用这段定稿和署名做一张 3:4 分享卡片，交付可编辑的 HTML 和 PNG。` | 核对成图的文字、署名和裁切 |

一个目标、一份材料和你想拿到的结果，通常就足够开始。已有品牌、技术栈或必须保留的交互可以直接写进请求里。主题、组件、图像与图表工具由 Agent 按任务选用。

## 用命令生成一份样稿

想直接查看文件结构时，在克隆的仓库根目录运行以下命令（macOS 或 Linux，已安装 Node.js）。生成器会在新目录写入带占位内容的可编辑 HTML 和本地样式；请用真实材料替换示例。

```sh
output_dir=$(mktemp -d)
node scripts/design-engine.mjs report "$output_dir/report" --title "工单响应周报"
node scripts/validate-joyally-html.mjs "$output_dir/report/index.html"
```

用浏览器打开命令输出的 `index.html`。想看填好内容的样子，可在本地打开[客服响应复盘示例](assets/report-demo.html)。演示稿的场景、主题、逐页源稿和导出命令见[演示文稿指南](references/presentations.md)。所有命令可通过 `node scripts/design-engine.mjs --help` 查看。

## 按需要深入

- **设计一个页面** · [范围与领域选择](DESIGN_PROCESS.md)、[布局网格](references/grid-systems.md)、[React 组件接入](references/component-workflow.md)。
- **建立视觉风格** · [品牌与主题选择](references/fused-method.md)、[颜色与状态](references/color-system.md)、[主题与交付约定](references/design-contracts.md)。
- **检查现有设计** · [界面评审](references/task-review.md)、[反模板感检查](references/anti-ai-taste.md)、[跨平台验收](references/validation.md)。
- **维护 Skill** · [Agent 入口](SKILL.md)、[专项参考与工具索引](references/capability-routing.md)。上游更新用 `python3 scripts/sync-upstream.py <压缩包> --check` 核对，再用 `--apply` 导入。

[官网](https://joyally-design.youngjunning.com/)源码在 `website/`。使用 Node.js 24，在仓库根目录运行 `npm ci --prefix website` 和 `npm --prefix website run build`，再用 `python3 -m http.server --directory website/out` 预览完整静态站。首页进入设计子站，`/guide.html` 是首次使用手册，`/grid.html` 是网格练习。项目源码采用 [PolyForm Noncommercial 1.0.0](LICENSE)，商业使用需另行授权。[第三方声明](THIRD_PARTY_NOTICES.md)列出素材和依赖各自适用的许可。

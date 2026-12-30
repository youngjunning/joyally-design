# 项目主题一致性

Joyally Design 在界面任务开始和交付前核对同一项目使用的整组主题。项目目录指当前应用的根目录。一个仓库有多个独立应用时逐个检查，保留各自的默认主题。项目自己的主题、品牌和用户选择优先。

## 识别与复查

在 Skill 目录运行，项目路径使用绝对路径。

```sh
node scripts/design-engine.mjs themes "$project"
node scripts/design-engine.mjs themes "$project" --check
node scripts/design-engine.mjs themes --list --theme qingshan-lake
node scripts/design-engine.mjs themes --check --theme qingshan-lake
```

1. 先看 `themes`、`bindings`、`candidates` 和 `materials`。沿着入口、主题菜单、持久化恢复、根节点和局部作用域核对每一项。只出现在样式表里的候选需要实际入口证据。脚本读源码线索，动态主题、原生主题或不同命名可由项目根的可选声明补充。例如 `.joyally-themes.json` 内容为 `{"themes":["qingshan-lake","west-lake"],"default":"west-lake"}`。声明确定支持清单，声明外的线索单列待核。主题名用小写字母、数字和连字符。保留产品自有主题。明暗、材质、季节分别归属外观维度。
2. 共用导航、按钮、表单、弹层或样式变更，按每套主题复测同一内容的默认、悬停、按下、焦点、禁用和选中，核对移动端、刷新恢复及弹层继承。主题专属改动再切到另一套，检查覆盖是否泄漏，切回时输入、滚动位置和选择保持。用 [渲染验收](validation.md) 和 `shoot --gates` 检查实际结果。未运行的组合逐项说明。
3. `--check` 在没有基线、主题或材质变化、关联源码变化、公共契约更新、同名青山湖 CSS 副本失配时返回非零。先核对差异和默认项，再修正绑定或确认有意的项目差异。源码指纹变化只表示需要复查。渲染结果单独验收。
4. 首次核实或完成复查后，运行 `node scripts/design-engine.mjs themes "$project" --record --default qingshan-lake`，用真实默认主题替换示例值，再运行 `--check`。禁止为了消除差异直接重录。公共主题更新后，使用 `--list --theme` 反查已登记应用，分别运行检查，在获准的项目中更新，其他项目报告待同步。旧记录只反映上次核实状态。
5. 登记信息只保存在本机 `~/.local/share/joyally-design/themes/`，可通过 `JOYALLY_THEME_HOME` 指定专用目录。每个应用独立保存根目录、相对文件名、主题、默认项、材质及指纹。项目路径和内部项目清单留在本机。

## 青山湖 Web

公共主题改动前后各运行一次上面的批量检查。命令会逐个复扫已登记的应用，路径失效、没有登记项目或有待复查差异均以非零状态退出。保留差异清单，未核实的应用不得标为已同步。

从 [统一 tokens](../assets/joyally-design.tokens.json) 和 [公共 CSS](../assets/qingshan-lake.css) 接入。布局让杉林或其他有来源的画面形成远景，在正文一侧留雾白和稳定的阅读面，近景的操作区用材质表达可触及的边界。紧凑工作台可缩减景观面积。青山湖是一套主题，四季用于景观素材和画册分类。应用沿用同一组语义 tokens，移除季节切换及旧季节偏好的读取和写入，继续独立保存材质和明暗偏好。

```html
<div data-joyally-theme="qingshan-lake" data-mode="light" data-finish="clear-glass">
  <nav data-lake="chrome"><a data-lake="selected" aria-current="page" href="/">概览</a></nav>
  <main data-lake="reading"><button data-lake="action">保存</button></main>
</div>
```

已有 `data-scene="sparse-grove"` 的应用可沿用原名。把明暗、材质属性放在同一个主题根上，弹层挂载到根内或显式传递外观。项目优先导入公共文件。独立分发时以原文件名保留同一份内容，用局部适配层映射现有组件。对已有自研材质，按下表核对等效行为，登记差异，不强制改掉产品的配色和 API。

默认清玻璃。材质选择独立于主题和明暗，保留已保存的 `glass` 和 `celadon-glaze`。玻璃靠透光形成轮廓，不叠白描边或内侧亮线。固定在滚动内容上方的玻璃导航采用 94% 衬底。正文、输入、表格、证据都用实色。

| 材质 | 景观上的浮层 | 按钮与选中项 |
| --- | --- | --- |
| 清玻璃 `clear-glass` | 62% 深湖青衬白字，1px 模糊，能分辨水上杉林 | 圆润实色块与轻落影 |
| 磨砂玻璃 `glass` | 74% 纸色，16px 模糊，杂乱景物融成色块 | 较小圆角和扩散投影 |
| 青瓷釉 `celadon-glaze` | 不透明，偏心柔光，釉色在底部积深 | 反光只落在主操作，按下时退去 |
| 哑光青石 `matte-stone` | 青灰实底、细颗粒和短落影 | 主按钮浅色模式用石墨灰配白字，深色模式用浅岩灰配深字。选中项保留底线 |

主次操作分别接 `data-lake="action"` 和 `data-lake="secondary"`，同组对照见 [Button 实作](react-design-system.md#button-实作)。

侧栏选中项优先用底色和字重表示当前位置。按[选中态的重复强调](anti-ai-taste.md#选中态的重复强调)检查窄屏、折叠导航及键盘焦点。

检查浅色与深色、减少透明度、强制颜色和缺少模糊支持的情况。玻璃回退要有实底。每个区域只保留一道材质边界，避免在文字上叠滤镜。

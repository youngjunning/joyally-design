# 项目主题一致性

创建或重做整套主题时，结合[主题制作](theme-creation.md)确定布局、材质、组件和语义色的规则。这里负责检查现有主题的绑定、切换和回归影响。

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
2. 共用导航、按钮、表单、弹层或样式变更，按每套主题复测同一内容的默认、悬停、按下、焦点、禁用和选中，核对移动端、刷新恢复及弹层继承。切换后，在页面上读取品牌标志、主标题、焦点框和主操作的最终颜色，与当前主题的色值逐项对照。检查首屏插画和 SVG 的填色、描边与背景图，避免组件内写死的颜色盖过主题。主题专属改动再切到另一套，检查覆盖是否泄漏，切回时输入、滚动位置和选择保持。用 [渲染验收](validation.md) 和 `shoot --gates` 检查实际结果。未运行的组合逐项说明。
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
| 清玻璃 `clear-glass` | 62% 深湖青衬白字，1px 模糊，能分辨水上杉林 | 浅色用深湖青底白字，深色用浅湖青底深字。主按钮用实底、柔和的纵向明暗和短落影，去掉斜向反光带。选中项沿用独立底色 |
| 磨砂玻璃 `glass` | 74% 纸色，16px 模糊，杂乱景物融成色块 | 较小圆角和扩散投影 |
| 青瓷釉 `celadon-glaze` | 不透明，偏心柔光，釉色在底部积深 | 反光只落在主操作，按下时退去 |
| 哑光青石 `matte-stone` | 青灰实底、细颗粒和短落影 | 主按钮浅色模式用石墨灰配白字，深色模式用浅岩灰配深字。选中项保留底线 |

主次操作分别接 `data-lake="action"` 和 `data-lake="secondary"`，同组对照见 [Button 实作](react-design-system.md#button-实作)。

同一个工作台可以提供两种侧栏。给 `data-lake="sidebar"` 设置 `data-layout="docked"`，让纸色侧栏贴边，用一道分隔线衔接正文。设为 `floating` 时由布局留出外间距，侧栏采用当前材质的顶栏衬底和落影。窄屏将全局菜单收进同一个导航入口，局部任务列表回到正文流。布局和材质独立保存，切换布局保留当前任务、输入和焦点。

菜单项用 `data-lake="nav-item"`。当前位置用 `aria-current`，布局选项用 `aria-pressed`。浅色下用淡苔色渐变、底部微阴影和加重的字标记当前项，悬停时只铺薄灰绿。深色下改用深松色底和浅字。输入区用 `data-lake="composer"` 包住文本框和主次操作，文字下方保持实色，整组只出现一道焦点轮廓。按[选中态的重复强调](anti-ai-taste.md#选中态的重复强调)检查窄屏、折叠导航及键盘焦点。

检查浅色与深色、减少透明度、强制颜色和缺少模糊支持的情况。玻璃回退要有实底。每个区域只保留一道材质边界，避免在文字上叠滤镜。

### 青山湖字体与字重

青山湖主题默认使用阿里巴巴普惠体作为中文界面字体。落地页、管理后台和会话工作台共用同一套文字层级，浅色、深色和各材质沿用相同的字重分工。

| 文字用途 | 字体与字重 |
| --- | --- |
| 品牌字标 | 阿里巴巴普惠体 Bold（700） |
| 页面标题、区块标题 | 阿里巴巴普惠体 Medium（500） |
| 导航、正文、普通表格内容 | 阿里巴巴普惠体 Regular（400） |
| SQL、代码、原始日志 | 系统等宽字体，Web 优先 `ui-monospace`，回退到 `monospace` |

应用接入时，按[字体与排版](typography.md#字体来源与加载)核对字体版本、授权和各字重的来源。普惠体未能加载时回退到系统无衬线字体，并复查窄屏标题、导航和表格的换行。

[青山湖落地页示例](https://joyally-design.youngjunning.com/ai-elements/qingshan/)提供阿里巴巴普惠体和仓耳今楷 02 两个选项。普惠体为默认。今楷方案使用[仓耳今楷 02 W05](https://tsanger.cn/product/34)排首屏及区块展示标题，导航、正文和表格使用普惠体。示例从设备读取两套字体，系统无衬线和系统楷体提供字体回退。字体偏好在当前浏览器保存，独立于主题明暗和材质。

Web 应用可导入[青山湖公共字体样式](../assets/qingshan-fonts.css)，在主题根设置 `data-font`（`puhuiti` 或 `jinkai-02`）。正文、弹窗、表格和普通数值继承 `--lake-font-ui`，展示标题使用 `var(--lake-font-display, var(--lake-font-ui))`，技术内容继续使用系统等宽字体。已保存的旧选项按默认方案显示。

### 水墨导航

[侧栏组件](../website/components/joyally/ui/sidebar.tsx)提供 SidebarMenuButton。青山湖主题可配合下方 12 组水墨导航图标。其他主题保留各自的控件外观。

在公共 CSS 后按需加载[水墨导航样式](../assets/references/qingshan-lake/navigation/qingshan-navigation.css)。单独分发时整目录复制到静态资源路径，保留相对文件名。没有插画的管理台只用公共 CSS 的导航底色和字重。

```html
<link rel="stylesheet" href="/qingshan/navigation/qingshan-navigation.css">
<style>
  .lake-links > a {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 46px;
    padding: 4px 12px 12px;
    box-sizing: border-box;
  }
</style>
<nav class="lake-links" data-lake="sidebar" data-layout="docked" aria-label="湖畔">
  <a data-lake="nav-item" data-lake-swim="male" href="/letters" aria-current="page">
    <span data-lake-icon="cloud" aria-hidden="true"></span>湖畔来信
  </a>
  <a data-lake="nav-item" href="/books">
    <span data-lake-icon="book" aria-hidden="true"></span>藏书阁
  </a>
</nav>
```

- 导航项放在青山湖主题根内，图标是其直接子元素。图标默认 30px，紧凑布局用 `--lake-icon-size: 28px`。云、卷轴、书、放大镜、窗、茶盏对应 `cloud`、`scroll`、`book`、`lens`、`window`、`tea`。新芽、竹简、沙盘、天平、印章、钥匙对应 `sprout`、`bamboo`、`tray`、`scales`、`seal`、`key`。
- 当前页用 `aria-current="page"`，页内位置用 `location`，切换按钮用 `aria-pressed`。把同一状态传给 shadcn 的 `isActive`。选中时换成另一张水墨图，短动效结束后保留图形差异。悬停不换图，焦点单独描边。折叠时保留控件可访问名称。
- 游鸭只点缀一到两个重点入口。为两项分别设置 `data-lake-swim="male"` 和 `"female"`，在底部留出水线。两只鸭子匀速游动，错开半圈。折叠时给侧栏设置 `data-collapsed="true"`，或沿用 shadcn 的 `data-collapsible="icon"`。减少动态效果及强制颜色下隐藏游鸭，保持选中状态可辨。
- 素材为原创生成的透明 WebP 插画，包含 12 对普通与选中图及两只游鸭。它们独立于四季实拍画册。主题提供图形和交互表现，路由、权限和菜单次序由应用决定。

### 青山湖布局

青山湖参考布局共用语义 tokens、操作状态和场景素材。根据页面的任务和信息密度选用布局。

| 布局 | 构图与主要操作 |
| --- | --- |
| 落地页 | 先保留[原来顺手的操作](web-landing-page.md#换主题时保留好用的布局)。雾白留给标题和短说明，实色阅读面承载样例、结果和操作。切换材质不改变任务。 |
| 文件与资源目录 | [资源行](resource-rows.md)让图标、名称和副信息相邻，多个对象共用阅读面与分隔线。保留对象辨识色。材质作用于外层和有交互的控件，逐行检查是否重复出现厚重主按钮。[切换四种材质与明暗](../assets/resource-rows.html)。 |
| 管理后台 | 可折叠的模块侧栏和紧凑顶栏提供全局定位。筛选条件与常用操作靠近数据区，表格、表单和审计证据使用实色阅读面。 |
| 会话工作台 | 产品导航、会话列表和当前会话各有位置。消息和输入构成主要阅读轴，运行场景与证据可在侧面按需展开。 |

首屏氛围来自远景留白、近处边界与层级。正文、输入和数据区保持清楚，景观退到工作区边缘。落地页的标题、案例和下一步在明暗模式和窄屏中保持相同的阅读顺序。

[青山湖落地页示例](https://joyally-design.youngjunning.com/ai-elements/qingshan/)把同一件事排成两种宽度。桌面左侧提问，右侧直接对照；手机先读问题，紧接着看到差异和核对按钮。设置收起时，不为材质、字号或湖景单独留出一排。景观适合做背景，产品演示需要清晰的输入、结果和可用的操作。

需要这种构图时，在公共 CSS 后引入可选的[落地页布局](../assets/qingshan-landing.css)。在现有主题根内使用下面的结构，按项目替换问题、证据和真实入口。图片可以省略。更换图片后要重新检查文字对比和裁切。布局在 800px 及以下转为单列，可用 `--lake-content` 和 `--lake-gutter` 调整内容宽度和页边距。

```html
<section data-lake-layout="landing">
  <img data-lake-scene src="lake.jpg" alt="">
  <div data-lake-stage data-joyally-journey>
    <h1 data-joyally-step="claim">活动报名几点截止？</h1>
    <div data-lake="panel">
      <p data-joyally-step="proof">介绍写周五 18:00，报名页写周五 17:00。</p>
      <a data-joyally-step="action" href="#notice">核对主办方通知</a>
    </div>
  </div>
</section>
<p id="notice">模拟通知 · 周五 17:00 截止报名，18:00 公布名单。</p>
```

交付前用[首屏检查](validation.md#landing-pages)找出被挤走的内容，再切换项目、字体、明暗与材质，核实选择、结论和后续操作仍然一致。

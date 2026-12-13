/** shadcn/ui components installed from the legacy and radix-nova registries.
 * Data Table, Date Picker and Decision Route are Joyally compositions. */
export const componentGroups = [
  { id: "action", title: "操作与命令", description: "按钮、快捷操作和命令入口", items: [
    ["button", "按钮"], ["button-group", "按钮组"], ["toggle", "切换按钮"],
    ["toggle-group", "切换组"], ["dropdown-menu", "下拉菜单"],
    ["context-menu", "右键菜单"], ["menubar", "菜单栏"], ["command", "命令面板"], ["kbd", "快捷键"],
  ] },
  { id: "form", title: "表单与输入", description: "字段、选择、校验和日期", items: [
    ["input", "输入框"], ["input-group", "输入组"], ["textarea", "多行输入"],
    ["select", "选择器"], ["native-select", "原生选择器"], ["combobox", "组合选择"],
    ["checkbox", "复选框"], ["radio-group", "单选组"], ["switch", "开关"],
    ["slider", "滑块"], ["input-otp", "验证码"], ["field", "字段容器"],
    ["form", "表单"], ["label", "标签"], ["calendar", "日历"],
    ["questionnaire", "分步问卷"],
  ] },
  { id: "data", title: "数据与状态", description: "表格、图表、状态和占位", items: [
    ["table", "表格"], ["chart", "图表"], ["progress", "进度"], ["badge", "徽标"],
    ["avatar", "头像"], ["skeleton", "骨架屏"], ["spinner", "加载"],
    ["pagination", "分页"], ["empty", "空状态"], ["item", "列表项"],
    ["trace", "执行轨迹"],
  ] },
  { id: "navigation", title: "导航与布局", description: "工作台骨架和内容结构", items: [
    ["sidebar", "侧栏"], ["breadcrumb", "面包屑"], ["tabs", "标签页"],
    ["navigation-menu", "导航菜单"], ["collapsible", "折叠"],
    ["accordion", "手风琴"], ["scroll-area", "滚动区域"],
    ["resizable", "可调分栏"], ["separator", "分隔线"], ["direction", "文字方向"],
  ] },
  { id: "overlay", title: "浮层与反馈", description: "确认、提示、抽屉与通知", items: [
    ["dialog", "弹窗"], ["alert-dialog", "确认弹窗"], ["drawer", "抽屉"],
    ["sheet", "侧滑面板"], ["popover", "浮层"], ["hover-card", "悬浮信息"],
    ["tooltip", "提示"], ["alert", "警示"], ["toast", "Toast 通知"], ["sonner", "Sonner 通知"],
  ] },
  { id: "content", title: "内容与媒体", description: "卡片、附件和会话展示", items: [
    ["card", "卡片"], ["aspect-ratio", "固定比例"], ["carousel", "轮播"],
    ["attachment", "附件"], ["bubble", "气泡"], ["marker", "标记"],
    ["message", "消息"], ["message-scroller", "消息滚动"],
    ["code-block", "代码块"],
  ] },
] as const

export const componentCount = componentGroups.reduce((total, group) => total + group.items.length, 0)

export type ComponentSlug = (typeof componentGroups)[number]["items"][number][0]

export const componentSourceUrl = (slug: ComponentSlug) =>
  `https://github.com/youngjunning/joyally-design/blob/main/website/components/joyally/ui/${slug}.tsx`

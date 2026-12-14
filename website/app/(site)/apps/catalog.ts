import { landingPages } from '../landing-pages/cases';

type Exhibit = {
  title: string;
  description: string;
  preview: string;
  href: string;
  category: string;
};

type AppCategory = {
  id: string;
  label: string;
  summary: string;
  works: Exhibit[];
  more?: { href: string; label: string };
};

export const appCategories: AppCategory[] = [
  {
    id: 'app', label: 'App', summary: '移动端记账与预算',
    works: [{
      title: '日日有数', category: '移动 H5',
      description: '记一笔收支，按月份回看统计、搜索记录或导出 CSV。初次打开有演示账单，新增记录保存在当前浏览器。',
      preview: '/apps/ledger-h5/cover-mobile.png',
      href: '/apps/ledger-h5/index.html',
    }],
  },
  {
    id: 'landing', label: '落地页', summary: '品牌介绍与产品演示',
    works: landingPages,
    more: { href: '/landing-pages/', label: '浏览落地页案例与模板' },
  },
  {
    id: 'desktop', label: '桌面应用', summary: '小界办公 · 对话与任务结果',
    works: [{
      title: '小界办公', category: '桌面应用 · 浏览器交互原型',
      description: '把会议记录交给小界，在对话旁核对负责小组和交付日期，再导出行动清单。',
      preview: '/previews/xiaojie-office.webp', href: '/samples/xiaojie-office.html',
    }],
  },
  {
    id: 'extension', label: 'Chrome 扩展', summary: '同一任务 · 三套弹窗 UI',
    works: [{
      title: '网页收藏 · 三方案对照', category: 'Chrome 扩展 · 可点击样稿',
      description: '用同一条网页收藏任务，比较 daisyUI、Preline UI 与 shadcn-svelte + Bits UI 的弹窗方向。可展开分类选择器并查看保存反馈。',
      preview: '/previews/chrome-extension-ui.svg', href: '/chrome-extension-ui/',
    }],
  },
  {
    id: 'enterprise', label: '企业中后台', summary: '运营监控与任务处理',
    works: [
      { title: '小可 · 运行面板', category: '工作台布局示例',
        description: '对照月度交付趋势与评测任务，在右侧查看最近的任务处理动态。',
        preview: '/previews/operations.jpg', href: '/workbench-layouts/operations/' },
      { title: '小可 · 任务收件箱', category: '任务管理',
        description: '从早班队列挑出待复核的别名问题，查看记录并交接给下一班。',
        preview: '/previews/taskInbox.jpg', href: '/samples/taskInbox.html' },
    ],
    more: { href: '/layouts/', label: '比较十种工作台布局' },
  },
];

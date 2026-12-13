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
      preview: '/joyally-design/apps/ledger-h5/cover-mobile.png',
      href: '/joyally-design/apps/ledger-h5/index.html',
    }],
  },
  {
    id: 'landing', label: '落地页', summary: '品牌介绍与产品演示',
    works: landingPages,
    more: { href: '/joyally-design/landing-pages/', label: '浏览落地页案例与模板' },
  },
  {
    id: 'desktop', label: '桌面应用', summary: '桌面多栏与对象导航',
    works: [
      { title: '小可 · 对象桌面', category: '浏览器交互原型',
        description: '打开交接条目 K-014，沿关联对象找到查询会话和评测方法。',
        preview: '/previews/objectDesktop.jpg', href: '/samples/objectDesktop.html' },
      { title: '小可 · 分场景工作区', category: '浏览器交互原型',
        description: '在检索复核、方法库与治理空间之间切换，查看当前工作区的记录。',
        preview: '/previews/workspace.jpg', href: '/samples/workspace.html' },
    ],
  },
  {
    id: 'enterprise', label: '企业中后台', summary: '运营监控与任务处理',
    works: [
      { title: '小可 · 运行面板', category: '工作台布局示例',
        description: '对照月度交付趋势与评测任务，在右侧查看最近的任务处理动态。',
        preview: '/previews/operations.jpg', href: '/joyally-design/workbench-layouts/operations/' },
      { title: '小可 · 任务收件箱', category: '任务管理',
        description: '从早班队列挑出待复核的别名问题，查看记录并交接给下一班。',
        preview: '/previews/taskInbox.jpg', href: '/samples/taskInbox.html' },
    ],
    more: { href: '/joyally-design/layouts/', label: '比较十种工作台布局' },
  },
];

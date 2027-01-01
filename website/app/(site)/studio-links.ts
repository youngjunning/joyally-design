export const sections = [
  ['应用广场','/apps'],['主题画册','/themes'],
]
export const directories = [
  { label:'设计资源', items:[
    ['视觉语言','/foundations'],['字体样张','/fonts'],['材质图鉴','/materials'],['组件库','/components'],
    ['AI Elements','/ai-elements'],['动效实验室','/motion'],['工作台布局','/layouts'],['UI 资源','/resources'],
    ['落地页模板','/landing-pages'],['Chrome 扩展','/chrome-extension-ui'],
  ]},
  { label:'Skill 指南', items:[
    ['安装与使用','/guide'],['任务示例','/examples'],['设计方法','/method'],['UI 设计十一层','/ui-layers','UI 技术与设计分层 shadcn/ui AI Elements Lucian Magic UI Motion Next.js 组件 业务交互模式 反馈与状态 视觉表现 设计验收 平台适配'],['去 AI 味','/anti-ai'],
  ]},
]
export const sitePages = [...sections, ...directories.flatMap(group => group.items)]

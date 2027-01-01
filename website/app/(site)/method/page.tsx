import Link from 'next/link'
import {appCategories} from '@/content/applications'
export const metadata={title:'设计方法 · Joyally Design'}
const flow=[
  ['明确任务','谁会使用，最后要完成什么？','新建、局部优化、整体改版、只读评审分别决定能改哪些内容。先看当前入口，列出数据、功能与权限边界。','/examples'],
  ['选择界面','任务发生在哪个窗口、设备或载体？','先做一条可走通的操作路径，用实际内容判断信息密度。报告、演示和卡片从读者和输出格式出发。','/apps'],
  ['组织视觉','什么最先被看见？','用网格对齐任务、结果和操作，字体与材质服务信息层次。在项目原有主题中验收前景、背景与焦点。','/foundations'],
  ['设计反馈','动作之后，用户需要知道什么？','可见的变化留在原处。短回执由通知承接，持续问题在受影响的位置说明。动效需要支持打断和减弱。','/motion'],
  ['验证结果','结果可回查吗？','在真实入口检查成功、失败、返回和恢复，保留窄屏、键盘与减弱动效证据。预览、导出、设备验收分别记录。','/guide/#method'],
]
export default function Method(){
  return <main id="main" className="studio-page"><div className="studio-wrap">
    <header className="studio-title"><h1>设计方法</h1><p>一次任务，五个判断。每个判断都有可以打开的案例。</p></header>
    <div className="studio-start"><Link href="/ui-layers">UI 技术与设计分层</Link></div>
    {flow.map(([name,question,text,href],i)=><section key={name} className="manual"><h2>0{i+1}　{name}</h2><div><h3>{question}</h3><p>{text}</p><Link href={href}>查看示例 ↗</Link></div></section>)}
    <header className="studio-section"><h2>选一类应用开始</h2></header>
    <div className="studio-index-grid">{appCategories.map(g=><Link href={'/examples/#'+g.id} key={g.id}><b>{g.label} ↗</b><p>{g.brief}</p></Link>)}</div>
  </div></main>
}

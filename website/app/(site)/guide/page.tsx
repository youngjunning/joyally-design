import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import TaskBuilder from '../task-builder'
import Install from '../install'
export const metadata={title:'安装与使用 · Joyally Design'}
const routes=[
  ['设计新界面','先在一个真实任务里试用主操作，确认后再扩展到其他页面。','/apps'],
  ['改版或评审','带上现有入口、使用者遇到的问题和必须保留的行为。','/method'],
  ['制作报告和演示稿','带上材料、听众与交付格式，先看可打印和可播放的示例。','/examples/#example-cli'],
]
export default function Guide(){
  return <main id="main" className="studio-page"><div className="studio-wrap">
    <header className="studio-title"><h1>安装与使用</h1><p>把设计任务交给 Codex 等支持 Skill 的编程助手。在一个项目中试用，再换成自己的需求。</p></header>
    <section className="manual" id="install"><h2>01　安装 Skill</h2>
      <div><p>在装有 Node.js 和 npm 的终端运行下面的命令，选择你使用的编程助手。安装后重新打开会话，输入 <code>$joyally-design</code> 确认可以找到它。</p><Install/>
        <p>已包含 shadcn/ui、Magic UI 和 Motion 官方指南。运行时依赖按项目安装。Motion 在线服务需另外配置。</p>
        <Link href="/ui-layers">看示例，区分组件基础与设计参考</Link></div>
    </section>
    <section className="manual" id="tasks"><h2>02　写一个任务</h2><p>选择参考应用，或在需求框中写下自己的场景。复制提示词到编程助手的项目会话。</p></section>
    <TaskBuilder/>
    <section className="manual"><h2>离线使用</h2><div><p>在 Skill 目录运行 <code>node scripts/design-engine.mjs apps</code> 查看五类应用。试试 <code>node scripts/design-engine.mjs apps dispatch --mode review</code>，获取经纬的评审提示词和指南路径。命令与网站共用同一份任务目录。</p></div></section>
    <section className="manual" id="method"><h2>03　检查交付结果</h2><div><p>从用户入口开始，完成一次操作，再试取消、失败与重试。查看手机宽度和键盘焦点，确认保存后重新打开的结果。原生应用需要在目标设备上检查。</p></div></section>
    <div className="studio-index-grid" id="system">{routes.map(([name,copy,href])=><Link key={href} href={href}><b>{name} ↗</b><p>{copy}</p></Link>)}</div>
    <div className="studio-start" id="themes"><Link href="/themes">选择主题 <ArrowRight size={16}/></Link><Link href="/examples">其他任务和交付格式 <ArrowRight size={16}/></Link></div>
  </div></main>
}

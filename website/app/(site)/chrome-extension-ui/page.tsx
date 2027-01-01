import { byType } from '@/content/applications'
import { AppGrid } from '../apps/gallery'
export const metadata = {title:'Chrome 扩展 · Joyally Design'}
export default function ExtensionPage(){
  return <main id="main" className="studio-page"><div className="studio-wrap">
    <header className="studio-title"><h1>Chrome 扩展</h1><p>短操作适合弹窗，需要来回核对正文时用侧栏。两个浏览器原型都可以直接试用。</p></header>
    <AppGrid items={byType('extension')}/>
  </div></main>
}

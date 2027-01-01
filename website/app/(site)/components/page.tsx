import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import Link from 'next/link'
import { LakePrint } from '../lake-print'
import BannerDemo from './banner-demo'
import styles from './banner-demo.module.css'
import '../examples/examples.css'

export const metadata = {
  title: '场景横幅 ScenicBanner · Joyally Design 组件库',
  description: '预览场景横幅的自适应布局和窄屏构图，复制 React 组件和 CSS 源码。',
}

export default function ComponentsPage() {
  const directory = join(process.cwd(), 'components/joyally')
  const landscape = <div className={styles.print} data-lake-print="">
    <LakePrint />
    <svg viewBox="0 68 960 416" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <use href="#lake-panorama"/>
    </svg>
  </div>
  return <main id="main" className="studio-page">
    <div className={`studio-wrap ${styles.page}`}>
      <div className={styles.heading}>
        <h1>场景横幅</h1>
        <code>ScenicBanner</code>
      </div>
      <BannerDemo landscape={landscape}
        source={readFileSync(join(directory, 'scenic-banner.tsx'), 'utf8')}
        css={readFileSync(join(directory, 'scenic-banner.module.css'), 'utf8')} />
      <nav className={styles.links} id="resources" aria-label="相关文档">
        <Link href="/ui-layers">UI 设计十一层</Link>
        <a href="https://ui.shadcn.com/docs/components">shadcn/ui 官方文档</a>
        <a href="https://ui.shadcn.com/docs/ai-elements">AI Elements 官方文档</a>
      </nav>
    </div>
  </main>
}

'use client'

import { useState, type ReactNode } from 'react'
import { ArrowUpRight, BookOpen, MapPin, Monitor, Smartphone, Square, SquareDashed } from 'lucide-react'
import { ScenicBanner } from '@/components/joyally/scenic-banner'
import { Button } from '@/components/joyally/ui/button'
import CopyBlock from '../examples/copy-block'
import styles from './banner-demo.module.css'

export default function BannerDemo({ landscape, source, css }: {
  landscape: ReactNode
  source: string
  css: string
}) {
  const [narrow, setNarrow] = useState(false)
  const [bordered, setBordered] = useState(true)
  const example = `import { ScenicBanner } from './scenic-banner'

<ScenicBanner
  title="青山湖手记"
  artwork={<img src="/images/lake.webp" alt="" />}${bordered ? '' : '\n  bordered={false}'}
>
  <span>杭州 · 临安</span>
  <span>12 篇记录</span>
</ScenicBanner>`
  const snippets = { '用法': example, 'scenic-banner.tsx': source, 'scenic-banner.module.css': css }
  const [file, setFile] = useState<keyof typeof snippets>('用法')

  return <>
    <div className={styles.controls} role="group" aria-label="横幅预览设置">
      <div className={styles.widths}>
        <Button variant="ghost" aria-pressed={!narrow} onClick={() => setNarrow(false)}><Monitor size={16}/>自适应</Button>
        <Button variant="ghost" aria-pressed={narrow} onClick={() => setNarrow(true)}><Smartphone size={16}/>窄屏</Button>
      </div>
      <Button variant="ghost" aria-pressed={bordered} onClick={() => setBordered(!bordered)}>
        {bordered ? <Square size={16}/> : <SquareDashed size={16}/>}外框
      </Button>
    </div>
    <div className={styles.stage} data-narrow={narrow}>
      <ScenicBanner title="青山湖手记" artwork={landscape} bordered={bordered}>
        <span><MapPin size={16}/>杭州 · 临安</span>
        <span><BookOpen size={16}/>12 篇记录</span>
      </ScenicBanner>
    </div>
    <section className={styles.usage} aria-label="组件用法与源码">
      <div>
        <h2>接入项目</h2>
        <p>把 TSX 和 CSS 文件放在同一目录。将示例图片换成自己的横幅图，或给 <code>artwork</code> 传入 SVG。</p>
        <p>用 <code>eyebrow</code> 添加栏目名，用 <code>heading</code> 指定标题层级。让插画主体偏右，保留文字背后的远景。容器宽度不超过 680 像素时，插画移到文字下方。</p>
        <a href="https://github.com/youngjunning/joyally-design/tree/main/website/components/joyally">在 GitHub 查看源码 <ArrowUpRight size={15}/></a>
      </div>
      <div className={styles.code}>
        <div className={styles.files} role="group" aria-label="选择代码">
          {(Object.keys(snippets) as (keyof typeof snippets)[]).map((name, i) =>
            <Button key={name} variant="ghost" aria-pressed={file === name} onClick={() => setFile(name)}>
              {['用法', 'TSX', 'CSS'][i]}
            </Button>)}
        </div>
        <CopyBlock key={file + bordered} label={file === '用法' ? '使用示例' : file} text={snippets[file]}/>
      </div>
    </section>
  </>
}

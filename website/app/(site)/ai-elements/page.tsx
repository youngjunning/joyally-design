import Link from 'next/link'

export const metadata = {
  title: 'AI Elements 文档入口 · Joyally Design',
  robots: { index: false },
}

// Static exports keep old bookmarks usable without loading the retired gallery.
export default function LegacyAIElements() {
  return <main id="main" className="studio-page">
    <meta httpEquiv="refresh" content="0;url=/components/#resources" />
    <div className="studio-wrap">
      <h1>AI Elements</h1>
      <a href="https://ui.shadcn.com/docs/ai-elements">官方文档</a> · <Link href="/ui-layers">UI 设计十一层</Link>
    </div>
  </main>
}

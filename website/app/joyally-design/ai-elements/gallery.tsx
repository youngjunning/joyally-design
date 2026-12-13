"use client"

import * as React from "react"
import { AIElementPreview } from "@/components/joyally/ai-patterns"
import { aiPatterns, aiPatternUrl } from "@/components/joyally/ai-pattern-catalog"
import { isSceneTheme, type SceneTheme } from "../scene-theme"

export default function AIElementsGallery() {
  const [mode, setMode] = React.useState<"light" | "dark">("light")
  const [scene, setScene] = React.useState<SceneTheme>("sparse-grove")
  React.useEffect(() => {
    const site = document.querySelector(".jyd-site")
    if (!site) return
    const sync = () => {
      setMode(site.getAttribute("data-mode") === "dark" ? "dark" : "light")
      const value = site.getAttribute("data-scene")
      if (isSceneTheme(value)) setScene(value)
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(site, { attributes: true, attributeFilter: ["data-mode", "data-scene"] })
    return () => observer.disconnect()
  }, [])
  return <div className="jyd-gallery jyd-ai-gallery" data-mode={mode} data-scene={scene}>
    <nav className="jyd-ai-index" aria-label="AI Elements 目录">{aiPatterns.map(pattern => <a key={pattern.slug} href={`#ai-${pattern.slug}`}>{pattern.name}</a>)}</nav>
    <div className="jyd-ai-grid">{aiPatterns.map((pattern, index) => <article className="jyd-ai-card" id={`ai-${pattern.slug}`} key={pattern.slug}>
      <div className="jyd-ai-card-head"><span>{String(index + 1).padStart(2, "0")} / 21</span><div><h2>{pattern.name}</h2><p>{pattern.label} · {pattern.use}</p></div></div>
      <div className="jyd-ai-stage"><AIElementPreview slug={pattern.slug} /></div>
      <div className="jyd-ai-card-foot"><p>基于 {pattern.bases.join(" · ")}</p><div><a href={aiPatternUrl(pattern.slug)} target="_blank" rel="noreferrer">官方模式 ↗</a><a href="https://github.com/youngjunning/joyally-design/blob/main/website/components/joyally/ai-patterns.tsx" target="_blank" rel="noreferrer">本地源码 ↗</a></div></div>
    </article>)}</div>
  </div>
}

"use client"

import * as React from "react"
import { Button } from "@/components/joyally/ui/button"
import { Toaster } from "@/components/joyally/ui/sonner"
import { Toaster as ShadcnToaster } from "@/components/joyally/ui/toast"
import { componentCount, componentGroups } from "./catalog"
import { isSceneTheme, type SceneTheme } from "../scene-theme"

const ComponentPreviews = React.lazy(() => import("./component-previews"))

export default function ComponentGallery() {
  const [previewsVisible, setPreviewsVisible] = React.useState(false)
  const [mode, setMode] = React.useState<"light" | "dark">("light")
  const [scene, setScene] = React.useState<SceneTheme>("sparse-grove")

  React.useEffect(() => {
    const revealHash = () => {
      if (window.location.hash.startsWith("#preview-")) setPreviewsVisible(true)
    }
    revealHash()
    window.addEventListener("hashchange", revealHash)
    return () => window.removeEventListener("hashchange", revealHash)
  }, [])

  React.useEffect(() => {
    const site = document.querySelector(".jyd-site")
    if (!site) return
    const syncAppearance = () => {
      setMode(site.getAttribute("data-mode") === "dark" ? "dark" : "light")
      const selected = site.getAttribute("data-scene")
      if (isSceneTheme(selected)) setScene(selected)
    }
    syncAppearance()
    const observer = new MutationObserver(syncAppearance)
    observer.observe(site, { attributes: true, attributeFilter: ["data-mode", "data-scene"] })
    return () => observer.disconnect()
  }, [])

  return <div className="jyd-gallery" data-mode={mode} data-scene={scene}>
    <Toaster theme={mode} position="top-right" />
    <ShadcnToaster />
    <section className="jyd-library-catalog" aria-labelledby="jyd-catalog-title">
      <div className="jyd-library-catalog-head">
        <div><h2 id="jyd-catalog-title">按用途浏览</h2><p>点击条目查看可操作预览和源码。</p></div>
        <div className="jyd-gallery-controls" aria-label="预览外观"><div className="jyd-appearance-control"><span id="jyd-mode-label">明暗模式</span><div className="jyd-segment" role="group" aria-labelledby="jyd-mode-label"><button type="button" aria-pressed={mode === "light"} onClick={() => setMode("light")}>浅色</button><button type="button" aria-pressed={mode === "dark"} onClick={() => setMode("dark")}>深色</button></div></div></div>
      </div>
      <div className="jyd-catalog-grid">{componentGroups.map(group => <section className="jyd-catalog-group" key={group.id}><div className="jyd-catalog-group-head"><h3>{group.title}</h3><span>{group.items.length} 个</span></div><p>{group.description}</p><div className="jyd-catalog-items">{group.items.map(([slug, label]) => <a key={slug} href={`#preview-${slug}`}><span>{label}</span><code>{slug}</code><span aria-hidden="true">↘</span></a>)}</div></section>)}</div>
      <div className="jyd-compositions"><strong>组合与排版</strong><a href="#preview-data-table">Data Table：搜索、排序、分页、空状态 ↘</a><a href="#preview-date-picker">Date Picker：日期选择与中文格式 ↘</a><a href="#preview-typeset">Typeset：阅读排版 ↘</a></div>
      <p className="jyd-catalog-coverage">官方 Components 目录的 66 个条目均有对应实现；Toast 使用 Base UI 版本，Sonner 作为本站既有通知组件保留。<a href="https://ui.shadcn.com/docs/components" target="_blank" rel="noreferrer">查看官方组件目录 ↗</a></p>
    </section>
    <section className="jyd-previews-entry" id="jyd-previews"><div><span className="jyd-overline">LIVE PREVIEWS</span><h2>逐个预览已接入组件</h2><p>{componentCount + 3} 个预览按需载入；也可以从上方目录直接进入指定组件。</p></div><Button type="button" variant="outline" aria-expanded={previewsVisible} onClick={() => setPreviewsVisible(true)}>{previewsVisible ? "预览已展开" : `展开 ${componentCount + 3} 个预览`}</Button></section>
    {previewsVisible && <React.Suspense fallback={<p className="jyd-previews-loading" role="status">正在载入组件预览…</p>}><ComponentPreviews /></React.Suspense>}
  </div>
}

"use client"

import * as React from "react"
import { ArrowDownRight } from "lucide-react"
import { Button } from "@/components/joyally/ui/button"
import { Skeleton } from "@/components/joyally/ui/skeleton"
import { Toaster } from "@/components/joyally/ui/sonner"
import { Toaster as ShadcnToaster } from "@/components/joyally/ui/toast"
import { componentGroups } from "./catalog"
import { defaultLakeFinish, isSceneTheme, type SceneTheme } from "../scene-theme"

const ComponentPreviews = React.lazy(() => import("./component-previews"))

const additionalPreviews: Partial<Record<(typeof componentGroups)[number]["id"], readonly (readonly [string, string])[]>> = {
  data: [["data-table", "数据表格"]],
  form: [["date-picker", "日期选择器"]],
  content: [["typeset", "阅读排版"]],
}

const directory = componentGroups.map(group => ({
  ...group,
  items: [...group.items, ...(additionalPreviews[group.id] ?? [])],
}))
const previewCount = directory.reduce((count, group) => count + group.items.length, 0)

function PreviewSkeleton() {
  return <div className="jyd-preview-group jyd-previews-loading">
    <div className="jyd-preview-group-head" role="status">正在加载组件预览</div>
    <div className="jyd-preview-grid" aria-hidden="true">
      {[0, 1].map(index => <div key={index} className="jyd-preview-card">
        <Skeleton className="h-4 w-1/3 motion-reduce:animate-none" />
        <Skeleton className="h-3 w-2/3 motion-reduce:animate-none" />
        <Skeleton className="h-20 w-full motion-reduce:animate-none" />
      </div>)}
    </div>
  </div>
}

export default function ComponentGallery() {
  const [previewsVisible, setPreviewsVisible] = React.useState(false)
  const [previewHash, setPreviewHash] = React.useState("")
  const [mode, setMode] = React.useState<"light" | "dark">("light")
  const [finish, setFinish] = React.useState<string>(defaultLakeFinish)
  const [scene, setScene] = React.useState<SceneTheme>("sparse-grove")

  React.useEffect(() => {
    const revealHash = () => {
      setPreviewHash(window.location.hash)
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
      setFinish(site.getAttribute("data-finish") ?? defaultLakeFinish)
      setMode(site.getAttribute("data-mode") === "dark" ? "dark" : "light")
      const selected = site.getAttribute("data-scene")
      if (isSceneTheme(selected)) setScene(selected)
    }
    syncAppearance()
    const observer = new MutationObserver(syncAppearance)
    observer.observe(site, { attributes: true, attributeFilter: ["data-mode", "data-scene", "data-finish"] })
    return () => observer.disconnect()
  }, [])

  // Radix mounts the gallery's menus and dialogs outside the scene.
  React.useLayoutEffect(() => {
    if (scene !== "sparse-grove") return
    const host = document.body.dataset
    const previous = { joyallyTheme: host.joyallyTheme, mode: host.mode, finish: host.finish }
    Object.assign(host, { joyallyTheme: "qingshan-lake", mode, finish })
    return () => {
      for (const [key, value] of Object.entries(previous)) {
        if (value === undefined) delete host[key]
        else host[key] = value
      }
    }
  }, [scene, mode, finish])

  return <div className="jyd-gallery" data-mode={mode} data-scene={scene} data-finish={scene === "sparse-grove" ? finish : undefined}>
    <Toaster theme={mode} position="top-right" />
    <ShadcnToaster />
    <section className="jyd-library-catalog" aria-labelledby="jyd-catalog-title">
      <div className="jyd-library-catalog-head">
        <div><h2 id="jyd-catalog-title">按用途浏览</h2><p>点击条目查看可操作预览和源码。</p></div>
        <div className="jyd-gallery-controls" aria-label="预览外观"><div className="jyd-appearance-control"><span id="jyd-mode-label">明暗模式</span><div className="jyd-segment" role="group" aria-labelledby="jyd-mode-label"><button type="button" aria-pressed={mode === "light"} onClick={() => setMode("light")}>浅色</button><button type="button" aria-pressed={mode === "dark"} onClick={() => setMode("dark")}>深色</button></div></div></div>
        {scene === "pencil-draft" && <nav className="jyd-draft-index" aria-label="组件分类">
          {directory.map(group => <a key={group.id} href={`#catalog-${group.id}`}>{group.title}</a>)}
        </nav>}
      </div>
      <div className="jyd-catalog-grid">{directory.map(group => <section className="jyd-catalog-group" id={`catalog-${group.id}`} key={group.id}><div className="jyd-catalog-group-head"><h3>{group.title}</h3><span>{group.items.length} 个</span></div><p>{group.description}</p><div className="jyd-catalog-items">{group.items.map(([slug, label]) => <a key={slug} href={`#preview-${slug}`} aria-current={previewHash === `#preview-${slug}` ? "location" : undefined}>
        <span>{label}</span><code>{slug}</code><ArrowDownRight size={13} aria-hidden="true" />
        {previewHash === `#preview-${slug}` && <span className="jyd-catalog-wait" aria-hidden="true">加载中</span>}
      </a>)}</div></section>)}</div>
    </section>
    <section className="jyd-previews-entry" id="jyd-previews"><div><span className="jyd-overline">LIVE PREVIEWS</span><h2>逐个预览已接入组件</h2><p>{previewCount} 个预览按需载入；也可以从上方目录直接进入指定组件。</p></div><Button type="button" variant="outline" aria-expanded={previewsVisible} onClick={() => setPreviewsVisible(true)}>{previewsVisible ? "预览已展开" : `展开 ${previewCount} 个预览`}</Button></section>
    {previewsVisible && <React.Suspense fallback={<PreviewSkeleton />}><ComponentPreviews lake={scene === "sparse-grove"} /></React.Suspense>}
  </div>
}

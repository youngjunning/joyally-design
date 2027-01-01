'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { LoadingScene } from './loading-scene'
import { sitePages } from './studio-links'

function RouteWait({ path }: { path: string }) {
  const name = path === '/' ? '首页' : sitePages.find(([, url]) => url === path)?.[0]
  const [slow, setSlow] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), 8000)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <main id="main" className="site-route-loading">
      <div className="route-center">
        <LoadingScene label={name ? '正在打开' + name : '正在加载页面'} />
        {slow && <div className="route-recovery">
          <span>加载时间较长</span>
          <button type="button" onClick={() => window.location.reload()}>重新加载</button>
        </div>}
      </div>
    </main>
  )
}

export default function Loading() {
  const path = usePathname().replace(/\/$/, '') || '/'
  return <RouteWait key={path} path={path} />
}

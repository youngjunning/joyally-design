'use client'

import { usePathname } from 'next/navigation'
import { LoadingScene } from './loading-scene'
import { SlowAction, usePendingLink } from './navigation-wait'
import { sitePages } from './studio-links'

export default function Loading() {
  const path = usePathname().replace(/\/$/, '') || '/'
  const target = usePendingLink()
  const name = target?.label ?? (path === '/' ? '首页' : sitePages.find(([, url]) => url === path)?.[0])

  return (
    <main id="main" className="site-route-loading">
      <div className="route-center">
        <LoadingScene label={name ? '正在打开' + name : '正在加载页面'} />
        <SlowAction key={target?.href ?? path}>
          <div className="route-recovery">
            <span>加载时间较长</span>
            {target ? <a href={target.href}>直接打开{target.label}</a> :
              <button type="button" onClick={() => window.location.reload()}>重新加载</button>}
          </div>
        </SlowAction>
      </div>
    </main>
  )
}

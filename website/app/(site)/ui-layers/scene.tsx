'use client'

import { useState } from 'react'
import { CloudFog, Sun } from 'lucide-react'
import { Button } from '@/components/joyally/ui/button'

export function LakeScene() {
  const [mist, setMist] = useState(true)
  const Sky = mist ? Sun : CloudFog
  return <div className="layer-landscape" data-mist={mist}>
    <svg viewBox="0 0 340 184" aria-hidden="true" fill="currentColor">
      <defs>
        <path id="lake-pines" d="M-2 0v-7h-8l6-10h-4l6-12h-3l5-15 6 15H3l6 12H5l6 10H2v7Z"/>
        <g id="lake-shore">
          <path d="M0 54Q16 59 35 74T89 97L112 109H0ZM340 68L302 82Q280 84 250 100L216 109H340Z"/>
          {[15,26,43,57,74,83,239,251,267,275,287,307,320,332].map((x,i) =>
            <use key={x} href="#lake-pines" transform={'translate(' + x + ' 109) scale(' + (.42 + (i % 4) * .13 + Math.abs(170 - x) / 210) + ')'}/>)}
        </g>
      </defs>
      <circle className="lake-sun" cx="202" cy="39" r="21" fill="var(--layer-sun)"/>
      <path opacity=".19" d="M0 78L48 41L86 64L133 28L210 78L251 48L310 80L340 62V111H0Z"/>
      <path opacity=".36" d="M0 72Q40 45 105 78T226 84Q273 55 340 59V111H0Z"/>
      <g className="lake-mist" fill="var(--paper)">
        <ellipse cx="110" cy="77" rx="150" ry="7"/><ellipse cx="232" cy="90" rx="156" ry="6"/>
      </g>
      <path opacity=".6" d="M0 86L90 98L150 109H0ZM340 83L291 93L179 109H340Z"/>
      <path opacity=".13" d="M0 109H340V184H0Z"/>
      <use href="#lake-shore" transform="translate(0 185.3) scale(1 -.7)" opacity=".28"/>
      <use href="#lake-shore"/>
      <g fill="none" strokeLinecap="round">
        <path stroke="var(--layer-sun)" strokeWidth="3" d="M182 119h41m-31 6h27m-35 7h21m-10 7h32m-25 8h10"/>
        <path stroke="var(--paper)" strokeWidth="2" d="M34 120h56m143 9h71m-27 11h38M60 153h63m100 9h64M7 134h38"/>
      </g>
      <path d="M92 184L151 130H172L201 184Z"/>
      <path stroke="var(--paper)" opacity=".8" d="M148 133h26m-32 6h35m-43 7h47m-57 9h62m-76 13h83"/>
    </svg>
    <p>正在打开湖畔路线…</p>
    <Button onClick={() => setMist(!mist)}><Sky aria-hidden="true"/>{mist ? '切换到晴光' : '切换到晨雾'}</Button>
  </div>
}

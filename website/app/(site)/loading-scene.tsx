import { BrandMark } from './brand-mark'

// Keep the pending state self-contained, including the artwork on a cold cache.
function Cypress({ x, y, scale, copper = false }: {
  x: number; y: number; scale: number; copper?: boolean
}) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path fill="var(--shore)" d="M-1.5 0 0-66 1.6 0Z" />
    <path fill={copper ? 'var(--reed)' : 'currentColor'}
      d="M0-78-5-65-3-66-9-55-5-56-12-46-7-47-15-35-9-36-17-24-2-27 0-39 2-28 14-26 9-36 16-35 7-48 12-46 5-57 9-55 3-66 5-65Z" />
    <path opacity=".26" fill="var(--shore)" d="M0-76 1-28 14-26 9-36 16-35 7-48 12-46 5-57 9-55 3-66Z"/>
    <path opacity=".24" fill="currentColor" d="M-1 1 1 1 2 12 13 13 0 16-12 13-2 12ZM-10 18 8 17 5 20-4 21ZM-4 23H5L0 32Z"/>
  </g>
}

function LakeCrossing() {
  return <svg className="wait-lake" viewBox="0 0 440 184" fill="none" aria-hidden="true">
    <circle cx="232" cy="55" r="31" fill="var(--sun)" />
    <g className="wait-mist" fill="var(--paper)" opacity=".7">
      <path d="M136 49q64-5 116 0ZM218 58q41-5 92 0ZM153 40l28-3 24 3Z"/>
    </g>
    <g fill="currentColor">
      <path opacity=".15" d="M13 90q15 1 54-17l41-20 18 7 32-20 35 23 9-2 23 10 29-13 14 2 32-16 48 32 25-6 51 26H13Z"/>
      <path opacity=".31" d="M20 84 88 51l40 19 13-5 30 14 21-6 36 12 29-9 47-17 21 4 34-16 58 39v10H20Z"/>
      <path opacity=".48" d="M12 72q36-1 81 12l45-5 71 14 43-6 24 1 60-17 24 4 55-9 5 31H10Z"/>
      <path opacity=".13" d="M0 98h440l-26 25-79-10-58 12-21-8-38 15-52-15-70-5-45 9Z"/>
      <path opacity=".2" d="M0 112q65 18 132 3l60 4-38 3-89 13Zm304 7 66-3 70-16-10 38-42-10Z"/>
    </g>
    <g fill="var(--sun)" className="wait-glint">
      <path d="M204 99h53l-18 3h-25Zm10 6h45l-25 2Zm-9 6h35l-12 2Zm16 5h41l-30 2Zm-9 6h30l-18 2Zm-4 11h33l-25 2Z"/>
    </g>
    <g stroke="var(--shore)" strokeLinecap="round" strokeWidth="1.65">
      <path d="M133 31q6 0 10 5 4-7 12-8m6-8q4 0 7 3 3-4 7-5m-8 20q3-1 6 2 3-4 7-4"/>
    </g>
    <g opacity=".76">
      <Cypress x={306} y={103} scale={0.47}/>
      <Cypress x={348} y={103} scale={0.91}/>
      <Cypress x={377} y={103} scale={0.67}/>
      <path fill="currentColor" d="M264 103q36-3 50-6l49-8 68-3v16Z"/>
    </g>
    <Cypress x={324} y={109} scale={0.82}/>
    <Cypress x={366} y={109} scale={0.53} copper/>
    <path fill="var(--shore)" d="M299 110q24-7 31-7l35-4 61-1v9Z"/>
    <Cypress x={55} y={112} scale={0.82}/>
    <Cypress x={83} y={112} scale={1.17}/>
    <Cypress x={108} y={112} scale={0.89} copper/>
    <Cypress x={128} y={112} scale={0.56}/>
    <path fill="var(--shore)" d="M5 92q80 7 112 12l52 8H5Z"/>
    <g stroke="currentColor" strokeLinecap="round">
      <path opacity=".5" d="M92 115h40m-16 6h54m143-9h69m-85 4h20m-85 27h46m-135 0h40m100-13h45M69 136h67m194-3h45m-276 6h13m-8-10h55"/>
      <path opacity=".28" d="M126 151h50m-26 6h47m49-3h50m-10-14h35m-82 19h26m-105 9h18m11-3h38m64-18h31"/>
    </g>
    <g className="wait-skiff">
      <g fill="var(--shore)">
        <path d="M177 126q25 6 75-2l-12 10h-51ZM211 124l-1-10q0-5 7-4l5 10 7-2 1 2-10 4-4-5 1 8h-14Z"/>
        <circle cx="213" cy="107" r="3.8"/>
        <path d="M178 139l61-27 1 1-54 26-8 3Z"/>
        <path opacity=".3" d="M188 136h52l-10 3-23-1-9 2ZM195 143h36l-12 3h-11Zm10 6h16l-4 3h-8Z"/>
      </g>
      <path fill="var(--reed)" d="M204 106l9-6 9 6Zm-15 21 15-3 6 4Z"/>
    </g>
    <g className="wait-wake" stroke="currentColor" strokeLinecap="round">
      <path d="M169 134h90m-62 5h32m-40 10h20m8-5h29"/>
    </g>
  </svg>
}

export function LoadingScene({ label, preview = false }: { label: string; preview?: boolean }) {
  return (
    <div className="loading-scene">
      <div aria-hidden="true" className="wait-bloom"><BrandMark /></div>
      <LakeCrossing />
      <span className="wait-label" role={preview ? undefined : 'status'}>
        {label}<span className="wait-dots" aria-hidden="true"><i/><i/><i/></span>
      </span>
    </div>
  )
}

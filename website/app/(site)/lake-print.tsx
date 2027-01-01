// Three views into a continuous print. The tree line and its reflection share one path.
const groves = [
  [1,344,3.1], [50,336,2.15], [83,336,2.55], [116,328,1.35], [156,330,1.82],
  [187,325,1.14], [226,317,.9], [249,318,.66], [291,320,.76], [318,313,.49],
  [619,314,.63], [648,312,.81], [687,321,1.4], [719,318,1.14], [748,326,2.34],
  [788,328,1.86], [825,326,2.73], [861,340,1.58], [892,352,3.05], [950,348,2.55],
]
const trunks = [
  [6,459,4.55], [65,380,3.65], [128,404,2.81], [201,365,2.26],
  [704,362,1.86], [779,401,3.43], [847,440,3.05], [934,468,4.92],
]

export function LakePrint(){
  return <svg width="0" height="0" className="lake-plates" aria-hidden="true">
    <defs>
      <linearGradient id="lake-sky" x2="0" y2="1">
        <stop stopColor="var(--sky)"/><stop offset=".66" stopColor="var(--haze)"/><stop offset="1" stopColor="var(--light)"/>
      </linearGradient>
      <linearGradient id="lake-water" x2="0" y2="1">
        <stop stopColor="var(--light)"/><stop offset=".33" stopColor="var(--pool)"/>
        <stop offset="1" stopColor="var(--deep)"/>
      </linearGradient>
      <linearGradient id="lake-slope" x2="0" y2="1">
        <stop stopColor="var(--hill)"/><stop offset="1" stopColor="var(--haze)"/>
      </linearGradient>
      <radialGradient id="lake-light" cx=".5" cy="0" r="1" gradientTransform="translate(.25 0) scale(.5 1)">
        <stop stopColor="var(--light)" stopOpacity=".94"/><stop offset="1" stopColor="var(--light)" stopOpacity="0"/>
      </radialGradient>
      <path id="lake-spray" d="M0 0q5-2 9-10l-1 4 6-6-2 5 6-7-2 6 8-9-4 10 8-8-3 7 10-9-4 7 10-8-5 8 9-6-2 5 8-7-4 8 10-6-3 5 10-4-5 6 9-2-7 4 10 2-16 1 5 2-18-2 3 2-11-1 2 2-12-2-16 1Z"/>
      <g id="lake-feather">
        <use href="#lake-spray" transform="scale(.52 .55) rotate(12)"/>
        <use href="#lake-spray" transform="scale(-.38 .6) rotate(4)"/>
        <use href="#lake-spray" transform="translate(0 -6) scale(-.55 .55) rotate(20)"/>
        <use href="#lake-spray" transform="translate(0 -7) scale(.35 .7) rotate(5)"/>
      </g>
      <g id="lake-tree">
        <path d="M-3 1Q-1-9-.4-102H.4Q1-7 3 1Z"/>
        <use href="#lake-feather" transform="translate(0 -91) scale(.12 .7)"/>
        <use href="#lake-feather" transform="translate(0 -84) scale(.23 .61)"/>
        <use href="#lake-feather" transform="translate(0 -73) scale(-.32 .85)"/>
        <use href="#lake-feather" transform="translate(0 -64) scale(.45 .95)"/>
        <use href="#lake-feather" transform="translate(0 -52) scale(-.58 .95)"/>
        <use href="#lake-feather" transform="translate(0 -39) scale(.69 1.16)"/>
        <use href="#lake-feather" transform="translate(0 -29) scale(-.59 .87)"/>
        <path d="M0-25l-13 2 7-.12L0-24l11-2-10 .5L0-17Z"/>
      </g>
      <g id="lake-distance">
        <path fill="url(#lake-slope)" d="M0 216L69 194 91 202 119 196 187 220 268 190 305 203 327 201 411 242 453 229 513 243 606 193 651 211 754 148 866 193 960 119V310H0Z"/>
        <path fill="var(--hill)" opacity=".63" d="M0 202l120 4 69 47 75-15 29-11 87 37 34-4 85 26 152-54 34 6 86-35 97-13 92-48v168H0Z"/>
        <path fill="var(--bank)" opacity=".72" d="M0 225l84 17 38-5 92 11 96 25 22-4 46 13 48 9 50 15 86-24 25 3 106-42 99 6 102-30 66-25v115H0Z"/>
        <path fill="var(--bank)" d="M0 208q143 48 215 62t169 36H0ZM960 212q-166 36-257 51t-166 41H960Z"/>
      </g>
      <g id="lake-grove">
        {groves.map(([x,y,s],i)=><use key={x} href="#lake-tree" transform={`translate(${x} ${y}) scale(${s})`}
          fill={i%5===2?'var(--gold)':i%3?'var(--branch)':'var(--bank)'}/>)}
      </g>
      <g id="lake-edge">
        {trunks.map(([x,y,s],i)=><use key={x} href="#lake-tree" transform={`translate(${x} ${y}) scale(${s})`}
          fill={i===2?'var(--copper)':i%3===1?'var(--pine)':'var(--bark)'}/>)}
      </g>
      <g id="lake-boat">
        <path fill="var(--hull)" d="M-65 0q42 4 130-3L40 8h-83Z"/>
        <path fill="var(--bark)" d="M-63 1q45 8 128-4L42 9h-86Z"/>
        <path fill="var(--hull)" d="M-18 1l3-18q5-6 11-2l7 7 12-3 1 3-14 6-8-4 3 11Z"/>
        <path fill="var(--bark)" d="M-14-23a5 6 0 1 1 10-2l-3 7h-5Zm-9-2 14-9 13 9ZM-38 9l15-9 54-25 2 2-54 26-12 10Z"/>
      </g>
      <path id="lake-bird" d="M-28-11q13-2 27 9Q7-12 26-16 11-10 2 2h-4q-9-9-26-13Z"/>
      <g id="lake-panorama">
        <path fill="url(#lake-sky)" d="M0 0h960v306H0Z"/>
        <circle cx="480" cy="171" r="65" fill="var(--orb)"/>
        <path fill="var(--light)" opacity=".64" d="M186 147l166-9 50 5 84 3-182 3Zm315 36 82-6 12-4 174 7-131 5Zm-160 33 122-9 101 9Z"/>
        <use href="#lake-distance"/>
        <path fill="url(#lake-water)" d="M0 306h960v294H0Z"/>
        <use href="#lake-distance" transform="translate(0 612) scale(1 -1)" opacity=".36"/>
        <rect x="365" y="306" width="230" height="250" fill="url(#lake-light)" opacity=".84"/>
        <use href="#lake-grove"/>
        <use href="#lake-grove" transform="translate(0 654) scale(1 -1)" opacity=".36"/>
        <path fill="var(--light)" opacity=".39" d="M71 323l268-13 75 1-181 4Zm496-12 388-17-114 21Z"/>
        <use href="#lake-edge"/>
        {trunks.map(([x,y,s])=><g key={x} transform={`translate(${x} ${y})`}>
          <use href="#lake-tree" transform={`scale(${s} -${s})`} fill="var(--deep)" opacity=".65"/>
          <ellipse rx={s*9} ry={s*1.3} fill="none" stroke="var(--haze)" strokeWidth="1.5" opacity=".64"/>
        </g>)}
        <g fill="var(--light)">
          {Array.from({length:52},(_,i)=><rect key={i} x={(i*137)%960} y={316+i*71%267} width={14+i*53%101} height={1+i%3} rx="2" opacity={i % 4 === 1 ? .47 : .22}/>)}
          {Array.from({length:24},(_,i)=><rect key={i} x={410+(i*37)%98} y={318+i*7} width={30+(i*21)%67} height={1+i%4} rx="2" opacity={i % 3 === 2 ? .45 : .93}/>)}
        </g>
        <g fill="var(--bark)">
          <use href="#lake-bird" transform="translate(336 144) rotate(-8) scale(.85)"/>
          <use href="#lake-bird" transform="translate(387 113) rotate(11) scale(.58)"/>
          <use href="#lake-bird" transform="translate(354 104) rotate(-11) scale(.4)"/>
          <use href="#lake-bird" transform="translate(602 210) rotate(8) scale(.45)"/>
          <use href="#lake-bird" transform="translate(576 216) scale(.28)"/>
        </g>
        <g transform="translate(501 413)">
          <use href="#lake-boat" transform="translate(0 17) scale(1 -.72)" opacity=".37"/>
          <use href="#lake-boat"/>
          <path stroke="var(--light)" fill="none" strokeWidth="2" d="M-140 8h200m-146 11h33m-6 6h70m3-6h26"/>
        </g>
        <g fill="var(--branch)">
          {Array.from({length:38},(_,i)=><ellipse key={i} cx={i%2 ? i*47%308 : 665+i*113%294} cy={437+i*29%126} rx={5+i*17%31} ry={2+i%3} opacity={i % 3 === 2 ? .6 : .94}/>)}
        </g>
        <g fill="var(--bark)">
          {[0,60,108,177,855,891,950].map((x,i)=><use key={x} href="#lake-feather" transform={`translate(${x} ${567+i*47%43}) scale(3 5) rotate(${i%2===1?-14:7})`}/>)}
        </g>
      </g>
    </defs>
  </svg>
}

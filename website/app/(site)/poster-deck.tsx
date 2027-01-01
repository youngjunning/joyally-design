'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { LakePrint } from './lake-print'

const cards=[
  {name:'组件库',type:'Components',href:'/components'},
  {name:'动效实验室',type:'Motion',href:'/motion'},
  {name:'字体样张',type:'Type',href:'/fonts'},
]

function Print({id}:{id:number}){
  if(id===0)return <g transform="translate(20 58)">
    {[0,1,2,3].map(i=><g key={i} transform={'translate('+i%2*100+' '+Math.floor(i/2)*100+')'}>
      {i===0?<path d="M0 100A100 100 0 0 1 100 0V100Z"/>:i===1?<circle cx="50" cy="50" r="50"/>:
      i===2?<path d="M0 0H100V100A100 100 0 0 1 0 0"/>:<path d="M0 0H100L0 100ZM100 30V100H30Z"/>}
    </g>)}
  </g>
  if(id===2)return <g><text x="117" y="221" fontFamily="Georgia,serif" fontStyle="italic" fontSize="173" textAnchor="middle" letterSpacing="-16">Aa</text>
    {[91,135,221].map(n=><path key={n} d={'M12 '+n+'h216'} stroke="currentColor" strokeWidth=".65" strokeDasharray="4 3"/>)}</g>
  return <g className="poster-orbit" stroke="currentColor" fill="none" strokeWidth="1.15">
    {Array.from({length:66},(_,i)=><ellipse key={i} cx="120" cy="159" rx="103" ry="48"
      transform={'rotate('+i*360/66+' 120 159) translate(0 '+(Math.sin(i*Math.PI/11)*22).toFixed(2)+')'} />)}
  </g>
}

export default function PosterDeck(){
  const [current,pick]=useState(1)
  const reduced=useReducedMotion()
  return <div className="poster-widget">
    <div className="lake-windows" role="group" aria-label="设计资源">
      <LakePrint/>
      {cards.map((card,i)=><button key={card.type} type="button" aria-pressed={current===i}
        aria-label={'展示'+card.name} onClick={()=>pick(i)}>
        <svg viewBox={['0 118 274 452','294 0 372 600','686 64 274 470'][i]} aria-hidden="true">
          <use href="#lake-panorama"/>
        </svg>
        <span aria-hidden="true">0{i+1}</span>
      </button>)}
    </div>
    <div className="poster-fan">
      {cards.map((card,i)=>{
        const slot=(i-current+4)%3-1
        return <motion.button key={card.name} type="button" aria-pressed={!slot}
          aria-label={'展示'+card.name} onClick={()=>pick(i)}
          data-print={card.type} style={{zIndex:slot?1:2}}
          animate={{rotate:slot*17-4,x:slot*62+'%',y:slot?'10%':'0%'}}
          whileHover={reduced?undefined:{y:slot?'5%':'-3%'}}
          initial={false} transition={reduced?{duration:0}:{type:'spring',stiffness:230,damping:26}}>
          <svg aria-hidden="true" viewBox="0 0 240 310" fill="currentColor">
            <text x="18" y="30" fontSize="15" fontWeight="600" letterSpacing="-.5">{card.type}</text>
            <text x="221" y="30" fontSize="12" textAnchor="end" fontFamily="monospace">N° 0{i+1}</text>
            <Print id={i}/>
            <text x="18" y="291" fontSize="11" fontFamily="monospace" letterSpacing="1">JOYALLY DESIGN</text>
            <path d="M203 287h20m-10-10v20m-7-17 14 14m0-14-14 14" stroke="currentColor" strokeWidth="2.8"/>
          </svg>
        </motion.button>
      })}
    </div>
    <div className="poster-controls">
      <button type="button" aria-label="上一张" onClick={()=>pick((current+2)%3)}><ChevronLeft size={16}/></button>
      <Link href={cards[current].href} aria-live="polite">{cards[current].name}<ArrowUpRight size={14}/></Link>
      <button type="button" aria-label="下一张" onClick={()=>pick((current+1)%3)}><ChevronRight size={16}/></button>
    </div>
  </div>
}

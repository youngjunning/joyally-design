export const trails = [
  { name: '湖畔漫步', distance: '2.4 公里', duration: '45 分钟', difficulty: '轻松', path: 'M0 91 Q41 61 93 86 T190 77 T300 87 L300 120 H0Z' },
  { name: '山脊穿越', distance: '7.8 公里', duration: '3 小时', difficulty: '进阶', path: 'M0 100 L48 74 L65 79 L128 22 L156 45 L170 37 L212 80 L235 70 L300 96 V120 H0Z' },
].map(t => ({ ...t, facts: [t.distance, t.duration, t.difficulty].join(' · ') }))

export function TrailProfile({ trail }: { trail: typeof trails[number] }) {
  return (
    <svg viewBox="0 0 300 120" aria-hidden="true" className="layer-trail">
      <circle cx="212" cy="36" r="19" fill="currentColor" opacity=".45"/>
      <path d="M0 79 Q62 31 121 67 T210 60 T300 84 V120 H0Z" fill="currentColor" opacity=".17"/>
      <path d={trail.path} fill="currentColor"/>
    </svg>
  )
}

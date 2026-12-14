import { Heart, Sparkles } from 'lucide-react'

export const glyphPaths: Record<string, string[]> = {
  mesham: ['M24 41V18C24 4 5 7 8 19c1 4 4 5 7 4', 'M24 18C24 4 43 7 40 19c-1 4-4 5-7 4'],
  rishabam: ['M11 6c0 11 26 11 26 0', 'M36 29a12 12 0 1 1-24 0 12 12 0 0 1 24 0'],
  mithunam: ['M10 8c8 4 20 4 28 0', 'M10 40c8-4 20-4 28 0', 'M17 11v26M31 11v26'],
  kadagam: ['M37 13C25 4 8 13 10 23', 'M11 35c12 9 29 0 27-10', 'M21 22a6 6 0 1 1-12 0 6 6 0 0 1 12 0', 'M39 26a6 6 0 1 1-12 0 6 6 0 0 1 12 0'],
  simmam: ['M19 26c-8-10-2-21 6-19 13 3-5 25 4 32 5 4 12-1 11-7', 'M19 30a7 7 0 1 1-14 0 7 7 0 0 1 14 0'],
  kanni: ['M7 37V13q5-9 10 0v24', 'M17 13q5-9 10 0v24', 'M27 14q9-9 12 1c6 14-5 24-14 28', 'M28 26l13 15'],
  thulam: ['M7 35h34M7 28h10', 'M31 28h10', 'M17 28c-10-15 24-21 14 0'],
  viruchigam: ['M6 35V13q5-9 10 0v22', 'M16 13q5-9 10 0v22', 'M26 13q5-9 10 0v19q0 7 8 3', 'M38 29l6 6-6 7'],
  dhanusu: ['M10 38 39 9M23 9h16v16M10 22l16 16'],
  magaram: ['M5 12q5-6 9 0l7 24 7-22q6-14 12-5c9 13-22 19-12 30 7 7 18 0 13-6-6-7-13 0-13 4'],
  kumbam: ['M5 19l7-6 7 6 7-6 7 6 7-6', 'M5 33l7-6 7 6 7-6 7 6 7-6'],
  meenam: ['M10 6c14 9 14 27 0 36', 'M38 6c-14 9-14 27 0 36', 'M8 24h32'],
}
const ids = Object.keys(glyphPaths)

export function ZodiacGlyph({ id, size = 52, className = '' }: { id: string; size?: number; className?: string }) {
  return <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>{(glyphPaths[id] ?? glyphPaths.mesham).map((path, i) => <path d={path} key={i} />)}</svg>
}

export function HeartConstellation({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 220 200" fill="none" aria-hidden="true" className={className}>
    <defs><linearGradient id="heart-fill" x1="40" y1="20" x2="170" y2="180" gradientUnits="userSpaceOnUse"><stop stopColor="#f472b6" stopOpacity=".24" /><stop offset="1" stopColor="#8b5cf6" stopOpacity=".03" /></linearGradient><linearGradient id="heart-line"><stop stopColor="#f7c1d4" /><stop offset=".5" stopColor="#e9c78d" /><stop offset="1" stopColor="#b897e7" /></linearGradient></defs>
    <path d="M110 172 36 103 27 69 43 37 76 27 110 52 144 27 177 37 193 69 184 103Z" fill="url(#heart-fill)" stroke="url(#heart-line)" strokeWidth="1.3" />
    <path d="m43 37 18 61 49-46 49 46 18-61M27 69l34 29-25 5m25-5 49 74 49-74 25 5M76 27 61 98h98l-15-71M110 52v120" stroke="#e9c78d" strokeOpacity=".3" strokeWidth=".8" />
    {[[110,172],[36,103],[27,69],[43,37],[76,27],[110,52],[144,27],[177,37],[193,69],[184,103],[61,98],[159,98]].map(([cx,cy], i) => <g key={i}><circle cx={cx} cy={cy} r="4.5" fill="#e9c78d" opacity=".1" /><circle cx={cx} cy={cy} r={i%3===0?2.4:1.5} fill="#ffe6bb" /></g>)}
  </svg>
}

export function CosmicOrbit({ compact = false }: { compact?: boolean }) {
  return <div className={`orbit-art ${compact ? 'max-w-[270px]' : ''}`}>
    <svg viewBox="0 0 460 460" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
      <circle cx="230" cy="230" r="212" stroke="#E9C78D" strokeOpacity=".12" strokeDasharray="2 9" />
      <g className="orbit-wheel">
        <circle cx="230" cy="230" r="197" stroke="#E9C78D" strokeOpacity=".28" strokeWidth=".7" />
        <circle cx="230" cy="230" r="151" stroke="#E9C78D" strokeOpacity=".19" strokeWidth=".7" />
        {ids.map((id, i) => <g key={id} transform={`rotate(${i*30} 230 230)`}><path d="M230 33v46" stroke="#E9C78D" strokeOpacity=".2" strokeWidth=".7" /><g transform="translate(215 42) scale(.64)" stroke="#E9C78D" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{glyphPaths[id].map((d,j) => <path key={j} d={d} />)}</g></g>)}
      </g>
      <ellipse cx="230" cy="230" rx="228" ry="106" transform="rotate(-30 230 230)" stroke="#b79bd0" strokeOpacity=".17" strokeWidth=".8" />
      <circle cx="230" cy="230" r="126" stroke="#E9C78D" strokeOpacity=".08" />
      <path d="m66 334 25-14 24 7m234-188 17 14 30-6" stroke="#E9C78D" strokeOpacity=".4" />
      {[[66,334],[91,320],[115,327],[349,139],[366,153],[396,147],[198,95],[290,371],[80,179],[371,303]].map(([cx,cy],i)=><circle className="orbit-spark" key={i} cx={cx} cy={cy} r={i%3===0?2.3:1.4} fill="#E9C78D" style={{animationDelay:`-${i}s`}}/>)}
    </svg>
    <HeartConstellation className="heart-glow absolute left-[25%] top-[27%] w-[50%]" />
    {!compact && <><div className="orbit-label left-[0%] top-[29%] -rotate-9"><Sparkles size={16} className="text-gold" /><span>a little cosmic chemistry</span></div><div className="orbit-label bottom-[19%] right-[-1%] rotate-6"><Heart size={15} className="text-rose" /><span>your next plot twist?</span></div><div className="absolute bottom-[13%] left-[22%] text-[8px] tracking-[.3em] text-gold/60">12 SIGNS. ENDLESS VIBES.</div></>}
  </div>
}

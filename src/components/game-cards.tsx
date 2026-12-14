import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Heart, Share2, Sparkles } from 'lucide-react'
import { deckKinds, deckLabels, getZodiac } from '@/data/zodiac'
import type { Zodiac, ZodiacId } from '@/data/zodiac'
import { pairResult } from '@/lib/game-engine'
import { HeartConstellation, ZodiacGlyph } from './cosmic-art'

type HeadingProps = { eyebrow: string; title: string; subtitle: string }
export function ScreenHeading({eyebrow,title,subtitle}:HeadingProps) {
  return <div className="mb-7 text-center"><p className="eyebrow mb-3">{eyebrow}</p><h1 tabIndex={-1} className="text-[29px] leading-tight font-medium tracking-[-.045em] sm:text-[34px]">{title}</h1><p className="mt-3 text-xs leading-6 text-muted">{subtitle}</p></div>
}
export function SignMedallion({sign,large=false}:{sign:Zodiac;large?:boolean}) {
  return <div className={`relative mx-auto flex items-center justify-center rounded-full border border-gold/20 bg-[radial-gradient(circle,#8b5cf61a,transparent_70%)] ${large?'h-36 w-36':'h-20 w-20'}`}><div className="absolute inset-2 rounded-full border border-gold/10"/><ZodiacGlyph id={sign.id} size={large?74:42} className="relative text-gold drop-shadow-[0_0_12px_#e9c78d30]"/><span className="absolute right-1 top-4 text-xs text-gold" aria-hidden="true">✦</span></div>
}
export function LoveVibe({sign,next}:{sign:Zodiac;next:()=>void}) {
  return <><ScreenHeading eyebrow="01 / YOUR LOVE VIBE" title="A little too accurate?" subtitle="A made-up vibe. A very real main-character moment."/>
    <article className="glass-card reveal relative px-6 py-8 text-center sm:px-9"><span aria-hidden="true" className="absolute left-5 top-5 text-gold/40">✦</span><p className="eyebrow mb-5">THE STARS PRESENT</p><SignMedallion sign={sign} large/><p className="tamil mt-5 text-xl text-gold" lang="ta">{sign.tamilName}</p><p className="mt-1 text-[10px] uppercase tracking-[.22em] text-muted">{sign.englishName}</p><h2 className="mx-auto mt-5 max-w-[285px] text-[27px] leading-tight font-medium tracking-tight">{sign.archetype}</h2><p lang="ta" className="tamil mt-5 text-[13px] text-muted">{sign.loveVibe}</p><div className="mt-7 space-y-4 border-t border-gold/10 pt-6">{Object.entries(sign.stats).map(([label,value],i)=><div key={label}><div className="mb-2 flex justify-between text-[11px]"><span className="capitalize text-muted">{label}</span><span className="text-ink">{value}<span className="text-muted/60"> / 100</span></span></div><div className="h-1.5 overflow-hidden rounded-full bg-white/6"><div className={`meter-fill h-full rounded-full ${i===0?'bg-rose':i===1?'bg-gold':'bg-violet'}`} style={{width:`${value}%`}}/></div></div>)}</div><p className="mt-5 text-[9px] leading-5 text-muted/75">Fictional game stats — not psychological measurements.</p></article>
    <button type="button" onClick={next} className="primary mt-7">Find My Cosmic Crush <ArrowRight size={17}/></button><p className="mt-4 text-center text-[10px] text-muted/70">Original characters. No real-life predictions.</p></>
}
export function MatchDeck({sign,index,change,next,share}:{sign:Zodiac;index:number;change:(index:number)=>void;next:()=>void;share:()=>void}) {
  const kind=deckKinds[index]??'cosmic'
  const pick=sign.picks[kind]
  const target=getZodiac(pick.id)!
  const startX=useRef<number|null>(null)
  const [drag,setDrag]=useState(0)
  const move=(direction:number)=>change(Math.max(0,Math.min(2,index+direction)))
  const finish=()=>{if(startX.current!==null&&Math.abs(drag)>48) move(drag<0?1:-1);startX.current=null;setDrag(0)}
  return <><ScreenHeading eyebrow="02 / YOUR COSMIC CIRCLE" title="Meet your kind of chemistry." subtitle="Three themed picks. Three very different storylines."/>
    <div className="mb-6 flex justify-center gap-2">{deckKinds.map((k,i)=><button key={k} type="button" aria-label={`Show ${deckLabels[k]}`} aria-current={i===index?'step':undefined} onClick={()=>change(i)} className={`flex min-h-11 items-center px-3 text-[10px] ${index===i?'text-gold':'text-muted/60'}`}><span className={`mr-2 h-1.5 w-1.5 rounded-full ${index===i?'bg-gold':'bg-muted/25'}`}/>{i===0?'Crush':i===1?'Green flag':'Plot twist'}</button>)}</div>
    <div className="deck-shell isolate mx-2 mb-10 touch-pan-y" tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Themed zodiac picks. Use left and right arrow keys." onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}} onPointerDown={e=>{if(e.pointerType==='mouse'&&e.button!==0)return;startX.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(startX.current!==null)setDrag(Math.max(-95,Math.min(95,e.clientX-startX.current)))}} onPointerUp={finish} onPointerCancel={()=>{startX.current=null;setDrag(0)}}>
      <article key={kind} className="glass-card reveal select-none px-6 py-8 text-center" style={drag?{transform:`translateX(${drag}px) rotate(${drag/16}deg)`,transition:'none'}:undefined} aria-live="polite"><p className={`eyebrow ${kind==='green'?'!text-[#A9D7BD]':kind==='twist'?'!text-rose':''}`}>{deckLabels[kind]}</p><div className="my-7"><SignMedallion sign={target} large/></div><h2 className="tamil text-[25px] font-medium text-gold" lang="ta">{target.tamilName}</h2><p className="mt-2 text-[10px] uppercase tracking-[.25em] text-muted">{target.englishName}</p><h3 className="mt-5 text-lg tracking-tight">{target.archetype}</h3><p lang="ta" className="tamil mx-auto mt-4 min-h-[78px] text-[13px] text-muted">{pick.copy}</p><div className="mt-6 flex items-center justify-center gap-2 border-t border-gold/10 pt-5 text-[9px] text-muted/70"><Sparkles size={12}/>An editorial pick, not a compatibility ranking</div></article>
    </div>
    <div className="mb-7 flex items-center justify-center gap-7"><button type="button" className="icon-button" aria-label="Previous match card" onClick={()=>move(-1)} disabled={index===0}><ChevronLeft size={19}/></button><p className="text-xs text-muted" aria-live="polite"><span className="text-gold">{index+1}</span> / 3</p><button type="button" className="icon-button" aria-label="Next match card" onClick={()=>move(1)} disabled={index===2}><ChevronRight size={19}/></button></div><button type="button" onClick={next} className="primary">Check My Crush <Heart size={17}/></button><button type="button" onClick={share} className="mx-auto mt-3 flex min-h-11 items-center gap-2 px-4 text-xs text-muted"><Share2 size={14}/>Share My Result</button>
  </>
}
export function PairReveal({a,b,animate,share,another,replay}:{a:Zodiac;b:Zodiac;animate:boolean;share:()=>void;another:()=>void;replay:()=>void}) {
  const [waiting,setWaiting]=useState(animate)
  const [shownScore,setShownScore]=useState(0)
  const result=pairResult(a.id,b.id)
  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if(!animate||reduced){setWaiting(false);setShownScore(result.score);return}
    setWaiting(true);setShownScore(0)
    let frame=0
    let started:number|undefined
    const tick=(time:number)=>{started??=time;const progress=Math.min(1,(time-started)/800);setShownScore(Math.round(result.score*progress));if(progress<1)frame=requestAnimationFrame(tick);else setWaiting(false)}
    frame=requestAnimationFrame(tick)
    return ()=>cancelAnimationFrame(frame)
  },[a.id,b.id,animate,result.score])
  return <><ScreenHeading eyebrow="03 / THE CHEMISTRY CHECK" title={waiting?'A little cosmic calculation…':'So… is it a vibe?'} subtitle={waiting?'Mixing stardust. Adding a little chaos.':'The universe has a playful plot for you two.'}/><article aria-busy={waiting} className="glass-card relative px-6 pb-8 pt-7 text-center">
    <div className={`relative mx-auto mb-5 flex min-h-[138px] max-w-[300px] items-center justify-between ${waiting?'pair-orbit':''}`}><div className="z-10 w-[100px] min-w-0"><SignMedallion sign={a}/><p lang="ta" className="tamil mt-3 text-[11px] text-gold">{a.tamilName}</p><p className="mt-1 text-[9px] text-muted">{a.englishName}</p></div><HeartConstellation className="heart-glow absolute left-[32%] top-4 w-[36%]"/><div className="z-10 w-[100px] min-w-0"><SignMedallion sign={b}/><p lang="ta" className="tamil mt-3 text-[11px] text-gold">{b.tamilName}</p><p className="mt-1 text-[9px] text-muted">{b.englishName}</p></div></div>
    <div aria-live="polite"><p className="text-[88px] leading-[1.2] font-medium tracking-[-.085em]" style={{color:result.accent}}>{waiting?shownScore:result.score}<span className="ml-1 text-4xl">%</span></p><p className="mx-auto mt-2 max-w-[265px] text-[10px] leading-5 text-muted">Fictional game score • Just for fun<br/>Not a real relationship or astrology assessment.</p><h2 className={`mt-6 text-[27px] font-medium tracking-tight ${waiting?'opacity-0':''}`}>{result.tier}</h2><p className={`mt-2 text-xs text-muted ${waiting?'opacity-0':''}`}>{result.caption}</p><p lang="ta" className={`tamil mt-6 border-t border-gold/10 pt-5 text-[13px] text-muted ${waiting?'opacity-0':''}`}>{result.punchline}</p></div>
  </article><button type="button" onClick={share} disabled={waiting} className="primary mt-7"><Share2 size={17}/>{waiting?'Revealing your match…':'Share Our Match'}</button><button type="button" onClick={another} className="secondary mt-3 w-full">Try Another Rasi <ArrowRight size={15}/></button><button type="button" onClick={replay} className="mx-auto mt-3 flex min-h-11 items-center gap-2 text-xs text-muted"><ArrowLeft size={13}/>Try Your Own · Start again</button></>
}
export function selectedPair(a:ZodiacId|'',b:ZodiacId|'') {return {a:getZodiac(a),b:getZodiac(b)}}

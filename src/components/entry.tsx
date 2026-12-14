import { ArrowRight, Heart, Layers3, Sparkles, Zap } from 'lucide-react'
import { CosmicOrbit } from './cosmic-art'

export function Entry({ start, resume, skip, still, creatorName }: { start: () => void; resume?: () => void; skip: () => void; still: boolean; creatorName?: string }) {
  return <div className="relative mx-auto w-full max-w-[720px] px-6 pb-10 text-center">
    <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/4 px-3.5 py-2 text-[10px] tracking-[.12em] text-gold sm:mt-8"><span className="h-1 w-1 rounded-full bg-gold" /> A LITTLE TAMIL. A LITTLE COSMIC. A LOT OF FUN.</div>
    <div className="relative mx-auto mt-0 max-w-[420px] sm:-mt-1"><CosmicOrbit /><button type="button" onClick={skip} className="absolute bottom-[-6px] left-1/2 min-h-11 -translate-x-1/2 whitespace-nowrap text-[10px] text-muted/75 hover:text-ink">{still ? 'Animation paused' : 'Skip animation'} <span aria-hidden="true">↗</span></button></div>
    <div className="relative -mt-0 sm:-mt-1">
      <h1 className="title-gradient text-[48px] leading-[1.4] font-semibold tracking-[-.055em] sm:text-[64px]"><span lang="ta" className="font-tamil tracking-[-.06em]">ராசி</span> Match<span className="ml-1 inline-block align-top pt-2 text-[23px] text-gold">✦</span></h1>
      <p className="mt-0 text-[15px] tracking-[.025em] text-muted sm:text-[18px]">Find your cosmic crush.</p>
      <p className="tamil mx-auto mt-5 max-w-[365px] text-[15px] text-ink/90" lang="ta">உங்க Crush உங்களுக்கு<br className="sm:hidden" /> செட் ஆவாங்களா?</p>
      <p className="mx-auto mt-2 max-w-[350px] text-xs leading-6 text-muted/75">Your sign. Your love vibe. A little unexpected chemistry.</p>
      {creatorName && <p className="mt-4 text-xs text-gold">A fun collab with {creatorName}</p>}
      <div className="mx-auto mt-6 max-w-[340px]">
        <button type="button" onClick={start} className="primary">Let's Find Out <Sparkles size={17} aria-label="✨" /><ArrowRight size={18} className="ml-3" /></button>
        {resume && <button type="button" onClick={resume} className="mt-3 min-h-11 text-xs text-gold underline decoration-gold/30 underline-offset-4">Continue your cosmic journey</button>}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10px] text-muted/80"><span className="flex items-center gap-1.5"><Zap size={11} /> 30-second cosmic break</span><span className="h-1 w-1 rounded-full bg-muted/40" /><span>No login. Just vibes.</span></div>
      </div>
    </div>
    <div className="mx-auto mt-10 grid max-w-[455px] grid-cols-3 border-y border-gold/10 py-5 sm:mt-11">
      {[{icon:Sparkles,title:'Pick your ராசி',sub:'12 signs. One you.'},{icon:Layers3,title:'Meet your vibe',sub:'A little main character.'},{icon:Heart,title:'Share the chemistry',sub:'Send it to your crush.'}].map(({icon:Icon,title,sub},i) => <div key={title} className={`min-w-0 px-1.5 ${i?'border-l border-gold/10':''}`}><Icon size={17} strokeWidth={1.3} className="mx-auto mb-2.5 text-gold/85" /><p className="text-[10px] font-medium text-ink sm:text-[11px]">{title}</p><p className="mt-1.5 text-[8px] text-muted/65 sm:text-[9px]">{sub}</p></div>)}
    </div>
    <p className="mx-auto mt-5 max-w-[370px] text-[10px] leading-[1.9] text-muted/60">Just for fun • 18+<br />Fictional vibes, not predictions. The stars don't decide your love story. You do.</p>
  </div>
}

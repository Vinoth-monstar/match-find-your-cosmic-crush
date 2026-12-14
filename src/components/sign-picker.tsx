import { useRef } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { zodiacs } from '@/data/zodiac'
import type { ZodiacId } from '@/data/zodiac'
import { ZodiacGlyph } from './cosmic-art'

export function SignPicker({ selected, onSelect, label = 'Choose your rasi' }: {selected: ZodiacId | ''; onSelect: (id: ZodiacId) => void; label?: string}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const pointerStart = useRef<{x:number;y:number} | null>(null)
  function move(delta: number, focus = false) {
    const next = (Math.max(0,zodiacs.findIndex(sign => sign.id === selected)) + delta + 12) % 12
    onSelect(zodiacs[next].id)
    if (focus) refs.current[next]?.focus({preventScroll:true})
  }
  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    const delta: Record<string,number> = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3}
    if (event.key in delta) {event.preventDefault(); move(delta[event.key],true)}
    if (event.key === 'Home' || event.key === 'End') {event.preventDefault(); const index = event.key === 'Home' ? 0 : 11; onSelect(zodiacs[index].id); refs.current[index]?.focus()}
  }
  function tilt(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--tilt-x',`${((event.clientX-rect.left)/rect.width-.5)*9}deg`)
    event.currentTarget.style.setProperty('--tilt-y',`${((event.clientY-rect.top)/rect.height-.5)*-9}deg`)
  }
  return <div>
    <div className="grid grid-cols-3 gap-2.5 sm:gap-3" role="group" aria-label={label} onKeyDown={keyboard} onTouchStart={event => {pointerStart.current={x:event.touches[0].clientX,y:event.touches[0].clientY}}} onTouchEnd={event => {if (!pointerStart.current) return; const dx=event.changedTouches[0].clientX-pointerStart.current.x; const dy=event.changedTouches[0].clientY-pointerStart.current.y; if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx<0?1:-1); pointerStart.current=null}}>
      {zodiacs.map((sign,index)=><button key={sign.id} ref={element => {refs.current[index]=element}} type="button" className="sign-card flex flex-col items-center" aria-pressed={selected===sign.id} onClick={()=>onSelect(sign.id)} onPointerMove={tilt} onPointerLeave={event=>{event.currentTarget.style.setProperty('--tilt-x','0deg');event.currentTarget.style.setProperty('--tilt-y','0deg')}}>
        {selected===sign.id&&<span className="absolute right-2 top-2 flex size-4 items-center justify-center rounded-full bg-gold text-midnight"><Check size={11}/></span>}
        <ZodiacGlyph id={sign.id} size={38} className={selected===sign.id?'text-gold':'text-[#c6a7e6]'}/>
        <span lang="ta" className="tamil mt-2 text-[12px] font-medium sm:text-[13px]">{sign.tamilName}</span>
        <span className="mt-0.5 text-[10px] text-muted">{sign.englishName}</span>
      </button>)}
    </div>
    <div className="mt-4 flex items-center justify-between gap-2"><button type="button" className="icon-button" aria-label="Previous zodiac sign" onClick={()=>move(-1,true)}><ChevronLeft size={17}/></button><p className="text-center text-[10px] text-muted">Tap a sign · swipe or use arrow keys</p><button type="button" className="icon-button" aria-label="Next zodiac sign" onClick={()=>move(1,true)}><ChevronRight size={17}/></button></div>
  </div>
}

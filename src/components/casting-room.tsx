import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, ChevronDown, SlidersHorizontal, UserRound } from 'lucide-react'
import { castPortrait, films, suggestedGender } from '@/data/cinema'
import type { Cast, Gender } from '@/data/cinema'

export function CastInputs({cast,update,next}:{cast:Cast;update:(patch:Partial<Cast>)=>void;next:()=>void}) {
  const film=films[cast.film]
  const [extras,setExtras]=useState(false)
  const partnerInput=useRef<HTMLInputElement>(null)
  const today=new Date()
  const maxDate=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-')
  function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault()
    for(const input of event.currentTarget.querySelectorAll<HTMLInputElement>('input[required]')) {
      if(!input.value.trim()){input.setCustomValidity('Enter a name or nickname.');input.reportValidity();return}
    }
    update({name:cast.name.trim(),partnerName:cast.partnerName.trim(),gender:cast.gender||'open',partnerGender:cast.partnerGender||'open'})
    next()
  }
  return <form className="cast-controls" onSubmit={submit}>
    <div className="studio-inputs">{(['name','partnerName'] as const).map((key,i)=>{
      const gender = i ? cast.partnerGender : cast.gender
      const portrait = castPortrait(cast.film, gender === 'open' || !gender ? (i ? 'man' : 'woman') : gender)
      return <div className="cast-lead" key={key}>
        <span className="cast-role"><span className="cast-avatar">{portrait ? <img src={portrait} alt=""/> : <UserRound size={18}/>}</span>
          <span>{film.roles[i ? 1 - cast.role : cast.role]}</span></span>
        <label>{i?'Co-star’s name':'Your name'}
          <input ref={i ? partnerInput : undefined} required autoComplete="off" autoCapitalize="words" autoCorrect="off" spellCheck={false}
            enterKeyHint={i ? 'done' : 'next'} maxLength={30} placeholder={i?'Their nickname':'Your nickname'} value={cast[key]}
            onKeyDown={i ? undefined : event => {
              if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
              event.preventDefault()
              partnerInput.current?.focus()
            }}
            onChange={e=>{e.currentTarget.setCustomValidity('');update({[key]:e.currentTarget.value})}}/>
        </label>
      </div>
    })}</div>
    <button className="cast-options" type="button" aria-expanded={extras} onClick={()=>setExtras(!extras)}><SlidersHorizontal size={15}/> Edit roles, genders & birthdays <ChevronDown size={14}/></button>
    {extras&&<div className="cast-extras">
      <label>Your role<select value={cast.role} onChange={e=>update({role:e.target.value==='1'?1:0})}>{film.roles.map((role,i)=><option key={role} value={i}>{role}</option>)}</select></label>
      <p className="studio-hint">Your co-star plays {film.roles[1-cast.role].toLowerCase()}.</p>
      <div className="studio-inputs">{(['gender','partnerGender'] as const).map((key,i)=><label key={key}>{i?'Co-star’s gender':'Your gender'}
        <select value={cast[key]||'open'} onChange={e=>{const value=e.target.value as Gender;update(i?{partnerGender:value}:{gender:value,partnerGender:suggestedGender(value)})}}>
          <option value="open">Open casting</option><option value="woman">Woman</option><option value="man">Man</option></select></label>)}</div>
      <div className="studio-inputs">{(['birthday','partnerBirthday'] as const).map((key,i)=><label key={key}>{i?'Co-star’s birthday':'Your birthday'} <small>Optional</small>
        <input type="date" value={cast[key]} min="1900-01-01" max={maxDate} onInput={e=>update({[key]:e.currentTarget.value})} onChange={e=>update({[key]:e.currentTarget.value})}/></label>)}</div>
      <p className="studio-hint">Only the day and month appear on your Story.</p>
    </div>}
    <button className="studio-primary" type="submit">Roll camera <ArrowRight size={17}/></button>
  </form>
}

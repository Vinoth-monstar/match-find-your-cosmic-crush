import { useEffect, useRef, useState } from 'react'
import type { ComponentProps, CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, Check, Clapperboard, Search, Shuffle } from 'lucide-react'
import { films, findFilms, movieArt, movieThumbnail } from '@/data/cinema'
import type { Cast, FilmId } from '@/data/cinema'
import type { Zodiac, ZodiacId } from '@/data/zodiac'
import type { CampaignConfig } from '@/data/campaigns'
import type { GameSearch, GameView } from '@/lib/game-state'
import { pairResult } from '@/lib/game-engine'
import { GuardianStage } from './guardian-stage'
import { SignPicker } from './sign-picker'
import { CastInputs } from './casting-room'
import { CinemaEnding } from './cinema-ending'
import { observatory } from '@/data/guardians'

type Props = {
  view:GameView; cast:Cast; a?:Zodiac; b?:Zodiac; search:GameSearch; campaign:CampaignConfig
  soundEnabled:boolean; still:boolean; hidden:boolean; ready:boolean; named:boolean
  update:(patch:Partial<Cast>)=>void; chooseFilm:(film:FilmId)=>void; next:()=>void; back:()=>void
  go:(view:GameView,patch?:Partial<GameSearch>)=>void; selectRasi:(id:ZodiacId,partner:boolean)=>void
  reveal:()=>void; recast:()=>void; help:()=>void; resume?:()=>void
}

export function MovieStudio(props:Props) {
  const {view,cast,a,b,search,campaign,soundEnabled,still,hidden,ready,named,update,chooseFilm,next,back,go,selectRasi,reveal,recast,help,resume}=props
  const film=films[cast.film]
  const pickingFilm=['intro','casting'].includes(view)
  const repicking=pickingFilm && Boolean(a&&b&&named)
  const selectingRasi=['pick','arrival','crush'].includes(view)
  const partnerPick=selectingRasi && view!=='pick' && Boolean(a)
  const ending=Boolean(a&&b&&['meeting','result','share'].includes(view))
  const sharing=ending && view==='share'
  const result=ending && a && b ? pairResult(a.id,b.id) : undefined
  const showStage=Boolean((partnerPick||ending)&&a)
  const [query,setQuery]=useState('')
  const panel=useRef<HTMLDivElement>(null)
  const movieIds=findFilms(query)
  const anonymousEnding=ending&&!named
  const title=ending&&!named?'Cosmic Crush':film.title
  const step=pickingFilm?0:view==='credits'?1:selectingRasi?2:3
  useEffect(()=>{
    if (panel.current) panel.current.scrollTop=0
    setQuery('')
  },[pickingFilm])
  useEffect(()=>{
    if (!pickingFilm && panel.current) panel.current.scrollTop=0
  },[view,pickingFilm])
  useEffect(()=>{
    const viewport=window.visualViewport
    if (!viewport) return
    const sync=()=>document.documentElement.style.setProperty('--studio-viewport',viewport.height+'px')
    sync();viewport.addEventListener('resize',sync)
    return ()=>{viewport.removeEventListener('resize',sync);document.documentElement.style.removeProperty('--studio-viewport')}
  },[])
  const heading=pickingFilm?(repicking?'Try another movie.':'Which film feels like you?'):view==='credits'?'Who’s starring?':
    selectingRasi?(partnerPick?(cast.partnerName||'Your co-star')+'’s rasi':(cast.name||'Your')+(cast.name?'’s rasi':' rasi')):
    sharing?'Share your Story.':view==='meeting'?'Here comes your co-star.':'Your chemistry is in.'
  return <section className="movie-studio" data-step={step} style={{'--cinema-color':film.color,'--cinema-light':film.light} as CSSProperties}>
    <div className={'studio-art'+(showStage?' has-guardians':'')}>
      <div className="studio-poster">
        <img key={cast.film} className="studio-key-art" src={anonymousEnding?observatory:movieArt(cast.film)} alt={anonymousEnding?'Zodiac observatory':film.title+' original illustrated movie poster'}/>
        <div className="studio-billing">
          <span className="film-meta"><i/>{anonymousEnding?'Rasi Match cinema':film.year+' / '+film.genre}</span>
          <strong data-long={title.length>23}>{title}</strong>
          {cast.name||cast.partnerName?<p>{cast.name||'You'} <span>×</span> {cast.partnerName||'Your co-star'}</p>:
            anonymousEnding?<p>{a?.englishName} × {b?.englishName}</p>:film.line&&<p>{film.line}</p>}
        </div>
      </div>
      {showStage&&a&&<div className="studio-encounter">
        <StudioGuardians key={a.id+'-'+(ending?b?.id:'')} first={a} partner={ending?b:undefined} arrival={view==='arrival'||view==='meeting'}
          still={still} hidden={hidden} soundEnabled={soundEnabled} onSettled={view==='meeting'&&ready?reveal:undefined}
          overlay={result&&view!=='meeting'&&<div className="studio-score" aria-live="polite"><strong>{result.score}<small>%</small></strong><span>Game chemistry</span></div>}/>
      </div>}
    </div>
    <div className={pickingFilm?'studio-desk movie-catalogue':'studio-desk'}>
      <div className="studio-topline"><span><Clapperboard size={14}/> {['Film selection','Cast credits','Guardian casting','Story premiere'][step]}</span>
        <div className="studio-progress" aria-label={'Step '+(step+1)+' of 4'}>{[0,1,2,3].map(i=><i key={i} data-filled={i<=step}/>)}</div></div>
      <div className="studio-scroll" ref={panel}>
        <header className="studio-heading"><h1>{heading}</h1>
          {pickingFilm&&<p>{repicking?'Same leads. Same rasis. Tap a film for a new cut.':'Namma love story endha padam?'}</p>}
          {view==='credits'&&<p>Your names go straight onto the poster.</p>}
          {selectingRasi&&<p>{partnerPick?'Pick a sign to bring your co-star into the scene.':'Tap a sign to summon your guardian.'}</p>}
        </header>
        {pickingFilm&&<div className="catalogue-body">
          <div className="catalogue-search">
            <label className="movie-search"><Search size={16}/><input type="search" aria-label="Search movies" placeholder="Tamil, English or year" value={query} onChange={e=>{
              setQuery(e.target.value)
              if (panel.current) panel.current.scrollTop=0
            }}/></label>
            <p role="status">{movieIds.length} {movieIds.length===1?'film':'films'}</p>
          </div>
          {movieIds.length>0?<div className="movie-choices" role="group" aria-label="Choose a love movie">{movieIds.map(id=>{
            const {title,year,song}=films[id]
            return <button type="button" key={id} aria-label={`${title} (${year})`} aria-pressed={id===cast.film} onClick={()=>chooseFilm(id)}>
              <span className="mini-poster"><img src={movieThumbnail(id)} alt="" loading="lazy" decoding="async"/>{id===cast.film&&<i><Check size={13}/></i>}</span>
              <strong>{title}</strong><small>{year}{song&&` · ${song}`}</small>
            </button>
          })}</div>:<p className="studio-hint">No matching films. <button type="button" onClick={()=>setQuery('')}>Show all movies</button></p>}
        </div>}
        {view==='credits'&&<CastInputs cast={cast} update={update} next={next}/>}
        {selectingRasi&&<><SignPicker selected={partnerPick?search.b:search.a} label={partnerPick?'Choose partner’s rasi':'Choose your rasi'} onSelect={id=>selectRasi(id,partnerPick)}/>
          <button type="button" className="studio-text" onClick={help}>என் ராசி தெரியல</button></>}
        {ending&&a&&b&&result&&<CinemaEnding view={view} a={a} b={b} cast={named?cast:undefined} result={result}
          search={search} campaign={campaign} reveal={reveal} share={()=>go('share')} recast={recast}/>}
      </div>
      {pickingFilm&&<div className="catalogue-actions">
        {repicking?<button className="studio-text" type="button" onClick={()=>go('result')}><ArrowLeft size={14}/> Return to premiere</button>:
          <button type="button" className="studio-primary" onClick={next} disabled={!movieIds.includes(cast.film)}>
            {movieIds.includes(cast.film)?'Cast us in '+film.title:'Choose a movie'} <ArrowRight size={17}/>
          </button>}
        {view==='intro'&&resume&&<button type="button" className="studio-text" onClick={resume}>Resume my last movie <ArrowRight size={14}/></button>}
      </div>}
      {ending&&view!=='meeting'&&named&&<button className="studio-secondary studio-recast" type="button" onClick={recast}><Shuffle size={16}/> Try another movie</button>}
      {!pickingFilm&&<div className="studio-foot"><button type="button" onClick={back}><ArrowLeft size={14}/> Back</button>
        {ending&&named&&<button type="button" onClick={()=>go('credits')}>Edit cast</button>}
        {ending&&<button type="button" onClick={()=>go('crush',{b:''})}>Change rasi</button>}
        {selectingRasi&&a&&<button type="button" onClick={()=>go('vibe')}>My love vibe</button>}
      </div>}
    </div>
  </section>

}

function StudioGuardians(props:ComponentProps<typeof GuardianStage>) {
  // Keep the entrance available for replay when a meeting settles into its result.
  const [arrival]=useState(props.arrival)
  return <GuardianStage {...props} arrival={arrival}/>
}

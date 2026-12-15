import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Camera, Heart, LockKeyhole, Pause, Play, RotateCcw, X } from 'lucide-react'
import { getZodiac } from '@/data/zodiac'
import { approvedHttpsUrl, instagramUrl, mainCampaign } from '@/data/campaigns'
import type { CampaignConfig } from '@/data/campaigns'
import { currentView, searchDefaults, validateGameSearch } from '@/lib/game-state'
import type { GameSearch, GameView } from '@/lib/game-state'
import { trackEvent } from '@/lib/analytics'
import type { CampaignEvent } from '@/lib/analytics'
import { RooftopScene, type Camera as CameraShot } from './rooftop-scene'
import { Soundtrack } from './soundtrack'
import { MovieStudio } from './movie-studio'
import type { StudioChapter } from './movie-studio'
import { castReady, emptyCast, readCast } from '@/data/cinema'
import type { Cast, FilmId } from '@/data/cinema'
import { useTapSounds } from '@/lib/tap-sounds'
import { ForegroundAudio } from '@/lib/foreground-audio'
import type { PlaybackKind } from '@/lib/foreground-audio'
import { LoveVibe, MatchDeck } from './game-cards'
import { SharePanel } from './share-panel'

export function Game({search,onChange,campaign=mainCampaign}:{search:GameSearch;onChange:(next:GameSearch,replace?:boolean)=>void;campaign?:CampaignConfig}) {
  const requestedView=currentView(search)
  const a=getZodiac(search.a)
  const b=getZodiac(search.b)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [playingMedia, setPlayingMedia] = useState(() => new Map<HTMLMediaElement, PlaybackKind>())
  const reportPlayback = useCallback((element: HTMLMediaElement, kind: PlaybackKind, audible: boolean) => {
    setPlayingMedia(current => {
      if (audible ? current.get(element) === kind : !current.has(element)) return current
      const next = new Map(current)
      if (audible) next.set(element, kind)
      else next.delete(element)
      return next
    })
  }, [])
  const previewPlaying = [...playingMedia.values()].includes('preview')
  const [camera, setCamera] = useState<CameraShot>('duo')
  const [ready,setReady]=useState(false)
  const [paused,setPaused]=useState(false)
  const [prefersStill, setPrefersStill] = useState(true)
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null)
  const still = motionOverride ?? prefersStill
  const toggleMotion = () => setMotionOverride(!still)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPrefersStill(preference.matches)
    sync()
    preference.addEventListener('change', sync)
    return () => preference.removeEventListener('change', sync)
  }, [])
  const [modal,setModal]=useState<'rasi'|'privacy'|null>(null)
  const [saved,setSaved]=useState<GameSearch|null>(null)
  const [consent,setConsent]=useState('')
  const [consentError,setConsentError]=useState('')
  const playTap = useTapSounds()
  const castKey = search.take ? `rasi:cast:${campaign.id}:${search.take}` : ''
  const [draft, setDraft] = useState({key:'', value:{...emptyCast}})
  const cast = castKey && draft.key === castKey ? draft.value : emptyCast
  const hasCast = Boolean(castKey && castReady(cast))
  const needsCasting = requestedView === 'pick' && !search.take && !a
  const incompleteStory = requestedView === 'share' && Boolean(b && castKey) && !hasCast
  const view:GameView = needsCasting ? 'casting' : incompleteStory ? 'premiere' : requestedView

  useEffect(() => {
    if (castKey) setDraft(previous => previous.key === castKey ? previous : {key:castKey, value:readCast(castKey)})
  }, [castKey])

  function saveCast(key: string, value: Cast) {
    setDraft({key,value})
    try {sessionStorage.setItem(key,JSON.stringify(value))} catch { /* In-memory casting still works. */ }
  }
  function newTake() {
    return globalThis.crypto?.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2,'0')).join('')
  }
  function startCasting(keepSigns=false) {
    const take = keepSigns && search.take ? search.take : newTake()
    const key = `rasi:cast:${campaign.id}:${take}`
    saveCast(key,keepSigns && search.take ? {...cast} : {...emptyCast})
    onChange({...search,view:'casting',take,a:keepSigns?search.a:'',b:keepSigns?search.b:'',deck:0})
  }
  function updateCast(patch:Partial<Cast>) {
    const take = search.take || newTake()
    saveCast(`rasi:cast:${campaign.id}:${take}`, {...cast,...patch})
    if (!search.take) onChange({...search,take,view:view==='intro'?'casting':view},true)
  }
  function castingNext(film?: FilmId) {
    const take = search.take || newTake()
    if (!search.take || film) saveCast(`rasi:cast:${campaign.id}:${take}`, {...cast, film: film ?? cast.film})
    const pickingFilm = view === 'intro' || view === 'casting'
    if (pickingFilm && !hasCast) track('game_start')
    const next = pickingFilm && !(hasCast && a && b) ? 'credits' : a ? (b ? 'result' : 'crush') : 'pick'
    onChange({...search, take, view: next})
  }
  function jumpToChapter(chapter: StudioChapter, film?: FilmId) {
    const targets: Record<StudioChapter, GameView> = {
      film: 'casting',
      cast: 'credits',
      rasis: a && !b ? 'crush' : 'pick',
      story: a && b && hasCast ? 'share' : 'premiere',
    }
    const take = search.take || newTake()
    if (!search.take || (film && film !== cast.film)) {
      saveCast(`rasi:cast:${campaign.id}:${take}`, {...cast, film: film ?? cast.film})
    }
    onChange({...search, take, view: targets[chapter]})
  }
  const mainRef=useRef<HTMLElement>(null)
  const previousView=useRef(view)
  const storageKey=`rasi:progress:${campaign.id}`
  const track=(name:CampaignEvent,key?:string)=>trackEvent(campaign,name,search.utm_source,key)
  function go(next:GameView,patch:Partial<GameSearch>={},replace=false) {
    onChange({...search,view:next,...patch},replace)
  }
  function replay(start=true) {
    track('replay')
    try {sessionStorage.removeItem(storageKey)} catch { /* Optional progress only. */ }
    setSaved(null)
    if(start){startCasting();return}
    onChange({...searchDefaults,view:'',utm_source:search.utm_source,utm_medium:search.utm_medium,utm_campaign:search.utm_campaign})
  }
  useEffect(()=>{
    setReady(true)
    const visibility=()=>setPaused(document.hidden)
    visibility();document.addEventListener('visibilitychange',visibility)
    try {
      const raw=sessionStorage.getItem(storageKey)
      if(raw){const parsed:unknown=JSON.parse(raw);if(parsed&&typeof parsed==='object'){const valid=validateGameSearch(parsed as Record<string,unknown>);if(currentView(valid)!=='intro')setSaved(valid)}}
      setConsent(sessionStorage.getItem(`rasi:consent:${campaign.id}`)??'')
    } catch { /* The game works with browser storage disabled. */ }
    return ()=>document.removeEventListener('visibilitychange',visibility)
  },[storageKey,campaign.id])
  useEffect(()=>{
    if(!ready)return
    if(view!=='intro')try{sessionStorage.setItem(storageKey,JSON.stringify(search));setSaved(search)}catch{ /* URL still preserves progress. */ }
  },[ready,view,search,storageKey])
  useEffect(()=>{
    if(!ready)return
    if(previousView.current==='meeting' && view==='result')previousView.current=view
    if(previousView.current!==view){window.scrollTo({top:0,behavior:'auto'});const heading=mainRef.current?.querySelector('h1');heading?.setAttribute('tabindex','-1');heading?.focus({preventScroll:true});previousView.current=view}
    if(!('IntersectionObserver' in window))return
    const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{(entry.target as HTMLElement).dataset.offscreen=entry.isIntersecting?'false':'true'})})
    mainRef.current?.querySelectorAll('.orbit-art').forEach(element=>observer.observe(element))
    return ()=>observer.disconnect()
  },[view,ready])
  useEffect(()=>{
    if(!ready)return
    trackEvent(campaign,'campaign_view',search.utm_source,'campaign-view')
    if(search.utm_source==='shared'||(!search.view&&search.a))trackEvent(campaign,'referral_view',search.utm_source||'shared','referral-view')
    const event=view==='vibe'?'love_vibe_view':view==='deck'?'cosmic_match_view':view==='result'?'compatibility_view':undefined
    if(event)trackEvent(campaign,event,search.utm_source,`${event}:${search.a}:${search.b}`)
  },[ready,campaign,consent,view,search.a,search.b,search.utm_source])
  function chooseConsent(value:'yes'|'no') {
    try{sessionStorage.setItem(`rasi:consent:${campaign.id}`,value);setConsent(value);setConsentError('')}catch{setConsentError('Your browser could not save this preference. Analytics stays off.')}
  }
  const back=()=>{
    if(view==='casting')go(a&&b?'result':'intro',a&&b?{}:{a:'',b:'',take:''})
    if(view==='credits')go('casting')
    if(view==='pick')go('credits')
    if(view==='arrival')go('pick')
    if(view==='meeting')go('crush')
    if(view==='vibe')go('pick',{b:''})
    if(view==='deck')go('vibe',{b:''})
    if(view==='crush')go('pick')
    if(view==='result')go('crush')
    if(view==='premiere')go(b?'result':a?'crush':'pick')
    if(view==='share')go(b?'result':'deck')
  }
  const studio = !['vibe','deck'].includes(view) && !(view==='share' && !b)
  const creatorProfile=instagramUrl(campaign.creatorInstagramUrl)
  const monstarxProfile=instagramUrl(campaign.monstarxInstagramUrl)
  const creatorLogo=campaign.creatorName?approvedHttpsUrl(campaign.creatorLogoUrl):undefined
  return <ForegroundAudio.Provider value={reportPlayback}><div className="cosmos flex flex-col" onClickCapture={event=>{
    if (!(event.target instanceof Element)) return
    const target=event.target.closest<HTMLElement>('button,a,summary')
    if(!target || target.matches(':disabled') || target.dataset.sound === 'off') return
    if(soundEnabled || target.dataset.sound === 'on') playTap(target.matches('.primary,.studio-primary,.cover-cta,[type="submit"]')?'confirm':'tap')
  }} onChangeCapture={event=>{if(soundEnabled && (event.target instanceof HTMLSelectElement || (event.target instanceof HTMLInputElement && event.target.type==='date'))) playTap('tap')}}
    onFocusCapture={event=>{if(soundEnabled && event.target instanceof HTMLInputElement && event.target.type==='text' && !event.target.readOnly)playTap('tap')}}
    data-paused={paused} data-still={still} data-studio={studio}>
    <a href="#game-content" className="sr-only fixed left-4 top-4 z-50 rounded-xl bg-gold p-3 text-midnight focus:not-sr-only">Skip to game</a>
    <fieldset disabled={!ready} className="contents">
      <header className="masthead">
        <div className="mast-inner">
          <button type="button" className="wordmark" onClick={()=>replay(false)} aria-label="ராசி Match home">
            <span className="brand-symbol" aria-hidden="true"><Heart fill="currentColor" size={24}/><i>✦</i></span>
            Rasi <em>Match</em>
          </button>
          <div className="mast-controls">
            <Soundtrack paused={paused || playingMedia.size > 0} enabled={soundEnabled} onEnabledChange={setSoundEnabled}/>
            <button type="button" className="motion-control" onClick={toggleMotion}
              aria-label={still?'Resume animations':'Pause animations'} aria-pressed={still}
              title={still?'Resume animations':'Pause animations'}>
              {still?<Play size={15}/>:<Pause size={15}/>}
            </button>
          </div>
        </div>
      </header>
      <main ref={mainRef} id="game-content" className="relative flex-1">
        {studio?<MovieStudio view={view} cast={cast} a={a} b={b} named={hasCast} search={search} campaign={campaign}
          ready={ready} hidden={paused || previewPlaying} still={still} soundEnabled={soundEnabled} update={updateCast} next={castingNext} back={back} go={go} jump={jumpToChapter}
          selectRasi={(id,partner)=>{if(partner)go('meeting',{b:id});else{track('rasi_selected');go('arrival',{a:id,deck:0})}}}
          reveal={()=>{if(soundEnabled)playTap('reveal');onChange({...search,view:'result'},true)}}
          recast={()=>startCasting(true)} help={()=>setModal('rasi')} resume={saved?()=>onChange({...saved,utm_source:search.utm_source||saved.utm_source}):undefined}/>:
        <div className="play-spread">
          <aside className="play-art" aria-label="Opening scene"><RooftopScene camera={camera} onCamera={setCamera} compact still={still} hidden={paused} onToggle={toggleMotion}/></aside>
          <div className="play-leaf" key={view}>
            <div className="mb-6 flex justify-between"><button type="button" onClick={back} className="studio-text"><ArrowLeft size={15}/> Back</button>
              <button type="button" onClick={()=>replay()} className="studio-text"><RotateCcw size={13}/> Restart</button></div>
          {view==='vibe'&&a&&<LoveVibe sign={a} next={()=>go('deck',{b:'',deck:0})}/>}
          {view==='deck'&&a&&<MatchDeck sign={a} index={search.deck} change={index=>onChange({...search,deck:index},true)} next={()=>go('crush',{b:''})} share={()=>go('share',{b:''})}/>}
          {view==='share'&&a&&<SharePanel a={a} b={b} campaign={campaign} search={search} replay={()=>replay()}/>}
        </div></div>}
        {view!=='intro' && <>
          {campaign.creatorName&&<div className="mt-7 flex items-center justify-center gap-2.5 border-t border-gold/10 pt-5">{creatorLogo&&<img src={creatorLogo} alt={`${campaign.creatorName} approved creator logo`} className="size-8 rounded-full object-cover"/>}<p className="text-[10px] text-muted">A fun collab with <span className="text-gold">{campaign.creatorName}</span></p></div>}
          {(creatorProfile||monstarxProfile)&&<div className="mt-4 flex flex-wrap justify-center gap-3">{creatorProfile&&<a href={creatorProfile} target="_blank" rel="noopener noreferrer" className="secondary text-[11px]" onClick={()=>track('creator_profile_click')}><Camera size={14}/>{campaign.creatorName||'Creator profile'}</a>}{monstarxProfile&&<a href={monstarxProfile} target="_blank" rel="noopener noreferrer" className="secondary text-[11px]" onClick={()=>track('monstarx_profile_click')}><Camera size={14}/>MonstarX India</a>}</div>}
        </>}
      </main>
      <footer className="issue-footer">
        <span>RASI MATCH <b>/</b> A MONSTARX GAME</span>
        <button type="button" onClick={()=>setModal('privacy')}><LockKeyhole size={12}/> Privacy &amp; game info</button>
      </footer>
    </fieldset>
    {modal&&<Modal close={()=>setModal(null)} title={modal==='rasi'?'என் ராசி தெரியல?':'Your vibe. Your privacy.'}>{modal==='rasi'?<><p lang="ta" className="tamil text-[13px] text-muted">தமிழ் ஜென்ம ராசி என்பது பிறந்த நேரத்தில் சந்திரன் இருந்த ராசியை அடிப்படையாகக் கொண்டது.</p><p className="mt-4 text-sm leading-7 text-muted">Tamil ஜென்ம ராசி traditionally follows the Moon’s position at birth — it is not simply your Western sun sign or a date range.</p><p className="mt-4 text-sm leading-7 text-muted">Choose the rasi you know, or pick one for fun. The optional birthday is for your movie poster.</p><button type="button" className="primary mt-7" onClick={()=>setModal(null)}>I’ll pick one for fun <ArrowRight size={16}/></button></>:<><div className="space-y-4 text-[12px] leading-6 text-muted"><p>This is an entertainment game for adults (18+), not astrology, psychological advice or a real relationship assessment. All archetypes, stats, matches and scores are invented.</p><p>Your cast names, genders and optional birthdays stay in this tab’s session storage. The poster includes names, roles and any birthday day and month you entered. A shared rasi link includes only the signs and campaign attribution. A browser may restore its tab session after closing.</p><p>Story posters and videos are made on your device. Use the available soundtrack or add your own audio. You can also save a silent version and choose the suggested film song in Instagram. Downloading or sharing is always your choice. Social-profile visits are optional; we never verify follows or post to Instagram for you.</p><p>{campaign.analyticsEnabled?'Optional first-party analytics is available, but stays off until you agree below. It counts actions by day, campaign and broad referral source. It does not send your signs, full URL, name, IP address, fingerprints or a visitor identifier in event payloads. Counts are actions, not unique people or actual social posts/follows.':'Campaign analytics is off. No campaign events are sent. If analytics is enabled for a future campaign, you will be asked before optional tracking begins.'}</p><p>Our hosting and font providers may process ordinary connection information to deliver this page. This app does not copy IP addresses into its custom analytics. Closing the browser tab ends its stored session in most browsers.</p></div>{campaign.analyticsEnabled&&<div className="mt-5 rounded-2xl border border-gold/15 p-4"><p className="text-xs text-gold">Anonymous campaign counts: {consent==='yes'?'allowed':consent==='no'?'declined':'not chosen (off)'}</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" className="secondary" onClick={()=>chooseConsent('no')}>No thanks / Withdraw</button><button type="button" className="secondary !border-gold/40 !text-gold" onClick={()=>chooseConsent('yes')}>Allow counts</button></div>{consentError&&<p role="alert" className="mt-3 text-xs text-rose">{consentError}</p>}</div>}<button type="button" className="primary mt-6" onClick={()=>setModal(null)}>Back to the vibes</button></>}</Modal>}
    {campaign.analyticsEnabled&&!consent&&ready&&<aside aria-label="Optional analytics choice" className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-[470px] rounded-2xl border border-gold/25 bg-surface p-5 shadow-2xl"><p className="text-sm text-ink">Help us make the game more fun?</p><p className="mt-2 text-[11px] leading-5 text-muted">Optional anonymous action counts. No signs, names or visitor IDs. Play either way.</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" className="secondary" onClick={()=>chooseConsent('no')}>No thanks</button><button type="button" className="secondary !text-gold" onClick={()=>chooseConsent('yes')}>Allow counts</button><button type="button" className="min-h-11 px-2 text-[11px] text-muted" onClick={()=>setModal('privacy')}>Read privacy</button></div>{consentError&&<p role="alert" className="mt-2 text-xs text-rose">{consentError}</p>}</aside>}
  </div></ForegroundAudio.Provider>
}

function Modal({close,title,children}:{close:()=>void;title:string;children:ReactNode}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const element=ref.current;const before=document.activeElement; element?.showModal();return()=>{element?.close();if(before instanceof HTMLElement)before.focus()}},[])
  return <dialog ref={ref} onCancel={close} aria-labelledby="modal-title" className="modal-backdrop fixed inset-0 m-auto max-h-[88svh] w-[calc(100%-32px)] max-w-[460px] overflow-y-auto rounded-3xl border border-gold/25 bg-surface p-6 text-ink shadow-2xl backdrop:bg-midnight/80" onClick={event=>{if(event.target===event.currentTarget){const rect=event.currentTarget.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)close()}}}><div className="mb-5 flex items-center justify-between gap-3"><h2 id="modal-title" className="text-lg font-medium">{title}</h2><button type="button" aria-label="Close dialog" className="icon-button" onClick={close}><X size={17}/></button></div>{children}</dialog>
}

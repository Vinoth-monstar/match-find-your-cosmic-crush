import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Camera, Heart, HelpCircle, LockKeyhole, Pause, Play, RotateCcw, Sparkles, X } from 'lucide-react'
import { getZodiac } from '@/data/zodiac'
import { approvedHttpsUrl, instagramUrl, mainCampaign } from '@/data/campaigns'
import type { CampaignConfig } from '@/data/campaigns'
import { currentView, searchDefaults, validateGameSearch } from '@/lib/game-state'
import type { GameSearch, GameView } from '@/lib/game-state'
import { trackEvent } from '@/lib/analytics'
import type { CampaignEvent } from '@/lib/analytics'
import { Entry } from './entry'
import { SignPicker } from './sign-picker'
import { LoveVibe, MatchDeck, PairReveal, ScreenHeading } from './game-cards'
import { SharePanel } from './share-panel'

export function Game({search,onChange,campaign=mainCampaign}:{search:GameSearch;onChange:(next:GameSearch,replace?:boolean)=>void;campaign?:CampaignConfig}) {
  const view=currentView(search)
  const a=getZodiac(search.a)
  const b=getZodiac(search.b)
  const [ready,setReady]=useState(false)
  const [paused,setPaused]=useState(false)
  const [still,setStill]=useState(false)
  const [modal,setModal]=useState<'rasi'|'privacy'|null>(null)
  const [saved,setSaved]=useState<GameSearch|null>(null)
  const [consent,setConsent]=useState('')
  const [consentError,setConsentError]=useState('')
  const [animatePair,setAnimatePair]=useState(false)
  const mainRef=useRef<HTMLElement>(null)
  const previousView=useRef(view)
  const storageKey=`rasi:progress:${campaign.id}`
  const track=(name:CampaignEvent,key?:string)=>trackEvent(campaign,name,search.utm_source,key)
  function go(next:GameView,patch:Partial<GameSearch>={},animate=false) {
    setAnimatePair(animate)
    onChange({...search,view:next,...patch})
  }
  function replay(start=true) {
    track('replay')
    try {sessionStorage.removeItem(storageKey)} catch { /* Optional progress only. */ }
    setSaved(null)
    setAnimatePair(false)
    onChange({...searchDefaults,view:start?'pick':'',utm_source:search.utm_source,utm_medium:search.utm_medium,utm_campaign:search.utm_campaign})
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
    if(view==='pick')go('intro',{a:'',b:''})
    if(view==='vibe')go('pick',{b:''})
    if(view==='deck')go('vibe',{b:''})
    if(view==='crush')go('deck',{b:''})
    if(view==='result')go('crush')
    if(view==='share')go(b?'result':'deck')
  }
  const step=view==='pick'||view==='vibe'?0:view==='deck'?1:2
  const creatorProfile=instagramUrl(campaign.creatorInstagramUrl)
  const monstarxProfile=instagramUrl(campaign.monstarxInstagramUrl)
  const creatorLogo=campaign.creatorName?approvedHttpsUrl(campaign.creatorLogoUrl):undefined
  return <div className="cosmos flex flex-col" data-paused={paused} data-still={still}>
    <a href="#game-content" className="sr-only fixed left-4 top-4 z-50 rounded-xl bg-gold p-3 text-midnight focus:not-sr-only">Skip to game</a>
    <fieldset disabled={!ready} className="contents">
      <header className="relative z-10 mx-auto flex w-full max-w-[1320px] items-center justify-between gap-3 px-5 py-5 sm:px-10 sm:py-7">
        <button type="button" className="flex min-h-11 items-center gap-2.5 text-ink" onClick={()=>replay(false)} aria-label="ராசி Match home"><span className="flex size-8 items-center justify-center rounded-full border border-gold/30 bg-gold/4 text-gold"><Sparkles size={16} strokeWidth={1.3}/></span><span className="text-[16px] font-medium tracking-[-.04em]"><span lang="ta" className="font-tamil text-[15px]">ராசி</span> Match<span className="ml-0.5 text-gold">.</span></span></button>
        <div className="flex items-center gap-4"><span className="hidden text-[9px] tracking-[.22em] text-muted/65 sm:block">A COSMIC LITTLE EXPERIMENT</span><button type="button" onClick={()=>setStill(value=>!value)} className="flex min-h-11 min-w-11 items-center justify-center text-muted/80" aria-label={still?'Resume animations':'Pause animations'} aria-pressed={still}>{still?<Play size={14}/>:<Pause size={14}/>}</button><span className="rounded-full border border-gold/15 bg-gold/3 px-3 py-1.5 text-[9px] tracking-[.08em] text-gold">JUST FOR FUN <span className="mx-1 text-gold/40">·</span> 18+</span></div>
      </header>
      <main ref={mainRef} id="game-content" className="relative flex-1">
        {view==='intro'?<Entry start={()=>{track('game_start');go('pick',{a:'',b:'',deck:0})}} resume={saved?()=>onChange({...saved,utm_source:search.utm_source||saved.utm_source,utm_medium:search.utm_medium||saved.utm_medium,utm_campaign:search.utm_campaign||saved.utm_campaign}):undefined} still={still} skip={()=>setStill(true)} creatorName={campaign.creatorName||undefined}/>:<div className="mx-auto w-full max-w-[480px] px-5 pb-10 sm:px-6">
          <div className="mb-6 mt-2 flex items-center justify-between gap-3"><button type="button" onClick={back} className="flex min-h-11 items-center gap-2 text-[11px] text-muted"><ArrowLeft size={15}/>Back</button><div className="flex gap-1.5" aria-label={`Game chapter ${step+1} of 3`}>{[0,1,2].map(i=><span key={i} className={`h-[3px] w-6 rounded-full ${i<=step?'bg-gold/80':'bg-muted/15'}`}/>)}</div><button type="button" onClick={()=>replay()} className="flex min-h-11 items-center gap-1.5 text-[10px] text-muted"><RotateCcw size={12}/>Restart</button></div>
          {view==='pick'&&<><ScreenHeading eyebrow="LET'S START WITH YOU" title="Pick your ராசி." subtitle="Twelve signs. Twelve love languages. Which one's yours?"/><SignPicker selected={search.a} onSelect={id=>onChange({...search,a:id,b:''},true)}/><button type="button" onClick={()=>setModal('rasi')} className="tamil mx-auto mb-4 mt-1 flex min-h-11 items-center gap-2 text-[11px] text-muted"><HelpCircle size={14}/>என் ராசி தெரியல</button><button type="button" className="primary" disabled={!a} aria-describedby={!a?'selection-hint':undefined} onClick={()=>{track('rasi_selected');go('vibe')}}>Reveal My Love Vibe <Sparkles size={17}/></button><p id="selection-hint" className="mt-4 text-center text-[10px] text-muted/75">{a?`${a.englishName} selected. Ready for your main-character moment?`:'Pick one sign to reveal your fictional love vibe.'}</p></>}
          {view==='vibe'&&a&&<LoveVibe sign={a} next={()=>go('deck',{b:'',deck:0})}/>}
          {view==='deck'&&a&&<MatchDeck sign={a} index={search.deck} change={index=>onChange({...search,deck:index},true)} next={()=>go('crush',{b:''})} share={()=>go('share',{b:''})}/>}
          {view==='crush'&&a&&<><ScreenHeading eyebrow="03 / THE CHEMISTRY CHECK" title="Okay… who’s the crush?" subtitle="Just their rasi. No names, birthdays or awkward questions."/><div className="mb-6 flex items-center justify-center gap-3 rounded-2xl border border-gold/15 bg-gold/3 px-4 py-3"><Heart size={15} className="text-rose"/><p className="text-xs text-muted">Your sign <span className="ml-2 text-gold" lang="ta">{a.tamilName}</span><span className="ml-2 text-[10px]">{a.englishName}</span></p></div><SignPicker selected={search.b} onSelect={id=>onChange({...search,b:id},true)} label="Choose your crush's rasi"/><button type="button" className="primary mt-5" disabled={!b} aria-describedby={!b?'crush-hint':undefined} onClick={()=>go('result',{},true)}>Reveal Our Match <Heart size={17}/></button><p id="crush-hint" className="mt-4 text-center text-[10px] leading-5 text-muted/75">{b?'Same-sign or different-sign: every pair has a playful story.':'Pick a second sign to reveal your fictional score.'}<br/>No real-life compatibility is being measured.</p></>}
          {view==='result'&&a&&b&&<PairReveal key={`${a.id}:${b.id}`} a={a} b={b} animate={animatePair} share={()=>go('share')} another={()=>go('crush',{b:''})} replay={()=>replay()}/>}
          {view==='share'&&a&&<SharePanel a={a} b={b} campaign={campaign} search={search} replay={()=>replay()}/>}
          {campaign.creatorName&&<div className="mt-7 flex items-center justify-center gap-2.5 border-t border-gold/10 pt-5">{creatorLogo&&<img src={creatorLogo} alt={`${campaign.creatorName} approved creator logo`} className="size-8 rounded-full object-cover"/>}<p className="text-[10px] text-muted">A fun collab with <span className="text-gold">{campaign.creatorName}</span></p></div>}
          {(creatorProfile||monstarxProfile)&&<div className="mt-4 flex flex-wrap justify-center gap-3">{creatorProfile&&<a href={creatorProfile} target="_blank" rel="noopener noreferrer" className="secondary text-[11px]" onClick={()=>track('creator_profile_click')}><Camera size={14}/>{campaign.creatorName||'Creator profile'}</a>}{monstarxProfile&&<a href={monstarxProfile} target="_blank" rel="noopener noreferrer" className="secondary text-[11px]" onClick={()=>track('monstarx_profile_click')}><Camera size={14}/>MonstarX India</a>}</div>}
        </div>}
      </main>
      <footer className="relative mx-auto flex w-full max-w-[1320px] flex-col items-center justify-between gap-1 border-t border-white/5 px-5 pb-5 pt-3 sm:flex-row sm:px-10"><p className="text-[10px] text-muted/65">A little magic. A lot of imagination.</p><div className="flex items-center gap-5"><button type="button" onClick={()=>setModal('privacy')} className="flex min-h-11 items-center gap-1.5 text-[10px] text-muted/75"><LockKeyhole size={11}/>Privacy & the fine print</button><span className="text-[10px] text-muted/70">Built with <span className="font-medium text-ink/90">MonstarX <span className="text-gold">↗</span></span></span></div></footer>
    </fieldset>
    {modal&&<Modal close={()=>setModal(null)} title={modal==='rasi'?'என் ராசி தெரியல?':'Your vibe. Your privacy.'}>{modal==='rasi'?<><p lang="ta" className="tamil text-[13px] text-muted">தமிழ் ஜென்ம ராசி என்பது பிறந்த நேரத்தில் சந்திரன் இருந்த ராசியை அடிப்படையாகக் கொண்டது.</p><p className="mt-4 text-sm leading-7 text-muted">Tamil ஜென்ம ராசி traditionally follows the Moon’s position at birth — it is not simply your Western sun sign or a date range.</p><p className="mt-4 text-sm leading-7 text-muted">We won’t guess yours or ask for birth details. Choose any sign just for fun, or come back when you know it.</p><button type="button" className="primary mt-7" onClick={()=>setModal(null)}>I’ll pick one for fun <ArrowRight size={16}/></button></>:<><div className="space-y-4 text-[12px] leading-6 text-muted"><p>This is an entertainment game for adults (18+), not astrology, psychological advice or a real relationship assessment. All archetypes, stats, matches and scores are invented.</p><p>No accounts, names, birth dates, photos, contact details or personal dating information. Your chosen signs are visible in your game link. Progress and optional preferences stay in this browser tab’s session storage, so you can continue after a refresh; your browser may restore a tab session.</p><p>Story cards are drawn on your device. Downloading or sharing is always your choice. Social-profile visits are optional; we never verify follows or post to Instagram for you.</p><p>{campaign.analyticsEnabled?'Optional first-party analytics is available, but stays off until you agree below. It counts actions by day, campaign and broad referral source. It does not send your signs, full URL, name, IP address, fingerprints or a visitor identifier in event payloads. Counts are actions, not unique people or actual social posts/follows.':'Campaign analytics is off. No campaign events are sent. If analytics is enabled for a future campaign, you will be asked before optional tracking begins.'}</p><p>Our hosting and font providers may process ordinary connection information to deliver this page. This app does not copy IP addresses into its custom analytics. Closing the browser tab ends its stored session in most browsers.</p></div>{campaign.analyticsEnabled&&<div className="mt-5 rounded-2xl border border-gold/15 p-4"><p className="text-xs text-gold">Anonymous campaign counts: {consent==='yes'?'allowed':consent==='no'?'declined':'not chosen (off)'}</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" className="secondary" onClick={()=>chooseConsent('no')}>No thanks / Withdraw</button><button type="button" className="secondary !border-gold/40 !text-gold" onClick={()=>chooseConsent('yes')}>Allow counts</button></div>{consentError&&<p role="alert" className="mt-3 text-xs text-rose">{consentError}</p>}</div>}<button type="button" className="primary mt-6" onClick={()=>setModal(null)}>Back to the vibes</button></>}</Modal>}
    {campaign.analyticsEnabled&&!consent&&ready&&<aside aria-label="Optional analytics choice" className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-[470px] rounded-2xl border border-gold/25 bg-surface p-5 shadow-2xl"><p className="text-sm text-ink">Help us make the game more fun?</p><p className="mt-2 text-[11px] leading-5 text-muted">Optional anonymous action counts. No signs, names or visitor IDs. Play either way.</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" className="secondary" onClick={()=>chooseConsent('no')}>No thanks</button><button type="button" className="secondary !text-gold" onClick={()=>chooseConsent('yes')}>Allow counts</button><button type="button" className="min-h-11 px-2 text-[11px] text-muted" onClick={()=>setModal('privacy')}>Read privacy</button></div>{consentError&&<p role="alert" className="mt-2 text-xs text-rose">{consentError}</p>}</aside>}
  </div>
}

function Modal({close,title,children}:{close:()=>void;title:string;children:ReactNode}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const element=ref.current;const before=document.activeElement; element?.showModal();return()=>{element?.close();if(before instanceof HTMLElement)before.focus()}},[])
  return <dialog ref={ref} onCancel={close} aria-labelledby="modal-title" className="modal-backdrop fixed inset-0 m-auto max-h-[88svh] w-[calc(100%-32px)] max-w-[460px] overflow-y-auto rounded-3xl border border-gold/25 bg-surface p-6 text-ink shadow-2xl backdrop:bg-midnight/80" onClick={event=>{if(event.target===event.currentTarget){const rect=event.currentTarget.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)close()}}}><div className="mb-5 flex items-center justify-between gap-3"><h2 id="modal-title" className="text-lg font-medium">{title}</h2><button type="button" aria-label="Close dialog" className="icon-button" onClick={close}><X size={17}/></button></div>{children}</dialog>
}

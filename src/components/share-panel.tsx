import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Camera, Check, Copy, Download, LoaderCircle, Share2, Sparkles } from 'lucide-react'
import type { Zodiac } from '@/data/zodiac'
import type { CampaignConfig } from '@/data/campaigns'
import { instagramUrl } from '@/data/campaigns'
import type { Cast } from '@/data/cinema'
import type { GameSearch } from '@/lib/game-state'
import { makeStoryCard, resultLink, downloadCard } from '@/lib/story-card'
import { useAction } from '@/lib/actions'
import { copyText } from '@/lib/monstarx/clipboard'
import { trackEvent } from '@/lib/analytics'
import { CosmicOrbit } from './cosmic-art'

export function SharePanel({a,b,campaign,search,replay,cast}:{a:Zodiac;b?:Zodiac;campaign:CampaignConfig;search:GameSearch;replay:()=>void;cast?:Cast}) {
  const [link,setLink]=useState('')
  const [blob,setBlob]=useState<Blob|null>(null)
  const [preview,setPreview]=useState('')
  const [notice,setNotice]=useState('')
  const begun=useRef(false)
  const blobUrl=useRef('')
  const generate=useAction(async()=>{
    if(!link)throw new Error('Your link is still getting ready. Please try again in a moment.')
    return makeStoryCard(a,b,campaign,link,cast)
  },{refresh:false,timeoutMs:20000,onSuccess:result=>{
    if(blobUrl.current)URL.revokeObjectURL(blobUrl.current)
    blobUrl.current=URL.createObjectURL(result);setBlob(result);setPreview(blobUrl.current)
  }})
  useEffect(()=>setLink(resultLink(a,b,campaign,search)),[a,b,campaign,search])
  useEffect(()=>()=>{if(blobUrl.current)URL.revokeObjectURL(blobUrl.current)},[])
  useEffect(()=>{if(generate.ready&&link&&!begun.current){begun.current=true;generate.run()}},[generate.ready,link,generate])
  const share=useAction(async()=>{
    if(!blob)throw new Error('Make your card first, or use Copy Link below.')
    const file=new File([blob],'rasi-match-story.png',{type:'image/png'})
    if(!navigator.share||!navigator.canShare?.({files:[file]}))return 'fallback'
    trackEvent(campaign,'share_attempt',search.utm_source)
    try {
      await navigator.share({files:[file],title:'ராசி Match — Find your cosmic crush',text:'Fictional vibes. Real fun. Try your own ராசி Match!',url:link})
      trackEvent(campaign,'share_completed',search.utm_source)
      return 'shared'
    } catch(error) {
      if(error instanceof Error&&error.name==='AbortError')return 'cancelled'
      return 'fallback'
    }
  },{refresh:false,timeoutMs:120000,onSuccess:result=>{
    setNotice(result==='shared'?'Share sheet completed. Posting to a social account is up to you.':result==='fallback'?'Native file sharing is not available here. Download the PNG, then post it from your gallery. You can copy the link too.':'')
  }})
  const copy=useAction(async()=>{await copyText(link)}, {refresh:false,onSuccess:()=>{setNotice('Link copied. Send a little cosmic curiosity!');trackEvent(campaign,'link_copied',search.utm_source)}})
  const creator=instagramUrl(campaign.creatorInstagramUrl)
  const monstarx=instagramUrl(campaign.monstarxInstagramUrl)
  const busy=generate.pending||share.pending
  if (cast) return <section className="poster-tools" aria-label="Personalized movie poster">
    <div className="poster-actions">
      <button type="button" className="primary" disabled={!blob||busy} onClick={()=>{if(blob){downloadCard(blob);trackEvent(campaign,'card_download',search.utm_source);setNotice('Your poster download has started.')}}}><Download size={17}/> {generate.pending?'Printing poster…':'Save movie poster'}</button>
      <button type="button" className="secondary" disabled={!blob||busy||share.uncertain} onClick={()=>share.run()}><Share2 size={16}/> Share poster</button>
      <button type="button" className="secondary" disabled={!link||copy.pending} onClick={()=>copy.run()}><Copy size={15}/> Copy rasi link</button>
    </div>
    <p className="poster-info">1080 × 1920 PNG · The poster includes your cast. The link shares the two rasis.</p>
    {generate.error&&<p role="alert">{generate.error} <button type="button" onClick={()=>generate.run()}>Retry poster</button></p>}
    {(share.error||copy.error)&&<p role="alert">{share.error||copy.error}</p>}
    {notice&&<p role="status">{notice}</p>}
    {preview&&<details><summary>Preview movie poster</summary><img className="share-preview" src={preview} width={1080} height={1920} alt={'Movie poster starring '+cast.name+' and '+cast.partnerName}/></details>}
  </section>
  return <section className="text-center">
    <p className="eyebrow">MADE FOR YOUR STORY</p>
    <h1 className="mt-3 text-[29px] font-medium tracking-tight">Too cute to keep to yourself.</h1>
    <p className="mt-3 text-xs leading-6 text-muted">A little cosmic chaos, ready to share.</p>
    <div className="mx-auto mt-7 flex min-h-[320px] items-center justify-center">
      {preview?<img src={preview} alt={`1080 by 1920 ராசி Match Story card for ${a.englishName}${b?` and ${b.englishName}`:''}`} width={1080} height={1920} className="share-preview"/>:<div className="share-preview glass-card flex flex-col items-center justify-center px-6"><CosmicOrbit compact/><p className="text-xs leading-6 text-muted" role="status">{generate.pending?'Loading Tamil fonts & making your card…':'Your cosmic card will appear here.'}</p></div>}
    </div>
    <p className="mt-3 text-[9px] tracking-[.15em] text-muted/75">1080 × 1920 PNG · STORY / STATUS</p>
    {generate.error&&<div role="alert" className="mt-5 rounded-2xl border border-rose/30 bg-rose/5 p-4 text-xs leading-6 text-rose"><p>{generate.error}</p>{!generate.uncertain&&<button className="secondary mt-3 w-full" type="button" onClick={()=>generate.run()}>Try making the card again</button>}<p className="mt-2 text-muted">Your result link below still works.</p></div>}
    <button type="button" className="primary mt-6" disabled={!blob||busy||share.uncertain} onClick={()=>share.run()}>{busy?<LoaderCircle size={18} className="animate-spin"/>:<Share2 size={18}/>} {generate.pending?'Making your card…':share.pending?'Opening share sheet…':'Share Card'}</button>
    <div className="mt-3 grid grid-cols-2 gap-3"><button type="button" className="secondary min-w-0" disabled={!blob||generate.pending} onClick={()=>{if(blob){downloadCard(blob);trackEvent(campaign,'card_download',search.utm_source);setNotice('PNG download started. Save it, then add it to your Story or Status.')}}}><Download size={16}/>Download Card</button><button type="button" className="secondary min-w-0" disabled={!link||copy.pending||copy.uncertain} onClick={()=>copy.run()}>{copy.pending?<LoaderCircle size={16}/>:<Copy size={16}/>} {copy.pending?'Copying…':'Copy Link'}</button></div>
    {(share.error||copy.error)&&<p role="alert" className="mt-4 text-xs leading-6 text-rose">{share.error||copy.error} {copy.error?'You can select and copy the link below.':''}</p>}
    {notice&&<p role="status" className="mt-4 flex items-start gap-2 rounded-xl border border-gold/15 bg-gold/4 p-3 text-left text-xs leading-6 text-gold"><Check size={15} className="mt-1 shrink-0"/>{notice}</p>}
    <label className="mt-5 block text-left text-[10px] text-muted" htmlFor="result-link">Your shareable result link</label><input id="result-link" type="text" readOnly value={link} onFocus={event=>event.currentTarget.select()} className="mt-2 min-h-11 w-full min-w-0 rounded-xl border border-muted/20 bg-midnight px-3 text-[11px] text-muted"/>
    <p className="mt-4 text-[10px] leading-6 text-muted/80">Instagram Stories may need a manual upload from your gallery. We never post or follow accounts for you.</p>
    <p lang="ta" className="tamil mt-7 text-xs text-ink">உங்க friend-க்கும் அனுப்புங்க.<br/>அவங்க ராசி என்னன்னு பார்ப்போம்!</p>
    {(creator||monstarx)&&<div className="mt-6 space-y-3 rounded-2xl border border-gold/15 p-4 text-xs"><p className="mb-3 text-muted">Keep the good vibes going. Following is always optional.</p>{creator&&<a className="secondary" href={creator} target="_blank" rel="noopener noreferrer" onClick={()=>trackEvent(campaign,'creator_profile_click',search.utm_source)}><Camera size={16}/>Visit {campaign.creatorName||'our creator'}<ArrowRight size={14}/></a>}{monstarx&&<a className="secondary" href={monstarx} target="_blank" rel="noopener noreferrer" onClick={()=>trackEvent(campaign,'monstarx_profile_click',search.utm_source)}><Camera size={16}/>MonstarX India<ArrowRight size={14}/></a>}</div>}
    <button type="button" className="mt-5 inline-flex min-h-11 items-center gap-2 text-xs text-gold" onClick={replay}><Sparkles size={15}/>Try Your Own</button>
  </section>
}

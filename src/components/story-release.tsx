import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Camera, Music2, Play, Share2, X } from 'lucide-react'
import encoderAsset from 'h264-mp4-encoder/embuild/dist/h264-mp4-encoder.web.js?url'
import { alternateCues, films, movieArt } from '@/data/cinema'
import type { Cast } from '@/data/cinema'
import type { Zodiac } from '@/data/zodiac'
import type { CampaignConfig } from '@/data/campaigns'
import type { GameSearch } from '@/lib/game-state'
import { makeStoryCard, resultLink, downloadCard } from '@/lib/story-card'
import { copyText } from '@/lib/monstarx/clipboard'
import { useForegroundAudio } from '@/lib/foreground-audio'
import { trackEvent } from '@/lib/analytics'
import { StoryFileAudio } from './story-file-audio'

type Props = {cast:Cast; a:Zodiac; b:Zodiac; campaign:CampaignConfig; search:GameSearch}

export function StoryRelease({cast,a,b,campaign,search}:Props) {
  const film=films[cast.film]
  const alternateCue=alternateCues[cast.film]
  const [useAlternate,setUseAlternate]=useState(false)
  const selectedCue=useAlternate ? alternateCue : undefined
  const scoreTitle=selectedCue?.title ?? film.scoreTitle
  const scoreFile=selectedCue?.file ?? (film.scoreTitle ? '/media/cinema/scores/'+cast.film+'.m4a' : undefined)
  const [poster,setPoster]=useState<Blob>()
  const [clip,setClip]=useState<Blob>()
  const [silentClip,setSilentClip]=useState<Blob>()
  const previewDialog=useRef<HTMLDialogElement>(null)
  const { media: previewVideo, bindings: previewAudio } = useForegroundAudio<HTMLVideoElement>('preview')
  const [progress,setProgress]=useState(0)
  const [error,setError]=useState('')
  const [attempt,setAttempt]=useState(0)
  const [notice,setNotice]=useState('')
  const [copied,setCopied]=useState(false)
  const [sharing,setSharing]=useState(false)
  const previewUrl=useRef<string | undefined>(undefined)
  // This component is keyed by the cast and rasis and mounts only in the share step.
  useEffect(()=>{
    let active=true
    let worker:Worker|undefined
    let timeout:ReturnType<typeof setTimeout>|undefined
    const aborter=new AbortController()
    setError('')
    setClip(undefined)
    setNotice('')
    setProgress(0)
    async function prepare() {
      const png=await makeStoryCard(a,b,campaign,resultLink(a,b,campaign,search),cast)
      if (!active) return
      setPoster(png)
      const response=await fetch(movieArt(cast.film),{signal:aborter.signal})
      if (!response.ok) throw new Error('Movie artwork could not load.')
      const art=await response.blob()
      if (!active) return
      worker=new Worker('/workers/movie-story.js')
      const failed=()=>{if(active)setError('Video export is unavailable here. Your Story poster is ready.')}
      const addMusic=async(bytes:ArrayBuffer)=>{
        const silent=new Blob([bytes],{type:'video/mp4'})
        if (!selectedCue) setSilentClip(silent)
        if (!scoreFile) {
          setClip(silent)
          return
        }
        setProgress(99)
        try {
          const [module,response]=await Promise.all([
            import('@/lib/story-audio'),
            fetch(scoreFile,{signal:aborter.signal}),
          ])
          if (!response.ok) throw new Error('Soundtrack unavailable')
          const credit=selectedCue && `Music: "${selectedCue.title}" by ${selectedCue.artist} (six-second excerpt with fades). ${selectedCue.source} · CC BY 4.0 ${selectedCue.license}`
          const scored=await module.addStoryScore(silent,await response.blob(),credit)
          if (active) setClip(scored)
        } catch {
          if(active)setError('The soundtrack could not be added. Retry to make the clip with music.')
        }
      }
      const stop=()=>{clearTimeout(timeout);worker?.terminate()}
      worker.onmessage=({data})=>{
        if (!active) return
        if (data.bytes) {stop();void addMusic(data.bytes)}
        else if (data.error) {failed();stop()}
        else if (typeof data.progress==='number') setProgress(data.progress)
      }
      worker.onerror=()=>{failed();stop()}
      timeout=setTimeout(()=>{failed();stop()},90000)
      const creditLines=selectedCue && [
        `“${selectedCue.title}” · ${selectedCue.artist} · CC BY 4.0 excerpt`,
        `${new URL(selectedCue.source).host.replace(/^www\./,'')}${new URL(selectedCue.source).pathname}`,
        'creativecommons.org/licenses/by/4.0/',
      ]
      worker.postMessage({encoderUrl:new URL(encoderAsset,window.location.href).href,poster:png,art,title:film.title,names:cast.name+' × '+cast.partnerName,creditLines})
    }
    void prepare().catch(e=>{if(active)setError(e instanceof Error?e.message:'Please retry your Story export.')})
    return ()=>{active=false;aborter.abort();clearTimeout(timeout);worker?.terminate()}
  },[attempt,cast,a,b,campaign,search,film,selectedCue,scoreFile])
  useEffect(()=>()=>{if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)},[])
  function filename(blob:Blob, silent=false) {
    if (blob.type!=='video/mp4') return cast.film+'-story.png'
    return cast.film+'-story'+(silent?'-silent':selectedCue?'-cc-cue':'')+'.mp4'
  }
  function save(blob:Blob, silent=false) {
    downloadCard(blob,filename(blob,silent))
    trackEvent(campaign,'card_download',search.utm_source)
  }
  function saveForInstagram() {
    if (!silentClip) return
    save(silentClip,true)
    setNotice('Download started. Add the saved clip to Instagram Stories and choose the song with Music.')
  }
  function saveWithFileAudio(video: Blob) {
    downloadCard(video,cast.film+'-story-with-audio.mp4')
    trackEvent(campaign,'card_download',search.utm_source)
    setNotice('Download started with your selected audio embedded.')
  }
  async function share() {
    const blob=clip ?? poster
    if (!blob || sharing) return
    const file=new File([blob],filename(blob),{type:blob.type})
    const download=()=>{save(blob);setNotice('Download started. Open Instagram Stories and choose the file from your gallery.')}
    setSharing(true)
    try {
      if (!navigator.canShare?.({files:[file]}) || !navigator.share) {download();return}
      trackEvent(campaign,'share_attempt',search.utm_source)
      await navigator.share({files:[file]})
      trackEvent(campaign,'share_completed',search.utm_source)
      setNotice(clip&&scoreTitle ? `The shared clip includes ${scoreTitle}.` : clip?'Story clip shared.':'Story poster shared.')
    } catch(e) {
      if (!(e instanceof Error && e.name==='AbortError')) download()
    } finally {setSharing(false)}
  }
  async function copySong() {
    if (!film.song) return
    try {await copyText(film.song);setCopied(true);setNotice('Song name copied. Paste it into Instagram’s Music search.')}
    catch {setNotice('Search for “'+film.song+'” in the Instagram Music sticker.')}
  }
  function playPreview(blob: Blob) {
    const video=previewVideo.current
    const dialog=previewDialog.current
    if (!video || !dialog || dialog.open) return
    if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)
    previewUrl.current=URL.createObjectURL(blob)
    video.src=previewUrl.current
    dialog.showModal()
    video.muted=false
    void video.play().catch(()=>{ /* Native playback controls stay available. */ })
  }
  function closePreview() {
    const video=previewVideo.current
    if (!video || previewDialog.current?.open) return
    video.pause()
    video.removeAttribute('src')
    video.load()
    if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)
    previewUrl.current=undefined
  }
  const busy=!clip&&!error
  return <div className="studio-release">
    <StoryFileAudio filmTitle={film.title} video={silentClip} presetKey={film.storyAudioStart === undefined ? undefined : cast.film}
      suggestedStart={film.storyAudioStart} onPreview={playPreview} onDownload={saveWithFileAudio}/>
    {film.song?<><section className="film-song-card" aria-label="Original film song">
      <header><Music2 size={19}/><div>
        <small>FILM SONG FOR INSTAGRAM</small>
        <strong>{film.song}</strong>
        <span>{film.singers}</span>
      </div></header>
      <div className="film-song-actions">
        <button type="button" className="studio-primary" disabled={!silentClip} onClick={saveForInstagram}>
          <Download size={16}/> Save for Music sticker
        </button>
        <a className="film-audio-link" href={film.instagramAudio ?? 'https://www.instagram.com/'} target="_blank" rel="noopener noreferrer"
          aria-label={film.instagramAudio?'Open '+film.song+' on Instagram':'Open Instagram'}>
          {film.instagramAudio?'Open audio':'Instagram'} <ArrowUpRight size={15}/>
        </a>
      </div>
      <div className="film-song-tools">
        <button type="button" onClick={copySong} aria-label="Copy song name">{copied?<Check size={13}/>:<Copy size={13}/>} {copied?'Copied':'Copy song name'}</button>
        {!film.instagramAudio&&film.songReference&&<a href={film.songReference} target="_blank" rel="noopener noreferrer">Listen to original <ArrowUpRight size={13}/></a>}
      </div>
    </section>
    <p className="studio-hint">This download is silent. Add the film song with Instagram’s Music sticker.</p></>:
      <div className="story-main-actions">
        <button type="button" className="story-listen" disabled={!silentClip} onClick={()=>silentClip&&playPreview(silentClip)}><Play size={15}/> Preview clip</button>
        <button type="button" className="studio-primary" disabled={!silentClip} onClick={()=>silentClip&&save(silentClip,true)}><Download size={16}/> Download silent short</button>
      </div>}
    {busy&&<p className="studio-hint" role="status">Preparing video · {progress}%</p>}
    <details className="release-options"><summary>Preview &amp; other downloads</summary>
      {scoreTitle&&<div className="studio-song">
        <Music2 size={18}/>
        <div><small>ALTERNATE VIDEO SOUNDTRACK</small><strong>{scoreTitle}</strong>
          {selectedCue?<span>{selectedCue.artist} · <a href={selectedCue.license} target="_blank" rel="noreferrer">CC BY 4.0</a></span>:<span>Demo instrumental</span>}
        </div>
        {alternateCue&&<button className="studio-cue-toggle" type="button" disabled={!silentClip||sharing}
          aria-pressed={useAlternate} onClick={()=>{setClip(undefined);setUseAlternate(!useAlternate)}}>
          {useAlternate?'Use demo cue':'Try CC cue'}
        </button>}
      </div>}
      <div className="release-links">
      {clip&&film.song&&<button type="button" onClick={()=>playPreview(clip)}><Play size={14}/> {scoreTitle?'Play with sound':'Preview clip'}</button>}
      {clip&&scoreTitle&&<button type="button" onClick={()=>save(clip)}><Download size={14}/> Save with instrumental</button>}
      <button type="button" disabled={sharing||busy||!poster} onClick={share}><Camera size={14}/> {clip&&scoreTitle?'Share with instrumental':clip?'Share Story clip':'Share Story poster'}</button>
      {poster&&<button type="button" onClick={()=>save(poster)}><Download size={14}/> Save poster</button>}
      <button type="button" onClick={async()=>{try{await copyText(resultLink(a,b,campaign,search));setNotice('Rasi link copied. Your cast stays in this tab.')}catch{setNotice('Copy unavailable on this browser.')}}}><Share2 size={14}/> Copy rasi link</button></div>
    </details>
    <dialog className="scored-preview" ref={previewDialog} aria-label="Story preview" onClose={closePreview}>
      <button type="button" aria-label="Close Story preview" onClick={()=>previewDialog.current?.close()}><X size={20}/></button>
      <video {...previewAudio} controls playsInline preload="metadata" aria-label="Movie Story preview"/>
    </dialog>
    {error&&<p role="alert" className="studio-hint">{error} <button type="button" onClick={()=>setAttempt(n=>n+1)}>Retry</button></p>}
    {notice&&<p role="status" className="studio-hint">{notice}</p>}
  </div>
}

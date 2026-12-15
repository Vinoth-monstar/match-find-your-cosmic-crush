import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Film, RotateCcw } from 'lucide-react'
import { Flight } from './rooftop-scene'
import { useForegroundAudio } from '@/lib/foreground-audio'
import type { Zodiac } from '@/data/zodiac'
import { guardianArt, guardianCue, guardianFilm, guardianNames, isPluralGuardian, observatory } from '@/data/guardians'

type StageProps = {
  first: Zodiac
  partner?: Zodiac
  arrival?: boolean
  still: boolean
  hidden: boolean
  soundEnabled: boolean
  onSettled?: () => void
  overlay?: ReactNode
  featured?: boolean
}

/** Both directions use the same camera and resting marks as the still composition. */
export function GuardianStage({ first, partner, arrival, still, hidden, featured, soundEnabled, onSettled, overlay }: StageProps) {
  const actor = partner ?? first
  const { media: video, bindings: videoAudio } = useForegroundAudio<HTMLVideoElement>('scene')
  const hasPlayedFilm = useRef(false)
  const { media: stillCue, bindings: cueAudio } = useForegroundAudio<HTMLAudioElement>('scene')
  const frame = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [phase, setPhase] = useState<'ready' | 'playing' | 'ended' | 'blocked' | 'failed'>('ready')
  const shouldAnimate = Boolean(arrival && !still && phase !== 'failed')

  useEffect(() => {
    const target = frame.current
    if (!target || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  // With reduced motion the same recording can play once alongside the still image.
  useEffect(() => {
    const cue = stillCue.current
    if (!cue || !soundEnabled || !visible || hidden || cue.ended) return
    void cue.play().catch(() => { /* Some browsers require a fresh sound gesture. */ })
    return () => cue.pause()
  }, [still, soundEnabled, visible, hidden])

  const autoplay = shouldAnimate && !hidden && visible && phase !== 'ended' && phase !== 'blocked'
  useEffect(() => {
    const player = video.current
    if (!player || !autoplay) {
      player?.pause()
      return
    }
    let active = true
    void player.play().catch((error: unknown) => {
      if (!active || (error instanceof DOMException && error.name === 'AbortError')) return
      setPhase(error instanceof DOMException && error.name === 'NotAllowedError' ? 'blocked' : 'failed')
    })
    return () => { active = false; player.pause() }
  }, [autoplay])

  useEffect(() => {
    if (still || phase === 'ended' || phase === 'failed' || phase === 'blocked') onSettled?.()
  }, [phase, still, onSettled])

  function replay() {
    const player = video.current
    if (!player) return
    player.currentTime = 0
    void player.play().catch(() => setPhase('failed'))
  }

  const playing = shouldAnimate && phase === 'playing'
  const waitingForFilm = shouldAnimate && phase === 'ready'
  return <figure className="guardian-reel" ref={frame}>
    <div className="guardian-screen">
      <img src={observatory} className="guardian-sky" alt=""/>
      {arrival && still && !hasPlayedFilm.current && <audio {...cueAudio} src={guardianCue(actor.id)} preload="none"/>}
      {shouldAnimate && <video {...videoAudio} muted={!soundEnabled} playsInline preload="metadata"
        className="guardian-film" style={{ opacity: playing ? 1 : 0 }}
        src={guardianFilm(actor.id, Boolean(partner))} aria-hidden="true"
        onPlaying={event => { videoAudio.onPlaying(event); hasPlayedFilm.current = true; setPhase('playing') }}
        onEnded={event => { videoAudio.onEnded(event); setPhase('ended') }}
        onError={event => { videoAudio.onError(event); setPhase('failed') }}/>}
      {((!playing && !waitingForFilm) || partner) && <img className="guardian-actor first" src={guardianArt(first.id)} alt={guardianNames[first.id]}/>}
      {partner && !playing && !waitingForFilm && <img className="guardian-actor partner" src={guardianArt(partner.id)} alt={guardianNames[partner.id]}/>}
      {partner && !playing && !waitingForFilm && <Flight/>}
      <span className="guardian-slug"><i/> {featured ? 'CAST PREVIEW' : partner ? 'THE ENCOUNTER' : 'THE ARRIVAL'}</span>
      {!partner && <div className="guardian-callout" aria-hidden="true"><span>{first.glyph}</span><i>{guardianNames[first.id]}</i></div>}
      {overlay}
      {playing && <span className="sr-only">{guardianNames[actor.id]} {isPluralGuardian(actor.id) ? 'enter' : 'enters'} the observatory.</span>}
    </div>
    <figcaption>
      <Film size={17} aria-hidden="true"/>
      <div><small>{featured ? 'FEATURED GUARDIAN' : partner ? 'YOUR TWO GUARDIANS' : 'YOUR GUARDIAN'}</small>
        <strong>{first.englishName}{partner ? ' × ' + partner.englishName : ' · ' + guardianNames[first.id]}</strong>
      </div>
      {arrival && !still && (phase === 'ended' || phase === 'blocked') && <button type="button" onClick={replay} className="replay-guardian"><RotateCcw size={14}/> {phase === 'ended' ? 'Replay' : 'Play entrance'}</button>}
    </figcaption>
  </figure>
}

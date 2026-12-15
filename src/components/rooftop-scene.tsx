import { useEffect, useRef, useState } from 'react'
import { Film, Heart, Pause, Play, Sparkle } from 'lucide-react'

/** Independent foreground layers keep the butterflies crisp at any screen size. */
export function Flight() {
  return <div aria-hidden="true" className="flight">
    <span className="butterfly fly-one"><i/><i/></span>
    <span className="butterfly fly-two"><i/><i/></span>
    <Heart className="flying-heart heart-one" size={18}/>
    <Heart className="flying-heart heart-two" size={12}/>
    <Sparkle className="glint glint-one" size={14}/>
    <Sparkle className="glint glint-two" size={22}/>
  </div>
}

const cast = { duo: 'First glance', kavin: 'Kavin', nila: 'Nila' } as const
export type Camera = keyof typeof cast

type SceneProps = {
  camera: Camera
  onCamera: (camera: Camera) => void
  still: boolean
  hidden: boolean
  onToggle: () => void
  compact?: boolean
}

export function RooftopScene({ still, hidden, onToggle, camera, onCamera, compact = false }: SceneProps) {
  const movie = useRef<HTMLVideoElement>(null)
  const frame = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [running, setRunning] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [unavailable, setUnavailable] = useState(false)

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

  useEffect(() => {
    const video = movie.current
    if (!video) return
    if (still || hidden || !visible) {
      video.pause()
      return
    }
    setLoaded(true)
    if (loaded) void video.play().catch(() => setRunning(false))
  }, [still, hidden, visible, loaded])

  function toggleFilm() {
    if (!still && !running && movie.current && !unavailable) {
      void movie.current.play().catch(() => setUnavailable(true))
    } else onToggle()
  }

  return <figure ref={frame} className={compact ? 'reel reel-compact' : 'reel'} data-frozen={still || hidden || !visible || !running}>
    <div className="reel-image" data-camera={camera}>
      <div className="camera-plane">
      <img className="reel-poster" src="/media/first-glance.webp" alt="Two young adults exchange a smile above the Chennai rooftops at sunset." fetchPriority="high"/>
      {!unavailable && <video ref={movie} className="reel-video" muted loop playsInline
        poster="/media/first-glance.webp" src={loaded ? '/media/first-glance.mp4' : undefined}
        preload="none" aria-hidden="true" onPlaying={() => setRunning(true)} onPause={() => setRunning(false)}
        onError={() => { setRunning(false); setUnavailable(true) }}/>}
      </div>
      <div className="frame-tag"><span/> SCENE 01</div>
      <span className="frame-time" aria-hidden="true">CHENNAI / 18:24</span>
      <Flight/>
      <span className="frame-corner c-tl"/><span className="frame-corner c-br"/>
    </div>
    <figcaption className="reel-caption">
      <span className="caption-icon"><Film size={18}/></span>
      <span className="caption-name"><small>{camera === 'duo' ? 'THE OPENING SCENE' : 'MEET THE CAST'}</small><strong>{cast[camera]}</strong></span>
      {!compact && <div role="group" aria-label="Character camera" className="cast-switch">
        {(Object.keys(cast) as Camera[]).map(shot => <button key={shot} type="button"
          aria-pressed={camera === shot} onClick={() => onCamera(shot)}>
          {shot === 'duo' ? 'Duo' : cast[shot]}
        </button>)}
      </div>}
      {!compact && !unavailable && <button type="button" className="reel-play" onClick={toggleFilm}
        aria-label={running ? 'Pause opening film' : 'Play opening film'}>
        {running ? <Pause size={14} fill="currentColor"/> : <Play size={14} fill="currentColor"/>}
      </button>}
    </figcaption>
  </figure>
}

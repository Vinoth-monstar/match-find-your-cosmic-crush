import { ArrowUpRight, Layers3, Heart, Orbit, Sparkles } from 'lucide-react'
import { RooftopScene, type Camera } from './rooftop-scene'

const chapters = [
  { icon: Orbit, title: 'Cast your film', description: 'Pick a love story, choose a role and name your co-star.' },
  { icon: Layers3, title: 'Summon both rasis', description: 'Watch your guardians make their entrances.' },
  { icon: Heart, title: 'Release your poster', description: 'See your chemistry on screen and take your poster home.' },
]

type EntryProps = {
  camera: Camera
  onCamera: (camera: Camera) => void
  start: () => void
  resume?: () => void
  still: boolean
  hidden: boolean
  onToggle: () => void
  creatorName?: string
}

export function Entry({ start, resume, still, hidden, onToggle, creatorName, camera, onCamera }: EntryProps) {
  return <div className="editorial-page">
    <section className="cover">
      <div className="cover-copy">
        <p className="issue-line"><span/> THE ZODIAC GAME <span className="issue-separator">/</span> VOL. 01</p>
        <h1 className="cover-title">Cosmic<br/><em>Crush.</em><Sparkles aria-hidden="true" className="title-spark"/></h1>
        <p className="cover-tamil" lang="ta">உங்க Crush உங்களுக்கு செட் ஆவாங்களா?</p>
        <p className="cover-description">Cast yourselves in a Tamil love story. Bring your rasis on screen and take your own movie poster home.</p>
        {creatorName && <p className="cover-description">With {creatorName}</p>}
        <div className="cover-actions">
          <button type="button" className="cover-cta" onClick={start}>Cast my movie <ArrowUpRight size={19}/></button>
          {resume && <button type="button" className="resume-link" onClick={resume}>Continue game</button>}
        </div>
        <p className="cover-note"><span aria-hidden="true">✳</span> Just for fun <b>·</b> 18+ <b>·</b> No login</p>
      </div>
      <div className="cover-art"><RooftopScene camera={camera} onCamera={onCamera} still={still} hidden={hidden} onToggle={onToggle}/></div>
    </section>
    <section id="how-to-play" className="chapters" tabIndex={-1} aria-labelledby="chapter-title">
      <div className="chapters-heading"><span className="issue-line"><span/> HOW TO PLAY</span><h2 id="chapter-title">In three chapters<span>.</span></h2></div>
      <ol>{chapters.map(({ icon: Icon, title, description }, i) => <li key={title}>
        <span className={'chapter-icon tone-' + i}><Icon size={23} strokeWidth={1.6}/></span>
        <div><small>CHAPTER 0{i + 1}</small><h3>{title}</h3><p>{description}</p></div>
      </li>)}</ol>
    </section>
  </div>
}

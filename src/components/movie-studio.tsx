import { useEffect, useRef, useState } from 'react'
import type { ComponentProps, CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, Check, Clapperboard, Film, Heart, Search, Shuffle, Sparkles, UsersRound, X } from 'lucide-react'
import { films, findFilms, movieArt, movieThumbnail } from '@/data/cinema'
import type { Cast, FilmId } from '@/data/cinema'
import type { Zodiac, ZodiacId } from '@/data/zodiac'
import type { CampaignConfig } from '@/data/campaigns'
import type { GameSearch, GameView } from '@/lib/game-state'
import { pairResult } from '@/lib/game-engine'
import { guardianNames, observatory } from '@/data/guardians'
import { GuardianStage } from './guardian-stage'
import { SignPicker } from './sign-picker'
import { CastInputs } from './casting-room'
import { CinemaEnding } from './cinema-ending'
import { Flight } from './rooftop-scene'

type Props = {
  view: GameView; cast: Cast; a?: Zodiac; b?: Zodiac; search: GameSearch; campaign: CampaignConfig
  soundEnabled: boolean; still: boolean; hidden: boolean; ready: boolean; named: boolean
  update: (patch: Partial<Cast>) => void; next: (film?: FilmId) => void; back: () => void
  go: (view: GameView, patch?: Partial<GameSearch>, replace?: boolean) => void; selectRasi: (id: ZodiacId, partner: boolean) => void
  reveal: () => void; recast: () => void; help: () => void; resume?: () => void
}

const chapters = [
  { label: 'Film', icon: Film },
  { label: 'Cast', icon: UsersRound },
  { label: 'Rasis', icon: Sparkles },
  { label: 'Story', icon: Clapperboard },
]

export function MovieStudio(props: Props) {
  const { view, cast, a, b, search, campaign, soundEnabled, still, hidden, ready, named, update, next, back, go, selectRasi, reveal, recast, help, resume } = props
  const pickingFilm = view === 'intro' || view === 'casting'
  const [filmChoice, setFilmChoice] = useState<FilmId>()
  const filmId = pickingFilm ? filmChoice ?? cast.film : cast.film
  const film = films[filmId]
  const repicking = pickingFilm && Boolean(a && b && named)
  const firstArrival = view === 'arrival' && Boolean(a)
  const partnerPick = view === 'crush'
  const selectingRasi = view === 'pick' || partnerPick
  const meeting = view === 'meeting'
  const ending = view === 'result' || view === 'share'
  const result = ending && a && b ? pairResult(a.id, b.id) : undefined
  const showStage = a && (firstArrival || partnerPick || meeting || ending)
  const anonymous = ending && !named
  const chapter = pickingFilm ? 0 : view === 'credits' ? 1 : ending ? 3 : 2
  const [query, setQuery] = useState('')
  const panel = useRef<HTMLDivElement>(null)
  const movieIds = findFilms(query)
  const title = anonymous ? 'Cosmic Crush' : film.title
  const continueToPartner = () => go('crush', {}, true)

  useEffect(() => {
    if (!pickingFilm) {
      setQuery('')
      setFilmChoice(undefined)
    }
  }, [pickingFilm])
  useEffect(() => { if (panel.current) panel.current.scrollTop = 0 }, [chapter, view])
  useEffect(() => {
    const viewport = window.visualViewport
    if (!viewport) return
    const sync = () => document.documentElement.style.setProperty('--studio-viewport', viewport.height + 'px')
    sync()
    viewport.addEventListener('resize', sync)
    return () => {
      viewport.removeEventListener('resize', sync)
      document.documentElement.style.removeProperty('--studio-viewport')
    }
  }, [])

  let heading = 'Pick your love story'
  let prompt = 'Namma love story endha padam?'
  if (repicking) {
    heading = 'Try another movie'
    prompt = 'Your cast and rasis are ready for a new cut.'
  } else if (view === 'credits') {
    heading = 'Cast your leads'
    prompt = 'Add two names to make this poster yours.'
  } else if (view === 'pick') {
    heading = 'Choose your rasi'
    prompt = `Tap a sign to summon ${cast.name ? cast.name + '’s' : 'your'} guardian.`
  } else if (firstArrival && a) {
    const guardian = guardianNames[a.id]
    heading = `Meet ${guardian.charAt(0).toLowerCase() + guardian.slice(1)}`
    prompt = 'Your guardian takes the first entrance.'
  } else if (partnerPick) {
    heading = 'Choose your co-star’s rasi'
    prompt = cast.partnerName ? `Give ${cast.partnerName} a guardian of their own.` : 'Pick a guardian for the other lead.'
  } else if (meeting) {
    heading = 'Your guardians meet'
    prompt = 'See their entrance, then reveal your chemistry.'
  } else if (view === 'share' && named) {
    heading = 'Make it a Story'
    prompt = 'A six-second vertical short with your cast and rasis.'
  } else if (ending) {
    heading = 'Your movie match'
  }

  return <section className="movie-studio" data-chapter={chapter} data-view={view} style={{ '--film-glow': film.color, '--film-tint': film.light } as CSSProperties}>
    <div className={showStage ? 'studio-art has-guardians' : 'studio-art'}>
      <div className="studio-poster">
        <div className="studio-film-image" key={anonymous ? 'observatory' : filmId}>
          <img className="studio-key-art" src={anonymous ? observatory : movieArt(filmId)}
            alt={anonymous ? 'Zodiac observatory' : film.title + ' original illustrated movie poster'}/>
          {pickingFilm && <Flight/>}
        </div>
        <div className="studio-billing" key={title}>
          <span className="film-meta"><Film size={13}/><span>{anonymous ? 'Rasi Match Cinema' : film.year + ' · ' + film.genre}</span></span>
          <strong data-long={title.length > 26}>{title}</strong>
          {cast.name || cast.partnerName
            ? <p><span>{cast.name || 'You'}</span><Heart aria-hidden="true" size={12}/><span>{cast.partnerName || 'Your co-star'}</span></p>
            : !showStage && film.song && <p>{film.song}</p>}
        </div>
      </div>
      {showStage && a && <div className="studio-encounter">
        <StudioGuardians key={a.id + '-' + (b && (meeting || ending) ? b.id : '')} first={a} partner={meeting || ending ? b : undefined}
          arrival={firstArrival || meeting} still={still} hidden={hidden} soundEnabled={soundEnabled}
          onSettled={ready ? firstArrival ? continueToPartner : meeting ? reveal : undefined : undefined}/>
      </div>}
    </div>
    <div className="studio-desk">
      <ol className="studio-chapters" aria-label="Story progress">
        {chapters.map(({label, icon: Icon}, i) => <li key={label} aria-current={chapter === i ? 'step' : undefined} data-done={chapter > i}>
          {chapter > i ? <Check size={14}/> : <Icon size={14}/>} <span>{label}</span>
        </li>)}
      </ol>
      <header className="studio-heading" key={heading}>
        <h1>{heading}</h1>
        {(!ending || view === 'share' && named) && <p>{prompt}</p>}
      </header>
      {pickingFilm && <div className="catalogue-search">
        <label className="movie-search"><Search size={18}/><input type="search" aria-label="Search movies"
          placeholder="Search films or songs" value={query} onChange={event => {
            setQuery(event.target.value)
            if (panel.current) panel.current.scrollTop = 0
          }}/>{query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')}><X size={15}/></button>}</label>
        <span role="status">{movieIds.length} {movieIds.length === 1 ? 'film' : 'films'}</span>
      </div>}
      <div className="studio-scroll" ref={panel}>
        <div className="studio-scene" key={view === 'intro' ? 'casting' : view}>
          {pickingFilm && (movieIds.length > 0
            ? <div className="movie-choices" role="group" aria-label="Choose a love movie">{movieIds.map(id => {
              const { title, year, song } = films[id]
              return <button type="button" key={id} aria-label={`${title} (${year})`} aria-pressed={id === filmId} onClick={() => setFilmChoice(id)}>
                <span className="mini-poster"><img src={movieThumbnail(id)} alt="" loading="lazy" decoding="async"/>
                  <small>{year}</small>{id === filmId && <i><Check size={14}/></i>}</span>
                <strong>{title}</strong>{song && <span className="poster-track">{song}</span>}
              </button>
            })}</div>
            : <div className="catalogue-empty"><p>No films match “{query.trim()}”.</p><button type="button" className="studio-text" onClick={() => setQuery('')}>Show all films</button></div>)}
          {view === 'credits' && <CastInputs cast={cast} update={update} next={next}/>}
          {selectingRasi && <SignPicker selected={partnerPick ? search.b : search.a}
            label={partnerPick ? 'Choose co-star’s rasi' : 'Choose your rasi'} onSelect={id => selectRasi(id, partnerPick)}/>}
          {ending && a && b && result && <CinemaEnding view={view} a={a} b={b} cast={named ? cast : undefined} result={result}
            search={search} campaign={campaign} share={() => go('share')} recast={recast}/>}
        </div>
      </div>
      {pickingFilm && <div className="studio-actions">
        <button type="button" className="studio-primary" onClick={() => next(filmId)} disabled={!movieIds.includes(filmId)}>
          {movieIds.includes(filmId) ? (repicking ? 'Make a cut of ' : 'Cast us in ') + film.title : 'Choose a movie'} <ArrowRight size={17}/>
        </button>
        {repicking && <button type="button" className="studio-text" onClick={() => go('result')}><ArrowLeft size={14}/> Return to premiere</button>}
        {view === 'intro' && resume && <button type="button" className="studio-text" onClick={resume}>Resume last Story <ArrowRight size={14}/></button>}
      </div>}
      {firstArrival && <button className="studio-primary" type="button" onClick={continueToPartner}>Choose co-star’s rasi <ArrowRight size={17}/></button>}
      {meeting && <button className="studio-primary" type="button" onClick={reveal}>Reveal now <Sparkles size={16}/></button>}
      {ending && named && <button className="studio-secondary studio-recast" type="button" onClick={recast}><Shuffle size={16}/> Try another movie</button>}
      {!pickingFilm && <div className="studio-foot">
        <button type="button" onClick={back}><ArrowLeft size={14}/> Back</button>
        {selectingRasi && <button type="button" onClick={help}><span lang="ta">என் ராசி தெரியல</span></button>}
        {partnerPick && a && <button type="button" onClick={() => go('vibe')}>My love vibe</button>}
        {ending && named && <button type="button" onClick={() => go('credits')}>Edit cast</button>}
        {ending && <button type="button" onClick={() => go('crush', { b: '' })}>Change rasi</button>}
      </div>}
    </div>
  </section>
}

function StudioGuardians(props: ComponentProps<typeof GuardianStage>) {
  // Preserve the entrance for replay as the following step opens.
  const [arrival] = useState(props.arrival)
  return <GuardianStage {...props} arrival={arrival}/>
}

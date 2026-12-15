import { useEffect, useRef, useState } from 'react'
import type { ComponentProps, CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, Check, Clapperboard, Film, Heart, Search, Shuffle, Sparkles, UsersRound, X } from 'lucide-react'
import { films, findFilms, movieArt, movieThumbnail } from '@/data/cinema'
import type { Cast, FilmId } from '@/data/cinema'
import type { Zodiac, ZodiacId } from '@/data/zodiac'
import type { CampaignConfig } from '@/data/campaigns'
import type { GameSearch, GameView } from '@/lib/game-state'
import { pairResult } from '@/lib/game-engine'
import { guardianNames } from '@/data/guardians'
import { GuardianStage } from './guardian-stage'
import { SignPicker } from './sign-picker'
import { CastInputs } from './casting-room'
import { CinemaEnding } from './cinema-ending'
import { Flight } from './rooftop-scene'

type Props = {
  view: GameView; cast: Cast; a?: Zodiac; b?: Zodiac; search: GameSearch; campaign: CampaignConfig
  soundEnabled: boolean; still: boolean; hidden: boolean; ready: boolean; named: boolean
  update: (patch: Partial<Cast>) => void; next: (film?: FilmId) => void; back: () => void
  jump: (chapter: StudioChapter, film?: FilmId) => void
  go: (view: GameView, patch?: Partial<GameSearch>, replace?: boolean) => void; selectRasi: (id: ZodiacId, partner: boolean) => void
  reveal: () => void; recast: () => void; help: () => void; resume?: () => void
}

const chapters = [
  { id: 'film', label: 'Film', icon: Film },
  { id: 'cast', label: 'Cast', icon: UsersRound },
  { id: 'rasis', label: 'Rasis', icon: Sparkles },
  { id: 'story', label: 'Story', icon: Clapperboard },
] as const
export type StudioChapter = typeof chapters[number]['id']

export function MovieStudio(props: Props) {
  const { view, cast, a, b, search, campaign, soundEnabled, still, hidden, ready, named, update, next, back, jump, go, selectRasi, reveal, recast, help, resume } = props
  const pickingFilm = view === 'intro' || view === 'casting'
  const [filmChoice, setFilmChoice] = useState<FilmId>()
  const filmId = pickingFilm ? filmChoice ?? cast.film : cast.film
  const film = films[filmId]
  const repicking = pickingFilm && Boolean(a && b && named)
  const firstArrival = view === 'arrival' && Boolean(a)
  const partnerPick = view === 'crush'
  const selectingRasi = view === 'pick' || partnerPick
  const meeting = view === 'meeting'
  const premiere = view === 'premiere'
  const ending = view === 'result' || view === 'share' || premiere
  const result = ending && !premiere && a && b ? pairResult(a.id, b.id) : undefined
  const showStage = !pickingFilm && view !== 'credits'
  const anonymous = ending && !search.take
  const chapter = pickingFilm ? 0 : view === 'credits' ? 1 : ending ? 3 : 2
  const [query, setQuery] = useState('')
  const studio = useRef<HTMLElement>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const movieIds = findFilms(query)
  const title = anonymous ? 'Cosmic Crush' : film.title
  const castLine = cast.name || cast.partnerName ? (cast.name || 'You') + ' × ' + (cast.partnerName || 'Your co-star') : ''
  const partner = meeting || ending ? b : undefined
  const completed = [Boolean(search.take), named, Boolean(a && b), view === 'share' && named]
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
    const container = studio.current
    if (!viewport || !container) return
    const compact = window.matchMedia('(max-width: 760px), (pointer: coarse) and (max-height: 550px)')
    let frame = 0
    const keepFocusedFieldVisible = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const field = document.activeElement
        const editing = compact.matches && Math.abs(viewport.scale - 1) < .01 && field instanceof HTMLInputElement &&
          container.contains(field) && ['text', 'search', 'number'].includes(field.type)
        // Leave the layout in place. Extra space after it lets the page scroll past the keyboard.
        const covered = editing ? Math.max(0, window.innerHeight - viewport.height) : 0
        container.style.setProperty('--keyboard-clearance', covered > 100 ? covered + 'px' : '0px')
        if (!editing) return
        const overlap = field.getBoundingClientRect().bottom + 16 - (viewport.offsetTop + viewport.height)
        if (overlap > 0) window.scrollBy(0, Math.ceil(overlap))
      })
    }
    viewport.addEventListener('resize', keepFocusedFieldVisible)
    container.addEventListener('focusin', keepFocusedFieldVisible)
    container.addEventListener('focusout', keepFocusedFieldVisible)
    return () => {
      cancelAnimationFrame(frame)
      viewport.removeEventListener('resize', keepFocusedFieldVisible)
      container.removeEventListener('focusin', keepFocusedFieldVisible)
      container.removeEventListener('focusout', keepFocusedFieldVisible)
      container.style.removeProperty('--keyboard-clearance')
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
  } else if (premiere || (view === 'share' && named)) {
    heading = 'Make it a Story'
    prompt = premiere ? 'Add your cast and both rasis to create a Story.' : 'A six-second vertical short with your cast and rasis.'
  } else if (ending) {
    heading = 'Your movie match'
  }

  return <section ref={studio} className="movie-studio" data-chapter={chapter} data-view={view} style={{ '--film-glow': film.color, '--film-tint': film.light } as CSSProperties}>
    <nav className="studio-chapters" aria-label="Story steps">
      {chapters.map(({id, label, icon: Icon}, i) => <button type="button" key={id}
        aria-current={chapter === i ? 'step' : undefined} data-done={completed[i]} onClick={() => {
          if (chapter === i && (id !== 'story' || view !== 'result')) return
          searchInput.current?.blur()
          jump(id, pickingFilm ? filmId : undefined)
        }}>
        {completed[i] && i !== chapter ? <Check size={15} aria-hidden="true"/> : <Icon size={15} aria-hidden="true"/>}
        {label}
      </button>)}
    </nav>
    {showStage ? <div className="studio-art studio-arena">
      <StudioGuardians key={`${view === 'pick' ? 'pick-' : ''}${a?.id ?? 'waiting'}-${partner?.id ?? ''}`} first={a} partner={partner}
        arrival={firstArrival || meeting} still={still} hidden={hidden} soundEnabled={soundEnabled}
        onSettled={ready ? firstArrival ? continueToPartner : meeting ? reveal : undefined : undefined}
        caption={<div className="arena-credit">
          {!anonymous && <img src={movieThumbnail(cast.film)} alt=""/>}
          <div><strong>{title}</strong>
            <span>{castLine || (anonymous ? 'Rasi Match' : film.year + ' · ' + film.genre)}</span>
          </div>
        </div>}/>
    </div> : <div className="studio-art">
      <div className="studio-poster">
        <div className="studio-film-image" key={filmId}>
          <img className="studio-key-art" src={movieArt(filmId)} alt={film.title + ' original illustrated movie poster'}/>
          {pickingFilm && <Flight/>}
        </div>
        <div className="studio-billing" key={title}>
          <span className="film-meta"><Film size={13}/><span>{film.year + ' · ' + film.genre}</span></span>
          <strong data-long={title.length > 26}>{title}</strong>
          {cast.name || cast.partnerName
            ? <p><span>{cast.name || 'You'}</span><Heart aria-hidden="true" size={12}/><span>{cast.partnerName || 'Your co-star'}</span></p>
            : film.song && <p>{film.song}</p>}
        </div>
      </div>
    </div>}
    <div className="studio-desk">
      <header className="studio-heading" key={heading}>
        <h1>{heading}</h1>
        {(!ending || premiere || view === 'share' && named) && <p>{prompt}</p>}
      </header>
      {chapter === 2 && <div className="rasi-leads" role="group" aria-label="Choose whose rasi to edit">
        <button type="button" aria-pressed={!partnerPick && !meeting} onClick={() => go('pick')}>
          <span>{cast.name || 'You'}</span><strong>{a?.englishName ?? 'Choose a rasi'}</strong>
        </button>
        <button type="button" aria-pressed={partnerPick || meeting} disabled={!a} onClick={() => go('crush')}>
          <span>{cast.partnerName || 'Co-star'}</span><strong>{b?.englishName ?? 'Choose a rasi'}</strong>
        </button>
      </div>}
      {pickingFilm && <div className="catalogue-search">
        <form className="movie-search" role="search" onSubmit={event => {
          event.preventDefault()
          searchInput.current?.blur()
        }}><Search size={18} aria-hidden="true"/><input ref={searchInput} type="search" aria-label="Search movies"
          autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} enterKeyHint="search"
          placeholder="Search films or songs" value={query} onChange={event => setQuery(event.target.value)}/>
          {query && <button type="button" aria-label="Clear search" onClick={() => {
            setQuery('')
            searchInput.current?.focus()
          }}><X size={17}/></button>}</form>
        <span role="status">{movieIds.length} {movieIds.length === 1 ? 'film' : 'films'}</span>
      </div>}
      <div className="studio-scroll" ref={panel}>
        <div className="studio-scene" key={view === 'intro' ? 'casting' : view}>
          {pickingFilm && (movieIds.length > 0
            ? <div className="movie-choices" role="group" aria-label="Choose a love movie">{movieIds.map(id => {
              const { title, year, song } = films[id]
              return <button type="button" key={id} aria-label={`${title} (${year})`} aria-pressed={id === filmId} onClick={() => {
                searchInput.current?.blur()
                setFilmChoice(id)
              }}>
                <span className="mini-poster"><img src={movieThumbnail(id)} alt="" loading="lazy" decoding="async"/>
                  <small>{year}</small>{id === filmId && <i><Check size={14}/></i>}</span>
                <strong>{title}</strong>{song && <span className="poster-track">{song}</span>}
              </button>
            })}</div>
            : <div className="catalogue-empty"><p>No films match “{query.trim()}”.</p><button type="button" className="studio-text" onClick={() => setQuery('')}>Show all films</button></div>)}
          {view === 'credits' && <CastInputs cast={cast} update={update} next={next}/>}
          {selectingRasi && <SignPicker selected={partnerPick ? search.b : search.a}
            label={partnerPick ? 'Choose co-star’s rasi' : 'Choose your rasi'} onSelect={id => selectRasi(id, partnerPick)}/>}
          {premiere && <div className="premiere-checklist">
            <button type="button" onClick={() => jump('cast')}><UsersRound size={19}/>
              <span><strong>Cast</strong>{named ? castLine : 'Add both names'}</span>
              {named ? <Check size={17}/> : <ArrowRight size={17}/>}
            </button>
            <button type="button" onClick={() => jump('rasis')}><Sparkles size={19}/>
              <span><strong>Rasis</strong>{a && b ? a.englishName + ' × ' + b.englishName : 'Choose both signs'}</span>
              {a && b ? <Check size={17}/> : <ArrowRight size={17}/>}
            </button>
            {named && a && b && <button className="studio-primary" type="button" onClick={() => go('share')}>Make our Story <ArrowRight size={17}/></button>}
          </div>}
          {a && b && result && <CinemaEnding view={view} a={a} b={b} cast={named ? cast : undefined} result={result}
            search={search} campaign={campaign} share={() => go('share')} recast={search.take ? () => jump('cast') : recast}/>}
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
      {partnerPick && b && <button className="studio-primary" type="button" onClick={() => go('meeting')}>Reveal match <Sparkles size={16}/></button>}
      {ending && !premiere && named && <button className="studio-secondary studio-recast" type="button" onClick={recast}><Shuffle size={16}/> Try another movie</button>}
      {!pickingFilm && <div className="studio-foot">
        <button type="button" onClick={back}><ArrowLeft size={14}/> Back</button>
        {selectingRasi && <button type="button" onClick={help}><span lang="ta">என் ராசி தெரியல</span></button>}
        {partnerPick && a && <button type="button" onClick={() => go('vibe')}>My love vibe</button>}
        {ending && !premiere && named && <button type="button" onClick={() => go('credits')}>Edit cast</button>}
        {ending && !premiere && <button type="button" onClick={() => go('pick')}>Change rasi</button>}
      </div>}
    </div>
  </section>
}

function StudioGuardians(props: ComponentProps<typeof GuardianStage>) {
  // Preserve the entrance for replay as the following step opens.
  const [arrival] = useState(props.arrival)
  return <GuardianStage {...props} arrival={arrival}/>
}

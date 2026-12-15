import { ArrowRight, Clapperboard, Film, Heart, Music2 } from 'lucide-react'
import { films } from '@/data/cinema'
import type { Cast } from '@/data/cinema'
import type { Zodiac } from '@/data/zodiac'
import type { CampaignConfig } from '@/data/campaigns'
import type { GameSearch, GameView } from '@/lib/game-state'
import type { pairResult } from '@/lib/game-engine'
import { StoryRelease } from './story-release'

type Props = {
  view: GameView; a: Zodiac; b: Zodiac; cast?: Cast; result: ReturnType<typeof pairResult>
  search: GameSearch; campaign: CampaignConfig; share: () => void; recast: () => void
}

export function CinemaEnding({ view, a, b, cast, result, search, campaign, share, recast }: Props) {
  if (view === 'share' && cast) {
    return <StoryRelease key={[cast.film, cast.name, cast.partnerName, a.id, b.id].join('|')}
      cast={cast} a={a} b={b} search={search} campaign={campaign}/>
  }

  const film = cast && films[cast.film]
  return <div className="studio-result">
    <section className="chemistry-ticket" aria-label="Movie match result">
      <div className="chemistry-top">
        <div><span>Game chemistry · just for fun</span><h2>{result.tier}</h2></div>
        <strong>{result.score}<small>%</small></strong>
      </div>
      <div className="chemistry-meter" aria-hidden="true"><i style={{ width: result.score + '%' }}/></div>
      <div className="chemistry-duo">
        <span><span aria-hidden="true">{a.glyph}</span> {a.englishName}</span><Heart size={13} aria-hidden="true"/>
        <span><span aria-hidden="true">{b.glyph}</span> {b.englishName}</span>
      </div>
      <p lang="ta">{result.punchline}</p>
    </section>
    {film?.song && <div className="result-song"><Music2 size={17}/><div><small>Film song</small><strong>{film.song}</strong></div></div>}
    {film
      ? <button className="studio-primary" type="button" onClick={share}><Clapperboard size={18}/> Make our Story <ArrowRight size={17}/></button>
      : <button className="studio-primary" type="button" onClick={recast}><Film size={17}/> Cast your version</button>}
  </div>
}

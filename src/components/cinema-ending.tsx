import { Camera, Film, Music2, Star } from 'lucide-react'
import { films } from '@/data/cinema'
import type { Cast } from '@/data/cinema'
import type { Zodiac } from '@/data/zodiac'
import type { CampaignConfig } from '@/data/campaigns'
import type { GameSearch, GameView } from '@/lib/game-state'
import type { pairResult } from '@/lib/game-engine'
import { StoryRelease } from './story-release'

type Props = {
  view:GameView; a:Zodiac; b:Zodiac; cast?:Cast; result:ReturnType<typeof pairResult>
  search:GameSearch; campaign:CampaignConfig; reveal:()=>void; share:()=>void; recast:()=>void
}
export function CinemaEnding({view,a,b,cast,result,search,campaign,reveal,share,recast}:Props) {
  if (view==='meeting') return <button className="studio-primary" type="button" onClick={reveal}>Reveal now <Star size={16}/></button>
  const film=cast && films[cast.film]
  return <>
    {view==='share'&&cast?<StoryRelease key={[cast.film,cast.name,cast.partnerName,a.id,b.id].join('|')} cast={cast} a={a} b={b} search={search} campaign={campaign}/>:
      <div className="studio-result"><h2>{result.tier}</h2><p lang="ta">{result.punchline}</p>
        {film?<>{film.song&&<div className="result-song"><Music2 size={15}/>{film.song}<span>· Film song</span></div>}
          <button className="studio-primary" type="button" onClick={share}><Camera size={18}/> Share our Story</button></>:
          <button className="studio-primary" type="button" onClick={recast}><Film size={17}/> Cast your version</button>}</div>}
  </>
}

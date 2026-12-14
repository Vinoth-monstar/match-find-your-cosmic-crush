import { createFileRoute, Link, stripSearchParams } from '@tanstack/react-router'
import { Game } from '@/components/game'
import { getCampaign } from '@/data/campaigns'
import { searchDefaults, validateGameSearch } from '@/lib/game-state'
import { Sparkles } from 'lucide-react'

export const Route = createFileRoute('/c/$creatorId')({
  validateSearch:validateGameSearch,
  search:{middlewares:[stripSearchParams(searchDefaults)]},
  component:CreatorGame,
})
function CreatorGame() {
  const {creatorId}=Route.useParams()
  const search=Route.useSearch()
  const navigate=Route.useNavigate()
  const campaign=getCampaign(creatorId)
  if(!campaign)return <main className="cosmos flex min-h-svh items-center justify-center p-6"><div className="glass-card w-full max-w-[440px] p-8 text-center"><Sparkles className="mx-auto mb-5 text-gold" size={34}/><p className="eyebrow mb-4">A LITTLE EARLY TO THE PARTY</p><h1 className="text-3xl tracking-tight">This collab isn’t live yet.</h1><p className="mt-4 text-sm leading-7 text-muted">The creator link hasn’t been configured or approved. You can still find your cosmic crush in the main game.</p><Link to="/" search={{...search,view:'',a:'',b:''}} className="primary mt-7">Play ராசி Match</Link></div></main>
  return <Game key={campaign.id} campaign={campaign} search={search} onChange={(next,replace=false)=>{void navigate({search:next,replace})}}/>
}

import { createFileRoute, stripSearchParams } from '@tanstack/react-router'
import { Game } from '@/components/game'
import { searchDefaults, validateGameSearch } from '@/lib/game-state'

export const Route = createFileRoute('/')({
  validateSearch: validateGameSearch,
  search: {middlewares:[stripSearchParams(searchDefaults)]},
  component: Home,
})
function Home() {
  const search=Route.useSearch()
  const navigate=Route.useNavigate()
  return <Game search={search} onChange={(next,replace=false)=>{void navigate({search:next,replace})}}/>
}

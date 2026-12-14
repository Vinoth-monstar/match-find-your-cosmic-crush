import { isZodiacId } from '@/data/zodiac'
import type { ZodiacId } from '@/data/zodiac'

export const views = ['intro','pick','vibe','deck','crush','result','share'] as const
export type GameView = typeof views[number]
export type GameSearch = { view: GameView | ''; a: ZodiacId | ''; b: ZodiacId | ''; deck: number; v: 'v1'; utm_source: string; utm_medium: string; utm_campaign: string }
export const searchDefaults: GameSearch = {view:'',a:'',b:'',deck:0,v:'v1',utm_source:'',utm_medium:'',utm_campaign:''}
const tag = (value: unknown) => typeof value === 'string' && /^[a-zA-Z0-9_-]{1,64}$/.test(value) ? value : ''
export function validateGameSearch(raw: Record<string,unknown>): GameSearch {
  const versionValid = raw.v === undefined || raw.v === 'v1'
  const a = versionValid && isZodiacId(raw.a) ? raw.a : ''
  const b = a && isZodiacId(raw.b) ? raw.b : ''
  let view: GameView | '' = typeof raw.view === 'string' && (views as readonly string[]).includes(raw.view) ? raw.view as GameView : ''
  if (['vibe','deck','crush','result','share'].includes(view) && !a) view = 'pick'
  if (view === 'result' && !b) view = a ? 'crush' : 'pick'
  return {view:view==='intro'?'':view,a:view==='intro'?'':a,b:view==='intro'?'':b,deck: raw.deck === 1 || raw.deck === '1' ? 1 : raw.deck === 2 || raw.deck === '2' ? 2 : 0,v:'v1',utm_source:tag(raw.utm_source),utm_medium:tag(raw.utm_medium),utm_campaign:tag(raw.utm_campaign)}
}
export function currentView(search: GameSearch): GameView { return search.view || (search.a ? search.b ? 'result' : 'vibe' : 'intro') }

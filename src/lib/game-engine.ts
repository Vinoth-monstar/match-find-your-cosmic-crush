import { zodiacIds } from '@/data/zodiac'
import type { ZodiacId } from '@/data/zodiac'

export function pairScore(a: ZodiacId, b: ZodiacId, version = 'v1'): number {
  const key = [a, b].sort().join('|') + '|' + version
  let hash = 2166136261
  for (let i = 0; i < key.length; i++) hash = Math.imul(hash ^ key.charCodeAt(i), 16777619)
  return 65 + ((hash >>> 0) % 35)
}
export function pairResult(a: ZodiacId, b: ZodiacId) {
  const score = pairScore(a,b)
  if (score>=90) return {score,tier:'Cosmic Duo',caption:'Same wavelength. Different playlists.',punchline:'ஒரே நேரத்துல ஒரே meme அனுப்புவீங்க. Wi-Fi இல்ல, இது fun vibe!',accent:'#E9C78D'}
  if (score>=80) return {score,tier:'Cute Chaos',caption:'A little chaos. A lot of cute.',punchline:'நீங்க ரெண்டு பேரும் சேர்ந்து plan பண்ணுவீங்க... ஆனா யாரும் first message பண்ண மாட்டீங்க!',accent:'#F472B6'}
  if (score>=70) return {score,tier:'Slow Burn',caption:'Good things take a few more texts.',punchline:'முதல்ல ஒரு Hi. அப்புறம் ஒரு meme. Coffee plan வரைக்கும் பொறுமையா போவோம்!',accent:'#C4A1F6'}
  return {score,tier:'Unexpected Plot Twist',caption:'Different genres. An interesting crossover.',punchline:'ஒருத்தருக்கு coffee, இன்னொருத்தருக்கு tea. Cafe-ல ரெண்டுமே கிடைக்குமே!',accent:'#F472B6'}
}
/** Read-only diagnostic for independent QA. No data is stored or generated remotely. */
export function inspectAllPairs() {
  return zodiacIds.flatMap(a=>zodiacIds.map(b=>({a,b,score:pairScore(a,b),symmetric:pairScore(a,b)===pairScore(b,a),valid:pairScore(a,b)>=65&&pairScore(a,b)<=99,tier:pairResult(a,b).tier})))
}

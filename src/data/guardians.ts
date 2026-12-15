import type { ZodiacId } from './zodiac'

export const guardianNames: Record<ZodiacId, string> = {
  mesham: 'The Ram', rishabam: 'The Bull', mithunam: 'The Twins',
  kadagam: 'The Crab', simmam: 'The Lion', kanni: 'The Maiden',
  thulam: 'The Scales', viruchigam: 'The Scorpion', dhanusu: 'The Archer',
  magaram: 'The Sea-Goat', kumbam: 'The Water Bearer', meenam: 'The Fish',
}

export const observatory = '/media/guardians/observatory.webp'
export const guardianArt = (id: ZodiacId) => `/media/guardians/${id}.webp`
export const guardianThumbnail = (id: ZodiacId) => `/media/guardians/thumbs/${id}.webp`
export const isPluralGuardian = (id: ZodiacId) => ['mithunam', 'thulam', 'meenam'].includes(id)
export const guardianCue = (id: ZodiacId) => `/media/guardians/cues/${id}.m4a`
export const guardianFilm = (id: ZodiacId, partner: boolean) =>
  `/media/guardians/${id}${partner ? '-partner' : ''}.mp4`

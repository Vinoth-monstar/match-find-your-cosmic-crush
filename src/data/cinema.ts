import { filmExpansion } from './cinema-expansion'
import { expandedFilmSongs } from './cinema-songs'

type Film = {
  title: string
  tamil: string
  year: number
  genre: string
  color: string
  light: string
  roles: readonly [string, string]
  line?: string
  aliases: readonly string[]
  song?: string
  singers?: string
  songReference?: string
  instagramAudio?: string
  scoreTitle?: string
  storyAudioStart?: number
}

const originalFilms = {
  alaipayuthey: {
    title: 'Alaipayuthey', tamil: 'அலைபாயுதே', year: 2000, genre: 'Chance encounters',
    color: '#146661', light: '#b9e6d9', roles: ['The dreamer', 'The charmer'],
    line: 'We keep finding each other.', aliases: ['alaipayuthe','alai payuthey','alaipaayuthey','pachai nirame'],
    scoreTitle: 'Platform at Dawn', song: 'Pachchai Nirame', singers: 'Hariharan, Clinton Cerejo',
    songReference: 'https://www.youtube.com/watch?v=xyjb_eINbbg',
  },
  kadhal: {
    title: 'Kadhal', tamil: 'காதல்', year: 2004, genre: 'First love',
    color: '#974722', light: '#ffdaac', roles: ['The letter writer', 'The mechanic'],
    line: 'You were my first love.', aliases: ['kaadhal','kathal','kaathal','unakkena iruppen'],
    scoreTitle: 'Folded Letter', song: 'Unakkena Iruppaen', singers: 'Haricharan',
    songReference: 'https://www.youtube.com/watch?v=hYqobd1hQws',
    instagramAudio: 'https://www.instagram.com/reels/audio/2222083328089629/',
  },
  uyire: {
    title: 'Uyire', tamil: 'உயிரே', year: 1998, genre: 'Longing',
    color: '#703d85', light: '#e5c5ff', roles: ['The voice on air', 'The midnight listener'],
    line: 'Even far away, it’s you.', aliases: ['uyirae','uyiray','dil se','poongaatrile','poongkaatrilae','poongatrile un swasathai'],
    scoreTitle: 'Midnight Signal', song: 'Poongatrile (From "Uyire")', singers: 'Unni Menon, Swarnalatha',
    songReference: 'https://music.apple.com/us/song/813911680',
    instagramAudio: 'https://www.instagram.com/reels/audio/369348550417787/',
    storyAudioStart: 59.25,
  },
  'ninety-six': {
    title: '96', tamil: '96', year: 2018, genre: 'Reunion',
    color: '#786026', light: '#ffe6aa', roles: ['The photographer', 'The old friend'],
    line: 'Our old story still feels new.', aliases: ['ninety six','96 movie','காதலே காதலே','kadhale kadhale'],
    song: 'Kaathalae Kaathalae (Version 1)', singers: 'Govind Vasantha, Chinmayi',
    songReference: 'https://music.apple.com/us/song/1425462089',
    instagramAudio: 'https://www.instagram.com/reels/audio/1109429705861605/',
  },
  vinnai: {
    title: 'Vinnaithaandi Varuvaayaa', tamil: 'விண்ணைத்தாண்டி வருவாயா', year: 2010, genre: 'Almost together',
    color: '#724255', light: '#f7c7dd', roles: ['The filmmaker', 'The quiet romantic'],
    line: 'Some goodbyes make us turn around.', aliases: ['vtv','vinnai thandi varuvaya','vinnathaandi varuvaayaa','ஹோசன்னா'],
    song: 'Hosanna', singers: 'Vijay Prakash, Suzanne D’Mello, Blaaze',
    songReference: 'https://music.apple.com/us/music-video/hosanna-from-vinnathaandi-varuvaayaa/1189172177',
  },
  okkanmani: {
    title: 'OK Kanmani', tamil: 'ஓ காதல் கண்மணி', year: 2015, genre: 'City romance',
    color: '#704b73', light: '#ffd3ba', roles: ['The designer', 'The architect'],
    line: 'The city feels different with you in it.', aliases: ['o kadhal kanmani','mental manathil'],
    song: 'Mental Manadhil', singers: 'A. R. Rahman, Jonita Gandhi',
    songReference: 'https://music.apple.com/us/album/mental-manadhil-from-o-kadhal-kanmani-single/975869247',
  },
  minnale: {
    title: 'Minnale', tamil: 'மின்னலே', year: 2001, genre: 'Instant spark',
    color: '#414f7b', light: '#ffdec5', roles: ['The chance encounter', 'The hopeless romantic'],
    line: 'That first look did all the talking.', aliases: ['minnalae','minnaley','vaseegaraa','வசீகரா'],
    song: 'Vaseegara', singers: 'Bombay Jayashri',
    songReference: 'https://music.apple.com/us/song/1564309757',
  },
  vaaranam: {
    title: 'Vaaranam Aayiram', tamil: 'வாரணம் ஆயிரம்', year: 2008, genre: 'Love at first sight',
    color: '#48706b', light: '#f2d2a4', roles: ['The traveller', 'The stranger on the train'],
    line: 'One seat away from a different life.', aliases: ['varanam ayiram','vaaranam ayiram','nenjukul peidhidum','nenjukkul peithidum'],
    song: 'Nenjukkul Peidhidum', singers: 'Hariharan, Devan Ekambaram, V. V. Prassanna',
    songReference: 'https://music.apple.com/us/song/293940095',
    instagramAudio: 'https://www.instagram.com/reels/audio/184209328805760/',
  },
  sillunu: {
    title: 'Sillunu Oru Kaadhal', tamil: 'சில்லுனு ஒரு காதல்', year: 2006, genre: 'Bittersweet memories',
    color: '#62537d', light: '#e7d3ff', roles: ['The journal keeper', 'The second chance'],
    line: 'Old pages can still make us smile.', aliases: ['sillunu oru kadhal','jillunu oru kadhal','munbaevaa','முன்பே வா'],
    song: 'Munbe Vaa', singers: 'Shreya Ghoshal, Naresh Iyer',
    songReference: 'https://music.apple.com/us/song/1706006701',
  },
  rajarani: {
    title: 'Raja Rani', tamil: 'ராஜா ராணி', year: 2013, genre: 'A second chance',
    color: '#285d5e', light: '#fbe0ab', roles: ['The keeper of memories', 'The new beginning'],
    line: 'There’s room for one more love story.', aliases: ['rajarani','imayae imayae','இமையே இமையே'],
    song: 'Imaye Imaye', singers: 'G. V. Prakash Kumar, Shakthisree Gopalan',
    songReference: 'https://www.youtube.com/watch?v=d38xWWg62LY',
    instagramAudio: 'https://www.instagram.com/reels/audio/995379967575685/',
  },
  thiruchitrambalam: {
    title: 'Thiruchitrambalam', tamil: 'திருச்சிற்றம்பலம்', year: 2022, genre: 'Friends to lovers',
    color: '#96546a', light: '#ffd6dc', roles: ['The neighbour', 'The childhood friend'],
    line: 'Some love stories start next door.', aliases: ['thiruchitrambalam','tiruchitrambalam','megam karukatha','மேகம் கருக்காதா'],
    song: 'Megham Karukatha', singers: 'Dhanush, Anirudh Ravichander',
    songReference: 'https://www.youtube.com/watch?v=zYc83YbeU-U',
    instagramAudio: 'https://www.instagram.com/reels/audio/435429331792665/',
  },
  bombay: {
    title: 'Bombay', tamil: 'பம்பாய்', year: 1995, genre: 'Love across distance',
    color: '#2d666c', light: '#c5e9dc', roles: ['The traveller', 'The one who waits'],
    line: 'I’d still cross the distance for you.', aliases: ['bombai','mumbai','உயிரே உயிரே','uyirae uyirae'],
    song: 'Uyire Uyire (From "Bombay")', singers: 'Hariharan, K. S. Chithra',
    songReference: 'https://music.apple.com/us/song/1729675520',
  },
} satisfies Record<string, Film>

export type FilmId = keyof typeof originalFilms | keyof typeof filmExpansion
export const films: Readonly<Record<FilmId, Film>> = {
  ...originalFilms,
  ...Object.fromEntries<Film>((Object.keys(filmExpansion) as (keyof typeof filmExpansion)[]).map(id => [id, {
    color: '#703d59',
    light: '#f2d3c5',
    roles: ['First lead', 'Second lead'],
    aliases: [],
    ...filmExpansion[id],
    ...expandedFilmSongs[id],
  }])) as Record<keyof typeof filmExpansion, Film>,
}

const filmIds = Object.keys(films) as FilmId[]
type LicensedCue = {
  title: string
  artist: string
  source: string
  license: string
  file: string
}
export const alternateCues: Partial<Record<FilmId, LicensedCue>> = {
  uyire: {
    title: 'Confessions',
    artist: 'Scott Buckley',
    source: 'https://www.scottbuckley.com.au/library/confessions/',
    license: 'https://creativecommons.org/licenses/by/4.0/',
    file: '/media/cinema/scores/uyire-confessions.m4a',
  },
}
export type Gender = '' | 'woman' | 'man' | 'open'
export type Cast = {
  film: FilmId
  role: 0 | 1
  name: string
  partnerName: string
  gender: Gender
  partnerGender: Gender
  birthday: string
  partnerBirthday: string
}
export const emptyCast: Cast = {film:'alaipayuthey', role:0, name:'', partnerName:'', gender:'open', partnerGender:'open', birthday:'', partnerBirthday:''}
export const movieArt = (film: FilmId) => '/media/cinema/' + film + '.webp'
export const movieThumbnail = (film: FilmId) => '/media/cinema/thumbs/' + film + '.webp'
export const castPortrait = (film: FilmId, gender: Gender) =>
  Object.hasOwn(originalFilms, film) && (gender === 'man' || gender === 'woman')
    ? '/media/cinema/' + film + '-' + gender + '.webp' : undefined
export const screenCredit = (gender: Gender) => gender === 'man' ? 'Hero' : gender === 'woman' ? 'Heroine' : 'Lead'
export const suggestedGender = (gender: Gender): Gender => gender === 'man' ? 'woman' : gender === 'woman' ? 'man' : gender
export const castReady = (cast: Cast) => Boolean(cast.name.trim() && cast.partnerName.trim() && cast.gender && cast.partnerGender)
export function birthdayLabel(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return ''
  const parsed = new Date(date + 'T12:00:00Z')
  return Number.isNaN(parsed.valueOf()) ? '' : new Intl.DateTimeFormat('en-GB', {day:'numeric', month:'short', timeZone:'UTC'}).format(parsed)
}
export function readCast(key: string): Cast {
  try {
    const raw = JSON.parse(sessionStorage.getItem(key) || 'null') as Partial<Cast> | null
    if (!raw || typeof raw.film !== 'string') return {...emptyCast}
    const previous:Record<string, FilmId> = {monsoon:'alaipayuthey', encore:'kadhal', local:'uyire'}
    const film = Object.hasOwn(films,raw.film) ? raw.film : Object.hasOwn(previous,raw.film) ? previous[raw.film] : undefined
    if (!film) return {...emptyCast}
    const text = (value: unknown, max: number) => typeof value === 'string' ? value.slice(0,max) : ''
    const gender = (value: unknown): Gender => value === 'woman' || value === 'man' || value === 'open' ? value : ''
    return {film, role:raw.role === 1 ? 1 : 0, name:text(raw.name,30), partnerName:text(raw.partnerName,30),
      gender:gender(raw.gender), partnerGender:gender(raw.partnerGender), birthday:text(raw.birthday,10), partnerBirthday:text(raw.partnerBirthday,10)}
  } catch { return {...emptyCast} }
}

const normalizeTitle = (value: string) => value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '')
const searchableFilms = filmIds.map(id => {
  const { title, tamil, year, aliases, song, singers } = films[id]
  const titles = [title, tamil, ...aliases].map(normalizeTitle)
  const names = [...titles, normalizeTitle(song ?? ''), normalizeTitle(singers ?? '')]
  return { id, year: String(year), titles, names }
})

export function findFilms(query: string): FilmId[] {
  const year = query.match(/\b(?:19|20)\d{2}\b/)?.[0]
  const term = normalizeTitle(year ? query.replace(year, '') : query)
  if (!year && !term) return filmIds

  const exact: FilmId[] = []
  const partial: FilmId[] = []
  for (const film of searchableFilms) {
    if (year && film.year !== year) continue
    if (film.titles.includes(term)) exact.push(film.id)
    else if (film.names.some(name => name.includes(term))) partial.push(film.id)
  }
  return [...exact, ...partial]
}

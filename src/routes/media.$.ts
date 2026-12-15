import { createFileRoute } from '@tanstack/react-router'
import { films } from '@/data/cinema'

const publicMedia = 'https://cdn.jsdelivr.net/gh/Vinoth-monstar/match-find-your-cosmic-crush@1de13246ef000c26f4cdc2511df5bb0a3ad720d4/public/media/'
const filmRecordings = 'cinema/soundtracks/'
const mediaPath = /^(?:(?:cinema|guardians)\/(?:(?:thumbs|scores|cues)\/)?)?[a-z0-9-]+\.(?:webp|mp4|m4a|mp3)$/

export const Route = createFileRoute('/media/$')({
  server: {
    handlers: {
      GET: async ({ params }) => {
        // Git builds serve public/media directly. MonstarX Git sync only brings in text files.
        const path = params._splat ?? ''
        if (path.startsWith(filmRecordings)) {
          const match = /^([a-z0-9-]+)\.m4a$/.exec(path.slice(filmRecordings.length))
          if (!match || !Object.hasOwn(films, match[1])) return new Response(null, { status: 404 })
          const { storage } = await import('@/lib/storage')
          const key = 'public/media/' + path
          if (!storage.publicUrl(key).startsWith('https://')) return new Response(null, { status: 404 })
          const audio = await storage.get(key)
          if (!audio) return new Response(null, { status: 404 })
          return new Response(audio.body, {
            headers: { 'Content-Type': 'audio/mp4', 'Cache-Control': 'public, max-age=900' },
          })
        }
        if (!mediaPath.test(path)) return new Response(null, { status: 404 })
        return Response.redirect(publicMedia + path, 302)
      },
    },
  },
})

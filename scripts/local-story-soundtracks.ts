import { createReadStream } from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

export function localStorySoundtracks(): Plugin {
  return {
    name: 'local-story-soundtracks',
    apply: 'serve',
    configureServer(server) {
      const directory = path.join(server.config.root, '.local', 'story-soundtracks')
      server.middlewares.use('/media/cinema/soundtracks', (request, response, next) => {
        const cue = /^\/([a-z0-9-]+\.m4a)$/.exec(request.url ?? '')?.[1]
        if (request.method !== 'GET' || !cue) return next()

        const audio = createReadStream(path.join(directory, cue))
        audio.once('open', () => {
          response.setHeader('Content-Type', 'audio/mp4')
          response.setHeader('Cache-Control', 'no-store')
          audio.pipe(response)
        })
        audio.once('error', () => {
          if (response.headersSent) response.destroy()
          else {
            response.statusCode = 404
            response.end()
          }
        })
        response.once('close', () => audio.destroy())
      })
    },
  }
}

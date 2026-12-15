import { createContext, useCallback, useContext, useRef } from 'react'
import type { SyntheticEvent } from 'react'

export type PlaybackKind = 'scene' | 'preview'
type PlaybackChange = (element: HTMLMediaElement, kind: PlaybackKind, audible: boolean) => void
export const ForegroundAudio = createContext<PlaybackChange>(() => {})

export function useForegroundAudio<Element extends HTMLMediaElement>(kind: PlaybackKind) {
  const report = useContext(ForegroundAudio)
  const media = useRef<Element | null>(null)
  const ref = useCallback((element: Element | null) => {
    const previous = media.current
    media.current = element
    if (previous && previous !== element) {
      previous.pause()
      report(previous, kind, false)
    }
  }, [kind, report])

  function sync({currentTarget: element}: SyntheticEvent<Element>) {
    report(element, kind, !element.paused && !element.ended && !element.muted &&
      !element.error && element.volume > 0)
  }

  return {media, bindings: {
    ref, onPlay: sync, onPlaying: sync, onPause: sync, onEnded: sync,
    onVolumeChange: sync, onError: sync, onEmptied: sync,
  }}
}

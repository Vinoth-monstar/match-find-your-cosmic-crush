import { useCallback, useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX, Volume1 } from 'lucide-react'

type SoundtrackProps = {
  enabled: boolean
  paused: boolean
  onEnabledChange: (enabled: boolean) => void
}

export function Soundtrack({ enabled, paused, onEnabledChange }: SoundtrackProps) {
  const audio = useRef<HTMLAudioElement>(null)
  const [failed, setFailed] = useState(false)

  const playMusic = useCallback((player: HTMLAudioElement) => {
    if (!player.paused) return
    player.volume = 0.42
    void player.play().catch((error: unknown) => {
      if (player !== audio.current || (error instanceof DOMException && error.name === 'AbortError')) return
      onEnabledChange(false)
      setFailed(true)
    })
  }, [onEnabledChange])

  useEffect(() => {
    const player = audio.current
    return () => player?.pause()
  }, [])

  useEffect(() => {
    const player = audio.current
    if (!player) return
    if (enabled && !paused && !document.hidden) playMusic(player)
    else player.pause()
  }, [enabled, paused, playMusic])

  function toggle() {
    const player = audio.current
    if (!player) return
    setFailed(false)
    onEnabledChange(!enabled)
    if (enabled) player.pause()
    else if (!paused && !document.hidden) playMusic(player)
  }

  return <>
    <audio ref={audio} src="/media/rooftop-radio.mp3" loop preload="none" />
    <button type="button" className="radio-control" data-sound={enabled?'off':'on'} onClick={toggle} aria-pressed={enabled}
      aria-label={enabled ? 'Turn sound off' : 'Turn sound on'}>
      {enabled ? (paused ? <Volume1 size={15}/> : <Volume2 size={15}/>) : <VolumeX size={15}/>}
      {failed ? 'Retry sound' : enabled ? (paused ? 'Sound paused' : 'Sound on') : 'Sound off'}
    </button>
  </>
}

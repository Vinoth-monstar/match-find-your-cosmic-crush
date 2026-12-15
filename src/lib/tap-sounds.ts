import { useCallback, useEffect, useRef } from 'react'
export type TapCue = 'tap' | 'confirm' | 'reveal'

export function useTapSounds() {
  const context = useRef<AudioContext | null>(null)
  useEffect(() => () => { void context.current?.close(); context.current = null }, [])
  return useCallback((cue: TapCue) => {
    if (typeof AudioContext === 'undefined' || document.hidden) return
    try {
      const audio = context.current ?? (context.current = new AudioContext())
      if (audio.state === 'suspended') void audio.resume().catch(() => {})
      const pitches = cue === 'reveal' ? [523.25,659.25,783.99] : cue === 'confirm' ? [523.25,698.46] : [610]
      pitches.forEach((pitch, i) => {
        const t = audio.currentTime + i*.067, length = cue === 'tap' ? .065 : .15
        const tone = audio.createOscillator(), gain = audio.createGain()
        tone.type = 'sine'
        tone.frequency.setValueAtTime(pitch,t)
        tone.frequency.exponentialRampToValueAtTime(pitch*(cue === 'tap' ? .68 : 1.005),t+length)
        gain.gain.setValueAtTime(.0001,t)
        gain.gain.exponentialRampToValueAtTime(.08,t+.006)
        gain.gain.exponentialRampToValueAtTime(.0001,t+length)
        tone.connect(gain); gain.connect(audio.destination)
        tone.start(t); tone.stop(t+length+.01)
        tone.onended = () => {tone.disconnect(); gain.disconnect()}
      })
    } catch { /* Sound is optional on devices with restricted audio playback. */ }
  }, [])
}

import { useEffect, useRef, useState } from 'react'
import { Download, FileMusic, Play } from 'lucide-react'
import { loadStoryAudio, saveStoryAudio } from '@/lib/saved-story-audio'
import type { StoryAudio } from '@/lib/saved-story-audio'

type FileSelection = { file: File; start?: number }
type Selection = FileSelection | StoryAudio
type Render = { video: Blob; selection: Selection; audio?: StoryAudio; clip?: Blob; error?: string }
type Props = {
  filmTitle: string
  video?: Blob
  presetKey?: string
  suggestedStart?: number
  onPreview: (clip: Blob) => void
  onDownload: (clip: Blob) => void
}

export function StoryFileAudio({filmTitle,video,presetKey,suggestedStart=0,onPreview,onDownload}: Props) {
  const input = useRef<HTMLInputElement>(null)
  const [fileSelection, setFileSelection] = useState<FileSelection>()
  const [savedAudio, setSavedAudio] = useState<StoryAudio>()
  const [loadingSaved, setLoadingSaved] = useState(Boolean(presetKey))
  const [saving, setSaving] = useState(false)
  const [storageMessage, setStorageMessage] = useState('')
  const [draftStart, setDraftStart] = useState<string>()
  const [render, setRender] = useState<Render>()
  const selection = fileSelection ?? savedAudio
  const current = render?.selection === selection && render?.video === video ? render : undefined
  const startTime = draftStart ?? String(fileSelection?.start ?? current?.audio?.start ?? suggestedStart)
  const timingChanged = draftStart !== undefined &&
    (!draftStart.trim() || Number(draftStart) !== (fileSelection?.start ?? current?.audio?.start))

  useEffect(() => {
    if (!presetKey) return
    let active = true
    void loadStoryAudio(presetKey)
      .then(audio => { if (active) setSavedAudio(audio) })
      .catch(() => { if (active) setStorageMessage('Saved audio is unavailable in this browser.') })
      .finally(() => { if (active) setLoadingSaved(false) })
    return () => { active = false }
  }, [presetKey])

  useEffect(() => {
    if (!video || !selection) return
    const abort = new AbortController()
    async function renderAudio(base: Blob, cue: Selection) {
      try {
        const {addStoryScore} = await import('@/lib/story-audio')
        let audio: StoryAudio
        if ('file' in cue) {
          const {prepareStoryAudio} = await import('@/lib/story-audio')
          abort.signal.throwIfAborted()
          audio = await prepareStoryAudio(cue.file, cue.start, suggestedStart, abort.signal)
        } else {
          audio = cue
        }
        abort.signal.throwIfAborted()
        const clip = await addStoryScore(base, audio.soundtrack)
        if (!abort.signal.aborted) setRender({video:base,selection:cue,clip,audio})
      } catch (failure) {
        if (!abort.signal.aborted) setRender({
          video:base,selection:cue,
          error:failure instanceof Error && failure.name==='Error'
            ? failure.message
            : 'Could not read audio from this file. Try an MP3, WAV or an MP4 with AAC audio.',
        })
      }
    }
    void renderAudio(video,selection)
    return () => abort.abort()
  }, [video,selection,suggestedStart])

  async function updateSavedAudio(audio?: StoryAudio) {
    if (!presetKey) return
    setSaving(true)
    setStorageMessage('')
    try {
      await saveStoryAudio(presetKey, audio)
      setSavedAudio(audio)
      setFileSelection(undefined)
      setDraftStart(undefined)
      if (audio && current?.clip) setRender({...current, selection:audio})
      setStorageMessage(audio ? `Saved for future ${filmTitle} shorts in this browser.` : 'Saved audio removed.')
    } catch {
      setStorageMessage('Could not update saved audio. Try again.')
    } finally {
      setSaving(false)
    }
  }

  return <section className="file-soundtrack" aria-label="Audio embedded in your short">
    <div className="file-soundtrack-heading">
      <FileMusic size={19}/>
      <div>
        <strong>{savedAudio && !fileSelection ? 'Saved soundtrack' : 'Use your own audio'}</strong>
        <span>{savedAudio && !fileSelection ? `Used automatically for ${filmTitle} shorts.`
          : presetKey ? `Save a six-second excerpt for future ${filmTitle} shorts.`
            : 'Choose an audio file or a video with sound.'}</span>
      </div>
      <input ref={input} type="file" accept="audio/*,video/*,.m4a,.aac,.flac,.mov,.webm" hidden aria-label="Soundtrack file"
        onChange={event => {
          const file = event.currentTarget.files?.[0]
          event.currentTarget.value = ''
          if (!file) return
          setDraftStart(undefined)
          setStorageMessage('')
          setFileSelection({file})
        }}/>
      <button type="button" className="film-audio-link" disabled={loadingSaved||saving} onClick={()=>input.current?.click()}>{selection?'Replace file':'Choose file'}</button>
    </div>
    {loadingSaved&&<p className="studio-hint" role="status">Checking for saved audio…</p>}
    {selection&&<>
      <p className="file-soundtrack-name">{fileSelection?.file.name ?? savedAudio?.filename}</p>
      {fileSelection&&<form className="file-soundtrack-timing" onSubmit={event=>{
        event.preventDefault()
        const start = Number(startTime)
        if (startTime.trim() && Number.isFinite(start) && start>=0) {
          setDraftStart(undefined)
          setFileSelection({...fileSelection,start})
        }
      }}>
        <label htmlFor="story-audio-start">Start (seconds)</label>
        <input id="story-audio-start" type="number" inputMode="decimal" enterKeyHint="done" min="0" step="any" required disabled={saving} value={startTime} onChange={event=>setDraftStart(event.target.value)}/>
        <button type="submit" disabled={saving||!timingChanged||!startTime.trim()}>Apply timing</button>
      </form>}
      {!current&&<p className="studio-hint" role="status">{video?'Adding the selected audio…':'Preparing the video…'}</p>}
      {current?.error&&<p className="studio-hint" role="alert">{current.error}</p>}
      {current?.clip&&<div className="story-main-actions">
        <button type="button" className="story-listen" disabled={timingChanged} onClick={()=>onPreview(current.clip!)}><Play size={15}/> Preview with audio</button>
        <button type="button" className="studio-primary" disabled={timingChanged} onClick={()=>onDownload(current.clip!)}><Download size={15}/> Download with audio</button>
      </div>}
      {presetKey&&<div className="film-song-tools">
        {fileSelection && current?.audio && <button type="button" disabled={timingChanged||saving} onClick={()=>void updateSavedAudio(current.audio)}>Save for future {filmTitle} shorts</button>}
        {savedAudio && (fileSelection
          ? <button type="button" disabled={saving} onClick={()=>{setFileSelection(undefined);setDraftStart(undefined)}}>Use saved audio</button>
          : <button type="button" disabled={saving} onClick={()=>void updateSavedAudio()}>Remove saved audio</button>)}
      </div>}
    </>}
    {storageMessage&&<p className="studio-hint" role="status">{storageMessage}</p>}
  </section>
}

import type { StoryAudio } from './saved-story-audio'

type StoryAudioRuntime = {
  addStoryScore(video: Blob, score: Blob, credit?: string): Promise<Blob>
  prepareStoryAudio(file: File, start: number | undefined, suggestedStart: number, signal: AbortSignal): Promise<StoryAudio>
}

function loadStoryAudio(): Promise<StoryAudioRuntime> {
  const runtimeUrl = new URL('/workers/story-audio.js', window.location.origin).href
  return import(/* @vite-ignore */ runtimeUrl)
}

export async function addStoryScore(video: Blob, score: Blob, credit?: string): Promise<Blob> {
  const runtime = await loadStoryAudio()
  return runtime.addStoryScore(video, score, credit)
}

export async function prepareStoryAudio(file: File, start: number | undefined, suggestedStart: number, signal: AbortSignal): Promise<StoryAudio> {
  const runtime = await loadStoryAudio()
  return runtime.prepareStoryAudio(file, start, suggestedStart, signal)
}

import {
  ALL_FORMATS, AudioBufferSink, AudioBufferSource, BlobSource, BufferTarget,
  canEncodeAudio, Input, Mp4OutputFormat, Output,
} from 'mediabunny'
import type { StoryAudio } from './saved-story-audio'

const SAMPLE_RATE = 48000
const DURATION = 6
const CHANNELS = 2

async function readExcerpt(file: File, start: number | undefined, suggestedStart: number, signal: AbortSignal) {
  const input = new Input({formats: ALL_FORMATS, source: new BlobSource(file)})
  const dispose = () => input.dispose()
  signal.addEventListener('abort', dispose, {once:true})
  try {
    signal.throwIfAborted()
    const track = await input.getPrimaryAudioTrack()
    if (!track) throw new Error('This file has no audio track.')
    const firstTimestamp = await track.getFirstTimestampOrNull()
    if (firstTimestamp === null) throw new Error('This file has no playable audio.')
    const trackStart = Math.max(0, firstTimestamp)
    if (start === undefined && suggestedStart > 0) {
      const end = await track.getDurationFromMetadata() ?? await track.computeDuration()
      start = end - trackStart >= suggestedStart + DURATION ? suggestedStart : 0
    }
    start ??= 0
    const cueStart = trackStart + start
    const timing = new OfflineAudioContext(CHANNELS, SAMPLE_RATE * DURATION, SAMPLE_RATE)
    let hasSamples = false
    if (await track.canDecode()) {
      const sink = new AudioBufferSink(track)
      const from = Math.max(firstTimestamp, cueStart - 0.25)
      for await (const {buffer, timestamp} of sink.buffers(from, cueStart + DURATION)) {
        signal.throwIfAborted()
        const skip = Math.max(0, cueStart - timestamp)
        const begin = Math.max(0, timestamp - cueStart)
        const length = Math.min(buffer.duration - skip, DURATION - begin)
        if (length <= 0) continue
        const source = timing.createBufferSource()
        source.buffer = buffer
        source.connect(timing.destination)
        source.start(begin, skip, length)
        hasSamples = true
      }
    } else {
      // Some browsers can decode these files with Web Audio even when WebCodecs cannot.
      if (file.size > 32 * 1024 * 1024) throw new Error('This format needs a smaller file on this browser. Try an MP3 or WAV.')
      const buffer = await timing.decodeAudioData(await file.arrayBuffer()).catch(() => {
        throw new Error('This audio format could not be decoded. Try an MP3, WAV or an MP4 with AAC audio.')
      })
      if (start < buffer.duration) {
        const source = timing.createBufferSource()
        source.buffer = buffer
        source.connect(timing.destination)
        source.start(0, start, Math.min(DURATION, buffer.duration - start))
        hasSamples = true
      }
    }
    signal.throwIfAborted()
    if (!hasSamples) throw new Error('No audio at that start time. Choose an earlier time.')
    return { excerpt: await timing.startRendering(), start }
  } finally {
    signal.removeEventListener('abort', dispose)
    input.dispose()
  }
}

export async function prepareStoryAudio(file: File, start: number | undefined, suggestedStart: number, signal: AbortSignal): Promise<StoryAudio> {
  const timing = await readExcerpt(file, start, suggestedStart, signal)
  signal.throwIfAborted()
  if (!(await canEncodeAudio('aac',{numberOfChannels:CHANNELS,sampleRate:SAMPLE_RATE,bitrate:160000}))) {
    const {registerAacEncoder} = await import('@mediabunny/aac-encoder')
    registerAacEncoder()
  }
  signal.throwIfAborted()
  const soundtrack = new AudioBufferSource({codec:'aac',bitrate:160000})
  const target = new BufferTarget()
  const output = new Output({format:new Mp4OutputFormat(),target})
  output.addAudioTrack(soundtrack)
  await output.start()
  try {
    await soundtrack.add(timing.excerpt)
    signal.throwIfAborted()
    soundtrack.close()
    await output.finalize()
  } catch (error) {
    await output.cancel()
    throw error
  }
  signal.throwIfAborted()
  if (!target.buffer) throw new Error('The selected audio could not be encoded.')
  return { soundtrack: new Blob([target.buffer],{type:'audio/mp4'}), filename: file.name, start: timing.start }
}

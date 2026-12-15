// Browser-only Story audio runtime. MonstarX manages package.json, so use pinned browser modules.
import {
  ALL_FORMATS, AudioBufferSink, AudioBufferSource, BlobSource, BufferTarget, canEncodeAudio,
  EncodedAudioPacketSource, EncodedPacketSink, EncodedVideoPacketSource, Input,
  MP4, Mp4OutputFormat, Output,
} from 'https://esm.sh/mediabunny@1.66.7'

/** Copy the encoded H.264 and AAC packets into one MP4 without re-encoding on the phone. */
export async function addStoryScore(video, score, credit) {
  const picture=new Input({formats:[MP4],source:new BlobSource(video)})
  const music=new Input({formats:[MP4],source:new BlobSource(score)})
  try {
    const [videoTrack,audioTrack]=await Promise.all([picture.getPrimaryVideoTrack(),music.getPrimaryAudioTrack()])
    if (!videoTrack || !audioTrack) throw new Error('Missing picture or soundtrack.')
    const [videoConfig,audioConfig]=await Promise.all([videoTrack.getDecoderConfig(),audioTrack.getDecoderConfig()])
    if (!videoConfig || !audioConfig) throw new Error('Invalid Story media.')
    const target=new BufferTarget()
    const output=new Output({format:new Mp4OutputFormat({fastStart:'in-memory'}),target})
    const pictures=new EncodedVideoPacketSource('avc')
    const sound=new EncodedAudioPacketSource('aac')
    output.addVideoTrack(pictures)
    output.addAudioTrack(sound)
    if (credit) output.setMetadataTags({comment:credit})
    await output.start()
    const copyVideo=async()=>{
      for await(const packet of new EncodedPacketSink(videoTrack).packets()) {
        await pictures.add(packet,{decoderConfig:videoConfig})
      }
      pictures.close()
    }
    const copyAudio=async()=>{
      for await(const packet of new EncodedPacketSink(audioTrack).packets()) {
        if (packet.timestamp+packet.duration<=0) continue // AAC encoder priming
        await sound.add(packet,{decoderConfig:audioConfig})
      }
      sound.close()
    }
    await Promise.all([copyVideo(),copyAudio()])
    await output.finalize()
    if (!target.buffer) throw new Error('Could not finish the Story with music.')
    return new Blob([target.buffer],{type:'video/mp4'})
  } finally {
    picture.dispose()
    music.dispose()
  }
}

const SAMPLE_RATE = 48000
const DURATION = 6
const CHANNELS = 2

async function readExcerpt(file, start, suggestedStart, signal) {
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

export async function prepareStoryAudio(file, start, suggestedStart, signal) {
  const timing = await readExcerpt(file, start, suggestedStart, signal)
  signal.throwIfAborted()
  if (!(await canEncodeAudio('aac',{numberOfChannels:CHANNELS,sampleRate:SAMPLE_RATE,bitrate:160000}))) {
    const {registerAacEncoder} = await import('https://esm.sh/@mediabunny/aac-encoder@1.66.7?deps=mediabunny@1.66.7')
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

import {
  BlobSource, BufferTarget, EncodedAudioPacketSource, EncodedPacketSink,
  EncodedVideoPacketSource, Input, MP4, Mp4OutputFormat, Output,
} from 'mediabunny'

/** Copy the encoded H.264 and AAC packets into one MP4 without re-encoding on the phone. */
export async function addStoryScore(video:Blob, score:Blob, credit?:string):Promise<Blob> {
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

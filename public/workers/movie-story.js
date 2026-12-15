// Classic worker: the encoder's browser distribution exposes HME through importScripts.
self.onmessage = async ({data}) => {
  let encoder, poster, art
  try {
    importScripts(data.encoderUrl)
    const width=720, height=1280, fps=18, frames=6*fps
    const canvas = new OffscreenCanvas(width,height)
    const ctx = canvas.getContext('2d',{willReadFrequently:true})
    if (!ctx) throw new Error('Canvas unavailable')
    poster=await createImageBitmap(data.poster)
    art=await createImageBitmap(data.art)
    encoder=await self.HME.createH264MP4Encoder()
    encoder.width=width
    encoder.height=height
    encoder.frameRate=fps
    encoder.speed=7
    encoder.kbps=3200
    encoder.initialize()
    const shade=ctx.createLinearGradient(0,height*.46,0,height)
    shade.addColorStop(0,'#1e152000')
    shade.addColorStop(1,'#1e1520f0')
    for (let frame=0;frame<frames;frame++) {
      const time=frame/fps
      const fade=Math.min(1,Math.max(0,(time-2)/.85))
      if (fade<1) {
        const scale=Math.max(width/art.width,height/art.height)*(1+.022*time)
        const w=art.width*scale, h=art.height*scale
        ctx.drawImage(art,(width-w)/2,(height-h)*.34,w,h)
        ctx.fillStyle=shade
        ctx.fillRect(0,0,width,height)
        ctx.textAlign='center'
        ctx.fillStyle='#fff5df'
        ctx.font='italic 82px Georgia, serif'
        ctx.fillText(data.title,width/2,height*.77,width-48)
        ctx.font='34px sans-serif'
        ctx.fillText(data.names,width/2,height*.83,width-48)
        if (data.creditLines) {
          ctx.font='500 20px sans-serif'
          data.creditLines.forEach((line, i) => ctx.fillText(line,width/2,height*.87+i*26,width-48))
        }
      }
      if (fade>0) {
        ctx.globalAlpha=fade
        ctx.drawImage(poster,0,0,width,height)
        ctx.globalAlpha=1
      }
      encoder.addFrameRgba(ctx.getImageData(0,0,width,height).data)
      if (frame%12===0) self.postMessage({progress:Math.round(frame*100/frames)})
    }
    encoder.finalize()
    const bytes=encoder.FS.readFile(encoder.outputFilename).slice()
    self.postMessage({bytes:bytes.buffer},[bytes.buffer])
  } catch {
    self.postMessage({error:'Video export is unavailable here. You can still share the poster.'})
  } finally {
    encoder?.delete()
    poster?.close()
    art?.close()
    self.close()
  }
}

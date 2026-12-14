import type { Zodiac } from '@/data/zodiac'
import type { CampaignConfig } from '@/data/campaigns'
import { approvedHttpsUrl } from '@/data/campaigns'
import type { GameSearch } from './game-state'
import { pairResult } from './game-engine'
import { glyphPaths } from '@/components/cosmic-art'

export function resultLink(a: Zodiac, b: Zodiac | undefined, campaign: CampaignConfig, search: GameSearch): string {
  const configured = approvedHttpsUrl(campaign.campaignUrl)
  const url = new URL(configured ?? `${window.location.origin}${campaign.id==='rasi-match'?'/':`/c/${encodeURIComponent(campaign.id)}`}`)
  url.search = ''
  url.hash = ''
  url.searchParams.set('a',a.id)
  if (b) url.searchParams.set('b',b.id)
  url.searchParams.set('v','v1')
  // Deliberately allowlist attribution; never forward arbitrary URL parameters.
  for (const key of ['utm_source','utm_medium','utm_campaign'] as const) if(search[key]) url.searchParams.set(key,search[key])
  if(!search.utm_source) url.searchParams.set('utm_source','shared')
  return url.href
}

async function fontsReady(): Promise<void> {
  const loaded = Promise.all([
    document.fonts.load('600 58px "Noto Sans Tamil"','ராசி மேஷம் ரிஷபம் கடகம் மிதுனம் மீனம் கன்னி விருச்சிகம் தனுசு மகரம் கும்பம் துலாம் சிம்மம்'),
    document.fonts.load('500 38px "Noto Sans Tamil"','உங்க ராசி என்னன்னு பார்ப்போம்'),
    document.fonts.load('600 80px "Space Grotesk"'),
  ])
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    await Promise.race([loaded,new Promise<never>((_,reject)=>{timer=setTimeout(()=>reject(new Error('Tamil fonts are taking a little longer. Check your connection, then try making the card again.')),8000)})])
    if(!document.fonts.check('600 58px "Noto Sans Tamil"','ராசி')) throw new Error('Tamil fonts could not load. Check your connection, then try making the card again.')
  } finally { clearTimeout(timer) }
}
function rounded(ctx: CanvasRenderingContext2D,x:number,y:number,w:number,h:number,r:number) {
  ctx.beginPath(); ctx.roundRect(x,y,w,h,r)
}
function linesFor(ctx: CanvasRenderingContext2D,text:string,maxWidth:number): string[] {
  const result: string[]=[]
  let line=''
  for(const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word
    if(line && ctx.measureText(next).width>maxWidth) {result.push(line);line=word} else line=next
  }
  if(line)result.push(line)
  return result
}
/** Whole-word wrapping preserves Tamil clusters; font scales down to fit every word and allotted line count. */
function paragraph(ctx:CanvasRenderingContext2D,text:string,y:number,{size=40,width=850,maxLines=5,color='#C4BBD7',weight=400,tamil=false,gap=1.65}:{size?:number;width?:number;maxLines?:number;color?:string;weight?:number;tamil?:boolean;gap?:number}={}) {
  let lines:string[]=[]
  let fontSize=size
  for(;fontSize>=16;fontSize--) {
    ctx.font=`${weight} ${fontSize}px "${tamil?'Noto Sans Tamil':'Space Grotesk'}", sans-serif`
    lines=linesFor(ctx,text,width)
    if(lines.length<=maxLines&&lines.every(line=>ctx.measureText(line).width<=width))break
  }
  ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle'
  for(const [i,line] of lines.entries())ctx.fillText(line,540,y+i*fontSize*gap)
  return y+lines.length*fontSize*gap
}
function glyph(ctx:CanvasRenderingContext2D,id:string,x:number,y:number,size:number) {
  ctx.save();ctx.translate(x-size/2,y-size/2);ctx.scale(size/48,size/48)
  ctx.strokeStyle='#E9C78D';ctx.lineWidth=1.5;ctx.lineCap='round';ctx.lineJoin='round'
  ctx.shadowColor='#C49AEB';ctx.shadowBlur=9
  for(const d of glyphPaths[id]??[])ctx.stroke(new Path2D(d))
  ctx.restore()
}
async function creatorLogo(url:string):Promise<HTMLImageElement|undefined> {
  const safe=approvedHttpsUrl(url)
  if(!safe)return undefined
  return new Promise(resolve=>{
    const image=new Image(); image.crossOrigin='anonymous'
    const timer=setTimeout(()=>resolve(undefined),2500)
    image.onload=()=>{clearTimeout(timer);resolve(image)};image.onerror=()=>{clearTimeout(timer);resolve(undefined)};image.src=safe
  })
}
export async function makeStoryCard(a:Zodiac,b:Zodiac|undefined,campaign:CampaignConfig,link:string):Promise<Blob> {
  await fontsReady()
  const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920
  const ctx=canvas.getContext('2d')
  if(!ctx)throw new Error('Card making is not supported in this browser. You can still copy your result link.')
  ctx.fillStyle='#0B0818';ctx.fillRect(0,0,1080,1920)
  const glow=ctx.createRadialGradient(540,680,30,540,680,1000)
  glow.addColorStop(0,'#3B214F');glow.addColorStop(.5,'#1A112B');glow.addColorStop(1,'#0B0818')
  ctx.fillStyle=glow;ctx.fillRect(0,0,1080,1920)
  for(let i=0;i<115;i++) {ctx.fillStyle=i%4===0?'#E9C78D77':'#C4BBD744';ctx.beginPath();ctx.arc(40+(i*197)%1000,50+(i*331)%1810,i%7===0?2.7:1.3,0,Math.PI*2);ctx.fill()}
  rounded(ctx,43,43,994,1834,44);ctx.strokeStyle='#E9C78D40';ctx.lineWidth=1.5;ctx.stroke()
  paragraph(ctx,'A LITTLE TAMIL. A LITTLE COSMIC.',132,{size:22,color:'#E9C78D',weight:500})
  paragraph(ctx,'ராசி Match',244,{size:82,color:'#F8F5FF',weight:600,tamil:true})
  paragraph(ctx,'FIND YOUR COSMIC CRUSH',337,{size:24,color:'#C4BBD7',weight:500})
  const y=608
  for(const radius of [173,210,238]) {ctx.beginPath();ctx.arc(540,y,radius,0,Math.PI*2);ctx.strokeStyle=radius===210?'#E9C78D3D':'#E9C78D1F';ctx.lineWidth=1;ctx.stroke()}
  if(b) {
    glyph(ctx,a.id,402,y,135);glyph(ctx,b.id,678,y,135)
    ctx.strokeStyle='#F472B6';ctx.lineWidth=2.5
    ctx.stroke(new Path2D(`M540 ${y+24} C480 ${y-12} 507 ${y-47} 540 ${y-20} C573 ${y-47} 600 ${y-12} 540 ${y+24}`))
  } else glyph(ctx,a.id,540,y,220)
  if(b) {
    const result=pairResult(a.id,b.id)
    paragraph(ctx,`${a.tamilName} × ${b.tamilName}`,932,{size:45,weight:600,color:'#F8F5FF',tamil:true,maxLines:2})
    paragraph(ctx,`${a.englishName} + ${b.englishName}`,1007,{size:26})
    paragraph(ctx,`${result.score}%`,1143,{size:144,weight:600,color:'#E9C78D'})
    paragraph(ctx,result.tier,1272,{size:52,weight:500,color:'#F8F5FF',maxLines:2})
    paragraph(ctx,result.punchline,1384,{size:32,width:800,maxLines:4,tamil:true,gap:1.8})
  } else {
    paragraph(ctx,a.tamilName,936,{size:57,weight:600,color:'#F8F5FF',tamil:true})
    paragraph(ctx,a.englishName,1012,{size:28})
    paragraph(ctx,a.archetype,1130,{size:64,width:800,weight:600,color:'#E9C78D',maxLines:2,gap:1.3})
    paragraph(ctx,a.loveVibe,1363,{size:36,width:800,maxLines:4,tamil:true,gap:1.8})
  }
  paragraph(ctx,'Fictional game vibes · Just for fun · 18+',1630,{size:24,color:'#C4BBD7'})
  paragraph(ctx,'Not an astrological or relationship assessment.',1670,{size:20,color:'#C4BBD7'})
  if(campaign.creatorName) {
    paragraph(ctx,`A fun collab with ${campaign.creatorName}`,1720,{size:23,color:'#E9C78D',width:780,maxLines:1})
    const logo=await creatorLogo(campaign.creatorLogoUrl)
    if(logo) {ctx.save();ctx.beginPath();ctx.arc(110,1720,23,0,Math.PI*2);ctx.clip();ctx.drawImage(logo,87,1697,46,46);ctx.restore()}
  }
  const publicUrl=new URL(link)
  paragraph(ctx,publicUrl.host+publicUrl.pathname.replace(/\/$/,''),1786,{size:25,color:'#E9C78D',width:830,maxLines:2,gap:1.2})
  paragraph(ctx,'Built with MonstarX',1840,{size:25,color:'#F8F5FF',weight:600})
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Your card could not be created. Please try again or copy the link.')),'image/png'))
}

export function downloadCard(blob:Blob):void {
  const url=URL.createObjectURL(blob)
  const anchor=document.createElement('a');anchor.href=url;anchor.download='rasi-match-story.png';anchor.style.display='none'
  document.body.appendChild(anchor);anchor.click();anchor.remove()
  setTimeout(()=>URL.revokeObjectURL(url),60000)
}

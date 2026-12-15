import type { Zodiac } from '@/data/zodiac'
import type { CampaignConfig } from '@/data/campaigns'
import { approvedHttpsUrl } from '@/data/campaigns'
import type { GameSearch } from './game-state'
import { pairResult } from './game-engine'
import { birthdayLabel, castPortrait, films, movieArt, screenCredit } from '@/data/cinema'
import type { Cast, Gender } from '@/data/cinema'
import { guardianArt, observatory } from '@/data/guardians'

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
function paragraph(ctx:CanvasRenderingContext2D,text:string,y:number,{size=40,width=850,maxLines=5,color='#635455',weight=400,tamil=false,gap=1.65}:{size?:number;width?:number;maxLines?:number;color?:string;weight?:number;tamil?:boolean;gap?:number}={}) {
  let lines:string[]=[]
  let fontSize=size
  for(;fontSize>=16;fontSize--) {
    ctx.font=`${weight} ${fontSize}px "${tamil?'Noto Sans Tamil':'Space Grotesk'}", sans-serif`
    lines=linesFor(ctx,text,width)
    if(lines.length<=maxLines&&lines.every(line=>ctx.measureText(line).width<=width))break
  }
  ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle'
  for(const [i,line] of lines.entries())ctx.fillText(line,540,y+i*fontSize*gap,width)
  return y+lines.length*fontSize*gap
}
async function loadArt(url: string): Promise<HTMLImageElement> {
  const art = new Image()
  art.crossOrigin = 'anonymous'
  art.src = url
  await art.decode()
  return art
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
export async function makeStoryCard(a:Zodiac,b:Zodiac|undefined,campaign:CampaignConfig,link:string,cast?:Cast):Promise<Blob> {
  const [sky, first, partner] = await Promise.all([
    loadArt(observatory), loadArt(guardianArt(a.id)), b ? loadArt(guardianArt(b.id)) : undefined, fontsReady(),
  ])
  const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920
  const ctx=canvas.getContext('2d')
  if(!ctx)throw new Error('Card making is not supported in this browser. You can still copy your result link.')
  if (cast && b && partner) {
    const film = films[cast.film], result = pairResult(a.id,b.id)
    const portrait = (gender:Gender) => {
      const url=castPortrait(cast.film,gender)
      return url ? loadArt(url) : undefined
    }
    const [picture,leadArt,coArt] = await Promise.all([loadArt(movieArt(cast.film)),portrait(cast.gender),portrait(cast.partnerGender)])
    ctx.fillStyle = '#19151c'
    ctx.fillRect(0,0,1080,1920)
    const scale = Math.max(1080 / picture.width,1080 / picture.height)
    ctx.save()
    ctx.beginPath();ctx.rect(0,0,1080,1080);ctx.clip()
    ctx.drawImage(picture,(1080-picture.width*scale)/2, -(picture.height*scale-1080)*.25,picture.width*scale,picture.height*scale)
    ctx.restore()
    const shade = ctx.createLinearGradient(0,520,0,1080)
    shade.addColorStop(0,'#19151c00'); shade.addColorStop(.68,'#19151cc9'); shade.addColorStop(1,'#19151c')
    ctx.fillStyle=shade;ctx.fillRect(0,520,1080,560)
    ctx.fillStyle = '#19151ce0'; ctx.fillRect(46,48,334,56)
    ctx.textAlign='left';ctx.textBaseline='middle';ctx.font='bold 24px monospace';ctx.fillStyle='#fff4e5';ctx.fillText('RASI MATCH CINEMA',65,76)
    paragraph(ctx,film.genre.toUpperCase(),795,{size:27,color:film.light,weight:600})
    ctx.font='italic 102px Georgia, serif';ctx.fillStyle='#fff7e9';ctx.textAlign='center';ctx.fillText(film.title,540,905,980)
    if (film.line) paragraph(ctx,film.line,1000,{size:27,width:930,color:'#f8e8d8',maxLines:2,gap:1.18})
    const lead = (name:string, role:string, gender:Gender, dob:string, x:number, art?:HTMLImageElement) => {
      ctx.save();ctx.translate(x-540,0)
      if (art) {
        ctx.save();ctx.beginPath();ctx.arc(540,1076,40,0,Math.PI*2);ctx.clip()
        ctx.drawImage(art,500,1036,80,80);ctx.restore()
      }
      paragraph(ctx,name,1152,{size:46,width:447,weight:600,color:'#fff6e8',maxLines:1})
      paragraph(ctx,screenCredit(gender)+' · '+role,1201,{size:25,width:445,color:film.light,maxLines:1})
      if (dob) paragraph(ctx,'Birthday · '+birthdayLabel(dob),1243,{size:22,width:445,color:'#e2d5d1',maxLines:1})
      ctx.restore()
    }
    lead(cast.name,film.roles[cast.role],cast.gender,cast.birthday,280,leadArt)
    lead(cast.partnerName,film.roles[1-cast.role],cast.partnerGender,cast.partnerBirthday,800,coArt)
    ctx.drawImage(sky,55,1270,970,339)
    const draw = (art:HTMLImageElement,x:number,mirrored:boolean) => {
      const zoom=Math.min(340/art.width,260/art.height)
      ctx.save();ctx.translate(x,1575);if(mirrored)ctx.scale(-1,1)
      ctx.drawImage(art,-art.width*zoom/2,-art.height*zoom,art.width*zoom,art.height*zoom);ctx.restore()
    }
    draw(first,290,false);draw(partner,790,true)
    paragraph(ctx,a.tamilName+' × '+b.tamilName,1657,{size:31,width:920,tamil:true,color:film.light,maxLines:1})
    paragraph(ctx,result.score+'%  ·  '+result.tier,1742,{size:64,width:970,weight:600,maxLines:1,color:'#fff6e8'})
    paragraph(ctx,'Fictional game chemistry · Just for fun · 18+',1830,{size:21,color:'#ddd0ce',maxLines:1})
    paragraph(ctx,campaign.creatorName?'A film with '+campaign.creatorName+'  /  MonstarX':'Rasi Match  /  A MonstarX game',1882,{size:21,color:film.light,maxLines:1})
    return pngBlob(canvas)
  }
  ctx.fillStyle = '#fbf7f0'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  paragraph(ctx, 'ராசி Match', 112, { size: 45, weight: 600, tamil: true, color: '#302326' })
  ctx.fillStyle = '#a83358'
  ctx.font = 'italic 110px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText('Cosmic Crush.', 540, 245)
  ctx.save()
  ctx.translate(540, 569)
  ctx.rotate(-0.018)
  ctx.fillStyle = '#e6b9bf'
  ctx.fillRect(-440, -249, 910, 548)
  ctx.fillStyle = '#fffaf3'
  ctx.fillRect(-455, -269, 910, 548)
  ctx.strokeStyle = '#604c4a'
  ctx.lineWidth = 2
  ctx.strokeRect(-455, -269, 910, 548)
  ctx.drawImage(sky, -445, -259, 890, 481)
  const drawGuardian = (image: HTMLImageElement, x: number, mirrored: boolean) => {
    const scale = Math.min(410 / image.naturalWidth, 331 / image.naturalHeight)
    const w = image.naturalWidth * scale
    const h = image.naturalHeight * scale
    ctx.save()
    ctx.translate(x, 168)
    if (mirrored) ctx.scale(-1, 1)
    ctx.drawImage(image, -w / 2, -h, w, h)
    ctx.restore()
  }
  drawGuardian(first, partner ? -222.5 : 0, false)
  if (partner) drawGuardian(partner, 222.5, true)
  ctx.fillStyle = '#604c4a'
  ctx.font = '23px monospace'
  ctx.textAlign = 'left'
  ctx.fillText(partner ? 'THE OBSERVATORY   /   YOUR ENCOUNTER' : 'THE OBSERVATORY   /   YOUR GUARDIAN', -433, 253)
  ctx.restore()
  if(b) {
    const result=pairResult(a.id,b.id)
    paragraph(ctx,`${a.tamilName} × ${b.tamilName}`,932,{size:45,weight:600,color:'#302326',tamil:true,maxLines:2})
    paragraph(ctx,`${a.englishName} + ${b.englishName}`,1007,{size:26})
    paragraph(ctx,`${result.score}%`,1143,{size:144,weight:600,color:'#a83358'})
    paragraph(ctx,result.tier,1272,{size:52,weight:500,color:'#302326',maxLines:2})
    paragraph(ctx,result.punchline,1384,{size:32,width:800,maxLines:4,tamil:true,gap:1.8})
  } else {
    paragraph(ctx,a.tamilName,936,{size:57,weight:600,color:'#302326',tamil:true})
    paragraph(ctx,a.englishName,1012,{size:28})
    paragraph(ctx,a.archetype,1130,{size:64,width:800,weight:600,color:'#a83358',maxLines:2,gap:1.3})
    paragraph(ctx,a.loveVibe,1363,{size:36,width:800,maxLines:4,tamil:true,gap:1.8})
  }
  paragraph(ctx,'Fictional game vibes · Just for fun · 18+',1630,{size:24,color:'#635455'})
  paragraph(ctx,'Not an astrological or relationship assessment.',1670,{size:20,color:'#635455'})
  if(campaign.creatorName) {
    paragraph(ctx,`A fun collab with ${campaign.creatorName}`,1720,{size:23,color:'#a83358',width:780,maxLines:1})
    const logo=await creatorLogo(campaign.creatorLogoUrl)
    if(logo) {ctx.save();ctx.beginPath();ctx.arc(110,1720,23,0,Math.PI*2);ctx.clip();ctx.drawImage(logo,87,1697,46,46);ctx.restore()}
  }
  const publicUrl=new URL(link)
  paragraph(ctx,publicUrl.host+publicUrl.pathname.replace(/\/$/,''),1786,{size:25,color:'#a83358',width:830,maxLines:2,gap:1.2})
  paragraph(ctx,'Built with MonstarX',1840,{size:25,color:'#302326',weight:600})
  return pngBlob(canvas)
}

function pngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Your card could not be created. Please try again or copy the link.')),'image/png'))
}

export function downloadCard(blob:Blob,filename='rasi-match-story.png'):void {
  const url=URL.createObjectURL(blob)
  const anchor=document.createElement('a');anchor.href=url;anchor.download=filename;anchor.style.display='none'
  document.body.appendChild(anchor);anchor.click();anchor.remove()
  setTimeout(()=>URL.revokeObjectURL(url),60000)
}

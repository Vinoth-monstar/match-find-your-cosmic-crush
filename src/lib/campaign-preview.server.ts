/** Original 1200×630 campaign artwork, rasterized without external services or fonts.
 * A real PNG lets social crawlers render the static campaign even without JavaScript.
 * The game and exported cards use the full Tamil/Space Grotesk web fonts instead.
 */
const W=1200,H=630
const letters:Record<string,number[][]>={
 A:[[0,1,.5,0,1,1],[.2,.65,.8,.65]], B:[[0,1,0,0,.7,0,1,.16,1,.34,.7,.5,0,.5],[.7,.5,1,.65,1,.85,.7,1,0,1]],
 C:[[1,.1,.8,0,.2,0,0,.2,0,.8,.2,1,.8,1,1,.9]],D:[[0,1,0,0,.6,0,1,.25,1,.75,.6,1,0,1]],E:[[1,0,0,0,0,1,1,1],[0,.5,.8,.5]],
 F:[[1,0,0,0,0,1],[0,.5,.8,.5]],G:[[1,.15,.8,0,.2,0,0,.2,0,.8,.2,1,.8,1,1,.8,1,.55,.6,.55]],H:[[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],
 I:[[0,0,1,0],[.5,0,.5,1],[0,1,1,1]],J:[[0,0,1,0,1,.8,.8,1,.2,1,0,.8]],K:[[0,0,0,1],[1,0,0,.5,1,1]],L:[[0,0,0,1,1,1]],
 M:[[0,1,0,0,.5,.5,1,0,1,1]],N:[[0,1,0,0,1,1,1,0]],O:[[.2,0,.8,0,1,.2,1,.8,.8,1,.2,1,0,.8,0,.2,.2,0]],P:[[0,1,0,0,.7,0,1,.2,1,.35,.7,.5,0,.5]],
 Q:[[.2,0,.8,0,1,.2,1,.8,.8,1,.2,1,0,.8,0,.2,.2,0],[.6,.7,1,1]],R:[[0,1,0,0,.7,0,1,.18,1,.35,.7,.5,0,.5],[.5,.5,1,1]],
 S:[[1,.1,.8,0,.2,0,0,.2,0,.35,.2,.5,.8,.5,1,.65,1,.8,.8,1,.2,1,0,.9]],T:[[0,0,1,0],[.5,0,.5,1]],U:[[0,0,0,.8,.2,1,.8,1,1,.8,1,0]],
 V:[[0,0,.5,1,1,0]],W:[[0,0,.15,1,.5,.5,.85,1,1,0]],X:[[0,0,1,1],[1,0,0,1]],Y:[[0,0,.5,.5,1,0],[.5,.5,.5,1]],Z:[[0,0,1,0,0,1,1,1]],
 '1':[[.1,.2,.5,0,.5,1],[0,1,1,1]],'2':[[0,.2,.2,0,.8,0,1,.2,1,.4,0,1,1,1]],'8':[[.2,0,.8,0,1,.2,.8,.5,.2,.5,0,.2,.2,0],[.2,.5,0,.75,.2,1,.8,1,1,.75,.8,.5]],'+':[[0,.5,1,.5],[.5,0,.5,1]],'.':[[.5,.95,.5,1]],
}
let cached:Promise<Uint8Array>|undefined
export function campaignPreview():Promise<Uint8Array>{return cached??=(draw().catch(error=>{cached=undefined;throw error}))}
async function draw():Promise<Uint8Array>{
 const rgba=new Uint8Array(W*H*4)
 const gold:[number,number,number]=[233,199,141],ink:[number,number,number]=[248,245,255],muted:[number,number,number]=[196,187,215]
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const glow=Math.max(0,1-Math.hypot((x-920)/550,(y-290)/440)),g2=Math.max(0,1-Math.hypot((x-160)/650,(y-100)/500))
  const p=(y*W+x)*4;rgba[p]=11+glow*32+g2*5;rgba[p+1]=8+glow*14+g2*3;rgba[p+2]=24+glow*40+g2*10;rgba[p+3]=255
 }
 function pixel(x:number,y:number,c:readonly number[],a=1){x=Math.round(x);y=Math.round(y);if(x<0||x>=W||y<0||y>=H)return;const i=(y*W+x)*4;for(let k=0;k<3;k++)rgba[i+k]=Math.round(rgba[i+k]*(1-a)+c[k]*a)}
 function dot(x:number,y:number,r:number,c:readonly number[],alpha=1){for(let j=Math.floor(y-r-1);j<=y+r+1;j++)for(let i=Math.floor(x-r-1);i<=x+r+1;i++){const a=Math.max(0,Math.min(1,r+.5-Math.hypot(i-x,j-y)))*alpha;if(a)pixel(i,j,c,a)}}
 function line(x:number,y:number,x2:number,y2:number,c:readonly number[],width=1,alpha=1){const len=Math.hypot(x2-x,y2-y);for(let i=0;i<=len*1.3;i++){const t=i/Math.max(1,len*1.3);dot(x+(x2-x)*t,y+(y2-y)*t,width/2,c,alpha)}}
 function ring(cx:number,cy:number,r:number,alpha:number){for(let t=0;t<Math.PI*2;t+=.002)dot(cx+Math.cos(t)*r,cy+Math.sin(t)*r,.5,gold,alpha)}
 function text(s:string,x:number,y:number,w:number,h:number,c:readonly number[],weight=1.4,space=1.45){for(const letter of s){for(const path of letters[letter]??[])for(let i=2;i<path.length;i+=2)line(x+path[i-2]*w,y+path[i-1]*h,x+path[i]*w,y+path[i+1]*h,c,weight);x+=w*space}}
 for(let i=0;i<135;i++){const x=22+(i*197)%1150,y=18+(i*331)%590;dot(x,y,i%11===0?1.7:.8,i%3===0?gold:muted,i%3===0?.75:.35)}
 line(55,38,1145,38,gold,.7,.2);line(55,592,1145,592,gold,.7,.2)
 for(const r of [167,210,231])ring(908,307,r,r===210?.3:.14)
 for(let i=0;i<12;i++){const a=i*Math.PI/6;line(908+Math.cos(a)*167,307+Math.sin(a)*167,908+Math.cos(a)*210,307+Math.sin(a)*210,gold,.8,.35);const x=908+Math.cos(a+.26)*188,y=307+Math.sin(a+.26)*188;line(x-4,y,x+4,y,gold,1,.7);line(x,y-7,x,y+7,gold,1,.7)}
 const pts=[[908,405],[832,334],[823,300],[839,268],[872,258],[908,283],[944,258],[977,268],[993,300],[984,334]]
 for(let i=0;i<pts.length;i++){const p=pts[i],next=pts[(i+1)%pts.length];line(p[0],p[1],next[0],next[1],gold,1.4,.85);dot(p[0],p[1],3,gold,.95);dot(p[0],p[1],7,gold,.04)}
 for(const [i,j]of [[1,5],[3,0],[5,0],[5,9],[7,0],[3,7]])line(pts[i][0],pts[i][1],pts[j][0],pts[j][1],gold,.7,.2)
 text('A LITTLE TAMIL. A LITTLE COSMIC.',74,99,8,11,gold,1.1,1.55)
 text('RASI',73,179,52,64,ink,4,1.4);text('MATCH',73,279,52,64,gold,4,1.4)
 text('FIND YOUR COSMIC CRUSH',74,403,12,18,muted,1.4,1.48)
 text('PICK YOUR SIGN. FEEL THE VIBE.',74,467,7,10,muted,.9,1.55)
 text('JUST FOR FUN. 18+',74,551,8,11,gold,1.05,1.5)
 text('BUILT WITH MONSTARX',890,551,6,9,muted,.9,1.45)
 const scan=new Uint8Array((W*4+1)*H);for(let y=0;y<H;y++)scan.set(rgba.subarray(y*W*4,(y+1)*W*4),y*(W*4+1)+1)
 const deflated=new Uint8Array(await new Response(new Blob([scan]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer())
 const u32=(n:number)=>new Uint8Array([(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255])
 const concat=(parts:Uint8Array[])=>{const out=new Uint8Array(parts.reduce((n,p)=>n+p.length,0));let i=0;for(const p of parts){out.set(p,i);i+=p.length}return out}
 function chunk(type:string,data:Uint8Array){const bytes=concat([new TextEncoder().encode(type),data]);let crc=0xffffffff;for(const b of bytes){crc^=b;for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}return concat([u32(data.length),bytes,u32((crc^0xffffffff)>>>0)])}
 return concat([new Uint8Array([137,80,78,71,13,10,26,10]),chunk('IHDR',concat([u32(W),u32(H),new Uint8Array([8,6,0,0,0])])),chunk('IDAT',deflated),chunk('IEND',new Uint8Array())])
}

const $=s=>document.querySelector(s), art={}, images=[], W=480,H=270
let pixelMode=new URLSearchParams(location.search).get('style')==='pixel'
const switchStyle=$('#style')
switchStyle.textContent=pixelMode?'Use 3D':'Use Pixel'
switchStyle.onclick=async()=>{
 switchStyle.disabled=true
 try{
  const next=await Promise.all(Object.values(art).map(async a=>{
   const variant=source(a.path,a.cell,a.pivot,!pixelMode)
   await variant.img.decode()
   return variant
  }))
  Object.values(art).forEach((a,i)=>Object.assign(a,next[i]))
  pixelMode=!pixelMode
  document.body.classList.toggle('faceted',!pixelMode)
  switchStyle.textContent=pixelMode?'Use 3D':'Use Pixel'
  window.dispatchEvent(new Event('artchange'))
 }catch(error){switchStyle.textContent='Retry style';console.error(error)}
 finally{switchStyle.disabled=false}
}
if(!pixelMode)document.body.classList.add('faceted')
function source(path,size,anchor,pixelMode){
 const img=new Image()
 const faceted=!pixelMode&&!path.startsWith('effects/')
 if(faceted){
  path=path.replace('heroes/sheets/Pocket/','heroes/faceted/').replace('world/packs/','world/faceted/').replace('assets/Pixel/','assets/Muster/')
  anchor*=80/size
  size=80
 }
 img.src='art/'+path+(faceted?'.webp':'.png')
 return {img,size,anchor}
}
const gameAssets=!document.body.classList.contains('game')?null:new Set(location.hash==='#ember'
 ? ['Spellbinder','The-Flayed-Duke','Gutling','Ripper-Bat','Thorn-Wolf','Rime-Brute','Ember']
 : ['Gate','Man-at-Arms','Longbowman','Mounted-Knight','Gutling','Thorn-Wolf','Black-Knight','Steel','Claw'])
function load(name,path,cell,pivot,clips){
 if(gameAssets&&!gameAssets.has(name))return
 const a=source(path,cell,pivot,pixelMode)
 images.push(a.img);art[name]={...a,path,cell,pivot,clips}
}
const human={idle:[0,12,2],walk:[12,12,.84],hit:[84,12,.56],attack:[36,24,.84],cast:[72,12,1.22]}
for(const n of ['Dawn-guard','Green-road','Wind-archer','Ash-rifle','Stormguard','Spellbinder','Court-duelist','Black-ram'])load(n,'heroes/sheets/Pocket/'+n,48,38,human)
for(const n of ['Crown-Keep','Mill','Dwelling','Gate','Market','Mounted-Knight','Longbowman','Man-at-Arms','Castle-Guard','King','Peasant','Watch-Captain']){
 const big=['Crown-Keep','Mill','Dwelling','Gate','Market'].includes(n)
 load(n,'world/packs/05-Castle-and-Court/'+n,big?64:48,big?49:37,{idle:[0,big?12:6,big?3.2:1.6],walk:[6,12,.8],attack:[18,n==='Longbowman'?24:16,n==='Longbowman'?2.08:1.24]})
}
for(const n of ['Gutling','Black-Knight','Ripper-Bat','Coffin-Mite','Thorn-Wolf','Rime-Brute','Ash-Novice','Gorehound','The-Flayed-Duke','Marrow-Tide']){
 const big=['Gorehound','The-Flayed-Duke','Marrow-Tide'].includes(n)
 load(n,'assets/Pixel/'+n,big?64:48,big?44:33,big?{idle:[0,8,2],walk:[8,12,1.16],attack:[20,16,1.58]}:{idle:[0,6,1.6],walk:[6,8,.8],attack:[14,8,.88]})
}
for(const n of ['Steel','Claw','Ember'])load(n,'effects/'+n,64,32,{idle:[0,12,.72]})
const ready=Promise.all(images.map(im=>im.decode()))
function draw(c,name,x,y,d,t,act='idle',size=48,shadow=true){
 const a=art[name], [off,n,dur]=a.clips[act]||a.clips.idle,s=a.size
 if(!a.img.naturalWidth)return
 x=Math.round(x);y=Math.round(y)
 if(shadow){c.fillStyle='#160d273f';c.beginPath();c.ellipse(x,y-1,size*.17,size*.045,0,0,7);c.fill()}
 c.drawImage(a.img,s*d,s*(off+Math.floor(t*n/dur)%n),s,s,Math.round(x-size/2),Math.round(y-size*a.anchor/s),size,size)
}
function rng(seed){return ()=>((seed=seed*16807%2147483647)/2147483647)}
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function pine(c,x,y,h,col,lit){
 rect(c,x-1,y-h*.44,3,h*.44,col)
 for(let j=0;j<4;j++)for(let i=0;i<.32*h;i+=2){
  const w=Math.round(i*.49+j*.039*h)
  rect(c,x-w,y-h+.158*h*j+i,w*2+1,2,col)
  if(lit)rect(c,x-w,y-h+.158*h*j+i,w*.67,2,lit)
 }
}
function ground(roads){
 const a=document.createElement('canvas');a.width=W;a.height=H
 const c=a.getContext('2d'),r=rng(351)
 rect(c,0,0,W,H,roads?'#87ab64':'#332840')
 for(let i=0;i<4300;i++){
  let x=r()*W,y=r()*H
  rect(c,x,y,2+r()*8,1+r()*3,roads?(i%2?'#98b96a':'#779f5c'):(i%2?'#40314d':'#392c46'))
 }
 if(roads){
  for(let y of lanes){
   for(let x=0;x<W;x+=3){
    rect(c,x,y-16+r()*5,3,28+r()*6,'#c69a60')
    rect(c,x,y-12+r()*4,3,19+r()*4,'#dcb678')
    if(r()<.48)rect(c,x,y+r()*12-6,3,2,'#caa568')
   }
  }
  for(let i=0;i<200;i++){const x=r()*480,y=r()*270;if(lanes.every(l=>Math.abs(l-y)>21)){rect(c,x,y,2,3,'#427044');rect(c,x,y,2,1,i%3?'#fff1ae':'#ffc147')}}
  for(let i=0;i<45;i++)pine(c,r()*480,14+r()*24,38+r()*42,'#28513c','#47784a')
  for(let y of [94,169,247])for(let x of [73,408])pine(c,x,y,27,'#315d42','#59844a')
 }else{
  for(let i=0;i<330;i++)rect(c,r()*W,r()*H,4+r()*16,2+r()*5,'#493853')
  for(let r of [53,56,89]){c.strokeStyle='#80607d';c.beginPath();c.ellipse(240,136,r,r*.73,0,0,7);c.stroke()}
  for(let j=0;j<8;j++){let x=240+89*Math.sin(j*Math.PI/4),y=136+65*Math.cos(j*Math.PI/4);rect(c,x-5,y-4,10,9,'#1e1930');rect(c,x-2,y-3,4,7,'#f57954')}
  for(let i=0;i<90;i++)pine(c,r()*480,r()*34,18+r()*38,'#181628','#29203d')
  for(let x of [10,470,126,354])for(let y of [38,263]){
   rect(c,x-7,y-29,14,31,'#211c33');rect(c,x-6,y-25,4,25,'#665170');rect(c,x-9,y-33,18,9,'#7c5670');rect(c,x-6,y-37,12,6,'#e84648');rect(c,x-3,y-42,6,9,'#ffb14c')
  }
 }
 return a
}
const lanes=[60,135,210]

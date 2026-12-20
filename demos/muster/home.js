function context(id){
 const c=$(id).getContext('2d');c.imageSmoothingEnabled=!pixelMode;return c
}
const land=context('#land'),road=context('#roads'),ember=context('#ember'),strip=context('#strip')
const meadow=ground(true),crypt=ground(false)
function landscape(){
 const a=document.createElement('canvas');a.width=720;a.height=222
 const c=a.getContext('2d'),r=rng(411)
 ;['#d6746b','#ea8465','#f8986a','#ffa775','#ffb674','#ffca81','#ffda90'].forEach((k,i)=>rect(c,0,i*18,720,222,k))
 for(let y=-38;y<=38;y++){let w=Math.round(Math.sqrt(1444-y*y));rect(c,290-w,75+y,2*w,1,'#fff4b4')}
 for(let i=0;i<34;i++){
  const x=r()*720,y=r()*77
  for(let j=0;j<6;j++)rect(c,x+r()*65,y+r()*7,10+r()*36,1+r()*3,'#ffdd935e')
 }
 for(let i=0;i<3;i++){
  let h=0
  for(let x=0;x<720;x+=2){
   h=h*.94+r()*5-2.5
   const y=83+i*20+13*Math.sin(x/45+i)+9*Math.sin(x/23+2*i)+h
   rect(c,x,y,2,155,['#d27b69','#a45d64','#6c495c'][i])
   if(i===2&&r()<.37)pine(c,x,y+8,10+r()*17,'#6c495c')
  }
 }
 rect(c,0,134,720,50,'#e8936e')
 for(let i=0;i<540;i++)rect(c,r()*720,134+r()*46,2+r()*26,1,'#ffb970')
 for(let i=0;i<90;i++)rect(c,276+r()*48-r()*42,134+r()*44,r()*52,1,'#ffe695')
 for(let x=0;x<720;x+=2){
  let y=160+12*Math.sin(x/120)+r()*3
  rect(c,x,y,2,80,'#544655')
  if(r()<.22)pine(c,x,y+4,12+r()*25,'#443949')
 }
 for(let i=0;i<32;i++)pine(c,i%2?r()*146:720-r()*117,182,48+r()*112,'#222e37','#3b4241')
 rect(c,0,170,720,52,'#767137');rect(c,0,178,720,26,'#be7844')
 for(let i=0;i<2400;i++){
  const y=170+r()*52
  rect(c,r()*720,y,2+r()*7,1+r()*2,y>178&&y<204?(i%2?'#cc8d4e':'#dc9e54'):(i%2?'#adb444':'#535931'))
 }
 for(let x=0;x<720;x+=2){
  rect(c,x,211+r()*8,2,20,'#313d34')
  if(r()<.3)rect(c,x,205+r()*7,2,2,'#ffcd57')
 }
 return a
}
const scene=landscape()
const rows=[
 ['world/','Civilizations','20 societies · 400 units · 240 structures',['Mill','Castle-Guard','King','Mounted-Knight','Market']],
 ['heroes/','Hero studio','3 bodies · 8 races · 123 pieces of gear',['Dawn-guard','Wind-archer','Ash-rifle','Stormguard','Court-duelist']],
 ['','Bestiary','215 creatures · 30 bosses',['Thorn-Wolf','Gorehound','Ripper-Bat','Marrow-Tide','Black-Knight']]
].map(([path,title,sub,names])=>{
 const a=document.createElement('a');a.className='libraryRow';a.href='art/'+path+'index.html'
 a.innerHTML='<strong>'+title+' ↗</strong><span>'+sub+'</span><canvas width=260 height=60></canvas>'
 $('#library').append(a);return [a.querySelector('canvas').getContext('2d'),names]
})
function paint(t){
 land.drawImage(scene,0,0)
 for(let [n,x,y,s] of [['Crown-Keep',531,155,180],['Dwelling',452,163,85],['Gate',508,169,92],['Mill',613,171,123],['Market',400,173,84]])draw(land,n,x,y,0,t,'idle',s)
 for(let i=0;i<7;i++){
  let x=(190+i*13+t*6)%730,y=46+Math.sin(i*9)*14,k=Math.sin(t*5+i)>0?1:-1
  rect(land,x,y,2,1,'#744553');for(let j of [-1,1])rect(land,x+2*j,y+k,2,1,'#744553')
 }
 ;['Mounted-Knight','Dawn-guard','Wind-archer','Spellbinder','Peasant','Green-road','Castle-Guard','Watch-Captain','Man-at-Arms','Longbowman','King','Court-duelist','Stormguard','Black-ram','Ash-rifle','Mounted-Knight'].forEach((n,i)=>draw(land,n,((t*20+i*53)%848)-64,192+i%3*5,6,t+i*.37,'walk',n==='Mounted-Knight'?88:72))
 for(let x of [0,23,714,694])pine(land,x,236,86+x%54,'#162932','#293a38')
 road.drawImage(meadow,0,0)
 lanes.forEach((y,i)=>{
  draw(road,'Gate',21,y+10,0,t,'idle',74)
  draw(road,'Longbowman',94+i*16,y+7,6,t,'attack',60)
  draw(road,i===1?'Mounted-Knight':'Man-at-Arms',208+i*29,y+7,6,t,'attack',68)
  draw(road,'Black-Knight',230+i*29,y+7,2,t,'attack',60)
  draw(road,'Thorn-Wolf',351+i*24,y+5,2,t,'walk',58)
  rect(road,194+i*29,y-36,20,3,'#1b5031');rect(road,194+i*29,y-36,13,2,'#92ff99')
 })
 ember.drawImage(crypt,0,0)
 draw(ember,'Spellbinder',180,160,6,t,'cast',76)
 draw(ember,'The-Flayed-Duke',334,154,2,t,'attack',138)
 for(let i=0;i<10;i++)draw(ember,i%2?'Gutling':'Ripper-Bat',218+184*Math.cos(i*.61),148+100*Math.sin(i*.61),i<3?3:7,t+i,'walk',54)
 for(let i=0;i<5;i++)rect(ember,200+t*120%120-i*5,139,6-i,6-i,i?'#fe8048':'#fff6a1')
 for(const [c,names] of rows){c.clearRect(0,0,260,60);names.forEach((n,i)=>draw(c,n,i*52+26,49,0,t+i,'idle',60))}
 strip.clearRect(0,0,432,54);for(let i=0;i<8;i++)draw(strip,'Dawn-guard',27+i*54,42,i,t,'walk',54)
}
paint(0)
ready.then(()=>{paint(0);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!document.hidden)paint(performance.now()/1000)},66)})

window.addEventListener('artchange',()=>{
 for(const c of [land,road,ember,strip,...rows.map(r=>r[0])])c.imageSmoothingEnabled=!pixelMode
 paint(0)
})

const $=s=>document.querySelector(s),canvas=$('#board'),c=canvas.getContext('2d')
const images={},url=name=>roles.some(r=>r[2]===name)?name+'.webp':'../art/assets/Muster/'+name+'.webp'
for(const name of [...roles.map(r=>r[2]),...Object.values(beasts).map(r=>r[0])]){
 const im=new Image();im.src=url(name);images[name]=im
}
for(const effect of ['Steel','Claw','Frost','Ember']){
 const im=new Image();im.src='../art/effects/'+effect+'.png';images[effect]=im
}
const snapshot=g=>JSON.parse(JSON.stringify(g))
const key='muster-bell-v4'
let g,view,beat,queue=[],busy=false,hover=-1,mode='',sound=false,ac,fast=false,stamp=0
let cursor=at(2,3),msg='',staticLayer,lights=[]
function save(){try{localStorage.setItem(key,JSON.stringify(g))}catch{}}
function begin(){
 try{const last=JSON.parse(localStorage.getItem(key));if(last?.party&&last.phase!=='lost'&&last.phase!=='won')g=last}catch{}
 if(!g){g=fresh();enter(g,0,0);view=g;build();ui();start()}else sync()
}
function sync(){
 busy=false;beat=null;queue=[];view=g;hover=-1;msg=''
 cursor=hero(g)?.pos??at(4,3)
 build();save();ui();outcome()
}
function tone(hz,dur=.12){
 if(!sound)return
 const o=ac.createOscillator(),a=ac.createGain()
 o.type='triangle';o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(hz*.62,ac.currentTime+dur)
 a.gain.value=.1;a.gain.exponentialRampToValueAtTime(.001,ac.currentTime+dur)
 o.connect(a).connect(ac.destination);o.start();o.stop(ac.currentTime+dur)
}
function act(p){
 if(!g||busy||g.phase!=='play')return
 const events=[];g.report=[]
 resolve(g,p,e=>events.push({...e,state:snapshot(g)}))
 if(!events.length)return
 busy=true;queue=events;hover=-1;msg=''
 advance(performance.now())
}
function advance(t){
 if(beat?.kind==='attack'&&living(view).find(u=>u.id===beat.id)?.range>1)flare={pos:beat.to,start:t}
 beat=queue.shift()
 if(!beat){
  busy=false;view=g
  if(g.report.length&&!g.warning.length)msg='Last enemy turn · '+g.report.join(' · ')
  save();ui();outcome();return
 }
 view=beat.state
 beat.start=t
 if(beat.kind==='blast')scorch(beat.pos,t)
 beat.duration=({foes:380,step:140,attack:560,cast:460,blast:340,rescue:700}[beat.kind]||270)/(fast?4:1)
 tone(({step:130,attack:270,hurt:85,heal:740,cast:580,foes:155,blast:64})[beat.kind])
 ui()
}
function choose(i){
 if(!g||busy||g.phase!=='play'||!g.party[i]?.ap)return
 g.selected=i;g.special=false;hover=-1;cursor=hero(g).pos;msg='';ui()
}
function skill(){
 if(!g||busy||g.phase!=='play'||hero(g).cd)return
 g.special=!g.special;msg='';hover=-1
 if(g.special&&g.selected===0)act(hero(g).pos)
 else ui()
}
function pick(p){
 if(!g||busy||g.phase!=='play'||p<0)return
 cursor=p
 const v=unitAt(g,p)
 if(action(g,p))act(p)
 else if(v?.ally&&v.ap&&!g.special)choose(v.id)
 else{msg=v&&!v.ally?describe(v)+' · Out of range':g.special?'Choose a highlighted target or cancel the skill.':'Choose a lit tile, or a foe in range.';ui()}
}
function describe(u){
 const intent=u.ally?'':pursuit(g,u)
 return u.name+(traits[u.type]?' · '+traits[u.type]:'')+' · '+u.hp+'/'+u.max+' HP'+(u.ally?'': ' · '+u.power+' damage'+(intent?' · Pursues '+intent.h.name:''))+(u.mark?' · Marked':'')
}
function skillText(v,h){
 if(h.id===0)return 'Shield all allies for '+guardPower(v)+' and lure nearby foes.'
 if(h.id===1)return 'Hit for '+(has(v,3)?6:3)+' and mark. Allies deal +'+bonus(v)+' this round.'
 return 'Restore '+healPower(v)+' HP to one ally within 4 tiles.'
}
let modelError=false
function outfitFrame(h,dir,row,preview=false){
 if(modelError)return
 try{return renderHero(h,dir,row,preview)}
 catch(err){modelError=true;console.error(err);$('#names').textContent='Outfit rendering unavailable · Check WebGL 2'}
}
function portrait(h){
 const frame=outfitFrame(h,.5,0,true)
 if(!frame)return 'portraits/'+h.art+'.png'
 if(!frame.icon){
  const icon=document.createElement('canvas');icon.width=110;icon.height=120
  icon.getContext('2d').drawImage(frame,91,28,202,220,0,0,110,120)
  frame.icon=icon.toDataURL()
 }
 return frame.icon
}
function ui(){
 const v=view,h=hero(v)
 $('#floor').textContent=regionOf(v.floor)+' · '+(v.floor+1)+' / 32'
 $('#room').textContent=v.name
 $('#names').textContent=v.rescued.length+' / 24 names'+(v.page!=null?' · Gold page':'')
 $('#depth').innerHTML=rooms.slice(0,4).map((_,i)=>'<i class="'+(i<v.floor%4?'lit':i===v.floor%4?'now':'')+'"></i>').join('')
 $('#round').textContent='Round '+v.round
 $('#turn').textContent=v.selected<0?'Enemy turn':busy?'Resolving…':'Your turn'
 $('#party').innerHTML=v.party.map((u,i)=>'<button data-unit="'+i+'" class="'+(v.selected===i?'active':'')+'" '+(!u.ap&&!(v.special&&v.selected===2&&u.hp)?'disabled':'')+'><img alt="" src="'+portrait(u)+'"><div>'+u.name+'<span>'+u.role+'</span><em><i style="width:'+u.hp/u.max*100+'%"></i></em></div><b>'+(u.hp?u.hp+'/'+u.max:'Down')+(u.shield?' +'+u.shield:'')+'<span>'+('◆'.repeat(u.ap)+'◇'.repeat(Math.max(0,2-u.ap)))+'</span></b></button>').join('')
 $('#skills').innerHTML=h?'<button id="basic" class="'+(!v.special?'active':'')+'"><kbd>A</kbd>'+roles[h.id][6]+'<span>'+h.power+' damage · '+h.range+' tile range</span></button><button id="special" class="'+(v.special?'active':'')+'" '+(h.cd?'disabled':'')+'><kbd>S</kbd>'+roles[h.id][7]+(h.cd?' · Recharging':'')+'<span>'+skillText(v,h)+'</span></button>':''
 $('#tip').textContent=h&&specialty(h)&&!v.special?specialty(h)+' · '+disciplines[h.id][h.path][1]:!h?'Watch where the enemy moves.':v.special?(h.id===1?'Select an enemy to mark.':'Select a wounded ally.'):'Move up to '+h.pace+' tiles or attack. Each costs one ◆.'
 $('#potion').textContent='Tonic × '+v.potions+(h?'   ·   Heal '+h.name+' for '+(8+(h.mods.aid||0)):'')
 $('#potion').disabled=busy||!h||!v.potions||h.hp===h.max
 $('#map').disabled=busy
 $('#end').disabled=busy
 $('#reset').disabled=busy
 $('#guide').disabled=busy
 $('#info').textContent=busy?(beat?.kind==='rescue'?'Name recovered · '+v.rescued.at(-1):v.selected<0?'Enemy turn':''):msg|| (v.warning.length?'Leave the striped tiles before the enemy turn.':'Select a hero, a lit tile to move, or a foe to attack.')
}
$('#party').onclick=e=>{
 const b=e.target.closest('button')
 if(!b||busy)return
 const h=g.party[b.dataset.unit]
 if(g.special&&g.selected===2)pick(h.pos);else choose(h.id)
}
$('#skills').onclick=e=>{
 if(busy)return
 const id=e.target.closest('button')?.id
 if(id==='basic')choose(g.selected)
 if(id==='special')skill()
}
$('#end').onclick=()=>act(null)
$('#sound').onclick=()=>{ac??=new AudioContext();ac.resume();sound=!sound;$('#sound').textContent=sound?'Sound on':'Sound off';tone(540)}
function panel(type,title,description,options){
 mode=type
 const dialog=$('dialog')
 $('#eyebrow').textContent=type==='start'?'Muster   /   A dungeon expedition':'The Bell Below'
 $('h2').textContent=title
 $('#copy').innerHTML=description
 $('#options').replaceChildren()
 for(const [label,sub,fn,disabled] of options){
  const b=document.createElement('button')
  b.innerHTML=label+(sub?'<span>'+sub+'</span>':'')
  b.disabled=!!disabled
  b.onclick=()=>{dialog.close();mode='';fn()}
  $('#options').append(b)
 }
 dialog.showModal();dialog.scrollTop=0
}
const again=()=>{try{localStorage.removeItem(key)}catch{};start()}
const back=['Return to battle','',()=>{}]
$('#reset').onclick=()=>panel('reset','Abandon this run?','Restarting clears your saved party.',[back,['Start over','',again]])
$('#guide').onclick=()=>panel('guide','Silence the bell',`<p>Defeat the Flayed Duke in the last chamber. Clear a room to choose your next route. Wounds carry over. Fallen heroes return at one-third health if anyone survives.</p>
<p>Each hero gets two actions ◆ per round. Spend them in any order. Tap a hero, then a lit tile to move or a red ring to attack. Range counts horizontal and vertical steps. Shots fly over pillars.</p>
<p>Mark with Veya before your allies strike. Orin can shield everyone and draw foes within four tiles. Sio can heal herself or another hero. Skills recharge after one full round.</p>
<p>Cross a floating gold page before the last enemy dies to recover a stolen name and 8 silver. Collect all 24 for a different ending. Green bottles restore 5 HP. Hot coals cost 2 HP per crossing. Striped tiles explode for 5 damage on the next enemy turn.</p>
<p>Claim a free item after each win. Equip it in the armory, where you can forge weapons for damage and other gear for health. Match three pieces on one hero to unlock a set bonus. Specializations unlock after the first boss.</p>
<p>1–3 select heroes, A cancels a skill, S uses it, Space ends the round. Arrows and Enter move and select. The run saves locally after each action.</p>`,[back])
$('dialog').oncancel=e=>{if(!['guide','reset'].includes(mode))e.preventDefault();else mode=''}
// Isometric stage. Ground and masonry are cached separately from animated units.
const point=p=>[425+(X(p)-Y(p))*55,119+(X(p)+Y(p))*31]
function tileAt(e){
 const b=canvas.getBoundingClientRect(),u=((e.clientX-b.left)/b.width*960-425)/55,v=((e.clientY-b.top)/b.height*650-119)/31
 const px=425+55*u,py=119+31*v
 const units=living(g).sort((a,b)=>point(b.pos)[1]-point(a.pos)[1])
 for(const unit of units){
  const [a,d]=point(unit.pos)
  if(Math.abs(px-a)<23&&Math.abs(py-d)<13)return unit.pos
 }
 for(const unit of units){
  const [a,d]=point(unit.pos)
  if(Math.abs(px-a)<(unit.boss?32:19)&&py<d&&py>d-(unit.boss?82:51))return unit.pos
 }
 const x=Math.round((v+u)/2),y=Math.round((v-u)/2)
 return x<0||y<0||x>=W||y>=H?-1:at(x,y)
}
canvas.onclick=e=>pick(tileAt(e))
canvas.onpointermove=e=>{
 if(!g||busy||e.pointerType==='touch')return
 const p=tileAt(e)
 if(hover===p)return
 hover=p
 const u=unitAt(g,p)
 $('#info').textContent=u?describe(u):g.page===p?'Stolen name · Recover for 8 silver':g.embers.includes(p)?'Hot coals · −2 HP':g.vials.includes(p)?'Tonic · +5 HP':g.blocks.includes(p)?'Pillar · Blocks movement':g.warning.includes(p)?'Blast zone · Move away':g.warning.length?'Escape the striped tiles.':'Mint tiles to move · Red rings to attack'
}
canvas.onpointerleave=()=>hover=-1
window.onkeydown=e=>{
 if(!g||$('dialog').open||busy||e.metaKey||e.ctrlKey||e.altKey||e.repeat)return
 let k=e.key.toLowerCase()
 if(k===' '||k.startsWith('arrow'))e.preventDefault()
 if(['1','2','3'].includes(k))choose(+k-1)
 if(k==='a'||k==='escape')choose(g.selected)
 if(k==='s')skill()
 if(k===' ')act(null)
 if(k==='enter'&&hover>=0){e.preventDefault();pick(hover)}
 if(k.startsWith('arrow')){
  const q=cursor+({arrowup:-W,arrowdown:W,arrowleft:-1,arrowright:1})[k]
  if(near(cursor).includes(q))hover=cursor=q
 }
}
let pen=c
function poly(points,color,stroke,width=1){
 pen.beginPath()
 for(const [x,y]of points)pen.lineTo(x,y)
 pen.closePath()
 if(color){pen.fillStyle=color;pen.fill()}
 if(stroke){pen.lineWidth=width;pen.strokeStyle=stroke;pen.stroke()}
}
const diamond=(x,y,w,h,fill,stroke,line)=>poly([[x-w,y],[x,y-h],[x+w,y],[x,y+h]],fill,stroke,line)
function oval(x,y,w,h,col){
 pen.fillStyle=col;pen.beginPath();pen.ellipse(x,y,w,h,0,0,Math.PI*2);pen.fill()
}
function glow(x,y,r,rgb,a){
 const grad=pen.createRadialGradient(x,y,0,x,y,r)
 grad.addColorStop(0,'rgba('+rgb+','+a+')');grad.addColorStop(1,'rgba('+rgb+',0)')
 pen.fillStyle=grad;pen.fillRect(x-r,y-r,2*r,2*r)
}
function block(x,y,w,h,top,left,right){
 const d=w*.56
 poly([[x-w,y],[x,y+d],[x,y+d-h],[x-w,y-h]],left)
 poly([[x+w,y],[x,y+d],[x,y+d-h],[x+w,y-h]],right)
 diamond(x,y-h,w,d,top)
}
function pillarShadow(x,y,h){
 const a=x+h*.62,b=y+h*.35
 poly([[x-38,y],[x,y-21],[a,b-21],[a+38,b],[a,b+21],[x,y+21]],'#050b16a0')
}
function pillar(x,y,h,fire){
 block(x,y,38,12,'#475560','#26303c','#141c26')
 block(x,y-12,29,h-18,'#58616a','#334151','#202a37')
 for(let j=26;j<h-5;j+=19)block(x,y-j,30,3,'#455360','#1a2432','#121b22')
 block(x,y-h+7,36,11,'#73808a','#455160','#2b3544')
 block(x,y-h-4,29,4,'#536371','#354351','#222c37')
 if(fire){
  block(x,y-h-9,21,7,'#ec8742','#713e2a','#3d2b2c')
  lights.push([x,y-h-18])
 }else{
  diamond(x,y-h-9,13,7,null,'#b9a277',2)
  diamond(x,y-h-9,5,3,'#d0b77f')
 }
}
function build(){
 burns.clear();flare=null
 staticLayer=document.createElement('canvas');staticLayer.width=960;staticLayer.height=650;pen=staticLayer.getContext('2d')
 lights=[]
 let seed=576+g.floor*321+g.branch
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const chapter=Math.floor(g.floor/4),region=[0,1,0,1,2,2,1,2][chapter]
 const stone=[['#34464e','#394c54','#3b4d54','#41535a'],['#394b65','#404f6b','#435873','#405875'],['#493947','#533e4c','#56434e','#544354']][region]
 pen.fillStyle=['#091115','#0b1021','#150e19'][region];pen.fillRect(0,0,960,650)
 glow(490,350,480,['15,104,99','44,88,163','52,132,37','131,113,95','178,115,25','194,61,11','115,53,154','157,45,37'][chapter],.62)
 for(let i=0;i<120;i++){
  const x=rand()*990,y=rand()*700
  if(y>210)diamond(x,y,rand()*30,1,'#6da0b01a')
 }
 for(let r=0;r<15;r++)for(let p=0;p<W*H;p++){
  if(X(p)+Y(p)!==r)continue
  const [x,y]=point(p)
  if(X(p)===8||Y(p)===6){
   block(x,y+49,54,44,'#192530','#19232b','#101922')
   block(x,y+23,55,4,'#40515b','#2d3742','#202a34')
  }
  block(x,y+10,55,10,'#101b25','#263140','#172332')
  diamond(x,y,53,29.7,stone[Math.floor(rand()*4)],'#62748266')
  poly([[x-51,y],[x,y-29],[x+51,y],[x,y-26]],'#c0dfe51c')
  for(let j=0;j<6;j++)diamond(x+rand()*46-23,y+rand()*20-10,rand()*6,rand()*2,'#080f191e')
  if(rand()<.26)poly([[x-38,y-8],[x-16,y-5],[x-17,y+2],[x+3,y+6],[x-20,y+3],[x-19,y-4]],'#18232e70')
  if(!X(p)||!Y(p)){
   for(const side of [-1,1]){
    if(side<0?X(p):Y(p))continue
    const a=x+side*28,b=y-16
    for(let j=0;j<2;j++){
     const px=a+side*(j?14:-14),py=b+(j?8:-8)
     for(let k=0;k<3;k++)block(px,py-k*15,14,14,'#525f69',rand()>.5?'#303c4b':'#364351','#202b38')
     block(px,py-45,15,5,'#647481','#42515f','#344455')
    }
   }
  }
 }
 for(const [p,s] of [[at(0,3),-1],[at(0,6),-1],[at(2,0),1],[at(6,0),1],[at(8,0),1]]) {
  const [x,y]=point(p)
  pillarShadow(x+s*35,y-19,63)
  pillar(x+s*35,y-19,63,true)
 }
 for(const [p,s] of [[at(0,5),-1],[at(4,0),1]]){
  const [x,y]=point(p),a=x+s*35,b=y-19
  const color=['#913748','#256e94','#a54523'][region]
  poly([[a-16,b-62],[a+16,b-62],[a+16,b-11],[a,b],[a-16,b-11]],color,'#482a2f')
  diamond(a,b-33,9,15,null,'#edc882',2);diamond(a,b-33,4,7,'#edc882')
  pen.fillStyle='#e1bb7c';pen.fillRect(a-21,b-63,42,4)
 }
 for(const p of g.embers){
  const [x,y]=point(p)
  diamond(x,y,47,25,'#2a2529','#9d5336')
  for(let i=0;i<39;i++)diamond(x+rand()*43-22,y+rand()*20-10,rand()*6,rand()*4,rand()>.65?'#ffba55':'#b94220')
  glow(x,y,46,'255,89,23',.28)
 }
 pen=c
}
function label(text,x,y,col,size=15){
 c.font='bold '+size+'px Archivo,sans-serif';c.textAlign='center';c.lineWidth=4;c.strokeStyle='#0c111b';c.strokeText(text,x,y);c.fillStyle=col;c.fillText(text,x,y)
}
// Use the same source rectangle and foot pivot for both passes.
const mask=document.createElement('canvas').getContext('2d')
mask.canvas.width=mask.canvas.height=180
function unitShadow(x,y,img,sx,sy,cell,size,feet){
 mask.globalCompositeOperation='copy'
 mask.drawImage(img,sx,sy,cell,cell,0,0,cell,cell)
 mask.globalCompositeOperation='source-in'
 mask.fillStyle='#050b16';mask.fillRect(0,0,cell,cell)
 c.save()
 c.globalAlpha=.44;c.imageSmoothingEnabled=false
 c.transform(1,0,-.62,-.35,x,y)
 c.drawImage(mask.canvas,0,0,cell,cell,-size/2,-feet,size,size)
 c.restore()
}
const burns=new Map()
let flare
function scorch(p,now){
 // Bake the charcoal into this room once. Only the embers need animation.
 if(!burns.has(p)){
  const floor=staticLayer.getContext('2d'),[x,y]=point(p)
  let seed=p+1
  for(let j=-6;j<=6;j++)for(let i=-11;i<=11;i++){
   seed=seed*16807%2147483647
   const r=i*i/100+j*j/30+seed/2147483647*.65
   if(r>1.35)continue
   floor.fillStyle=r<.82?'#0e0b12da':r<1.12?'#251719af':'#301c1866'
   floor.fillRect(x+3*i,y+3*j,3,3)
  }
 }
 burns.set(p,now)
}
function shockwave(x,y,k,frost){
 const radius=20+60*k*(2-k)
 c.save();c.globalAlpha=1-k*k
 c.fillStyle=frost?'#b2faff':'#ffe79e'
 c.beginPath()
 for(let i=0;i<3;i++)for(let a=i*2.094+.18;a<i*2.094+1.86;a+=.025){
  c.rect(x+2*Math.round(radius*Math.cos(a)/2),y+2*Math.round(radius*.56*Math.sin(a)/2),3,3)
 }
 c.fill();c.restore()
}
function impact(x,y,k){
 c.save();c.translate(x,y-25);c.globalAlpha=1-k
 c.globalCompositeOperation='lighter'
 glow(0,0,22,'255,162,56',.65)
 for(let i=0;i<8;i++){
  poly([[-2,0],[0,(i%2?10:18)*(1-k)],[2,0]],'#fff6c4')
  c.rotate(Math.PI/4)
 }
 c.restore()
}
function render(now){
 const t=now/1000
 if(beat&&now>=beat.start+beat.duration)advance(now)
 const v=view,k=beat?Math.min(1,(now-beat.start)/beat.duration):0
 c.drawImage(staticLayer,0,0)
 for(const [p,start] of burns){
  const heat=1-(now-start)/1500
  if(heat<=0)continue
  const [x,y]=point(p)
  c.globalAlpha=heat
  c.fillStyle=heat>.55?'#ffb335':'#fc521b'
  for(const [dx,dy] of [[-21,4],[-11,-9],[7,10],[19,-4],[24,6]])c.fillRect(x+dx,y+dy,3,2)
  c.globalAlpha=1
 }
 for(const [x,y] of lights){
  glow(x,y,85+5*Math.sin(t*7+x),'255,130,43',.4)
  for(let i=-1;i<=1;i++){
   const a=x+i*6,b=y+3*Math.sin(t*8+x+i)
   poly([[a-6,y],[a+4*Math.cos(t*8+i),b-25+i*i*8],[a+6,y],[a,y+5]],i?'#ff8a2e':'#ffe9a0')
  }
 }
 for(let i=0;i<44;i++)oval((i*178.4+8*Math.sin(t+i))%960,640-(t*13+i*67)%612,1.4,1.4,'#ffa84573')
 const h=hero(v),playing=!busy&&v.phase==='play'
 const reach=playing&&!v.special?paths(v,h):new Map()
 for(const p of reach.keys())diamond(...point(p),51,28,'#58eed51b','#81ecdc80',1.5)
 for(const p of v.warning){
  const [x,y]=point(p)
  diamond(x,y,52,29,'#e6263655','#ff7559',2)
  for(let i=-2;i<=2;i++)poly([[x+i*16-9,y-9],[x+i*16-6,y-9],[x+i*16+10,y+9],[x+i*16+7,y+9]],'#ff8769')
 }
 if(playing&&hover>=0){
  for(const p of reach.get(hover)||[])oval(...point(p),4,3,'#b4f9ed')
  diamond(...point(hover),52,29,'#fff1','#fff0cb',2)
 }
 if(v.page!=null){
  const [x,y]=point(v.page),a=y-19+Math.sin(t*3)*4
  glow(x,a,43,'255,191,54',.55)
  diamond(x,y,30,16,'#efa33a33','#f7cd78',2)
  poly([[x-10,a-12],[x+9,a-15],[x+11,a+9],[x-8,a+12]],'#ffe8ab','#ffb548',2)
  c.fillStyle="#ad7122";for(let i=0;i<3;i++)c.fillRect(x-6+i,a-7+i*5,11,2)
  oval(x+6,a+7,5,5,'#bc3e27')
 }
 for(const p of v.vials){
  const [x,y]=point(p)
  glow(x,y-8,25,'73,245,162',.42)
  oval(x,y-7,8,8,'#66e9ac');oval(x-3,y-9,2,3,'#fff')
  c.fillStyle='#ffe6a1';c.fillRect(x-4,y-19,8,6)
 }
 const items=v.blocks.map(p=>({p,wall:true}))
 for(const u of living(v))items.push({p:u.pos,u})
 items.sort((a,b)=>point(a.p)[1]-point(b.p)[1])
 for(const item of items){
  const {p,u,wall}=item
  let [x,y]=point(p)
  if(wall){pillarShadow(x,y,47);continue}
  const active=u.id===beat?.id,walking=active&&beat.kind==='step'
  const target=active&&beat.to!==undefined?beat.to:!u.ally&&targets(v,u)[0]?.pos
  const dx=target!=null&&target!==false?point(target)[0]-x:u.ally?55:-55
  const dy=target!=null&&target!==false?point(target)[1]-y:31
  let dir=(Math.round(Math.atan2(-dx,dy*1.7)*4/Math.PI)+8)%8
  if(walking){
   const [a,b]=point(beat.from)
   dir=(Math.round(Math.atan2(a-x,(y-b)*1.7)*4/Math.PI)+8)%8
   x=a+(x-a)*k;y=b+(y-b)*k
  }
  const focused=playing&&h===u,valid=playing&&action(v,p)
  const col=u.ally?'#80efd2':'#fc8269'
  if(focused||valid)diamond(x,y,50,28,focused?'#61ffdb42':'#fa98701a',focused?'#a0ffdf':col,3)
  const attack=active&&!walking,cast=attack&&beat.kind==='cast'
  const row=attack?(u.ally?(cast?72+Math.floor(k*12):36+Math.floor(k*24)):u.boss?20+Math.floor(k*15):14+Math.floor(k*7)):
   walking?(u.ally?12:u.boss?8:6)+Math.floor(k*(u.ally||u.boss?12:8)):
   Math.floor((t*.52+u.id*.19)%1*(u.ally?12:u.boss?8:6))
  const model=u.ally&&outfitFrame(u,dir,row),img=model||images[u.art]
  const size=model?180:u.boss?166:u.ally?136:111,feet=model?132:size*(u.ally?.79:.69)
  const cell=model?180:u.ally?112:80,sx=model?0:dir*cell,sy=model?0:row*cell
  Object.assign(item,{x,y,dx,dy,dir,attack,cast,col,focused,img,sx,sy,cell,size,feet})
  unitShadow(x,y,img,sx,sy,cell,size,feet)
  oval(x,y,u.boss?23:16,u.boss?8:6,'#050b1677')
  if(u.shield)oval(x,y,32,12,'#6eb4fc66')
 }
 if(beat?.kind==='blast')shockwave(...point(beat.pos),k,v.floor===7)
 for(const {p,u,wall,x,y,dx,dy,dir,attack,cast,col,focused,img,sx,sy,cell,size,feet} of items){
  if(wall){pillar(...point(p),47,false);continue}
  const harpoon=u.id===1&&u.worn[0]?.id===65
  if(attack&&k>(u.id===1?.56:.44)&&beat.to!==p&&u.range>1){
   const f=u.id===1?Math.max(0,(k-.56)/.44):(k-.44)/.56,tx=x+dx*f,ty=y-25+dy*f
   if(u.id===1){
    c.save();c.translate(tx,ty);c.rotate(Math.atan2(dy,dx))
    if(harpoon){
     c.fillStyle='#efc089';c.fillRect(-48,-1.5,48,3)
     poly([[6,0],[-10,-6],[-6,0],[-10,6]],'#64e5dd')
    }else{
    c.fillStyle='#fbe2a1';c.fillRect(-28,-1,28,2)
    poly([[4,0],[-6,-4],[-6,4]],'#fff7e3')
    poly([[-23,0],[-32,-4],[-32,4]],'#87ead4')
    }
    c.restore()
   }else{
    glow(tx,ty,25,cast?'113,255,186':'255,182,86',.75)
    oval(tx,ty,5,5,cast?'#8fffd9':'#ffde8c')
   }
  }
  c.drawImage(img,sx,sy,cell,cell,x-size*.5,y-feet,size,size)
  if(attack&&!cast&&(u.range===1||u.id===0)&&k>.28&&k<.94){
   const frame=Math.floor(12*(k-.28)/.66)
   c.drawImage(images[u.ally?'Steel':'Claw'],dir*64,frame*64,64,64,x+dx*.5-57,y+dy*.5-86,114,114)
  }
  const top=y-(u.boss?99:u.ally?78:68)
  c.fillStyle='#0b1016';c.fillRect(x-24,top,48,8)
  c.fillStyle=col;c.fillRect(x-22,top+2,44*u.hp/u.max,4)
  label((u.mark?'✦ ':'')+u.hp+(u.shield?' +'+u.shield:''),x,top-4,u.mark?'#ffe486':col,15)
  if(focused)diamond(x,top-29+Math.sin(t*4)*3,6,7,'#fff3b4')
 }
 if(flare&&now-flare.start<160)impact(...point(flare.pos),(now-flare.start)/160)
 if(beat&&['hurt','heal','blast','cast','rescue'].includes(beat.kind)){
  const [x,y]=point(beat.to??beat.pos)
  glow(x,y-20,50,beat.kind==='heal'?'71,255,160':'255,120,52',.75*(1-k))
  if(beat.kind==='blast')c.drawImage(images[v.floor===7?'Frost':'Ember'],0,Math.floor(k*12)*64,64,64,x-75,y-97,150,150)
  if(beat.text)label(beat.text,x+23,y-35-k*40,'#fff4c9',23)
 }
 requestAnimationFrame(render)
}

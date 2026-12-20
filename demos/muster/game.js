const roads=location.hash!=='#ember', title=roads?'Three Roads':'Emberfall', field=$('canvas'),c=field.getContext('2d'),bg=ground(roads),overlay=$('.overlay')
function resolution(){
 const scale=pixelMode?1:2
 field.width=W*scale;field.height=H*scale;c.scale(scale,scale)
 c.imageSmoothingEnabled=!pixelMode
}
resolution()
window.addEventListener('artchange',()=>{resolution();if(s)render()})
document.title=$('h1').textContent=title
$('#other').href=roads?'#ember':'#roads';$('#other').textContent=(roads?'Emberfall':'Three Roads')+' →'
window.onhashchange=()=>location.reload()
const types=['Man-at-Arms','Longbowman','Mounted-Knight'],cost=[3,4,6],keys=new Set()
let mode='loading',s,drag,audio,sound=false,best=0
try{best=Number(localStorage.getItem(title))||0}catch{}
function tone(freq,d=.11){
 if(!sound)return
 const o=audio.createOscillator(),g=audio.createGain()
 o.frequency.value=freq;g.gain.value=.045;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d)
 o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d)
}
$('#sound').onclick=()=>{audio??=new AudioContext();audio.resume();sound=!sound;$('#sound').textContent=sound?'Sound on':'Sound off';tone(550)}
function button(el,label,fn){
 const b=document.createElement('button');b.textContent=label;b.onclick=fn;el.append(b);return b
}
function state(m){
 mode=m;drag=null;keys.clear();overlay.hidden=m==='play';overlay.replaceChildren()
 $('#pause').disabled=!['play','pause'].includes(m);$('#pause').textContent=m==='pause'?'Resume':'Pause'
}
function panel(m,name,info,options){
 state(m);overlay.innerHTML='<h2>'+name+'</h2><p>'+info+'</p><div></div>'
 options.forEach(([label,fn])=>button(overlay.lastChild,label,fn))
}
function play(){state('play')}
function restart(){reset();play()}
function pause(){if(mode==='play')panel('pause','Paused','',[['Resume',play],['Restart',restart]]);else if(mode==='pause')play()}
$('#pause').onclick=pause
window.onblur=()=>{if(mode==='play')pause()}
function reset(){
 s={t:0,units:[],shots:[],fx:[],kills:0,coins:10,home:5,away:5,choice:0,wave:0,next:1.8,lane:1,seed:rng(49),
 hero:{x:240,y:140,hp:6,dir:6},speed:85,damage:2,rate:.45,cd:0,dash:0,immune:0,level:0,marks:[],blast:3}
 $('#record').textContent=best?'Best score · '+best:''
 controls()
}
function finish(win){
 const score=s.kills*10+(roads?(5-s.away)*100+s.home*20:Math.floor(s.t)*3)+(win?500:0)
 best=Math.max(score,best);try{localStorage.setItem(title,best)}catch{}
 $('#record').textContent='Best score · '+best
 tone(win?820:95,.5)
 panel('end',win?(roads?'The keep is yours':'The curse is broken'):(roads?'The gate fell':'Lost in the ruins'),s.kills+' defeated · '+score+' points',[['Play again',restart]])
}
function controls(){
 const el=$('.controls');el.replaceChildren()
 if(roads)['Guard','Archer','Knight'].forEach((name,i)=>button(el,(i+1)+' · '+name+' / '+cost[i]+'g',()=>select(i)))
 else button(el,'Dash · Space',dash)
 $('#hint').textContent=roads?'Choose a troop, then tap a road or press Q, W or E from top to bottom. Gold refills over time. Red flags warn of attacks.':'Move with WASD, arrows or drag. You fire at the closest foe. Dash through danger and escape red circles. Choose upgrades with 1–3.'
}
function select(i){s.choice=i;tone(310+i*80)}
function add(lane,i,side){
 const enemy=side<0,hp=(enemy?[7,5,15]:[10,4,15])[i]
 s.units.push({lane,x:enemy?455:25,y:lanes[lane]+5,side,hp,max:hp,n:enemy?['Gutling','Thorn-Wolf','Black-Knight'][i]:types[i],speed:(enemy?[21,36,16]:[24,20,39])[i],power:(enemy?[2,2,4]:[3,3,5])[i],range:!enemy&&i===1?119:21,cd:0})
}
function deploy(lane){
 if(mode!=='play')return
 const i=s.choice
 if(s.coins<cost[i]){tone(120);s.poor=s.t+.6;return}
 if(s.units.some(u=>u.side===1&&u.lane===lane&&u.x<40)){
  s.busy=lane;s.busyUntil=s.t+.65;tone(120);return
 }
 s.coins-=cost[i];add(lane,i,1);tone(420)
}
function spark(x,y,col){
 for(let i=0;i<9;i++)s.fx.push({x,y,vx:54*Math.cos(i*2.4),vy:54*Math.sin(i*2.4),life:.22,col})
}
function hit(u,p){
 if(u.hp<=0)return
 u.hp-=p;spark(u.x,u.y-10,'#ffdc75');tone(155,.07)
 if(u.hp<=0&&u.side!==1){s.kills++;if(roads)s.coins+=.7;if(u.boss)finish(true)}
}
function fire(u,target,power){s.shots.push({x:u.x,y:u.y-12,target,power})}
function battle(dt){
 s.coins=Math.min(25,s.coins+dt*1.06)
 if(s.t>=s.next){
  add(s.lane,s.wave%5===4?2:s.wave%3===1?1:0,-1)
  s.wave++;s.next+=Math.max(1.13,3.05-s.wave*.075);s.lane=Math.floor(s.seed()*3)
 }
 for(const u of s.units){
  if(u.hp<=0)continue
  u.cd-=dt
  const gap=v=>(v.x-u.x)*u.side
  const near=s.units.filter(v=>v.hp>0&&v.lane===u.lane&&v!==u&&gap(v)>=0).sort((a,b)=>gap(a)-gap(b))
  const target=near.find(v=>v.side!==u.side)
  if(target&&gap(target)<=u.range){
   if(u.cd<=0){
    u.cd=art[u.n].clips.attack[2];u.pending=target
   }
  }else if(u.cd<=0&&(!near.length||gap(near[0])>15))u.x+=dt*u.speed*u.side
  if(u.pending&&u.cd<art[u.n].clips.attack[2]*.52){
   if(u.range>50)fire(u,u.pending,u.power)
   else if(Math.abs(gap(u.pending))<26)hit(u.pending,u.power)
   u.pending=null
  }
  if(u.x>458||u.x<22){
   u.hp=0;spark(u.x,u.y,'white');tone(245,.3)
   if(u.side>0)s.away--;else s.home--
   if(!s.away||!s.home)return finish(!s.away)
  }
 }
}
const dist=(u,v)=>Math.hypot(u.x-v.x,u.y-v.y)
const face=(dx,dy)=>(Math.round(Math.atan2(-dx,dy)*4/Math.PI)+8)%8
function move(h,x,y){h.x=Math.max(14,Math.min(466,h.x+x));h.y=Math.max(32,Math.min(260,h.y+y))}
function dash(){
 if(mode!=='play'||s.dash>0)return
 const h=s.hero,a=h.dir*Math.PI/4
 spark(h.x,h.y,'#83ffff');move(h,-62*Math.sin(a),62*Math.cos(a));s.immune=.38;s.dash=2.4;tone(670)
}
function hurt(){
 if(s.immune>0)return
 s.hero.hp--;s.immune=1;spark(s.hero.x,s.hero.y,'#ff4646');tone(92,.2)
 if(!s.hero.hp)finish(false)
}
function upgrade(){
 s.level++
 const choose=fn=>()=>{fn();tone(720);play()}
 panel('level','Choose a spell','Upgrade '+s.level+' of 3',[
 ['1 · Power +1',choose(()=>s.damage++)],['2 · Faster bolts',choose(()=>s.rate*=.73)],['3 · Heal & haste',choose(()=>{s.hero.hp=Math.min(6,s.hero.hp+3);s.speed+=14})]])
}
function survive(dt){
 const h=s.hero
 s.cd-=dt;s.dash-=dt;s.immune-=dt
 const held=(a,b)=>Number(keys.has(a)||keys.has(b))
 let x=held('d','arrowright')-held('a','arrowleft'),y=held('s','arrowdown')-held('w','arrowup')
 if(drag){x=drag.x-h.x;y=drag.y-h.y}
 const len=Math.hypot(x,y);h.moving=len>(drag?3:0)
 if(h.moving){h.dir=face(x,y);move(h,x/len*s.speed*dt,y/len*s.speed*dt)}
 if(s.t>=s.next){
  const boss=s.t>=45&&!s.boss,angle=s.seed()*6.283
  let x=240+222*Math.cos(angle),y=140+117*Math.sin(angle)
  if(dist({x,y},h)<100){x=480-x;y=280-y}
  if(boss){s.boss=true;x=h.x<240?415:65;y=146;s.blast=1}
  const i=Math.floor(s.seed()*4),hp=boss?105:[3,2,5,7][i]
  s.units.push({x,y,n:boss?'The-Flayed-Duke':['Gutling','Ripper-Bat','Thorn-Wolf','Rime-Brute'][i],hp,max:hp,boss,speed:boss?30:[35,56,41,26][i]+s.t*.18})
  s.next+=s.boss?2:Math.max(.51,1.05-s.t*.016)
 }
 s.units.sort((a,b)=>dist(h,a)-dist(h,b))
 if(s.units.length&&s.cd<=0){
  const u=s.units[0];fire(h,u,s.damage);s.cd=s.rate
  if(!h.moving)h.dir=face(u.x-h.x,u.y-h.y)
 }
 for(const u of s.units){
  let d=dist(u,h)||.01
  u.dir=face(h.x-u.x,h.y-u.y)
  if(u.boss&&(s.blast-=dt)<=0){
   s.blast=2.2
   for(let i=-1;i<=1;i++)s.marks.push({x:h.x+i*75,y:h.y,life:.95})
  }
  u.x+=(h.x-u.x)/d*u.speed*dt;u.y+=(h.y-u.y)/d*u.speed*dt
  if(d<(u.boss?25:13)){hurt();if(mode==='end')return}
 }
 for(const m of s.marks)if((m.life-=dt)<=0){
  spark(m.x,m.y,'#ff693c');if(dist(m,h)<33)hurt();if(mode==='end')return
 }
 s.marks=s.marks.filter(m=>m.life>0)
 if(s.kills>=[5,14,26][s.level])upgrade()
}
function tick(dt){
 if(mode!=='play')return
 s.t+=dt
 if(roads)battle(dt);else survive(dt)
 if(mode==='end')return
 s.shots=s.shots.filter(b=>{
  const u=b.target,dx=u.x-b.x,dy=u.y-12-b.y,d=Math.hypot(dx,dy)
  if(u.hp<=0||mode==='end')return false
  if(d<=dt*260){hit(u,b.power);return false}
  b.x+=dx/d*dt*260;b.y+=dy/d*dt*260;return true
 })
 s.units=s.units.filter(u=>u.hp>0)
 s.fx=s.fx.filter(f=>{f.x+=dt*f.vx;f.y+=dt*f.vy;return (f.life-=dt)>0})
}
function bar(x,y,p,col,w=20){
 rect(c,x-w/2-1,y-1,w+2,4,'#211a2a');rect(c,x-w/2,y,w*p,2,col)
}
function render(){
 c.drawImage(bg,0,0)
 if(roads){
  lanes.forEach(y=>{draw(c,'Gate',17,y+12,0,s.t,'idle',76);draw(c,'Gate',463,y+12,0,s.t,'idle',76)
   bar(18,y-34,s.home/5,'#83fca6',28);bar(462,y-34,s.away/5,'#ff664a',28)})
  if(s.t<s.busyUntil){
   rect(c,4,lanes[s.busy]-15,55,15,'#17271f')
   c.fillStyle='white';c.font='10px Archivo';c.fillText('Gate busy',8,lanes[s.busy]-4)
  }
  const y=lanes[s.lane]
  rect(c,438,y-33,2,32,'#602a28');rect(c,424,y-33,15,10,'#ce3421');rect(c,430,y-32,2,5,'white');rect(c,430,y-26,2,2,'white')
  $('#hud').textContent='Home '+s.home+' / '+s.away+' Rival · '+Math.floor(s.coins)+' gold'
  $('#hud').style.color=s.t<s.poor?'#b63119':''
  Array.from($('.controls').children).forEach((b,i)=>{b.classList.toggle('active',i===s.choice);b.style.opacity=s.coins>=cost[i]?1:.6})
 }else{
  for(const m of s.marks){
   c.beginPath();c.arc(m.x,m.y,33,0,7);c.strokeStyle='#ff7356';c.stroke();c.fillStyle='#ff442977';c.beginPath();c.arc(m.x,m.y,33*(1-m.life),0,7);c.fill()
  }
  const h=s.hero
  if(s.immune<=0||Math.floor(s.t*12)%2===0)draw(c,'Spellbinder',h.x,h.y,h.dir,s.t,h.moving?'walk':s.cd>0?'cast':'idle',60)
  bar(h.x,h.y-34,h.hp/6,'#56f5cd')
  $('#hud').textContent='HP '+h.hp+'/6 · '+s.kills+' slain · '+(s.boss?'Flayed Duke':'Boss in '+Math.ceil(45-s.t)+'s')
  $('.controls button').textContent=s.dash>0?'Dash in '+s.dash.toFixed(1)+'s':'Dash · Space'
 }
 for(const u of s.units){
  const attack=roads?u.cd>0:u.boss&&s.blast>1.25
  const duration=art[u.n].clips.attack[2]
  draw(c,u.n,u.x,u.y,roads?(u.side===1?6:2):u.dir,attack?(roads?duration-u.cd:2.2-s.blast):s.t,attack?'attack':'walk',u.boss?112:roads?64:52)
  if(attack&&u.range!==119){
   const elapsed=roads?duration-u.cd:2.2-s.blast
   const phase=elapsed/duration
   if(phase>.29&&phase<.82)draw(c,u.boss?'Ember':u.side===1?'Steel':'Claw',u.x,u.y-(u.boss?28:14),roads?(u.side===1?6:2):u.dir,(phase-.29)*.72/.53,'idle',u.boss?108:56,false)
  }
  if(roads||u.boss||u.hp<u.max)bar(u.x,u.y-(u.boss?61:roads?35:26),u.hp/u.max,u.side===1?'#8affb5':'#ff635c',u.boss?56:18)
 }
 for(const b of s.shots){
  rect(c,b.x-3,b.y-2,7,5,roads?'#6c3b2d':'#ff6848');rect(c,b.x-2,b.y-1,5,2,'#fff5b1')
 }
 for(const f of s.fx)rect(c,f.x,f.y,2,2,f.col)
}
function point(e){
 const box=field.getBoundingClientRect()
 return {x:(e.clientX-box.left)*W/box.width,y:(e.clientY-box.top)*H/box.height}
}
field.onpointerdown=e=>{
 if(mode!=='play')return
 if(roads)deploy(Math.min(2,Math.floor(point(e).y/90)))
 else{field.setPointerCapture(e.pointerId);drag=point(e)}
}
field.onpointermove=e=>{if(field.hasPointerCapture(e.pointerId))drag=point(e)}
field.onlostpointercapture=field.onpointerup=field.onpointercancel=()=>drag=null
window.onkeydown=e=>{
 const k=e.key.toLowerCase()
 if([' ','arrowleft','arrowright','arrowup','arrowdown'].includes(k))e.preventDefault()
 if(e.repeat)return
 if(k==='p'||k==='escape')return pause()
 if(k===' '&&['start','end','pause'].includes(mode))return overlay.querySelector('button').click()
 if(mode==='level'&&'123'.includes(k))return overlay.querySelectorAll('button')[+k-1].click()
 if(mode!=='play')return
 keys.add(k)
 if(!roads&&k===' ')dash()
 if(roads&&'123'.includes(k))select(+k-1)
 if(roads&&'qwe'.includes(k))deploy('qwe'.indexOf(k))
}
window.onkeyup=e=>keys.delete(e.key.toLowerCase())
let last=0
function frame(now){
 const dt=Math.min(.08,(now-last)/1000);last=now
 if(mode==='play'){
  for(let left=dt;left>0;left-=1/60)tick(Math.min(left,1/60))
  render()
 }
 requestAnimationFrame(frame)
}
ready.then(()=>{
 reset();render()
 panel('start',title,roads?'Send five troops past the enemy gates before five monsters cross yours.':'Hold out for 45 seconds, then defeat the Flayed Duke. Keep moving while your spells fire.',[['Start game',play]])
 requestAnimationFrame(frame)
}).catch(e=>{overlay.textContent='Could not load sprites. Extract the entire portfolio folder and reopen this page.';console.error(e)})

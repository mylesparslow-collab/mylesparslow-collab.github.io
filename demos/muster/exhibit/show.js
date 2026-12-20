(()=>{
const places=[["Flint Hollow","01-First-Hunters",[["Dwelling",64,{"Idle":[12,3.2]}],["Campfire-Lodge",64,{"Idle":[12,3.2]}],["Fields",64,{"Idle":[12,3.2]}],["Flint-Hunter",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Ochre-Bowman",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Bone-Keeper",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Reed-Fisher",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Hide-Guard",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Ember-Bearer",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}]]],["Delta of Reeds","02-Bronze-Kingdoms",[["Dwelling",64,{"Idle":[12,3.2]}],["House-of-the-Sun",64,{"Idle":[12,3.2]}],["Fields",64,{"Idle":[12,3.2]}],["River-Pharaoh",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Nile-Archer",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Delta-Spearman",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Aegean-Guard",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Palace-Scribe",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Copper-Slinger",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}]]],["Port Aurelia","03-Classical-Armies",[["Dwelling",64,{"Idle":[12,3.2]}],["Forum",64,{"Idle":[12,3.2]}],["Fields",64,{"Idle":[12,3.2]}],["Hoplite",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Legionary",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Centurion",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Velite",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Peltast",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Immortal",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}]]],["Wolf Sound","04-Migration-Age",[["Dwelling",64,{"Idle":[12,3.2]}],["High-Hall",64,{"Idle":[12,3.2]}],["Fields",64,{"Idle":[12,3.2]}],["Shieldmaiden",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Steppe-Archer",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Saxon-Huscarl",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Raven-Seer",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Frankish-Raider",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Byzantine-Guard",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}]]],["Westmere","05-Castle-and-Court",[["Dwelling",64,{"Idle":[12,3.2]}],["Crown-Keep",64,{"Idle":[12,3.2]}],["Fields",64,{"Idle":[12,3.2]}],["King",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Queen",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Herald",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Castle-Guard",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Siege-Arbalist",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Hospitaller",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}]]],["Bellmarket","06-Market-Ward",[["Dwelling",64,{"Idle":[12,3.2]}],["Guildhall",64,{"Idle":[12,3.2]}],["Fields",64,{"Idle":[12,3.2]}],["Blacksmith",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Baker",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Fishmonger",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Brewer",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Stonemason",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Reaper",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}]]],["Jade Crossing","07-Silk-Road",[["Dwelling",64,{"Idle":[12,3.2]}],["Palace-of-Gates",64,{"Idle":[12,3.2]}],["Fields",64,{"Idle":[12,3.2]}],["Samurai",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Ashigaru",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Shinobi",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Warrior-Monk",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Horse-Archer",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Bannerman",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}]]],["Valdoro","08-Pike-and-Shot",[["Dwelling",64,{"Idle":[12,3.2]}],["Signoria",64,{"Idle":[12,3.2]}],["Fields",64,{"Idle":[12,3.2]}],["Landsknecht",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Arquebusier",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Doppelsoldner",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Cuirassier",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Halberdier",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Dragoon",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}]]],["Cape Meridian","09-Age-of-Sail",[["Dwelling",64,{"Idle":[12,3.2]}],["Admiralty",64,{"Idle":[12,3.2]}],["Fields",64,{"Idle":[12,3.2]}],["Line-Infantry",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Grenadier",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Hussar",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Lancer",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Marine",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Naval-Captain",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}]]],["Ironbridge","10-Industrial-Age",[["Dwelling",64,{"Idle":[12,3.2]}],["Exchange",64,{"Idle":[12,3.2]}],["Greenhouse",64,{"Idle":[12,3.2]}],["Union-Volunteer",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Light-Cavalry",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Sharpshooter",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Zouave",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Frontier-Scout",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Steam-Engineer",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}]]],["Sommefield","11-Great-War",[["Dwelling",64,{"Idle":[12,3.2]}],["Signal-Headquarters",64,{"Idle":[12,3.2]}],["Greenhouse",64,{"Idle":[12,3.2]}],["Trench-Raider",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Rifle-Grenadier",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Stormtrooper",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Dispatch-Rider",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Sapper",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Gas-Sentry",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}]]],["Greyhaven","12-Second-World-War",[["Dwelling",64,{"Idle":[12,3.2]}],["Operations-Hall",64,{"Idle":[12,3.2]}],["Greenhouse",64,{"Idle":[12,3.2]}],["Paratrooper",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Ranger",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Winter-Infantry",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Bazooka-Team",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Corpsman",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Resistance-Scout",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}]]],["Polar Station","13-Cold-War",[["Dwelling",64,{"Idle":[12,3.2]}],["Central-Directorate",64,{"Idle":[12,3.2]}],["Greenhouse",64,{"Idle":[12,3.2]}],["Jungle-Patrol",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Airborne",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Anti-Tank",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Marksman",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Mountain-Scout",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Radioman",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}]]],["Harbor Nine","14-Modern-Forces",[["Dwelling",64,{"Idle":[12,3.2]}],["Civic-Center",64,{"Idle":[12,3.2]}],["Greenhouse",64,{"Idle":[12,3.2]}],["Breacher",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Desert-Rifleman",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Recon-Lead",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Overwatch",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Combat-Medic",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Heavy-Gunner",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}]]],["Orbit Reach","15-Tomorrow-Corps",[["Dwelling",64,{"Idle":[12,3.2]}],["Relay-Nexus",64,{"Idle":[12,3.2]}],["Greenhouse",64,{"Idle":[12,3.2]}],["Pulse-Marine",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Railgunner",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Bastion",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Shock-Trooper",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Riot-Lancer",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Jump-Scout",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}]]],["Brackenfell","16-Guild-of-Keys",[["Dwelling",64,{"Idle":[12,3.2]}],["Adventurers-Hall",64,{"Idle":[12,3.2]}],["Fields",64,{"Idle":[12,3.2]}],["Ranger",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[24,2.08]}],["Duelist",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Bard",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Cleric",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Paladin",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Thief",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}]]],["Lunaris","17-Astral-Court",[["Dwelling",64,{"Idle":[12,3.2]}],["Mirror-Citadel",64,{"Idle":[12,3.2]}],["Fields",64,{"Idle":[12,3.2]}],["Star-Oracle",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Void-Knight",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Dawn-Seraph",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Moon-Witch",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Rune-Smith",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Archon",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}]]],["The Cinder Pit","18-Ashen-Brood",[["Nursery",64,{"Idle":[12,3.2]}],["Caldera-Throne",64,{"Idle":[12,3.2]}],["Cultures",64,{"Idle":[12,3.2]}],["Coal-Mite",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Firewing",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Cinder-Scorpion",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Basalt-Behemoth",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Ember-Drake",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Magma-Stalker",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}]]],["Tidal Choir","19-Reef-Aliens",[["Nursery",64,{"Idle":[12,3.2]}],["Mother-Reef",64,{"Idle":[12,3.2]}],["Cultures",64,{"Idle":[12,3.2]}],["Tide-Skipper",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Glass-Manta",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Reef-Reaver",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Spire-Mother",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Sailfin",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Tide-Walker",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}]]],["Array Zero","20-Machine-Swarm",[["Nursery",64,{"Idle":[12,3.2]}],["Prime-Processor",64,{"Idle":[12,3.2]}],["Cultures",64,{"Idle":[12,3.2]}],["Needle",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Flicker",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Razor",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Siege-Engine",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Wisp",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}],["Harvester",48,{"Idle":[6,1.6],"Move":[12,0.8],"Action":[16,1.24]}]]]]
const root=new URL('.',document.currentScript.src)
const $=s=>document.querySelector(s)
const sheets=new Map(), panels=new Map()
let dirty=true
for(const event of ['scroll','resize','click','change'])window.addEventListener(event,()=>{dirty=true},{passive:true})
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,time=.31
function sheet(path){
 if(!sheets.has(path)){
  const img=new Image()
  img.onload=()=>{dirty=true}
  img.src=new URL(path,root)
  sheets.set(path,img)
 }
 return sheets.get(path)
}
function sprite(c,img,col,row,cell,x,y,size){
 if(img.naturalWidth)c.drawImage(img,col*cell,row*cell,cell,cell,Math.round(x),Math.round(y),size,size)
}
function tile(parent,name,size,render,pixel=false){
 const fig=document.createElement('figure'),canvas=document.createElement('canvas'),cap=document.createElement('figcaption')
 canvas.width=canvas.height=size
 canvas.classList.toggle('pixel',pixel)
 cap.textContent=name.replaceAll('-',' ')
 fig.append(canvas,cap);parent.append(fig)
 const c=canvas.getContext('2d')
 c.imageSmoothingEnabled=!pixel
 panels.get(parent).push(t=>{c.clearRect(0,0,size,size);render(c,t)})
}
function clear(parent){
 parent.replaceChildren()
 panels.set(parent,[])
}
function selected(buttons,b){
 for(const el of buttons)el.setAttribute('aria-pressed',el===b)
}
const valley=sheet('valley.png')
const march=['Mounted-Knight','Castle-Guard','King','Longbowman','Peasant','Watch-Captain','Man-at-Arms'].map(n=>sheet('../art/world/faceted/05-Castle-and-Court/'+n+'.webp'))
const cover=$('.case__pic'),stage=document.createElement('canvas')
stage.width=355;stage.height=222;stage.setAttribute('aria-label','A procession at sunset outside Westmere')
const ctx=stage.getContext('2d');ctx.imageSmoothingEnabled=true
panels.set(cover,[t=>{
 if(!valley.naturalWidth)return
 if(!stage.isConnected)cover.replaceChildren(stage)
 ctx.drawImage(valley,-303,0)
 march.forEach((im,i)=>{
  const x=(t*28+62*i)%434-39
  sprite(ctx,im,6,6+Math.floor((t/.8+i*.23)%1*12),80,x-44,129+i%2*5,88)
 })
}])
let townPixels=false
$('#town-style').onclick=e=>{
 townPixels=!townPixels
 e.currentTarget.textContent=townPixels?'Use 3D':'Use Pixel'
 settle(city.selectedIndex)
}
const city=$('#city-list')
places.forEach(([name,id],i)=>city.add(new Option(id.slice(0,2)+' / '+name,i)))
function settle(i){
 city.selectedIndex=(i+places.length)%places.length
 const [,group,items]=places[city.selectedIndex],town=$('#town')
 clear(town)
 items.forEach(([name,size,clips],index)=>{
  const house=index<3,im=sheet('../art/world/'+(townPixels?'packs/':'faceted/')+group+'/'+name+(townPixels?'.png':'.webp'))
  if(!townPixels)size=80
  const [frames,duration]=house?clips.Idle:clips.Move
  tile(town,name,size,(c,t)=>{
   const row=Math.floor((t/duration+index*.13)%1*frames)
   sprite(c,im,index%3===2?1:7,row+(house?0:clips.Idle[0]),size,0,0,size)
  },townPixels)
 })
}
city.onchange=()=>settle(city.selectedIndex)
$('#prev-city').onclick=()=>settle(city.selectedIndex-1)
$('#next-city').onclick=()=>settle(city.selectedIndex+1)
settle(18)
let side=false,weapon=13
function outfit(button){
 if(button){
  weapon=+button.dataset.id
  selected(document.querySelectorAll('#weapons [data-id]'),button)
 }
 const target=$('#lineup')
 clear(target)
 const preset={1:'Dawn-guard',5:'Green-road',13:'Wind-archer',16:'Ash-rifle'}[weapon]
 const duration={1:1.04,5:1.08,13:1.85,16:2.25}[weapon]
 ;['muster','retro','detailed','pixel'].forEach((id,i)=>{
  const px=i===3,s=[128,160,256,48][i]
  const img=sheet(px&&weapon===5?'pixel-5.png':px?'../art/heroes/sheets/Pocket/'+preset+'.png':id+'-'+weapon+'.png')
  tile(target,['Muster','Pocket','Detailed','Pixel'][i],s,(c,t)=>{
   const frame=Math.floor(t/duration%1*24)
   sprite(c,img,px?(side?6:7):Number(side),frame+(px?36:0),s,0,0,s)
  },px)
 })
}
for(const b of document.querySelectorAll('#weapons [data-id]'))b.onclick=()=>outfit(b)
$('#turn').onclick=e=>{side=!side;e.currentTarget.textContent=side?'Front angle':'Side view'}
outfit($('#weapons button'))
let facing=0
function bosses(button){
 selected(document.querySelectorAll('#forms button:not(#rotate)'),button)
 const mode=button.textContent,px=mode==='Pixel',s=px?64:192,target=$('#horde')
 clear(target)
 ;['The-Last-Surgeon','Marrow-Tide','The-Carrion-Bride','Crown-of-Winter','The-Flayed-Duke','God-of-the-Open-Wound'].forEach((name,i)=>{
  const path=px?'../art/assets/Pixel/'+name+'.png':mode+'-'+name+'.webp'
  for(const style of ['Pocket','Muster'])if(style!==mode)sheets.delete(style+'-'+name+'.webp')
  tile(target,name,s,(c,t)=>{
   const phase=(t+i*.69)%3.58
   const frame=phase<2?Math.floor(phase*4):(px?20:8)+Math.floor((phase-2)*16/1.58)
   sprite(c,sheet(path),facing,frame,s,0,0,s)
  },px)
 })
}
for(const b of document.querySelectorAll('#forms button:not(#rotate)'))b.onclick=()=>bosses(b)
$('#rotate').onclick=()=>{facing=(facing+1)%8}
bosses($('#forms button'))
function toggle(on){
 playing=on
 $('#freeze').textContent=playing?'Pause motion':'Play motion'
}
toggle(playing)
$('#freeze').onclick=()=>toggle(!playing)
let last=performance.now()
function tick(now){
 if((playing||dirty)&&now-last>=50){
  dirty=false
  if(playing)time+=Math.min(.1,(now-last)/1000)
  last=now
  for(const [el,draw] of panels){
   const rect=el.getBoundingClientRect()
   if(rect.bottom>0&&rect.top<innerHeight)for(const paint of draw)paint(time)
  }
 }
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
})()

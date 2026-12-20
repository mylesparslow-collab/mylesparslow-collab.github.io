// Board positions are row-major. Every move, including enemy pursuit, uses the same path search.
const W=9,H=7,at=(x,y)=>y*W+x,X=p=>p%W,Y=p=>Math.floor(p/W)
const dist=(p,q)=>Math.abs(X(p)-X(q))+Math.abs(Y(p)-Y(q))
const near=p=>[p-1,p+1,p-W,p+W].filter(q=>q>=0&&q<W*H&&dist(p,q)===1)
const roles=[
 ['Orin','Guard','Dawn-guard',21,5,1,'Cleave','Bulwark','Shield all allies for 3 and lure nearby foes.'],
 ['Veya','Archer','Wind-archer',13,4,5,'Longbow','Quarry','Hit for 3 and mark. Allies deal +3 this round.'],
 ['Sio','Binder','Spellbinder',14,3,4,'Cinder','Mend','Restore 6 HP to one ally within 4 tiles.']
]
const beasts={
 bat:['Ripper-Bat',5,2,1,4],wolf:['Thorn-Wolf',8,3,1,3],
 cult:['Ash-Novice',7,3,4,2],guard:['Black-Knight',12,4,1,2],
 brute:['Rime-Brute',16,5,1,2],warden:['Tomb-Warden',13,4,3,2],
 duke:['The-Flayed-Duke',35,6,1,2],surgeon:['The-Last-Surgeon',29,5,2,2]
}
// Each door changes the formation, terrain and reward.
Object.assign(beasts,{
 skeleton:['Loose-Bones',8,3,1,3], spider:['Coffin-Mite',6,3,1,4],
 hunter:['Moon-Stalker',11,4,1,4], seer:['Hollow-Crown',10,4,5,2],
 ice:['Ice-Mauler',17,5,1,2], frost:['Frost-Giant',22,6,1,2],
 queen:['Crown-of-Winter',42,5,3,2],captain:['Ashen-Captain',18,5,1,3]
})
const regions=['Drowned Abbey','Winter Court','Cinder Keep']
const rooms=[
 [['Sunken Gate','wolf bat cult']],
 [['Salt Chapel','guard cult bat bat','Fountain','Recover 5 HP each.'],['Bone Mill','brute wolf cult','Whetstone','Basic attacks gain 1 damage.']],
 [['Ossuary','skeleton skeleton spider cult','Reliquary','Gain 4 maximum HP and heal 4 each.'],['Silk Pits','spider spider guard wolf bat','Blood pact','Heal 2 HP on every kill.']],
 [['Red Theatre','surgeon spider cult']],
 [['Frost Stair','ice wolf hunter bat','Spring','Recover 7 HP each.'],['Wolf Pass','hunter hunter cult wolf','Fleetfoot','Move one extra tile and start rooms shielded.']],
 [['Blue Gallery','seer guard hunter bat','Lens','Ranged attacks reach one tile farther.'],['Cold Forge','frost guard ice','Anvil','Orin gains 2 damage and 4 HP.']],
 [['Pale Garden','hunter seer bat guard ice','Thaw','Sio heals 3 extra HP.'],['Mirror Vault','ice cult frost wolf','Glass','Marked enemies take 2 more bonus damage.']],
 [['Frozen Throne','queen ice hunter']],
 [['Cinder Steps','captain guard cult wolf','Ember','Restore 3 HP after every victory.'],['Deep Mint','warden warden hunter bat','Purse','Find 40 silver.']],
 [['Ash Library','seer seer skeleton captain spider','Censer','All skills recharge every round.'],['Old Foundry','brute captain frost cult','Tempered','Basic attacks gain 2 damage.']],
 [['Last Refuge','guard wolf bat cult seer','Sanctuary','Restore everyone to full health.'],['Riven Bridge','frost captain warden hunter','Oath','Begin each chamber with 6 extra shield.']],
 [['Belfry','duke captain seer bat']]
]
const terrain=[
 [[2,1],[4,4],[6,2],[3,6]],[[1,2],[3,3],[5,3],[7,4]],[[2,2],[2,4],[5,1],[5,5]],
 [[3,1],[3,5],[5,3],[7,1]],[[2,1],[2,5],[6,1],[6,5]],
 [[1,1],[3,2],[3,4],[6,5],[6,1]],[[0,3],[2,5],[4,1],[4,3],[7,3]],
 [[3,0],[3,3],[3,6],[5,2],[5,4]],[[2,0],[2,2],[2,4],[4,4],[6,4],[7,1]]
]
const gear=[
 ['Watchman’s axe',28,0,'Cleave also hits adjacent foes for 3.'],
 ['Tower shield',24,0,'Bulwark shields for 5 instead of 3.'],
 ['Split string',28,1,'Each basic shot hits a second foe for 2.'],
 ['Barbed heads',24,1,'Quarry deals 6 damage.'],
 ['Saint’s lamp',26,2,'Mend also heals the other heroes for 3.'],
 ['Coal wand',23,2,'Cinder deals 3 more damage.']
]
const names=['Edda the baker','Corin the miller','Ada the scribe','Len the ferryman','Isla the weaver','Nell the potter','Fen the smith','Esme the mason','Toma the bellfounder']
function fresh(difficulty='Standard'){
 return {difficulty,seed:Math.floor(Math.random()*1e8),bag:[],found:[],party:roles.map(([name,role,art,max,power,range],id)=>({mods:{},worn:Array(6).fill(null),id,name,role,art,max,hp:max,power,range,ally:true,pace:3,cd:0})),rescued:[],kills:0,boons:[],turns:0,phase:'entry',silver:10,gear:[],route:[],potions:2}
}
const has=(g,i)=>g.gear.includes(i)
const bonus=g=>g.boons.includes('Glass')?5:3
const healPower=g=>g.boons.includes('Thaw')?9:6
const guardPower=g=>has(g,1)?5:3
function purchase(g,i){
 const item=gear[i]
 if(g.phase!=='camp'||!item||has(g,i)||item[1]>g.silver)return
 g.silver-=item[1];g.gear.push(i)
 if(i===5)g.party[2].power+=3
}
function potion(g,i){
 const h=g.party[i]
 if(!g.potions||g.phase!=='play'||!h?.hp||h.hp===h.max)return false
 g.potions--;restore(h,8+(h.mods.aid||0));return true
}
function camp(g){
 if(g.phase!=='loot')return
 g.phase='camp';stock(g)
 g.reward=10+g.enemies.length*2+(g.floor%4===3?12:0)
 g.reward+=g.party.reduce((n,h)=>n+(h.mods.gold||0),0);g.silver+=g.reward
 for(const h of g.party){
  if(!h.hp)h.hp=Math.ceil(h.max/3)
  if(g.boons.includes('Ember'))restore(h,3)
  if(g.floor%4===3)restore(h,7)
 }
 g.rested=false
}
function enter(g,floor,branch){
 const [name,pack,boon]=rooms[floor][branch]
 Object.assign(g,{name,floor,branch,round:1,phase:'play',selected:1,special:false,warning:[],report:[]})
 g.party[0].taunt=false
 g.turns++
 g.route.push(branch)
 if(boon)g.boons.push(boon)
 if(boon?.startsWith('Bounty'))g.silver+=25
 if(boon?.startsWith('Supplies'))g.potions+=3
 if(boon?.startsWith('Renewal'))g.silver+=12
 if(boon==='Purse')g.silver+=40
 for(const h of g.party){
  if(h.hp<=0)h.hp=Math.ceil(h.max/3)
  if(boon?.startsWith('Vitality')){h.max+=2;h.hp+=2}
  if(boon?.startsWith('Edge'))h.power++
  if(boon?.startsWith('Renewal'))h.hp=h.max
  if(boon==='Whetstone')h.power++
  if(boon==='Tempered')h.power+=2
  if(boon==='Lens'&&h.range>1)h.range++
  if(boon==='Anvil'&&!h.id){h.power+=2;h.max+=4;h.hp+=4}
  if(boon==='Sanctuary')h.hp=h.max
  if(boon==='Fleetfoot')h.pace++
  if(boon==='Reliquary')h.max+=4
  const recover={Fountain:5,Spring:7,Reliquary:4}
  h.hp=Math.min(h.max,h.hp+(recover[boon]||0))
  Object.assign(h,{pos:[at(2,3),at(1,4),at(1,3)][h.id],ap:2,moved:false,refund:false,struck:false,shield:(h.mods.ward||0)+2*g.boons.filter(b=>b.startsWith('Shelter')).length+(g.boons.includes('Fleetfoot')?3:0)+(g.boons.includes('Oath')?6:0),cd:0})
 }
 const spawn=[[5,3],[4,1],[7,4],[6,6],[7,2]]
 if(floor%3===1)spawn.splice(0,5,[6,2],[3,5],[7,3],[8,5],[4,0])
 if(floor%3===2)spawn.splice(0,5,[5,4],[5,1],[7,2],[4,6],[7,5])
 g.enemies=pack.split(' ').map((type,i)=>{
  const [art,base,strength,range,pace]=beasts[type], [x,y]=spawn[i]
  const scale=[.78,1,1.16][['Story','Standard','Brutal'].indexOf(g.difficulty)]
  const max=Math.ceil((base+Math.floor(floor/4)*2+(type==='duke'?43:0)+(base>25?Math.floor(floor/4)*3:0))*scale)
  const power=Math.max(1,Math.round((strength+Math.floor(floor/8))*scale))
  return {type,art,max,hp:max,power,range,pace,pos:at(x,branch?6-y:y),name:art.replaceAll('-',' '),boss:base>25,id:10+i,shield:['clay','marrow'].includes(type)?6:0}
 })
 const reserved=new Set(living(g).map(u=>u.pos))
 g.blocks=terrain[(floor+branch*3)%terrain.length].map(([x,y])=>at(x,y)).filter(p=>!reserved.has(p))
 g.embers=(floor?[at(3,2),at(4,5),at(6,3),at(5,0)].map(p=>branch?at(X(p),6-Y(p)):p):[at(4,2)]).filter(p=>!reserved.has(p)&&!g.blocks.includes(p))
 g.page=floor%4===3?null:[at(3,6),at(4,0),at(6,5),at(2,6),at(5,2),at(3,0)].slice(floor%3).find(q=>!g.blocks.includes(q)&&!reserved.has(q)&&!g.embers.includes(q))
 g.vials=[at(0,1),at(5,6)].filter(p=>!g.blocks.includes(p)&&!reserved.has(p))
}
const living=g=>[...g.party,...g.enemies].filter(u=>u.hp>0)
const unitAt=(g,p)=>living(g).find(u=>u.pos===p)
const hero=g=>g.party[g.selected]
function paths(g,u,limit=u.pace){
 const seen=new Map([[u.pos,[]]])
 for(const [p,route] of seen){
  if(route.length>=limit)continue
  for(const q of near(p)){
   if(seen.has(q)||g.blocks.includes(q)||unitAt(g,q))continue
   seen.set(q,[...route,q])
  }
 }
 seen.delete(u.pos)
 return seen
}
function targets(g,u){
 const allies=g.party.filter(h=>h.hp>0)
 const tank=g.party[0]
 if(tank.hp>0&&tank.taunt&&dist(tank.pos,u.pos)<=4)return [tank]
 return allies.sort((a,b)=>dist(a.pos,u.pos)-dist(b.pos,u.pos)||a.hp-b.hp)
}
function pursuit(g,u){
 const options=paths(g,u,64)
 let best
 for(const h of targets(g,u)){
  if(dist(h.pos,u.pos)<=u.range)return {h,path:[]}
  for(const [q,path] of options)if(dist(h.pos,q)<=u.range){
   if(!best||path.length<best.path.length)best={h,path}
   break
  }
 }
 return best
}
function action(g,p){
 const h=hero(g),v=unitAt(g,p)
 if(g.phase!=='play'||!h?.ap||h.hp<=0)return
 if(g.special){
  if(h.cd)return
  if(h.id===0&&p===h.pos)return 'shield'
  if(h.id===2&&v?.ally&&v.hp<v.max&&dist(h.pos,p)<=4)return 'heal'
  if(h.id===1&&v&&!v.ally&&dist(h.pos,p)<=h.range)return 'mark'
 }else{
  if(v&&!v.ally&&dist(h.pos,p)<=h.range)return 'attack'
  if(!v&&paths(g,h).has(p))return 'move'
 }
}
function damage(g,v,n){
 const blocked=Math.min(v.shield,n)
 v.shield-=blocked
 v.hp=Math.max(0,v.hp-n+blocked)
 if(!v.hp){
  v.ap=0
  if(!v.ally)g.kills++
 }
 return n-blocked
}
function restore(u,n){
 const old=u.hp
 u.hp=Math.min(u.max,u.hp+n)
 return u.hp-old
}
// Emit a snapshot at each beat so attacks, impacts and deaths play back in order.
function resolve(g,p,emit=()=>{}){
 const step=(u,path)=>{
  for(const q of path){
   const from=u.pos
   u.pos=q
   emit({kind:'step',id:u.id,from,to:q})
   if(g.embers.includes(q)){
    const n=damage(g,u,Math.max(0,2-(u.mods?.burn||0)))
    emit({kind:'hurt',pos:q,text:'−'+n})
    if(!u.hp)break
   }
   if(u.ally&&q===g.page){
    g.page=null
    g.rescued.push(names[g.floor-Math.floor(g.floor/4)])
    g.silver+=8
    emit({kind:'rescue',pos:q,text:'+8 silver'})
   }
   if(u.ally&&g.vials.includes(q)&&u.hp<u.max){
    g.vials=g.vials.filter(v=>v!==q)
    emit({kind:'heal',pos:q,text:'+'+restore(u,5)})
   }
  }
 }
 const hit=(u,v,n,mark=false)=>{
  emit({kind:'attack',id:u.id,pos:u.pos,to:v.pos})
  if(u.ally){
   if(!u.struck)n+=u.mods.first||0
   if(v.hp<v.max)n+=u.mods.finish||0
   if(specialty(u)==='Vanguard'&&u.moved)n+=4
   if(specialty(u)==='Sharpshooter'&&dist(u.pos,v.pos)>=4)n+=3
   u.struck=true
  }else{
   if(['knife','rift'].includes(u.type)&&v.hp<v.max)n+=3
   if(!['eye','lance'].includes(u.type))n=Math.max(1,n-(v.mods.armor||0))
  }
  const amt=damage(g,v,n)
  if(u.ally&&amt)restore(u,u.mods.leech||0)
  if(v.ally&&v.mods.riposte&&dist(v.pos,u.pos)===1)damage(g,u,v.mods.riposte)
  if(!u.ally&&amt&&u.hp&&['siren','asp'].includes(u.type))restore(u,3)
  if(!u.ally&&['fire','drake'].includes(u.type)){
   for(const a of g.party)if(a.hp&&dist(a.pos,v.pos)===1){
    const burn=damage(g,a,2)
    emit({kind:'hurt',pos:a.pos,text:'−'+burn})
   }
  }
  if(mark)v.mark=true
  if(!v.hp&&u.ally&&specialty(u)==='Executioner'&&!u.refund){u.refund=true;u.ap++}
  if(!u.ally)g.report.push(v.name+' −'+amt)
  if(!v.hp&&u.ally&&g.boons.includes('Blood pact'))restore(u,2)
  emit({kind:'hurt',pos:v.pos,text:amt?'−'+amt:'Block'})
 }
 if(g.phase!=='play')return
 if(p!==null){
  const h=hero(g),kind=action(g,p),v=unitAt(g,p)
  if(!kind)return
  h.ap--
  if(g.special)h.cd=g.boons.includes('Censer')?1:2
  g.special=false
  if(kind==='move'){
   if(!h.moved&&specialty(h)==='Outrider')h.ap++
   h.moved=true;step(h,paths(g,h).get(p))
  }
  if(kind==='heal'){
   if(specialty(h)==='Lifeweaver')v.shield+=6
   if(specialty(h)==='Chronist'&&h!==v)v.ap++
   if(has(g,4))for(const a of g.party)if(a!==v&&a.hp)restore(a,3)
   emit({kind:'cast',id:h.id,pos:h.pos,to:p})
   emit({kind:'heal',pos:p,text:'+'+restore(v,healPower(g))})
  }
  if(kind==='shield'){
   h.taunt=true
   for(const a of g.party)if(a.hp){a.shield+=guardPower(g);if(specialty(h)==='Sentinel')restore(a,2)}
   emit({kind:'cast',id:h.id,pos:p,to:p,text:'Guard'})
  }
  if(kind==='attack'||kind==='mark')hit(h,v,kind==='mark'?(has(g,3)?6:3):h.power+(v.mark&&h.id!==1?bonus(g):0),kind==='mark')
  if(kind==='attack'&&specialty(h)==='Stormcaller'){
   for(const foe of g.enemies)if(foe.hp&&dist(v.pos,foe.pos)===1)damage(g,foe,3)
  }
  if(kind==='attack'&&has(g,0)&&h.id===0){
   for(const foe of g.enemies)if(foe!==v&&foe.hp&&dist(h.pos,foe.pos)===1)damage(g,foe,3)
  }
  if(kind==='attack'&&has(g,2)&&h.id===1){
   const other=g.enemies.find(f=>f.hp&&f!==v&&dist(h.pos,f.pos)<=h.range)
   if(other)damage(g,other,2)
  }
  if(!g.enemies.some(u=>u.hp>0)){g.phase=g.floor===rooms.length-1?'won':'loot';return}
  if(!g.party.some(u=>u.hp)){g.phase='lost';return}
  if(!h.ap)g.selected=g.party.findIndex(u=>u.ap>0)
  if(g.selected>=0)return
 }
 g.selected=-1;g.special=false
 g.report=[]
 emit({kind:'foes'})
 for(const p of g.warning){
  const v=unitAt(g,p)
  if(v?.ally)emit({kind:'blast',pos:p,text:'−'+damage(g,v,5)})
 }
 g.warning=[]
 for(const u of g.enemies){
  let pace=u.type==='hop'&&u.hp<u.max?u.pace*2:u.pace
  if(u.mark&&specialty(g.party[1])==='Falconer')pace=1
  u.mark=false
  if(!u.hp)continue
  const patient=u.type==='tree'?u:u.type==='priest'?g.enemies.find(e=>e!==u&&e.hp&&e.hp<e.max):null
  if(patient&&patient.hp<patient.max)emit({kind:'heal',pos:patient.pos,text:'+'+restore(patient,4)})
  const plan=pursuit(g,u)
  if(!plan)continue
  step(u,plan.path.slice(0,pace))
  if(!u.hp)continue
  if(dist(u.pos,plan.h.pos)<=u.range)hit(u,plan.h,u.power+(['horn','tusk'].includes(u.type)&&Math.min(pace,plan.path.length)>=2?3:0))
  if(u.boss&&u.hp){
   const anchor=targets(g,u)[0]
   if(anchor){
    const row=Array.from({length:W*H},(_,i)=>i)
    if(warnings[u.type])g.warning=row.filter(q=>warnings[u.type](q,anchor.pos))
    else if(u.type==='queen')g.warning=row.filter(q=>X(q)===X(anchor.pos)||Y(q)===Y(anchor.pos))
    else if(u.type==='duke')g.warning=[...new Set(g.party.filter(a=>a.hp).flatMap(a=>[a.pos,...near(a.pos)]))]
    else g.warning=[anchor.pos,...near(anchor.pos)]
   }
  }
 }
 if(!g.party.some(u=>u.hp)){g.phase='lost';return}
 if(!g.enemies.some(u=>u.hp)){g.phase=g.floor===rooms.length-1?'won':'loot';return}
 for(const h of g.party){
  if(h.hp)restore(h,h.mods.regen||0)
  h.moved=false;h.refund=false;h.struck=false;h.shield=0;h.taunt=false;h.ap=h.hp?2:0;h.cd=Math.max(0,h.cd-1)
 }
 g.round++;g.turns++;g.selected=g.party.findIndex(h=>h.ap)
}

const regionOf=floor=>regions[Math.floor(floor/4)]
const bossInfo={
 bloom:'The Orchid strikes the target and a ring two steps away. Stand in the gap.',
 bone:'The Saint strikes both diagonals through its prey.',
 rust:'The Saint crushes three adjacent rows. Leave the striped band.',
 forge:'Forgeheart ignites alternate columns. Shift one column to escape.',
 void:'Midnight curses half the board. Move an odd number of steps.',
 surgeon:'The Last Surgeon cuts a cross into the floor. Get clear before the next enemy turn.',
 queen:'The Crown of Winter freezes a whole row and column. Move diagonally out of their intersection.',
 duke:'The Duke marks the ground beneath all three heroes. Spread out and keep an escape route open.'
}
const intro=[
 'A bell rings under the abbey. With every toll another name vanishes from the village rolls. Orin, Veya and Sio descend before anyone forgets why.',
 'Inside the Surgeon’s coat you find a clapper wrapped in a parish register. The names are still there, written in ice. The stairs lead into winter.',
 'Roots split the ice beneath the throne. A child’s voice calls from inside a flower.',
 'The flower spits out an ivory key. Under its roots stand rows of sealed tombs.',
 'Beyond the crypt an army stands at attention. Rust has eaten away their faces.',
 'The bronze sentinel falls apart. Molten metal runs down the stairs in thin streams.',
 'Inside the furnace you find a book that will not burn. Its pages point toward midnight.',
 'The sky clears. Across the bridge you can see a furnace where the Duke casts bells from stolen names. Yours are already on the molds.'
]
function start(){
 panel('start','The Bell Below','<div class="camp">'+roles.map(r=>'<span><img alt="" src="portraits/'+r[2]+'.png">'+r[0]+'</span>').join('')+'</div>'+intro[0]+'<p>Lead three heroes through 32 chambers. Each gets two actions per round. Tap a lit tile to move or an enemy ring to strike.</p>',
 ['Standard','Story','Brutal'].map((d,i)=>[d,['The full expedition','Weaker foes and more room to experiment','Stronger foes with more health'][i],()=>{g=fresh(d);enter(g,0,0);sync()}]))
}
function goMap(){
 const active=g.phase==='camp'
 let html='<div class="map">'
 for(let j=0;j<regions.length;j++){
  html+='<h4>'+regions[j]+'</h4>'
  for(let n=j*4;n<j*4+4;n++){
   const done=n<g.floor||n===g.floor&&active
   const names=g.route[n]!==undefined?rooms[n][g.route[n]][0]:rooms[n].map(a=>a[0]).join(' / ')
   html+='<div class="'+(done?'done':n===g.floor?'current':'')+'"><b>'+(done?'✓':n+1)+'</b> '+names+'</div>'
  }
 }
 html+='</div><p>'+g.difficulty+' · '+g.kills+' kills · '+g.turns+' rounds</p>'
 const returnTo=active?campMenu:()=>{}
 panel('map','The descent',html,[[active?'Return to camp':'Return to battle','',returnTo],['Equipment and blessings','',inventory]])
}
function inventory(){
 const items=g.gear.map(i=>'<p><b>'+gear[i][0]+' · '+g.party[gear[i][2]].name+'</b><br>'+gear[i][3]+'</p>')
 for(const stage of rooms)for(const [, ,title,sub] of stage)if(g.boons.includes(title))items.push('<p><b>'+title+'</b> · '+sub+'</p>')
 if(g.rescued.length)items.push('<p>Names recovered · '+g.rescued.join(', ')+'</p>')
 panel('inventory','Party gear',g.party.map(h=>'<p>'+h.name+(specialty(h)?' · '+specialty(h):'')+' · '+(h.worn.filter(Boolean).map(itemName).join(', ')||'Base kit')+'</p>').join('')+items.join(''),[['Back to the map','',goMap]])
}
function merchant(){
 const offers=g.market.map(id=>[relics[id].name+' · 18 silver',detail({id,level:0}),()=>{acquire(g,id,false);save();merchant()},g.silver<18])
 for(let i=0;i<gear.length;i++){
  const [name,cost,unit,detail]=gear[i]
  if(!has(g,i))offers.push(['Train · '+name+' · '+cost+' silver',g.party[unit].name+' · '+detail,()=>{purchase(g,i);tone(610);save();merchant()},cost>g.silver])
 }
 offers.push(['Buy a tonic · 9 silver','Restore 8 HP during combat without spending an action.',()=>{g.silver-=9;g.potions++;save();merchant()},g.silver<9])
 panel('shop','Quartermaster',g.silver+' silver · '+g.potions+' tonics. Gear goes to your pack. Training below is permanent for this run.',[['Return to camp','',campMenu],...offers])
}
function campMenu(){
 const next=g.floor+1
 const rest=()=>{g.rested=true;g.silver-=10;for(const h of g.party)restore(h,6);save();campMenu()}
 const afterBoss=next%4===0
 const rescued=g.rescued.at(-1)
 const note=g.floor%4===3?'':g.page==null?'<p>You saved '+rescued+' and found 8 extra silver.</p>':'<p>A name was lost. Cross the gold page before the last kill to save the next one.</p>'
 const text=note+(afterBoss?'<p>'+intro[next/4]+'</p>':'')+'<p>Recovered '+g.reward+' silver from '+g.name+'. '+(afterBoss?'The party recovered 7 HP each.':'')+'</p><div class="camp">'+g.party.map(h=>'<span><img alt="" src="'+portrait(h)+'">'+h.name+'<br>'+h.hp+' / '+h.max+'</span>').join('')+'</div>'
 panel('camp','Camp · '+g.silver+' silver',text,[
  ...(g.drops.length?[['Claim treasure','Choose one free item before leaving camp',treasure]]:[]),
  ['Armory · '+g.bag.length+' in pack',g.floor>=3?'Specialize heroes, forge or equip gear':'Equip, forge or sell gear',()=>armory(0)],
  ...(g.floor===3?[['Choose disciplines','New · Specialize each hero in the armory',()=>training(0)]]:[]),
  ['Choose a passage','Next stop · '+regionOf(next),passages,!!g.drops.length],
  ['Quartermaster','Equipment and healing tonics',merchant],
  [g.rested?'Rested':'Rest · 10 silver','Heal the party for 6 HP each.',rest,g.rested||g.silver<10||g.party.every(a=>a.hp===a.max)],
  ['Map and gear','',goMap]])
}
function passages(){
 const n=g.floor+1,opts=rooms[n]
 panel('route',regionOf(n),'Chamber '+(n+1)+' of 32. '+(opts.length===1?bossInfo[opts[0][1].split(' ')[0]]:'Choose your reward and the enemies you will face.'),
 [...opts.map(([name,foes,perk,desc],i)=>[name,(perk?perk+' · '+desc+'<br>':'')+foes.split(' ').map(k=>beasts[k][0].replaceAll('-',' ')+(traits[k]?' ('+traits[k]+')':'')).join(' · '),()=>{enter(g,n,i);sync()}]),['Return to camp','',campMenu]])
}
function outcome(){
 if(g.phase==='loot'){camp(g);save()}
 if(g.phase==='camp')campMenu()
 if(['lost','won'].includes(g.phase)){
  const win=g.phase==='won'
  const ending=g.rescued.length===24?'You read all 24 names aloud. For each one, a light comes on in a window far above. When the bell cracks, the whole village is there to hear it.':'The Duke falls. Sio pulls the clapper free. You take the surviving pages home. On the village green, a few doors will always stand empty.'
  const score=g.rescued.length*150+g.kills*100+g.floor*250+(win?2000:0)+g.silver
  let best=score
  try{const id=key+'-best-'+g.difficulty;best=Math.max(score,Number(localStorage.getItem(id)));localStorage.setItem(id,best)}catch{}
  panel('finish',win?'The bell falls silent':'Your party fell','<p>'+(win?ending:'The bell tolls again in '+g.name+'.')+'</p><p>'+g.difficulty+' · '+g.kills+' kills · '+g.turns+' rounds<br>'+g.rescued.length+' of 24 names recovered · Score '+score+' · Best '+best+'</p>',[['New expedition','',start]])
 }
}
$('#map').onclick=goMap
$('#potion').onclick=()=>{if(!busy&&potion(g,g.selected)){tone(800);save();msg=hero(g).name+' used a tonic.';ui()}}
$('#speed').onclick=()=>{fast=!fast;$('#speed').textContent=fast?'4× speed':'1× speed'}

Promise.all(Object.values(images).map(im=>im.decode())).then(()=>{begin();requestAnimationFrame(render)}).catch(e=>{$('#info').textContent='Could not load sprites. Open the complete game folder.';console.error(e)})

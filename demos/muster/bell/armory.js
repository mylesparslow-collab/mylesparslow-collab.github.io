const emblems=[
 'M4 21L18 7L21 3L17 4L3 18M4 13L11 20',
 'M4 19V10Q12 -3 20 10V19L15 21V14L19 11H5L9 14V21Z',
 'M4 4L8 3Q12 10 16 3L20 4L18 11L20 20L12 22L4 20L6 11Z',
 'M6 3H15V14L21 17V21H4V17L7 14Z',
 'M7 6L10 2H14L17 6L12 10ZM9 8A7 7 0 1 0 15 8',
 'M4 2L12 10L20 2M12 10L18 15L12 22L6 15Z'
]
function emblem(slot){
 return '<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="'+emblems[slot]+'"/></svg>'
}
function itemName(item){
 return relics[item.id].name+(item.level?' +'+item.level:'')
}
function detail(item){
 const r=relics[item.id],family=sets[r.set]
 return (r.owner===null?'':roles[r.owner][0]+' · ')+slots[r.slot]+' · +'+r.value+' '+effects[r.stat]+(item.level?' · +'+item.level+(r.slot?' HP':' damage'):'')+'<br>3 '+family[0]+' pieces · +'+family[4]+' '+effects[family[3]]
}
function treasure(){
 panel('treasure','Spoils of '+g.name,'Take one item for the party. Equip it in the armory.',[
  ...g.drops.map(id=>[emblem(relics[id].slot)+relics[id].name,detail({id,level:0}),()=>{
   acquire(g,id,true);save();tone(700)
   const r=relics[id]
   chooseSlot(r.owner??g.party.find(h=>!h.worn[r.slot])?.id??0,r.slot)
  }]),['Back to camp','',campMenu]])
}
const angles=[.5,.5,.5]
function fitting(h){
 const display=document.querySelector('#fitting')
 const draw=()=>{
  const model=outfitFrame(h,angles[h.id],0,true)
  if(!model){display.parentNode.textContent='Enable WebGL 2 to view outfits.';return}
  const ctx=display.getContext('2d')
  ctx.clearRect(0,0,384,384)
  ctx.drawImage(model,0,0)
 }
 for(const b of document.querySelectorAll('[data-turn]'))b.onclick=()=>{
  angles[h.id]=(angles[h.id]+Number(b.dataset.turn)+8)%8;draw()
 }
 draw()
}
function armory(id){
 const h=g.party[id],counts={}
 for(const item of h.worn)if(item){
  const set=relics[item.id].set
  counts[set]=(counts[set]||0)+1
 }
 const status=Object.entries(counts).map(([i,n])=>sets[i][0]+' '+(n>=3?n+' pieces ✓':n+'/3')).join(' · ')
 const tabs='<div class="roster">'+g.party.map(a=>'<button data-hero="'+a.id+'" aria-pressed="'+(a===h)+'"><img src="'+portrait(a)+'" alt="">'+a.name+'</button>').join('')+'</div>'
 const stats=Object.keys(h.mods).filter(k=>!['power','max','pace','range'].includes(k)).map(k=>'+'+h.mods[k]+' '+effects[k])
 panel('armory','Armory · '+g.silver+' silver',tabs+'<div class="fitting"><button aria-label="Turn left" data-turn="-1">‹</button><canvas id="fitting" width="384" height="384"></canvas><button aria-label="Turn right" data-turn="1">›</button></div><p>'+h.hp+'/'+h.max+' HP · '+h.power+' damage · '+h.range+' range · '+h.pace+' stride</p><p>'+stats.join(' · ')+'</p><small>'+status+'</small>',[
  ...slots.map((s,i)=>{
   const item=h.worn[i],count=eligible(id,i).length
   return [emblem(i)+(item?itemName(item):s),s+' · '+(count?count+' in pack':item?'Forge or remove':'Empty'),()=>chooseSlot(id,i),!item&&!count]
  }),[specialty(h)||'Specialize',g.floor<3?'Defeat the Surgeon to unlock':'Change discipline',()=>training(id),g.floor<3],['Back to camp','',campMenu]])
 fitting(h)
 for(const tab of document.querySelectorAll('[data-hero]'))tab.onclick=()=>armory(+tab.dataset.hero)
}
function eligible(id,slot){
 return g.bag.filter(item=>{
  const r=relics[item.id]
  return r.slot===slot&&(r.owner===null||r.owner===id)
 })
}
function chooseSlot(id,slot){
 const h=g.party[id],current=h.worn[slot],choices=eligible(id,slot)
 function change(item){swapItem(g,h,slot,item);save();tone(450);armory(id)}
 const actions=choices.map(item=>['Equip '+itemName(item),detail(item),()=>change(item)])
 if(current){
  const price=12+current.level*12
  if(current.level<3)actions.push(['Forge · '+price+' silver','Add 1 '+(slot?'max HP':'damage')+' to '+itemName(current),()=>{
   const hp=h.hp;swapItem(g,h,slot,null);current.level++;g.silver-=price;h.hp=hp;change(current)
  },g.silver<price])
  actions.push(['Unequip','Move to the shared pack',()=>change(null)])
 }
 for(const item of choices)actions.push(['Sell '+itemName(item)+' · 8 silver','',()=>{
  panel('sell','Sell '+itemName(item)+'?','This removes it from the expedition.',[
   ['Keep item','',()=>chooseSlot(id,slot)],['Sell for 8 silver','',()=>{
    g.bag.splice(g.bag.indexOf(item),1);g.silver+=8;save();armory(id)
   }]])
 }])
 panel('slot',h.name+' · '+slots[slot],(current?'<b>'+itemName(current)+'</b><br>'+detail(current):'Empty slot')+'<p>'+g.silver+' silver · Changes apply immediately.</p>',[
  ['Back to armory','',()=>armory(id)],...actions])
}
function training(id){
 const h=g.party[id]
 panel('training',h.name+' · Discipline','Choose one specialization. You can switch for free at camp.',[
  ...disciplines[id].map(([name,desc],i)=>[name+(h.path===i?' ✓':''),desc,()=>{
   h.path=i;save();armory(id)
  }]),['Return to armory','',()=>armory(id)]])
}

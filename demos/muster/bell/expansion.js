// Five new regions precede Cinder Keep.
Object.assign(beasts,{
 hop:['Moss-Hopper',8,3,1,5],tree:['Grove-Keeper',16,4,3,2],asp:['Hooded-Asp',9,4,2,3],
 lance:['Crypt-Lancer',13,5,2,3],priest:['Grave-Priest',9,4,5,2],marrow:['Marrow-Knight',17,5,1,2],
 tusk:['Iron-Tusk',15,5,1,4],clay:['Clay-Sentry',18,4,2,2],horn:['Horn-Lancer',13,5,2,4],
 drake:['Coal-Drake',14,5,3,3],fire:['Cinder-Priest',10,5,5,2],knife:['Red-Knife',11,5,1,5],
 rift:['Rift-Biter',13,5,1,5],eye:['Orbit-Eye',10,4,6,2],siren:['Pit-Siren',15,5,3,3],
 bloom:['Orchid-of-Hunger',48,6,3,1],bone:['The-Ossuary-Saint',53,6,2,2],rust:['Saint-of-Rust',55,7,1,3],
 forge:['Forgeheart',60,6,4,2],void:['Keeper-of-Midnight',62,7,3,2]
})
regions.splice(2,0,'Briar Sea','Ivory Catacombs','Bronze March','Ember Mines','Starless Library')
names.push('Kitt the dyer','Mara the tanner','Tess the brewer','Oren the cooper','Mae the tailor','Lars the porter','Sol the carpenter','Perrin the scout','Jon the archer','Linn the miner','Gwen the mason','Dev the cook','Lotte the clerk','Milo the novice','Nora the reader')
const chapters=[
 ['Root Gate|tree hop asp wolf','Thorn Walk|asp asp hunter hop','Sunken Orchard|tree tree hop bat','Apiary|hop asp seer spider hop','Green Chapel|tree seer asp hunter','Huntsman’s Hut|hunter wolf hunter tree','Heartwood|bloom hop asp'],
 ['Charnel Stair|lance skeleton priest spider','Shroud Hall|marrow bat priest wolf','Black Reliquary|marrow lance skeleton cult','Open Graves|priest spider skeleton lance bat','Tithing Room|lance lance priest guard','Salt Tombs|marrow marrow seer','Bone Altar|bone priest skeleton'],
 ['Clay Road|clay tusk wolf cult','Bronze Wall|horn horn guard bat','Siege Camp|tusk seer clay hunter','Broken Axle|horn brute guard wolf','Horse Gate|horn tusk lance cult','Watchtower|clay clay warden seer','Rusted Citadel|rust horn clay'],
 ['Coal Lift|drake fire knife bat','Kiln Road|knife drake cult wolf','Ore Vein|fire guard knife captain','Deep Seam|drake drake bat hunter','Slag Lake|drake tusk knife warden','Bellows|fire fire brute spider','First Furnace|forge knife drake'],
 ['Blank Index|eye siren rift bat','Blind Stair|rift rift priest guard','Mirror Room|eye eye clay wolf','Dust Archive|siren lance hunter knife','Forbidden Shelf|siren rift seer clay','Last Candle|eye marrow rift drake','Midnight|void eye rift']
]
const blessings=[
 ['Vitality','All heroes gain 2 max HP and heal 2.'],['Bounty','Gain 25 silver.'],
 ['Shelter','Gain 2 opening shield each.'],['Supplies','Gain three tonics.'],
 ['Edge','All basic attacks gain 1 damage.'],['Renewal','Heal everyone and gain 12 silver.']
]
rooms.splice(8,0,...chapters.flatMap((chapter,j)=>[0,2,4,6].map(k=>chapter.slice(k,k+2).map((s,i)=>[...s.split('|'),...(k===6?[]:[blessings[k+i][0]+' '+(j+1),blessings[k+i][1]])]))))
terrain.push([[1,2],[2,4],[5,3],[6,4],[7,5]],[[3,3],[4,3],[5,3],[6,3]],[[2,2],[3,4],[5,4],[6,2]],[[3,1],[4,1],[4,2],[4,4],[4,5],[5,5]],[[1,5],[3,2],[6,2],[6,4],[7,3]])
const warnings={
 bloom:(q,p)=>dist(q,p)===0||dist(q,p)===2,
 bone:(q,p)=>Math.abs(X(q)-X(p))===Math.abs(Y(q)-Y(p)),
 rust:(q,p)=>Math.abs(Y(q)-Y(p))<=1,
 forge:(q,p)=>X(q)%2===X(p)%2,
 void:(q,p)=>dist(q,p)%2===0
}
const slots=['Weapon','Helm','Armor','Boots','Ring','Charm']
const effects={power:'damage',max:'max HP',pace:'stride',range:'range',ward:'opening shield',regen:'HP each round',leech:'HP per hit',armor:'damage reduction',finish:'damage vs wounded foes',burn:'coal protection',gold:'silver per victory',aid:'tonic healing',first:'first strike each round',riposte:'retaliation damage'}
const sets=[
 ['Wolf','Fang|Hunting bow|Howl|Pelt|Hide|Tracks|Claw|Moonstone','power first max pace finish leech','first',3],
 ['Abbey','Mace|Psalm|Crozier|Mitre|Vestment|Sandals|Seal|Censer','ward aid max ward regen gold','regen',2],
 ['Briar','Thorn|Yew|Branch|Wreath|Bark|Roots|Burr|Seed','riposte max riposte burn leech regen','riposte',3],
 ['Ivory','Scythe|Rib bow|Spine|Mask|Mail|Treads|Signet|Tooth','finish ward armor pace power finish','finish',4],
 ['Brass','Pike|Arbalest|Rod|Visor|Plate|Sabatons|Band|Medal','range armor max ward first armor','ward',8],
 ['Cinder','Flail|Firebow|Ember|Crown|Coat|Greaves|Spark|Heart','power finish burn burn power first','power',2],
 ['Night','Saber|Starshot|Eclipse|Veil|Cloak|Steps|Orbit|Lens','leech regen ward pace finish range','leech',1],
 ['Crown','Greatsword|Warbow|Sceptre|Diadem|Mantle|Spurs|Ruby|Bell','power first armor pace leech power','power',3],
 ['Tide','Trident|Harpoon|Coral|Hood|Scales|Fins|Pearl|Shell','range max regen pace aid ward','max',8],
 ['Rook','Axe|Crossbow|Quill|Helm|Harness|March|Key|Token','first gold max burn gold aid','gold',9]
]
const values={power:1,max:4,pace:1,range:1,ward:4,regen:1,leech:1,armor:1,finish:2,burn:2,gold:4,aid:4,first:2,riposte:2}
const relics=sets.flatMap(([family,titles,stats],set)=>titles.split('|').map((title,i)=>{
 const slot=Math.max(0,i-2),stat=stats.split(' ')[slot]
 return {name:family+' '+title,set,slot,owner:i<3?i:null,stat,value:values[stat]+(slot===0&&stat==='power'?1:0)}
}))
function outfit(h){
 const totals={},counts={}
 const add=(s,n)=>totals[s]=(totals[s]||0)+n
 for(const item of h.worn)if(item){
  const r=relics[item.id]
  add(r.stat,r.value)
  if(item.level)add(r.slot===0?'power':'max',item.level)
  counts[r.set]=(counts[r.set]||0)+1
  if(counts[r.set]===3)add(sets[r.set][3],sets[r.set][4])
 }
 return totals
}
function swapItem(g,h,slot,item){
 if(g.phase!=='camp'||!g.party.includes(h)||!slots[slot])return
 const r=item&&relics[item.id]
 if(item&&(!g.bag.includes(item)||r.slot!==slot||r.owner!=null&&r.owner!==h.id))return
 const old=h.worn[slot],before=outfit(h)
 if(item)g.bag.splice(g.bag.indexOf(item),1)
 if(old)g.bag.push(old)
 h.worn[slot]=item
 const after=h.mods=outfit(h)
 for(const key of ['max','power','pace','range'])h[key]+=(after[key]||0)-(before[key]||0)
 h.hp=Math.min(h.hp,h.max)
}
function stock(g){
 const pool=relics.map((r,i)=>i).filter(i=>!g.found.includes(i))
 const family=Math.floor(g.floor/4)
 const picks=[]
 let seed=g.seed+g.floor*753
 while(pool.length&&picks.length<7){
  seed=seed*16807%2147483647
  const local=pool.filter(id=>relics[id].set===family)
  const options=picks.length<2&&local.length?local:pool
  const id=options[seed%options.length]
  picks.push(id);pool.splice(pool.indexOf(id),1)
 }
 g.drops=picks.splice(0,g.floor%4===3?3:2)
 g.market=picks
 g.claimed=null
}
function acquire(g,id,free){
 const src=free?g.drops:g.market
 if(g.phase!=='camp'||!src.includes(id)||(!free&&g.silver<18))return
 if(free){g.claimed=id;g.drops=[]}else{g.silver-=18;src.splice(src.indexOf(id),1)}
 g.found.push(id);g.bag.push({id,level:0})
}
const disciplines=[
 [['Sentinel','Bulwark also heals each hero for 2.'],['Vanguard','Deal 4 extra damage after moving this round.'],['Executioner','Your first kill each round refunds an action.']],
 [['Falconer','Quarry slows its target to one step.'],['Sharpshooter','Deal 3 extra damage from four or more tiles away.'],['Outrider','Your first move each round costs no action.']],
 [['Lifeweaver','Mend also grants 6 shield.'],['Stormcaller','Cinder arcs to all foes adjacent to the target for 3.'],['Chronist','Mend grants another hero one action.']]
]
const traits={
 tree:'Regrows 4 HP each turn',priest:'Heals a wounded ally for 4',siren:'Drains 3 HP on hit',
 asp:'Drains 3 HP on hit',knife:'Deals +3 to wounded heroes',rift:'Deals +3 to wounded heroes',
 clay:'Starts with 6 shield',marrow:'Starts with 6 shield',horn:'Charge adds 3 damage after two steps',
 tusk:'Charge adds 3 damage after two steps',fire:'Scorches adjacent heroes for 2',drake:'Scorches adjacent heroes for 2',
 eye:'Ignores armor',lance:'Ignores armor',hop:'Leaps twice as far when wounded'
}
function specialty(h){return disciplines[h.id][h.path]?.[0]}

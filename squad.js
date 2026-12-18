const contracts=[
 [[1,'Destroy Matins'],[5,'Destroy Tollkeeper with a Knight'],[13,'Repair 25 HP with Mend in one battle']],
 [[10,'Destroy Huntsman'],[18,'Destroy a hostile from 4+ tiles away'],[29,'Win by the end of round 7']],
 [[26,'Destroy Opal'],[2,'Destroy 2 hostiles with the same frame in one battle'],[7,'Win with all four frames alive']],
 [[21,'Destroy Cantor'],[15,'Destroy Vow before Cantor'],[23,'Hit 2 hostiles with one attack']],
 [[3,'Destroy Sovereign'],[27,'Destroy Throne from higher ground'],[31,'Win with at least 3 frames alive']]
]
const jobs=new Map(contracts.flatMap((row,map)=>row.map(([id,goal])=>[id,{map,goal}])))
const allowed=i=>!jobs.has(i)||progress.earned.includes(i)
if(!Array.isArray(progress.earned)){
 progress.earned=progress.team.filter(i=>jobs.has(i))
 for(let j=0;j<(progress.won?5:progress.level);j++)progress.earned.push(contracts[j][0][0])
 progress.earned=[...new Set(progress.earned)]
}
progress.team=[...new Set([...progress.team,0,9,12,19])].filter(i=>roster[i]&&allowed(i)).slice(0,4)
if(progress.won&&progress.level===4){progress.won=false;progress.level=5}
save()
let slot=0,results=[],repairs=0,kills=new Map()
function goals(map){
 if(map===5)return briefing(map);return briefing(map)+'<div class="contracts">'+contracts[map].map(([i,goal])=>'<div class="'+(allowed(i)?'done':'')+'"><b>'+(allowed(i)?'✓ '+names[i]+' unlocked':'Unlock '+names[i])+'</b><br>'+goal+'</div>').join('')+'</div>'
}
function award(j){
 const i=contracts[nMap][j][0]
 if(allowed(i))return
 progress.earned.push(i);results.push(names[i]);save()
}
function recordKills(a,targets){
 if(a.bad||nMap==5)return
 const dead=targets.filter(o=>o.bad&&!o.hp)
 if(dead.some(o=>o.boss))award(0)
 kills.set(a,(kills.get(a)||0)+dead.length)
 if(nMap==0&&a.role==0&&dead.some(o=>o.id==0))award(1)
 if(nMap==1&&dead.some(o=>dist(a,o)>=4))award(1)
 if(nMap==2&&kills.get(a)>=2)award(1)
 if(nMap==3){
  if(dead.some(o=>o.id==15)&&u.some(o=>o.bad&&o.id==19&&o.hp>0))award(1)
  if(targets.length>=2)award(2)
 }
 if(nMap==4&&dead.some(o=>o.id==23&&tile(a).z>tile(o).z))award(1)
}
function rewards(){return results.length?'<div class=reward>Unlocked · '+results.join(' / ')+'</div>':''}
function squadCards(){
 return roster.map(o=>{
 const i=o.id,j=jobs.get(i),locked=!allowed(i),sel=progress.team.includes(i)
 return '<button type="button" class="card frame '+(sel?'sel ':'')+(locked?'locked':'')+'" aria-pressed="'+sel+'" '+(locked?'disabled':'onclick="choose('+i+')"')+'><canvas width=208 height=208></canvas><span><strong>'+o.name+'</strong>'+classes[o.role]+' · '+skills[o.role]+'<br>'+(locked?'<em>Locked · '+fields[j.map]+'</em><br>'+j.goal:'HP '+o.max+' · ATK '+o.power+'<br>Move '+o.move+' · RNG '+o.range+'<br>Speed '+o.speed+'<br><b class=number>'+(sel?'Squad '+(progress.team.indexOf(i)+1):'')+'</b>')+'</span></button>'
 }).join('')
}
function slots(){
 $('slots').innerHTML=progress.team.map((i,j)=>button((j+1)+' '+names[i],'focusSlot('+j+')',slot==j?'target':'')).join('')
 $('swap').textContent='Next swap: '+names[progress.team[slot]]+'. Tap any slot to change it.'
}
function focusSlot(j){slot=j;slots()}
function choose(i){
 if(!allowed(i))return
 const a=progress.team,existing=a.indexOf(i)
 if(existing>=0)slot=existing
 else{a[slot]=i;slot=(slot+1)%4;save()}
 document.querySelectorAll('.frame').forEach((card,id)=>{
  let index=a.indexOf(id)
  card.classList.toggle('sel',index>=0);card.setAttribute('aria-pressed',index>=0)
  const badge=card.querySelector('.number')
  if(badge)badge.textContent=index<0?'':'Squad '+(index+1)
 })
 slots();info(i,false)
}
function hangar(map){
 let sk=Number.isInteger(map),n=sk?map:progress.level;slot=0
 show('hangar','<div class="box pick"><div class=row><h3>'+fields[n]+' · '+roster.filter(o=>allowed(o.id)).length+'/32</h3>'+button(!sk&&progress.won?'Epilogue':'Deploy',sk?'battle('+n+')':progress.won?'story()':'battle()','hot')+'</div><div id=slots></div><div id=swap class=muted aria-live=polite></div><div id=info class=muted></div></div>'+goals(n)+'<div class=grid>'+squadCards()+'</div>')
 slots();paint(roster)
}

const encounters={
 2:{title:'Opal',attack:'Furnace Burst',strength:26,pattern:'3×3 blast, expanding to 5×5',hp:182,items:[[3,4,'Aegis','#61efff','Reduce incoming damage by 35%'],[5,8,'Siege gun','#ffbd62','Add 14 damage to attacks']]},
 5:{title:'Vesper Rex',attack:'Orbital Cross',strength:34,pattern:'Full row and column, adding diagonals',hp:260,items:[[4,2,'Aegis','#61efff','Reduce incoming damage by 35%'],[4,8,'Arc blade','#ffbd62','Add 17 damage to attacks'],[7,5,'Phase key','#ef9fff','Extend weapon range by one tile']]}
}
let raid=null,loot=[],lastItem=null,warning=[]
function briefing(n){
 const r=encounters[n]
 if(!r)return ''
 return '<aside class=brief><b>Boss · '+r.title+'</b><div>Target any of the four boss tiles. End a move on each beacon to break the boss barrier. Equipment benefits the whole squad. At half HP the boss expands its barrage.</div>'+r.items.map((i,j)=>'<div style="color:'+i[3]+'">'+(j+1)+' · '+i[2]+' — '+i[4]+'</div>').join('')+'<div>'+ r.attack+' · '+r.pattern+' at half HP. Move off red tiles or guard before the boss acts last.'+'</div></aside>'
}
function setupRaid(n){
 raid=encounters[n]||null;warning=[];lastItem=null
 loot=(raid?.items||[]).map(([x,y,name,color,detail],j)=>({x,y,name,color,detail,j,got:false}))
 if(!raid)return
 const boss=u[8]
 Object.assign(boss,{x:9,y:4,raid:true,hp:raid.hp,max:raid.hp,move:2,speed:3,power:n==2?23:26,range:3})
}
function barrier(){return loot.some(i=>!i.got)}
function landing(o,undo){
 if(!raid||o.bad)return
 if(undo){if(lastItem){lastItem.got=false;log='Pickup undone.'}lastItem=null;return}
 lastItem=loot.find(i=>!i.got&&!dist(i,o))
 if(lastItem){lastItem.got=true;log=lastItem.name+' equipped. '+lastItem.detail+'.'+(barrier()?'':' Barrier broken!')}
}
function raidDamage(a,b,value){
 if(b.raid&&barrier())return 0
 if(!a.bad&&loot[1]?.got)value+=nMap==2?14:17
 if(a.bad&&loot[0]?.got)value*=.65
 return value
}
let aim=null
function raidRound(){
 warning=[];aim=null
 if(!raid||!u[8].hp)return
 const living=u.filter(o=>o.hp&&!o.bad),rage=u[8].hp<=raid.hp/2
 // Lock a zone for the entire round, preferring groups over isolated targets.
 let best=-1
 for(const c of tiles){
  if(c.block)continue
  const covers=t=>{
   const dx=abs(t.x-c.x),dy=abs(t.y-c.y)
   return nMap===2?Math.max(dx,dy)<=(rage?2:1):!dx||!dy||(rage&&dx===dy)
  }
  let score=living.reduce((sum,o)=>sum+(covers(o)?100-dist(c,o):0),0)
  if(living.length)score-=dist(c,living[(round-1)%living.length])*.1
  if(score>best){best=score;aim=c;warning=tiles.filter(t=>!t.block&&covers(t))}
 }
}
function bossTurn(){
 const a=actor
 const near=c=>Math.min(...u.filter(o=>!o.bad&&o.hp).map(o=>dist({...c,raid:true},o)))
 const spot=[tile(a),...moves(a)].sort((c,d)=>near(c)-near(d))[0]
 moveTo(spot,()=>{
  mode='busy'
  const hits=u.filter(o=>!o.bad&&o.hp&&warning.includes(tile(o))).map(o=>({
   o,d:Math.min(o.hp,Math.ceil(raidDamage(a,o,raid.strength)*(o.guard?.5:1)*(a.weak?.65:1)))
  }))
  anim={a,b:aim,area:true,hits,start:performance.now()}
  log=raid.title+' · '+raid.attack
  ui()
  later(()=>{
   for(const {o,d} of hits)o.hp-=d
   a.weak=false
   log=raid.attack+' · '+(hits.length?hits.map(({o,d})=>o.name+' −'+d).join(' / '):'Squad evaded!')
   ui()
  },560)
  later(()=>{anim=null;warning=[];advance()},1610)
 })
}
function barrageFx(k){
 const [x,y]=pos(anim.a),[cx,cy]=pos(anim.b),heat=nMap===2
 const color=heat?'#ff622f':'#b87aff'
 g.save()
 if(k<.36){
  const f=k/.36
  line(x,y-89,cx,cy,color,3)
  const px=x+(cx-x)*f,py=y-89+(cy-y+89)*f-120*Math.sin(f*Math.PI)
  rect(px-11,py-11,22,22,color);rect(px-6,py-6,12,12,cream)
 }else{
  const f=(k-.36)/.64
  for(const t of warning){
   let [i,j]=pos(t)
   g.globalAlpha=Math.max(0,1-f*1.35)
   poly(color,i-51,j,i,j-27,i+51,j,i,j+27)
   let h=heat?95*Math.sin(Math.PI*Math.min(1,f*1.6))*(.6+((t.x*5+t.y)%7)/10):240
   line(i,j,i,j-h,color,heat?26:10);line(i,j,i,j-h*.89,cream,heat?10:4)
   for(let z=-1;z<=1;z++)rect(i+z*42*f,j-107*f+z*z*24*f,6,6,cream)
  }
  g.globalAlpha=1
  g.textAlign='center';g.font='bold 28px monospace';g.lineWidth=6;g.strokeStyle=ink;g.fillStyle=cream
  for(const {o,d} of anim.hits){
   const [i,j]=pos(o)
   g.strokeText('−'+d,i,j-83-f*38);g.fillText('−'+d,i,j-83-f*38)
  }
 }
 g.restore()
}
function objective(){
 if(!raid)return ''
 let boss=u[8]
 return '<div class=mission><b>'+raid.title+' · '+boss.hp+' HP · '+(boss.hp?(barrier()?'Shielded':boss.hp<=raid.hp/2?'Overdrive':'Exposed'):'Destroyed')+'</b><div>'+loot.map(i=>'<span style="color:'+i.color+'">'+(i.got?'✓ ':i.j+1+' ')+i.name+'</span>').join(' · ')+'</div>'+(barrier()?'Land on all numbered tiles. ':'')+(boss.hp?raid.attack+' · '+(anim?.area?'Firing!':'Red tiles fire last. Move or guard.'):'Eliminate the escorts.')+'</div>'
}
function markers(){
 if(!raid)return
 for(let t of warning){
  let [x,y]=pos(t);poly('#fa23443d',x-50,y,x,y-26,x+50,y,x,y+26)
  g.lineWidth=3;g.strokeStyle='#ff435b';g.stroke()
  for(let d of [-1,1])line(x-11,y-7*d,x+11,y+7*d,'#ff5366',4)
 }
 for(let i of loot)if(!i.got){
  let [x,y]=pos(i),f=i.color
  poly(ink,x-49,y,x,y-26,x+49,y,x,y+26);g.strokeStyle=f;g.lineWidth=5;g.stroke()
  g.save();g.translate(x,y-3+Math.sin(performance.now()/250)*3)
  if(!i.j)poly(f,-25,-10,-12,-15,1,-10,-2,5,-12,14,-23,5)
  else if(i.j==1){poly(f,-25,6,-5,-18,1,-19,1,-12,-20,11);line(-25,-2,-12,11,f,4)}
  else{rect(-21,-14,16,16,f);rect(-16,-10,6,6,ink);rect(-16,0,6,15,f);rect(-11,7,6,6,f)}
  g.font='bold 30px monospace';g.fillStyle=cream;g.fillText(i.j+1,5,12);g.restore()
 }
 for(const t of warning)if(loot.some(i=>!i.got&&tile(i)===t)){
  const [x,y]=pos(t);poly('#ff365553',x-51,y,x,y-27,x+51,y,x,y+27);g.strokeStyle='#ff3655';g.lineWidth=5;g.stroke()
 }
}
function aura(o,x,y){
 if(!o.raid||!barrier())return
 g.save();g.strokeStyle='#9ef5ff';g.lineWidth=3;g.fillStyle='#79e8ff22';g.beginPath()
 for(let i=0;i<6;i++)g.lineTo(x+106*Math.cos(i*Math.PI/3),y-76+109*Math.sin(i*Math.PI/3))
 g.closePath();g.fill();g.stroke();g.restore()
}
// Rectangles use their northwest cell as anchor. Grid distance is edge to edge.
function edgeDistance(a,b){
 const ar=a.raid?1:0,br=b.raid?1:0
 return Math.max(0,b.x-a.x-ar,a.x-b.x-br)+Math.max(0,b.y-a.y-ar,a.y-b.y-br)
}
function footprint(p){
 return [p,tile({x:p.x+1,y:p.y}),tile({x:p.x,y:p.y+1}),tile({x:p.x+1,y:p.y+1})]
}
function fits(o,c){
 if(c.x>=13||c.y>=10)return false
 const cells=footprint(c)
 return cells.every(t=>!t.block&&(!at(t)||at(t)===o)&&!loot.some(i=>!i.got&&!dist(i,t)))&&Math.max(...cells.map(t=>t.z))-Math.min(...cells.map(t=>t.z))<=1
}
function bossBase(x,y,ready){
 let f=ready?'#ff7056':'#cf98ff'
 g.save()
 for(let i of [-1,1])for(let j of [-1,1]){
  let a=x+(i+j)*26,b=y+(i-j)*14
  poly('#28103399',a-51,b,a,b-27,a+51,b,a,b+27);g.strokeStyle=f;g.lineWidth=3;g.stroke()
 }
 g.restore()
}

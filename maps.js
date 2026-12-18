const fields=['Frostgate Pass','The Split Viaduct','Crucible Works','Royal Call Center','Royal Tower','Orbital Vault'],desc=['Climb the snowy ridge through stands of pine.','Cross the ravine on three narrow rail spans.','Thread the walkways between molten casting pits.','Fight down the aisles of the Royal Dynamics dispatch floor.','Cross the marble lobby to the executive lift.','Cross the broken orbital platform above the lake.']
let nMap=0,practice=false,terrain,sorted,reachable=[],selected=3
const tiles=Array.from({length:154},(_,i)=>({x:i%14,y:F(i/14)})),dist=(a,b)=>edgeDistance(a,b),tile=o=>tiles[o.y*14+o.x],at=a=>u.find(o=>o.hp>0&&!dist(o,a)),pos=a=>[600+(a.x-a.y)*52,126+(a.x+a.y)*28-tile(a).z*14+(a.raid?28:0)],later=(fn,ms)=>{let id=epoch;setTimeout(()=>{if(id==epoch)fn()},ms)}
function field(n){
nMap=n
for(let a of tiles){let {x,y}=a,X=abs(x-6.5),Y=abs(y-5),kind='',z=0
if(n==0){z=Math.max(0,3-F(X)-+(y==5));if([0,10].includes(y)&&x%3!=0||[2,4,8,11].includes(x)&&[2,7].includes(y)||x==6&&[3,4,8].includes(y))kind='fir'}
if(n==1){if(X<3&&![1,5,9].includes(y))kind='gap';else if(X>=3&&[1,5,9].includes(y)&&[3,10].includes(x))kind='signal';z=+(X<4)+ +(y==5)}
if(n==2){if((X<4&&[2,3,7,8].includes(y)&&![5,9].includes(x))||(X<1&&[0,1,9,10].includes(y)))kind='lava';if([2,11].includes(x)&&[1,5,9].includes(y))kind='tank';z=+(y==5)+ +(X<2&&y==5)}
if(n==3){if([3,4,6,7,9,10].includes(x)&&[2,3,6,7].includes(y))kind='desk';if(y==0&&[1,2,10,11,12].includes(x))kind='server';if(y==10&&[3,9].includes(x))kind='water';if(y==0&&x==13)kind='fir'}
if(n==4){z=Math.max(0,4-F(X*.8+Y*.7));if([3,6,9,12].includes(x)&&[1,9].includes(y)||[4,9].includes(x)&&[3,7].includes(y))kind='column';if(x==13&&y==5)kind='throne'}
if(n==5){z=+(X<4)+ +(Y<2&&X<3);if(X<3&&[1,3,7,9].includes(y)&&x!=7)kind='gap';if([0,13].includes(x)&&[0,10].includes(y))kind='column'}
Object.assign(a,{z,kind,block:!!kind&&kind!='signal'})}
sorted=[...tiles].sort((a,b)=>a.x+a.y-b.x-b.y)
terrain=document.createElement('canvas');terrain.width=1360;terrain.height=840;g=terrain.getContext('2d');seed=123
if(n==3){for(let d of [-1,1]){g.save();g.translate(600,96);g.scale(d,1);g.transform(1,28/52,0,1,0,0);let w=d<0?572:728;rect(0,-90,w,96,'#74879f');rect(0,-91,w,7,'#ccddeb');rect(0,-11,w,13,'#2a3b54');for(let i=12;i<w-84;i+=104){rect(i,-74,88,51,ink);rect(i+4,-70,80,43,'#8bd7f4');rect(i+42,-70,4,44,'#405778');for(let j=0;j<8;j++)rect(i+5+j*10,-29-rand()*22,7,24,'#496d99');rect(i+4,-25,80,7,'#304765')}g.restore()}
g.save();g.translate(754,95);g.transform(1,28/52,0,1,0,0);rect(0,0,316,67,'#12243e');g.fillStyle=ice;g.font='bold 25px monospace';g.fillText('ROYAL CALL CENTER',25,29);g.fillStyle='#ffbd6a';g.font='bold 18px monospace';g.fillText('QUEUE  124   HOLD  11:08',23,54);g.restore()}
for(let a of sorted){let [i,j]=pos(a),{x,y,z,kind}=a;g.save();g.translate(i,j);let h=24+14*z
if(kind=='gap'){g.restore();continue}
poly(['#4e667e','#373953','#502a39','#2d354f','#554557','#27194d'][n],-52,0,0,28,0,28+h,-52,h);poly(['#7894aa','#565672','#904135','#42536a','#847181','#6037a0'][n],52,0,0,28,0,28+h,52,h)
let fill=[['#b2d3e2','#cde5ec'],['#606374','#777382'],['#57424d','#695360'],['#639691','#6ea5a1'],['#b3a1a1','#dfc9ac'],['#494071','#635193']][n][(x+y)%2]
if(n==4&&abs(y-5)<=1)fill=y==5?'#a9324a':'#81233c'
if(n==3&&[4,5,9].includes(y))fill='#b59778'
if(kind=='lava')fill='#fa531c'
poly(fill,-51,0,0,-27,51,0,0,27)
line(-49,0,0,-26,'#fff5ed66',2)
for(let k=0;k<12;k++){let tx=rand()*54-27,ty=rand()*19-10;rect(tx,ty,rand()*6+1,2,kind=='lava'?'#ffe061':k%2?'#191e381e':'#fff8ea22')}
if(n==1&&[1,5,9].includes(y)){for(let f of [-18,0,18])line(f-19,f*.538+10,f+19,f*.538-10,'#332631',6);for(let d of [-11,11]){line(-26+d,-14-d*.538,26+d,14-d*.538,ink,6);line(-26+d,-15-d*.538,26+d,13-d*.538,SILVER,2)}}
if(n==2&&!kind){for(let d of [-1,1])for(let k=0;k<4;k++)line(-18+k*9,-7+d*4,-12+k*9,-4+d*4,ink,2)}
if(n==5){line(-49,0,0,26,'#b997ff',2);if(x==7||y==5)poly('#65eafb',-10,0,0,-5,10,0,0,5)}
if(n==4&&abs(y-5)==1)line(-26-ySign(y)*19,-14+ySign(y)*10,26-ySign(y)*19,14+ySign(y)*10,'#f7ca74',4)
if(kind)prop(kind,x,y)
g.restore()}}
const SILVER='#d7eaf1',ySign=y=>Math.sign(y-5)
function prop(k,x,y){
function box(x,y,w,h,f,b){rect(x,y,w,h,b);rect(x+3,y+2,w-6,h-5,f);rect(x+3,y+2,w-6,3,'#ffffff55')}
if(k=='desk'){
g.save();g.transform(1,.32,0,1,0,-6)
box(-42,-45,84,48,'#475978',ink);rect(-36,-39,10,11,'#fff2a1');rect(-34,-8,5,23,ink);rect(24,-8,6,22,ink);box(-39,-14,78,14,'#ecbe89','#744b40')
rect(-5,-21,6,10,ink);box(-21,-39,39,24,'#6ed8df',ink);for(let l=0;l<3;l++)rect(-15,-32+l*4,18+l*3,2,'#1d5176');rect(-17,-10,31,5,'#e0eaf2');rect(22,-15,9,8,'#f8f0db');rect(23,-15,7,2,'#643824');g.restore()
rect(-18,12,23,4,ink);rect(-9,4,5,15,ink);box(-22,-12,30,21,'#233550',ink);rect(-18,-10,22,3,'#7390ab')}
if(k=='server'||k=='water'){box(-21,-63,42,67,k=='water'?'#e1edf4':'#243150',ink);if(k=='server'){for(let j=0;j<5;j++){rect(-16,-55+j*11,31,8,ink);rect(6,-53+j*11,6,3,j%2?ice:fire)}}else{box(-14,-87,28,31,'#51b6de','#304469');rect(-10,-39,20,18,ink);rect(-6,-38,4,5,fire)}}
if(k=='fir'){rect(-5,-21,10,26,'#553d41');for(let j=0;j<3;j++){let w=37-j*7,h=-6-j*18;poly('#144852',-w,h,0,h-50,w,h,0,h+8);poly('#377574',0,h-50,w,h,0,h+6);poly('#f1f6ef',-w*.8,h-9,0,h-51,w*.8,h-9,6,h-16,-4,h-8,-13,h-14);rect(j*13-14,h,6,5,j==1?fire:'#ffdc71')}}
if(k=='tank'||k=='column'){box(-25,-12,50,19,'#86737a',ink);box(-17,-68,34,62,k=='tank'?'#474159':'#efdab9',ink);rect(-9,-63,6,50,k=='tank'?fire:'#b5a8a3');box(-23,-79,46,16,k=='tank'?'#e97b3d':'#d79847',ink)}
if(k=='throne'){box(-26,-77,52,80,'#9b1f42','#edac46');box(-34,-22,68,26,'#68223f','#ffbb55')}
if(k=='signal'){rect(-31,-36,5,38,ink);rect(-33,-38,9,9,fire)}}
function atlas(i=3){selected=i;show('atlas','<div class=row><h2>Skirmish</h2>'+button('Edit squad','hangar(selected)')+button('Deploy here','battle(selected)','hot',progress.team.length!=4)+'</div><nav>'+fields.map((name,j)=>button(name,'atlas('+j+')',i==j?'sel':'')).join('')+'</nav><p>'+desc[i]+' '+(progress.team.length==4?'Uses your current squad. Campaign progress is unaffected.':'Select four frames in the hangar first.')+'</p>'+goals(i)+'<canvas id=board width=1360 height=840 style="margin:auto;max-height:65vh;cursor:default"></canvas>');field(i);$('board').getContext('2d').drawImage(terrain,0,0)}
function draw(){
let c=$('board');if(!c)return;g=c.getContext('2d');g.clearRect(0,0,1360,840);g.drawImage(terrain,0,0);let s=mode=='skill',active=!actor.bad&&mode!='busy',k=anim?cl((performance.now()-anim.start)/(anim.area?1560:820),0,1):0
for(let a of sorted){
let [x,y]=pos(a),o=at(a),can=active&&o&&legal(actor,o,s),ready=reachable.includes(a)
if(ready||can||o==actor&&!journey){let f=can?o.bad?'#ef4137':'#20ce83':ready?'#176cb5':'#ffac31';poly(f+'da',x-51,y,x,y-27,x+51,y,x,y+27);g.strokeStyle=ready?ice:cream;g.lineWidth=2;g.stroke();if(ready)rect(x-3,y-3,6,6,ice)}
}
if(nMap==3)for(let a of sorted)if(a.kind){g.save();g.translate(...pos(a));prop(a.kind,a.x,a.y);g.restore()}
markers();if(journey){
 let {x,y,path,phase}=journey
 for(let k=F(phase)+1;k<path.length;k++){let [tx,ty]=pos(path[k]);rect(tx-3,ty-3,6,6,cream)}
}
for(let o of [...u].sort((a,b)=>journey?.unit===a?1:journey?.unit===b?-1:a.x+a.y-b.x-b.y)){
const struck=anim?.area&&anim.hits.some(h=>h.o===o)
if(!o.hp&&!(struck&&k<.56)&&!(anim&&anim.b==o&&k<.6))continue
let [x,y]=pos(o),acting=anim&&anim.a==o,hot=acting?Math.sin(k*Math.PI):0,dir=o.bad?-1:1,size=o.raid?212:o.boss?108:92
if(acting){let [i,j]=pos(anim.b);dir=i<x?-1:1;if(!anim.area&&[0,1,7].includes(o.role)){let l=hot*(o.role==7?.83:.45);x+=(i-x)*l;y+=(j-y)*l-(o.role==7?58*hot:0)}}
if(struck&&k>.36||anim&&anim.b==o&&k>.5)x+=Math.sin(k*62)*5*(1-k)
let moving=journey?.unit===o
if(moving){x=journey.x;y=journey.y+(o.raid?28:0);dir=journey.dir}
if(o.raid)bossBase(x,y,active&&legal(actor,o,s));poly('#12122588',x-33,y,x,y-14,x+33,y,x,y+13)
if(moving){
 let {lift,phase,fly}=journey;y-=lift
 if(fly||o.role===5){
  for(let d of [-1,1]){let xx=x+d*10;poly(ice,xx-5,y-12,xx+5,y-12,xx-dir*15,y+9+4*Math.sin(phase*17));line(xx,y-11,xx-dir*7,y+1,cream,3)}
 }else{
 let a=phase%1
 g.save();g.globalAlpha=.8*(1-a)
 for(let j=0;j<5;j++)rect(x-dir*(10+j*5+a*24),y-j%3*6*a,4+j,4,cream)
 g.restore()
 }
}
sprite(o,x,y+(o.raid?35:0),size,hot,dir);aura(o,x,y);let top=y-size*(o.raid?.76:.89)
let width=o.raid?138:56;rect(x-width/2-2,top,width+4,8,ink);rect(x-width/2,top+2,width*o.hp/o.max,4,o.bad?'#ff724f':ice)
if(o==actor)poly('#ffdc6a',x-10,top-15,x+10,top-15,x,top-3)
if(!o.bad&&warning.includes(tile(o))&&!journey&&!anim?.area){
 poly('#ff354f',x-45,top-16,x-55,top+4,x-35,top+4)
 rect(x-46,top-10,3,7,cream);rect(x-46,top-2,3,3,cream)
}
if(o.guard||o.weak)rect(x+27,top+9,8,9,o.guard?'#ffdc74':'#ed61ff')
}
if(anim?.area)barrageFx(k);else if(anim)fx(k)
}
function fx(k){
let {a,b,s}=anim,[x,y]=pos(a),[i,j]=pos(b),r=a.role,t=cl(k*1.85,0,1),m=x+(i-x)*t,l=y+(j-y)*t-36,color=['#fff6ad','#ffc469','#ff8e43','#72ffcb','#71e7ff','#ef90ff','#ff7530','#7bfaff'][r]
y-=36;j-=36;g.save();g.globalAlpha=Math.min(1,(1-k)*4)
function ring(x,y,r,f,w=4,start=0,end=7){g.beginPath();g.arc(x,y,Math.max(0,r),start,end);g.lineWidth=w;g.strokeStyle=f;g.stroke()}
if(r==0){for(let n=0;n<3;n++)ring(i,j,34+n*8,color,7-2*n,k*6-2,k*6+1)}
if(r==1){for(let h=0;h<3;h++)ring(i,j,(k*100+h*24)%80,color,5)}
if(r==2){for(let h=0;h<3;h++){let f=cl(k*2-h*.2,0,1);line(x+(i-x)*f,y+(j-y)*f,x+(i-x)*(f*.8),y+(j-y)*(f*.8),color,7)}}
if(r==3){for(let d=0;d<7;d++){let u=i+42*Math.sin(d*5),v=j+40-k*80+Math.cos(d*4)*18;rect(u-3,v-10,6,20,color);rect(u-10,v-3,20,6,color)}line(x,y,m,l,color,4)}
if(r==4){ring(i,j,70-t*46,color);line(i-44,j,i+44,j,color,2);line(i,j-44,i,j+44,color,2);if(k>.38)line(x,y,i,j,'#fff',6)}
if(r==5){for(let h=0;h<6;h++){let a=k*5+h*Math.PI/3;line(i+55*Math.cos(a),j+55*Math.sin(a),i+55*Math.cos(a+2.09),j+55*Math.sin(a+2.09),color,4)}ring(i,j,58,color)}
if(r==6){let h=l-160*Math.sin(t*Math.PI);ring(m,h,9,color,11);if(k>.5)ring(i,j,(k-.5)*160,color,13)}
if(r==7){for(let d of [-1,1])line(i-50,j-d*52,i-50+t*100,j+d*(t*104-52),color,8)}
if(k>.48){for(let z=0;z<14;z++){let a=z*2.7,v=(k-.48)*130;line(i+v*Math.cos(a),j+v*Math.sin(a),i+v*1.4*Math.cos(a),j+v*1.4*Math.sin(a),color,4)}}
g.restore()}
function finishPractice(win){show('result','<div class="story box"><small>'+fields[nMap]+'</small><h2>'+(win?'Victory':'Squad lost')+'</h2>'+rewards()+goals(nMap)+'<p>Skirmish completed in '+round+' rounds.</p>'+button('Retry','battle(nMap)','hot')+button('Other maps','atlas(nMap)')+'</div>')}
function zoom(){let el=$('viewport');el.classList.toggle('zoom');$('zoom').textContent=el.classList.contains('zoom')?'Fit map':'Zoom';if(el.classList.contains('zoom')){let [x,y]=pos(actor);el.scrollLeft=x/1360*$('board').offsetWidth-el.clientWidth/2;el.scrollTop=y/840*$('board').offsetHeight-el.clientHeight/2}}
function animate(){if(page=='battle'){draw();let c=$('portrait');if(c){g=c.getContext('2d');g.clearRect(0,0,208,208);sprite(inspect||actor,104,190,208)}}else if(page=='hangar'||page=='codex')paint(page=='hangar'?roster:court)}

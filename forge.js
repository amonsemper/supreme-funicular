// Sprites are drawn on a 208 × 208 pixel surface, then sampled without smoothing.
const rack=new Map(),variants=Array(8).fill(4)
for(let o of [...roster,...court])o.model=o.bad?variants[o.role]++:o.id%4
function forge(o,step,pose,stride=-1){
let id=[o.bad,o.id,step,pose,stride].join('/');if(rack.has(id))return rack.get(id)
let c=document.createElement('canvas');c.width=c.height=208;let ctx=g;g=c.getContext('2d');g.translate(104,108);g.lineJoin='bevel'
let r=o.role,v=o.model,q=Math.sin(step*Math.PI/6),p=pose/7,A=o.color,B=o.shade,D='#34384f',K='#0b1124',H='#fff5da',L=o.bad?'#ffbb39':'#63fcff',T=o.bad?'#ffcd78':['#ff583b','#f8cf51','#72f1fc','#e183ff'][v],S='#71839d',G='#cc8751'
function plate(f,...a){poly(f,...a);g.lineWidth=2.4;g.strokeStyle=K;g.stroke();line(...a.slice(0,4),H,1.3)}
function panel(x,y,w,h,f=A,m=5){plate(f,x+m,y,x+w-m,y,x+w,y+m,x+w,y+h-m,x+w-m,y+h,x+m,y+h,x,y+h-m,x,y+m);poly('#141c433f',x+1,y+h-m,x+w-m,y+m,x+w-1,y+2,x+w-1,y+h-m,x+w-m,y+h,x+m,y+h);rect(x+3,y+3,3,2,H)}
function disc(x,y,r,f){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=f;g.fill();g.strokeStyle=K;g.lineWidth=2;g.stroke()}
function vents(x,y,n=3){for(let i=0;i<n;i++){rect(x,y+5*i,11,3,K);rect(x,y+5*i,8,1,S)}}
function each(fn){for(let d of [-1,1]){g.save();g.scale(d,1);fn(d);g.restore()}}
let moving=stride>=0,phase=stride*Math.PI/8,walking=moving&&[0,1,2,4].includes(r)
let bob=[2,1,2,6,2,5,1,4][r]*q,wide=[20,27,23,14,18,16,29,23][r]+(v%3-1)*3
g.translate([16,9,-8,0,-5,0,-4,22][r]*p,[0,4,1,-8,4,-4,5,-9][r]*p)
if(r==3||r==5||r==7)g.translate(0,bob-4)
if(o.bad&&o.id==29)each(()=>{
 g.rotate(.06*q)
 for(let j=0;j<5;j++){
 let x=88-j*4,y=-89+j*36
 plate('#6826ae',13,-19,x,y,x-6,y+19,24,17)
 poly('#e893ff',31,-9,x-2,y+2,x-9,y+12)
 disc(x-13,y+12,5,'#57edff')
 }
})
if(o.bad&&o.id==14)each(()=>{
 panel(32,-66,30,70,'#45324d')
 for(let k=0;k<4;k++){rect(36,-58+k*10,22,6,'#ef5834');rect(39,-58+k*10,15,3,'#ffeb91')}
 plate('#ef8856',40,-66,53,-87,65,-57,56,-38)
})
// Undercarriages
if(r==6){each(d=>{panel(3,36,52,36,B);panel(4,51,58,27,D);for(let i=0;i<4;i++){disc(13+i*13,64,7,S);disc(13+i*13,64,3,K)}if(moving)for(let j=0;j<6;j++)rect(5+j*9+(d*stride*3+90)%9,73,5,3,H);rect(8,44,40,3,T)})}
else if(r==5){each(()=>{plate(B,2,20,22,14,41+q*3,64,13,76);plate(A,5,22,19,24,27,60,12,69);line(12,31,18,58,L,3);disc(19,57,5,T)});poly(L,-7,45,7,45,0,83+q*5)}
else each(d=>{g.translate(wide,d==1?0:-5);if(walking){
 let swing=Math.sin(phase)*d,raise=Math.max(0,swing)
 g.translate(0,-raise*15);g.rotate(.24*Math.cos(phase))
 }else if(moving)g.rotate(.28*d)
 if(r==7||r==4)g.rotate(-.18)
panel(-12,12,21,38,D);disc(0,41,12,S);let w=[13,18,14,9,10,10,14,10][r]+v%3
plate(A,-w,39,1,30,w+2,36,w-2,56,w+4,69,-w,69,-w-4,53);poly(B,-w,41,2,50,0,67,-w+1,67,-w-3,54);panel(-w-2,32,w*2,15,v%2?B:A,4);rect(-6,39,10,3,T);vents(-5,50,2)
if(r==7||r==3){plate(B,-w,47,-26,67,-8,57);poly(L,-9,67,6,67,-11,83+q*6)}
plate(D,-w,66,w-4,66,w+11,73,w+12,80,-w-2,80);rect(-w,76,w*2+9,3,K);rect(2,69,w,3,A)})
g.translate(0,[3,5,7].includes(r)?0:bob)
if(walking){g.translate(3,-6*abs(Math.sin(phase)));g.rotate(.046+.042*Math.sin(phase))}
panel(-19,0,38,27,D);panel(-25,11,50,14,B);panel(-9,10,18,17,T)
each(()=>{plate(A,10,13,25,11,35+v%4,30,16,35);line(16,20,28,26,B,4)})
// Class rigs
if(r==0||o.bad){plate(B,-15,-24,-40,-29,-54-q*5,20,-74,48+q*6,-35,41,-11,7);line(-39,-21,-51,22,T,3)}
if(r==1){each(()=>{panel(23,-54,26,62,B);vents(30,-46,5);rect(24,-19,21,4,T)})}
if(r==2){for(let i=0;i<2;i++){panel(-61+i*19,-57+i*7,16,60,D);rect(-59+i*19,-48+i*7,13,9,A)}}
if(r==3||r==7){each(()=>{g.rotate((r==3?.14:.055)*q-p*.27);for(let j=0;j<(r==3?5:3);j++){let X=85-j*9,Y=-68+j*24;plate(j%2?B:A,14,-32,X,Y,X-9,Y+22,16,6);line(24,-20,X-10,Y+10,L,2)}panel(23,-15,17,42,D);poly(L,25,25,39,25,30,50+q*9)})}
if(r==4){plate(B,-25,-31,-48,-55,-63,-60,-50,-2,-22,5);line(-53,-48,-44,-12,T,3)}
if(r==5){g.save();g.translate(0,-23);g.rotate(q*.2);g.strokeStyle=T;g.lineWidth=4;g.beginPath();g.arc(0,0,52,0,7);g.stroke();for(let j=0;j<12;j++){g.rotate(Math.PI/6);panel(-4,-59,9,14,j%2?G:H,3)}g.restore()}
if(r==6)each(()=>{g.translate(37,-24);g.rotate(.27+q*.05-p*.32);panel(-14,-51+p*13,28,59,D);panel(-17,-52+p*13,34,16,B);rect(-14,-49+p*13,28,4,K);panel(-19,-18,38,46,A);vents(-4,-9,4)})
let w=[28,37,33,20,21,24,39,23][r];plate(B,-w,-26,w,-26,w-7,4,4,15,-w+3,5);plate(A,-w-2,-26,-7,-36,w,-28,w+1,-16,7,1,-w,-11);poly(B,-w,-18,7,-6,w,-21,w,-15,6,0,-w,-11);line(-w+4,-24,7,-13,H,3);disc(6,-12,9,K);disc(6,-12,6,L);rect(4,-16,4,4,H);vents(-14,-4,2)
each(d=>{let l=w+7;panel(l-11,-20,20,38,D);disc(l,9,10,S);panel(l-12,3,22,27,B);panel(l-9,22,19,14,D)
let j=[12,23,17,9,10,14,20,11][r]+v%3*2
plate(A,l-14,-29,l+4,-39,l+j,-33,l+j+4,-9,l-8,-8);poly(B,l-7,-14,l+j-3,-29,l+j+2,-10,l-7,-9);rect(l-6,-24,15,4,T);rect(l-6,-18,11,2,K)
if(v%2)plate(B,l,-34,l+j+6,-47,l+j,-25)
})
// Individual hardpoints
g.save();g.translate(-w-4,-20)
switch(v){
case 0:plate(A,-13,6,-30,-39,-12,-30,1,2);line(-22,-30,-12,-9,T,3);break
case 1:panel(-25,-23,29,35,B);for(let i=0;i<6;i++)disc(-18+i%2*12,-15+F(i/2)*10,4,T);break
case 2:disc(-10,-7,19,D);disc(-10,-7,14,A);for(let i=0;i<4;i++){line(-10,-7,-10+13*Math.cos(i*1.57+q),-7+13*Math.sin(i*1.57+q),B,4)}disc(-10,-7,6,L);break
case 3:for(let j=0;j<3;j++)plate(j%2?B:A,0,-14,-37,-45+j*21,-24,-20+j*17,-5,6);break
case 4:line(-12,19,-12,-60,K,5);poly(T,-12,-57,-49,-53+q*4,-39,-45,-56,-33,-12,-36);break
case 5:for(let i=0;i<2;i++){panel(-28+i*15,-43+i*9,14,46,D);rect(-26+i*15,-37+i*9,10,9,T)}break
case 6:plate(T,-2,6,-38,-17,-31,-45,-29,-20,-8,-16,-13,-48,1,-27);break
case 7:disc(-13,-19,20,T);disc(-13,-19,14,D);disc(-13,-19,8,L);break
default:for(let i=0;i<4;i++)plate(A,-3,-20,-33,-54+i*17,-27,-32+i*16,0,0)
}
g.restore()
// Helmet and fur-trimmed cap
g.save();g.translate(3,-42+(r==4?q*2:0));let h=[16,20,17,13,15,14,19,14][r]
panel(-h,-12,h*2,27,A,7);plate(B,-h,-3,2,3,h+2,-2,h-2,13,5,20,-11,13);poly(K,-h+2,-6,h+3,-6,h,4,5,9,-h+3,3)
if(v%3==1)disc(6,1,6,L);else if(v%3==2){for(let i=-7;i<15;i+=6)rect(i,-3,3,8,L)}else poly(L,-11,-3,5,1,h,-3,h,1,6,6,-10,1)
plate(v%2?T:A,0,8,10,6,10,14,5,19,0,15)
each(()=>{disc(h,1,6,D);if(o.bad||r==0||r==7)plate(T,h,0,h+15,-20,h+10,-3,h,6)})
g.rotate(q*.045);plate('#e7283c',-h,-12,-h+4,-25,-6,-37,-22,-36,-34,-23,-27,-39,-10,-46,7,-42,h,-15);poly('#981f41',-h,-14,-5,-35,1,-22,h-3,-16);line(0,-41,7,-36,'#ff8467',3);panel(-h-3,-18,2*h+7,12,'#fffbee',4);rect(-h,-10,h*2,3,'#b7c9e1');disc(-34,-22+q*2,8,H);g.restore()
// Weapons
g.save();g.translate(29,19)
if(r==0){g.rotate(-.23+q*.07+1.38*p);panel(4,-20,7,45,D,2);plate(H,-1,-19,0,-73,8,-94,17,-70,15,-20);poly(S,8,-89,15,-69,13,-20,7,-20);line(5,-67,5,-23,L,3);panel(-11,-23,38,8,T,3);disc(7,-19,6,L)}
if(r==1){g.translate(p*13+q*2,0);plate(B,-37,-25,2,-41,37,-22,33,20,1,52,-33,25);plate(A,-30,-21,1,-33,30,-19,26,16,2,42,-26,20);poly(B,1,-30,27,-17,24,15,2,39);rect(-3,-26,7,57,T);rect(-22,-9,44,7,T);disc(0,-6,10,D);disc(0,-6,6,L)}
if(r==2||r==4){g.rotate((r==4?.09:.025)*q-.2*p);g.translate(-p*13,0);panel(-53,-13,67,23,D);panel(-27,-16,45,15,A);panel(-21,6,15,17,B);panel(10,-9,57,10,S,2);panel(48,-13,r==2?16:22,r==2?21:14,D,3);rect(52,-9,6,3,L);vents(-47,-10,3);if(r==4){panel(-10,-27,26,10,D,3);rect(12,-26,5,7,L)}else for(let j=0;j<3;j++)rect(14,-12+j*7,39,3,K)}
if(r==3||r==5){g.rotate(.12+q*.1+p*.4);line(6,48,6,-44,K,8);line(6,49,6,-44,T,4);disc(6,-53,18,T);disc(6,-53,14,D);disc(6,-53,8+3*q,L);if(r==3){rect(3,-66,6,26,H);rect(-7,-56,26,6,H)}else for(let i=0;i<3;i++)disc(6+22*Math.cos(i*2.1+step*.52),-53+22*Math.sin(i*2.1+step*.52),4,L)}
if(r==6){panel(-49,-6,66,22,B);vents(-39,-2);vents(-14,-2)}
if(r==7){g.rotate(.6-p*1.5);for(let j of [-1,1])plate(L,-9,0,1,-7*j,24,-62*j,25,-29*j,8,3*j);disc(0,0,9,T)}
g.restore();g=ctx;rack.set(id,c);if(rack.size>390)rack.delete(rack.keys().next().value);return c
}
function sprite(o,x,y,size,attack=0,dir=o.bad?-1:1){
if(o.bad&&(o.id==14||o.id==29)&&giants.naturalWidth)return giantSprite(o,x,y,size,attack,dir)
let step=F(performance.now()/[145,199,112,125,181,158,220,92][o.role]+o.id*2)%12
let cycle=journey?.unit===o?journey.step:-1;let img=forge(o,cycle<0?step:cycle%12,Math.round(attack*7),cycle);g.save();g.imageSmoothingEnabled=false;g.translate(F(x),F(y));g.scale(dir,1);g.drawImage(img,-size/2,-size*.91,size,size);g.restore()}

const giants=new Image()
giants.src='titans.png'
function giantSprite(o,x,y,size,attack,dir){
 const rex=o.id===29,clock=performance.now()/1000,cycle=clock*(rex?3:6),pulse=(1+Math.sin(cycle))*.5
 const width=giants.naturalWidth/2,height=giants.naturalHeight
 g.save();g.translate(x,y);g.scale(-dir*size/208,size/208)
 g.translate(attack*(rex?-10:7),-189-(rex?pulse*5:pulse*1.8)+attack*6)
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
 if(!rex){
  for(let stack of [109,158])for(let k=0;k<5;k++){
   let f=(clock*1.2+k/5+stack*.1)%1
   g.globalAlpha=.55*(1-f)
   rect(stack-3+f*11+Math.sin(clock*5+k)*3,6-32*f,5+f*10,4+f*9,'#b7a7b7')
  }
  g.globalAlpha=1
 }
 g.drawImage(giants,rex?width:0,0,width,height,5,6,198,198)
 g.globalCompositeOperation='lighter'
 let cx=rex?92:81,cy=rex?110:126
 let core=g.createRadialGradient(cx,cy,1,cx,cy,15+9*pulse+attack*14)
 core.addColorStop(0,rex?'#d581ff':'#ffb412');core.addColorStop(1,'#48004600')
 g.globalAlpha=.35+pulse*.4;rect(cx-42,cy-42,84,84,core)
 for(let k=0;k<9;k++){
  let f=(clock*1.5+k/9)%1
  g.globalAlpha=1-f
  if(rex){let a=k*2.4+clock;rect(cx+Math.sin(a)*(6+23*f),cy+Math.cos(a)*(6+23*f),2,3,'#dc7aff')}
  else rect(cx-14+(k*13)%30,cy+7-f*26,2,4,'#ffbe49')
 }
 if(attack>.25&&!rex){
  g.globalAlpha=attack
  for(let [px,py] of [[20,95],[34,98],[111,101],[124,105]]){
   poly('#ff953c',px-1,py-5,px-18*attack,py+8,px+3,py+3)
   rect(px-4,py-3,6,6,cream)
  }
 }
 g.restore()
}

// Draw without replacement. Avoid repeating the last piece at a shuffle boundary.
let deck=[],current=-1,muted=false
function drawTrack(){
 if(!deck.length){
  deck=album.map((_,i)=>i)
  for(let i=deck.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[deck[i],deck[j]]=[deck[j],deck[i]]
  }
  if(deck.length>1&&deck[deck.length-1]===current){
   const i=Math.floor(Math.random()*(deck.length-1))
   ;[deck[i],deck[deck.length-1]]=[deck[deck.length-1],deck[i]]
  }
 }
 return deck.pop()
}
player.volume=.7
function audioUI(){
 const stopped=player.paused||muted
 music.textContent=player.error?'Retry music':stopped?'♫ Play music':'Ⅱ Music'
 music.setAttribute('aria-label',stopped?'Play music':'Pause music')
 $('track').textContent=album[current]
}
function play(){if(!muted)player.play().catch(audioUI)}
function nextTrack(){
 current=drawTrack()
 player.src='ost/'+String(current+1).padStart(2,'0')+'.mp3'
 audioUI()
 play()
}
player.onended=nextTrack
player.onplaying=player.onpause=player.onerror=audioUI
music.onclick=()=>{
 if(player.paused||muted){
  muted=false
  if(!player.volume)volume.value=player.volume=.7
  if(player.error)player.load()
  play()
 }else{muted=true;player.pause()}
 audioUI()
}
$('skip').onclick=nextTrack
volume.oninput=()=>{player.volume=+volume.value;muted=!player.volume;if(muted)player.pause();else play()}
document.addEventListener('click',e=>{
 if(e.target!==music&&e.target!==$('skip')&&player.paused&&!player.error)play()
})
nextTrack()

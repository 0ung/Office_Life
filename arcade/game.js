const $=id=>document.getElementById(id)
const svg=(w,h,body)=>'<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'" stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>'
const icon=body=>svg(32,32,body)
$('logo').innerHTML=svg(58,58,g(26,24,1,p('M12 12L26 26','none',14)+p('M12 12L26 26','none',8).replace('path','path stroke="#fb8050"')+c(0,0,20,gold,3)+c(0,0,14,'#90e4ee',2)+face(0,-1,.23)+e(-5,-8,4,2,'white'))+star(45,9,7,gold,1.6))
$('pick').insertAdjacentHTML('afterbegin',icon(repeat(4,i=>box(2+16*(i%2),2+16*Math.floor(i/2),11,11,[red,gold,aqua,'#98ce75'][i],3,2))))
$('hint').insertAdjacentHTML('afterbegin',icon(p('M10 22C10 19 5 17 5 12A11 11 0 1 1 27 12C27 17 22 19 22 22Z',cream,2.5)+p('M11 26H21M14 30H18M16 22V15L12 11M16 15L20 11','none',2.5)))
const key='ssok-kids-1'
let state={at:0,solved:[[],[],[],[]],sets:levels.map((l,i)=>l[2].map((_,j)=>j).slice(0,i+3)),sound:true,won:[]}
try{const v=JSON.parse(localStorage.getItem(key));if(v&&levels[v.at]&&v.sets?.length===4&&v.solved?.length===4)state=v}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
let audio,timer,help=-1,focusPoint=[300,220]
function play(notes){
 if(!state.sound)return
 try{
 audio??=new AudioContext()
 audio.resume()
 notes.forEach((hz,i)=>{const osc=audio.createOscillator(),vol=audio.createGain(),t=audio.currentTime+i*.105
 osc.frequency.value=hz;osc.type='sine';vol.gain.setValueAtTime(.001,t);vol.gain.exponentialRampToValueAtTime(.105,t+.02);vol.gain.exponentialRampToValueAtTime(.001,t+.36)
 osc.connect(vol).connect(audio.destination);osc.start(t);osc.stop(t+.37)})
 }catch{}
}
function soundIcon(){
 $('sound').innerHTML=icon(p('M3 11H9L17 4V28L9 21H3Z',state.sound?'#59d1bc':'#d7d7ce',2.4)+p(state.sound?'M21 11Q26 16 21 21M25 6Q34 16 25 26':'M21 12L29 20M29 12L21 20','none',2.6))
 $('sound').setAttribute('aria-label',state.sound?'소리 끄기':'소리 켜기')
}
$('sound').onclick=()=>{state.sound=!state.sound;soundIcon();play([659,880]);save()}
function picture(i,right){
 const [,draw,items]=levels[i]
 return draw()+items.map((a,k)=>right&&state.sets[i].includes(k)?a[5]||'':a[4]).join('')
}
const set=()=>state.sets[state.at],found=()=>state.solved[state.at]
const finished=()=>found().length===set().length
function start(i){
 clearTimeout(timer);help=-1;state.at=i;save();$('message').textContent=''
 $('level').textContent=(i+1)+'단계'
 $('name').textContent=levels[i][0]
 $('guide').innerHTML='두 그림에서 <strong>다른 곳 '+set().length+'개</strong>를 찾아 눌러 보세요!'
 $('boards').innerHTML=repeat(2,j=>'<div class="board"><svg role="application" tabindex="0" aria-label="'+(j?'두':'첫')+' 번째 그림. 방향키로 이동하고 엔터로 선택하세요." class="scene" viewBox="0 0 600 440" stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round">'+picture(i,j)+'<g class="marks"></g><g class="cursor"></g></svg></div>')
 document.querySelectorAll('.scene').forEach(el=>{
 el.onclick=ev=>{const r=el.getBoundingClientRect();hit((ev.clientX-r.left)*600/r.width,(ev.clientY-r.top)*440/r.height,el)}
 el.onkeydown=ev=>{
 const move={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[ev.key]
 if(move){ev.preventDefault();focusPoint=focusPoint.map((v,i)=>Math.max(10,Math.min(i?430:590,v+move[i]*20)))
 el.querySelector('.cursor').innerHTML=c(...focusPoint,14,'none',6).replace('circle','circle stroke="white"')+c(...focusPoint,14,'none',3)}
 if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();hit(...focusPoint,el)}
 }
 el.onblur=()=>el.querySelector('.cursor').innerHTML=''
 })
 update()
}
function update(){
 const n=found().length
 $('stars').innerHTML=repeat(set().length,i=>svg(40,40,star(20,21,18,i<n?gold:'#f3e9d6',2.2)))
 $('count').textContent=n+' / '+set().length
 $('hint').hidden=finished();$('continue').hidden=!finished()
 $('continue').textContent=state.won.length===levels.length?'다시 놀기':'다음 그림 →'
 const rings=levels[state.at][2].map(([x,y,r],k)=>{
 const ok=found().includes(k)
 if(!ok&&help!==k)return ''
 const a=r+4
 return g(x,y,1,'<g class="'+(ok?'mark':'hint')+'">'+c(0,0,a,'none',11).replace('circle','circle stroke="white"')+c(0,0,a,'none',6).replace('circle','circle stroke="'+(ok?'#008263':'#eb6a11')+'"')+(ok?c(a*.72,-a*.72,12,'#008263')+g(a*.72,-a*.72,1,p('M-6 0L-2 5L6 -5','none',3.6).replace('path','path stroke="white"')):'')+'</g>')
 }).join('')
 document.querySelectorAll('.marks').forEach(el=>el.innerHTML=rings)
}
function hit(x,y,el){
 if(finished())return
 const items=levels[state.at][2]
 const k=set().map(k=>[k,Math.hypot(x-items[k][0],y-items[k][1])]).sort((a,b)=>a[1]-b[1]).find(([k,d])=>d<=Math.max(items[k][2]+9,36))?.[0]
 if(k===undefined){
 const dot=document.createElementNS('http://www.w3.org/2000/svg','circle')
 Object.entries({class:'miss',cx:x,cy:y,r:11,stroke:'white','stroke-width':4,fill:'none'}).forEach(([a,b])=>dot.setAttribute(a,b))
 el.append(dot);setTimeout(()=>dot.remove(),610)
 $('message').textContent='괜찮아, 천천히 다시 살펴보자!';play([330]);return
 }
 if(found().includes(k)){$('message').textContent='여기는 이미 찾았어!';return}
 found().push(k);help=-1
 $('message').textContent=items[k][3]+' 발견! '+(finished()?'모두 찾았어요!':'참 잘했어요!')
 play([523,659,784]);if(finished()){
 if(!state.won.includes(state.at))state.won.push(state.at)
 timer=setTimeout(win,750)
 }
 update();save()
}
$('hint').onclick=()=>{
 const left=set().filter(k=>!found().includes(k))
 help=left[(left.indexOf(help)+1)%left.length]
 $('message').textContent='반짝이는 동그라미를 살펴봐!';play([523,698]);update()
}
$('pick').onclick=()=>{
 clearTimeout(timer)
 $('list').innerHTML=levels.map(([title],i)=>'<button>'+svg(600,440,picture(i,false))+(state.won.includes(i)?'✓ ':'')+title+'</button>').join('')
 Array.from($('list').children).forEach((el,i)=>el.onclick=()=>{$('menu').close();if(state.solved[i].length===state.sets[i].length)shuffle(i);start(i)})
 $('menu').showModal()
}
$('close').onclick=()=>$('menu').close()
function shuffle(i){
 const old=state.sets[i],pool=levels[i][2].map((_,j)=>j)
 const next=[pool.filter(k=>!old.includes(k))[0]]
 pool.splice(pool.indexOf(next[0]),1)
 while(next.length<i+3)next.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
 state.sets[i]=next;state.solved[i]=[]
}
function win(){
 $('winTitle').textContent=state.won.length===4?'모든 그림을 찾았어요!':'와! 모두 찾았어요!'
 $('summary').textContent=levels[state.at][0]+' · 별 '+found().length+'개를 모았어요!'
 $('prize').innerHTML=svg(140,110,star(70,55,50,gold,4)+face(70,53,.47)+star(13,25,10,red,2)+star(124,63,10,aqua,2))
 $('confetti').innerHTML=repeat(25,i=>'<i style="left:'+i*43%100+'%;background:'+[red,aqua,gold,pink][i%4]+';animation-delay:-'+i*.22+'s"></i>')
 $('next').textContent=$('continue').textContent
 $('win').showModal();play([523,659,784,1047])
}
function next(){
 clearTimeout(timer);$('win').close()
 if(state.won.length===4){state.won=[];levels.forEach((_,i)=>shuffle(i));start(0);return}
 let i=state.at
 do{i=(i+1)%4}while(state.won.includes(i))
 start(i)
}
$('again').onclick=()=>{$('win').close();shuffle(state.at);start(state.at)}
$('next').onclick=$('continue').onclick=next
soundIcon();start(state.at)

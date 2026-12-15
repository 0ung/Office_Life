const $=id=>document.getElementById(id)
const paths={home:'M3 10L12 3L21 10V21H15V14H9V21H3Z',heart:'M12 21L4 13C-3 6 6 -1 12 6C18 -1 27 6 20 13Z',clock:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 6V12L16 14',box:'M2 7L12 2L22 7V18L12 23L2 18ZM2 7L12 12L22 7M12 12V23M7 5L17 10',upload:'M4 16V21H20V16M12 16V3M6 9L12 3L18 9',plus:'M4 12H20M12 4V20',search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21',menu:'M2 5H22M2 12H22M2 19H22',left:'M15 5L8 12L15 19',right:'M9 5L16 12L9 19',play:'M6 3L21 12L6 21Z',x:'M5 5L19 19M5 19L19 5',expand:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',refresh:'M21 10A9 9 0 1 0 20 17M21 3V10H14',bolt:'M14 2L4 14H11L10 22L21 9H14Z',grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',book:'M12 6Q7 2 2 4V19Q7 17 12 21Q17 17 22 19V4Q17 2 12 6V21',music:'M9 18V5L21 2V15M9 18a3 3 0 1 1 -6 0a3 3 0 1 1 6 0M21 15a3 3 0 1 1 -6 0a3 3 0 1 1 6 0',user:'M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7M4 21Q4 13 12 13T20 21Z',award:'M17 3H7V9A5 5 0 0 0 17 9ZM7 5H2Q2 12 7 12M17 5H22Q22 12 17 12M12 14V21M7 21H17'}
const ico=(k,color='currentColor')=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="'+(k==='play'?'currentColor':'none')+'" stroke="'+color+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>'
const art=(w,h,s,mode='xMidYMid slice')=>'<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="'+mode+'" stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round">'+s+'</svg>'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',ico(el.dataset.icon)))
$('mascot').innerHTML=art(64,58,p('M14 12Q19 7 32 12Q50 6 54 17L62 43Q58 56 48 49L39 40H25L15 49Q4 55 2 43L8 19Z','#a374ff',0)+p('M11 26H25M18 19V33','none',5).replace('path','path stroke="white"')+c(41,29,4,'#fff04c')+c(50,21,4,'#63ffec')+star(33,6,6,gold,0))
const games=[
 ['nyam','냠냠 바다','아케이드','물고기 키우기'],['sunset','노을 타워','아케이드','타이밍'],['capital','수도 한 바퀴','학습','세계 여행']
].map(([id,name,kind,tag])=>({id,name,kind,tag}))
const kinds=['아케이드','퍼즐','학습','음악','보드']
const tabs=['게임 홈','즐겨찾기','최근 플레이','내가 올린 게임','내 기록',...kinds]
const colors=['#ff9774','#ac95ff','#4fdfcb','#ff8fcd','#fcdc59']
let entryBest=0,items=[...games],tab=0,slide=0,selected=null,db
let stats={}
try{stats=JSON.parse(localStorage.getItem('ssok-library-v1'))||{}}catch{}
const stat=id=>stats[id]??={plays:0,best:0}
const persist=()=>{try{localStorage.setItem('ssok-library-v1',JSON.stringify(stats))}catch{}}
function city(big){
 const id=big?'skyHero':'skyCard'
 const w=big?1100:450,X=big?796:244,Y=big?258:290
 const tier=(x,y,i)=>g(x,y,1,p('M0 0l86 -29 70 25 -86 31Z','#ffcf91',0)+p('M0 0l70 27v28L0 27Z','#ff886b',0)+p('M70 27l86 -31v28L70 55Z','#7d447d',0)+p('M0 2l70 27 86 -31v7L70 37L0 10Z','#552d70',0)+repeat(5,j=>p('M'+(75+j*16)+' '+(38-j*5.8)+'l9 -3v11l-9 3Z',(i+j)%3?'#ffb979':'#512962',0))+repeat(4,j=>p('M'+(7+j*15)+' '+(15+j*5.8)+'l8 3v11l-8 -3Z','#ffe3a5',0)))
 return art(w,300,'<defs><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="#5437b2"/><stop offset=".39" stop-color="#eb608e"/><stop offset=".72" stop-color="#ffb761"/><stop offset="1" stop-color="#f9666c"/></linearGradient></defs>'+box(0,0,w,300,'url(#'+id+')')+c(X-92,158,109,'#ffca6040')+c(X-92,158,89,'#ffdb8255')+c(X-92,158,73,'#ffedab')+
 repeat(43,i=>star((i*149)%w,i*83%132,1+i%3,'#fff7ca',0))+repeat(13,i=>e(i*243%w,100+i*43%103,14+(i%6)*17,1.5+i%3,'#ffe4aa77'))+
 ['#d86a8b','#994980','#512c71','#2f2557'].map((f,k)=>repeat(Math.ceil(w/29),i=>{let x=i*30,h=55+((i+3)*(71+k*7)+i*i*13)%92-k*23;return box(x,300-h,32,h+20,f)+box(x+6,293-h,12,10,f)+repeat(7,j=>box(x+5+j%3*8,310-h+Math.floor(j/3)*11,4,5,(i+j)%3?'#ffc18d88':f))})).join('')+
 repeat(7,i=>tier(X-70+(i%3)*3,Y-i*29,i))+'<g class="float">'+tier(X-18,Y-7*29-21,8)+'</g>'+
 repeat(3,i=>g(X-220+i*39,79+i%2*13,1-i*.14,p('M-14 -4Q-5 -6 0 3Q5 -6 14 -4','none',3)))+star(X+117,80,10,cream,0),big?'xMaxYMid slice':'xMidYMid slice')
}
const txt=(x,y,t,size=52)=>'<text x="'+x+'" y="'+y+'" font-family="Jua" font-size="'+size+'" fill="'+ink+'" stroke="none" text-anchor="middle">'+t+'</text>'
function thumb(id){
 if(id==='nyam')return '<img src="'+oceanArt+'" alt="">'
 if(id==='capital')return art(420,280,box(0,0,420,280,'#67c8ff')+cloud(39,95,.74)+cloud(366,209,1)+c(201,149,113,'#3376d8',5)+c(201,144,107,'#44aff1')+p('M109 88L157 45L193 43L211 76L169 85L166 105L140 123L149 152L106 129Z','#9ce562',3)+p('M145 155L202 170L183 206L160 235L151 197L133 174Z','#8fd656',3)+p('M225 83L252 54L294 97L308 137L279 121L262 144L251 128L227 131L243 164L275 158L245 215L225 202L205 149L225 124L203 107Z','#a9eb66',3)+face(204,127,1)+g(279,78,1,p('M-68 6L-43 0L-73 -40L-53 -42L-4 -7L39 -12Q80 -12 62 8L1 16L-38 51L-58 53L-39 16L-70 19Z',cream,4)+p('M-68 6L-93 -17L-77 -21L-50 1Z',red,4)+repeat(4,j=>c(-15+j*13,3,4,ink)),-24)+star(66,205,21,gold)+star(344,155,16,cream))
 if(id==='sunset')return city(false)
 return art(420,280,box(0,0,420,280,'#9874eb')+star(210,140,85,gold)+face(210,136,1))
}
const covers={}
const featured=['nyam','sunset','capital']
function banner(){
 const id=featured[slide],game=games.find(x=>x.id===id)
 $('vista').innerHTML=id==='sunset'?city(true):'<div class="feature '+id+'">'+thumb(id)+'</div>'
 $('caption').querySelector('small').innerHTML=ico('bolt')+'오늘의 추천 게임'
 $('caption').querySelector('h2').textContent=game.name
 $('caption').querySelector('p').textContent=['작은 물고기는 냠냠! 큰 물고기는 피하세요.','노을이 지기 전에 하늘 높이 쌓아 봐요!','세계 195개국의 수도를 맞혀 봐요!'][slide]
 $('pos').textContent=(slide+1)+' / 3'
 $('playhero').onclick=()=>launch(game)
}
$('prev').onclick=()=>{slide=(slide+2)%3;banner()}
$('next').onclick=()=>{slide=(slide+1)%3;banner()}
function drawer(open){document.body.classList.toggle('open',open);$('shade').hidden=!open}
$('menu').onclick=()=>drawer(true)
$('shade').onclick=()=>drawer(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')drawer(false)})
const eligible=(a,t)=>[true,stat(a.id).fav,stat(a.id).plays>0,a.custom,stat(a.id).plays>0][t]||a.kind===tabs[t]
function showPage(i){
 tab=i;$('query').value='';$('order').selectedIndex=0;drawer(false);render();window.scrollTo(0,0)
}
$('brand').onclick=()=>showPage(0)
function render(){
 const stars=games.filter(a=>stat(a.id).plays>0).length
 $('shelf').innerHTML='<div>도전한 게임 <b>'+stars+' / '+games.length+'</b></div><progress max="'+games.length+'" value="'+stars+'"></progress>'
 const q=$('query').value.toLowerCase().replace(/[#\s]/g,'')
 const btn=(t,i)=>'<button data-tab="'+i+'" class="'+(i===tab?'active':'')+'">'+ico(['home','heart','clock','box','award','bolt','grid','book','music','user'][i],colors[i-5]) +t+(i===1||i===3?'<b>'+items.filter(a=>eligible(a,i)).length+'</b>':'')+'</button>'
 $('pages').innerHTML=tabs.map((t,i)=>i<5?btn(t,i):'').join('')
 $('genres').innerHTML=tabs.map((t,i)=>i>=5&&items.some(a=>a.kind===t)?btn(t,i):'').join('')
 document.querySelectorAll('[data-tab]').forEach(el=>el.onclick=()=>showPage(+el.dataset.tab))
 $('hero').hidden=tab!==0||!!q
 $('heading').textContent=tabs[tab]
 let list=items.filter(a=>eligible(a,tab)&&(a.name+a.kind+a.tag).toLowerCase().replace(/\s/g,'').includes(q))
 const order=$('order').selectedIndex
 if(order===1)list.sort((a,b)=>stat(b.id).plays-stat(a.id).plays)
 else if(order===2)list.sort((a,b)=>a.name.localeCompare(b.name,'ko'))
 else if(order===3)list.reverse()
 else if(tab===2||tab===4)list.sort((a,b)=>stat(b.id).time-stat(a.id).time)
 $('title').innerHTML=(q?'검색 결과':tab===0?'전체 게임':tab===4?'나의 최고 기록':tabs[tab])+' <span>'+list.length+'</span>'
 $('grid').innerHTML=list.map(a=>{
 const v=stat(a.id),id=a.id
 const image=a.cover?'<img alt="" src="'+a.cover+'">':covers[id]??=thumb(id)
 const record=a.custom?v.plays+'회 실행':'최고 '+v.best+(id==='sunset'?'층':'점')
 return '<article><button class="tile" data-id="'+id+'"><figure>'+image+'<em>'+ico('user')+'1인'+'</em><i>'+ico('play')+'</i></figure><strong>'+esc(a.name)+'</strong><small><span>'+esc(a.kind)+'</span> · '+(tab===4?record:'#'+a.tag)+'</small></button><button class="heart" aria-label="즐겨찾기" aria-pressed="'+!!v.fav+'">'+ico('heart')+'</button>'+(a.custom?'<button class="del" aria-label="삭제">'+ico('x')+'</button>':'')+'</article>'
 }).join('')
 Array.from($('grid').children).forEach((el,i)=>{
 const a=list[i]
 el.querySelector('.tile').onclick=()=>launch(a)
 el.querySelector('.heart').onclick=()=>{const v=stat(a.id);v.fav=!v.fav;persist();render()}
 if(a.custom)el.querySelector('.del').onclick=async()=>{if(confirm(a.name+' 게임과 기록을 지울까요?')){
 try{await writeStore('delete',a.id);items=items.filter(x=>x!==a);delete stats[a.id];persist();render()}catch{alert('저장소를 열 수 없어요.') }}}
 })
 $('empty').hidden=!!list.length
 $('empty').textContent=q?'다른 이름으로 찾아보세요.':tab===1?'게임의 하트를 눌러 담아 보세요.':tab===3?'게임 올리기로 첫 게임을 추가해 보세요.':'게임을 시작하면 여기에 기록이 남아요.'
}
$('query').oninput=render;$('order').onchange=render
function launch(a,reload=false){
 selected=a
 const v=stat(a.id);entryBest=v.best;if(!reload)v.plays++;v.time=Date.now();persist()
 $('playing').textContent=a.name
 const frame=document.createElement('iframe')
 frame.title=a.name;frame.setAttribute('sandbox','allow-scripts');frame.referrerPolicy='no-referrer'
 const policy='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data: blob:; media-src data: blob:; script-src \'unsafe-inline\' data:; style-src \'unsafe-inline\' data:; font-src data:; connect-src \'none\'; base-uri \'none\'; form-action \'none\'">'
 let html=a.custom?a.html:sources[a.id]
 if(!a.custom){
 const init='<script>const gameId='+JSON.stringify(a.id)+',bestScore='+v.best+';const sendScore=n=>parent.postMessage({score:n},"*");<\/script>'
 html=html.replace('<html lang="ko">',()=>'<html lang="ko">'+init)
 if(a.id==='capital'){
 const web=location.protocol==='https:'
 html=html.replace("online=location.protocol!=='file:'","online="+web)
 .replace(/async function api\(path,data\).*?\n/,`async function api(path,data){
  const payload=await new Promise((resolve,reject)=>{
   const channel=new MessageChannel(),t=setTimeout(()=>reject(Error()),12000)
   channel.port1.onmessage=e=>{clearTimeout(t);channel.port1.close();e.data.error?reject(Error()):resolve(e.data)}
   parent.postMessage({quiz:path,data},'*',[channel.port2])
  })
  if(path==='answer')token=payload.token
  return payload
 }\n`)
 .replace('if(ok)score+=100;', 'if(ok){score+=100;sendScore(score);}')
 .replace('랭킹에 남길 이름 (최대 12자)',web?'공개 랭킹용 별명 (실명 제외, 최대 12자)':'랭킹에 남길 별명 (최대 12자)')

 }else if(a.id==='nyam'){
 html=html.replace('best=0,score','best=bestScore,score').replace('score+=val;', 'score+=val;sendScore(score);')
 }else if(a.id==='sunset'){
 html=html.replace('try{record=+localStorage','record=bestScore;try{record=+localStorage').replace('points++;','points++;sendScore(points);')
 }}
 frame.srcdoc='<!doctype html>'+policy+html.replace(/<!doctype html>/i,'')
 $('frame').replaceChildren(frame)
 if(!$('player').open)$('player').showModal()
 frame.onload=()=>frame.focus()
}
window.addEventListener('message',e=>{
 if(!selected||selected.custom||e.source!==$('frame').firstChild?.contentWindow)return
 if(selected.id==='capital'&&e.ports[0]&&['new','answer','save','scores'].includes(e.data?.quiz)){
  const port=e.ports[0]
  fetch('/api/capital',{method:'POST',headers:{'Content-Type':'application/json','X-Office':'1'},body:JSON.stringify({...e.data.data,op:e.data.quiz})})
   .then(r=>r.ok?r.json():{error:true}).then(v=>port.postMessage(v)).catch(()=>port.postMessage({error:true}))
  return
 }
 const v=stat(selected.id)
 if(Number.isSafeInteger(e.data?.score))v.best=Math.max(e.data.score,v.best)
 persist()
})
$('player').onclose=()=>{
 const better=selected&&stat(selected.id).best>entryBest
 $('frame').replaceChildren();selected=null;render()
 if(better){
 const toast=document.createElement('div');toast.className='toast';toast.textContent='★  최고 기록 달성!  ★';document.body.append(toast)
 for(let i=0;i<16;i++){const el=document.createElement('i');el.style.cssText='--x:'+Math.cos(i*2.4)*152+'px;--y:'+Math.sin(i*2.4)*104+'px;color:'+colors[i%5];el.textContent='★';toast.append(el)}
 setTimeout(()=>toast.remove(),2000)
 }
}
$('exit').onclick=()=>$('player').close()
$('reload').onclick=()=>launch(selected,true)
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('player').requestFullscreen()}catch{$('player').classList.toggle('maximized')}}
banner();render()
const database=indexedDB.open('ssok-local',1)
database.onupgradeneeded=()=>database.result.createObjectStore('games',{keyPath:'id'})
database.onsuccess=()=>{
 db=database.result
 const req=db.transaction('games').objectStore('games').getAll()
 req.onsuccess=()=>{items=games.concat(req.result);render()}
}
function writeStore(op,value){
 return new Promise((ok,no)=>{
 if(!db)return no(Error('브라우저 저장소를 사용할 수 없어요.'))
 const tx=db.transaction('games','readwrite')
 tx.objectStore('games')[op](value)
 tx.oncomplete=()=>ok()
 tx.onabort=()=>no(Error('저장 공간을 확인해 주세요.'))
 })
}
$('kind').innerHTML=kinds.map(t=>'<option>'+t+'</option>').join('')
let chosen
$('upload').onclick=$('addside').onclick=()=>{
 drawer(false);$('form').reset();chosen=null;$('filename').textContent='파일을 놓거나 눌러서 선택하세요';$('err').textContent='';$('uploader').showModal()
}
$('cancel').onclick=()=>$('uploader').close()
function selectFile(f){
 if(!f)return
 chosen=f;$('filename').textContent=f.name;$('nickname').value=f.name.replace(/\.[^.]+$/,'').slice(0,35);$('err').textContent=''
}
$('file').onchange=e=>selectFile(e.target.files[0])
$('drop').ondragover=e=>e.preventDefault()
$('drop').ondrop=e=>{e.preventDefault();selectFile(e.dataTransfer.files[0])}
const toUrl=blob=>new Promise((resolve,reject)=>{const fr=new FileReader();fr.onload=()=>resolve(fr.result);fr.onerror=reject;fr.readAsDataURL(blob)})
async function unpack(f){
 if(!f||!/(\.html?|\.zip)$/i.test(f.name))throw Error('HTML 또는 ZIP을 선택해 주세요.')
 if(f.size>20*1024*1024)throw Error('20MB 이하의 파일을 선택해 주세요.')
 if(!/\.zip$/i.test(f.name))return f.text()
 let files,total=0,count=0
 try{files=fflate.unzipSync(new Uint8Array(await f.arrayBuffer()),{filter:x=>{
 if((total+=x.originalSize)>32000000||++count>300||x.name.includes('..')||x.name.startsWith('/'))throw Error()
 return !x.name.startsWith('__MACOSX/')&&!x.name.endsWith('/')
 }})}catch{throw Error('압축을 확인해 주세요. 해제 후 32MB, 300개 파일까지 지원해요.')}
 const pages=Object.keys(files).filter(k=>/\.html?$/i.test(k))
 const root=pages.find(k=>/(^|\/)index\.html?$/i.test(k))||(pages.length===1?pages[0]:null)
 if(!root)throw Error('실행할 index.html을 찾지 못했어요.')
 const doc=new DOMParser().parseFromString(fflate.strFromU8(files[root]),'text/html')
 const mime={png:'image/png',jpeg:'image/jpeg',jpg:'image/jpeg',gif:'image/gif',svg:'image/svg+xml',webp:'image/webp',mp3:'audio/mpeg',wav:'audio/wav',woff2:'font/woff2',js:'text/javascript',css:'text/css'}
 const urls=new Map()
 for(const k of Object.keys(files)){
 const type=mime[k.split('.').pop().toLowerCase()]
 if(type)urls.set(k,await toUrl(new Blob([files[k]],{type})))
 }
 const path=(s,base)=>{try{return decodeURIComponent(new URL(s,'https://local.invalid/'+base).pathname.slice(1))}catch{return ''}}
 const asset=(s,k)=>urls.get(path(s,k))||s
 const css=(s,k)=>s.replace(/url\(\s*['"]?([^'"\)]+)['"]?\s*\)/g,(_,src)=>'url("'+asset(src,k)+'")')
 for(const el of doc.querySelectorAll('link[rel=stylesheet]')){
 const k=path(el.getAttribute('href'),root)
 if(files[k])el.href=await toUrl(new Blob([css(fflate.strFromU8(files[k]),k)],{type:'text/css'}))
 }
 for(const el of doc.querySelectorAll('style'))el.textContent=css(el.textContent,root)
 for(const el of doc.querySelectorAll('[src]'))el.setAttribute('src',asset(el.getAttribute('src'),root))
 return doc.documentElement.outerHTML
}
$('form').onsubmit=async e=>{
 e.preventDefault();$('submit').disabled=true
 try{
 const name=$('nickname').value.trim(),kind=$('kind').value,photo=$('cover').files[0]
 if(!name)throw Error('이름을 적어 주세요.')
 if(photo&&(!['image/png','image/jpeg','image/webp'].includes(photo.type)||photo.size>3000000))throw Error('3MB 이하의 PNG, JPG, WebP 그림을 사용해 주세요.')
 const html=await unpack(chosen)
 if(!html.trim())throw Error('게임 파일이 비어 있어요.')
 const a={custom:true,id:'local'+Date.now(),kind,name,html,tag:'내 게임',cover:photo?await toUrl(photo):null}
 await writeStore('put',a);items.push(a);$('uploader').close();showPage(3);launch(a)
 }catch(err){$('err').textContent=err.message}finally{$('submit').disabled=false}
}

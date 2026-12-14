export function office(canvas,s){
 const ctx=canvas.getContext('2d')
 const ink='#20284b',dark='#384071',paper='#fff4d5',sun='#ffe788',peach='#ffaf80',skin='#ffcd98'
 const rect=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,h)}
 const line=(x,y,w,col)=>rect(x,y,w,1,col)
 const box=(x,y,w,h,col)=>{rect(x,y,w,h,ink);rect(x+1,y+1,w-2,h-2,col)}
 const night=s?.m>=7
 const sky=ctx.createLinearGradient(0,0,0,96)
 ;(night?['#344994','#ba7dcc','#ff947e']:['#7caff4','#ffbfa1','#ffe8a9']).forEach((c,i)=>sky.addColorStop(i/2,c))
 rect(0,0,320,126,sky)
 for(let j=-15;j<=15;j++){
 const w=Math.round(Math.sqrt(240-j*j))
 rect(224-w,34+j,w*2,1,night?'#fff3c5':'#fff8c0')
 }
 for(let i=0;i<12;i++){
 const x=i*57%300,y=12+i*29%42
 rect(x,y,24,2,'#ffefd480');rect(x+7,y-2,12,2,'#ffefd480')
 }
 for(let k=0;k<2;k++)for(let i=0;i<30;i++){
 const h=12+(i*19+k*7)%33,x=i*13+k*5,y=91-h+k*12
 rect(x,y,11,60,k?'#525888':'#8b80a2')
 if(i%4===0)rect(x+5,y-6,1,6,dark)
 for(let a=2;a<10;a+=3)for(let b=3;b<h;b+=5)rect(x+a,y+b,2,2,(a+b+i)%3?pal(k):sun)
 }
 function pal(k){return k?'#8491c0':'#c89da6'}
 rect(174,22,1,35,ink);rect(173,28,3,20,dark);rect(170,36,9,9,dark);rect(169,37,11,2,peach)
 for(const x of [0,58,125,193,265,315]){rect(x,0,5,96,ink);rect(x+4,0,1,95,dark)}
 for(const y of [0,87])rect(0,y,320,5,ink)
 rect(0,92,320,34,dark)
 for(let x=0;x<320;x+=15)rect(x,1,8,3,dark)
 function plant(x,y){
 for(let i=-2;i<3;i++){
 const h=18-Math.abs(i)*4
 rect(x+i*3,y-h,2,h,'#215864')
 rect(x+i*5-3,y-h-8,7,10,ink)
 rect(x+i*5-2,y-h-7,5,8,i%2?'#32ae90':'#78d393')
 }
 box(x-9,y,19,14,'#cf6956');rect(x-8,y+1,13,11,peach);box(x-10,y,21,4,peach)
 }
 plant(43,80);plant(283,80)
 rect(0,94,320,32,ink);rect(0,95,320,6,'#ce795b')
 for(let x=0;x<320;x+=32)rect(x,102,31,24,'#744764')
 box(145,67,36,35,dark);rect(151,64,24,23,ink)
 rect(149,51,28,22,ink);rect(153,46,20,7,ink);rect(146,56,36,11,ink)
 if(s?.gender==='F')rect(144,60,39,24,ink)
 rect(152,56,24,20,skin);rect(155,76,18,3,skin)
 rect(149,53,22,8,ink);rect(150,58,11,7,ink);rect(158,56,9,7,ink)
 rect(171,53,6,6,ink);rect(150,50,13,2,s?.age>=50?'#9da5ba':dark)
 rect(162,65,2,4,ink);rect(173,65,2,4,ink);line(167,73,4,ink)
 rect(157,70,4,2,peach);rect(148,66,5,6,skin)
 rect(150,79,25,19,ink);rect(152,80,21,17,paper);rect(162,80,4,15,'#4276d9')
 rect(64,98,194,28,ink);rect(65,99,192,15,'#ffd197');rect(65,114,192,5,'#ce7756')
 box(168,77,38,26,'#818ebf');rect(171,79,32,2,'#b2c2ec');rect(185,88,5,4,paper);box(155,102,52,4,'#bac1e9')
 box(122,89,6,10,sun);box(126,86,14,17,sun);rect(128,88,10,2,'#744764')
 for(let i=0;i<3;i++)rect(131+i,82-i*3,2,3,'#fffae6')
 for(let i=0;i<3;i++)box(83+i*2,101-i*5,27,6,[dark,peach,paper][i])
 box(221,99,24,5,paper);box(225,95,21,5,'#7a94e0')
 if(s?.rk>=1){rect(235,85,3,10,sun);rect(231,78,11,9,sun);rect(229,93,15,2,ink)}
}
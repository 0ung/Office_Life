const ink='#542f32',cream='#fffbeb',pink='#ff9996',gold='#ffca42',red='#f45748',leaf='#4ab964',aqua='#42b9bd'
const c=(x,y,r,f,w=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke-width="'+w+'"/>'
const e=(x,y,a,b,f,w=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" stroke-width="'+w+'"/>'
const box=(x,y,w,h,f,r=0,b=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke-width="'+b+'"/>'
const p=(d,f='none',w=4)=>'<path d="'+d+'" fill="'+f+'" stroke-width="'+w+'"/>'
const g=(x,y,s,body,a=0)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')">'+body+'</g>'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
function star(x,y,r,f=gold,w=3){return p('M'+Array.from({length:10},(_,i)=>{let a=i*Math.PI/5,t=r*(i%2?.54:1);return [x+t*Math.sin(a),y-t*Math.cos(a)].join(' ')}).join('L')+'Z',f,w)}
const face=(x,y,s=1)=>g(x,y,s,[-1,1].map(d=>e(d*31,0,6,8,ink)+c(d*31-1,-3,2,'white')+e(d*45,13,11,6,pink)).join('')+p('M-10 9Q0 23 10 9','none',4))
const cloud=(x,y,s)=>g(x,y,s,p('M-60 0C-91 0 -84 -35 -52 -32C-50 -74 8 -75 15 -39C34 -54 60 -38 56 -23C89 -27 85 0 63 0Z','#fffdf1',0))

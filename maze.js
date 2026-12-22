(()=>{
const canvas=get('board'), c=canvas.getContext('2d'), N=9;
c.scale(2,2);
const pt=(x,y,z=0)=>[350+(x-y)*33,255+(x+y-N)*19-z];
let seed=302,route=[],frame;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const key=(a,b)=>Math.min(a,b)*100+Math.max(a,b);
function generate(){
 const edges=new Set(),visited=new Set([0]),stack=[0];
 const near=i=>[i-N,i+N,...(i%N?[i-1]:[]),...(i%N<N-1?[i+1]:[])].filter(j=>j>=0&&j<N*N);
 while(stack.length){
  const i=stack.at(-1),options=near(i).filter(j=>!visited.has(j));
  if(!options.length){stack.pop();continue}
  const j=options[Math.floor(rand()*options.length)];
  visited.add(j);edges.add(key(i,j));stack.push(j);
 }
 for(let i=0;i<N*N;i++)for(const j of near(i))if(rand()<.05)edges.add(key(i,j));
 const start=N*(N-1),goal=N-1,queue=[start],parent=new Map([[start,null]]);
 for(const i of queue){
  if(i===goal)break;
  for(const j of near(i))if(edges.has(key(i,j))&&!parent.has(j)){parent.set(j,i);queue.push(j)}
 }
 route=[];
 for(let i=goal;i!==null;i=parent.get(i))route.unshift([i%N+.5,Math.floor(i/N)+.5]);
 return edges;
}
function line(points,color,width,blur=0){
 c.save();c.lineJoin='round';c.lineCap='round';c.beginPath();
 points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
 c.strokeStyle=color;c.lineWidth=width;c.shadowBlur=blur;c.shadowColor=color;c.stroke();c.restore();
}
function face(points,fill,stroke){
 c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();
 if(stroke){c.strokeStyle=stroke;c.lineWidth=.75;c.stroke()}
}
function glow(x,y,r,color){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
function block(x,y,w,d,z,h,colors){
 const a=pt(x,y,z+h),b=pt(x+w,y,z+h),e=pt(x+w,y+d,z+h),f=pt(x,y+d,z+h);
 const B=pt(x+w,y,z),E=pt(x+w,y+d,z),F=pt(x,y+d,z);
 face([f,e,E,F],colors[0],colors[3]);face([e,b,B,E],colors[1],colors[3]);
 face([a,b,e,f],colors[2],colors[4]);
}
function orb(p,color){
 const [x,y]=pt(...p,6);
 c.save();glow(x,y,43,color+'ba');
 c.strokeStyle=color;c.lineWidth=2;c.beginPath();c.ellipse(x,y,16,9,0,0,Math.PI*2);c.stroke();
 line([[x,y],[x,y-30]],color,2,11);
 c.fillStyle=color;c.shadowBlur=30;c.shadowColor=color;c.beginPath();c.arc(x,y-32,9,0,Math.PI*2);c.fill();
 c.fillStyle='#ffffffcc';c.beginPath();c.arc(x-2,y-35,3,0,Math.PI*2);c.fill();c.restore()
}
let walls;
function draw(progress){
 c.clearRect(0,0,700,550);
 glow(350,292,299,'#6032db66');
 for(let k=-3;k<=12;k++){
  line([pt(k,-3,-60),pt(k,12,-60)],'#ada4ff16',.75);
  line([pt(-3,k,-60),pt(12,k,-60)],'#ada4ff16',.75)
 }
 for(const [x,y] of [[104,118],[557,75],[595,407],[82,356],[420,31],[244,475]]){
  line([[x-4,y],[x+4,y]],'#b5a2ff88',1.2);line([[x,y-4],[x,y+4]],'#b5a2ff88',1.2)
 }
 block(-.22,-.22,N+.44,N+.44,-45,14,['#21173d','#171330','#312053','#473573','#8063cb']);
 const rim=[pt(-.22,N+.22,-27),pt(N+.22,N+.22,-27),pt(N+.22,-.22,-27)];
 line(rim,'#8946ff',6,28);line(rim,'#c9a2ff',2);
 block(-.22,-.22,N+.44,N+.44,-25,25,['#372361','#221945','#191532','#674b9a','#d6b9ff']);
 for(let j=0;j<3;j++)line([pt(.47+j*.22,N+.23,-12),pt(.57+j*.22,N+.23,-12)],'#6affdc',3,12);
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  face([pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)],(i+j)%2?'#211a43':'#20193d','#39305e')
 }
 const last=(route.length-1)*progress, k=Math.floor(last);
 const path=route.slice(0,k+1).map(p=>pt(...p,2));
 if(k<route.length-1)path.push(pt(...route[k].map((v,i)=>v+(route[k+1][i]-v)*(last-k)),2));
 line(path,'#24ffd744',19,22);line(path,'#46ffde',6,15);line(path,'#c1fff0',2);
 for(const [x,y,w,d] of walls){
  const tint=Math.round(59+12*(1-y/N)+6*x/N);
  block(x,y,w,d,0,17,['#6344bc','#392876','hsl(255 85% '+tint+'%)','#8564d4','#d2c0ff'])
 }
 orb(route[0],'#53ffda');orb(route.at(-1),'#ffb568');
 if(progress<1){const [x,y]=path.at(-1);glow(x,y,27,'#96ffef');line([[x-1,y],[x+1,y]],'#fff',7)}
}
function refresh(animate){
 cancelAnimationFrame(frame);
 let edges;
 do{edges=generate()}while(route.length<21||route.length>34);
 walls=[];
 const t=.19;
 for(let y=0;y<=N;y++)for(let x=0;x<=N;x++){
  const i=y*N+x;
  if(x<N&&(y===0||y===N||!edges.has(key(i,i-N))))walls.push([x-t/2,y-t/2,1+t,t]);
  if(y<N&&(x===0||x===N||!edges.has(key(i,i-1))))walls.push([x-t/2,y-t/2,t,1+t])
 }
 walls.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);
 canvas.dataset.steps=route.length-1;updateMetric();
 if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches){draw(1);return}
 const start=performance.now();
 function tick(time){const progress=Math.min(1,Math.max(0,(time-start)/1400));draw(progress);if(progress<1)frame=requestAnimationFrame(tick)}
 frame=requestAnimationFrame(tick)
}
refresh(false);get('new').onclick=()=>refresh(true)
})();

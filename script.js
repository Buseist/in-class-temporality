const W=7,H=5,C=60;
const open5=(p,e)=>["#######","#.....#","#.....#","#.....#","#######"].map((r,y)=>y==p[1]?r.slice(0,p[0])+"P"+r.slice(p[0]+1):r).map((r,y)=>y==e[1]?r.slice(0,e[0])+"E"+r.slice(e[0]+1):r);
const LV=[
{name:"Wait for the right moment",hint:"On the right, the hazard runs backward. Wait one step before crossing.",A:open5([1,2],[5,2]),B:open5([1,2],[5,2]),hz:[{w:"B",x:3,y:1,d:"v",n:3}]},
{name:"Shared rhythm",hint:"The same hazard appears in both worlds, spinning in opposite directions. Find the moment when both are clear.",A:open5([1,2],[5,2]),B:open5([1,2],[5,2]),hz:[{x:3,y:1,d:"v",n:3}]},
{name:"Swallowed move",hint:"A move into a wall isn’t lost, it just does nothing in that world. Use it.",A:open5([1,3],[5,1]),B:open5([1,1],[5,1]),hz:[{x:3,y:1,d:"v",n:3}]},
{name:"Take the top route",hint:"The bottom row is dangerous. Go along the top row and pick the right moment to step down.",A:open5([1,3],[5,3]),B:open5([1,3],[5,3]),hz:[{x:1,y:3,d:"h",n:5}]}
];
const $=s=>document.querySelector(s);
const cv={A:$("#ca"),B:$("#cb")},cx={A:cv.A.getContext("2d"),B:cv.B.getContext("2d")};
const pal={A:{bg:"#ece6d6",ink:"#1c2541",hz:"#d8452b"},B:{bg:"#1c2541",ink:"#ece6d6",hz:"#3ddbc4"}};
let li=0,S,hist=[],over=false;
const hp=(h,t,rev)=>{const k=rev?((-t%h.n)+h.n)%h.n:((t%h.n)+h.n)%h.n;return h.d=="h"?[h.x+k,h.y]:[h.x,h.y+k]};
function load(i){
 li=i;const L=LV[i];S={t:0,p:{},wall:{},ex:{}};
 for(const w of["A","B"]){const wall=new Set();
  L[w].forEach((r,y)=>[...r].forEach((c,x)=>{if(c=="#")wall.add(x+","+y);if(c=="P")S.p[w]={x,y,done:false};if(c=="E")S.ex[w]={x,y}}));
  S.wall[w]=wall}
 hist=[];over=false;$("#next").hidden=true;
 $("#lvn").textContent=i+1;$("#lvt").textContent=LV.length;$("#lvname").textContent=L.name;
 say(L.hint);draw()}
function say(m){$("#msg").textContent=m}
function step(dx,dy){
 if(over)return;
 hist.push(JSON.stringify({t:S.t,p:S.p}));S.t++;let hit=null;
 for(const w of["A","B"]){
  const pl=S.p[w];if(pl.done)continue;
  const ox=pl.x,oy=pl.y,nx=ox+dx,ny=oy+dy;
  if((dx||dy)&&!S.wall[w].has(nx+","+ny)){pl.x=nx;pl.y=ny}
  for(const h of LV[li].hz){
   if(h.w&&h.w!=w)continue;
   const r=w=="B",c=hp(h,S.t,r),q=hp(h,S.t-1,r);
   const moved=ox!=pl.x||oy!=pl.y;
   if((c[0]==pl.x&&c[1]==pl.y)||(moved&&q[0]==pl.x&&q[1]==pl.y&&c[0]==ox&&c[1]==oy))hit=w}
  if(!hit&&pl.x==S.ex[w].x&&pl.y==S.ex[w].y)pl.done=true}
 if(hit){over=true;S.hit=hit;say((hit=="A"?"The left":"The right")+" character hit a hazard. Press Z to undo, or restart the level.")}
 else if(S.p.A.done&&S.p.B.done){over=true;
  if(li<LV.length-1){say("Both are at the exit. You beat time.");$("#next").hidden=false}
  else say("You finished all four levels. Both times are in your hands.")}
 else if(S.p.A.done||S.p.B.done)say("One has reached the exit and is waiting. Keep going until the other arrives.");
 draw()}
function undo(){if(!hist.length)return;const s=JSON.parse(hist.pop());S.t=s.t;S.p=s.p;delete S.hit;over=false;$("#next").hidden=true;say(LV[li].hint);draw()}
function draw(){
 for(const w of["A","B"]){
  const g=cx[w],P=pal[w],r=w=="B",L=LV[li];
  g.fillStyle=P.bg;g.fillRect(0,0,W*C,H*C);
  g.strokeStyle=P.ink;g.globalAlpha=.12;g.lineWidth=1;
  for(let x=0;x<=W;x++){g.beginPath();g.moveTo(x*C,0);g.lineTo(x*C,H*C);g.stroke()}
  for(let y=0;y<=H;y++){g.beginPath();g.moveTo(0,y*C);g.lineTo(W*C,y*C);g.stroke()}
  g.globalAlpha=1;g.fillStyle=P.ink;
  S.wall[w].forEach(k=>{const[x,y]=k.split(",").map(Number);g.fillRect(x*C,y*C,C,C)});
  const e=S.ex[w];g.lineWidth=5;g.beginPath();g.arc(e.x*C+C/2,e.y*C+C/2,18,0,7);g.stroke();
  for(const h of L.hz){if(h.w&&h.w!=w)continue;
   const n=hp(h,S.t+1,r),c=hp(h,S.t,r);
   g.strokeStyle=P.hz;g.lineWidth=3;g.globalAlpha=.55;g.strokeRect(n[0]*C+10,n[1]*C+10,C-20,C-20);g.globalAlpha=1;
   g.fillStyle=P.hz;g.fillRect(c[0]*C+8,c[1]*C+8,C-16,C-16)}
  const p=S.p[w];g.fillStyle=P.ink;g.beginPath();g.arc(p.x*C+C/2,p.y*C+C/2,15,0,7);g.fill();
  if(p.done){g.strokeStyle=P.bg;g.lineWidth=4;g.beginPath();g.arc(p.x*C+C/2,p.y*C+C/2,6,0,7);g.stroke()}
  if(S.hit==w){g.strokeStyle=P.hz;g.lineWidth=6;g.strokeRect(3,3,W*C-6,H*C-6)}}
 $("#ta").textContent="t = "+S.t;$("#tb").textContent="t = "+(S.t?-S.t:0)}
const codemap={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0],Space:[0,0]};
addEventListener("keydown",e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.code=="KeyZ"){undo();return}
 if(e.code=="KeyR"){load(li);return}
 const m=codemap[e.code];
 if(m){e.preventDefault();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();step(m[0],m[1])}});
document.querySelectorAll(".pad button").forEach(b=>b.onclick=()=>{const[d,f]=b.dataset.d.split(",").map(Number);step(d,f)});
$("#wait").onclick=()=>step(0,0);$("#undo").onclick=undo;$("#reset").onclick=()=>load(li);$("#next").onclick=()=>load(li+1);
load(0);

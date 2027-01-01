// Tırmanış fiziği: gövde, eller, ayaklar, denge, güç, ip, tehlikeler
import {TAU,clamp,lerp,ss,hyp,dist,UPM} from './base.js?v=3';
import {HT,edges,wxAt} from './mountains.js?v=3';
export const ARM=66,LEG=72,G=1500,SH=17,STAND=123;
export let L=null;export const setLevel=l=>{L=l};
export let W=null;export const setW=w=>{W=w};
// ortak hava
export const A={t:0,gust:0,gustT:9,gustDir:1,gustW:0,wet:0,rocks:[],rockT:7,aval:0,avalT:16,avalW:0,avalX:0,kind:'clear',ev:[],breath:0};
export function newBody(x,y){const f=s=>({x:x+s*13,y:y+STAND,tx:x+s*13,ty:y+STAND,sx:x+s*13,sy:y+STAND,k:1,hold:null,man:false}),h=s=>({x:x+s*22,y:y+76,hold:null,st:100,cramp:false,pend:null,pt:0,side:s,from:null,slide:0});
 return{x,y,vx:0,vy:0,hx:x,hy:y+42,hvx:0,hvy:0,hands:[h(-1),h(1)],feet:[f(-1),f(1)],look:{x,y:y-100},state:'stand',ledge:null,fallY:y,air:0,leap:0,hang:false,L:0,ham:0,chalk:0,save:0,br:0,bal:0,sup:1,rest:0,idle:0,win:0,hurt:0}}
export function newPlayer(i){return{i,b:null,pit:[],clip:-1,pitN:0,pitMax:8,ropeMax:740,chalk:3,mode:null,ptr:{x:0,y:0},reach:-1,foot:-1,hover:null,leap0:null,climbRope:false,drain:1,wind:1,boot:1,axe:0,cramp:0,oxy:0,o2:100,cap:100,ev:[],mate:null,key:null}}
const emit=(n,d)=>W.ev.push([n,d]);
// ayağın basacağı üst nokta: tutamağın üstü
export const footY=h=>h.y-(HT[h.t].ry?HT[h.t].r*HT[h.t].ry*(h.s||1)*UPM*.80:3)+1;
export const shoulder=(b,i)=>({x:b.x+(i?SH:-SH),y:b.y-3});
export const gripped=b=>b.hands.filter(h=>h.hold);
export function holdNear(p,R,ok){let best=null,bd=R;for(const h of L.holds){if(h.y>p.y+R||h.y<p.y-R||h.broken)continue;const d=hyp(h.x-p.x,h.y-p.y);if(d<bd&&(!ok||ok(h))){bd=d;best=h}}return best}
export function reachable(b,i,h){const o=b.hands[1-i];if(o.hold)return hyp(h.x-o.hold.x,h.y-o.hold.y)<ARM*2+SH*1.1;return hyp(h.x-b.x,h.y-b.y)<ARM+SH+(b.state==='stand'?24:b.save>0?40:18)}
export function pickHand(b,p){const[a,c]=b.hands;if(a.hold&&!c.hold)return 1;if(c.hold&&!a.hold)return 0;if(!a.hold&&!c.hold)return p.x<b.x?0:1;const d0=dist(p,c.hold),d1=dist(p,a.hold);if(Math.abs(d0-d1)<24)return a.y>c.y?0:1;return d0<d1?0:1}
export function pDown(p,R){const b=W.b;W.ptr=p;if(b.ham>0||b.win)return;b.idle=0;
 // ayak seçimi
 if(b.state==='climb'){let fi=-1,fd=Math.max(20,R*.8);b.feet.forEach((f,i)=>{const d=dist(p,f);if(d<fd){fd=d;fi=i}});if(fi>=0&&p.y>b.hy+14){W.mode='foot';W.foot=fi;const f=b.feet[fi];f.hold=null;f.man=true;return}}
 if((gripped(b).length||b.state==='stand')&&hyp(p.x-b.x,p.y-(b.y+16))<R){const n=holdNear(p,22);if(!n||gripped(b).some(h=>h.hold===n)){W.mode='leap';W.leap0={x:p.x,y:p.y};return}}
 const i=pickHand(b,p),h=b.hands[i];if(h.cramp&&h.st<18&&b.save<=0){emit('cramp');return}W.mode='reach';W.reach=i;h.pend=null;h.hold=null}
export function leapVec(){const l=W.leap0;let x=(l.x-W.ptr.x)*6.4,y=(l.y-W.ptr.y)*6.4;const m0=hyp(x,y),M=790*(.72+.28*Math.min(...W.b.hands.map(h=>h.st))/100);let m=m0;if(m>M){x*=M/m;y*=M/m;m=M}return{x,y,m}}
export function pUp(){const b=W.b;if(W.mode==='leap'){const v=leapVec();if(v.m>210){for(const h of b.hands){h.from=h.hold;h.hold=null;h.st=Math.max(0,h.st-14)}b.vx=v.x;b.vy=v.y;b.hvx=v.x;b.hvy=v.y;b.leap=.001;b.fallY=b.y;b.state='air';b.air=0;b.hang=false;setRope(b);emit('leap')}}
 else if(W.mode==='reach'){const h=b.hands[W.reach];if(W.hover){h.pend=W.hover;h.pt=.9}}
 else if(W.mode==='foot'){const f=b.feet[W.foot];const c=holdNear(W.ptr,54,h=>hyp(h.x-b.hx,footY(h)-b.hy)<LEG+12&&footY(h)>b.hy+4&&b.feet[1-W.foot].hold!==h)||holdNear(W.ptr,34,h=>hyp(h.x-b.hx,footY(h)-b.hy)<LEG+12&&footY(h)>b.hy+4);f.hold=c;f.man=true;f.sx=f.x;f.sy=f.y;f.tx=c?c.x:f.x;f.ty=c?footY(c):f.y;f.k=0;if(c)emit('foot',c)}
 W.mode=null;W.reach=-1;W.foot=-1;W.hover=null}
export function cancel(){W.mode=null;W.reach=-1;W.foot=-1;W.hover=null}
const anchor=()=>{if(W.clip>=0)return W.pit[W.clip];const m=W.mate;if(m&&m.b&&(gripped(m.b).length||m.b.state==='stand')&&dist(m.b,W.b)<640)return{x:m.b.hx,y:m.b.hy,mate:1};return null};
export const anchorOf=w=>{const o=W;W=w;const a=anchor();W=o;return a};
function setRope(b){const p=anchor();if(p)b.L=hyp(b.hx-p.x,b.hy-p.y)+24}
function grab(b,i,h){const a=b.hands[i];a.hold=h;a.pend=null;a.slide=0;a.x=h.x;a.y=h.y;h.used=0;const sp=hyp(b.vx,b.vy);if(sp>300)a.st=Math.max(8,a.st-(sp-300)*.05);if(b.save>0){emit('saved');a.st=Math.max(a.st,24);b.save=0;b.hands.forEach(q=>q.cramp=false)}else if(b.leap||b.air>.25)emit('catch',h);else emit('grip',h);b.leap=0;b.hang=false;b.air=0;b.hands.forEach(q=>q.from=null)}
function knock(b,pow,why){const g=gripped(b);if(!g.length)return;b.hurt=.6;g.forEach(h=>h.st=Math.max(0,h.st-pow));if(g.length===1||pow>45&&Math.random()<.4){const h=g[g.length-1];h.hold=null;h.cramp=false}emit('hit',why)}
export function placePiton(){const b=W.b;if(W.pitN<=0){emit('nopit');return}if(!gripped(b).length||b.ham>0||b.hang)return;if(W.pit.some(p=>hyp(p.x-b.x,p.y-b.y)<70)){emit('close');return}if(W.mode)cancel();b.ham=1.25;b.hamP={x:b.x+(b.hands[1].hold&&!b.hands[0].hold?-18:18),y:b.y-36};b.hamN=0}
export function useChalk(){const b=W.b;if(W.chalk<=0){emit('nochalk');return}if(b.chalk>10)return;W.chalk--;b.chalk=14;b.hands.forEach(h=>{h.st=W.cap;h.cramp=false});emit('chalk')}
export function stepWorld(dt,ps,quiet){A.t+=dt;const b=ps[0].b,p=clamp(-b.y/L.H,0,1),m=L.m;A.kind=wxAt(m,p);const k=A.kind;A.breath=m.breath?Math.sin(A.t*.75):0;
 A.wet+=((k==='rain'?1:0)*(m.wet?1:.6)+(k==='rain'?0:(m.wet||0)*.35)-A.wet)*dt*.25;
 for(const h of L.holds){if(h.broken>0){h.broken=Math.max(0,h.broken-dt);if(!h.broken){h.used=0;h.w=0;A.ev.push(['back',h])}}if(h.t==='drift'){const a=m.breath?0:20,ox=h.x,oy=h.y;h.x=h.x0+Math.sin(A.t*.62+h.ph)*a;h.y=h.y0+(m.breath?A.breath*16:Math.cos(A.t*.47+h.ph*2)*11);h.vx=(h.x-ox)/dt;h.vy=(h.y-oy)/dt}}
 if(quiet){A.gust=0;A.gustW=0;return}
 const windy=k==='wind'||k==='storm'||k==='snow'&&p>.5||k==='rain';if(windy){A.gustT-=dt*(k==='storm'?1.6:1);if(A.gustT<0&&A.gust<=0){A.gust=4.4;A.gustDir=Math.random()<.5?-1:1;A.gustT=12+Math.random()*9;A.ev.push(['gust'])}}
 if(A.gust>0)A.gust-=dt;A.gustW=A.gust>0?ss(4.4,2.9,A.gust)*ss(0,.7,A.gust)*(k==='rain'?.6:k==='storm'?1.25:1):0;
 if(k==='rocks'){A.rockT-=dt;if(A.rockT<0){A.rockT=6+Math.random()*6;const t=ps[Math.random()*ps.length|0].b,n=2+(Math.random()*3|0);A.ev.push(['rockwarn',t.x]);for(let i=0;i<n;i++)A.rocks.push({x:t.x+(Math.random()-.5)*150,y:t.y-820-i*130,vx:(Math.random()-.5)*60,vy:120,r:7+Math.random()*11,d:1.1,s:(Math.random()*1e5)|0,id:Math.random()})}}
 for(let i=A.rocks.length-1;i>=0;i--){const q=A.rocks[i];q.d-=dt;if(q.d>0)continue;q.vy+=950*dt;q.y+=q.vy*dt;q.x+=q.vx*dt;if(Math.random()<dt*2.2){q.vx=(Math.random()-.5)*220;q.vy*=.72;A.ev.push(['rockbounce',q])}
  for(const w of ps){const t=w.b;if(!q.hit&&hyp(q.x-t.x,q.y-t.y-8)<q.r+24){q.hit=1;q.vx*=-1.5;q.vy*=.4;const o=W;W=w;knock(t,30+q.r,'rock');W=o}}if(q.y>b.y+1200)A.rocks.splice(i,1)}
 if(k==='aval'){A.avalT-=dt;if(A.avalT<0&&A.aval<=0){A.aval=6.2;A.avalT=24+Math.random()*12;A.ev.push(['avalwarn'])}}
 if(A.aval>0){A.aval-=dt;const u=6.2-A.aval;A.avalW=ss(1.9,2.4,u)*ss(6.2,5.2,u);if(A.avalW>.4)for(const w of ps){const t=w.b,g=gripped(t);if(g.length===1&&t.state==='climb'&&Math.random()<dt*2.4){const o=W;W=w;knock(t,60,'aval');W=o}}}else A.avalW=0}
export function step(dt){const b=W.b,m=L.m;b.br+=dt*(Math.min(b.hands[0].st,b.hands[1].st)<45?6:2.6);const p=clamp(-b.y/L.H,0,1);
 const wa=A.gustW*A.gustDir*430*W.wind;if(b.chalk>0)b.chalk-=dt;if(b.hurt>0)b.hurt-=dt;if(b.save>0){b.save-=dt;if(b.save<=0){b.save=0;emit('lost')}}
 // ince hava
 if(m.thin){W.o2=Math.max(0,W.o2-dt*100/[210,330,520][W.oxy]);W.cap=W.o2>0?100:52}else W.cap=100;
 let gr=gripped(b),tx=null,ty=null,k=95,d=15;const pi=b.hands.findIndex(h=>h.pend),ri=W.mode==='reach'?W.reach:pi,P=W.mode==='reach'?W.ptr:pi>=0?b.hands[pi].pend:null;
 const led=L.ledges.find(l=>b.x>l.x0-10&&b.x<l.x1+10&&Math.abs(b.y-(l.y-STAND))<3);
 if(gr.length){
  if(gr.length===2){const[a,c]=gr,lo=Math.max(a.y,c.y),hi=Math.min(a.y,c.y);tx=(a.x+c.x)/2;ty=Math.max(Math.min(lo+20,hi+58),hi+26)+b.rest*7}
  else{const a=gr[0];if(P){const dx=P.x-a.x,dy=P.y-a.y,D=hyp(dx,dy)||1,q=Math.min(D/2,ARM-3),sag=Math.sqrt(Math.max(0,(ARM-7)**2-q*q));tx=a.x+dx/D*q;ty=a.y+dy/D*q+Math.min(sag,42)*.8}else{tx=a.x-a.side*14;ty=a.y+54;k=42;d=6}}
  if(W.mode==='leap'){const v=leapVec();ty+=v.m*.026;tx-=v.x*.02}
  if(!P)for(const f of b.feet)if(f.man&&f.hold){const dx=f.hold.x-b.hx,dy=footY(f.hold)-b.hy,D=hyp(dx,dy);if(D>LEG-5){const q=(D-LEG+5)*1.5/D;tx+=dx*q;ty+=dy*q}}
  // yorgunken ağır
  const f=Math.min(...gr.map(h=>h.st))/100;k*=.55+.45*Math.min(1,f*1.6);
  for(const l of L.ledges)if(b.x>l.x0&&b.x<l.x1&&b.y<=l.y-STAND+4&&ty>l.y-STAND)ty=l.y-STAND;
 }else if(led&&b.vy>=-1){tx=b.x;ty=led.y-STAND;if(P&&Math.abs(P.x-b.x)>ARM*.55)tx=b.x+clamp(P.x-b.x,-1,1)*26;if(W.walk)tx=b.x+W.walk*26;if(P&&P.y<b.y-60)ty-=12;tx=clamp(tx,led.x0+26,led.x1-26);k=120;d=20}
 let ax=wa,ay=G;if(tx!==null){ax+=(tx-b.x)*k-b.vx*d;ay=(ty-b.y)*k-b.vy*d+(A.gustW?Math.sin(A.t*21)*A.gustW*60:0)+A.avalW*Math.sin(A.t*37)*260}else{b.vx*=1-.12*dt;ax*=.8}
 b.vx+=ax*dt;b.vy=Math.min(2100,b.vy+ay*dt);const oy=b.y;b.x+=b.vx*dt;b.y+=b.vy*dt;
 for(let it=0;it<3;it++)for(let i=0;i<2;i++){const h=b.hands[i];if(!h.hold)continue;const s=shoulder(b,i),dx=s.x-h.x,dy=s.y-h.y,D=hyp(dx,dy);if(D>ARM){const q=(D-ARM)/D;b.x-=dx*q;b.y-=dy*q;const nx=dx/D,ny=dy/D,vn=b.vx*nx+b.vy*ny;if(vn>0){b.vx-=vn*nx;b.vy-=vn*ny}}}
 let stand=false;for(const l of L.ledges){const Y=l.y-STAND;if(b.x>l.x0-6&&b.x<l.x1+6&&oy<=Y+1.5&&b.y>=Y-(gr.length?0:2)&&b.vy>=-5){if(!gr.length){const v=b.vy;b.y=Y;b.vy=0;stand=true;if(b.state==='air'&&b.air>.15)emit('land',{h:b.y-b.fallY,l,v})}else if(b.y>=Y){b.y=Y;b.vy=Math.min(0,b.vy);stand=true}b.ledge=l}}
 if(!stand)for(const l of L.ledges){const c=l.camp;if(!c||!c.id||b.y<l.y-STAND+32||b.y>l.y+290)continue;const lim=c.side>0?l.x0-44:l.x1+44,q=(b.x-lim)*c.side;if(q>0&&q<190){b.x-=Math.min(q,420*dt)*c.side;if(b.vx*c.side>0)b.vx*=-.1}}
 if(!stand&&gr.length)b.ledge=null;const e=edges(L,b.y);if(!stand){if(b.x<e[0]+34){b.x=e[0]+34;b.vx*=-.2}if(b.x>e[1]-34){b.x=e[1]-34;b.vx*=-.2}}
 if(W.clip>=0){const c=W.pit[W.clip];if(hyp(b.hx-c.x,b.hy-c.y)>W.ropeMax&&!b.hang&&b.state!=='air'){W.clip=-1;emit('unrope')}}
 if(!b.hang&&b.state!=='air')for(let i=0;i<W.pit.length;i++){const q=W.pit[i];if(i!==W.clip&&hyp(q.x-b.x,q.y-b.y)<64&&(W.clip<0||W.pit[W.clip].y>q.y+20)){W.clip=i;emit('clip')}}
 // iki kişilik ip sınırı
 if(W.mate&&W.mate.b&&!b.hang){const o=W.mate.b,dx=b.x-o.x,dy=b.y-o.y,D=hyp(dx,dy);if(D>560){const q=(D-560)*14*dt;b.vx-=dx/D*q*10;b.vy-=dy/D*q*10}}
 gr=gripped(b);
 if(stand){b.state='stand';b.hang=false;b.air=0;b.leap=0;b.save=0}
 else if(gr.length){b.state='climb';b.air=0;b.fallY=b.y}
 else{if(b.state!=='air'){b.state='air';b.air=0;b.fallY=b.y;setRope(b);if(!b.leap&&b.wasGr>0){b.save=1.05;b.vy*=.2}emit('air')}
  b.air+=dt;if(b.leap){b.leap+=dt;if(b.vy<0)b.fallY=Math.min(b.fallY,b.y)}
  const c=anchor();if(c){if(W.climbRope&&b.hang)b.L=Math.max(34,b.L-105*dt);const dx=b.x-c.x,dy=b.y+30-c.y,D=hyp(dx,dy);if(D>b.L){const nx=dx/D,ny=dy/D,ex=D-b.L,vn=b.vx*nx+b.vy*ny;if(!b.hang&&vn>120){emit('rope',{h:b.y-b.fallY,v:vn});b.save=0;if(vn>500)b.vx+=(Math.random()-.5)*160;if(c.mate){const o=W.mate.b;o.hands.forEach(h=>{if(h.hold)h.st=Math.max(12,h.st-22)})}}
    b.hang=true;b.vx-=nx*(ex*260+vn*9)*dt;b.vy-=ny*(ex*260+vn*9)*dt;if(ex>70){b.x-=nx*(ex-70);b.y-=ny*(ex-70);if(vn>0){b.vx-=vn*nx;b.vy-=vn*ny}}}
   if(b.hang){b.vx*=1-1.1*dt;b.vy*=1-.6*dt;if(P)b.vx+=clamp(P.x-b.x,-80,80)*3.4*dt}}}
 b.wasGr=gr.length;
 // eller
 W.hover=null;
 for(let i=0;i<2;i++){const h=b.hands[i],s=shoulder(b,i);if(h.hold){if(h.hold.broken){h.hold=null;continue}h.slide=Math.max(0,h.slide-dt*6);h.x=h.hold.x+(b.hands[1-i].hold===h.hold?h.side*9:0);h.y=h.hold.y-3+h.slide;continue}
  let X,Y,sp=1500*(.42+.58*h.st/100),act=false;
  if(W.mode==='reach'&&W.reach===i){act=true;X=W.ptr.x;Y=W.ptr.y;const c=holdNear(W.ptr,b.save>0?64:46,q=>reachable(b,i,q));if(c){W.hover=c;X=c.x;Y=c.y}}
  else if(h.pend){act=true;X=h.pend.x;Y=h.pend.y;h.pt-=dt;if(h.pt<0||h.pend.broken)h.pend=null}
  else if(b.leap>.1&&b.leap<1.4){const c=holdNear({x:s.x+b.vx*.03,y:s.y-20},ARM+18,q=>!b.hands.some(z=>z.from===q)&&hyp(q.x-s.x,q.y-s.y)<ARM+6);if(c&&b.vy>-520&&!h.cramp){grab(b,i,c);continue}X=s.x+h.side*20;Y=s.y-60}
  else if(b.state==='air'&&!b.hang){const t=A.t*9+i*2.6;X=s.x+h.side*(34+Math.sin(t)*18);Y=s.y-34+Math.cos(t)*26}
  else if(b.hang){X=b.x+h.side*7;Y=b.y-(i?34:16)}
  else if(b.ham>0){const f=1.25-b.ham,q=(f*3.1)%1,w=q<.55?q/.55:1-(q-.55)/.45;X=b.hamP.x+h.side*8+h.side*w*20;Y=b.hamP.y+5-w*26}
  else{X=b.x+h.side*(b.state==='stand'?24:25);Y=b.y+(b.state==='stand'?66:58)+Math.sin(A.t*13)*(b.state==='climb'&&h.st<92?5:0)}
  const dx=X-s.x,dy=Y-s.y,D=hyp(dx,dy)||1,q0=Math.min(D,ARM);X=s.x+dx/D*q0;Y=s.y+dy/D*q0;const mx=X-h.x+b.vx*dt,my=Y-h.y+b.vy*dt,M=hyp(mx,my),lim=(sp+hyp(b.vx,b.vy))*dt,q=M>lim?lim/M:Math.min(1,act?.42:.12);h.x+=mx*q;h.y+=my*q;
  const ex=h.x-s.x,ey=h.y-s.y,E=hyp(ex,ey);if(E>ARM){h.x=s.x+ex/E*ARM;h.y=s.y+ey/E*ARM}
  if(h.pend&&hyp(h.x-h.pend.x,h.y-h.pend.y)<15&&hyp(b.vx,b.vy)<(b.save>0?1100:760))grab(b,i,h.pend)}
 if(b.ham>0){b.ham-=dt;const n=Math.floor((1.25-b.ham)*3.1);if(n>b.hamN&&n<=3){b.hamN=n;emit('hammer',b.hamP)}if(!gripped(b).length)b.ham=0;else if(b.ham<=0){W.pit.push({x:b.hamP.x,y:b.hamP.y});W.pitN--;W.clip=W.pit.length-1;emit('piton',b.hamP)}}
 // kalça + ayaklar
 {const kk=b.state==='air'?60:190,dd=b.state==='air'?4:18;b.hvx+=((b.x-b.vx*.012-b.hx)*kk-(b.hvx-b.vx)*dd)*dt;b.hvy+=((b.y+42-b.hy)*kk*1.6-(b.hvy-b.vy)*dd)*dt;b.hx+=b.hvx*dt;b.hy+=b.hvy*dt;const dx=b.hx-b.x,dy=b.hy-b.y,D=hyp(dx,dy)||1,t=clamp(D,36,45);if(t!==D){b.hx=b.x+dx/D*t;b.hy=b.y+dy/D*t;b.hvx=lerp(b.hvx,b.vx,.5);b.hvy=lerp(b.hvy,b.vy,.5)}}
 let sup=0,sx=0,sw=0;
 for(let i=0;i<2;i++){const f=b.feet[i],sd=i?1:-1;let X,Y;
  if(b.state==='air'){const t=A.t*(b.hang?1.6:8)+i*2.4;f.hold=null;f.man=false;X=b.hx+sd*10-b.vx*.02+Math.sin(t)*(b.hang?5:16);Y=b.hy+64+Math.cos(t)*(b.hang?2:9);const q=1-Math.exp(-dt*(b.hang?7:12));f.x+=(X-f.x)*q+b.vx*dt*(1-q);f.y+=(Y-f.y)*q+b.vy*dt*(1-q);f.tx=f.x;f.ty=f.y;f.k=1}
  else if(W.mode==='foot'&&W.foot===i){f.x+=(W.ptr.x-f.x)*.2;f.y+=(W.ptr.y-f.y)*.2;f.tx=f.x;f.ty=f.y;f.k=1}
  else{if(f.hold){f.tx=f.hold.x;f.ty=footY(f.hold)}
   if(stand){X=b.hx+sd*13;Y=b.ledge.y;f.hold=null;f.man=false}else{X=b.hx+sd*(24+sd*Math.sin(b.y*.02)*5);Y=b.hy+46+Math.sin(b.y*.031+i*3)*9}
   const o=hyp(f.tx-X,f.ty-Y),far=hyp(f.tx-b.hx,f.ty-b.hy)>(f.man?LEG+16:LEG-2)||f.ty<b.hy+2,oth=b.feet[1-i];if(f.k>=1&&(f.hold?far||(!f.man&&o>38):f.man?far:o>(stand?16:27))&&(oth.k>=.6||o>50)){f.sx=f.x;f.sy=f.y;f.man=false;f.hold=null;const c=stand?null:holdNear({x:X,y:Y+6},30,h=>hyp(h.x-b.hx,footY(h)-b.hy)<LEG-6&&h!==oth.hold);if(c){f.hold=c;f.tx=c.x;f.ty=footY(c)}else{f.tx=X+(X-f.tx)*.3;f.ty=stand?Y:Y+(Y-f.ty)*.22}f.k=0;if(!stand)emit('scuff',f)}
   if(f.k<1){f.k=Math.min(1,f.k+dt*(5.5+1.5*b.hands[0].st/100));const q=f.k*f.k*(3-2*f.k);f.x=lerp(f.sx,f.tx,q);f.y=lerp(f.sy,f.ty,q)-Math.sin(q*Math.PI)*(stand?8:5)}else{f.x=f.tx;f.y=f.ty}}
  const dx=f.x-b.hx-sd*8,dy=f.y-b.hy-4,D=hyp(dx,dy);if(D>LEG){f.x=b.hx+sd*8+dx/D*LEG;f.y=b.hy+4+dy/D*LEG}
  if(b.state==='climb'&&f.k>=.8&&W.foot!==i){const q=f.hold?(f.man?1:.85):.42;const z=q*(1-.35*A.wet)*(m.ice?[.75,.95,1.1][W.cramp]:1);sup+=z/2;sx+=f.x*z*.8;sw+=z*.8}}
 for(const h of gr){sx+=h.x;sw+=1}b.sup=stand?1:clamp(sup,0,1);const bt=stand||!sw?0:clamp((b.x-sx/sw)/46+(gr.length===1?gr[0].side*-.12:0),-1.2,1.2);b.bal+=(bt-b.bal)*Math.min(1,dt*7);if(gr.length===1&&!stand)b.vx+=b.bal*46*dt;
 // güç
 const two=gr.length===2,busy=W.mode==='reach'||pi>=0;b.idle=busy||W.mode||b.ham>0||!two?0:b.idle+dt;b.rest+=((b.idle>1.6&&two&&gr.every(h=>HT[h.hold.t].two>0)&&b.sup>.3?1:0)-b.rest)*Math.min(1,dt*2.4);
 for(const h of b.hands){if(h.hold){const t=h.hold.t,T=HT[t];let r=stand?34:two?T.two:T.one;if(r>0)r*=1.45*W.boot*(1+.35*b.rest)*(1-.3*A.wet);
    else{r*=(two?.5:.55)*W.drain*(1+p*.12)*(L.diff||1)*(1.32-.5*b.sup)*(1+.75*Math.max(0,Math.abs(b.bal)-.25));if(b.chalk>0)r*=.55;if(A.gustW>.3)r*=1.6;if(b.ham>0)r*=.6;r*=1+.45*A.wet*(t==='slope'?1.6:1);if(t==='ice')r*=[1.5,.75,.5][W.axe];if(A.avalW>.3)r*=1.8}
   h.st=clamp(h.st+r*dt,0,W.cap);
   // yanlış tutuşta kayma
   const risk=(t==='slope'?1:t==='ice'&&!W.axe?.9:t==='crimp'?.4:.12)*Math.max(0,1-h.st/26)*(.5+Math.abs(b.bal)+.6*A.wet);if(!stand&&risk>0&&Math.random()<risk*dt*1.6&&h.slide<=0){h.slide=13;h.st=Math.max(0,h.st-7);emit('slide',h)}
   if(h.st<=0){h.hold=null;h.cramp=true;emit('slip','tired')}
   else if(t==='crumb'||t==='glass'){const q=h.hold,M=t==='glass'?4.2:3;q.used+=dt;if(q.used>M*.48&&!q.w){q.w=1;emit('crack',q)}if(q.used>M){q.broken=22;q.w=0;emit('crumble',q);A.ev.push(['gone',q]);b.hands.forEach(z=>{if(z.hold===q)z.hold=null})}}}
  else h.st=clamp(h.st+(stand||b.hang?42:busy?18:32)*W.boot*dt,0,W.cap);if(h.st>30)h.cramp=false}
 const lt=P||(gr.length?{x:b.x+Math.sin(A.t*.4)*30*b.rest,y:b.y-90}:{x:b.x,y:b.y-60});b.look.x+=(lt.x-b.look.x)*dt*6;b.look.y+=(lt.y-b.look.y)*dt*6}

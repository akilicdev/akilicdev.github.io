// Sekiz dağ: ölçü, kaya yapısı, ışık, hava ve rota kuralları
import {rng,fb,ss,hyp,lerp,clamp,UPM} from './base.js?v=3';
const h=s=>[1,3,5].map(i=>Math.pow(parseInt(s.slice(i,i+2),16)/255,2.2));
const sky=(...k)=>k.map(([t,top,mid,hor,sun,si,el,az])=>({t,top:h(top),mid:h(mid),hor:h(hor),sun:h(sun),si,el,az}));
// el: güneş yüksekliği (derece), az: yan açı (derece, - sol), si: güneş şiddeti
export const MT=[
 {id:'uludag',tr:'Uludağ',en:'Uludağ',peak:'Uludağ Tepe',top:2543,base:2330,camps:[2385,2440,2495],ck:['base','lake','mine','wind'],rock:'granite',ter:'t_uludag',seed:2543,cost:0,
  z:{big:1.5,fac:.78,sm:.24,str:.10,sh:1.7,col:0,crk:.24},snow:[.0,.62],moss:.55,forest:.75,fir:1,grass:1,wet:0,ice:0,
  sky:sky([0,'#2c4478','#8f8fb4','#ffc79a','#ffb27a',2.6,9,-62],[.25,'#2f6cae','#8fbbdc','#f4e6cd','#ffe2bd',3.5,30,-52],[.6,'#2a66ad','#7fb1da','#dfe6e6','#fff2df',3.7,48,-24],[.84,'#33508f','#b59aa6','#fbc79a','#ffc48c',3.3,16,52],[1,'#2a2857','#b0607a','#ff9d5c','#ff9152',2.9,7,60]),
  fog:[0.00011,.35],wx:[[0,'clear'],[.5,'wind'],[.72,'snow']],secs:[{d:[60,88],mix:{jug:.6,crimp:.2,root:.2},rest:3},{d:[68,98],mix:{jug:.3,crimp:.36,slope:.14,rung:.2},rest:4},{d:[72,106],mix:{jug:.24,crimp:.36,slope:.17,crumb:.23},rest:5},{d:[70,106],mix:{jug:.26,crimp:.34,slope:.2,crumb:.2},rest:5}]},
 {id:'kackar',tr:'Kaçkarlar',en:'Kaçkar',peak:'Kaçkar Kavrun',top:3937,base:3757,camps:[3802,3847,3892],ck:['base','lake','lake','wind'],rock:'schist',ter:'t_kackar',seed:3937,
  z:{big:1.3,fac:.34,sm:.16,str:.36,sh:.95,col:0,crk:.14},snow:[0,.35],moss:1,forest:1,fir:1,grass:1.4,wet:.75,ice:0,
  sky:sky([0,'#5f7684','#9db0b2','#cdd3c8','#e6dcc4',1.1,24,-50],[.35,'#5c727e','#a3b5b8','#d6dcd4','#f0ead8',1.3,40,-34],[.62,'#6d8794','#b6c6c8','#e8e6d8','#fff0d4',2.0,42,-10],[.85,'#4f7fa8','#a9c9da','#f8eccb','#ffe9c0',3.2,30,34],[1,'#466f9e','#c9b9ae','#ffd99c','#ffd08c',3.2,16,52]),
  fog:[0.00099,.9],wx:[[0,'fog'],[.12,'rain'],[.52,'fog'],[.7,'rain'],[.86,'clear']],secs:[{d:[62,90],mix:{jug:.4,crimp:.25,root:.35},rest:4},{d:[70,100],mix:{jug:.28,crimp:.34,slope:.18,root:.2},rest:4},{d:[72,106],mix:{jug:.26,crimp:.36,slope:.24,root:.14},rest:5},{d:[72,108],mix:{jug:.26,crimp:.4,slope:.22,crumb:.12},rest:5}]},
 {id:'agri',tr:'Ağrı Dağı',en:'Ararat',peak:'Büyük Ağrı',top:5137,base:4947,camps:[4994,5042,5090],ck:['base','wind','wind','wind'],rock:'basalt',ter:'t_agri',seed:5137,
  z:{big:1.2,fac:.42,sm:.2,str:.05,sh:2.4,col:.42,crk:.2},snow:[.45,1],moss:0,forest:0,fir:0,grass:.15,wet:0,ice:0,
  sky:sky([0,'#33456e','#a9908f','#f2b27c','#ffae70',2.9,11,58],[.3,'#3873b4','#a9c0cf','#efdcc0','#ffe3ba',3.7,36,46],[.62,'#2c66ae','#8fb6d8','#e8e2d6','#fff0dc',3.8,46,18],[.85,'#38568f','#c9a096','#ffc98c','#ffc080',3.2,18,-46],[1,'#262b5e','#9d5f86','#ff9d68','#ff9660',2.8,8,-60]),
  fog:[0.00014,.35],wx:[[0,'clear'],[.18,'rocks'],[.5,'wind'],[.66,'rocks'],[.82,'snow']],secs:[{d:[64,94],mix:{jug:.36,crimp:.34,crumb:.3},rest:4},{d:[70,102],mix:{jug:.28,crimp:.36,crumb:.24,slope:.12},rest:4},{d:[74,108],mix:{jug:.24,crimp:.36,crumb:.24,slope:.16},rest:5},{d:[74,110],mix:{jug:.24,crimp:.34,slope:.14,crumb:.12,ice:.16},rest:5}]},
 {id:'alps',tr:'Alpler',en:'The Alps',peak:'Matterhorn',top:4478,base:4288,camps:[4335,4383,4431],ck:['base','wind','lake','wind'],rock:'limestone',ter:'t_alps',seed:4478,
  z:{big:1.4,fac:.4,sm:.16,str:.28,sh:1.35,col:0,crk:.16},snow:[.5,1],moss:0,forest:.3,fir:0,grass:0,wet:0,ice:.55,
  sky:sky([0,'#3a4c80','#a99ab8','#ffcaa4','#ffb98c',2.7,10,-60],[.3,'#1f5fb0','#83b4df','#e9eef0','#fff0da',3.8,34,-46],[.62,'#1a56a8','#77abdd','#e2ecf2','#fff6e8',4.0,46,-14],[.86,'#37539a','#c1a5b4','#ffd3a0','#ffcc94',3.2,16,48],[1,'#28306a','#a8709a','#ffa87c','#ffa06c',2.8,7,60]),
  fog:[0.00015,.4],wx:[[0,'clear'],[.28,'snow'],[.42,'aval'],[.7,'wind'],[.82,'aval']],secs:[{d:[64,94],mix:{jug:.34,crimp:.36,ice:.3},rest:4},{d:[70,104],mix:{jug:.22,crimp:.3,ice:.48},rest:4},{d:[74,108],mix:{jug:.22,crimp:.28,ice:.5},rest:5},{d:[74,110],mix:{jug:.22,crimp:.32,ice:.32,slope:.14},rest:5}]},
 {id:'everest',tr:'Everest',en:'Everest',peak:'Everest',top:8849,base:8649,camps:[8699,8750,8800],ck:['base','wind','wind','last'],rock:'gneiss',ter:'t_everest',seed:8849,
  z:{big:1.6,fac:.5,sm:.2,str:.22,sh:1.2,col:0,crk:.2},snow:[.62,1],moss:0,forest:0,fir:0,grass:0,wet:0,ice:.4,thin:1,
  sky:sky([0,'#0d1838','#4b5a8c','#d79a86','#ffa676',2.6,8,60],[.3,'#0b2c66','#5688bf','#cfdfe8','#fff0dc',4.0,32,46],[.62,'#08235a','#4a7cba','#c4d8e6','#fff8ee',4.3,44,16],[.86,'#101f50','#7a7aa6','#f8c39a','#ffc490',3.4,14,-48],[1,'#0c1236','#6a4a78','#ff9a6a','#ff8c58',2.9,6,-60]),
  fog:[0.00008,.3],wx:[[0,'wind'],[.24,'snow'],[.46,'wind'],[.62,'storm'],[.86,'wind']],secs:[{d:[66,96],mix:{jug:.32,crimp:.38,ice:.3},rest:4},{d:[72,106],mix:{jug:.24,crimp:.36,ice:.26,crumb:.14},rest:4},{d:[74,110],mix:{jug:.22,crimp:.34,ice:.28,slope:.16},rest:5},{d:[76,112],mix:{jug:.24,crimp:.4,ice:.2,slope:.16},rest:5}]},
 {id:'float',tr:'Yüzen Dağ',en:'The Floating Mountain',peak:'Yüzen Dağ',top:6120,base:5940,camps:[5985,6030,6075],ck:['base','lake','lake','wind'],rock:'sandstone',ter:'t_float',seed:6120,dream:1,
  z:{big:1.7,fac:.24,sm:.10,str:.44,sh:1.5,col:0,crk:.08},snow:[0,0],moss:.35,forest:.55,fir:.7,grass:1.2,wet:0,ice:0,isles:1,
  sky:sky([0,'#5b4f8f','#d79fb4','#ffd9b0','#ffc794',2.7,12,-56],[.35,'#4c74b8','#a8c4dd','#ffe9cb','#ffe8c2',3.5,34,-40],[.65,'#4470b8','#b7c2dd','#ffe6cf','#fff0d2',3.6,42,10],[1,'#40438c','#dd8f9e','#ffcf90','#ffb87c',3.1,12,54]),
  fog:[0.00035,.55],wx:[[0,'clear'],[.3,'wind'],[.55,'fog'],[.8,'wind']],secs:[{d:[62,90],mix:{jug:.5,crimp:.2,drift:.3},rest:4},{d:[66,98],mix:{jug:.26,crimp:.24,drift:.5},rest:4},{d:[70,102],mix:{jug:.24,slope:.24,drift:.52},rest:4},{d:[70,104],mix:{jug:.24,crimp:.26,drift:.5},rest:5}]},
 {id:'crystal',tr:'Kristal Dağ',en:'The Crystal Mountain',peak:'Kristal Dağ',top:7300,base:7120,camps:[7165,7210,7255],ck:['base','wind','mine','wind'],rock:'slate',ter:'t_crystal',seed:7300,dream:1,
  z:{big:1.5,fac:.8,sm:.32,str:.04,sh:2,col:0,crk:.22},snow:[0,0],moss:0,forest:0,fir:0,grass:0,wet:.25,ice:0,night:1,
  sky:sky([0,'#040817','#0d1c40','#28446e','#9fbcff',1.15,38,-46],[.4,'#04091c','#0f2248','#2c5a80','#a9c8ff',1.25,48,-30],[.7,'#050a20','#152050','#3b5f8e','#b4ccff',1.3,46,20],[1,'#0a1030','#3a3c78','#8a7fb4','#ffd9c4',1.9,12,54]),
  fog:[0.00025,.5],wx:[[0,'clear'],[.35,'fog'],[.7,'wind']],secs:[{d:[64,92],mix:{jug:.36,crimp:.24,glass:.4},rest:4},{d:[70,102],mix:{jug:.24,crimp:.26,glass:.5},rest:4},{d:[72,106],mix:{jug:.22,slope:.22,glass:.56},rest:4},{d:[74,108],mix:{jug:.22,crimp:.3,glass:.48},rest:5}]},
 {id:'giant',tr:'Uyuyan Dev',en:'The Sleeping Giant',peak:'Uyuyan Dev',top:9001,base:8801,camps:[8851,8901,8951],ck:['base','wind','wind','last'],rock:'lava',ter:'t_giant',seed:9001,dream:1,
  z:{big:1.9,fac:.5,sm:.24,str:.06,sh:2,col:0,crk:.3},snow:[0,0],moss:0,forest:0,fir:0,grass:0,wet:0,ice:0,lava:1,breath:1,
  sky:sky([0,'#231820','#5a3a3a','#a8684e','#ffa874',2.6,16,50],[.4,'#2a1c26','#6a4646','#b9795a','#ffb488',2.9,26,40],[.72,'#241a30','#7a4a52','#d08a62','#ffae7c',2.9,18,-36],[1,'#141430','#6d4468','#ffb27a','#ffc090',3.0,8,-54]),
  fog:[0.00068,.7],wx:[[0,'ash'],[.25,'rocks'],[.5,'ash'],[.68,'rocks'],[.88,'clear']],secs:[{d:[66,96],mix:{jug:.4,crimp:.3,drift:.15,crumb:.15},rest:4},{d:[72,106],mix:{jug:.24,crimp:.3,drift:.24,crumb:.22},rest:4},{d:[74,110],mix:{jug:.22,slope:.2,drift:.3,crumb:.28},rest:4},{d:[76,112],mix:{jug:.24,crimp:.3,drift:.26,slope:.2},rest:5}]}
];
// tutamak türleri: two/one = iki/tek elle saniyedeki güç değişimi
export const HT={jug:{r:.30,ry:.62,rz:.62,two:14,one:-13},crimp:{r:.22,ry:.36,rz:.5,two:-5,one:-19},slope:{r:.36,ry:.72,rz:.5,two:-10,one:-27},crumb:{r:.25,ry:.62,rz:.62,two:-5,one:-18},root:{r:.3,two:11,one:-14},rung:{r:.3,two:15,one:-11},
 ice:{r:.27,ry:.72,rz:.55,two:-7,one:-24},drift:{r:.32,ry:.55,rz:.8,two:9,one:-14},glass:{r:.22,ry:1.25,rz:.8,two:-3,one:-15}};
export function edges(L,y){const s=L.seed*.013,c=800+Math.sin(y*.00061+s)*95+Math.sin(y*.0012+s*2)*30;let w=398+Math.sin(y*.002+1+s)*46+Math.sin(y*.0053+s)*24;
 const b=ss(-560,10,y);w+=b*b*260;w*=1-ss(-L.H+1500,-L.H,y)*.24;return[c-w,c+w]}
export function buildLevel(m){const L={m,seed:m.seed,H:(m.top-m.base)*UPM,holds:[],gems:[],pages:[],ledges:[],camps:[],branches:[]};const r=rng(m.seed),H=L.H,alt=y=>m.base-y/UPM;
 const s0=m.seed*.013,routeX=L.routeX=y=>800+Math.sin(y*.00061+s0)*130+Math.sin(y*.0017+2+s0)*62;const holds=L.holds;
 const lim=[...m.camps,m.top+2];const pick=o=>{let v=r();for(const k in o){v-=o[k];if(v<0)return k}return'jug'};
 const add=(x,y,t,main)=>{const o={x,y,x0:x,y0:y,t,main:!!main,ord:holds.length,id:holds.length,broken:0,used:0,s:.88+r()*.3,ph:r()*6.28,sd:(r()*1e6)|0,vx:0};holds.push(o);return o};
 const near=(x,y,d)=>{for(let i=holds.length-1;i>=0&&i>holds.length-70;i--)if(hyp(holds[i].x-x,holds[i].y-y)<d)return true;return false};
 [m.base,...m.camps].forEach((a,i)=>{const y=-(a-m.base)*UPM;const rx=routeX(y),e=edges(L,y),sd=(e[0]+e[1])/2>=rx?1:-1,x=i?rx+sd*212:rx;/* çıkıntı rotanın yanında durur, rota taşın içinden geçmez */const c={id:i,m:a,y,x,sx:i?rx+sd*104:x,rx,side:sd,kind:m.ck[i]};L.camps.push(c);L.ledges.push(i?{y,x0:Math.min(rx+sd*22,rx+sd*402),x1:Math.max(rx+sd*22,rx+sd*402),camp:c}:{y:0,x0:-500,x1:2100,camp:c})});const inBox=(x,y)=>L.ledges.some(l=>l.camp&&l.camp.id&&x>l.x0-60&&x<l.x1+60&&y<l.y+330&&y>l.y-120);
 L.ledges.push({y:-H,x0:routeX(-H)-170,x1:routeX(-H)+170,top:true});
 let toCamp=0,y=-158,x=routeX(y)-24,side=1,n=0,since=0,gs=1;add(x,y,'jug',1);
 while(y>-H-60){const si=lim.findIndex(q=>alt(y)<q),sec=m.secs[si<0?3:si];const D=lerp(sec.d[0],sec.d[1],r()),ang=lerp(.12,.95,r());let nx=x+side*Math.sin(ang)*D;const ny=y-Math.cos(ang)*D,c=routeX(ny);if(Math.abs(nx-c)>120)nx=x+Math.sign(c-x)*Math.sin(ang)*D;let fy=ny;const lg=L.ledges.find(l=>l.camp&&l.camp.id&&!l.ok&&y<l.y+500);if(lg){const q=lg.camp;if(y<=lg.y-146){lg.ok=1;add(q.rx+q.side*10,Math.min(y+6,lg.y-178),'jug',1);nx=q.rx+q.side*84;fy=lg.y-142;toCamp=q.id}else{const xc=q.rx-q.side*74+side*lerp(6,18,r()),dx=clamp(xc-x,-66,66),d=Math.min(D,92);nx=x+dx;fy=y-Math.max(40,Math.sqrt(d*d-dx*dx))}}
  side=-side;x=nx;y=fy;n++;let t=n%sec.rest===0?'jug':pick(sec.mix);const nc=!!lg||L.ledges.some(l=>Math.abs(l.y-140-y)<140);if(nc||y<-H+280)t='jug';if(y<-H+50)break;{const o=add(x,y,t,1);if(toCamp){o.camp=toCamp;toCamp=0}}since++;
  if(r()<.55&&!lg){const ex=x+(r()<.5?-1:1)*lerp(78,150,r()),ey=y+lerp(-45,45,r()),e=edges(L,ey);if(ex>e[0]+60&&ex<e[1]-60&&!near(ex,ey,56)&&!inBox(ex,ey))add(ex,ey,pick(sec.mix))}
  if(since>9&&!nc&&y>-H+520){since=0;gs=-gs;let bx=x,by=y;const k=3+(r()*3|0),e=edges(L,by);for(let i=0;i<k;i++){const px=bx+gs*lerp(62,88,r()),py=by+lerp(-38,22,r());if(px<e[0]+70||px>e[1]-70||inBox(px,py))break;bx=px;by=py;if(!near(bx,by,46))add(bx,by,i===k-1?'jug':pick(sec.mix))}
   const g=3+(r()*2|0);for(let i=0;i<g;i++)L.gems.push({x:bx+gs*20+(r()-.5)*70,y:by-36-r()*42,v:2,id:L.gems.length});L.branches.push({x:bx,y:by,s:gs})}
  else if(n%5===0)L.gems.push({x:x-side*36,y:y-32,v:1,id:L.gems.length})}
 const tx=routeX(-H);{let l=holds.filter(h=>h.main).at(-1),g=0;while(hyp(l.x-(tx-30),l.y-(-H+74))>104&&g++<6){const a=tx-30-l.x,b=-H+74-l.y,D=hyp(a,b);l=add(l.x+a/D*88,l.y+b/D*88,'jug',1)}}add(tx-30,-H+74,'jug',1);add(tx+32,-H+12,'jug',1).exit=1;
 const span=m.top-m.base;[.10,.38,.64,.88].forEach((f,i)=>{const a=m.base+f*span,b=L.branches.reduce((p,c)=>Math.abs(alt(c.y)-a)<Math.abs(alt(p.y)-a)?c:p);L.pages.push({id:i,x:b.x+b.s*8,y:b.y-50})});
 holds.filter(h=>h.main).forEach((h,i)=>h.ord=i);holds.sort((a,b)=>b.y-a.y);return L}
export const wxAt=(m,p)=>{let k=m.wx[0];for(const q of m.wx)if(p>=q[0])k=q;return k[1]};
export function skyAt(m,t,o={}){const K=m.sky;let i=0;while(i<K.length-2&&t>K[i+1].t)i++;const a=K[i],b=K[i+1],u=clamp((t-a.t)/(b.t-a.t),0,1);for(const k of['top','mid','hor','sun'])o[k]=[0,1,2].map(j=>lerp(a[k][j],b[k][j],u));for(const k of['si','el','az'])o[k]=lerp(a[k],b[k],u);return o}

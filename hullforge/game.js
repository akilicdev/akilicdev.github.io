/* Hullforge — Tugrion. Build your ship in flight from salvaged parts. No network access; progress is kept in localStorage only. */
'use strict';
const R=Math.random,PI=Math.PI,PI2=PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+R()*(b-a),ri=(a,b)=>Math.floor(a+R()*(b-a+1));
const $=id=>document.getElementById(id);
const fmt=n=>String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');

/* ================= TEXT ================= */
const L={
tr:{tagline:'Parçaları topla. Gemini kur. Patlat.',play:'OYNA',hangar:'Hangar',missions:'Görevler',records:'Rekorlar',settings:'Ayarlar',ships:'Gövdeler',upgrades:'Geliştirmeler',weapon:'Çekirdek silahı',ability:'Özellik',select:'SEÇ',selected:'SEÇİLİ',buy:'SATIN AL',paused:'DURAKLATILDI',resume:'DEVAM ET',restart:'Yeniden başla',menu:'Ana menü',gameover:'GEMİ YOK OLDU',newrec:'YENİ REKOR!',wave:'Dalga',kills:'Yok edilen',best:'Rekor',retry:'TEKRAR OYNA',music:'Müzik',sfx:'Efekt sesi',controls:'Dokunmatik kontrol',ctl:['Sürükle','Parmağı takip et'],sens:'Hassasiyet',sensL:['Düşük','Normal','Yüksek'],vibration:'Titreşim',effects:'Ekran efektleri',fx:['Tam','Azaltılmış'],language:'Dil',langs:{auto:'Otomatik',tr:'Türkçe',en:'English'},nick:'Takma ad',nickPh:'Pilot',reset:'İlerlemeyi sıfırla',resetConfirm:'Emin misin? Tekrar dokun',resetDone:'İlerleme sıfırlandı',on:'Açık',off:'Kapalı',recnote:'Rekorlar bu cihazda saklanır.',noRec:'Henüz rekor yok. İlk sen ol!',claim:'AL',fs:'⛶ Tam ekran',ios:"iPhone'da tam ekran için: Safari'de Paylaş ⬆ → \"Ana Ekrana Ekle\", sonra oyunu ana ekrandaki simgeden aç.",modes:['Kolay','Normal','Zor'],statHp:'Can',statSpd:'Hız',statPow:'Güç',credNote:'skor bonusu dahil',sector:'SEKTÖR',waveB:'DALGA',bossWarn:'⚠ BOSS YAKLAŞIYOR',bossDown:'BOSS YOK EDİLDİ!',notEnough:'Yetersiz kristal',bought:'alındı!',missDone:'Görev tamamlandı: ',max:'MAX',home:'← tugrion.com',ready:'HAZIR',newShip:'Yeni gövde alabilirsin!',burst:'PATLAT',size:'GEMİ',parts:'parça',maxBlocks:'En büyük gemi',full:'GEMİ DOLU',recycle:'+geri dönüşüm',repair:'ONARIM',start:'Başlangıç',
tut:['Parmağını sürükleyerek gemiyi yönet. Ateş otomatik.','Düşmanlardan düşen parçalara dokun: gemine yapışır!','Toplar ve lazerler ateş eder, zırh seni korur.','Sadece ortadaki çekirdek can götürür. Parçalar kalkan gibidir.','Sıkışınca PATLAT: tüm parçalar düşmanlara fırlar!'],tutPC:['Fare veya WASD ile gemiyi yönet. Ateş otomatik.','Düşmanlardan düşen parçalara dokun: gemine yapışır!','Toplar ve lazerler ateş eder, zırh seni korur.','Sadece ortadaki çekirdek can götürür. Parçalar kalkan gibidir.','Sıkışınca Boşluk: tüm parçalar düşmanlara fırlar!'],
bossN:['GÖZCÜ','HİDRA','TUTULMA'],stK:'Toplam yok edilen',stB:'Yenilen boss',stG:'Oynanan oyun',stC:'Toplanan parça',
mod:{cannon:['Top','Düz atış yapar'],laser:['Lazer','Delip geçen ışın'],missile:['Füze','Güdümlü füze atar'],armor:['Zırh','Çok dayanıklı kalkan'],magnet:['Mıknatıs','Parçaları uzaktan çeker']},
core:{pulse:'İkiz top',single:'Ağır top',laser:'Lazer',missile:'Füze',twin:'Çift top',flame:'Alev topu'},
perk:{none:['Dengeli','Her işe yarar başlangıç gövdesi.'],armor:['Kale','Zırh parçaları %60 daha dayanıklı.'],laser:['Işık hızı','Lazer parçaları %35 hızlı ateş eder.'],missile:['Sürü','Füze parçaları çift füze atar.'],salvage:['Toplayıcı','%40 daha çok parça düşer, mıknatıs güçlü.'],phoenix:['Anka','PATLAT 2 kat hasar verir ve 2 kat hızlı dolar.']},
up:{hp:['Parça zırhı','Her parça +1 dayanıklılık'],rate:['Atış hızı','Tüm parçalar %8 hızlı ateş eder'],salv:['Hurdacı','%12 daha çok parça düşer'],mag:['Mıknatıs','Parçaları daha uzaktan çeker'],burst:['Patlama gücü','PATLAT %25 daha güçlü'],life:['Çekirdek','+1 can']},
miss:{kills:n=>n+' düşman yok et',wave:n=>'Tek oyunda '+n+'. dalgaya ulaş',boss:n=>n+' boss yen',coins:n=>n+' kristal topla',ability:n=>n+' kez PATLAT kullan',score:n=>'Tek oyunda '+fmt(n)+' skor yap',pickups:n=>n+' parça topla',size:n=>'Gemini '+n+' parçaya kadar büyüt'}},
en:{tagline:'Collect parts. Build your ship. Blast it.',play:'PLAY',hangar:'Hangar',missions:'Missions',records:'High scores',settings:'Settings',ships:'Hulls',upgrades:'Upgrades',weapon:'Core weapon',ability:'Perk',select:'SELECT',selected:'SELECTED',buy:'BUY',paused:'PAUSED',resume:'RESUME',restart:'Restart',menu:'Main menu',gameover:'SHIP DESTROYED',newrec:'NEW RECORD!',wave:'Wave',kills:'Destroyed',best:'Best',retry:'PLAY AGAIN',music:'Music',sfx:'Sound effects',controls:'Touch controls',ctl:['Drag','Follow finger'],sens:'Sensitivity',sensL:['Low','Normal','High'],vibration:'Vibration',effects:'Screen effects',fx:['Full','Reduced'],language:'Language',langs:{auto:'Automatic',tr:'Türkçe',en:'English'},nick:'Nickname',nickPh:'Pilot',reset:'Reset progress',resetConfirm:'Are you sure? Tap again',resetDone:'Progress reset',on:'On',off:'Off',recnote:'High scores are stored on this device.',noRec:'No scores yet. Be the first!',claim:'CLAIM',fs:'⛶ Full screen',ios:'For full screen on iPhone: tap Share ⬆ in Safari → "Add to Home Screen", then open the game from its icon.',modes:['Easy','Normal','Hard'],statHp:'Health',statSpd:'Speed',statPow:'Power',credNote:'incl. score bonus',sector:'SECTOR',waveB:'WAVE',bossWarn:'⚠ BOSS INCOMING',bossDown:'BOSS DESTROYED!',notEnough:'Not enough crystals',bought:'unlocked!',missDone:'Mission complete: ',max:'MAX',home:'← tugrion.com',ready:'READY',newShip:'You can afford a new hull!',burst:'BURST',size:'SHIP',parts:'parts',maxBlocks:'Biggest ship',full:'SHIP FULL',recycle:'+recycled',repair:'REPAIR',start:'Starting parts',
tut:['Drag your finger to steer. Firing is automatic.','Touch the parts that enemies drop: they stick to your ship!','Cannons and lasers fire, armour protects you.','Only the core in the middle costs a life. Parts act as shields.','When it gets tight, BURST: all parts fly at the enemies!'],tutPC:['Steer with the mouse or WASD. Firing is automatic.','Touch the parts that enemies drop: they stick to your ship!','Cannons and lasers fire, armour protects you.','Only the core in the middle costs a life. Parts act as shields.','When it gets tight, press Space to BURST all parts!'],
bossN:['WARDEN','HYDRA','ECLIPSE'],stK:'Total destroyed',stB:'Bosses beaten',stG:'Games played',stC:'Parts collected',
mod:{cannon:['Cannon','Fires straight shots'],laser:['Laser','Piercing beam'],missile:['Missile','Fires homing missiles'],armor:['Armour','Very tough shield'],magnet:['Magnet','Pulls parts from afar']},
core:{pulse:'Twin cannon',single:'Heavy cannon',laser:'Laser',missile:'Missiles',twin:'Double cannon',flame:'Flame shot'},
perk:{none:['Balanced','A good all-round starting hull.'],armor:['Fortress','Armour parts are 60% tougher.'],laser:['Lightspeed','Laser parts fire 35% faster.'],missile:['Swarm','Missile parts fire two missiles.'],salvage:['Scavenger','40% more parts drop, stronger magnet.'],phoenix:['Phoenix','BURST deals double damage and recharges twice as fast.']},
up:{hp:['Part plating','+1 toughness for every part'],rate:['Fire rate','All parts fire 8% faster'],salv:['Scavenger','12% more parts drop'],mag:['Magnet','Pull parts from further away'],burst:['Burst power','BURST 25% stronger'],life:['Core','+1 life']},
miss:{kills:n=>'Destroy '+n+' enemies',wave:n=>'Reach wave '+n+' in one game',boss:n=>'Beat '+n+' boss'+(n>1?'es':''),coins:n=>'Collect '+n+' crystals',ability:n=>'Use BURST '+n+' times',score:n=>'Score '+fmt(n)+' in one game',pickups:n=>'Collect '+n+' parts',size:n=>'Grow your ship to '+n+' parts'}}};
let LANG='en',T=L.en;

/* ================= DATA ================= */
const MODT=['cannon','laser','missile','armor','magnet'];
const MODC={cannon:'#ffd23f',laser:'#35f0ff',missile:'#c56bff',armor:'#ff8a3d',magnet:'#5dff8f'};
const HULLS=[
{n:['Kıvılcım','Spark'],col:'#35f0ff',lives:3,gun:'pulse',perk:'none',price:0,start:[[-1,0,'cannon'],[1,0,'cannon']],
 p:[[0,-27],[6,-15],[8,-5],[23,8],[23,15],[9,12],[6,20],[-6,20],[-9,12],[-23,15],[-23,8],[-8,-5],[-6,-15]]},
{n:['Siper','Bulwark'],col:'#7dff6b',lives:4,gun:'single',perk:'armor',price:2000,start:[[-1,0,'armor'],[1,0,'armor'],[0,-1,'cannon']],
 p:[[0,-22],[10,-17],[14,-5],[25,1],[25,16],[13,18],[8,22],[-8,22],[-13,18],[-25,16],[-25,1],[-14,-5],[-10,-17]]},
{n:['Mızrak','Lancer'],col:'#b9c8ff',lives:3,gun:'laser',perk:'laser',price:4000,start:[[0,-1,'laser'],[-1,0,'armor'],[1,0,'armor']],
 p:[[0,-31],[4,-17],[6,-1],[19,10],[21,18],[7,16],[4,22],[-4,22],[-7,16],[-21,18],[-19,10],[-6,-1],[-4,-17]]},
{n:['Kovan','Hive'],col:'#c56bff',lives:3,gun:'missile',perk:'missile',price:6500,start:[[-1,0,'missile'],[1,0,'missile']],
 p:[[0,-23],[8,-19],[12,-7],[25,-3],[21,12],[10,14],[6,22],[-6,22],[-10,14],[-21,12],[-25,-3],[-12,-7],[-8,-19]]},
{n:['Mıknatıs','Lodestone'],col:'#ffd23f',lives:3,gun:'twin',perk:'salvage',price:9000,start:[[0,1,'magnet'],[-1,0,'cannon'],[1,0,'cannon']],
 p:[[0,-25],[10,-13],[12,1],[21,5],[23,18],[10,16],[0,22],[-10,16],[-23,18],[-21,5],[-12,1],[-10,-13]]},
{n:['Anka','Phoenix'],col:'#ff8a1e',lives:3,gun:'flame',perk:'phoenix',price:13000,start:[[-1,0,'cannon'],[1,0,'cannon'],[0,1,'armor']],
 p:[[0,-29],[5,-17],[10,-8],[27,4],[25,13],[12,10],[8,20],[0,16],[-8,20],[-12,10],[-25,13],[-27,4],[-10,-8],[-5,-17]]}];
const UPS=[{id:'hp',cost:[300,800,1700,3200]},{id:'rate',cost:[300,700,1400,2600,4500]},{id:'salv',cost:[250,600,1200,2200,3800]},{id:'mag',cost:[200,500,1000,2000]},{id:'burst',cost:[400,1000,2200,4200]},{id:'life',cost:[1500,4500]}];
const MODES=[{hp:1,eb:.8,ef:.7,ehp:.85,smul:.7,cr:.8},{hp:0,eb:1,ef:1,ehp:1,smul:1,cr:1},{hp:-1,eb:1.25,ef:1.4,ehp:1.3,smul:1.5,cr:1.3}];
const MPOOL=[{id:'k1',t:'kills',n:150,rw:400},{id:'k2',t:'kills',n:500,rw:1000},{id:'k3',t:'kills',n:1500,rw:2500},{id:'w5',t:'wave',n:5,rw:400},{id:'w10',t:'wave',n:10,rw:1000},{id:'w15',t:'wave',n:15,rw:2200},{id:'w20',t:'wave',n:20,rw:4000},
{id:'b1',t:'boss',n:1,rw:600},{id:'b3',t:'boss',n:3,rw:1500},{id:'b8',t:'boss',n:8,rw:3500},{id:'c1',t:'coins',n:300,rw:300},{id:'c2',t:'coins',n:1000,rw:800},{id:'c3',t:'coins',n:3000,rw:2000},
{id:'a1',t:'ability',n:10,rw:400},{id:'a2',t:'ability',n:40,rw:1200},{id:'s1',t:'score',n:20000,rw:600},{id:'s2',t:'score',n:60000,rw:1500},{id:'s3',t:'score',n:150000,rw:3500},{id:'p1',t:'pickups',n:60,rw:400},{id:'p2',t:'pickups',n:250,rw:1200},
{id:'z1',t:'size',n:10,rw:500},{id:'z2',t:'size',n:16,rw:1200},{id:'z3',t:'size',n:22,rw:2500}];
// enemies: radius in "units" (multiplied by K)
const EN={dart:{r:19,hp:1,sc:10,col:'#ff3d6e',cn:.3,pt:.2},weaver:{r:21,hp:2,sc:20,col:'#b05cff',cn:.4,pt:.28},tank:{r:32,hp:9,sc:70,col:'#ff8a1e',cn:4,pt:1.6},diver:{r:20,hp:2,sc:30,col:'#ffd23f',cn:.5,pt:.3},
sniper:{r:22,hp:4,sc:50,col:'#ff4d4d',cn:2,pt:.7},splitter:{r:25,hp:4,sc:40,col:'#2fe8a0',cn:1,pt:.4},mine:{r:20,hp:3,sc:35,col:'#ff6a3d',cn:1,pt:.3},mini:{r:13,hp:1,sc:5,col:'#2fe8a0',cn:.15,pt:.06}};
const EBC=['#ff3d8b','#ff9d2e','#c56bff','#ff4d4d'];
const PAL=[['#2a0f5c','#0b3a6b','#5c0f45'],['#0b4a4a','#13205e','#3d0b5c'],['#5c2a0b','#3d0b3d','#0b2a5c'],['#0f4a2a','#0b2a4a','#4a0b4a'],['#4a0b1f','#1f0b4a','#0b3a4a']];
const GX=3,GYN=-3,GYP=2,MAXB=22;

/* ================= SAVE ================= */
const SK='hf1';
function defSave(){return{v:1,cr:0,own:[0],sel:0,mode:1,up:{hp:0,rate:0,salv:0,mag:0,burst:0,life:0},rec:[[],[],[]],ms:[],st:{kills:0,boss:0,coins:0,ab:0,pu:0,games:0,maxb:0},set:{music:55,sfx:80,ctl:0,sens:1,vib:1,fx:0,lang:'auto'},nick:'',tut:0}}
const int=(v,a,b,d)=>{v=Math.floor(Number(v));return Number.isFinite(v)?clamp(v,a,b):d};
const cleanNick=s=>String(s||'').replace(/[^\p{L}\p{N} _.\-]/gu,'').trim().slice(0,12);
function sanitize(o){const d=defSave();if(!o||typeof o!=='object')return d;
 d.cr=int(o.cr,0,1e9,0);
 if(Array.isArray(o.own))d.own=[...new Set(o.own.filter(v=>Number.isInteger(v)&&v>=0&&v<HULLS.length))];if(!d.own.includes(0))d.own.unshift(0);
 d.sel=int(o.sel,0,HULLS.length-1,0);if(!d.own.includes(d.sel))d.sel=0;d.mode=int(o.mode,0,2,1);
 if(o.up&&typeof o.up==='object')for(const u of UPS)d.up[u.id]=int(o.up[u.id],0,u.cost.length,0);
 if(Array.isArray(o.rec))for(let m=0;m<3;m++){const a=Array.isArray(o.rec[m])?o.rec[m]:[];d.rec[m]=a.slice(0,10).filter(r=>r&&typeof r==='object'&&Number.isFinite(r.s)).map(r=>({s:int(r.s,0,1e9,0),w:int(r.w,0,9999,1),n:cleanNick(r.n),sh:int(r.sh,0,HULLS.length-1,0),d:int(r.d,0,9e15,0)})).sort((a,b)=>b.s-a.s)}
 if(Array.isArray(o.ms)){const seen=new Set();for(const m of o.ms){if(!m||typeof m!=='object')continue;const def=MPOOL.find(p=>p.id===m.id);if(def&&!seen.has(def.id)&&seen.size<3){seen.add(def.id);d.ms.push({id:def.id,p:int(m.p,0,1e9,0)})}}}
 if(o.st&&typeof o.st==='object')for(const k in d.st)d.st[k]=int(o.st[k],0,1e12,0);
 if(o.set&&typeof o.set==='object'){const s=o.set;d.set.music=int(s.music,0,100,55);d.set.sfx=int(s.sfx,0,100,80);d.set.ctl=int(s.ctl,0,1,0);d.set.sens=int(s.sens,0,2,1);d.set.vib=int(s.vib,0,1,1);d.set.fx=int(s.fx,0,1,0);d.set.lang=['auto','tr','en'].includes(s.lang)?s.lang:'auto'}
 d.nick=cleanNick(o.nick);d.tut=int(o.tut,0,1,0);return d}
function loadSave(){let d=defSave(),raw=null;try{raw=localStorage.getItem(SK)}catch(e){}
 if(raw){try{d=sanitize(JSON.parse(raw))}catch(e){d=defSave()}}
 else{ // players of the earlier version (Neon Void) keep their crystals, nickname and settings
  try{const old=JSON.parse(localStorage.getItem('nv2')||'null');if(old&&typeof old==='object'){d.cr=int(old.cr,0,60000,0);d.nick=cleanNick(old.nick);if(old.set&&typeof old.set==='object'){const t=sanitize({set:old.set});d.set=t.set}}
   else{const tot=parseInt(localStorage.getItem('nv_tot'),10)||0;d.cr=clamp(Math.floor(tot/10),0,20000)}}catch(e){}}
 return d}
let S=loadSave();
function save(){try{localStorage.setItem(SK,JSON.stringify(S))}catch(e){}}
function fillMissions(){const act=new Set(S.ms.map(m=>m.id));while(S.ms.length<3){const pool=MPOOL.filter(p=>!act.has(p.id));if(!pool.length)break;const p=pool[ri(0,pool.length-1)];act.add(p.id);S.ms.push({id:p.id,p:0})}}
fillMissions();save();

/* ================= CANVAS ================= */
const c=$('c'),x=c.getContext('2d',{alpha:false});
let W=1,H=1,D=1,DMAX=2,K=1,CELL=32,SA={t:0,r:0,b:0,l:0};
function measureSA(){try{const cs=getComputedStyle($('sa'));SA={t:parseFloat(cs.paddingTop)||0,r:parseFloat(cs.paddingRight)||0,b:parseFloat(cs.paddingBottom)||0,l:parseFloat(cs.paddingLeft)||0}}catch(e){}}
function rs(){D=Math.min(devicePixelRatio||1,DMAX);W=Math.max(1,c.clientWidth);H=Math.max(1,c.clientHeight);c.width=Math.round(W*D);c.height=Math.round(H*D);measureSA();
 const nk=clamp(Math.min(W/390,H/560),.85,1.6);if(Math.abs(nk-K)>.01){K=nk;CELL=32*K;SPR.clear()}makeBG();if(P){P.x=clamp(P.x,20,W-20);P.y=clamp(P.y,60,H-30);P.tx=P.x;P.ty=P.y}}
const COARSE=matchMedia('(pointer:coarse)').matches,IOS=/iP(hone|od|ad)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const STANDALONE=matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const de=document.documentElement,canFS=!!(de.requestFullscreen||de.webkitRequestFullscreen);
const isFS=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
function goFS(){if(STANDALONE||isFS()||!canFS)return;try{const pr=(de.requestFullscreen||de.webkitRequestFullscreen).call(de,{navigationUI:'hide'});if(pr&&pr.then)pr.then(()=>{try{screen.orientation.lock('portrait').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}}

/* ---------- sprite cache (solid, shaded art is rendered once and reused) ---------- */
const SPR=new Map();let SPD=0;
function spr(key,w,h,pad,fn){if(SPD!==D){SPR.clear();SPD=D}let o=SPR.get(key);if(o)return o;const cw=Math.ceil(w+pad*2),ch=Math.ceil(h+pad*2),cv=document.createElement('canvas');cv.width=Math.max(1,Math.ceil(cw*D));cv.height=Math.max(1,Math.ceil(ch*D));const g=cv.getContext('2d');g.setTransform(D,0,0,D,cw/2*D,ch/2*D);g.lineJoin='round';g.lineCap='round';fn(g,D);o={c:cv,w:cw,h:ch};SPR.set(key,o);return o}
function dspr(o,px,py,k){k=k||1;x.drawImage(o.c,px-o.w*k/2,py-o.h*k/2,o.w*k,o.h*k)}
function drot(o,px,py,a){x.save();x.translate(px,py);x.rotate(a);x.drawImage(o.c,-o.w/2,-o.h/2,o.w,o.h);x.restore()}
function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;if(f<0){r*=1+f;g*=1+f;b*=1+f}else{r+=(255-r)*f;g+=(255-g)*f;b+=(255-b)*f}return'#'+((1<<24)|(Math.round(r)<<16)|(Math.round(g)<<8)|Math.round(b)).toString(16).slice(1)}
function poly(g,pts,k){g.beginPath();pts.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0]*k,q[1]*k));g.closePath()}
/* hull: metallic body, coloured stripes, glass cockpit, engines */
function paintHull(g,i,k,dpr){const h=HULLS[i],col=h.col;
 g.save();g.shadowColor=col;g.shadowBlur=14*k*dpr;poly(g,h.p,k);g.fillStyle='#000';g.fill();g.restore();
 poly(g,h.p,k);const gr=g.createLinearGradient(-20*k,-28*k,18*k,22*k);gr.addColorStop(0,'#f2f5fb');gr.addColorStop(.45,'#a9b4c8');gr.addColorStop(1,'#4b5570');g.fillStyle=gr;g.fill();
 g.save();poly(g,h.p,k);g.clip();
 g.fillStyle=col;for(const s of[-1,1]){g.beginPath();g.moveTo(s*7*k,-4*k);g.lineTo(s*26*k,9*k);g.lineTo(s*26*k,14*k);g.lineTo(s*7*k,3*k);g.closePath();g.fill()}
 g.fillStyle=shade(col,-.35);g.fillRect(-2.2*k,-30*k,4.4*k,52*k);
 g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(-1*k,-26*k);g.lineTo(-9*k,6*k);g.lineTo(-5*k,6*k);g.closePath();g.fill();
 g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-30*k,10*k,60*k,14*k);g.restore();
 poly(g,h.p,k);g.lineWidth=1.6*k;g.strokeStyle='#1b2135';g.stroke();
 const cg=g.createLinearGradient(0,-16*k,0,0);cg.addColorStop(0,'#e8ffff');cg.addColorStop(.35,'#5fd8ff');cg.addColorStop(1,'#073a5c');g.fillStyle=cg;g.beginPath();g.ellipse(0,-8*k,4.6*k,8.5*k,0,0,PI2);g.fill();g.lineWidth=1.2*k;g.strokeStyle='#0d1a2e';g.stroke();
 g.fillStyle='#2a3045';for(const s of[-1,1]){g.fillRect(s*6*k-3*k,15*k,6*k,7*k)}g.fillStyle=col;for(const s of[-1,1])g.fillRect(s*6*k-2*k,20*k,4*k,2.4*k)}
function sHull(i){return spr('hull'+i,60*K,62*K,16*K,(g,d)=>paintHull(g,i,K*1.12,d))}
/* modules */
function paintModule(g,t,s,dpr,glow){const col=MODC[t],r=s*.46;
 if(glow){g.save();g.shadowColor=col;g.shadowBlur=16*dpr;g.fillStyle=col;rr(g,-r,-r,r*2,r*2,r*.3);g.fill();g.restore()}
 const gr=g.createLinearGradient(-r,-r,r,r);gr.addColorStop(0,shade(col,.55));gr.addColorStop(.55,shade(col,-.15));gr.addColorStop(1,shade(col,-.62));g.fillStyle=gr;rr(g,-r,-r,r*2,r*2,r*.3);g.fill();g.lineWidth=Math.max(1,s*.05);g.strokeStyle='#161b2c';g.stroke();
 g.fillStyle='rgba(255,255,255,.28)';rr(g,-r*.82,-r*.82,r*1.64,r*.5,r*.2);g.fill();
 if(t==='cannon'){g.fillStyle='#1f2436';g.beginPath();g.arc(0,r*.15,r*.48,0,PI2);g.fill();g.fillStyle='#3a4258';g.fillRect(-r*.2,-r*1.05,r*.4,r*1.1);g.fillStyle='#fff6c8';g.fillRect(-r*.2,-r*1.12,r*.4,r*.28);g.beginPath();g.arc(0,r*.15,r*.2,0,PI2);g.fill()}
 else if(t==='laser'){const lg=g.createRadialGradient(0,0,0,0,0,r*.6);lg.addColorStop(0,'#ffffff');lg.addColorStop(.4,col);lg.addColorStop(1,'#0b4a66');g.fillStyle=lg;g.beginPath();g.arc(0,0,r*.55,0,PI2);g.fill();g.strokeStyle='#162036';g.lineWidth=Math.max(1,s*.06);g.stroke();g.fillStyle=col;g.fillRect(-r*.12,-r*1.05,r*.24,r*.5)}
 else if(t==='missile'){for(const sx of[-1,1]){g.fillStyle='#2b3248';rr(g,sx*r*.42-r*.25,-r*.72,r*.5,r*1.4,r*.2);g.fill();g.fillStyle=col;g.beginPath();g.moveTo(sx*r*.42-r*.18,-r*.45);g.lineTo(sx*r*.42,-r*.85);g.lineTo(sx*r*.42+r*.18,-r*.45);g.closePath();g.fill()}}
 else if(t==='armor'){g.fillStyle=shade(col,-.7);g.fillRect(-r*.75,-r*.12,r*1.5,r*.24);g.fillStyle='#2b2230';for(const[a,b]of[[-.62,-.62],[.62,-.62],[-.62,.62],[.62,.62]]){g.beginPath();g.arc(a*r,b*r,r*.12,0,PI2);g.fill()}}
 else if(t==='magnet'){g.lineWidth=r*.32;g.strokeStyle='#e8ecff';g.beginPath();g.arc(0,r*.05,r*.45,PI*.05,PI*.95,true);g.stroke();g.fillStyle='#ff5050';g.fillRect(-r*.62,-r*.12,r*.32,r*.3);g.fillRect(r*.3,-r*.12,r*.32,r*.3)}}
function rr(g,x0,y0,w,h,r){g.beginPath();g.moveTo(x0+r,y0);g.arcTo(x0+w,y0,x0+w,y0+h,r);g.arcTo(x0+w,y0+h,x0,y0+h,r);g.arcTo(x0,y0+h,x0,y0,r);g.arcTo(x0,y0,x0+w,y0,r);g.closePath()}
function sMod(t,glow){return spr('mod'+t+(glow?'g':''),CELL,CELL,glow?16:3,(g,d)=>paintModule(g,t,CELL,d,glow))}
function sCrack(){return spr('crack',CELL,CELL,2,g=>{const r=CELL*.46;g.strokeStyle='rgba(10,10,20,.75)';g.lineWidth=Math.max(1,CELL*.05);g.beginPath();g.moveTo(-r*.6,-r*.7);g.lineTo(-r*.1,-r*.1);g.lineTo(-r*.4,r*.3);g.moveTo(-r*.1,-r*.1);g.lineTo(r*.5,r*.1);g.lineTo(r*.3,r*.7);g.moveTo(r*.5,r*.1);g.lineTo(r*.75,-r*.3);g.stroke()})}
/* enemies: solid shaded bodies */
const ESH={dart:r=>[[0,r],[-r*.95,-r*.55],[-r*.45,-r*.85],[0,-r*.35],[r*.45,-r*.85],[r*.95,-r*.55]],
 weaver:r=>[[0,-r*.7],[r*.5,-r*.35],[r,-r*.6],[r*.85,r*.2],[r*.35,r*.35],[0,r*.85],[-r*.35,r*.35],[-r*.85,r*.2],[-r,-r*.6],[-r*.5,-r*.35]],
 tank:r=>{const a=[];for(let i=0;i<8;i++){const t=i/8*PI2+PI/8;a.push([Math.cos(t)*r,Math.sin(t)*r*.85])}return a},
 diver:r=>[[0,r*1.05],[-r*.35,r*.2],[-r,-r*.15],[-r*.5,-r*.95],[0,-r*.45],[r*.5,-r*.95],[r,-r*.15],[r*.35,r*.2]],
 sniper:r=>{const a=[];for(let i=0;i<14;i++){const t=i/14*PI2;a.push([Math.cos(t)*r,Math.sin(t)*r*.66])}return a},
 splitter:r=>{const a=[];for(let i=0;i<12;i++){const t=i/12*PI2;a.push([Math.cos(t)*r,Math.sin(t)*r])}return a},
 mine:r=>{const a=[];for(let i=0;i<16;i++){const t=i/16*PI2,q=i%2?r*.62:r*1.05;a.push([Math.cos(t)*q,Math.sin(t)*q])}return a},
 mini:r=>{const a=[];for(let i=0;i<10;i++){const t=i/10*PI2;a.push([Math.cos(t)*r,Math.sin(t)*r])}return a}};
function sEnemy(k,white){const R0=EN[k].r*K;return spr('e'+k+(white?'w':''),R0*2.2,R0*2.2,12*K,(g,d)=>{const col=EN[k].col,pts=ESH[k](R0);
 g.save();g.shadowColor=col;g.shadowBlur=12*d*K;poly(g,pts,1);g.fillStyle=col;g.fill();g.restore();
 poly(g,pts,1);if(white){g.fillStyle='#ffffff';g.fill();return}const gr=g.createLinearGradient(-R0,-R0,R0*.6,R0);gr.addColorStop(0,shade(col,.45));gr.addColorStop(.5,col);gr.addColorStop(1,shade(col,-.55));g.fillStyle=gr;g.fill();g.lineWidth=1.6*K;g.strokeStyle=shade(col,-.75);g.stroke();
 g.save();poly(g,pts,1);g.clip();g.fillStyle='rgba(0,0,0,.28)';g.fillRect(-R0*1.2,R0*.15,R0*2.4,R0);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-R0*1.2,-R0*1.2,R0*2.4,R0*.45);g.restore();
 const eg=g.createRadialGradient(0,0,0,0,0,R0*.36);eg.addColorStop(0,'#ffffff');eg.addColorStop(.45,shade(col,.6));eg.addColorStop(1,shade(col,-.4));g.fillStyle=eg;g.beginPath();
 if(k==='sniper'){g.arc(0,0,R0*.34,0,PI2)}else if(k==='tank'){g.arc(0,-R0*.05,R0*.32,0,PI2)}else g.arc(0,k==='dart'||k==='diver'?-R0*.15:0,R0*.24,0,PI2);g.fill();
 if(k==='tank'){g.fillStyle='#2b2230';for(const s of[-1,1])g.fillRect(s*R0*.32-R0*.09,R0*.3,R0*.18,R0*.6)}
 if(k==='splitter'){g.strokeStyle=shade(col,-.7);g.lineWidth=2*K;g.beginPath();g.moveTo(0,-R0);g.lineTo(0,R0);g.stroke()}})}
function sBoss(t,white){const r=70*K;return spr('boss'+t+(white?'w':''),r*2.4,r*2.2,18*K,(g,d)=>{const col=['#ff8a1e','#2fe8a0','#c56bff'][t];let pts=[];
 if(t===0){for(let i=0;i<16;i++){const a=i/16*PI2,q=i%2?r*.76:r;pts.push([Math.cos(a)*q,Math.sin(a)*q])}}
 else if(t===1)pts=[[0,-r*.7],[r*.55,-r*.35],[r*1.08,-r*.12],[r*.92,r*.45],[r*.42,r*.3],[0,r*.75],[-r*.42,r*.3],[-r*.92,r*.45],[-r*1.08,-r*.12],[-r*.55,-r*.35]];
 else for(let i=0;i<24;i++){const a=i/24*PI2;pts.push([Math.cos(a)*r,Math.sin(a)*r])}
 g.save();g.shadowColor=col;g.shadowBlur=20*d*K;poly(g,pts,1);g.fillStyle=col;g.fill();g.restore();poly(g,pts,1);
 if(white){g.fillStyle='#fff';g.fill();return}
 const gr=g.createLinearGradient(-r,-r,r*.7,r);gr.addColorStop(0,shade(col,.35));gr.addColorStop(.55,shade(col,-.25));gr.addColorStop(1,shade(col,-.7));g.fillStyle=gr;g.fill();g.lineWidth=2.4*K;g.strokeStyle=shade(col,-.8);g.stroke();
 g.save();poly(g,pts,1);g.clip();g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-r*1.2,r*.2,r*2.4,r);g.restore();
 const core=(cx,cy,cr)=>{const eg=g.createRadialGradient(cx,cy,0,cx,cy,cr);eg.addColorStop(0,'#fff');eg.addColorStop(.4,shade(col,.5));eg.addColorStop(1,shade(col,-.5));g.fillStyle=eg;g.beginPath();g.arc(cx,cy,cr,0,PI2);g.fill();g.strokeStyle=shade(col,-.8);g.lineWidth=2*K;g.stroke()};
 if(t===0){core(0,0,r*.3);g.fillStyle=shade(col,-.6);for(let i=0;i<8;i++){const a=i/8*PI2;g.beginPath();g.arc(Math.cos(a)*r*.58,Math.sin(a)*r*.58,r*.07,0,PI2);g.fill()}}
 else if(t===1){core(-r*.74,r*.12,r*.17);core(r*.74,r*.12,r*.17);core(0,-r*.05,r*.22)}
 else{g.strokeStyle=shade(col,-.6);g.lineWidth=3*K;g.beginPath();g.arc(0,0,r*.68,0,PI2);g.stroke();for(let i=0;i<6;i++){const a=i/6*PI2;core(Math.cos(a)*r*.84,Math.sin(a)*r*.84,r*.08)}core(0,0,r*.28)}})}
function sEB(ci){const r=7.5*K;return spr('eb'+ci,r*2,r*2,9*K,(g,d)=>{g.shadowColor=EBC[ci];g.shadowBlur=10*d*K;g.fillStyle=EBC[ci];g.beginPath();g.arc(0,0,r,0,PI2);g.fill();g.shadowBlur=0;g.fillStyle='#fff';g.beginPath();g.arc(0,0,r*.5,0,PI2);g.fill()})}
function sBulA(k,col,ang){const n=24,ai=((Math.round(ang/PI2*n)%n)+n)%n,base=sBul(k,col),m=Math.max(base.w,base.h);return spr('ba'+k+col+ai,m,m,0,(g,d)=>{g.rotate(ai/n*PI2);g.drawImage(base.c,-base.w/2,-base.h/2,base.w,base.h)})}
function sBul(k,col){const w=k==='beam'?5*K:k==='missile'?10*K:k==='flame'?14*K:7*K,h=k==='beam'?38*K:k==='missile'?22*K:k==='flame'?14*K:20*K;return spr('b'+k+col,w,h,8*K,(g,d)=>{g.shadowColor=col;g.shadowBlur=10*d*K;
 if(k==='missile'){g.fillStyle='#d9dfeb';rr(g,-w*.28,-h*.4,w*.56,h*.8,w*.25);g.fill();g.fillStyle=col;g.beginPath();g.moveTo(-w*.28,-h*.3);g.lineTo(0,-h*.5);g.lineTo(w*.28,-h*.3);g.closePath();g.fill();g.fillRect(-w*.5,h*.15,w,h*.12);g.shadowBlur=0;g.fillStyle='#ffb347';g.beginPath();g.moveTo(-w*.2,h*.4);g.lineTo(0,h*.5);g.lineTo(w*.2,h*.4);g.fill()}
 else if(k==='flame'){const fg=g.createRadialGradient(0,0,0,0,0,w*.5);fg.addColorStop(0,'#fff');fg.addColorStop(.4,'#ffd23f');fg.addColorStop(1,col);g.fillStyle=fg;g.beginPath();g.arc(0,0,w*.5,0,PI2);g.fill()}
 else{g.fillStyle=col;rr(g,-w/2,-h/2,w,h,w/2);g.fill();g.shadowBlur=0;g.fillStyle='#ffffffdd';rr(g,-w*.22,-h/2+2*K,w*.44,h-4*K,w*.22);g.fill()}})}
function sCoin(){const r=7*K;return spr('coin',r*2,r*2,7*K,(g,d)=>{g.shadowColor='#35f0ff';g.shadowBlur=9*d*K;g.fillStyle='#35f0ff';g.beginPath();g.moveTo(0,-r);g.lineTo(r*.8,0);g.lineTo(0,r);g.lineTo(-r*.8,0);g.closePath();g.fill();g.shadowBlur=0;g.fillStyle='#e6fdff';g.beginPath();g.moveTo(0,-r*.5);g.lineTo(r*.4,0);g.lineTo(0,r*.5);g.lineTo(-r*.4,0);g.closePath();g.fill()})}
function sRepair(){const r=16*K;return spr('rep',r*2,r*2,12*K,(g,d)=>{g.shadowColor='#5dff8f';g.shadowBlur=14*d*K;g.fillStyle='#1c4d2e';g.beginPath();g.arc(0,0,r,0,PI2);g.fill();g.lineWidth=3*K;g.strokeStyle='#5dff8f';g.stroke();g.shadowBlur=0;g.fillStyle='#e9ffef';g.fillRect(-r*.15,-r*.55,r*.3,r*1.1);g.fillRect(-r*.55,-r*.15,r*1.1,r*.3)})}

/* background */
let BGC=null,bgY=0;const STARS=[];for(let l=0;l<3;l++)for(let i=0;i<[60,35,18][l];i++)STARS.push({x:R(),y:R(),l});
function makeBG(){const w=Math.max(2,Math.round(W*.5)),h=Math.max(2,Math.round(H*.5)),cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.fillStyle='#050713';g.fillRect(0,0,w,h);
 const pal=PAL[(G?G.sector:0)%PAL.length];for(let i=0;i<7;i++){const bx=R()*w,by=R()*h,r=(.25+R()*.45)*Math.max(w,h),col=pal[i%3];for(const oy of[-h,0,h]){const gr=g.createRadialGradient(bx,by+oy,0,bx,by+oy,r);gr.addColorStop(0,col+'88');gr.addColorStop(1,col+'00');g.fillStyle=gr;g.fillRect(0,0,w,h)}}
 BGC=cv}

/* ================= AUDIO ================= */
let AC=null,mG=null,sG=null,NB=null;
function audioInit(){if(AC){if(AC.state==='suspended')AC.resume().catch(()=>{});return}try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;AC=new A();const m=AC.createGain();m.connect(AC.destination);mG=AC.createGain();sG=AC.createGain();mG.connect(m);sG.connect(m);
 NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;applyVol();if(MU.want)musStart()}catch(e){AC=null}}
function applyVol(){if(!AC)return;mG.gain.value=S.set.music/100*.45;sG.gain.value=S.set.sfx/100*.7}
function tone(f,d,type,v,o){if(!AC||AC.state!=='running'||!v)return;o=o||{};const t=o.t||AC.currentTime,os=AC.createOscillator(),g=AC.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),t+d);
 g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.01,d/4));g.gain.exponentialRampToValueAtTime(.0001,t+d);let n=os;if(o.lp){const f2=AC.createBiquadFilter();f2.type='lowpass';f2.frequency.value=o.lp;os.connect(f2);n=f2}n.connect(g);g.connect(o.bus||sG);os.start(t);os.stop(t+d+.02)}
function noise(d,v,o){if(!AC||AC.state!=='running'||!NB)return;o=o||{};const t=o.t||AC.currentTime,s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();s.buffer=NB;f.type=o.type||'lowpass';f.frequency.value=o.f||1200;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(o.bus||sG);s.start(t,R()*.5);s.stop(t+d+.02)}
let lastShot=0,lastCoin=0,lastHit=0;
const at=i=>AC?AC.currentTime+i:0;
const SFX={shot(){const n=performance.now();if(n-lastShot<110)return;lastShot=n;tone(1100,.05,'square',.016,{to:600})},
 hit(){const n=performance.now();if(n-lastHit<60)return;lastHit=n;tone(240,.05,'square',.03)},clank(){tone(420,.08,'square',.05,{to:160});noise(.08,.12,{f:3000})},
 pop(){noise(.2,.22,{f:1400});tone(180,.16,'sawtooth',.05,{to:60})},boom(){noise(.7,.45,{f:500});tone(90,.8,'sawtooth',.14,{to:30})},
 coin(){const n=performance.now();if(n-lastCoin<45)return;lastCoin=n;tone(1500+R()*300,.06,'triangle',.035)},
 snap(){tone(520,.05,'square',.06);tone(980,.09,'triangle',.07,{t:at(.04)})},detach(){tone(300,.25,'sawtooth',.06,{to:90})},
 hurt(){tone(160,.45,'sawtooth',.16,{to:40});noise(.35,.3,{f:800})},burst(){noise(.6,.4,{f:900});tone(200,.6,'sawtooth',.12,{to:1200,lp:3000})},
 warn(){for(let i=0;i<3;i++){tone(440,.22,'square',.07,{t:at(i*.5),lp:1800});tone(330,.22,'square',.07,{t:at(i*.5+.25),lp:1800})}},
 laser(){tone(900,.5,'sawtooth',.06,{to:200,lp:2500})},repair(){[523,784,1046].forEach((f,i)=>tone(f,.14,'triangle',.08,{t:at(i*.06)}))},
 buy(){[523,659,784,1046].forEach((f,i)=>tone(f,.14,'triangle',.08,{t:at(i*.07)}))},click(){tone(900,.03,'triangle',.04)}};
const MU={on:false,want:false,next:0,step:0,iv:0,mode:'menu'};
const PROG=[[110,130.81,164.81],[87.31,110,130.81],[130.81,164.81,196],[98,123.47,146.83]];
const LEAD=[440,0,523.25,0,587.33,523.25,440,0,392,0,440,0,329.63,0,392,0];
function musStart(){MU.want=true;if(!AC||MU.on)return;MU.on=true;MU.next=AC.currentTime+.06;MU.iv=setInterval(musTick,30)}
function musStop(){MU.want=false;MU.on=false;clearInterval(MU.iv)}
function musTick(){if(!AC||AC.state!=='running'||!S.set.music)return;const bpm=MU.mode==='boss'?138:MU.mode==='play'?118:90,sd=60/bpm/4;if(MU.next<AC.currentTime-.2)MU.next=AC.currentTime+.02;while(MU.next<AC.currentTime+.14){musStep(MU.step,MU.next,sd);MU.next+=sd;MU.step=(MU.step+1)%64}}
function musStep(s,t,sd){const st=s%16,ch=PROG[Math.floor(s/16)],m=MU.mode,B=mG;
 if(m==='menu'){if(st===0)ch.forEach(f=>tone(f*2,sd*16,'triangle',.05,{t,bus:B,lp:900}));if(st%4===0)tone(ch[0]/2,sd*3.6,'sawtooth',.07,{t,bus:B,lp:380});if(st%2===0)tone([ch[0]*4,ch[2]*2,ch[1]*4,ch[2]*4][(st/2)%4],sd*1.6,'triangle',.028,{t,bus:B,lp:2600});return}
 if(st%2===0)tone(ch[0]/(st%4===2?1:2),sd*1.7,'sawtooth',.12,{t,bus:B,lp:520});
 tone([ch[0]*2,ch[1]*2,ch[2]*2,ch[0]*4][st%4],sd*.9,'square',.024,{t,bus:B,lp:2200});
 if(st%4===0){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.13);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(B);o.start(t);o.stop(t+.18)}
 if(st===4||st===12)noise(.13,.2,{t,bus:B,type:'highpass',f:1500});if(st%2===1)noise(.035,.06,{t,bus:B,type:'highpass',f:7000});
 if(m==='boss'&&LEAD[st])tone(LEAD[st]*(s>=32?1.5:1),sd*1.8,'sawtooth',.045,{t,bus:B,lp:3000})}
const setMus=m=>{MU.mode=m};

/* ================= GAME STATE ================= */
let ST='menu',G=null,P=null,HULL=HULLS[0],BO=null;
let E=[],B=[],EB=[],PU=[],CO=[],PT=[],RG=[],FT=[],HZ=[],PARTS=[],SHR=[];
let score=0,shake=0,flash=0,banner=0,btxt='',bsub='',tm=0,hintT=0,hintI=-1,dyingT=0;
const keys={},ptr={down:false,id:-1,lx:0,ly:0};
/* ---- ship grid ---- */
const key=(gx,gy)=>gx+','+gy;
function blockHp(t){return(t==='armor'?8*(HULL.perk==='armor'?1.6:1):3)+S.up.hp}
function addBlock(gx,gy,t){if(P.blocks.size>=MAXB||P.blocks.has(key(gx,gy))||(gx===0&&gy===0))return false;const hp=blockHp(t);P.blocks.set(key(gx,gy),{gx,gy,t,hp,mh:hp,fl:0,ft:R()*.4});G.maxb=Math.max(G.maxb,P.blocks.size);return true}
function cellPos(b){return[P.x+b.gx*CELL,P.y+b.gy*CELL]}
function connected(){const seen=new Set(['0,0']),q=[[0,0]];while(q.length){const[a,b]=q.pop();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=key(a+dx,b+dy);if(!seen.has(k)&&P.blocks.has(k)){seen.add(k);q.push([a+dx,b+dy])}}}return seen}
function destroyBlock(k,silent){const b=P.blocks.get(k);if(!b)return;P.blocks.delete(k);const[px,py]=cellPos(b);if(!silent){boom(px,py,MODC[b.t],18,260*K);SFX.clank()}
 const ok=connected();for(const[k2,b2]of[...P.blocks]){if(!ok.has(k2)){P.blocks.delete(k2);const[qx,qy]=cellPos(b2);PARTS.push({x:qx,y:qy,t:b2.t,vx:(b2.gx-b.gx)*60*K+rnd(-40,40)*K,vy:rnd(-30,60)*K,t0:0,lock:.7,rot:0});SFX.detach()}}}
function freeNeighbor(wx,wy){let best=null,bd=1e18;const occ=[[0,0],...[...P.blocks.values()].map(b=>[b.gx,b.gy])];
 for(const[a,b]of occ)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const gx=a+dx,gy=b+dy;if(Math.abs(gx)>GX||gy<GYN||gy>GYP||(gx===0&&gy===0)||P.blocks.has(key(gx,gy)))continue;const px=P.x+gx*CELL,py=P.y+gy*CELL,d=(px-wx)**2+(py-wy)**2;if(d<bd){bd=d;best=[gx,gy]}}return best}
function shipCells(){const a=[[P.x,P.y]];for(const b of P.blocks.values())a.push([P.x+b.gx*CELL,P.y+b.gy*CELL]);return a}
const sizeMul=()=>1+P.blocks.size*.04;

function newGame(){HULL=HULLS[S.sel];const M=MODES[S.mode];
 G={wave:0,sector:0,groups:0,spawnT:0,gap:0,idle:0,bossWarn:0,M,ehp:1,ebs:1,efr:1,coins:0,kills:0,bosses:0,ab:0,pu:0,maxb:0,slowT:0,best:S.rec[S.mode][0]?S.rec[S.mode][0].s:0,tut:!S.tut,escT:0};
 const lives=clamp(HULL.lives+S.up.life+M.hp,1,8);
 P={x:W/2,y:H*.78,tx:W/2,ty:H*.78,lives,mx:lives,inv:2,fireT:0,blocks:new Map(),burstCd:0,burstMax:(HULL.perk==='phoenix'?4:8),alive:true};
 E=[];B=[];EB=[];PU=[];CO=[];PT=[];RG=[];FT=[];HZ=[];PARTS=[];SHR=[];BO=null;score=0;shake=0;flash=0;banner=0;tm=0;hintT=0;hintI=-1;
 for(const[a,b,t]of HULL.start)addBlock(a,b,t);G.maxb=P.blocks.size;makeBG();startWave(1)}
function startWave(n){G.wave=n;G.gap=0;G.idle=0;G.ehp=G.M.ehp*(1+(n-1)*.09);G.ebs=G.M.eb*(1+Math.min(.55,Math.max(0,n-3)*.03));G.efr=G.M.ef*(1+Math.min(1.1,Math.max(0,n-3)*.055));
 if(n%5===0){G.groups=0;G.bossWarn=2.6;setBanner(T.bossWarn,T.bossN[(n/5-1)%3]);SFX.warn();vib([80,60,80])}
 else{G.groups=Math.min(15,4+Math.floor(n*.85));G.spawnT=n===1?1.2:.6;setBanner(T.waveB+' '+n,G.sector?T.sector+' '+(G.sector+1):'')}}
function setBanner(a,b){btxt=a;bsub=b||'';banner=2.4}

/* ---- enemies ---- */
function mk(k,px,py,o){const d=EN[k],e={k,x:px,y:py,r:d.r*K,hp:d.hp*G.ehp,sc:d.sc,t:0,fl:0,ph:R()*6,st:0,ft:rnd(.6,1.6)/G.efr,vy:0,vx:0};if(o)Object.assign(e,o);e.mh=e.hp;E.push(e);return e}
const dartV=()=>(140+G.wave*6)*K*rnd(.9,1.15);
const FORM=[
 {m:1,w:3,f(){const n=clamp(Math.floor(W/(70*K)),3,6),gap=Math.min(70*K,(W-80)/n),x0=W/2-gap*(n-1)/2;for(let i=0;i<n;i++)mk('dart',x0+i*gap,-40-(i%2)*24*K,{vy:dartV()})}},
 {m:1,w:3,f(){const cx=rnd(110*K,W-110*K),v=dartV();for(let i=-2;i<=2;i++)mk('dart',clamp(cx+i*40*K,24,W-24),-40-Math.abs(i)*40*K,{vy:v})}},
 {m:2,w:2,f(){for(let i=0;i<5;i++)mk('dart',rnd(30,W-30),-40-i*60*K,{vy:dartV()*1.1})}},
 {m:2,w:3,f(){const bx=rnd(W*.3,W*.7),amp=Math.min(W*.3,150*K);for(let i=0;i<4;i++)mk('weaver',bx,-40-i*52*K,{bx,ph:i*.7,amp})}},
 {m:3,w:2,f(){const n=G.wave>=9&&W>520?2:1;for(let i=0;i<n;i++)mk('tank',n===1?rnd(W*.3,W*.7):W*(i?.7:.3),-50,{ty:H*rnd(.13,.24)})}},
 {m:4,w:2,f(){for(let i=0;i<3;i++)mk('diver',W*(i+1)/4,-40-i*30*K,{ty:H*rnd(.08,.18)})}},
 {m:6,w:1.4,f(){mk('sniper',W*.22,-40,{ty:H*.1,dir:1});if(W>400)mk('sniper',W*.78,-40,{ty:H*.13,dir:-1})}},
 {m:7,w:1.6,f(){const n=W>520?3:2;for(let i=0;i<n;i++)mk('splitter',W*(i+1)/(n+1),-40-i*20)}},
 {m:9,w:1.5,f(){for(let i=0;i<3;i++)mk('mine',rnd(40,W-40),-40-i*70*K)}},
 {m:5,w:1.8,f(){mk('tank',W/2,-50,{ty:H*.16});const v=dartV();for(let i=0;i<4;i++)mk('dart',W/2+(i<2?-1:1)*(80+(i%2)*45)*K,-80,{vy:v})}},
 {m:8,w:1.6,f(){const bx=rnd(W*.3,W*.7),amp=Math.min(W*.3,150*K);for(let i=0;i<3;i++)mk('weaver',bx,-40-i*52*K,{bx,ph:i*.7,amp});mk('diver',rnd(60,W-60),-50,{ty:H*.12})}}];
function pickForm(){const a=FORM.filter(f=>f.m<=G.wave),tw=a.reduce((s,f)=>s+f.w,0);let r=R()*tw;for(const f of a){r-=f.w;if(r<=0)return f}return a[0]}
function eShoot(px,py,ang,spd,ci){if(EB.length>380)return;EB.push({x:px,y:py,vx:Math.cos(ang)*spd*K*G.ebs,vy:Math.sin(ang)*spd*K*G.ebs,c:ci||0,a:0})}
const aimA=e=>Math.atan2(P.y-e.y,P.x-e.x);
function updEnemy(e,dt){e.t+=dt;e.fl=Math.max(0,e.fl-dt);const w=G.wave;
 switch(e.k){
 case 'dart':case 'mini':e.y+=e.vy*dt;e.x+=e.vx*dt;if(e.k==='dart'&&w>=6&&e.y>0&&e.y<H*.55){e.ft-=dt;if(e.ft<=0){e.ft=rnd(2.5,4)/G.efr;eShoot(e.x,e.y+e.r*.6,PI/2,190,0)}}break;
 case 'weaver':e.y+=(70+w*3)*K*dt;e.x=e.bx+Math.sin(e.t*2.2+e.ph)*e.amp;if(w>=3&&e.y>0){e.ft-=dt;if(e.ft<=0){e.ft=rnd(2,3)/G.efr;eShoot(e.x,e.y,aimA(e),180,2)}}break;
 case 'tank':if(e.st===0){e.y+=90*K*dt;if(e.y>=e.ty)e.st=1}else if(e.st===1){e.x+=Math.sin(e.t*.8)*30*K*dt;if(e.t>9)e.st=2;e.ft-=dt;if(e.ft<=0){e.ft=1.8/G.efr;const a0=aimA(e),sp=w>=10?[-.32,-.16,0,.16,.32]:[-.22,0,.22];for(const d of sp)eShoot(e.x,e.y+e.r*.6,a0+d,200,1)}}else e.y+=70*K*dt;break;
 case 'diver':if(e.st===0){e.y+=170*K*dt;if(e.y>=e.ty){e.st=1;e.wt=.9;e.ax=P.x;e.ay=P.y}}else if(e.st===1){e.wt-=dt;e.ax+=(P.x-e.ax)*dt*2;e.ay+=(P.y-e.ay)*dt*2;if(e.wt<=0){e.st=2;const a=Math.atan2(e.ay-e.y,e.ax-e.x),s=(480+w*8)*K*Math.min(1.3,G.M.eb);e.vx=Math.cos(a)*s;e.vy=Math.sin(a)*s}}else{e.x+=e.vx*dt;e.y+=e.vy*dt}break;
 case 'sniper':if(e.st===0){e.y+=120*K*dt;if(e.y>=e.ty){e.st=1;e.ft=1}}else{e.x+=e.dir*45*K*dt;if(e.x<40||e.x>W-40)e.dir*=-1;if(e.t>13){e.y-=110*K*dt;if(e.y<-50)e.dead=1;break}
  if(e.aim){e.aim-=dt;if(e.aim<=0){e.aim=0;for(let i=0;i<5;i++)setTimeout(()=>{if(!e.dead&&ST==='play')eShoot(e.x,e.y,e.la,480,3)},i*80);SFX.laser()}}else{e.ft-=dt;if(e.ft<=0){e.ft=3.2/G.efr;e.aim=.95;e.la=aimA(e)}}}break;
 case 'splitter':e.y+=60*K*dt;e.x+=Math.sin(e.t*1.6+e.ph)*40*K*dt;break;
 case 'mine':e.y+=46*K*dt;e.rot=(e.rot||0)+dt*1.5;break}
 if(e.y>H+60||e.x<-90||e.x>W+90)e.dead=1}
function dropPart(px,py,t){if(!t){const r=R();t=r<.32?'cannon':r<.55?'armor':r<.7?'laser':r<.85?'missile':'magnet'}PARTS.push({x:px,y:py,t,vx:rnd(-30,30)*K,vy:rnd(-60,0)*K,t0:0,lock:.25,rot:rnd(-.3,.3)})}
function killEnemy(e){if(e.dead)return;e.dead=1;G.kills++;const pts=Math.round(e.sc*sizeMul()*G.M.smul);score+=pts;
 const big=e.r>26*K;boom(e.x,e.y,EN[e.k].col,big?40:20,(big?340:240)*K);if(big){ring(e.x,e.y,e.r*3,EN[e.k].col);FT.push({x:e.x,y:e.y,t:1,s:'+'+pts,c:EN[e.k].col});SFX.boom();shake=Math.max(shake,6)}else SFX.pop();
 let cn=EN[e.k].cn;while(cn>0){if(cn>=1||R()<cn)coin(e.x,e.y,1);cn-=1}
 let pt=EN[e.k].pt*(1+.12*S.up.salv)*(HULL.perk==='salvage'?1.4:1)*(P.blocks.size<4?1.5:1);while(pt>0){if(pt>=1||R()<pt)dropPart(e.x+rnd(-10,10),e.y);pt-=1}
 if(R()<(e.k==='tank'?.12:.012))PU.push({x:e.x,y:e.y,t:0});
 if(e.k==='splitter')for(let i=0;i<3;i++)mk('mini',e.x,e.y,{vx:(i-1)*130*K,vy:200*K});
 if(e.k==='mine'){const n=S.mode===2?10:8,o=R();for(let i=0;i<n;i++)eShoot(e.x,e.y,o+i/n*PI2,120,1)}}
function coin(px,py,v){if(CO.length>260){G.coins+=v;return}const a=R()*PI2,s=rnd(60,200)*K;CO.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,v,t:0})}

/* ---- boss ---- */
function spawnBoss(){const n=G.wave/5,type=(n-1)%3,tier=Math.floor((n-1)/3),hp=(220+n*140)*G.M.ehp*(1+tier*.45);
 BO={type,tier,x:W/2,y:-160*K,ty:Math.min(170*K,H*.2),r:Math.min(70*K,W*.17),hp,mh:hp,t:0,pat:0,pt:0,ft:1.2,a:0,fl:0,in:1};setMus('boss')}
function bossFire(o,dt){const rage=o.hp<o.mh*.5,rm=rage?1.3:1,tr=o.tier;o.pt+=dt;o.ft-=dt*rm;
 if(o.pt>7){o.pt=0;o.pat=(o.pat+1)%3;o.ft=.8}
 if(o.type===0){
  if(o.pat===0&&o.ft<=0){o.ft=1;const n=9+tr*2,a0=aimA(o);for(let i=0;i<n;i++)eShoot(o.x,o.y+o.r*.5,a0+(i-(n-1)/2)*.17,190,1)}
  if(o.pat===1&&o.ft<=0){o.ft=.085;o.a+=.33;eShoot(o.x,o.y,o.a,160,0);if(rage||tr)eShoot(o.x,o.y,o.a+PI,160,2)}
  if(o.pat===2&&o.ft<=0){o.ft=1.4;const a0=aimA(o);for(let k=0;k<3;k++)setTimeout(()=>{if(BO===o&&ST==='play')for(const d of[-.12,0,.12])eShoot(o.x,o.y,a0+d,280,3)},k*150)}}
 else if(o.type===1){
  if(o.pat===0&&o.ft<=0){o.ft=2.3;const xs=[clamp(P.x,40,W-40),rnd(40,W-40)];if(rage)xs.push(rnd(40,W-40));for(const hx of xs)HZ.push({x:hx,w:38*K,warn:1.15,on:.75})}
  if(o.pat===1&&o.ft<=0){o.ft=1.4;for(const s of[-1,1])for(let i=0;i<2+tr;i++){const ox=o.x+s*o.r*.74,oy=o.y+o.r*.12,a=Math.atan2(P.y-oy,P.x-ox)+(i-.5)*.25;EB.push({x:ox,y:oy,vx:Math.cos(a)*110*K*G.ebs,vy:Math.sin(a)*110*K*G.ebs,c:2,a:0,home:1.4})}}
  if(o.pat===2&&o.ft<=0){o.ft=.65;for(const s of[-1,1]){const n=6+tr;for(let i=0;i<n;i++)eShoot(o.x+s*o.r*.74,o.y+o.r*.12,PI/2+s*.5+(i-(n-1)/2)*.16,200,1)}}}
 else{
  if(o.pat===0&&o.ft<=0){o.ft=1.3;o.a+=.2;const n=18+tr*4;for(let i=0;i<n;i++)if(i%6!==0)eShoot(o.x,o.y,o.a+i/n*PI2,140,2)}
  if(o.pat===1&&o.ft<=0){o.ft=3;for(let i=0;i<4;i++)mk('dart',o.x+(i-1.5)*46*K,o.y+o.r,{vy:200*K});if(G.wave>=15)mk('mine',rnd(60,W-60),-20)}
  if(o.pat===2&&o.ft<=0){o.ft=.1;o.a+=.27;eShoot(o.x,o.y,o.a,155,0);eShoot(o.x,o.y,-o.a*1.3,155,2)}}}
function updBoss(dt){const o=BO;o.t+=dt;o.fl=Math.max(0,o.fl-dt);
 if(o.in){o.y+=(o.ty-o.y)*Math.min(1,dt*1.6);if(Math.abs(o.y-o.ty)<4)o.in=0;return}
 const sp=o.type===1?.33:.5;o.x=W/2+Math.sin(o.t*sp)*Math.min(W/2-o.r-24,230*K);o.y=o.ty+Math.sin(o.t*.9)*14*K;bossFire(o,dt)}
function killBoss(){const o=BO;BO=null;G.bosses++;score+=Math.round(2000*(G.wave/5)*G.M.smul);
 for(let i=0;i<4;i++)setTimeout(()=>{boom(o.x+rnd(-o.r,o.r),o.y+rnd(-o.r,o.r),['#fff','#ff9d2e','#ff3da6','#35f0ff'][i],50,420*K);SFX.boom()},i*160);
 ring(o.x,o.y,o.r*5,'#fff');shake=26;flash=.8;EB=[];HZ=[];vib([100,50,200]);
 for(let i=0;i<34;i++)coin(o.x,o.y,i<8?5:2);for(let i=0;i<7;i++)dropPart(o.x+rnd(-o.r,o.r),o.y+rnd(-20,20));PU.push({x:o.x,y:o.y,t:0});
 setBanner(T.bossDown,'');G.sector++;G.gap=-2.2;setMus('play');setTimeout(()=>{if(G)makeBG()},900)}

/* ---- player weapons ---- */
const rateMul=()=>(1+.08*S.up.rate);
function addB(px,py,ang,spd,dmg,k,o){if(B.length>320)return;const b={x:px,y:py,vx:Math.sin(ang)*spd*K,vy:-Math.cos(ang)*spd*K,dmg,k,a:0,col:'#ffd23f',life:2};if(o){Object.assign(b,o);if(b.pierce)b.hit=new Set()}B.push(b)}
function fireCore(){const g=HULL.gun,y=P.y-26*K,col=HULL.col;
 if(g==='pulse'){addB(P.x-6*K,y,0,900,1,'bolt',{col});addB(P.x+6*K,y,0,900,1,'bolt',{col})}
 else if(g==='single')addB(P.x,y,0,820,2.2,'bolt',{col});
 else if(g==='laser')addB(P.x,y,0,1250,1.3,'beam',{col,pierce:1});
 else if(g==='missile'){addB(P.x,y,-.4,460,1.6,'missile',{col,home:1,life:2.6});addB(P.x,y,.4,460,1.6,'missile',{col,home:1,life:2.6})}
 else if(g==='twin'){addB(P.x-8*K,y,-.06,880,1,'bolt',{col});addB(P.x+8*K,y,.06,880,1,'bolt',{col})}
 else if(g==='flame'){for(const a of[-.15,0,.15])addB(P.x,y,a,640,1,'flame',{col,life:.8})}}
const CORE_RATE={pulse:.17,single:.24,laser:.2,missile:.45,twin:.16,flame:.2};
function fireBlocks(dt){const rm=rateMul();for(const b of P.blocks.values()){if(b.t==='armor'||b.t==='magnet')continue;b.ft-=dt*rm;if(b.ft>0)continue;const px=P.x+b.gx*CELL,py=P.y+b.gy*CELL-CELL*.45;
 if(b.t==='cannon'){b.ft=.3;addB(px,py,b.gx*.03,880,1.1,'bolt',{col:MODC.cannon})}
 else if(b.t==='laser'){b.ft=.55/(HULL.perk==='laser'?1.35:1);addB(px,py,0,1300,1.7,'beam',{col:MODC.laser,pierce:1})}
 else if(b.t==='missile'){b.ft=.95;addB(px,py,b.gx*.25,440,2.6,'missile',{col:MODC.missile,home:1,life:2.6});if(HULL.perk==='missile')addB(px,py,-b.gx*.25-.3,440,2.6,'missile',{col:MODC.missile,home:1,life:2.6})}}}
function burst(){if(ST!=='play'||!P.alive||P.burstCd>0||P.blocks.size<1)return;const pw=(1+.25*S.up.burst)*(HULL.perk==='phoenix'?2:1);G.ab++;SFX.burst();vib(60);
 for(const b of P.blocks.values()){const[px,py]=cellPos(b);let dx=b.gx,dy=b.gy-.6;const l=Math.hypot(dx,dy)||1;SHR.push({x:px,y:py,vx:dx/l*620*K,vy:dy/l*620*K,t:b.t,life:.75,dmg:(b.t==='armor'?14:8)*pw,rot:0})}
 P.blocks.clear();P.burstCd=P.burstMax;P.inv=Math.max(P.inv,.8);ring(P.x,P.y,260*K,'#ffd23f',.5);clearNear(P.x,P.y,220*K);flash=.3;shake=14}
function explodeShr(s){const r=80*K;boom(s.x,s.y,MODC[s.t],24,300*K);ring(s.x,s.y,r,MODC[s.t],.35);for(const e of E){if(!e.dead&&(e.x-s.x)**2+(e.y-s.y)**2<(r+e.r)**2){e.hp-=s.dmg;e.fl=.1;if(e.hp<=0)killEnemy(e)}}
 if(BO&&!BO.in&&(BO.x-s.x)**2+(BO.y-s.y)**2<(r+BO.r)**2){BO.hp-=s.dmg*1.4;BO.fl=.12}EB=EB.filter(b=>(b.x-s.x)**2+(b.y-s.y)**2>r*r);SFX.pop()}
function hurtCore(){if(!P.alive||P.inv>0)return;P.lives--;P.inv=2;shake=16;flash=.45;vib(90);SFX.hurt();boom(P.x,P.y,'#fff',30,340*K);clearNear(P.x,P.y,140*K);
 if(P.lives<=0){P.alive=false;for(const k of[...P.blocks.keys()])destroyBlock(k,true);P.blocks.clear();boom(P.x,P.y,HULL.col,80,480*K);ring(P.x,P.y,220*K,HULL.col);SFX.boom();shake=30;ST='dying';dyingT=1.6;$('abBtn').classList.add('hide');$('pauseBtn').classList.add('hide')}}
function damageBlock(k,b,d){if(P.inv>0&&P.lives>0&&P.inv>1.2)return;b.hp-=d;b.fl=.08;SFX.hit();if(b.hp<=0)destroyBlock(k)}
function clearNear(px,py,r){EB=EB.filter(b=>{const d=(b.x-px)**2+(b.y-py)**2;if(d<r*r){boom(b.x,b.y,EBC[b.c],1,60);return false}return true})}
function boom(px,py,col,n,sp){const fx=S.set.fx?.5:1;n=Math.round(n*fx);for(let i=0;i<n&&PT.length<650;i++){const a=R()*PI2,s=R()*sp;PT.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:.35+R()*.5,ml:.85,col,s:(R()<.3?4:2.5)*K})}}
function ring(px,py,mr,col,l){if(RG.length<40)RG.push({x:px,y:py,r:4,mr,l:l||.45,ml:l||.45,col})}
function vib(p){if(S.set.vib&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}}
/* hit test against the whole ship: returns 'core', a block key, or null */
function shipHit(px,py,r){if(!P.alive)return null;const ext=(GX+1)*CELL+r;if(Math.abs(px-P.x)>ext||py<P.y+GYN*CELL-CELL-r||py>P.y+GYP*CELL+CELL+r)return null;
 const cr=CELL*.34+r;if((px-P.x)**2+(py-P.y)**2<cr*cr)return 'core';const h=CELL*.5+r*.8;for(const[k,b]of P.blocks){const bx=P.x+b.gx*CELL,by=P.y+b.gy*CELL;if(Math.abs(px-bx)<h&&Math.abs(py-by)<h)return k}return null}

/* ================= UPDATE ================= */
function update(dt){tm+=dt;banner=Math.max(0,banner-dt);flash=Math.max(0,flash-dt*1.6);shake*=Math.pow(.02,dt);if(shake<.3)shake=0;const edt=dt;
 if(G.tut){hintT+=dt;const idx=hintT<4.5?0:hintT<10?1:hintT<15?2:hintT<20.5?3:hintT<26?4:-1;if(idx!==hintI){hintI=idx;const h=$('hint');if(idx<0){h.classList.add('hide');G.tut=false}else{h.textContent=(COARSE?T.tut:T.tutPC)[idx];h.classList.remove('hide')}}}
 if(G.bossWarn>0){G.bossWarn-=dt;if(G.bossWarn<=0)spawnBoss()}
 else if(!BO&&ST==='play'){
  if(G.groups>0){G.spawnT-=dt;if(G.spawnT<=0){pickForm().f();G.groups--;G.spawnT=Math.max(1.1,2.6-G.wave*.07)/Math.min(1.25,G.M.ef)}}
  else{G.idle+=dt;if(E.length===0||G.idle>16){G.gap+=dt;if(G.gap>1.3)startWave(G.wave+1)}}}
 if(BO&&!BO.in&&G.wave>=10){G.escT-=dt;if(G.escT<=0){G.escT=9;FORM[0].f()}}
 // player
 if(P.alive){const kx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),ky=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
  if(kx||ky){const l=Math.hypot(kx,ky);P.tx=P.x+kx/l*60;P.ty=P.y+ky/l*60}
  P.tx=clamp(P.tx,16+SA.l,W-16-SA.r);P.ty=clamp(P.ty,80*K+SA.t,H-30*K-SA.b);
  const dx=P.tx-P.x,dy=P.ty-P.y,dd=Math.hypot(dx,dy),mv=Math.min(dd,(kx||ky?520:1250)*K*dt);if(dd>.01){P.x+=dx/dd*mv;P.y+=dy/dd*mv}
  P.inv=Math.max(0,P.inv-dt);P.burstCd=Math.max(0,P.burstCd-dt);
  P.fireT-=dt*rateMul();if(P.fireT<=0){fireCore();P.fireT=CORE_RATE[HULL.gun];SFX.shot()}fireBlocks(dt);
  for(const b of P.blocks.values())b.fl=Math.max(0,b.fl-dt)}
 // player bullets
 const tg=BO&&!BO.in?E.concat([BO]):E;
 for(const b of B){b.a+=dt;if(b.home&&tg.length){let m=null,md=1e18;for(const e of tg){const d=(e.x-b.x)**2+(e.y-b.y)**2;if(d<md&&e.y>-20){md=d;m=e}}if(m){const sp=Math.hypot(b.vx,b.vy),a=Math.atan2(m.y-b.y,m.x-b.x),cu=Math.atan2(b.vy,b.vx);let df=a-cu;while(df>PI)df-=PI2;while(df<-PI)df+=PI2;const na=cu+clamp(df,-5.5*dt,5.5*dt);b.vx=Math.cos(na)*sp;b.vy=Math.sin(na)*sp}}
  b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y<-60||b.y>H+60||b.x<-60||b.x>W+60||b.a>b.life)b.dead=1}
 // shrapnel from BURST
 for(const s of SHR){s.life-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.rot+=dt*9;let hitE=s.life<=0;if(!hitE)for(const e of E){if(!e.dead&&(e.x-s.x)**2+(e.y-s.y)**2<(e.r+CELL*.5)**2){hitE=true;break}}if(!hitE&&BO&&!BO.in&&(BO.x-s.x)**2+(BO.y-s.y)**2<(BO.r+CELL*.5)**2)hitE=true;if(hitE){s.dead=1;explodeShr(s)}}SHR=SHR.filter(s=>!s.dead);
 // enemies
 const bh=8*K;
 for(const e of E){if(e.dead)continue;updEnemy(e,edt);
  for(const b of B){if(b.dead||(b.hit&&b.hit.has(e)))continue;const rr=e.r+bh;if((b.x-e.x)**2+(b.y-e.y)**2<rr*rr){if(b.pierce)b.hit.add(e);else b.dead=1;e.hp-=b.dmg;e.fl=.07;if(R()<.35)boom(b.x,b.y,b.col,2,110*K);if(e.hp<=0){killEnemy(e);break}}}
  if(!e.dead&&P.alive){const h=shipHit(e.x,e.y,e.r*.75);if(h==='core'){hurtCore();if(e.k!=='tank'&&e.k!=='sniper')killEnemy(e)}else if(h){const bl=P.blocks.get(h);damageBlock(h,bl,e.k==='tank'?4:2);e.hp-=bl&&bl.t==='armor'?6:3;e.fl=.1;if(e.hp<=0)killEnemy(e);else if(e.k==='dart'||e.k==='mini'||e.k==='diver')killEnemy(e)}}}
 E=E.filter(e=>!e.dead);
 if(BO){updBoss(edt);const o=BO;if(!o.in){for(const b of B){if(b.dead||(b.hit&&b.hit.has(o)))continue;const rr=o.r*.85+bh;if((b.x-o.x)**2+(b.y-o.y)**2<rr*rr){if(b.pierce)b.hit.add(o);else b.dead=1;o.hp-=b.dmg;o.fl=.05;if(R()<.3)boom(b.x,b.y,b.col,2,120*K)}}
  if(P.alive){const h=shipHit(o.x,o.y,o.r*.7);if(h==='core')hurtCore();else if(h){const bl=P.blocks.get(h);damageBlock(h,bl,1)}}if(o.hp<=0)killBoss()}}
 B=B.filter(b=>!b.dead);
 // boss laser columns
 for(const h of HZ){if(h.warn>0){h.warn-=edt;if(h.warn<=0)SFX.laser()}else{h.on-=edt;if(P.alive){if(Math.abs(P.x-h.x)<h.w/2-2)hurtCore();for(const[k,b]of[...P.blocks]){if(Math.abs(P.x+b.gx*CELL-h.x)<h.w/2+CELL*.3)damageBlock(k,b,dt*12)}}}}HZ=HZ.filter(h=>h.warn>0||h.on>0);
 // enemy bullets
 const er=7.5*K*.75;
 for(const b of EB){b.a+=edt;if(b.home&&b.a<b.home&&P.alive){const sp=Math.hypot(b.vx,b.vy),a=Math.atan2(P.y-b.y,P.x-b.x),cu=Math.atan2(b.vy,b.vx);let df=a-cu;while(df>PI)df-=PI2;while(df<-PI)df+=PI2;const na=cu+clamp(df,-1.5*edt,1.5*edt);b.vx=Math.cos(na)*sp;b.vy=Math.sin(na)*sp}
  b.x+=b.vx*edt;b.y+=b.vy*edt;if(b.y>H+30||b.y<-40||b.x<-40||b.x>W+40||b.a>12){b.dead=1;continue}
  const h=shipHit(b.x,b.y,er);if(h){b.dead=1;if(h==='core')hurtCore();else{const bl=P.blocks.get(h);if(bl)damageBlock(h,bl,1);boom(b.x,b.y,'#fff',3,90*K)}}}
 EB=EB.filter(b=>!b.dead);
 // parts: float, get pulled by magnets, snap onto the ship
 const nMag=[...P.blocks.values()].filter(b=>b.t==='magnet').length,mr=(70+40*nMag+25*S.up.mag)*K*(HULL.perk==='salvage'?1.4:1);
 for(const p of PARTS){p.t0+=dt;p.lock=Math.max(0,p.lock-dt);p.vx*=.97;p.vy=p.vy*.97+(70*K-p.vy)*dt*1.2;p.x+=p.vx*dt+Math.sin(p.t0*2.4)*10*K*dt;p.y+=p.vy*dt;p.rot+=dt*.8;
  if(P.alive&&p.lock<=0){let best=1e18,bx=0,by=0;for(const[cx,cy]of shipCells()){const d=(cx-p.x)**2+(cy-p.y)**2;if(d<best){best=d;bx=cx;by=cy}}const dist=Math.sqrt(best);
   if(dist<mr){const sp=(200+(mr-dist)*4)*K/Math.max(1,K);p.x+=(bx-p.x)/dist*sp*dt;p.y+=(by-p.y)/dist*sp*dt}
   if(dist<CELL*.95){const cell=P.blocks.size<MAXB?freeNeighbor(p.x,p.y):null;if(cell&&addBlock(cell[0],cell[1],p.t)){SFX.snap();ring(P.x+cell[0]*CELL,P.y+cell[1]*CELL,CELL,MODC[p.t],.3);G.pu++}else{score+=50;coin(p.x,p.y,2);FT.push({x:p.x,y:p.y,t:.8,s:T.recycle,c:'#9fb0d0'})}p.dead=1}}
  if(p.y>H+40||p.x<-60||p.x>W+60)p.dead=1}PARTS=PARTS.filter(p=>!p.dead);
 for(const p of PU){p.t+=dt;p.y+=60*K*dt;if(P.alive&&shipHit(p.x,p.y,18*K)){p.dead=1;SFX.repair();for(const b of P.blocks.values())b.hp=b.mh;if(P.lives<P.mx)P.lives++;FT.push({x:p.x,y:p.y-20,t:1,s:T.repair,c:'#5dff8f'});ring(P.x,P.y,120*K,'#5dff8f')}if(p.y>H+30)p.dead=1}PU=PU.filter(p=>!p.dead);
 for(const k of CO){k.t+=dt;if(k.t<.35){k.x+=k.vx*dt;k.y+=k.vy*dt;k.vx*=.9;k.vy*=.9}else{const d=Math.hypot(P.x-k.x,P.y-k.y);if(P.alive&&d<mr*1.3){const sp=Math.min(900*K,(320+(mr*1.3-d)*6));k.x+=(P.x-k.x)/d*sp*dt;k.y+=(P.y-k.y)/d*sp*dt}else k.y+=55*K*dt;
  if(P.alive&&d<26*K){k.dead=1;G.coins+=k.v;SFX.coin()}}if(k.y>H+20||k.t>14)k.dead=1}CO=CO.filter(k=>!k.dead);
 for(const p of PT){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.96;p.vy*=.96;p.l-=dt}PT=PT.filter(p=>p.l>0);
 for(const r of RG){r.l-=dt;r.r=r.mr*(1-r.l/r.ml)}RG=RG.filter(r=>r.l>0);
 for(const f of FT){f.t-=dt;f.y-=40*dt}FT=FT.filter(f=>f.t>0);
 if(ST==='dying'){dyingT-=dt;if(dyingT<=0)gameOver()}}

/* ================= DRAW ================= */
function draw(){x.setTransform(D,0,0,D,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 const play=ST==='play'||ST==='pause'||ST==='dying';
 bgY+=(play?(BO?14:22):8)*(ST==='pause'?0:1)/60;const by=bgY%H;if(BGC){x.drawImage(BGC,0,by,W,H);x.drawImage(BGC,0,by-H,W,H)}else{x.fillStyle='#050713';x.fillRect(0,0,W,H)}
 const sm=ST==='pause'?0:(play?1:.4);
 for(let l=0;l<3;l++){x.fillStyle=['rgba(160,180,255,.35)','rgba(200,215,255,.6)','rgba(255,255,255,.9)'][l];const z=l+1,v=[.0009,.0022,.005][l]*sm;for(const s of STARS){if(s.l!==l)continue;s.y+=v;if(s.y>1){s.y=0;s.x=R()}x.fillRect(s.x*W,s.y*H,z,l===2?z*3:z)}}
 if(!G||ST==='menu')return;
 x.save();const sk=S.set.fx?.3:1;if(shake)x.translate((R()-.5)*shake*sk,(R()-.5)*shake*sk);
 for(const h of HZ){if(h.warn>0){x.fillStyle='rgba(255,60,90,'+(.08+.08*Math.sin(tm*30))+')';x.fillRect(h.x-h.w/2,0,h.w,H);x.strokeStyle='rgba(255,80,110,.65)';x.lineWidth=1.5;x.setLineDash([8,8]);x.beginPath();x.moveTo(h.x-h.w/2,0);x.lineTo(h.x-h.w/2,H);x.moveTo(h.x+h.w/2,0);x.lineTo(h.x+h.w/2,H);x.stroke();x.setLineDash([])}
  else{x.globalCompositeOperation='lighter';const g=x.createLinearGradient(h.x-h.w/2,0,h.x+h.w/2,0);g.addColorStop(0,'rgba(47,232,160,0)');g.addColorStop(.35,'rgba(47,232,160,.75)');g.addColorStop(.5,'#ffffff');g.addColorStop(.65,'rgba(47,232,160,.75)');g.addColorStop(1,'rgba(47,232,160,0)');x.fillStyle=g;x.fillRect(h.x-h.w/2,0,h.w,H);x.globalCompositeOperation='source-over'}}
 x.lineWidth=2;for(const e of E){if(e.k==='diver'&&e.st===1){x.strokeStyle='rgba(255,210,63,'+(.35+.3*Math.sin(tm*25))+')';x.setLineDash([8,10]);x.beginPath();x.moveTo(e.x,e.y);x.lineTo(e.ax,e.ay);x.stroke();x.setLineDash([])}
  if(e.k==='sniper'&&e.aim>0){x.strokeStyle='rgba(255,77,77,'+(.3+.5*(1-e.aim))+')';x.beginPath();x.moveTo(e.x,e.y);x.lineTo(e.x+Math.cos(e.la)*2400,e.y+Math.sin(e.la)*2400);x.stroke()}}
 const cs=sCoin();for(const k of CO){if(k.t>12&&Math.floor(tm*10)%2)continue;dspr(cs,k.x,k.y)}
 for(const p of PU)dspr(sRepair(),p.x,p.y,1+Math.sin(p.t*6)*.08);
 // floating parts (with glow so they read as pickups)
 for(const p of PARTS)dspr(sMod(p.t,true),p.x,p.y,1+Math.sin(p.t0*5)*.05);
 for(const e of E){const sp=sEnemy(e.k,e.fl>0);if(e.k==='mine')drot(sp,e.x,e.y,e.rot||0);else dspr(sp,e.x,e.y);
  if(e.mh>2&&e.hp<e.mh){const w=e.r*2;x.fillStyle='rgba(255,255,255,.15)';x.fillRect(e.x-w/2,e.y-e.r-10*K,w,4*K);x.fillStyle=EN[e.k].col;x.fillRect(e.x-w/2,e.y-e.r-10*K,w*Math.max(0,e.hp/e.mh),4*K)}}
 if(BO){const o=BO;drot(sBoss(o.type,o.fl>0),o.x,o.y,o.type===1?Math.sin(o.t)*.06:o.t*(o.type===0?.4:-.25))}
 for(const b of B){const sp=sBul(b.k,b.col);if(b.k==='missile')dspr(sBulA(b.k,b.col,Math.atan2(b.vy,b.vx)+PI/2),b.x,b.y);else{const al=(b.life-b.a)*5;if(al<1)x.globalAlpha=Math.max(0,al);dspr(sp,b.x,b.y);x.globalAlpha=1}}
 for(const s of SHR)dspr(sMod(s.t,true),s.x,s.y);
 // the ship: modules first, then the hull on top
 if(P.alive&&(P.inv<=0||P.inv>1.2&&Math.floor(P.inv*16)%2||P.inv<=1.2)){
  const fl=.55+R()*.4;x.globalCompositeOperation='lighter';for(const s of[-1,1]){x.fillStyle='rgba(255,150,60,'+fl+')';x.beginPath();x.moveTo(P.x+s*6*K-4*K,P.y+24*K);x.lineTo(P.x+s*6*K,P.y+(36+R()*12)*K);x.lineTo(P.x+s*6*K+4*K,P.y+24*K);x.fill()}x.globalCompositeOperation='source-over';
  for(const b of P.blocks.values()){const px=P.x+b.gx*CELL,py=P.y+b.gy*CELL;dspr(sMod(b.t,false),px,py);if(b.hp<b.mh*.55)dspr(sCrack(),px,py);if(b.fl>0){x.globalAlpha=.6;x.fillStyle='#fff';x.fillRect(px-CELL*.46,py-CELL*.46,CELL*.92,CELL*.92);x.globalAlpha=1}}
  dspr(sHull(S.sel),P.x,P.y);
  x.fillStyle='#fff';x.beginPath();x.arc(P.x,P.y+2*K,3.4*K,0,PI2);x.fill();x.strokeStyle=HULL.col;x.lineWidth=1.6*K;x.beginPath();x.arc(P.x,P.y+2*K,6*K,0,PI2);x.stroke()}
 for(const b of EB)dspr(sEB(b.c),b.x,b.y);
 x.globalCompositeOperation='lighter';for(const p of PT){x.globalAlpha=Math.min(1,p.l/p.ml*1.6);x.fillStyle=p.col;x.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}
 for(const r of RG){x.globalAlpha=Math.max(0,r.l/r.ml);x.strokeStyle=r.col;x.lineWidth=3*K;x.beginPath();x.arc(r.x,r.y,r.r,0,PI2);x.stroke()}
 x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.textAlign='center';x.font='800 '+Math.round(15*K)+'px system-ui';for(const f of FT){x.globalAlpha=Math.min(1,f.t*2);x.fillStyle=f.c;x.fillText(f.s,f.x,f.y)}x.globalAlpha=1;
 x.restore();
 if(flash>0&&!S.set.fx){x.fillStyle='rgba(255,255,255,'+Math.min(.5,flash*.6)+')';x.fillRect(0,0,W,H)}
 if(P.alive&&P.lives===1&&ST==='play'){const g=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(255,0,60,0)');g.addColorStop(1,'rgba(255,0,60,'+(.18+.08*Math.sin(tm*5))+')');x.fillStyle=g;x.fillRect(0,0,W,H)}
 drawHUD()}
const HUDC=document.createElement('canvas');let hudKey='';
function hudBlock(f){const key=[score,G.best,P.lives,P.mx,G.coins,P.blocks.size,S.sel,D,K,LANG].join('|');if(key===hudKey)return;hudKey=key;const w=f(250),h=f(104);HUDC.width=Math.ceil(w*D);HUDC.height=Math.ceil(h*D);const g=HUDC.getContext('2d');g.setTransform(D,0,0,D,0,0);g.textBaseline='alphabetic';g.textAlign='left';
 g.fillStyle='#fff';g.font='900 '+f(26)+'px system-ui';g.fillText(fmt(score),0,f(28));g.font='600 '+f(11)+'px system-ui';g.fillStyle='rgba(232,236,255,.55)';g.fillText(T.best.toUpperCase()+' '+fmt(Math.max(G.best,score)),0,f(44));
 const hs=sHull(S.sel),k=.32;for(let i=0;i<P.mx;i++){g.globalAlpha=i<P.lives?1:.2;g.drawImage(hs.c,f(10)+i*f(22)-hs.w*k/2,f(62)-hs.h*k/2,hs.w*k,hs.h*k)}g.globalAlpha=1;
 g.font='800 '+f(13)+'px system-ui';g.fillStyle='#35f0ff';g.fillText('◆ '+G.coins,0,f(88));g.fillStyle='#ffd23f';g.fillText(T.size+' x'+sizeMul().toFixed(2),f(70),f(88));
 g.font='800 '+f(11)+'px system-ui';g.fillStyle='rgba(232,236,255,.7)';g.fillText(P.blocks.size+'/'+MAXB+' '+T.parts,f(150),f(88))}
function drawHUD(){const t=SA.t,l=SA.l+14,f=s=>Math.round(s*Math.min(K,1.25));hudBlock(f);x.fillStyle='rgba(5,7,19,.42)';rr(x,l-8,t+f(4),f(258),f(98),f(12));x.fill();x.drawImage(HUDC,l,t+f(6),HUDC.width/D,HUDC.height/D);
 x.textAlign='center';x.textBaseline='alphabetic';x.font='800 '+f(12)+'px system-ui';x.fillStyle='rgba(232,236,255,.7)';x.fillText(T.waveB+' '+G.wave,W/2,t+f(22));
 if(BO){const bw=Math.min(W*.56,380),bx=W/2-bw/2;x.fillStyle='rgba(255,255,255,.1)';x.fillRect(bx,t+f(30),bw,f(8));const col=['#ff8a1e','#2fe8a0','#c56bff'][BO.type];x.fillStyle=col;x.fillRect(bx,t+f(30),bw*Math.max(0,BO.hp/BO.mh),f(8));x.font='800 '+f(11)+'px system-ui';x.fillStyle=col;x.fillText(T.bossN[BO.type],W/2,t+f(54))}
 if(banner>0){const a=Math.min(1,banner*1.6,(2.4-banner)*4);x.globalAlpha=a;x.textAlign='center';x.font='900 '+Math.min(42,W*.09)+'px system-ui';x.fillStyle='#fff';x.shadowColor=BO||G.bossWarn>0?'#ff3d6e':'#35f0ff';x.shadowBlur=18;x.fillText(btxt,W/2,H*.34);x.shadowBlur=0;if(bsub){x.font='700 15px system-ui';x.fillStyle='rgba(232,236,255,.8)';x.fillText(bsub,W/2,H*.34+28)}x.globalAlpha=1}
 const ab=$('abBtn'),ready=P.burstCd<=0&&P.blocks.size>0,pct=Math.round((1-P.burstCd/P.burstMax)*100),sig=pct+'_'+P.blocks.size;if(ab._s!==sig){ab._s=sig;ab.style.setProperty('--p',pct);ab.classList.toggle('ready',ready);$('abCd').textContent=P.burstCd>0?Math.ceil(P.burstCd)+'s':P.blocks.size?'×'+P.blocks.size:'—'}}

/* ================= LOOP ================= */
let last=performance.now(),fAcc=0,fN=0;
function loop(n){const raw=(n-last)/1000,dt=Math.min(1/30,Math.max(0,raw));last=n;
 if(ST==='play'||ST==='dying'){update(dt);if(raw<.5){fAcc+=raw;fN++;if(fN>=120){if(fAcc/fN>.026&&DMAX>1){DMAX=Math.max(1,DMAX-.5);rs()}fAcc=0;fN=0}}}
 else if(ST==='over'){for(const p of PT){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt}PT=PT.filter(p=>p.l>0)}
 draw();if(SCR==='scrHangar')drawHangarShip();requestAnimationFrame(loop)}

/* ================= FLOW ================= */
function startGame(){audioInit();if(COARSE)goFS();newGame();ST='play';showScreen(null);$('pauseBtn').classList.remove('hide');$('abBtn').classList.remove('hide');$('abBtn')._s='';$('abBtn').style.setProperty('--ac','#ffd23f');setMus('play');musStart();SFX.click()}
function pauseGame(){if(ST!=='play')return;ST='pause';musStop();$('hint').classList.add('hide');showScreen('scrPause')}
function resumeGame(){if(ST!=='pause')return;audioInit();if(COARSE)goFS();ST='play';showScreen(null);setMus(BO?'boss':'play');musStart();last=performance.now()}
function toMenu(){ST='menu';G=null;P=null;BO=null;E=[];B=[];EB=[];PARTS=[];SHR=[];$('pauseBtn').classList.add('hide');$('abBtn').classList.add('hide');$('hint').classList.add('hide');setMus('menu');if(AC)musStart();renderMenu();showScreen('scrMenu')}
function gameOver(){ST='over';$('pauseBtn').classList.add('hide');$('abBtn').classList.add('hide');$('hint').classList.add('hide');setMus('menu');
 const M=G.M,earned=Math.floor((G.coins+Math.floor(score/100))*M.cr);S.cr+=earned;S.tut=1;
 S.st.kills+=G.kills;S.st.boss+=G.bosses;S.st.coins+=G.coins;S.st.ab+=G.ab;S.st.pu+=G.pu;S.st.games++;S.st.maxb=Math.max(S.st.maxb,G.maxb);
 const done=[];for(const m of S.ms){const d=MPOOL.find(p=>p.id===m.id);if(!d||m.p>=d.n)continue;const v={kills:G.kills,boss:G.bosses,coins:G.coins,ability:G.ab,pickups:G.pu}[d.t];if(d.t==='wave')m.p=Math.max(m.p,G.wave);else if(d.t==='score')m.p=Math.max(m.p,score);else if(d.t==='size')m.p=Math.max(m.p,G.maxb);else m.p+=v||0;if(m.p>=d.n){m.p=d.n;done.push(T.miss[d.t](d.n))}}
 const rec=S.rec[S.mode],best=rec[0]?rec[0].s:0,isRec=score>best&&score>0;rec.push({s:score,w:G.wave,n:S.nick,sh:S.sel,d:Date.now()});rec.sort((a,b)=>b.s-a.s);rec.length=Math.min(rec.length,10);save();
 $('oScore').textContent=fmt(score);$('oWave').textContent=G.wave;$('oKills').textContent=G.kills;$('oBest').textContent=fmt(Math.max(best,score));$('oCred').textContent=fmt(earned);$('newRec').classList.toggle('hide',!isRec);
 const om=$('oMiss');om.textContent='';const add=s=>{const d=document.createElement('div');d.textContent=s;om.appendChild(d)};add('🔧 '+T.maxBlocks+': '+G.maxb+' '+T.parts);for(const s of done)add('🎯 '+T.missDone+s);
 if(HULLS.some((s,i)=>!S.own.includes(i)&&s.price<=S.cr))add('🚀 '+T.newShip);
 if(AC)musStart();showScreen('scrOver')}

/* ================= UI ================= */
let SCR='scrMenu',backTo='scrMenu';const SCRS=['scrMenu','scrHangar','scrMiss','scrRec','scrSet','scrPause','scrOver'];
function showScreen(id){SCR=id;for(const s of SCRS)$(s).classList.toggle('hide',s!==id);if(id)$(id).scrollTop=0;document.querySelectorAll('.credv').forEach(e=>e.textContent=fmt(S.cr))}
function openSub(id,from){backTo=from||SCR||'scrMenu';if(id==='scrHangar')renderHangar();if(id==='scrMiss')renderMiss();if(id==='scrRec')renderRec();if(id==='scrSet')renderSet();showScreen(id);SFX.click()}
document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>{SFX.click();if(backTo==='scrMenu')renderMenu();showScreen(backTo);if(backTo==='scrPause'||backTo==='scrOver')return;backTo='scrMenu'});
function toast(s){const t=$('toast');t.textContent=s;t.classList.remove('hide');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.add('hide'),2200)}
function applyLang(){LANG=S.set.lang==='auto'?(/^tr\b/i.test((navigator.languages&&navigator.languages[0])||navigator.language||'')?'tr':'en'):S.set.lang;T=L[LANG];de.lang=LANG;
 document.querySelectorAll('[data-t]').forEach(e=>{const v=T[e.dataset.t];if(typeof v==='string')e.textContent=v});document.querySelectorAll('[data-ta]').forEach(e=>e.setAttribute('aria-label',T[e.dataset.ta]||''));
 document.querySelectorAll('#modeSeg button,#recSeg button').forEach(b=>b.textContent=T.modes[+b.dataset.i]);$('fsBtn').textContent=T.fs;$('iosHint').textContent=T.ios;$('sNick').placeholder=T.nickPh}
/* hull preview with its starting parts */
const PREV=new Map();
function hullPreview(i,size,locked){const d=Math.min(devicePixelRatio||1,2),key=i+'_'+size+(locked?'l':'')+'_'+d;let cv=PREV.get(key);if(cv)return cv;cv=document.createElement('canvas');cv.width=cv.height=Math.round(size*d);const g=cv.getContext('2d');g.scale(d,d);g.translate(size/2,size*.55);const k=size/118,cell=32*k;
 if(locked)g.globalAlpha=.35;for(const[a,b,t]of HULLS[i].start){g.save();g.translate(a*cell,b*cell);paintModule(g,t,cell,d,false);g.restore()}paintHull(g,i,k*1.12,d);PREV.set(key,cv);return cv}
function drawPrev(cv,i,css,locked){const d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(css*d)){cv.width=cv.height=Math.round(css*d)}const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.drawImage(hullPreview(i,css,locked),0,0)}
function renderMenu(){applyLang();const h=HULLS[S.sel];drawPrev($('mShipCv'),S.sel,64);$('mShipName').textContent=h.n[LANG==='tr'?0:1];$('mShipSub').textContent=T.core[h.gun]+' · '+T.perk[h.perk][0];
 document.querySelectorAll('#modeSeg button').forEach(b=>b.classList.toggle('on',+b.dataset.i===S.mode));
 const ready=S.ms.some(m=>{const d=MPOOL.find(p=>p.id===m.id);return d&&m.p>=d.n});$('missDot').classList.toggle('hide',!ready);
 $('fsBtn').classList.toggle('hide',!(canFS&&!STANDALONE&&!IOS&&COARSE));$('iosHint').classList.toggle('hide',!(IOS&&!STANDALONE));document.querySelectorAll('.credv').forEach(e=>e.textContent=fmt(S.cr))}
$('modeSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.mode=+b.dataset.i;save();renderMenu();SFX.click()};
$('playBtn').onclick=startGame;$('hangarBtn').onclick=()=>openSub('scrHangar','scrMenu');$('mShip').onclick=()=>openSub('scrHangar','scrMenu');$('missBtn').onclick=()=>openSub('scrMiss','scrMenu');$('recBtn').onclick=()=>openSub('scrRec','scrMenu');$('setBtn').onclick=()=>openSub('scrSet','scrMenu');
$('fsBtn').onclick=()=>{audioInit();if(isFS()){try{(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}}else goFS()};
$('pResume').onclick=resumeGame;$('pSet').onclick=()=>openSub('scrSet','scrPause');$('pRestart').onclick=()=>{musStop();startGame()};$('pMenu').onclick=toMenu;
$('oRetry').onclick=startGame;$('oMenu').onclick=toMenu;$('oHangar').onclick=()=>{toMenu();openSub('scrHangar','scrMenu')};
$('pauseBtn').onclick=pauseGame;$('abBtn').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();burst()});
let hSel=0,hT=0;
function renderHangar(){hSel=S.sel;document.querySelectorAll('.tab').forEach((t,i)=>t.classList.toggle('on',i===0));$('tabShips').classList.remove('hide');$('tabUps').classList.add('hide');
 const th=$('hThumbs');if(!th.children.length)HULLS.forEach((s,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',s.n[1]);const cv=document.createElement('canvas');b.appendChild(cv);const lk=document.createElement('span');lk.className='lk';b.appendChild(lk);b.onclick=()=>{hSel=i;renderShipInfo();SFX.click()};th.appendChild(b)});
 renderShipInfo();renderUps()}
function renderShipInfo(){const h=HULLS[hSel],own=S.own.includes(hSel);$('hName').textContent=h.n[LANG==='tr'?0:1];$('hWeap').textContent=T.core[h.gun];$('hAb').textContent=T.perk[h.perk][0];$('hAbD').textContent=T.perk[h.perk][1];
 const st=$('hStats');st.textContent='';const row=(lb,v,txt)=>{const r=document.createElement('div');r.className='stat';const a=document.createElement('span');a.textContent=lb;const bar=document.createElement('div');bar.className='bar';const i=document.createElement('i');i.style.width=Math.round(clamp(v,.05,1)*100)+'%';bar.appendChild(i);r.append(a,bar);st.appendChild(r)};
 row(T.statHp,h.lives/5);row(T.statPow,{pulse:.5,single:.55,laser:.6,missile:.6,twin:.5,flame:.75}[h.gun]);
 const sp=document.createElement('div');sp.className='stat';const a=document.createElement('span');a.textContent=T.start;const b=document.createElement('span');b.textContent=h.start.map(s=>T.mod[s[2]][0]).join(', ');sp.append(a,b);st.appendChild(sp);
 const btn=$('hAct');btn.disabled=false;btn.classList.remove('buy');if(own){btn.textContent=S.sel===hSel?T.selected:T.select;btn.disabled=S.sel===hSel}else{btn.textContent=T.buy+'  ◆ '+fmt(h.price);btn.classList.add('buy');btn.disabled=S.cr<h.price}
 [...$('hThumbs').children].forEach((b,i)=>{b.classList.toggle('on',i===hSel);drawPrev(b.querySelector('canvas'),i,50,!S.own.includes(i));b.querySelector('.lk').textContent=S.own.includes(i)?(i===S.sel?'✓':''):'🔒'})}
$('hAct').onclick=()=>{const h=HULLS[hSel];if(S.own.includes(hSel)){S.sel=hSel;save();SFX.click();renderShipInfo();return}if(S.cr<h.price){toast(T.notEnough);return}S.cr-=h.price;S.own.push(hSel);S.sel=hSel;save();SFX.buy();toast(h.n[LANG==='tr'?0:1]+' '+T.bought);renderShipInfo();showScreen('scrHangar')};
$('hPrev').onclick=()=>{hSel=(hSel+HULLS.length-1)%HULLS.length;renderShipInfo();SFX.click()};$('hNext').onclick=()=>{hSel=(hSel+1)%HULLS.length;renderShipInfo();SFX.click()};
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab').forEach(o=>o.classList.toggle('on',o===t));$('tabShips').classList.toggle('hide',t.dataset.tab!=='tabShips');$('tabUps').classList.toggle('hide',t.dataset.tab!=='tabUps');SFX.click()});
function drawHangarShip(){const cv=$('hCv');if($('tabShips').classList.contains('hide'))return;hT+=1/60;const css=Math.round(Math.min(innerWidth*.56,220)),d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(css*d)){cv.width=cv.height=Math.round(css*d)}const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);
 const own=S.own.includes(hSel),col=HULLS[hSel].col;const gr=g.createRadialGradient(cv.width/2,cv.height*.5,0,cv.width/2,cv.height*.5,cv.width*.48);gr.addColorStop(0,own?col+'38':'#ffffff10');gr.addColorStop(1,'#00000000');g.fillStyle=gr;g.fillRect(0,0,cv.width,cv.height);
 g.drawImage(hullPreview(hSel,css,!own),0,Math.sin(hT*2)*5*d,cv.width,cv.height);if(!own){g.font=(28*d)+'px system-ui';g.textAlign='center';g.fillText('🔒',cv.width/2,cv.height*.95)}}
function renderUps(){const l=$('upList');l.textContent='';for(const u of UPS){const lv=S.up[u.id],mx=u.cost.length,it=document.createElement('div');it.className='item';const tx=document.createElement('div');tx.className='tx';const b=document.createElement('b');b.textContent=T.up[u.id][0];const sm=document.createElement('small');sm.textContent=T.up[u.id][1];const pp=document.createElement('div');pp.className='pips';for(let i=0;i<mx;i++){const p=document.createElement('i');if(i<lv)p.className='on';pp.appendChild(p)}tx.append(b,sm,pp);
 const bt=document.createElement('button');bt.className='chip';if(lv>=mx){bt.textContent=T.max;bt.disabled=true}else{const cost=u.cost[lv];bt.textContent='◆ '+fmt(cost);if(S.cr>=cost)bt.classList.add('gold');bt.onclick=()=>{if(S.cr<cost){toast(T.notEnough);return}S.cr-=cost;S.up[u.id]++;save();SFX.buy();renderUps();showScreen('scrHangar');$('tabShips').classList.add('hide');$('tabUps').classList.remove('hide')}}
 it.append(tx,bt);l.appendChild(it)}}
function renderMiss(){const l=$('missList');l.textContent='';for(const m of S.ms){const d=MPOOL.find(p=>p.id===m.id);if(!d)continue;const it=document.createElement('div');it.className='item';const tx=document.createElement('div');tx.className='tx';const b=document.createElement('b');b.textContent=T.miss[d.t](d.n);const sm=document.createElement('small');sm.textContent=fmt(Math.min(m.p,d.n))+' / '+fmt(d.n)+'   ·   ◆ '+fmt(d.rw);const pg=document.createElement('div');pg.className='prog';const pi=document.createElement('i');pi.style.width=Math.round(Math.min(1,m.p/d.n)*100)+'%';pg.appendChild(pi);tx.append(b,sm,pg);
 const bt=document.createElement('button');bt.className='chip';bt.textContent=T.claim;if(m.p>=d.n){bt.classList.add('gold');bt.onclick=()=>{S.cr+=d.rw;S.ms=S.ms.filter(o=>o!==m);fillMissions();save();SFX.buy();toast('◆ +'+fmt(d.rw));renderMiss();showScreen('scrMiss')}}else bt.disabled=true;it.append(tx,bt);l.appendChild(it)}
 const sg=$('statList');sg.textContent='';for(const[k,v]of[[T.stK,S.st.kills],[T.stB,S.st.boss],[T.stG,S.st.games],[T.stC,S.st.pu],[T.maxBlocks,S.st.maxb]]){const d=document.createElement('div');d.textContent=k;const b=document.createElement('b');b.textContent=fmt(v);d.appendChild(b);sg.appendChild(d)}}
let recMode=1;function renderRec(){recMode=S.mode;drawRec()}
function drawRec(){document.querySelectorAll('#recSeg button').forEach(b=>b.classList.toggle('on',+b.dataset.i===recMode));const l=$('recList');l.textContent='';const r=S.rec[recMode];if(!r.length){const li=document.createElement('li');li.textContent=T.noRec;l.appendChild(li);return}
 r.forEach((e,i)=>{const li=document.createElement('li');const n=document.createElement('span');n.className='n';n.textContent=i+1;const nm=document.createElement('span');nm.textContent=e.n||T.nickPh;const sm=document.createElement('small');sm.textContent=HULLS[e.sh].n[LANG==='tr'?0:1]+' · '+T.wave+' '+e.w+(e.d?' · '+new Date(e.d).toLocaleDateString(LANG):'');nm.appendChild(sm);const sc=document.createElement('span');sc.className='sc';sc.textContent=fmt(e.s);li.append(n,nm,sc);l.appendChild(li)})}
$('recSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;recMode=+b.dataset.i;drawRec();SFX.click()};
function renderSet(){$('sMusic').value=S.set.music;$('sSfx').value=S.set.sfx;$('sCtl').textContent=T.ctl[S.set.ctl];$('sSens').textContent=T.sensL[S.set.sens];$('sVib').textContent=S.set.vib?T.on:T.off;$('sFx').textContent=T.fx[S.set.fx];$('sLang').textContent=T.langs[S.set.lang];$('sNick').value=S.nick;$('sReset').textContent=T.reset;$('sReset')._c=0}
$('sMusic').oninput=e=>{S.set.music=int(e.target.value,0,100,55);audioInit();applyVol();save()};$('sSfx').oninput=e=>{S.set.sfx=int(e.target.value,0,100,80);audioInit();applyVol();save()};$('sSfx').onchange=()=>SFX.snap();
$('sCtl').onclick=()=>{S.set.ctl^=1;save();renderSet();SFX.click()};$('sSens').onclick=()=>{S.set.sens=(S.set.sens+1)%3;save();renderSet();SFX.click()};$('sVib').onclick=()=>{S.set.vib^=1;save();renderSet();vib(40)};$('sFx').onclick=()=>{S.set.fx^=1;save();renderSet();SFX.click()};
$('sLang').onclick=()=>{const o=['auto','tr','en'];S.set.lang=o[(o.indexOf(S.set.lang)+1)%3];save();applyLang();renderSet();SFX.click()};
$('sNick').oninput=e=>{const v=cleanNick(e.target.value);if(v!==e.target.value)e.target.value=v;S.nick=v;save()};$('sNick').onkeydown=e=>{if(e.key==='Enter')e.target.blur();e.stopPropagation()};
$('sReset').onclick=e=>{const b=e.currentTarget;if(!b._c){b._c=1;b.textContent=T.resetConfirm;setTimeout(()=>{b._c=0;b.textContent=T.reset},3000);return}const keep=S.set;S=defSave();S.set=keep;fillMissions();save();toast(T.resetDone);renderSet();SFX.click()};

/* ================= INPUT ================= */
function onDown(e){audioInit();if(ST!=='play')return;ptr.down=true;ptr.id=e.pointerId;ptr.lx=e.clientX;ptr.ly=e.clientY;if(e.pointerType!=='mouse'&&S.set.ctl===1){P.tx=e.clientX;P.ty=e.clientY-90*K}}
function onMove(e){if(ST!=='play'||!P)return;if(e.pointerType==='mouse'){P.tx=e.clientX;P.ty=e.clientY;return}if(!ptr.down||e.pointerId!==ptr.id)return;
 if(S.set.ctl===1){P.tx=e.clientX;P.ty=e.clientY-90*K}else{const k=[1,1.35,1.75][S.set.sens];P.tx=clamp(P.tx+(e.clientX-ptr.lx)*k,16,W-16);P.ty=clamp(P.ty+(e.clientY-ptr.ly)*k,70,H-26)}ptr.lx=e.clientX;ptr.ly=e.clientY}
function onUp(e){if(e.pointerId===ptr.id)ptr.down=false}
c.addEventListener('pointerdown',onDown);c.addEventListener('pointermove',onMove);addEventListener('pointerup',onUp);addEventListener('pointercancel',onUp);c.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(e.target&&e.target.tagName==='INPUT')return;const k=String(e.key).toLowerCase();keys[k]=1;audioInit();
 if(k===' '){e.preventDefault();if(e.repeat)return;if(ST==='play')burst();else if(SCR==='scrMenu'||SCR==='scrOver')startGame();else if(ST==='pause')resumeGame();return}
 if(k==='enter'&&!e.repeat&&(SCR==='scrMenu'||SCR==='scrOver')&&document.activeElement===document.body){e.preventDefault();startGame();return}
 if(k==='p'||k==='escape'){if(ST==='play')pauseGame();else if(ST==='pause'&&SCR==='scrPause')resumeGame();else if(SCR&&SCR!=='scrMenu'&&SCR!=='scrPause'&&SCR!=='scrOver'){const b=$(SCR).querySelector('[data-back]');if(b)b.click()}}
 if(k==='m'){S.set.music=S.set.music?0:55;save();applyVol();toast(T.music+': '+(S.set.music?T.on:T.off))}});
addEventListener('keyup',e=>{keys[String(e.key).toLowerCase()]=0});
addEventListener('blur',()=>{for(const k in keys)keys[k]=0;ptr.down=false;if(COARSE)pauseGame()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pauseGame();if(AC&&AC.state==='running')AC.suspend().catch(()=>{})}else if(AC&&ST!=='play')AC.resume().catch(()=>{})});
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>{setTimeout(rs,120);if(!isFS()&&COARSE&&!STANDALONE)pauseGame()}));
addEventListener('resize',rs);addEventListener('orientationchange',()=>setTimeout(rs,250));if(window.visualViewport)visualViewport.addEventListener('resize',rs);
document.addEventListener('pointerdown',()=>audioInit(),{passive:true});

/* ================= START ================= */
rs();applyLang();renderMenu();showScreen('scrMenu');setMus('menu');MU.want=true;requestAnimationFrame(loop);

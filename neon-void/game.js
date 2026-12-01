/* Neon Void 2 — Tugrion. Canvas space shooter. No network access; progress is kept in localStorage only. */
'use strict';
const R=Math.random,PI=Math.PI,PI2=PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+R()*(b-a),ri=(a,b)=>Math.floor(a+R()*(b-a+1));
const $=id=>document.getElementById(id);
const fmt=n=>String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');

/* ================= TEXT ================= */
const L={
tr:{tagline:'Karanlıkta parla. Hayatta kal.',play:'OYNA',hangar:'Hangar',missions:'Görevler',records:'Rekorlar',settings:'Ayarlar',ships:'Gemiler',upgrades:'Geliştirmeler',weapon:'Silah',ability:'Yetenek',select:'SEÇ',selected:'SEÇİLİ',buy:'SATIN AL',paused:'DURAKLATILDI',resume:'DEVAM ET',restart:'Yeniden başla',menu:'Ana menü',gameover:'OYUN BİTTİ',newrec:'YENİ REKOR!',wave:'Dalga',kills:'Yok edilen',best:'Rekor',retry:'TEKRAR OYNA',music:'Müzik',sfx:'Efekt sesi',controls:'Dokunmatik kontrol',ctl:['Sürükle','Parmağı takip et'],sens:'Hassasiyet',sensL:['Düşük','Normal','Yüksek'],vibration:'Titreşim',effects:'Ekran efektleri',fx:['Tam','Azaltılmış'],language:'Dil',langs:{auto:'Otomatik',tr:'Türkçe',en:'English'},nick:'Takma ad',nickPh:'Pilot',reset:'İlerlemeyi sıfırla',resetConfirm:'Emin misin? Tekrar dokun',resetDone:'İlerleme sıfırlandı',on:'Açık',off:'Kapalı',recnote:'Rekorlar bu cihazda saklanır.',noRec:'Henüz rekor yok. İlk sen ol!',claim:'AL',fs:'⛶ Tam ekran',ios:"iPhone'da tam ekran için: Safari'de Paylaş ⬆ → \"Ana Ekrana Ekle\", sonra oyunu ana ekrandaki simgeden aç.",modes:['Kolay','Normal','Zor'],statHp:'Can',statSpd:'Hız',statPow:'Güç',credNote:'skor bonusu dahil',sector:'SEKTÖR',waveB:'DALGA',bossWarn:'⚠ BOSS YAKLAŞIYOR',bossDown:'BOSS YOK EDİLDİ!',notEnough:'Yetersiz kristal',bought:'alındı!',missDone:'Görev tamamlandı: ',max:'MAX',home:'← tugrion.com',lvl:'SİLAH',ready:'HAZIR',newShip:'Yeni gemi alabilirsin!',
pu:['SİLAH +1','KALKAN','BOMBA','MIKNATIS','CAN +1'],tut:['Parmağını ekranda sürükleyerek gemiyi yönet','Ateş otomatik. Sen sadece hayatta kal!','Yetenek dolunca sağ alttaki düğmeye bas','Gemi sadece ortadaki parlak noktadan vurulur'],tutPC:['Fare veya WASD / ok tuşlarıyla gemiyi yönet','Ateş otomatik. Sen sadece hayatta kal!','Yetenek dolunca Boşluk tuşuna bas','Gemi sadece ortadaki parlak noktadan vurulur'],
bossN:['GÖZCÜ','HİDRA','TUTULMA'],stK:'Toplam yok edilen',stB:'Yenilen boss',stG:'Oynanan oyun',stC:'Toplanan kristal',
weap:{pulse:'Darbe topu',spread:'Saçma',laser:'Lazer',homing:'Güdümlü füze',plasma:'Plazma',rail:'Ray topu',twin:'İkiz sistem',prism:'Prizma lazer'},
ab:{shield:['Kalkan','4 sn hasar almazsın, mermiler kalkanda erir.'],slow:['Zaman yavaşlat','5 sn boyunca düşmanlar ve mermiler yavaşlar.'],shock:['Şok dalgası','Tüm düşman mermilerini siler ve düşmanlara hasar verir.'],over:['Aşırı güç','6 sn çift atış hızı ve +1 silah seviyesi.'],repair:['Onarım','+1 can. Can doluysa 6 sn kalkan.'],drones:['Dronlar','9 sn boyunca iki dron seninle savaşır.']},
up:{dmg:['Hasar','Tüm atışlar %10 güçlenir'],rate:['Atış hızı','%8 daha hızlı ateş'],hp:['Zırh','+1 maksimum can'],mag:['Mıknatıs','Kristalleri daha uzaktan çeker'],cd:['Yetenek','Yetenek %8 daha hızlı dolar'],wl:['Başlangıç silahı','Oyuna +1 silah seviyesiyle başla']},
miss:{kills:n=>n+' düşman yok et',wave:n=>'Tek oyunda '+n+'. dalgaya ulaş',boss:n=>n+' boss yen',coins:n=>n+' kristal topla',ability:n=>'Yeteneğini '+n+' kez kullan',score:n=>'Tek oyunda '+fmt(n)+' skor yap',pickups:n=>n+' güçlendirme topla'}},
en:{tagline:'Shine in the dark. Stay alive.',play:'PLAY',hangar:'Hangar',missions:'Missions',records:'High scores',settings:'Settings',ships:'Ships',upgrades:'Upgrades',weapon:'Weapon',ability:'Ability',select:'SELECT',selected:'SELECTED',buy:'BUY',paused:'PAUSED',resume:'RESUME',restart:'Restart',menu:'Main menu',gameover:'GAME OVER',newrec:'NEW RECORD!',wave:'Wave',kills:'Destroyed',best:'Best',retry:'PLAY AGAIN',music:'Music',sfx:'Sound effects',controls:'Touch controls',ctl:['Drag','Follow finger'],sens:'Sensitivity',sensL:['Low','Normal','High'],vibration:'Vibration',effects:'Screen effects',fx:['Full','Reduced'],language:'Language',langs:{auto:'Automatic',tr:'Türkçe',en:'English'},nick:'Nickname',nickPh:'Pilot',reset:'Reset progress',resetConfirm:'Are you sure? Tap again',resetDone:'Progress reset',on:'On',off:'Off',recnote:'High scores are stored on this device.',noRec:'No scores yet. Be the first!',claim:'CLAIM',fs:'⛶ Full screen',ios:'For full screen on iPhone: tap Share ⬆ in Safari → "Add to Home Screen", then open the game from its icon.',modes:['Easy','Normal','Hard'],statHp:'Health',statSpd:'Speed',statPow:'Power',credNote:'incl. score bonus',sector:'SECTOR',waveB:'WAVE',bossWarn:'⚠ BOSS INCOMING',bossDown:'BOSS DESTROYED!',notEnough:'Not enough crystals',bought:'unlocked!',missDone:'Mission complete: ',max:'MAX',home:'← tugrion.com',lvl:'WEAPON',ready:'READY',newShip:'You can afford a new ship!',
pu:['WEAPON +1','SHIELD','BOMB','MAGNET','HEALTH +1'],tut:['Drag your finger on the screen to steer','Firing is automatic. Just stay alive!','Tap the bottom-right button when your ability is full','Your ship is only hit at the glowing centre dot'],tutPC:['Steer with the mouse or WASD / arrow keys','Firing is automatic. Just stay alive!','Press Space when your ability is full','Your ship is only hit at the glowing centre dot'],
bossN:['WARDEN','HYDRA','ECLIPSE'],stK:'Total destroyed',stB:'Bosses beaten',stG:'Games played',stC:'Crystals collected',
weap:{pulse:'Pulse cannon',spread:'Scatter',laser:'Laser',homing:'Homing missiles',plasma:'Plasma',rail:'Railgun',twin:'Twin system',prism:'Prism laser'},
ab:{shield:['Shield','No damage for 4 s; bullets melt on the shield.'],slow:['Slow time','Enemies and bullets slow down for 5 s.'],shock:['Shockwave','Clears all enemy bullets and damages enemies.'],over:['Overdrive','Double fire rate and +1 weapon level for 6 s.'],repair:['Repair','+1 health. At full health: 6 s shield.'],drones:['Drones','Two drones fight with you for 9 s.']},
up:{dmg:['Damage','All shots 10% stronger'],rate:['Fire rate','Fire 8% faster'],hp:['Armour','+1 max health'],mag:['Magnet','Pull crystals from further away'],cd:['Ability','Ability charges 8% faster'],wl:['Starting weapon','Start with +1 weapon level']},
miss:{kills:n=>'Destroy '+n+' enemies',wave:n=>'Reach wave '+n+' in one game',boss:n=>'Beat '+n+' boss'+(n>1?'es':''),coins:n=>'Collect '+n+' crystals',ability:n=>'Use your ability '+n+' times',score:n=>'Score '+fmt(n)+' in one game',pickups:n=>'Collect '+n+' power-ups'}}};
let LANG='en',T=L.en;

/* ================= DATA ================= */
const SHIPS=[
{n:['Okçu','Archer'],col:'#35f0ff',p:[[0,-18],[14,14],[0,7],[-14,14]],hp:4,spd:1,dmg:1,w:'pulse',ab:'shock',price:0},
{n:['Şahin','Hawk'],col:'#ffe14a',p:[[0,-20],[6,-4],[18,12],[7,8],[0,14],[-7,8],[-18,12],[-6,-4]],hp:3,spd:1.15,dmg:1,w:'spread',ab:'over',price:1500},
{n:['Hayalet','Ghost'],col:'#c9d4ff',p:[[0,-22],[3,-8],[16,6],[5,6],[4,16],[0,12],[-4,16],[-5,6],[-16,6],[-3,-8]],hp:3,spd:1.1,dmg:1,w:'laser',ab:'slow',price:3000},
{n:['Kale','Bastion'],col:'#7dff6b',p:[[0,-16],[16,-4],[12,14],[0,10],[-12,14],[-16,-4]],hp:6,spd:.85,dmg:1.25,w:'pulse',ab:'shield',price:4500},
{n:['Avcı','Hunter'],col:'#b66bff',p:[[0,-18],[10,-8],[18,-6],[12,2],[16,16],[0,8],[-16,16],[-12,2],[-18,-6],[-10,-8]],hp:4,spd:1,dmg:1,w:'homing',ab:'drones',price:6500},
{n:['Nova','Nova'],col:'#ff5c5c',p:[[0,-16],[16,0],[7,3],[10,16],[0,8],[-10,16],[-7,3],[-16,0]],hp:4,spd:.95,dmg:1,w:'plasma',ab:'shock',price:9000},
{n:['Yıldırım','Bolt'],col:'#4d7cff',p:[[0,-20],[9,10],[3,6],[0,14],[-3,6],[-9,10]],hp:3,spd:1.2,dmg:1,w:'rail',ab:'over',price:12000},
{n:['Ejder','Dragon'],col:'#ff9d2e',p:[[0,-18],[7,-12],[16,-12],[12,0],[18,14],[6,10],[0,16],[-6,10],[-18,14],[-12,0],[-16,-12],[-7,-12]],hp:5,spd:1,dmg:1.15,w:'spread',ab:'repair',price:16000},
{n:['Kızıl Kartal','Red Eagle'],col:'#ff2e4d',p:[[0,-22],[3,-12],[6,-6],[20,8],[20,14],[9,12],[7,18],[3,15],[0,17],[-3,15],[-7,18],[-9,12],[-20,14],[-20,8],[-6,-6],[-3,-12]],hp:4,spd:1.05,dmg:1,w:'twin',ab:'drones',price:21000},
{n:['Gölge','Shadow'],col:'#d6a0ff',p:[[0,-20],[6,-6],[20,10],[10,10],[6,18],[0,12],[-6,18],[-10,10],[-20,10],[-6,-6]],hp:3,spd:1.3,dmg:1.1,w:'rail',ab:'slow',price:27000},
{n:['Plazma Kral','Plasma King'],col:'#e0ff4a',p:[[0,-14],[14,-14],[14,8],[0,18],[-14,8],[-14,-14]],hp:5,spd:.9,dmg:1.1,w:'plasma',ab:'shield',price:34000},
{n:['Tugrion','Tugrion'],col:'#ff8a1e',p:[[0,-22],[4,-12],[9,-6],[19,6],[19,12],[8,12],[11,18],[4,16],[0,19],[-4,16],[-11,18],[-8,12],[-19,12],[-19,6],[-9,-6],[-4,-12]],hp:5,spd:1.1,dmg:1.1,w:'prism',ab:'shock',price:45000}];
const WEAP={pulse:{rate:.12,pow:.5},spread:{rate:.17,pow:.62},laser:{rate:.1,pow:.6},homing:{rate:.3,pow:.62},plasma:{rate:.4,pow:.78},rail:{rate:.34,pow:.82},twin:{rate:.13,pow:.72},prism:{rate:.15,pow:.9}};
const ABCD={shield:16,slow:18,shock:18,over:16,repair:22,drones:18};
const UPS=[{id:'dmg',cost:[300,700,1400,2600,4500]},{id:'rate',cost:[300,700,1400,2600,4500]},{id:'hp',cost:[900,2400,5000]},{id:'mag',cost:[200,450,900,1600,2800]},{id:'cd',cost:[250,600,1200,2200,3800]},{id:'wl',cost:[1800,5000]}];
const MODES=[{hp:2,eb:.8,ef:.7,ehp:.85,smul:.7,cr:.8},{hp:0,eb:1,ef:1,ehp:1,smul:1,cr:1},{hp:-1,eb:1.25,ef:1.45,ehp:1.3,smul:1.5,cr:1.3}];
const MPOOL=[{id:'k1',t:'kills',n:150,rw:400},{id:'k2',t:'kills',n:500,rw:1000},{id:'k3',t:'kills',n:1500,rw:2500},{id:'w5',t:'wave',n:5,rw:400},{id:'w10',t:'wave',n:10,rw:1000},{id:'w15',t:'wave',n:15,rw:2200},{id:'w20',t:'wave',n:20,rw:4000},
{id:'b1',t:'boss',n:1,rw:600},{id:'b3',t:'boss',n:3,rw:1500},{id:'b8',t:'boss',n:8,rw:3500},{id:'c1',t:'coins',n:300,rw:300},{id:'c2',t:'coins',n:1000,rw:800},{id:'c3',t:'coins',n:3000,rw:2000},
{id:'a1',t:'ability',n:10,rw:400},{id:'a2',t:'ability',n:40,rw:1200},{id:'s1',t:'score',n:20000,rw:600},{id:'s2',t:'score',n:60000,rw:1500},{id:'s3',t:'score',n:150000,rw:3500},{id:'p1',t:'pickups',n:20,rw:400},{id:'p2',t:'pickups',n:80,rw:1200}];
const EN={dart:{r:12,hp:1,sc:10,col:'#ff3da6',cn:.3},weaver:{r:14,hp:2,sc:20,col:'#b66bff',cn:.4},tank:{r:22,hp:8,sc:70,col:'#ff9d2e',cn:4},diver:{r:13,hp:2,sc:30,col:'#ffe14a',cn:.5},
sniper:{r:16,hp:4,sc:50,col:'#ff5c5c',cn:2},splitter:{r:17,hp:4,sc:40,col:'#2fffb0',cn:1},mine:{r:15,hp:3,sc:35,col:'#ff6a3d',cn:1},mini:{r:9,hp:1,sc:5,col:'#2fffb0',cn:.15}};
const PUC=['#ffe14a','#35f0ff','#ff3da6','#b66bff','#7dff6b'],PUI=['▲','◎','✸','◆','+'];
const EBC=['#ff3da6','#ff9d2e','#c56bff','#ff4d4d'];
const PAL=[['#2a0f5c','#0b3a6b','#5c0f45'],['#0b4a4a','#13205e','#3d0b5c'],['#5c2a0b','#3d0b3d','#0b2a5c'],['#0f4a2a','#0b2a4a','#4a0b4a'],['#4a0b1f','#1f0b4a','#0b3a4a']];

/* ================= SAVE ================= */
const SK='nv2';
function defSave(){return{v:2,cr:0,own:[0],sel:0,mode:1,up:{dmg:0,rate:0,hp:0,mag:0,cd:0,wl:0},rec:[[],[],[]],ms:[],st:{kills:0,boss:0,coins:0,ab:0,pu:0,games:0},set:{music:55,sfx:80,ctl:0,sens:1,vib:1,fx:0,lang:'auto'},nick:'',tut:0,mig:0}}
const int=(v,a,b,d)=>{v=Math.floor(Number(v));return Number.isFinite(v)?clamp(v,a,b):d};
const cleanNick=s=>String(s||'').replace(/[^\p{L}\p{N} _.\-]/gu,'').trim().slice(0,12);
function sanitize(o){const d=defSave();if(!o||typeof o!=='object')return d;
 d.cr=int(o.cr,0,1e9,0);
 if(Array.isArray(o.own))d.own=[...new Set(o.own.filter(v=>Number.isInteger(v)&&v>=0&&v<SHIPS.length))];if(!d.own.includes(0))d.own.unshift(0);
 d.sel=int(o.sel,0,SHIPS.length-1,0);if(!d.own.includes(d.sel))d.sel=0;d.mode=int(o.mode,0,2,1);
 if(o.up&&typeof o.up==='object')for(const u of UPS)d.up[u.id]=int(o.up[u.id],0,u.cost.length,0);
 if(Array.isArray(o.rec))for(let m=0;m<3;m++){const a=Array.isArray(o.rec[m])?o.rec[m]:[];d.rec[m]=a.slice(0,10).filter(r=>r&&typeof r==='object'&&Number.isFinite(r.s)).map(r=>({s:int(r.s,0,1e9,0),w:int(r.w,0,9999,1),n:cleanNick(r.n),sh:int(r.sh,0,SHIPS.length-1,0),d:int(r.d,0,9e15,0)})).sort((a,b)=>b.s-a.s)}
 if(Array.isArray(o.ms)){const seen=new Set();for(const m of o.ms){if(!m||typeof m!=='object')continue;const def=MPOOL.find(p=>p.id===m.id);if(def&&!seen.has(def.id)&&seen.size<3){seen.add(def.id);d.ms.push({id:def.id,p:int(m.p,0,1e9,0)})}}}
 if(o.st&&typeof o.st==='object')for(const k in d.st)d.st[k]=int(o.st[k],0,1e12,0);
 if(o.set&&typeof o.set==='object'){const s=o.set;d.set.music=int(s.music,0,100,55);d.set.sfx=int(s.sfx,0,100,80);d.set.ctl=int(s.ctl,0,1,0);d.set.sens=int(s.sens,0,2,1);d.set.vib=int(s.vib,0,1,1);d.set.fx=int(s.fx,0,1,0);d.set.lang=['auto','tr','en'].includes(s.lang)?s.lang:'auto'}
 d.nick=cleanNick(o.nick);d.tut=int(o.tut,0,1,0);d.mig=1;return d}
function loadSave(){let d=defSave(),raw=null;try{raw=localStorage.getItem(SK)}catch(e){}
 if(raw){try{d=sanitize(JSON.parse(raw))}catch(e){d=defSave()}}
 else{ // first visit of v2: give returning players a head start from the old version
  try{const tot=parseInt(localStorage.getItem('nv_tot'),10)||0;let hi=0;for(let i=0;i<6;i++)hi=Math.max(hi,parseInt(localStorage.getItem('nv_hi'+i),10)||0);
   const n=cleanNick(localStorage.getItem('nv_nick'));if(n)d.nick=n;d.cr=clamp(Math.floor(tot/10)+Math.floor(hi/50),0,20000);}catch(e){}d.mig=1}
 return d}
let S=loadSave();
function save(){try{localStorage.setItem(SK,JSON.stringify(S))}catch(e){}}
function fillMissions(){const act=new Set(S.ms.map(m=>m.id));while(S.ms.length<3){const pool=MPOOL.filter(p=>!act.has(p.id));if(!pool.length)break;const p=pool[ri(0,pool.length-1)];act.add(p.id);S.ms.push({id:p.id,p:0})}}
fillMissions();save();

/* ================= CANVAS ================= */
const c=$('c'),x=c.getContext('2d',{alpha:false});
let W=1,H=1,D=1,DMAX=2,SA={t:0,r:0,b:0,l:0};
function measureSA(){try{const cs=getComputedStyle($('sa'));SA={t:parseFloat(cs.paddingTop)||0,r:parseFloat(cs.paddingRight)||0,b:parseFloat(cs.paddingBottom)||0,l:parseFloat(cs.paddingLeft)||0}}catch(e){}}
function rs(){D=Math.min(devicePixelRatio||1,DMAX);W=Math.max(1,c.clientWidth);H=Math.max(1,c.clientHeight);c.width=Math.round(W*D);c.height=Math.round(H*D);measureSA();makeBG();if(P){P.x=clamp(P.x,20,W-20);P.y=clamp(P.y,60,H-30);P.tx=P.x;P.ty=P.y}}
const COARSE=matchMedia('(pointer:coarse)').matches,IOS=/iP(hone|od|ad)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const STANDALONE=matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const de=document.documentElement,canFS=!!(de.requestFullscreen||de.webkitRequestFullscreen);
const isFS=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
function goFS(){if(STANDALONE||isFS()||!canFS)return;try{const pr=(de.requestFullscreen||de.webkitRequestFullscreen).call(de,{navigationUI:'hide'});if(pr&&pr.then)pr.then(()=>{try{screen.orientation.lock('portrait').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}}

/* sprite cache: glow is rendered once, then reused every frame */
const SPR=new Map();let SPD=0;
function spr(key,w,h,blur,fn){if(SPD!==D){SPR.clear();SPD=D}let o=SPR.get(key);if(o)return o;const pad=blur+4,cw=Math.ceil(w+pad*2),ch=Math.ceil(h+pad*2),cv=document.createElement('canvas');cv.width=Math.ceil(cw*D);cv.height=Math.ceil(ch*D);const g=cv.getContext('2d');g.setTransform(D,0,0,D,cw/2*D,ch/2*D);g.shadowBlur=blur*D;g.lineJoin='round';fn(g);o={c:cv,w:cw,h:ch};SPR.set(key,o);return o}
function dspr(o,px,py,k){k=k||1;x.drawImage(o.c,px-o.w*k/2,py-o.h*k/2,o.w*k,o.h*k)}
function shipPath(g,s,px,py,k){g.beginPath();s.p.forEach((q,i)=>g[i?'lineTo':'moveTo'](px+q[0]*k,py+q[1]*k));g.closePath()}
function sShip(i,k){k=k||1;return spr('ship'+i+'_'+k,48*k,48*k,16*k,g=>{const s=SHIPS[i];g.shadowColor=s.col;g.fillStyle=s.col+'26';shipPath(g,s,0,0,k);g.fill();g.lineWidth=2*k;g.strokeStyle=s.col;g.stroke();g.shadowBlur=0;g.lineWidth=1*k;g.strokeStyle='#ffffffaa';shipPath(g,s,0,0,k*.55);g.stroke()})}
const ESH={dart:(g,r)=>{g.moveTo(0,r);g.lineTo(-r,-r*.8);g.lineTo(0,-r*.35);g.lineTo(r,-r*.8);g.closePath()},
 weaver:(g,r)=>{g.moveTo(0,-r);g.lineTo(r,0);g.lineTo(0,r);g.lineTo(-r,0);g.closePath();g.moveTo(0,-r*.45);g.lineTo(r*.45,0);g.lineTo(0,r*.45);g.lineTo(-r*.45,0);g.closePath()},
 tank:(g,r)=>{for(let i=0;i<6;i++){const a=i/6*PI2+PI/6;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.moveTo(r*.38,0);g.arc(0,0,r*.38,0,PI2);g.moveTo(-r*.15,r*.38);g.lineTo(-r*.15,r*.95);g.moveTo(r*.15,r*.38);g.lineTo(r*.15,r*.95)},
 diver:(g,r)=>{g.moveTo(0,r*1.1);g.lineTo(-r,-r*.2);g.lineTo(-r*.45,-r);g.lineTo(0,-r*.3);g.lineTo(r*.45,-r);g.lineTo(r,-r*.2);g.closePath()},
 sniper:(g,r)=>{g.ellipse(0,0,r,r*.62,0,0,PI2);g.moveTo(r*.32,0);g.arc(0,0,r*.32,0,PI2);g.moveTo(-r*1.25,0);g.lineTo(-r,0);g.moveTo(r,0);g.lineTo(r*1.25,0)},
 splitter:(g,r)=>{g.arc(0,0,r,0,PI2);g.moveTo(0,-r);g.lineTo(0,r);g.moveTo(-r*.7,-r*.2);g.lineTo(-r*.25,r*.4);g.moveTo(r*.7,-r*.2);g.lineTo(r*.25,r*.4)},
 mine:(g,r)=>{for(let i=0;i<16;i++){const a=i/16*PI2,rr=i%2?r*.62:r*1.08;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.moveTo(r*.25,0);g.arc(0,0,r*.25,0,PI2)},
 mini:(g,r)=>{g.arc(0,0,r,0,PI2);g.moveTo(-r*.5,0);g.lineTo(r*.5,0)}};
function sEnemy(k,r,white){return spr('e'+k+r+(white?'w':''),r*2.6,r*2.6,12,g=>{const col=white?'#ffffff':EN[k].col;g.shadowColor=col;g.strokeStyle=col;g.fillStyle=col+(white?'cc':'1f');g.lineWidth=2.2;g.beginPath();ESH[k](g,r);g.fill();g.stroke()})}
function sEB(ci,r){return spr('eb'+ci+'_'+r,r*2,r*2,10,g=>{g.shadowColor=EBC[ci];g.fillStyle=EBC[ci];g.beginPath();g.arc(0,0,r,0,PI2);g.fill();g.shadowBlur=0;g.fillStyle='#fff';g.beginPath();g.arc(0,0,r*.48,0,PI2);g.fill()})}
function sBul(k,col,r){return spr('b'+k+col+(r||0),k==='orb'?r*2:k==='rail'?6:k==='beam'?3:k==='missile'?8:5,k==='orb'?r*2:k==='rail'?44:k==='beam'?28:k==='missile'?14:16,9,g=>{g.shadowColor=col;g.fillStyle=col;
 if(k==='orb'){g.beginPath();g.arc(0,0,r,0,PI2);g.fill();g.shadowBlur=0;g.fillStyle='#ffffffcc';g.beginPath();g.arc(0,0,r*.45,0,PI2);g.fill()}
 else if(k==='missile'){g.beginPath();g.moveTo(0,-7);g.lineTo(4,5);g.lineTo(0,3);g.lineTo(-4,5);g.closePath();g.fill()}
 else{const w=k==='rail'?6:k==='beam'?3:5,h=k==='rail'?44:k==='beam'?28:16;g.fillRect(-w/2,-h/2,w,h);g.shadowBlur=0;g.fillStyle='#ffffffd0';g.fillRect(-w/5,-h/2+2,w/2.5,h-4)}})}
function sPU(k){return spr('pu'+k,40,40,18,g=>{const col=PUC[k];g.shadowColor=col;g.strokeStyle=col;g.lineWidth=3;g.beginPath();g.arc(0,0,17,0,PI2);g.stroke();g.fillStyle=col+'40';g.fill();g.shadowBlur=0;g.fillStyle='#fff';g.font='bold 17px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(PUI[k],0,1)})}
function sCoin(){return spr('coin',12,12,8,g=>{g.shadowColor='#35f0ff';g.fillStyle='#35f0ff';g.beginPath();g.moveTo(0,-6);g.lineTo(5,0);g.lineTo(0,6);g.lineTo(-5,0);g.closePath();g.fill();g.shadowBlur=0;g.fillStyle='#e6fdff';g.beginPath();g.moveTo(0,-3);g.lineTo(2.4,0);g.lineTo(0,3);g.lineTo(-2.4,0);g.closePath();g.fill()})}
function sBoss(t,r,white){return spr('boss'+t+r+(white?'w':''),r*2.4,r*2.4,22,g=>{const col=white?'#fff':['#ff9d2e','#2fffb0','#c56bff'][t];g.shadowColor=col;g.strokeStyle=col;g.fillStyle=col+(white?'aa':'1c');g.lineWidth=3;g.beginPath();
 if(t===0){for(let i=0;i<16;i++){const a=i/16*PI2,rr=i%2?r*.74:r;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill();g.stroke();g.beginPath();g.arc(0,0,r*.34,0,PI2);g.stroke();g.beginPath();g.arc(0,0,r*.14,0,PI2);g.fillStyle=col;g.fill()}
 else if(t===1){g.moveTo(0,-r*.7);g.lineTo(r*.55,-r*.35);g.lineTo(r*1.05,-r*.1);g.lineTo(r*.9,r*.45);g.lineTo(r*.4,r*.3);g.lineTo(0,r*.75);g.lineTo(-r*.4,r*.3);g.lineTo(-r*.9,r*.45);g.lineTo(-r*1.05,-r*.1);g.lineTo(-r*.55,-r*.35);g.closePath();g.fill();g.stroke();g.beginPath();g.arc(-r*.75,r*.12,r*.16,0,PI2);g.moveTo(r*.91,r*.12);g.arc(r*.75,r*.12,r*.16,0,PI2);g.moveTo(r*.2,0);g.arc(0,0,r*.2,0,PI2);g.stroke()}
 else{g.arc(0,0,r,0,PI2);g.fill();g.stroke();g.beginPath();g.arc(0,0,r*.68,0,PI2);g.stroke();for(let i=0;i<6;i++){const a=i/6*PI2;g.beginPath();g.arc(Math.cos(a)*r*.84,Math.sin(a)*r*.84,r*.09,0,PI2);g.stroke()}g.beginPath();g.arc(0,0,r*.25,0,PI2);g.fillStyle=col;g.fill()}})}

/* background */
let BGC=null,bgY=0;const STARS=[];for(let l=0;l<3;l++)for(let i=0;i<[60,35,18][l];i++)STARS.push({x:R(),y:R(),l});
function makeBG(){const w=Math.max(2,Math.round(W*.5)),h=Math.max(2,Math.round(H*.5)),cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.fillStyle='#050713';g.fillRect(0,0,w,h);
 const pal=PAL[(G?G.sector:0)%PAL.length];for(let i=0;i<7;i++){const bx=R()*w,by=R()*h,r=(.25+R()*.45)*Math.max(w,h),col=pal[i%3];for(const oy of[-h,0,h]){const gr=g.createRadialGradient(bx,by+oy,0,bx,by+oy,r);gr.addColorStop(0,col+'99');gr.addColorStop(1,col+'00');g.fillStyle=gr;g.fillRect(0,0,w,h)}}
 BGC=cv}

/* ================= AUDIO ================= */
let AC=null,mG=null,sG=null,NB=null;
function audioInit(){if(AC){if(AC.state==='suspended')AC.resume().catch(()=>{});return}try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;AC=new A();const m=AC.createGain();m.connect(AC.destination);mG=AC.createGain();sG=AC.createGain();mG.connect(m);sG.connect(m);
 NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;applyVol();if(MU.want)musStart()}catch(e){AC=null}}
function applyVol(){if(!AC)return;mG.gain.value=S.set.music/100*.45;sG.gain.value=S.set.sfx/100*.7}
function tone(f,d,type,v,o){if(!AC||AC.state!=='running'||!v)return;o=o||{};const t=o.t||AC.currentTime,os=AC.createOscillator(),g=AC.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),t+d);
 g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.01,d/4));g.gain.exponentialRampToValueAtTime(.0001,t+d);let n=os;if(o.lp){const f2=AC.createBiquadFilter();f2.type='lowpass';f2.frequency.value=o.lp;os.connect(f2);n=f2}n.connect(g);g.connect(o.bus||sG);os.start(t);os.stop(t+d+.02)}
function noise(d,v,o){if(!AC||AC.state!=='running'||!NB)return;o=o||{};const t=o.t||AC.currentTime,s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();s.buffer=NB;f.type=o.type||'lowpass';f.frequency.value=o.f||1200;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(o.bus||sG);s.start(t,R()*.5);s.stop(t+d+.02)}
let lastShot=0,lastCoin=0;
const SFX={shot(){const n=performance.now();if(n-lastShot<90)return;lastShot=n;tone(1300,.05,'square',.018,{to:700})},
 hit(){tone(260,.04,'square',.025)},pop(){noise(.18,.22,{f:1400});tone(180,.16,'sawtooth',.05,{to:60})},
 boom(){noise(.7,.45,{f:500});tone(90,.8,'sawtooth',.14,{to:30})},
 coin(){const n=performance.now();if(n-lastCoin<45)return;lastCoin=n;tone(1500+R()*300,.06,'triangle',.035)},
 pick(){[660,880,1320].forEach((f,i)=>tone(f,.12,'triangle',.07,{t:AC?AC.currentTime+i*.06:0}))},
 hurt(){tone(160,.45,'sawtooth',.16,{to:40});noise(.35,.3,{f:800})},
 shield(){tone(500,.3,'sine',.12,{to:1200})},ab(){tone(300,.35,'sawtooth',.09,{to:1400,lp:3000});noise(.4,.15,{type:'highpass',f:2000})},
 warn(){for(let i=0;i<3;i++){tone(440,.22,'square',.07,{t:AC?AC.currentTime+i*.5:0,lp:1800});tone(330,.22,'square',.07,{t:AC?AC.currentTime+i*.5+.25:0,lp:1800})}},
 laser(){tone(900,.5,'sawtooth',.06,{to:200,lp:2500})},
 buy(){[523,659,784,1046].forEach((f,i)=>tone(f,.14,'triangle',.08,{t:AC?AC.currentTime+i*.07:0}))},
 click(){tone(900,.03,'triangle',.04)}};
/* procedural synthwave music */
const MU={on:false,want:false,next:0,step:0,iv:0,mode:'menu'};
const PROG=[[110,130.81,164.81],[87.31,110,130.81],[130.81,164.81,196],[98,123.47,146.83]];
const LEAD=[440,0,523.25,0,587.33,523.25,440,0,392,0,440,0,329.63,0,392,0];
function musStart(){MU.want=true;if(!AC||MU.on)return;MU.on=true;MU.next=AC.currentTime+.06;MU.iv=setInterval(musTick,30)}
function musStop(){MU.want=false;MU.on=false;clearInterval(MU.iv)}
function musTick(){if(!AC||AC.state!=='running'||!S.set.music)return;const bpm=MU.mode==='boss'?138:MU.mode==='play'?122:92,sd=60/bpm/4;if(MU.next<AC.currentTime-.2)MU.next=AC.currentTime+.02;while(MU.next<AC.currentTime+.14){musStep(MU.step,MU.next,sd);MU.next+=sd;MU.step=(MU.step+1)%64}}
function musStep(s,t,sd){const st=s%16,ch=PROG[Math.floor(s/16)],m=MU.mode,B=mG;
 if(m==='menu'){if(st===0)ch.forEach(f=>tone(f*2,sd*16,'triangle',.05,{t,bus:B,lp:900}));if(st%4===0)tone(ch[0]/2,sd*3.6,'sawtooth',.07,{t,bus:B,lp:380});if(st%2===0)tone([ch[0]*4,ch[2]*2,ch[1]*4,ch[2]*4][(st/2)%4],sd*1.6,'triangle',.028,{t,bus:B,lp:2600});return}
 if(st%2===0)tone(ch[0]/(st%4===2?1:2),sd*1.7,'sawtooth',.12,{t,bus:B,lp:520});
 tone([ch[0]*2,ch[1]*2,ch[2]*2,ch[0]*4][st%4],sd*.9,'square',.026,{t,bus:B,lp:2200});
 if(st%4===0){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.13);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(B);o.start(t);o.stop(t+.18)}
 if(st===4||st===12)noise(.13,.2,{t,bus:B,type:'highpass',f:1500});
 if(st%2===1)noise(.035,.06,{t,bus:B,type:'highpass',f:7000});
 if(m==='boss'&&LEAD[st])tone(LEAD[st]*(s>=32?1.5:1),sd*1.8,'sawtooth',.045,{t,bus:B,lp:3000})}
function setMus(m){MU.mode=m}

/* ================= GAME STATE ================= */
let ST='menu',G=null,P=null,SHIP=SHIPS[0],BO=null;
let E=[],B=[],EB=[],PU=[],CO=[],PT=[],RG=[],FT=[],HZ=[];
let score=0,combo=1,cT=0,shake=0,flash=0,banner=0,btxt='',bsub='',tm=0,hintT=0,hintI=-1,dyingT=0;
const keys={};const ptr={down:false,id:-1,lx:0,ly:0,type:'mouse'};

function newGame(){SHIP=SHIPS[S.sel];const M=MODES[S.mode];
 G={wave:0,sector:0,groups:0,spawnT:0,gap:0,idle:0,bossWarn:0,M,ehp:1,ebs:1,efr:1,coins:0,kills:0,bosses:0,ab:0,pu:0,slowT:0,best:S.rec[S.mode][0]?S.rec[S.mode][0].s:0,tut:!S.tut,escT:0};
 const mx=clamp(SHIP.hp+S.up.hp+M.hp,1,10);
 P={x:W/2,y:H*.8,tx:W/2,ty:H*.8,hp:mx,mx,inv:2,wl:1+S.up.wl,fireT:0,shieldT:0,bubble:0,over:0,drones:0,dA:0,abMax:ABCD[SHIP.ab]*(1-.08*S.up.cd),ab:0,magT:0,tw:0,alive:true};
 P.ab=P.abMax*.55;
 E=[];B=[];EB=[];PU=[];CO=[];PT=[];RG=[];FT=[];HZ=[];BO=null;score=0;combo=1;cT=0;shake=0;flash=0;banner=0;tm=0;hintT=0;hintI=-1;
 makeBG();startWave(1)}
function startWave(n){G.wave=n;G.gap=0;G.idle=0;G.ehp=G.M.ehp*(1+(n-1)*.085);G.ebs=G.M.eb*(1+Math.min(.6,Math.max(0,n-3)*.032));G.efr=G.M.ef*(1+Math.min(1.2,Math.max(0,n-3)*.06));
 if(n%5===0){G.groups=0;G.bossWarn=2.6;setBanner(T.bossWarn,T.bossN[(n/5-1)%3]);SFX.warn();vib([80,60,80])}
 else{G.groups=Math.min(15,4+Math.floor(n*.85));G.spawnT=n===1?1:.6;setBanner(T.waveB+' '+n,G.sector?T.sector+' '+(G.sector+1):'')}}
function setBanner(a,b){btxt=a;bsub=b||'';banner=2.4}

/* ----- enemies ----- */
function mk(k,px,py,o){const d=EN[k],e={k,x:px,y:py,r:d.r,hp:d.hp*G.ehp,sc:d.sc,t:0,fl:0,ph:R()*6,st:0,ft:rnd(.6,1.6)/G.efr,vy:0,vx:0};if(o)Object.assign(e,o);e.mh=e.hp;E.push(e);return e}
const dartV=()=>(150+G.wave*7)*rnd(.9,1.15);
const FORM=[
 {m:1,w:3,f(){const n=ri(4,6),gap=Math.min(68,(W-80)/n),x0=W/2-gap*(n-1)/2;for(let i=0;i<n;i++)mk('dart',x0+i*gap,-30-(i%2)*22,{vy:dartV()})}},
 {m:1,w:3,f(){const cx=rnd(100,W-100),v=dartV();for(let i=-2;i<=2;i++)mk('dart',clamp(cx+i*34,20,W-20),-30-Math.abs(i)*34,{vy:v})}},
 {m:2,w:2,f(){for(let i=0;i<6;i++)mk('dart',rnd(30,W-30),-30-i*55,{vy:dartV()*1.1})}},
 {m:2,w:3,f(){const bx=rnd(W*.3,W*.7),amp=Math.min(W*.3,150);for(let i=0;i<5;i++)mk('weaver',bx,-30-i*44,{bx,ph:i*.7,amp})}},
 {m:3,w:2,f(){const n=G.wave>=9&&W>520?2:1;for(let i=0;i<n;i++)mk('tank',n===1?rnd(W*.3,W*.7):W*(i?.7:.3),-40,{ty:H*rnd(.13,.24)})}},
 {m:4,w:2,f(){for(let i=0;i<3;i++)mk('diver',W*(i+1)/4,-30-i*26,{ty:H*rnd(.08,.18)})}},
 {m:6,w:1.4,f(){mk('sniper',W*.22,-30,{ty:H*.1,dir:1});if(W>400)mk('sniper',W*.78,-30,{ty:H*.13,dir:-1})}},
 {m:7,w:1.6,f(){const n=W>520?3:2;for(let i=0;i<n;i++)mk('splitter',W*(i+1)/(n+1),-30-i*20)}},
 {m:9,w:1.5,f(){for(let i=0;i<4;i++)mk('mine',rnd(40,W-40),-30-i*60)}},
 {m:5,w:1.8,f(){mk('tank',W/2,-40,{ty:H*.16});const v=dartV();for(let i=0;i<4;i++)mk('dart',W/2+(i<2?-1:1)*(70+(i%2)*40),-70,{vy:v})}},
 {m:8,w:1.6,f(){const bx=rnd(W*.3,W*.7),amp=Math.min(W*.3,150);for(let i=0;i<4;i++)mk('weaver',bx,-30-i*44,{bx,ph:i*.7,amp});mk('diver',rnd(60,W-60),-40,{ty:H*.12})}}];
function pickForm(){const a=FORM.filter(f=>f.m<=G.wave),tw=a.reduce((s,f)=>s+f.w,0);let r=R()*tw;for(const f of a){r-=f.w;if(r<=0)return f}return a[0]}
function eShoot(px,py,ang,spd,ci,r){if(EB.length>420)return;EB.push({x:px,y:py,vx:Math.cos(ang)*spd*G.ebs,vy:Math.sin(ang)*spd*G.ebs,r:r||5,c:ci||0,a:0})}
const aimA=(e)=>Math.atan2(P.y-e.y,P.x-e.x);
function updEnemy(e,dt){e.t+=dt;e.fl=Math.max(0,e.fl-dt);const w=G.wave;
 switch(e.k){
 case 'dart':case 'mini':e.y+=e.vy*dt;e.x+=e.vx*dt;if(e.k==='dart'&&w>=7&&e.y>0&&e.y<H*.55){e.ft-=dt;if(e.ft<=0){e.ft=rnd(2.5,4)/G.efr;eShoot(e.x,e.y,PI/2,200,0)}}break;
 case 'weaver':e.y+=(80+w*3)*dt;e.x=e.bx+Math.sin(e.t*2.4+e.ph)*e.amp;if(w>=3&&e.y>0){e.ft-=dt;if(e.ft<=0){e.ft=rnd(2,3)/G.efr;eShoot(e.x,e.y,aimA(e),190,2)}}break;
 case 'tank':if(e.st===0){e.y+=90*dt;if(e.y>=e.ty)e.st=1}else if(e.st===1){e.x+=Math.sin(e.t*.8)*30*dt;if(e.t>9)e.st=2;e.ft-=dt;if(e.ft<=0){e.ft=1.7/G.efr;const a0=aimA(e),sp=w>=10?[-.32,-.16,0,.16,.32]:[-.22,0,.22];for(const d of sp)eShoot(e.x,e.y+e.r*.6,a0+d,210,1)}}else e.y+=70*dt;break;
 case 'diver':if(e.st===0){e.y+=170*dt;if(e.y>=e.ty){e.st=1;e.wt=.85;e.ax=P.x;e.ay=P.y}}else if(e.st===1){e.wt-=dt;e.ax+=(P.x-e.ax)*dt*2;e.ay+=(P.y-e.ay)*dt*2;if(e.wt<=0){e.st=2;const a=Math.atan2(e.ay-e.y,e.ax-e.x),s=(520+w*8)*Math.min(1.3,G.M.eb);e.vx=Math.cos(a)*s;e.vy=Math.sin(a)*s}}else{e.x+=e.vx*dt;e.y+=e.vy*dt}break;
 case 'sniper':if(e.st===0){e.y+=120*dt;if(e.y>=e.ty){e.st=1;e.ft=1}}else{e.x+=e.dir*45*dt;if(e.x<40||e.x>W-40)e.dir*=-1;if(e.t>13){e.y-=110*dt;if(e.y<-40)e.dead=1;break}
  if(e.aim){e.aim-=dt;if(e.aim<=0){e.aim=0;for(let i=0;i<5;i++)setTimeout(()=>{if(!e.dead&&ST==='play')eShoot(e.x,e.y,e.la,520,3,4)},i*70);SFX.laser()}}else{e.ft-=dt;if(e.ft<=0){e.ft=3/G.efr;e.aim=.9;e.la=aimA(e)}}}break;
 case 'splitter':e.y+=65*dt;e.x+=Math.sin(e.t*1.6+e.ph)*40*dt;break;
 case 'mine':e.y+=48*dt;e.rot=(e.rot||0)+dt*1.5;break}
 if(e.y>H+50||e.x<-80||e.x>W+80)e.dead=1}
function killEnemy(e,big){if(e.dead)return;e.dead=1;G.kills++;combo=Math.min(5,combo+(e.k==='tank'||e.k==='sniper'?.5:.08));cT=2.4;const pts=Math.round(e.sc*combo*G.M.smul);score+=pts;
 boom(e.x,e.y,EN[e.k].col,e.r>18?36:18,e.r>18?320:220);if(e.r>18){ring(e.x,e.y,e.r*3,EN[e.k].col);FT.push({x:e.x,y:e.y,t:1,s:'+'+pts,c:EN[e.k].col});SFX.boom();shake=Math.max(shake,6)}else SFX.pop();
 let cn=EN[e.k].cn;while(cn>0){if(cn>=1||R()<cn)coin(e.x,e.y,1);cn-=1}
 const pc=e.k==='tank'?.45:e.k==='sniper'?.25:e.k==='splitter'?.08:.035;if(R()<pc)dropPU(e.x,e.y);
 if(e.k==='splitter')for(let i=0;i<3;i++)mk('mini',e.x,e.y,{vx:(i-1)*130,vy:210});
 if(e.k==='mine'){const n=S.mode===2?10:8,o=R();for(let i=0;i<n;i++)eShoot(e.x,e.y,o+i/n*PI2,130,1)}}
function dropPU(px,py,k){if(k===undefined){const r=R();k=r<.38?0:r<.58?1:r<.7?2:r<.85?3:4;if(k===4&&P.hp>=P.mx)k=0;if(k===0&&P.wl>=5&&R()<.6)k=1}PU.push({x:px,y:py,k,t:0,vy:70})}
function coin(px,py,v){if(CO.length>260){G.coins+=v;return}const a=R()*PI2,s=rnd(60,200);CO.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,v,t:0})}

/* ----- boss ----- */
function spawnBoss(){const n=G.wave/5,type=(n-1)%3,tier=Math.floor((n-1)/3),hp=(200+n*130)*G.M.ehp*(1+tier*.45);
 BO={type,tier,x:W/2,y:-140,ty:Math.min(170,H*.2),r:Math.min([54,58,52][type],W*.14),hp,mh:hp,t:0,pat:0,pt:0,ft:1.2,a:0,fl:0,in:1};setMus('boss')}
function bossFire(o,dt){const rage=o.hp<o.mh*.5,rm=rage?1.35:1,tr=o.tier;o.pt+=dt;o.ft-=dt*rm;
 if(o.pt>7){o.pt=0;o.pat=(o.pat+1)%3;o.ft=.8}
 if(o.type===0){
  if(o.pat===0&&o.ft<=0){o.ft=.95;const n=9+tr*2,a0=aimA(o);for(let i=0;i<n;i++)eShoot(o.x,o.y+o.r*.5,a0+(i-(n-1)/2)*.17,200,1)}
  if(o.pat===1&&o.ft<=0){o.ft=.075;o.a+=.33;eShoot(o.x,o.y,o.a,170,0);if(rage||tr)eShoot(o.x,o.y,o.a+PI,170,2)}
  if(o.pat===2&&o.ft<=0){o.ft=1.4;const a0=aimA(o);for(let k=0;k<3;k++)setTimeout(()=>{if(BO===o&&ST==='play')for(const d of[-.12,0,.12])eShoot(o.x,o.y,a0+d,290,3)},k*140)}}
 else if(o.type===1){
  if(o.pat===0&&o.ft<=0){o.ft=2.2;const xs=[clamp(P.x,30,W-30),rnd(30,W-30)];if(rage)xs.push(rnd(30,W-30));for(const hx of xs)HZ.push({x:hx,w:30,warn:1.1,on:.75});}
  if(o.pat===1&&o.ft<=0){o.ft=1.3;for(const s of[-1,1])for(let i=0;i<2+tr;i++){const a=aimA({x:o.x+s*o.r*.75,y:o.y})+(i-.5)*.25;EB.push({x:o.x+s*o.r*.75,y:o.y+o.r*.12,vx:Math.cos(a)*120*G.ebs,vy:Math.sin(a)*120*G.ebs,r:7,c:2,a:0,home:1.4})}}
  if(o.pat===2&&o.ft<=0){o.ft=.6;for(const s of[-1,1]){const n=6+tr;for(let i=0;i<n;i++)eShoot(o.x+s*o.r*.75,o.y+o.r*.12,PI/2+s*.5+(i-(n-1)/2)*.16,210,1)}}}
 else{
  if(o.pat===0&&o.ft<=0){o.ft=1.25;o.a+=.2;const n=18+tr*4;for(let i=0;i<n;i++)if(i%6!==0)eShoot(o.x,o.y,o.a+i/n*PI2,150,2)}
  if(o.pat===1&&o.ft<=0){o.ft=3;for(let i=0;i<4;i++)mk('dart',o.x+(i-1.5)*40,o.y+o.r,{vy:220});if(G.wave>=15)mk('mine',rnd(60,W-60),-20)}
  if(o.pat===2&&o.ft<=0){o.ft=.09;o.a+=.27;eShoot(o.x,o.y,o.a,165,0);eShoot(o.x,o.y,-o.a*1.3,165,2)}}}
function updBoss(dt){const o=BO;o.t+=dt;o.fl=Math.max(0,o.fl-dt);
 if(o.in){o.y+=(o.ty-o.y)*Math.min(1,dt*1.6);if(Math.abs(o.y-o.ty)<4)o.in=0;return}
 const sp=o.type===1?.33:.5;o.x=W/2+Math.sin(o.t*sp)*Math.min(W/2-o.r-24,230);o.y=o.ty+Math.sin(o.t*.9)*14;bossFire(o,dt)}
function killBoss(){const o=BO;BO=null;G.bosses++;score+=Math.round(2000*(G.wave/5)*G.M.smul);
 for(let i=0;i<4;i++)setTimeout(()=>{boom(o.x+rnd(-o.r,o.r),o.y+rnd(-o.r,o.r),['#fff','#ff9d2e','#ff3da6','#35f0ff'][i],50,420);SFX.boom()},i*160);
 ring(o.x,o.y,o.r*5,'#fff');shake=26;flash=.8;EB=[];HZ=[];vib([100,50,200]);
 for(let i=0;i<34;i++)coin(o.x,o.y,i<8?5:2);dropPU(o.x-40,o.y,0);dropPU(o.x,o.y,P.hp<P.mx?4:1);dropPU(o.x+40,o.y,2);
 setBanner(T.bossDown,'');G.sector++;G.gap=-2.2;setMus('play');setTimeout(()=>{if(G)makeBG()},900)}

/* ----- player ----- */
function addB(ox,ang,spd,dmg,k,o){const b={x:P.x+ox,y:P.y-16,vx:Math.sin(ang)*spd,vy:-Math.cos(ang)*spd,dmg:dmg*SHIP.dmg*(1+.1*S.up.dmg),k,a:0,col:SHIP.col,r:4};if(o){Object.assign(b,o);if(b.pierce)b.hit=new Set()}B.push(b)}
function fire(){const l=Math.min(5,P.wl+(P.over>0?1:0));
 switch(SHIP.w){
 case 'pulse':for(const o of[[0],[-6,6],[-10,0,10],[-14,-5,5,14],[-16,-8,0,8,16]][l-1])addB(o,0,880,1,'bolt');if(l>=4){addB(-12,-.14,840,.8,'bolt');addB(12,.14,840,.8,'bolt')}break;
 case 'spread':{const n=[3,4,5,6,7][l-1],fa=.36+l*.07;for(let i=0;i<n;i++)addB(0,-fa/2+fa*i/(n-1),780,.85,'bolt');break}
 case 'laser':for(const o of[[0],[-5,5],[-9,0,9],[-12,-4,4,12],[-16,-8,0,8,16]][l-1])addB(o,0,1250,.62+.05*l,'beam',{pierce:1});break;
 case 'homing':{const n=[2,2,3,4,5][l-1];for(let i=0;i<n;i++)addB(0,-.9+1.8*(i/(n-1)),430,1.3,'missile',{home:1,life:2.6});if(l>=2)addB(0,0,880,1,'bolt');break}
 case 'plasma':for(const a of[[0],[0],[-.1,.1],[-.12,0,.12],[-.2,-.07,.07,.2]][l-1])addB(0,a,480,2.6+.4*l,'orb',{pierce:1,r:7+l});break;
 case 'rail':for(const o of[[0],[0],[-8,8],[-8,8],[-14,0,14]][l-1])addB(o,0,1600,3.4+.5*l,'rail',{pierce:1});break;
 case 'twin':{for(const o of(l<3?[-7,7]:l<5?[-11,-4,4,11]:[-14,-7,0,7,14]))addB(o,0,900,.9,'bolt');P.tw++;if(P.tw%3===0){const n=l>=3?2:1;for(let i=0;i<n;i++)addB(0,n===1?0:(i?.7:-.7),430,1.4,'missile',{home:1,life:2.6})}break}
 case 'prism':{const n=[3,3,5,5,7][l-1],sp=l>=4?.09:.07;for(let i=0;i<n;i++)addB(0,(i-(n-1)/2)*sp,1150,.72+.05*l,'beam',{pierce:1});break}}
 if(P.drones>0)for(const s of[-1,1]){const dx=P.x+Math.cos(P.dA+(s>0?0:PI))*34,dy=P.y+Math.sin(P.dA+(s>0?0:PI))*18;B.push({x:dx,y:dy,vx:0,vy:-700,dmg:1.1*(1+.1*S.up.dmg),k:'missile',a:0,col:'#e8ecff',r:4,home:1,life:2})}
 SFX.shot()}
function useAbility(){if(ST!=='play'||P.ab<P.abMax||!P.alive)return;P.ab=0;G.ab++;SFX.ab();vib(30);
 switch(SHIP.ab){case 'shield':P.bubble=4;break;case 'slow':G.slowT=5;break;case 'over':P.over=6;break;case 'drones':P.drones=9;break;
 case 'repair':if(P.hp<P.mx){P.hp++;FT.push({x:P.x,y:P.y-30,t:1,s:'+1 ♥',c:'#7dff6b'})}else P.shieldT=6;break;
 case 'shock':ring(P.x,P.y,Math.max(W,H),'#35f0ff',.7);for(const b of EB)boom(b.x,b.y,EBC[b.c],1,60);EB=[];HZ=[];for(const e of E){e.hp-=14*SHIP.dmg;e.fl=.1;if(e.hp<=0)killEnemy(e)}if(BO&&!BO.in){BO.hp-=30*SHIP.dmg;BO.fl=.15}flash=.35;shake=12;break}}
function hurt(){if(!P.alive||P.inv>0||P.bubble>0)return;
 if(P.shieldT>0){P.shieldT=0;P.inv=1;ring(P.x,P.y,90,'#35f0ff');clearNear(P.x,P.y,110);SFX.shield();return}
 P.hp--;P.wl=Math.max(1,P.wl-1);P.inv=2;shake=16;flash=.45;combo=1;vib(90);SFX.hurt();boom(P.x,P.y,'#fff',30,340);clearNear(P.x,P.y,130);
 if(P.hp<=0){P.alive=false;boom(P.x,P.y,SHIP.col,80,480);ring(P.x,P.y,220,SHIP.col);SFX.boom();shake=30;ST='dying';dyingT=1.6;$('abBtn').classList.add('hide');$('pauseBtn').classList.add('hide')}}
function clearNear(px,py,r){EB=EB.filter(b=>{const d=(b.x-px)**2+(b.y-py)**2;if(d<r*r){boom(b.x,b.y,EBC[b.c],1,60);return false}return true})}
function boom(px,py,col,n,sp){const fx=S.set.fx?.5:1;n=Math.round(n*fx);for(let i=0;i<n&&PT.length<650;i++){const a=R()*PI2,s=R()*sp;PT.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:.35+R()*.5,ml:.85,col,s:R()<.3?3:2})}}
function ring(px,py,mr,col,l){if(RG.length<40)RG.push({x:px,y:py,r:4,mr,l:l||.45,ml:l||.45,col})}
function vib(p){if(S.set.vib&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}}

/* ================= UPDATE ================= */
function update(dt){tm+=dt;banner=Math.max(0,banner-dt);flash=Math.max(0,flash-dt*1.6);shake*=Math.pow(.02,dt);if(shake<.3)shake=0;
 const ts=G.slowT>0?.4:1;G.slowT=Math.max(0,G.slowT-dt);const edt=dt*ts;
 // tutorial hints
 if(G.tut){hintT+=dt;const idx=hintT<4.5?0:hintT<9?1:hintT<14?2:hintT<19?3:-1;if(idx!==hintI){hintI=idx;const h=$('hint');if(idx<0){h.classList.add('hide');G.tut=false}else{h.textContent=(COARSE?T.tut:T.tutPC)[idx];h.classList.remove('hide')}}}
 // waves
 if(G.bossWarn>0){G.bossWarn-=dt;if(G.bossWarn<=0)spawnBoss()}
 else if(!BO&&ST==='play'){
  if(G.groups>0){G.spawnT-=dt;if(G.spawnT<=0){pickForm().f();G.groups--;G.spawnT=Math.max(1.05,2.5-G.wave*.07)/Math.min(1.25,G.M.ef)}}
  else{G.idle+=dt;if(E.length===0||G.idle>16){G.gap+=dt;if(G.gap>1.3)startWave(G.wave+1)}}}
 if(BO&&!BO.in&&G.wave>=10){G.escT-=dt;if(G.escT<=0){G.escT=9;FORM[0].f()}}
 // player
 if(P.alive){const kx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),ky=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
  if(kx||ky){const l=Math.hypot(kx,ky);P.tx=P.x+kx/l*60;P.ty=P.y+ky/l*60}
  P.tx=clamp(P.tx,16+SA.l,W-16-SA.r);P.ty=clamp(P.ty,70+SA.t,H-26-SA.b);
  const dx=P.tx-P.x,dy=P.ty-P.y,dd=Math.hypot(dx,dy),mv=Math.min(dd,(kx||ky?560:1300)*SHIP.spd*dt);if(dd>.01){P.x+=dx/dd*mv;P.y+=dy/dd*mv}
  P.inv=Math.max(0,P.inv-dt);P.bubble=Math.max(0,P.bubble-dt);P.over=Math.max(0,P.over-dt);P.drones=Math.max(0,P.drones-dt);P.shieldT=Math.max(0,P.shieldT-dt);P.magT=Math.max(0,P.magT-dt);P.dA+=dt*3;
  P.ab=Math.min(P.abMax,P.ab+dt);
  P.fireT-=dt;if(P.fireT<=0){fire();P.fireT=WEAP[SHIP.w].rate/(1+.08*S.up.rate)/(P.over>0?2:1)}}
 cT-=dt;if(cT<=0)combo=Math.max(1,combo-dt*2);
 // player bullets
 const tg=BO&&!BO.in?E.concat([BO]):E;
 for(const b of B){b.a+=dt;if(b.home&&tg.length){let m=null,md=1e9;for(const e of tg){const d=(e.x-b.x)**2+(e.y-b.y)**2;if(d<md&&e.y>-20){md=d;m=e}}if(m){const sp=Math.hypot(b.vx,b.vy),a=Math.atan2(m.y-b.y,m.x-b.x),cu=Math.atan2(b.vy,b.vx);let df=a-cu;while(df>PI)df-=PI2;while(df<-PI)df+=PI2;const na=cu+clamp(df,-6*dt,6*dt);b.vx=Math.cos(na)*sp;b.vy=Math.sin(na)*sp}}
  b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y<-50||b.y>H+50||b.x<-50||b.x>W+50||b.a>(b.life||2))b.dead=1}
 // enemies
 for(const e of E){if(e.dead)continue;updEnemy(e,edt);
  for(const b of B){if(b.dead||(b.hit&&b.hit.has(e)))continue;const rr=e.r+(b.k==='orb'?b.r:5);if((b.x-e.x)**2+(b.y-e.y)**2<rr*rr){if(b.pierce)b.hit.add(e);else b.dead=1;e.hp-=b.dmg;e.fl=.07;if(R()<.4)boom(b.x,b.y,b.col,2,110);if(e.hp<=0){killEnemy(e);break}}}
  if(!e.dead&&P.alive){const rr=e.r*.8+6;if((P.x-e.x)**2+(P.y-e.y)**2<rr*rr){if(P.bubble>0){e.hp-=5;if(e.hp<=0)killEnemy(e)}else{hurt();if(e.k!=='tank'&&e.k!=='sniper')killEnemy(e)}}}}
 E=E.filter(e=>!e.dead);
 // boss
 if(BO){updBoss(edt);const o=BO;if(!o.in){for(const b of B){if(b.dead||(b.hit&&b.hit.has(o)))continue;const rr=o.r*.9+5;if((b.x-o.x)**2+(b.y-o.y)**2<rr*rr){if(b.pierce)b.hit.add(o);else b.dead=1;o.hp-=b.dmg;o.fl=.05;if(R()<.3)boom(b.x,b.y,b.col,2,120);if(R()<.25)SFX.hit()}}
  if(P.alive&&(P.x-o.x)**2+(P.y-o.y)**2<(o.r*.8)**2)hurt();if(o.hp<=0)killBoss()}}
 B=B.filter(b=>!b.dead);
 // hazards (boss lasers)
 for(const h of HZ){if(h.warn>0){h.warn-=edt;if(h.warn<=0)SFX.laser()}else{h.on-=edt;if(P.alive&&Math.abs(P.x-h.x)<h.w/2-2)hurt()}}HZ=HZ.filter(h=>h.warn>0||h.on>0);
 // enemy bullets
 const pr=P.bubble>0?30:5;
 for(const b of EB){b.a+=edt;if(b.home&&b.a<b.home&&P.alive){const sp=Math.hypot(b.vx,b.vy),a=Math.atan2(P.y-b.y,P.x-b.x),cu=Math.atan2(b.vy,b.vx);let df=a-cu;while(df>PI)df-=PI2;while(df<-PI)df+=PI2;const na=cu+clamp(df,-1.6*edt,1.6*edt);b.vx=Math.cos(na)*sp;b.vy=Math.sin(na)*sp}
  b.x+=b.vx*edt;b.y+=b.vy*edt;if(b.y>H+20||b.y<-30||b.x<-30||b.x>W+30||b.a>12){b.dead=1;continue}
  if(P.alive){const rr=b.r*.7+pr;if((b.x-P.x)**2+(b.y-P.y)**2<rr*rr){b.dead=1;if(P.bubble>0)boom(b.x,b.y,'#35f0ff',3,80);else hurt()}}}
 EB=EB.filter(b=>!b.dead);
 // pickups & coins
 const mr=P.magT>0?2000:70+28*S.up.mag;
 for(const p of PU){p.t+=dt;p.y+=p.vy*dt;p.x+=Math.sin(p.t*2)*12*dt;const d=Math.hypot(P.x-p.x,P.y-p.y);if(P.alive&&d<Math.max(70,mr*.7)&&d>1){p.x+=(P.x-p.x)/d*260*dt;p.y+=(P.y-p.y)/d*260*dt}
  if(P.alive&&d<30){p.dead=1;takePU(p)}if(p.y>H+30)p.dead=1}PU=PU.filter(p=>!p.dead);
 for(const k of CO){k.t+=dt;if(k.t<.35){k.x+=k.vx*dt;k.y+=k.vy*dt;k.vx*=.9;k.vy*=.9}else{const d=Math.hypot(P.x-k.x,P.y-k.y);if(P.alive&&d<mr){const sp=Math.min(900,320+(mr-d)*6);k.x+=(P.x-k.x)/d*sp*dt;k.y+=(P.y-k.y)/d*sp*dt}else k.y+=55*dt;
  if(P.alive&&d<22){k.dead=1;G.coins+=k.v;SFX.coin()}}if(k.y>H+20||k.t>14)k.dead=1}CO=CO.filter(k=>!k.dead);
 // fx
 for(const p of PT){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.96;p.vy*=.96;p.l-=dt}PT=PT.filter(p=>p.l>0);
 for(const r of RG){r.l-=dt;r.r=r.mr*(1-r.l/r.ml)}RG=RG.filter(r=>r.l>0);
 for(const f of FT){f.t-=dt;f.y-=40*dt}FT=FT.filter(f=>f.t>0);
 if(ST==='dying'){dyingT-=dt;if(dyingT<=0)gameOver()}}
function takePU(p){G.pu++;SFX.pick();ring(p.x,p.y,60,PUC[p.k]);FT.push({x:p.x,y:p.y-20,t:1,s:T.pu[p.k],c:PUC[p.k]});
 if(p.k===0){if(P.wl<5)P.wl++;else score+=500}else if(p.k===1)P.shieldT=12;else if(p.k===2){flash=.5;shake=14;SFX.boom();for(const b of EB)boom(b.x,b.y,EBC[b.c],1,60);EB=[];for(const e of E){e.hp-=10;if(e.hp<=0)killEnemy(e)}if(BO&&!BO.in){BO.hp-=BO.mh*.05+20;BO.fl=.15}}
 else if(p.k===3)P.magT=8;else if(p.k===4)P.hp=Math.min(P.mx,P.hp+1)}

/* ================= DRAW ================= */
function draw(){x.setTransform(D,0,0,D,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 const play=ST==='play'||ST==='pause'||ST==='dying';
 bgY+=(play?(BO?14:22):8)*(ST==='pause'?0:1)/60;const by=bgY%H;if(BGC){x.drawImage(BGC,0,by,W,H);x.drawImage(BGC,0,by-H,W,H)}else{x.fillStyle='#050713';x.fillRect(0,0,W,H)}
 const sm=ST==='pause'?0:(play?1:.4);
 for(const s of STARS){const sp=[.0009,.0022,.005][s.l]*sm*(G&&G.slowT>0?.4:1);s.y+=sp;if(s.y>1){s.y=0;s.x=R()}x.fillStyle=['rgba(160,180,255,.35)','rgba(200,215,255,.6)','rgba(255,255,255,.9)'][s.l];const z=s.l+1;x.fillRect(s.x*W,s.y*H,z,s.l===2?z*3:z)}
 if(!G||ST==='menu'){return}
 x.save();if(shake&&!S.set.fx)x.translate((R()-.5)*shake,(R()-.5)*shake);else if(shake)x.translate((R()-.5)*shake*.3,(R()-.5)*shake*.3);
 // hazards
 for(const h of HZ){if(h.warn>0){x.fillStyle='rgba(255,60,90,'+(.08+.08*Math.sin(tm*30))+')';x.fillRect(h.x-h.w/2,0,h.w,H);x.strokeStyle='rgba(255,80,110,.6)';x.lineWidth=1;x.setLineDash([8,8]);x.beginPath();x.moveTo(h.x-h.w/2,0);x.lineTo(h.x-h.w/2,H);x.moveTo(h.x+h.w/2,0);x.lineTo(h.x+h.w/2,H);x.stroke();x.setLineDash([])}
  else{x.globalCompositeOperation='lighter';const g=x.createLinearGradient(h.x-h.w/2,0,h.x+h.w/2,0);g.addColorStop(0,'rgba(47,255,176,0)');g.addColorStop(.35,'rgba(47,255,176,.75)');g.addColorStop(.5,'#ffffff');g.addColorStop(.65,'rgba(47,255,176,.75)');g.addColorStop(1,'rgba(47,255,176,0)');x.fillStyle=g;x.fillRect(h.x-h.w/2,0,h.w,H);x.globalCompositeOperation='source-over'}}
 // diver/sniper telegraphs
 x.lineWidth=1.5;for(const e of E){if(e.k==='diver'&&e.st===1){x.strokeStyle='rgba(255,225,74,'+(.35+.3*Math.sin(tm*25))+')';x.setLineDash([6,8]);x.beginPath();x.moveTo(e.x,e.y);x.lineTo(e.ax,e.ay);x.stroke();x.setLineDash([])}
  if(e.k==='sniper'&&e.aim>0){x.strokeStyle='rgba(255,77,77,'+(.3+.5*(1-e.aim))+')';x.beginPath();x.moveTo(e.x,e.y);x.lineTo(e.x+Math.cos(e.la)*2000,e.y+Math.sin(e.la)*2000);x.stroke()}}
 // coins & pickups
 const cs=sCoin();for(const k of CO){if(k.t>12&&Math.floor(tm*10)%2)continue;dspr(cs,k.x,k.y)}
 for(const p of PU){const pl=1+Math.sin(p.t*6)*.08;dspr(sPU(p.k),p.x,p.y,pl)}
 // enemies
 for(const e of E){const sp=sEnemy(e.k,e.r,e.fl>0);if(e.k==='mine'){x.save();x.translate(e.x,e.y);x.rotate(e.rot||0);x.drawImage(sp.c,-sp.w/2,-sp.h/2,sp.w,sp.h);x.restore()}else dspr(sp,e.x,e.y);
  if(e.mh>2&&e.hp<e.mh){x.fillStyle='rgba(255,255,255,.15)';x.fillRect(e.x-e.r,e.y-e.r-9,e.r*2,3);x.fillStyle=EN[e.k].col;x.fillRect(e.x-e.r,e.y-e.r-9,e.r*2*Math.max(0,e.hp/e.mh),3)}}
 if(BO){const o=BO,sp=sBoss(o.type,Math.round(o.r),o.fl>0);x.save();x.translate(o.x,o.y);x.rotate(o.type===1?Math.sin(o.t)*.06:o.t*(o.type===0?.5:-.3));x.drawImage(sp.c,-sp.w/2,-sp.h/2,sp.w,sp.h);x.restore()}
 // player bullets
 for(const b of B){const sp=sBul(b.k,b.col,b.k==='orb'?b.r:0);if(b.k==='missile'){x.save();x.translate(b.x,b.y);x.rotate(Math.atan2(b.vy,b.vx)+PI/2);x.drawImage(sp.c,-sp.w/2,-sp.h/2,sp.w,sp.h);x.restore()}else{const al=((b.life||2)-b.a)*4;if(al<1)x.globalAlpha=Math.max(0,al);dspr(sp,b.x,b.y);x.globalAlpha=1}}
 // player
 if(P.alive&&(P.inv<=0||Math.floor(P.inv*16)%2)){
  x.globalCompositeOperation='lighter';x.fillStyle='rgba(255,150,60,'+(.55+R()*.4)+')';x.beginPath();x.moveTo(P.x-5,P.y+10);x.lineTo(P.x,P.y+22+R()*10);x.lineTo(P.x+5,P.y+10);x.fill();x.fillStyle='rgba(255,255,200,.8)';x.beginPath();x.moveTo(P.x-2,P.y+10);x.lineTo(P.x,P.y+16+R()*4);x.lineTo(P.x+2,P.y+10);x.fill();x.globalCompositeOperation='source-over';
  dspr(sShip(S.sel),P.x,P.y);
  x.fillStyle='#fff';x.beginPath();x.arc(P.x,P.y+1,3.2,0,PI2);x.fill();x.strokeStyle=SHIP.col;x.lineWidth=1.5;x.beginPath();x.arc(P.x,P.y+1,5.5,0,PI2);x.stroke()}
 if(P.alive&&(P.bubble>0||P.shieldT>0)){x.globalAlpha=P.bubble>0?.9:(P.shieldT<2?.35+.3*Math.sin(tm*20):.75);x.strokeStyle='#35f0ff';x.lineWidth=P.bubble>0?3:2;x.beginPath();x.arc(P.x,P.y,P.bubble>0?30:26,0,PI2);x.stroke();x.fillStyle='rgba(53,240,255,.08)';x.fill();x.globalAlpha=1}
 if(P.alive&&P.drones>0)for(const s of[-1,1]){const dx=P.x+Math.cos(P.dA+(s>0?0:PI))*34,dy=P.y+Math.sin(P.dA+(s>0?0:PI))*18;x.fillStyle='#e8ecff';x.beginPath();x.arc(dx,dy,4,0,PI2);x.fill();x.strokeStyle='#b66bff';x.beginPath();x.arc(dx,dy,7,0,PI2);x.stroke()}
 // enemy bullets (on top so they are always readable)
 for(const b of EB)dspr(sEB(b.c,b.r),b.x,b.y);
 // particles & rings
 x.globalCompositeOperation='lighter';for(const p of PT){x.globalAlpha=Math.min(1,p.l/p.ml*1.6);x.fillStyle=p.col;x.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}
 for(const r of RG){x.globalAlpha=Math.max(0,r.l/r.ml);x.strokeStyle=r.col;x.lineWidth=3;x.beginPath();x.arc(r.x,r.y,r.r,0,PI2);x.stroke()}
 x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.textAlign='center';x.font='800 15px system-ui';for(const f of FT){x.globalAlpha=Math.min(1,f.t*2);x.fillStyle=f.c;x.fillText(f.s,f.x,f.y)}x.globalAlpha=1;
 x.restore();
 if(G.slowT>0){x.fillStyle='rgba(120,100,255,'+(.08*Math.min(1,G.slowT))+')';x.fillRect(0,0,W,H)}
 if(flash>0&&!S.set.fx){x.fillStyle='rgba(255,255,255,'+Math.min(.5,flash*.6)+')';x.fillRect(0,0,W,H)}
 if(P.alive&&P.hp===1&&ST==='play'){const g=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(255,0,60,0)');g.addColorStop(1,'rgba(255,0,60,'+(.18+.08*Math.sin(tm*5))+')');x.fillStyle=g;x.fillRect(0,0,W,H)}
 drawHUD()}
function drawHUD(){const t=SA.t,l=SA.l+14;x.textBaseline='alphabetic';
 x.textAlign='left';x.fillStyle='#fff';x.font='900 24px system-ui';x.fillText(fmt(score),l,t+32);
 x.font='600 11px system-ui';x.fillStyle='rgba(232,236,255,.55)';x.fillText(T.best.toUpperCase()+' '+fmt(Math.max(G.best,score)),l,t+48);
 x.font='16px system-ui';for(let i=0;i<P.mx;i++){x.fillStyle=i<P.hp?'#ff3da6':'rgba(255,61,166,.18)';x.fillText('♥',l+i*17,t+70)}
 x.font='800 13px system-ui';x.fillStyle='#35f0ff';x.fillText('◆ '+G.coins,l,t+90);
 if(combo>1.05){x.fillStyle='#ffe14a';x.font='900 15px system-ui';const cx=l+74;x.fillText('x'+combo.toFixed(1),cx,t+90);x.fillStyle='rgba(255,225,74,.2)';x.fillRect(cx,t+95,40,3);x.fillStyle='#ffe14a';x.fillRect(cx,t+95,40*clamp(cT/2.4,0,1),3)}
 x.textAlign='center';x.font='800 12px system-ui';x.fillStyle='rgba(232,236,255,.7)';x.fillText(T.waveB+' '+G.wave,W/2,t+22);
 if(BO){const bw=Math.min(W*.56,360),bx=W/2-bw/2;x.fillStyle='rgba(255,255,255,.1)';x.fillRect(bx,t+30,bw,7);const col=['#ff9d2e','#2fffb0','#c56bff'][BO.type];x.fillStyle=col;x.fillRect(bx,t+30,bw*Math.max(0,BO.hp/BO.mh),7);x.font='800 11px system-ui';x.fillStyle=col;x.fillText(T.bossN[BO.type],W/2,t+52)}
 // weapon level + buffs (bottom-left)
 const yb=H-SA.b-18;x.textAlign='left';x.font='800 10px system-ui';x.fillStyle='rgba(232,236,255,.6)';x.fillText(T.lvl,l,yb-12);
 for(let i=0;i<5;i++){x.fillStyle=i<P.wl?SHIP.col:'rgba(255,255,255,.14)';x.fillRect(l+i*13,yb-6,10,7)}
 let bx2=l+72;const buf=(v,mx,col,ic)=>{if(v<=0)return;x.fillStyle=col;x.font='800 12px system-ui';x.fillText(ic,bx2,yb);x.fillStyle='rgba(255,255,255,.15)';x.fillRect(bx2+14,yb-5,26,4);x.fillStyle=col;x.fillRect(bx2+14,yb-5,26*clamp(v/mx,0,1),4);bx2+=48};
 buf(P.shieldT,12,'#35f0ff','◎');buf(P.magT,8,'#b66bff','◆');buf(P.over,6,'#ffe14a','⚡');buf(G.slowT,5,'#9d8bff','⏳');buf(P.drones,9,'#e8ecff','✦');buf(P.bubble,4,'#35f0ff','⬡');
 if(banner>0){const a=Math.min(1,banner*1.6,(2.4-banner)*4);x.globalAlpha=a;x.textAlign='center';x.font='900 '+Math.min(40,W*.09)+'px system-ui';x.fillStyle='#fff';x.shadowColor=BO||G.bossWarn>0?'#ff3d6e':'#35f0ff';x.shadowBlur=18;x.fillText(btxt,W/2,H*.36);x.shadowBlur=0;if(bsub){x.font='700 15px system-ui';x.fillStyle='rgba(232,236,255,.8)';x.fillText(bsub,W/2,H*.36+28)}x.globalAlpha=1}
 // ability button state
 const ab=$('abBtn'),pct=Math.round(P.ab/P.abMax*100);if(ab._p!==pct){ab._p=pct;ab.style.setProperty('--p',pct);const rd=pct>=100;ab.classList.toggle('ready',rd);$('abCd').textContent=rd?T.ready:Math.ceil(P.abMax-P.ab)+'s'}}

/* ================= LOOP ================= */
let last=performance.now(),fAcc=0,fN=0;
function loop(n){const raw=(n-last)/1000,dt=Math.min(1/30,Math.max(0,raw));last=n;
 if(ST==='play'||ST==='dying'){update(dt);if(raw<.5){fAcc+=raw;fN++;if(fN>=120){if(fAcc/fN>.026&&DMAX>1){DMAX=Math.max(1,DMAX-.5);rs()}fAcc=0;fN=0}}}
 else if(ST==='over'){for(const p of PT){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt}PT=PT.filter(p=>p.l>0)}
 draw();if(SCR==='scrHangar')drawHangarShip();requestAnimationFrame(loop)}

/* ================= FLOW ================= */
function startGame(){audioInit();if(COARSE)goFS();newGame();ST='play';showScreen(null);$('pauseBtn').classList.remove('hide');$('abBtn').classList.remove('hide');$('abBtn')._p=-1;$('abName').textContent=T.ab[SHIP.ab][0];$('abBtn').style.setProperty('--ac',SHIP.col);
 setMus('play');musStart();SFX.click()}
function pauseGame(){if(ST!=='play')return;ST='pause';musStop();$('hint').classList.add('hide');showScreen('scrPause')}
function resumeGame(){if(ST!=='pause')return;audioInit();if(COARSE)goFS();ST='play';showScreen(null);setMus(BO?'boss':'play');musStart();last=performance.now()}
function toMenu(){ST='menu';G=null;P=null;BO=null;E=[];B=[];EB=[];$('pauseBtn').classList.add('hide');$('abBtn').classList.add('hide');$('hint').classList.add('hide');setMus('menu');if(AC)musStart();renderMenu();showScreen('scrMenu')}
function gameOver(){ST='over';$('pauseBtn').classList.add('hide');$('abBtn').classList.add('hide');$('hint').classList.add('hide');setMus('menu');
 const M=G.M,earned=Math.floor((G.coins+Math.floor(score/100))*M.cr);S.cr+=earned;S.tut=1;
 S.st.kills+=G.kills;S.st.boss+=G.bosses;S.st.coins+=G.coins;S.st.ab+=G.ab;S.st.pu+=G.pu;S.st.games++;
 const done=[];for(const m of S.ms){const d=MPOOL.find(p=>p.id===m.id);if(!d||m.p>=d.n)continue;const v={kills:G.kills,boss:G.bosses,coins:G.coins,ability:G.ab,pickups:G.pu}[d.t];if(d.t==='wave')m.p=Math.max(m.p,G.wave);else if(d.t==='score')m.p=Math.max(m.p,score);else m.p+=v||0;if(m.p>=d.n){m.p=d.n;done.push(T.miss[d.t](d.n))}}
 const rec=S.rec[S.mode],best=rec[0]?rec[0].s:0,isRec=score>best&&score>0;rec.push({s:score,w:G.wave,n:S.nick,sh:S.sel,d:Date.now()});rec.sort((a,b)=>b.s-a.s);rec.length=Math.min(rec.length,10);save();
 $('oScore').textContent=fmt(score);$('oWave').textContent=G.wave;$('oKills').textContent=G.kills;$('oBest').textContent=fmt(Math.max(best,score));$('oCred').textContent=fmt(earned);$('newRec').classList.toggle('hide',!isRec);
 const om=$('oMiss');om.textContent='';for(const s of done){const d=document.createElement('div');d.textContent='🎯 '+T.missDone+s;om.appendChild(d)}
 const cheap=SHIPS.some((s,i)=>!S.own.includes(i)&&s.price<=S.cr);if(cheap){const d=document.createElement('div');d.textContent='🚀 '+T.newShip;om.appendChild(d)}
 if(AC)musStart();showScreen('scrOver');setTimeout(()=>{if(ST==='over')$('oRetry').focus({preventScroll:true})},50)}

/* ================= UI ================= */
let SCR='scrMenu',backTo='scrMenu';const SCRS=['scrMenu','scrHangar','scrMiss','scrRec','scrSet','scrPause','scrOver'];
function showScreen(id){SCR=id;for(const s of SCRS)$(s).classList.toggle('hide',s!==id);if(id)$(id).scrollTop=0;document.querySelectorAll('.credv').forEach(e=>e.textContent=fmt(S.cr))}
function openSub(id,from){backTo=from||SCR||'scrMenu';if(id==='scrHangar')renderHangar();if(id==='scrMiss')renderMiss();if(id==='scrRec')renderRec();if(id==='scrSet')renderSet();showScreen(id);SFX.click()}
document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>{SFX.click();if(backTo==='scrMenu')renderMenu();showScreen(backTo);if(backTo==='scrPause'||backTo==='scrOver')return;backTo='scrMenu'});
function toast(s){const t=$('toast');t.textContent=s;t.classList.remove('hide');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.add('hide'),2200)}
function applyLang(){LANG=S.set.lang==='auto'?(/^tr\b/i.test((navigator.languages&&navigator.languages[0])||navigator.language||'')?'tr':'en'):S.set.lang;T=L[LANG];de.lang=LANG;
 document.querySelectorAll('[data-t]').forEach(e=>{const v=T[e.dataset.t];if(typeof v==='string')e.textContent=v});document.querySelectorAll('[data-ta]').forEach(e=>e.setAttribute('aria-label',T[e.dataset.ta]||''));
 document.querySelectorAll('#modeSeg button,#recSeg button').forEach(b=>b.textContent=T.modes[+b.dataset.i]);$('fsBtn').textContent=T.fs;$('iosHint').textContent=T.ios;$('sNick').placeholder=T.nickPh}
function drawShipTo(cv,i,css,locked){const d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(css*d)){cv.width=Math.round(css*d);cv.height=Math.round(css*d)}const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);const k=css/56;const sp=sShipAt(i,k*d,locked);g.drawImage(sp,(cv.width-sp.width)/2,(cv.height-sp.height)/2)}
const SHC=new Map();function sShipAt(i,k,locked){const key=i+'_'+k.toFixed(2)+(locked?'l':'');let cv=SHC.get(key);if(cv)return cv;const pad=18*k;cv=document.createElement('canvas');cv.width=cv.height=Math.ceil(48*k+pad*2);const g=cv.getContext('2d');g.translate(cv.width/2,cv.height/2);const s=SHIPS[i],col=locked?'#5a6080':s.col;g.shadowColor=col;g.shadowBlur=locked?0:14*k;g.lineJoin='round';g.fillStyle=col+'26';shipPath(g,s,0,0,k);g.fill();g.lineWidth=2*k;g.strokeStyle=col;g.stroke();g.shadowBlur=0;g.lineWidth=k;g.strokeStyle=locked?'#ffffff33':'#ffffffaa';shipPath(g,s,0,0,k*.55);g.stroke();SHC.set(key,cv);return cv}
function renderMenu(){applyLang();const s=SHIPS[S.sel];drawShipTo($('mShipCv'),S.sel,64);$('mShipName').textContent=s.n[LANG==='tr'?0:1];$('mShipSub').textContent=T.weap[s.w]+' · '+T.ab[s.ab][0];
 document.querySelectorAll('#modeSeg button').forEach(b=>b.classList.toggle('on',+b.dataset.i===S.mode));
 const ready=S.ms.some(m=>{const d=MPOOL.find(p=>p.id===m.id);return d&&m.p>=d.n});$('missDot').classList.toggle('hide',!ready);
 $('fsBtn').classList.toggle('hide',!(canFS&&!STANDALONE&&!IOS&&COARSE));$('iosHint').classList.toggle('hide',!(IOS&&!STANDALONE));document.querySelectorAll('.credv').forEach(e=>e.textContent=fmt(S.cr))}
$('modeSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.mode=+b.dataset.i;save();renderMenu();SFX.click()};
$('playBtn').onclick=startGame;$('hangarBtn').onclick=()=>openSub('scrHangar','scrMenu');$('mShip').onclick=()=>openSub('scrHangar','scrMenu');$('missBtn').onclick=()=>openSub('scrMiss','scrMenu');$('recBtn').onclick=()=>openSub('scrRec','scrMenu');$('setBtn').onclick=()=>openSub('scrSet','scrMenu');
$('fsBtn').onclick=()=>{audioInit();if(isFS()){try{(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}}else goFS()};
$('pResume').onclick=resumeGame;$('pSet').onclick=()=>openSub('scrSet','scrPause');$('pRestart').onclick=()=>{musStop();startGame()};$('pMenu').onclick=toMenu;
$('oRetry').onclick=startGame;$('oMenu').onclick=toMenu;$('oHangar').onclick=()=>{toMenu();openSub('scrHangar','scrMenu')};
$('pauseBtn').onclick=pauseGame;$('abBtn').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();useAbility()});
// hangar
let hSel=0,hT=0;
function renderHangar(){hSel=S.sel;document.querySelectorAll('.tab').forEach((t,i)=>t.classList.toggle('on',i===0));$('tabShips').classList.remove('hide');$('tabUps').classList.add('hide');
 const th=$('hThumbs');if(!th.children.length)SHIPS.forEach((s,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',s.n[1]);const cv=document.createElement('canvas');b.appendChild(cv);const lk=document.createElement('span');lk.className='lk';b.appendChild(lk);b.onclick=()=>{hSel=i;renderShipInfo();SFX.click()};th.appendChild(b)});
 renderShipInfo();renderUps()}
function renderShipInfo(){const s=SHIPS[hSel],own=S.own.includes(hSel),nm=s.n[LANG==='tr'?0:1];$('hName').textContent=nm;$('hWeap').textContent=T.weap[s.w];$('hAb').textContent=T.ab[s.ab][0];$('hAbD').textContent=T.ab[s.ab][1];
 const st=$('hStats');st.textContent='';for(const [lb,v] of[[T.statHp,s.hp/6],[T.statSpd,s.spd/1.3],[T.statPow,WEAP[s.w].pow*s.dmg/1.0]]){const r=document.createElement('div');r.className='stat';const a=document.createElement('span');a.textContent=lb;const bar=document.createElement('div');bar.className='bar';const i=document.createElement('i');i.style.width=Math.round(clamp(v,.05,1)*100)+'%';bar.appendChild(i);r.append(a,bar);st.appendChild(r)}
 const btn=$('hAct');btn.disabled=false;btn.classList.remove('buy');if(own){btn.textContent=S.sel===hSel?T.selected:T.select;btn.disabled=S.sel===hSel}else{btn.textContent=T.buy+'  ◆ '+fmt(s.price);btn.classList.add('buy');btn.disabled=S.cr<s.price}
 [...$('hThumbs').children].forEach((b,i)=>{b.classList.toggle('on',i===hSel);drawShipTo(b.querySelector('canvas'),i,44,!S.own.includes(i));b.querySelector('.lk').textContent=S.own.includes(i)?(i===S.sel?'✓':''):'🔒'})}
$('hAct').onclick=()=>{const s=SHIPS[hSel];if(S.own.includes(hSel)){S.sel=hSel;save();SFX.click();renderShipInfo();return}if(S.cr<s.price){toast(T.notEnough);return}S.cr-=s.price;S.own.push(hSel);S.sel=hSel;save();SFX.buy();toast(s.n[LANG==='tr'?0:1]+' '+T.bought);renderShipInfo();showScreen('scrHangar')};
$('hPrev').onclick=()=>{hSel=(hSel+SHIPS.length-1)%SHIPS.length;renderShipInfo();SFX.click()};$('hNext').onclick=()=>{hSel=(hSel+1)%SHIPS.length;renderShipInfo();SFX.click()};
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab').forEach(o=>o.classList.toggle('on',o===t));$('tabShips').classList.toggle('hide',t.dataset.tab!=='tabShips');$('tabUps').classList.toggle('hide',t.dataset.tab!=='tabUps');SFX.click()});
function drawHangarShip(){const cv=$('hCv');if($('tabShips').classList.contains('hide'))return;hT+=1/60;const css=Math.min(innerWidth*.56,220),d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(css*d)){cv.width=cv.height=Math.round(css*d)}const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);
 const own=S.own.includes(hSel),sp=sShipAt(hSel,css/60*d,!own),bob=Math.sin(hT*2)*6*d;g.globalCompositeOperation='lighter';const col=SHIPS[hSel].col;const gr=g.createRadialGradient(cv.width/2,cv.height*.5,0,cv.width/2,cv.height*.5,cv.width*.45);gr.addColorStop(0,own?col+'30':'#ffffff10');gr.addColorStop(1,'#00000000');g.fillStyle=gr;g.fillRect(0,0,cv.width,cv.height);g.globalCompositeOperation='source-over';
 g.drawImage(sp,(cv.width-sp.width)/2,(cv.height-sp.height)/2+bob);if(!own){g.font=(30*d)+'px system-ui';g.textAlign='center';g.fillText('🔒',cv.width/2,cv.height*.92)}}
function renderUps(){const l=$('upList');l.textContent='';for(const u of UPS){const lv=S.up[u.id],mx=u.cost.length,it=document.createElement('div');it.className='item';const tx=document.createElement('div');tx.className='tx';const b=document.createElement('b');b.textContent=T.up[u.id][0];const sm=document.createElement('small');sm.textContent=T.up[u.id][1];const pp=document.createElement('div');pp.className='pips';for(let i=0;i<mx;i++){const p=document.createElement('i');if(i<lv)p.className='on';pp.appendChild(p)}tx.append(b,sm,pp);
 const bt=document.createElement('button');bt.className='chip';if(lv>=mx){bt.textContent=T.max;bt.disabled=true}else{const cost=u.cost[lv];bt.textContent='◆ '+fmt(cost);if(S.cr>=cost)bt.classList.add('gold');bt.onclick=()=>{if(S.cr<cost){toast(T.notEnough);return}S.cr-=cost;S.up[u.id]++;save();SFX.buy();renderUps();showScreen('scrHangar');$('tabShips').classList.add('hide');$('tabUps').classList.remove('hide')}}
 it.append(tx,bt);l.appendChild(it)}}
// missions
function renderMiss(){const l=$('missList');l.textContent='';for(const m of S.ms){const d=MPOOL.find(p=>p.id===m.id);if(!d)continue;const it=document.createElement('div');it.className='item';const tx=document.createElement('div');tx.className='tx';const b=document.createElement('b');b.textContent=T.miss[d.t](d.n);const sm=document.createElement('small');sm.textContent=fmt(Math.min(m.p,d.n))+' / '+fmt(d.n)+'   ·   ◆ '+fmt(d.rw);const pg=document.createElement('div');pg.className='prog';const pi=document.createElement('i');pi.style.width=Math.round(Math.min(1,m.p/d.n)*100)+'%';pg.appendChild(pi);tx.append(b,sm,pg);
 const bt=document.createElement('button');bt.className='chip';bt.textContent=T.claim;if(m.p>=d.n){bt.classList.add('gold');bt.onclick=()=>{S.cr+=d.rw;S.ms=S.ms.filter(o=>o!==m);fillMissions();save();SFX.buy();toast('◆ +'+fmt(d.rw));renderMiss();showScreen('scrMiss')}}else bt.disabled=true;it.append(tx,bt);l.appendChild(it)}
 const sg=$('statList');sg.textContent='';for(const [k,v] of[[T.stK,S.st.kills],[T.stB,S.st.boss],[T.stG,S.st.games],[T.stC,S.st.coins]]){const d=document.createElement('div');d.textContent=k;const b=document.createElement('b');b.textContent=fmt(v);d.appendChild(b);sg.appendChild(d)}}
// records
let recMode=1;function renderRec(){recMode=S.mode;drawRec()}
function drawRec(){document.querySelectorAll('#recSeg button').forEach(b=>b.classList.toggle('on',+b.dataset.i===recMode));const l=$('recList');l.textContent='';const r=S.rec[recMode];if(!r.length){const li=document.createElement('li');li.textContent=T.noRec;li.className='empty';l.appendChild(li);return}
 r.forEach((e,i)=>{const li=document.createElement('li');const n=document.createElement('span');n.className='n';n.textContent=i+1;const nm=document.createElement('span');nm.textContent=e.n||T.nickPh;const sm=document.createElement('small');sm.textContent=SHIPS[e.sh].n[LANG==='tr'?0:1]+' · '+T.wave+' '+e.w+(e.d?' · '+new Date(e.d).toLocaleDateString(LANG):'');nm.appendChild(sm);const sc=document.createElement('span');sc.className='sc';sc.textContent=fmt(e.s);li.append(n,nm,sc);l.appendChild(li)})}
$('recSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;recMode=+b.dataset.i;drawRec();SFX.click()};
// settings
function renderSet(){$('sMusic').value=S.set.music;$('sSfx').value=S.set.sfx;$('sCtl').textContent=T.ctl[S.set.ctl];$('sSens').textContent=T.sensL[S.set.sens];$('sVib').textContent=S.set.vib?T.on:T.off;$('sFx').textContent=T.fx[S.set.fx];$('sLang').textContent=T.langs[S.set.lang];$('sNick').value=S.nick;$('sReset').textContent=T.reset;$('sReset')._c=0}
$('sMusic').oninput=e=>{S.set.music=int(e.target.value,0,100,55);audioInit();applyVol();save()};$('sSfx').oninput=e=>{S.set.sfx=int(e.target.value,0,100,80);audioInit();applyVol();save()};$('sSfx').onchange=()=>SFX.pick();
$('sCtl').onclick=()=>{S.set.ctl^=1;save();renderSet();SFX.click()};$('sSens').onclick=()=>{S.set.sens=(S.set.sens+1)%3;save();renderSet();SFX.click()};$('sVib').onclick=()=>{S.set.vib^=1;save();renderSet();vib(40)};$('sFx').onclick=()=>{S.set.fx^=1;save();renderSet();SFX.click()};
$('sLang').onclick=()=>{const o=['auto','tr','en'];S.set.lang=o[(o.indexOf(S.set.lang)+1)%3];save();applyLang();renderSet();SFX.click()};
$('sNick').oninput=e=>{const v=cleanNick(e.target.value);if(v!==e.target.value)e.target.value=v;S.nick=v;save()};$('sNick').onkeydown=e=>{if(e.key==='Enter')e.target.blur();e.stopPropagation()};
$('sReset').onclick=e=>{const b=e.currentTarget;if(!b._c){b._c=1;b.textContent=T.resetConfirm;setTimeout(()=>{b._c=0;b.textContent=T.reset},3000);return}const keep=S.set;S=defSave();S.set=keep;S.mig=1;fillMissions();save();toast(T.resetDone);renderSet();SFX.click()};

/* ================= INPUT ================= */
function onDown(e){audioInit();if(ST!=='play')return;ptr.down=true;ptr.id=e.pointerId;ptr.lx=e.clientX;ptr.ly=e.clientY;ptr.type=e.pointerType;if(e.pointerType!=='mouse'&&S.set.ctl===1){P.tx=e.clientX;P.ty=e.clientY-70}}
function onMove(e){if(ST!=='play'||!P)return;if(e.pointerType==='mouse'){P.tx=e.clientX;P.ty=e.clientY;return}if(!ptr.down||e.pointerId!==ptr.id)return;
 if(S.set.ctl===1){P.tx=e.clientX;P.ty=e.clientY-70}else{const k=[1,1.35,1.75][S.set.sens];P.tx+=(e.clientX-ptr.lx)*k;P.ty+=(e.clientY-ptr.ly)*k;P.tx=clamp(P.tx,16,W-16);P.ty=clamp(P.ty,70,H-26)}ptr.lx=e.clientX;ptr.ly=e.clientY}
function onUp(e){if(e.pointerId===ptr.id)ptr.down=false}
c.addEventListener('pointerdown',onDown);c.addEventListener('pointermove',onMove);addEventListener('pointerup',onUp);addEventListener('pointercancel',onUp);c.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(e.target&&e.target.tagName==='INPUT')return;const k=String(e.key).toLowerCase();keys[k]=1;audioInit();
 if(k===' '){e.preventDefault();if(e.repeat)return;if(ST==='play')useAbility();else if(SCR==='scrMenu'||SCR==='scrOver')startGame();else if(ST==='pause')resumeGame();return}
 if(k==='enter'&&!e.repeat&&(SCR==='scrMenu'||SCR==='scrOver')&&document.activeElement===document.body){e.preventDefault();startGame();return}
 if(k==='p'||k==='escape'){if(ST==='play')pauseGame();else if(ST==='pause'&&SCR==='scrPause')resumeGame();else if(SCR&&SCR!=='scrMenu'&&SCR!=='scrPause'&&SCR!=='scrOver'){const b=$(SCR).querySelector('[data-back]');if(b)b.click()}}
 if(k==='m'){S.set.music=S.set.music?0:55;save();applyVol();toast(T.music+': '+(S.set.music?T.on:T.off))}});
addEventListener('keyup',e=>{keys[String(e.key).toLowerCase()]=0});
addEventListener('blur',()=>{for(const k in keys)keys[k]=0;ptr.down=false;if(COARSE)pauseGame()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pauseGame();if(AC&&AC.state==='running')AC.suspend().catch(()=>{})}else if(AC&&ST!=='play')AC.resume().catch(()=>{})});
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>{setTimeout(rs,120);if(!isFS()&&COARSE&&!STANDALONE)pauseGame()}));
addEventListener('resize',rs);addEventListener('orientationchange',()=>setTimeout(rs,250));if(window.visualViewport)visualViewport.addEventListener('resize',rs);
document.addEventListener('pointerdown',()=>audioInit(),{once:false,passive:true});

/* ================= START ================= */
rs();applyLang();renderMenu();showScreen('scrMenu');setMus('menu');MU.want=true;requestAnimationFrame(loop);

'use strict';
/* Ortak yardımcılar, soru bankası, oyuncu kaydı */
const $=s=>document.querySelector(s);
const ikon=k=>`<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">${IKON[k]||''}</svg>`;
const kac=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const sayi=n=>Math.round(n).toLocaleString('tr-TR'),tl=n=>sayi(n)+' ₺';
const rnd=n=>Math.floor(Math.random()*n);
const karis=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const KAT={genel:'Genel kültür',turkce:'Deyim ve kelime',tarih:'Tarih',cografya:'Coğrafya',turkiye:'Türkiye',dunya:'Dünya',bilim:'Bilim',matematik:'Matematik',teknoloji:'Teknoloji',spor:'Spor',futbol:'Futbol',sinema:'Sinema',dizi:'Diziler',muzik:'Müzik',hayvan:'Hayvanlar',doga:'Doğa',uzay:'Uzay',astronomi:'Astronomi',edebiyat:'Edebiyat',oyun:'Video oyunları',otomobil:'Otomobiller',mitoloji:'Mitoloji',sanat:'Sanat',yemek:'Yemek kültürü',vucut:'İnsan vücudu',bulus:'Buluşlar'};
const KATAD=k=>k==='karisik'?'Karışık':k==='gorsel'?'Görsel sorular':KAT[k];
const ZOR=['','Kolay','Orta','Zor','Çok zor'];

/* ---- Sorular ---- */
const SORU=[];
{let k,z;for(const l of SORU_METNI.trim().split('\n')){if(l[0]==='#'){[k,z]=l.slice(1).split(' ');continue}const p=l.split('|');if(p.length>=5&&KAT[k])SORU.push({k,z:+z,s:p[0],d:p[1],y:p.slice(2,5),a:p[5]||''})}
 // Haritadan ülke bulma: yanlış şıklar aynı bölgeden seçilir
 for(const c in HARITA.ulke){const u=HARITA.ulke[c],b=HARITA.bolge.find(x=>x.includes(c));SORU.push({k:'cografya',z:u.z,s:'Haritada işaretli ülke hangisidir?',d:u.ad,h:c,havuz:b.filter(x=>x!==c).map(x=>HARITA.ulke[x].ad)})}
 for(const c in BAYRAK)SORU.push({k:'dunya',z:BAYRAK[c].z,s:'Bu bayrak hangi ülkeye aittir?',d:BAYRAK[c].ad,b:c,havuz:Object.keys(BAYRAK).filter(x=>x!==c).map(x=>BAYRAK[x].ad)})}
for(const q of SORU)q.id=q.h?'h_'+q.h:q.b?'b_'+q.b:q.k+'_'+q.s+(q.s.startsWith('Doğru yazılmış')?'|'+q.d:'');
const uyar=(q,k)=>k==='karisik'||(k==='gorsel'?!!(q.h||q.b):q.k===k);
/* Görülmemiş soruyu, yoksa en uzun süre önce görüleni getirir */
function soruSec(kat,z,kullan){
 const u=SORU.filter(q=>uyar(q,kat)&&(!z||q.z===z)&&!kullan.has(q.id));if(!u.length)return null;
 const g=new Map(K.gor.map((id,i)=>[id,i]));let y=u.filter(q=>!g.has(q.id));
 if(!y.length)y=u.sort((a,b)=>g.get(a.id)-g.get(b.id)).slice(0,3);
 if(kat==='karisik'){const gs=y.filter(q=>q.h||q.b),yz=y.filter(q=>!q.h&&!q.b);y=gs.length&&(!yz.length||Math.random()<.15)?gs:yz} // karışıkta yaklaşık her 7 sorudan biri görselli
 const q=y[rnd(y.length)];kullan.add(q.id);K.gor=K.gor.filter(i=>i!==q.id).concat(q.id).slice(-1500);kaydet();return q}
const siklar=q=>karis([q.d,...(q.havuz?karis(q.havuz).slice(0,3):q.y)]);
function gorsel(q){
 if(q.b)return `<div class="gorsel"><img src="${BAYRAK[q.b].svg}" alt="Sorulan bayrak"></div>`;
 if(q.h){const u=HARITA.ulke[q.h],[x0,y0,x1,y1]=u.k,c=[(x0+x1)/2,(y0+y1)/2];let h=Math.max((y1-y0)*1.9,(x1-x0)*1.9/1.5,230),w=h*1.5;
  return `<div class="gorsel"><svg viewBox="${c[0]-w/2} ${c[1]-h/2} ${w} ${h}" role="img" aria-label="Bir ülkesi işaretli harita"><g fill="#2f4d63" stroke="#0a2036" stroke-width="${h/320}">${HARITA.yol.map((d,i)=>i===u.i?'':`<path d="${d}"/>`).join('')}<path d="${HARITA.yol[u.i]}" fill="#f0b94a" stroke="#fff3d0" stroke-width="${h/160}"/></g></svg></div>`}
 return ''}

/* ---- Oyuncu kaydı (bu tarayıcıda) ---- */
const ANAHTAR='quizarena2';
const BOS={ad:'Yarışmacı',av:'compass',cer:0,xp:0,dogru:0,yanlis:0,oyun:0,kazan:0,enPara:0,enPuan:0,enSeri:0,gor:[],roz:[],kat:{},gecmis:[],son:{kat:'karisik',zor:0,adet:10},kimlik:null,ayar:{muzik:true,efekt:true,ses:70,anim:true}};
let K=structuredClone(BOS);
try{const o=JSON.parse(localStorage.getItem(ANAHTAR));if(o&&typeof o==='object'){
 for(const k of['xp','dogru','yanlis','oyun','kazan','enPara','enPuan','enSeri','cer'])if(Number.isFinite(o[k])&&o[k]>=0)K[k]=Math.floor(o[k]);
 if(typeof o.ad==='string'&&o.ad.trim())K.ad=o.ad.slice(0,16);if(typeof o.av==='string'&&IKON[o.av])K.av=o.av;
 for(const k of['gor','roz'])if(Array.isArray(o[k]))K[k]=o[k].filter(x=>typeof x==='string').slice(-1500);
 if(Array.isArray(o.gecmis))K.gecmis=o.gecmis.filter(x=>x&&Number.isFinite(x.t)&&Number.isFinite(x.p)&&['kasa','hizli'].includes(x.m)&&typeof KATAD(x.k)==='string').slice(-300);
 for(const k in KAT){const v=o.kat?.[k];if(Array.isArray(v)&&v.every(Number.isFinite))K.kat[k]=[v[0]|0,v[1]|0]}
 if(o.son&&KATAD(o.son.kat))K.son={kat:o.son.kat,zor:[0,1,2,3,4].includes(o.son.zor)?o.son.zor:0,adet:[10,15,20].includes(o.son.adet)?o.son.adet:10};
 const y=o.kimlik;if(y&&['id','gizli','kod'].every(k=>typeof y[k]==='string'&&y[k].length<90))K.kimlik={id:y.id,gizli:y.gizli,kod:y.kod};
 for(const k in K.ayar)if(typeof o.ayar?.[k]===typeof K.ayar[k])K.ayar[k]=o.ayar[k];K.ayar.ses=Math.max(0,Math.min(100,K.ayar.ses))}}catch{}
const kaydet=()=>{try{localStorage.setItem(ANAHTAR,JSON.stringify(K))}catch{}};
const sevXp=s=>60*(s-1)*s; // s. seviyenin başladığı deneyim puanı
const seviye=()=>{let s=1;while(sevXp(s+1)<=K.xp)s++;return s};
const AVATAR=[['compass',1],['brain',1],['feather',1],['flame',2],['anchor',3],['rocket',4],['swords',6],['gem',8],['shield',10],['crown',15]];
const CERCEVE=[['#8b97b3','Çelik',1],['#cf8a55','Bronz',3],['#dfe6f2','Gümüş',6],['#f0b94a','Altın',10],['#49e0d2','Elmas',15]];
const avatar=()=>`<span class="avatar" style="--c:${(CERCEVE[K.cer]||CERCEVE[0])[0]}">${ikon(K.av)}</span>`;
const ROZET=[
 ['ilk','play','İlk adım','İlk yarışmanı bitir',()=>K.oyun>=1],['on','target','Isındın','10 yarışma bitir',()=>K.oyun>=10],
 ['guven1','shield','Sağlam zemin','Büyük Kasa’da ilk barajı geç',o=>o.m==='kasa'&&o.b>=5],['guven2','lock','Yüksek güvenlik','Büyük Kasa’da ikinci barajı geç',o=>o.m==='kasa'&&o.b>=10],
 ['kasa','vault','Kasa açıldı','Büyük ödülü kazan',o=>o.m==='kasa'&&o.b===15],['saf','gem','Yardımsız','Joker kullanmadan ikinci barajı geç',o=>o.m==='kasa'&&o.b>=10&&!o.j],
 ['seri5','flame','Alev aldın','Üst üste 5 doğru yap',o=>o.seri>=5],['seri10','zap','Durdurulamaz','Üst üste 10 doğru yap',o=>o.seri>=10],
 ['kusursuz','star','Kusursuz','Hızlı Arena’da hiç yanlış yapma',o=>o.m==='hizli'&&o.d===o.n],['yuz','brain','Bilge','Toplam 100 doğru cevap ver',()=>K.dogru>=100],
 ['gezgin','map','Çok yönlü','10 farklı kategoride doğru yap',()=>Object.values(K.kat).filter(v=>v[0]).length>=10],['sev10','crown','Usta','10. seviyeye ulaş',()=>seviye()>=10]];
function cevapYaz(q,ok){K[ok?'dogru':'yanlis']++;const v=K.kat[q.k]??=[0,0];v[ok?0:1]++;if(ok)K.xp+=q.z*10;kaydet()}
/* Yarışma sonu: deneyim, rekor, rozet. Yeni rozetleri döndürür */
function sonucYaz(o){const es=o.s0;K.oyun++;if(o.kazandi)K.kazan++;K.xp+=o.m==='kasa'?o.b*8:o.d*4;if(o.m==='kasa')K.enPara=Math.max(K.enPara,o.p);else K.enPuan=Math.max(K.enPuan,o.p);K.enSeri=Math.max(K.enSeri,o.seri);
 K.gecmis=K.gecmis.concat({t:Date.now(),m:o.m,k:o.k,p:o.p}).slice(-300);
 const y=ROZET.filter(r=>!K.roz.includes(r[0])&&r[4](o));K.roz.push(...y.map(r=>r[0]));kaydet();
 const sv=seviye(),h=()=>{if(y.length)bildir('medal',y.length===1?`Yeni rozet: ${y[0][2]}`:`${y.length} yeni rozet: ${y.slice(0,3).map(r=>r[2]).join(', ')}${y.length>3?' ve diğerleri':''}`);if(sv>es)bildir('star',`Seviye ${sv} oldun`)};o.m==='kasa'&&o.p?setTimeout(()=>{if($('#cek'))h()},o.kazandi?5200:3600):h()}
function bildir(i,m){const e=document.createElement('div');e.innerHTML=ikon(i);e.append(m);$('#bildirim').append(e);setTimeout(()=>e.remove(),4200)}

/* ---- Ekran, pencere, sayaç ---- */
const EKRAN={},ARENA=['arena','duello','online','oda','turnuva','turnuvaOyun'];
const isik=r=>{const e=$('#renk');e.className='';void e.offsetWidth;e.className=r};
let kapat=null,tus=null;
function ac(ad,...v){kapat?.();kapat=null;tus=null;pencereKapat();$('#cek')?.remove();isik('');$('#sahne').classList.remove('acik');document.body.style.removeProperty('--yakin');document.body.dataset.ekran=ad==='menu'?'menu':['kasa','arena','oda','turnuvaOyun'].includes(ad)?'yaris':'alt';document.body.dataset.mod=ARENA.includes(ad)?'arena':'kasa';
 if(ARENA.includes(ad))$('#bgArena').src='arena.webp';if(ad==='kasa')$('#bgAcik').src='acik.webp';$('#bildirim').innerHTML='';Muzik.dur();if(ad==='menu')Muzik.menu();scrollTo(0,0);EKRAN[ad](...v)}
const ciz=h=>{$('#app').innerHTML=h};
let pencereEsc=null;
function pencere(h,esc){const u=$('#ust');u.innerHTML=`<div class="kutu" role="dialog" aria-modal="true">${h}</div>`;u.hidden=false;$('#app').inert=true;pencereEsc=esc||null;u.querySelector('button')?.focus()}
function pencereKapat(){$('#ust').hidden=true;$('#ust').innerHTML='';$('#app').inert=false;pencereEsc=null}
const pencereAcik=()=>!$('#ust').hidden;
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(pencereAcik()){if(e.key==='Escape'&&pencereEsc)pencereEsc();if(e.key==='Tab'){const b=[...$('#ust').querySelectorAll('button')];if(b.length){e.preventDefault();b[(b.indexOf(document.activeElement)+(e.shiftKey?-1:1)+b.length)%b.length].focus()}}return}if(!e.repeat&&!/INPUT|SELECT/.test(e.target.tagName))tus?.(e)});
class Sayac{constructor(sn,ciz,bit){this.top=this.kal=sn;this.ciz=ciz;this.bit=bit;this.dur=false;this.son=performance.now();this.f=0;const d=t=>{const g=Math.max(0,Math.min(1,(t-this.son)/1000));this.son=t;if(!this.dur&&!document.hidden&&!pencereAcik())this.kal-=g;if(this.kal<=0){this.kal=0;this.ciz(0,0);this.f=0;this.bit();return}this.ciz(this.kal,Math.min(1,this.kal/this.top));this.f=requestAnimationFrame(d)};this.f=requestAnimationFrame(d)}
 ekle(s){this.kal+=s;this.top=Math.max(this.top,this.kal)}bitir(){cancelAnimationFrame(this.f);this.f=0}}
const saatHTML=n=>`<div class="saat"><span>${n}</span><div><i></i></div><b role="timer"></b></div>`;
function saatCiz(){let o=-1;return(k,p)=>{const s=$('.saat');if(!s)return;const n=Math.ceil(k);s.querySelector('i').style.transform=`scaleX(${p})`;if(n!==o){o=n;s.querySelector('b').textContent=n;s.classList.toggle('son',n<=5);if(n<=5&&n>0)Ses.tik(n)}}}

'use strict';
/* Hızlı Arena: hız puanlı seri sorular; tek kişi ya da aynı ekranda iki kişi */
let R=null;const RSURE=20,TUS=['qwas','uijk'],RENK=['#ff7a45','#2fd3c4'];
EKRAN.arena=o=>{R={...o,n:0,kul:new Set,p:Array.from({length:o.kisi},()=>({puan:0,seri:0,enSeri:0,d:0,sec:-1,kal:0,ek:0})),dur:'',sy:null,z:[],s0:seviye()};
 // kategoride yeterli soru yoksa sayı kısalır
 R.adet=Math.min(o.adet,SORU.filter(q=>uyar(q,o.kat)&&(!o.zor||q.z===o.zor)).length);
 const r=R;kapat=()=>{r.sy?.bitir();r.z.forEach(clearTimeout);R=null};Muzik.arena();rSoru()};
const rs=(ms,f)=>{const r=R;r.z.push(setTimeout(()=>{if(R===r)f()},ms))};
function rSoru(){const zz=R.zor||Math.min(4,1+Math.floor(R.n/R.adet*3.6));R.q=soruSec(R.kat,zz,R.kul)||soruSec(R.kat,R.zor,R.kul)||soruSec('karisik',0,R.kul);R.sik=siklar(R.q);R.n++;R.dur='soru';for(const p of R.p){p.sec=-1;p.ek=0}
 const iki=R.kisi===2;ciz(`<main class="oyun arena ${iki?'iki2':''}"><div class="ahud"><div><small>Soru ${R.n}/${R.adet} · ${KAT[R.q.k]}</small>${iki?'':`<div class="r" id="pp">${sayi(R.p[0].puan)} puan</div>`}</div><div class="sec">${!iki&&R.p[0].seri>1?`<span class="seri">${ikon('flame')}${R.p[0].seri} seri</span>`:''}<button class="dugme" id="cik" aria-label="Yarıştan çık">${ikon('exit')}</button></div></div>
<div class="ust ${R.q.h||R.q.b?'g':''}"><div>${gorsel(R.q)}</div><div class="soru" id="soru" tabindex="-1"></div></div>${saatHTML(ZOR[R.q.z])}
<div><div class="sik" id="sik">${R.sik.map((m,i)=>`<button data-i="${i}" ${iki?'disabled':''}><b>${'ABCD'[i]}</b><span>${kac(m)}</span></button>`).join('')}</div>
${iki?`<div class="duel" style="margin-top:12px">${R.p.map((p,k)=>`<section><h3 style="color:${RENK[k]}"><span>${k+1}. oyuncu</span><span>${sayi(p.puan)}</span></h3><div class="pad" data-o="${k}">${[0,1,2,3].map(i=>`<button data-i="${i}" aria-label="${k+1}. oyuncu ${'ABCD'[i]}">${'ABCD'[i]}<small>${TUS[k][i].toUpperCase()} tuşu</small></button>`).join('')}</div></section>`).join('')}</div>`:''}</div></main>`);
 $('#soru').textContent=R.q.s;$('#cik').onclick=rCik;
 if(iki)document.querySelectorAll('.pad').forEach(d=>d.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b)rCevap(+d.dataset.o,+b.dataset.i)}));else $('#sik').onclick=e=>{const b=e.target.closest('button');if(b)rCevap(0,+b.dataset.i)};
 tus=e=>{if(e.key==='Escape')return rCik();if(e.key.length!==1)return;const c=e.key==='ı'||e.key==='I'||e.key==='İ'?'i':e.key.toLowerCase();if(iki)TUS.forEach((t,k)=>{const i=t.indexOf(c);if(i>=0)rCevap(k,i)});else{const i='1234'.includes(c)?+c-1:'abcd'.indexOf(c);if(i>=0)rCevap(0,i)}};
 Ses.soru();R.sy=new Sayac(RSURE,saatCiz(),rAc);$('#soru').focus({preventScroll:true})}
function rCevap(k,i){const p=R?.p[k];if(!p||R.dur!=='soru'||p.sec>=0||pencereAcik())return;p.sec=i;p.kal=R.sy.kal;Ses.kilit();
 if(R.kisi===1){const e=[...$('#sik').children];e.forEach((x,j)=>{x.disabled=true;x.classList.add(j===i?'sec1':'soluk')})}else document.querySelector(`[data-o="${k}"]`).classList.add('kilit');
 if(R.p.every(x=>x.sec>=0)){R.dur='kilit';R.sy.bitir();rs(450,rAc)}}
/* Doğru cevap 500 + hıza göre en çok 500; üst üste doğrular en çok 300 ek puan */
const rPuan=(kal,seri)=>500+Math.round(500*kal/RSURE)+Math.min(300,(seri-1)*60);
function rAc(){R.sy.bitir();R.dur='ac';const d=R.sik.indexOf(R.q.d);let ok=false;
 R.p.forEach((p,k)=>{if(p.sec===d){p.seri++;p.enSeri=Math.max(p.enSeri,p.seri);p.d++;p.ek=rPuan(p.kal,p.seri);p.puan+=p.ek;ok=true}else p.seri=0;if(k===0&&R.kisi===1)cevapYaz(R.q,p.sec===d)});
 [...$('#sik').children].forEach((e,i)=>{e.disabled=true;e.classList.remove('sec1','soluk');if(i===d)e.classList.add('dogru');else if(R.p.some(p=>p.sec===i))e.classList.add('yanlis');else e.classList.add('soluk')});
 ok?Ses.dogru():Ses.yanlis();if(R.kisi===1)isik(ok?'yesil':'kirmizi');if(R.kisi===1)$('#pp').textContent=`${sayi(R.p[0].puan)} puan${R.p[0].ek?`  +${sayi(R.p[0].ek)}`:''}`;
 rs(1700,()=>R.kisi===2?rTablo():R.n>=R.adet?rBitir():rSoru())}
const tablo=()=>{const mx=Math.max(1,...R.p.map(p=>p.puan));return `<div class="puanlar">${R.p.map((p,k)=>({p,k})).sort((a,b)=>b.p.puan-a.p.puan).map(({p,k})=>`<div style="--c:${RENK[k]};--g:${p.puan/mx*100}%"><span>${k+1}. oyuncu</span><span>${sayi(p.puan)}${p.ek?` (+${sayi(p.ek)})`:''}</span><i></i></div>`).join('')}</div>`};
function rTablo(){if(R.n>=R.adet)return rBitir();pencere(`<h2>Puan durumu</h2><p>Soru ${R.n}/${R.adet}</p>${tablo()}`);rs(2300,()=>{pencereKapat();rSoru()})}
function rCik(){if(!R||R.dur!=='soru')return;pencere(`<h2>Yarıştan çıkılsın mı?</h2><p>Bu yarışın puanı kaydedilmez.</p><div class="sira2"><button class="dugme ana" id="d">Devam et</button><button class="dugme" id="c">Çık</button></div>`,pencereKapat);$('#d').onclick=pencereKapat;$('#c').onclick=()=>ac('menu')}
function rBitir(){R.dur='son';Muzik.dur();const o={kat:R.kat,zor:R.zor,adet:R.adet,kisi:R.kisi},p=R.p[0];let h;
 if(R.kisi===1){const r=p.puan>K.enPuan,iyi=p.d/R.adet>=.7;sonucYaz({m:'hizli',k:R.kat,p:p.puan,d:p.d,n:R.adet,seri:p.enSeri,kazandi:iyi,s0:R.s0});h=`<h2>${p.d===R.adet?'Kusursuz yarış!':iyi?'Harika yarış!':'Yarış bitti'}</h2><div class="dev">${sayi(p.puan)}</div><ul><li>${p.d}/${R.adet} doğru · En uzun seri ${p.enSeri}</li>${r?'<li>Yeni puan rekorun!</li>':''}</ul>`;iyi?Ses.kazan():Ses.dogru()}
 else{const[a,b]=R.p;R.p.forEach(x=>x.ek=0);h=`<h2>${a.puan===b.puan?'Berabere!':`${a.puan>b.puan?1:2}. oyuncu kazandı!`}</h2>${tablo()}<p>Doğrular: ${a.d} – ${b.d}</p>`;Ses.kazan()}
 pencere(h+`<div class="sira2"><button class="dugme ana" id="t">Tekrar yarış</button><button class="dugme" id="a">Ana menü</button></div>`);$('#t').onclick=()=>ac('arena',o);$('#a').onclick=()=>ac('menu')}

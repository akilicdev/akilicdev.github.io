'use strict';
/* Büyük Kasa: para merdiveni */
const PARA=[1000,2000,3000,5000,10000,20000,30000,50000,100000,200000,400000,750000,1500000,3000000,5000000],GUVEN=[5,10],KSURE=[0,45,45,60,75];
const HIZLI=5; // ilk 5 soruda cevap hemen açıklanır, sonra gerilim başlar
const BEKLE=b=>b<HIZLI?350:b<8?2200:b<12?3200:b<14?4200:5500;
const UZMAN=[['Selin','tarih ve edebiyat',['turkce','tarih','edebiyat','sanat','mitoloji','sinema','dizi','muzik']],['Kerem','bilim ve teknoloji',['bilim','matematik','teknoloji','uzay','astronomi','vucut','bulus','doga','hayvan','oyun']],['Derya','dünya ve spor',['cografya','turkiye','dunya','spor','futbol','yemek','otomobil','genel']]];
let G=null; // süren yarışma
EKRAN.kasa=kat=>{G={kat,b:0,kul:new Set,sil:[],jok:{yari:1,seyirci:1,telefon:1,ikinci:1},sec:-1,hak:false,seri:0,s0:seviye(),dur:'soru',sy:null,z:[]};
 ciz(`<main class="oyun kasa"><div class="hud"><div class="para"><small id="kd"></small><b id="kp"></b></div><div class="jok" role="group" aria-label="Jokerler">${[['yari','half','Yarı yarıya'],['seyirci','crowd','Seyirci'],['telefon','phone','Telefon'],['ikinci','shield','İkinci hak']].map(j=>`<button data-j="${j[0]}">${ikon(j[1])}${j[2]}</button>`).join('')}</div></div>
<ol class="mer" aria-label="Para merdiveni">${PARA.map((p,i)=>`<li class="${GUVEN.includes(i+1)||i===14?'g':''}"><span>${i+1}</span><span>${tl(p)}</span></li>`).join('')}</ol><div class="orta" id="orta"></div>
<div class="alan">${saatHTML('')}<div class="soru" id="soru" tabindex="-1"></div><div class="sik" id="sik"></div><div class="eylem"><button class="dugme" id="cekil">${ikon('exit')}Çekil</button><button class="dugme ana" id="kilit" disabled>${ikon('lock')}Son kararım</button></div></div></main>`);
 const g=G;kapat=()=>{document.body.classList.remove('gergin');$('#app').inert=false;g.sy?.bitir();g.z.forEach(clearTimeout);G=null};
 $('.jok').onclick=e=>{const b=e.target.closest('[data-j]');if(b&&!b.disabled)joker(b.dataset.j)};
 $('#sik').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const i=+b.dataset.i;if(i===G.sec&&performance.now()-G.secT>120)kKilit();else kSec(i)};$('#kilit').onclick=kKilit;$('#cekil').onclick=kCekil;
 tus=e=>{const i='1234'.indexOf(e.key)>=0&&e.key.length===1?+e.key-1:'abcd'.indexOf(e.key.toLowerCase());if(i>=0&&e.key.length===1){if(i===G.sec)kKilit();else kSec(i)}else if(e.key==='Enter'&&e.target.tagName!=='BUTTON')kKilit();else if(e.key==='Escape')kCekil()};
 kSoru()};
const sonra=(ms,f)=>{const g=G;g.z.push(setTimeout(()=>{if(G===g)f()},ms))};
const garanti=()=>GUVEN.reduce((a,x)=>x<=G.b?PARA[x-1]:a,0),kazanc=()=>G.b?PARA[G.b-1]:0;
function kHud(){const s=G.dur==='soru';$('#kd').textContent=`${KATAD(G.kat)} · Garanti ${tl(garanti())}`;$('#kp').textContent=tl(kazanc());
 document.querySelectorAll('.mer li').forEach((e,i)=>{e.classList.toggle('gec',i<G.b);e.classList.toggle('simdi',i===G.b)});
 document.querySelectorAll('[data-j]').forEach(b=>{const v=G.jok[b.dataset.j];b.disabled=!v||!s;b.classList.toggle('bitti',!v&&!(b.dataset.j==='ikinci'&&G.hak));b.classList.toggle('aktif',b.dataset.j==='ikinci'&&G.hak)});
 $('#cekil').disabled=!s;$('#kilit').disabled=!s||G.sec<0}
function kSoru(){const z=Math.min(4,Math.floor(G.b/4)+1);G.q=soruSec(G.kat,z,G.kul)||soruSec('karisik',z,G.kul);G.sik=siklar(G.q);G.sil=[];G.sec=-1;G.hak=false;G.dur='soru';
 $('#soru').textContent=G.q.s;$('.saat span').textContent=`Soru ${G.b+1}/15 · ${ZOR[G.q.z]}`;$('#orta').innerHTML=gorsel(G.q);
 $('#sik').innerHTML=G.sik.map((m,i)=>`<button data-i="${i}"><b>${'ABCD'[i]}</b><span>${kac(m)}</span></button>`).join('');document.body.style.setProperty('--yakin',1.02+G.b*.014);
 isik('');kHud();if(G.b)Ses.soru();else{Ses.soru()}Muzik.kasa(G.b);G.sy?.bitir();G.sy=new Sayac(KSURE[G.q.z],saatCiz(),()=>kYanlis('sure'));$('#soru').focus({preventScroll:true})}
const kb=()=>[...$('#sik').children];
function kSec(i){if(G?.dur!=='soru'||G.sil.includes(i))return;G.sec=i;G.secT=performance.now();kb().forEach((e,j)=>{e.classList.toggle('sec1',j===i);});Ses.sec();kHud()}
function kKilit(){if(G?.dur!=='soru'||G.sec<0)return;G.dur='kilit';G.sy.dur=true;kHud();const e=kb();e.forEach(x=>x.disabled=true);e[G.sec].classList.replace('sec1','kilitli');const ms=BEKLE(G.b);if(G.b>=HIZLI){Ses.kilit();Muzik.dur();isik('turuncu');document.body.classList.add('gergin');sonra(250,()=>Ses.gerilim(ms/1000-.25))}
 sonra(ms,()=>{document.body.classList.remove('gergin');const ok=G.sik[G.sec]===G.q.d;e[G.sec].classList.remove('kilitli','sec1');
  if(ok){e[G.sec].classList.add('dogru');G.sy.bitir();cevapYaz(G.q,true);G.b++;G.seri++;Ses.dogru(G.b);isik('yesil');if(GUVEN.includes(G.b))Ses.alkis(1.6);aciklama();kHud();if(GUVEN.includes(G.b))$('#orta').innerHTML=`<div class="panel" role="status"><h3>Barajı geçtin</h3><p>${tl(PARA[G.b-1])} artık garanti.</p></div>`;sonra(G.q.a?3200:GUVEN.includes(G.b)?2600:G.b<=HIZLI?1300:2300,()=>G.b===15?kBitir('kupa'):kSoru())}
  else if(G.hak){e[G.sec].classList.add('yok');G.sil.push(G.sec);G.sec=-1;G.hak=false;G.dur='soru';G.sy.dur=false;isik('kirmizi');Muzik.kasa(G.b);e.forEach((x,i)=>x.disabled=G.sil.includes(i));Ses.yanlis();kHud();$('#orta').innerHTML=gorsel(G.q)||`<div class="panel"><h3>Yanlış, ama ikinci hakkın var</h3><p>Bir cevap daha verebilirsin.</p></div>`}
  else kYanlis('yanlis')})}
const aciklama=()=>{if(G.q.a)$('#orta').innerHTML=`<div class="panel"><p>${kac(G.q.a)}</p></div>`};
function kYanlis(n){G.dur='bitti';G.sy.bitir();kHud();kb().forEach((x,i)=>{x.disabled=true;x.classList.remove('sec1','kilitli');if(G.sik[i]===G.q.d)x.classList.add('dogru');else if(i===G.sec&&n==='yanlis')x.classList.add('yanlis')});cevapYaz(G.q,false);Ses.yanlis();Muzik.dur();isik('kirmizi');document.body.classList.remove('gergin');aciklama();sonra(2600,()=>kBitir(n))}
function kCekil(){if(G?.dur!=='soru')return;pencere(`<h2>Çekiliyor musun?</h2><div class="dev">${tl(kazanc())}</div><p>${G.b?'Şimdi çekilirsen bu ödül senin.':'Kasan henüz boş.'}</p><div class="sira2"><button class="dugme ana" id="d">Devam et</button><button class="dugme" id="c">Çekil</button></div>`,pencereKapat);$('#d').onclick=pencereKapat;$('#c').onclick=()=>{pencereKapat();kBitir('cekil')}}
function kBitir(n){G.dur='son';G.sy.bitir();Muzik.dur();const p=n==='kupa'||n==='cekil'?kazanc():garanti(),r=p>K.enPara,kat=G.kat;
 const yaz=()=>sonucYaz({m:'kasa',k:kat,p,b:G.b,j:Object.values(G.jok).some(v=>!v),seri:G.seri,kazandi:n==='kupa',s0:G.s0});if(n!=='kupa')yaz();
 const m=[`${G.b} doğru cevap`];if(n!=='kupa')m.push('Son sorunun cevabı: '+G.q.d);if(r)m.push('Yeni ödül rekorun!');
 const D=[['Tekrar yarış',()=>ac('kasa',kat),1],['Ana menü',()=>ac('menu')]];
 const goster=()=>{$('.oyun').style.visibility='hidden';
  if(p){Muzik.dur();isik('altin');cekGoster(p,n==='kupa',D);const q=document.createElement('p');q.className='cekNot';q.textContent=m.join(' · ');$('#cek .altDugme').before(q)}
  else{$('.oyun').style.visibility='';pencere(`<h2>${n==='sure'?'Süre doldu':n==='cekil'?'Yarışmadan çekildin':'Yarışma bitti'}</h2><p>Bu sefer çek çıkmadı. İlk baraj 5. soruda.</p><ul>${m.map(x=>`<li>${kac(x)}</li>`).join('')}</ul><div class="sira2"><button class="dugme ana" id="t">Tekrar yarış</button><button class="dugme" id="a">Ana menü</button></div>`);$('#t').onclick=D[0][1];$('#a').onclick=D[1][1]}};
 if(n==='kupa'){$('.oyun').style.visibility='hidden';$('#sahne').classList.add('acik');Ses.kazan();sonra(1500,()=>{yaz();goster()})}else{if(n==='cekil'&&p)Ses.kazan();goster()}}
/* Jokerler */
function joker(j){if(G?.dur!=='soru'||!G.jok[j])return;const q=G.q,acik=[0,1,2,3].filter(i=>!G.sil.includes(i)),d=G.sik.indexOf(q.d);
 if(j==='telefon'){G.sy.dur=true;pencere(`<h2>Kimi arıyorsun?</h2><p>Süre durdu. Uzman kendi alanında daha güvenilir.</p><div class="sira2">${UZMAN.map((u,i)=>`<button class="dugme" data-u="${i}">${u[0]}: ${u[1]}</button>`).join('')}<button class="dugme" id="v">Vazgeç</button></div>`,vaz);function vaz(){pencereKapat();G.sy.dur=false}$('#v').onclick=vaz;
  $('#ust').querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const u=UZMAN[b.dataset.u],bilir=u[2].includes(q.k),p=bilir?[0,.98,.92,.84,.74][q.z]:[0,.85,.65,.48,.36][q.z],ok=Math.random()<p,y=acik.filter(i=>i!==d),c=ok||!y.length?d:y[rnd(y.length)],em=Math.max(25,Math.min(98,Math.round(p*100+(ok?4:-12)+rnd(9)-4)));
   pencereKapat();G.jok.telefon=0;G.sy.dur=false;Ses.joker();panel(`<h3>${u[0]} hatta</h3><p>“${bilir?'Bu benim alanım.':'Pek benim konum değil ama...'} Bence <b>${'ABCD'[c]}: ${kac(G.sik[c])}</b>. %${em} eminim.”</p>`);kHud()});return}
 G.jok[j]=0;Ses.joker();
 if(j==='yari'){const y=karis(acik.filter(i=>i!==d)).slice(0,Math.max(0,acik.length-2));G.sil.push(...y);if(G.sil.includes(G.sec)){kb()[G.sec].classList.remove('sec1');G.sec=-1}kb().forEach((e,i)=>{if(G.sil.includes(i)){e.classList.add('yok');e.disabled=true}})}
 if(j==='ikinci')G.hak=true;
 if(j==='seyirci'){const p=[0,.72,.55,.42,.33][q.z],w=[0,1,2,3].map(i=>!acik.includes(i)?0:i===d?p*(.8+Math.random()*.4):(1-p)/Math.max(1,acik.length-1)*(.4+Math.random()*1.2)),t=w.reduce((a,b)=>a+b);let y=w.map(x=>Math.round(x/t*100));y[y.indexOf(Math.max(...y))]+=100-y.reduce((a,b)=>a+b);const mx=Math.max(...y);
  panel(`<h3>Stüdyo seyircisi</h3><div class="oy">${y.map((v,i)=>`<div>%${v}<i style="--h:${v/mx*100}%"></i>${'ABCD'[i]}</div>`).join('')}</div>`)}
 kHud()}
const panel=h=>{$('#orta').innerHTML=`<div class="panel" role="status">${h}</div>`;if(G.q.h||G.q.b)sonra(5200,()=>{if(G.dur==='soru')$('#orta').innerHTML=gorsel(G.q)})};

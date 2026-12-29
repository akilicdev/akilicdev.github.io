'use strict';
/* Özgün müzik ve efektler: hepsi kodla çalınır, hazır kayıt yok */
const Ses={c:null,ana:null,yan:null,
 ac(){try{if(!this.c){const c=this.c=new(window.AudioContext||window.webkitAudioContext)();this.ana=c.createGain();const k=c.createDynamicsCompressor();k.threshold.value=-14;this.ana.connect(k).connect(c.destination);
   // salon yankısı
   const n=c.sampleRate*2.2|0,b=c.createBuffer(2,n,c.sampleRate);for(let h=0;h<2;h++){const d=b.getChannelData(h);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3}const r=c.createConvolver();r.buffer=b;const g=c.createGain();g.gain.value=.22;this.yan=c.createGain();this.yan.connect(r).connect(g).connect(this.ana);this.duzey()}this.c.resume().catch(()=>{})}catch{}},
 duzey(){if(this.ana)this.ana.gain.value=(K.ayar.ses/100)**1.5},
 n(f,{t=0,s=.2,v=.15,tip='triangle',f2=0,a=.008,muzik=false,lp=0,yan=true,det=0}={}){if(!this.c||!(muzik?K.ayar.muzik:K.ayar.efekt))return;const c=this.c,g=c.createGain(),b=c.currentTime+t;g.gain.setValueAtTime(0,b);g.gain.linearRampToValueAtTime(v,b+a);g.gain.exponentialRampToValueAtTime(.0001,b+s);
  let ck=g;if(lp){ck=c.createBiquadFilter();ck.type='lowpass';ck.frequency.setValueAtTime(lp,b);ck.frequency.exponentialRampToValueAtTime(Math.max(80,lp*.3),b+s);ck.connect(g)}
  for(const dt of det?[-det,det]:[0]){const o=c.createOscillator();o.type=tip;o.detune.value=dt;o.frequency.setValueAtTime(f,b);if(f2)o.frequency.exponentialRampToValueAtTime(f2,b+s);o.connect(ck);o.start(b);o.stop(b+s+.05)}
  g.connect(this.ana);if(yan)g.connect(this.yan)},
 his(t,s,v,hz,muzik,ters){if(!this.c||!(muzik?K.ayar.muzik:K.ayar.efekt))return;const c=this.c,n=c.sampleRate*s|0,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(ters?(i/n)**2:(1-i/n)**2);const o=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();o.buffer=b;f.type='bandpass';f.frequency.value=hz;g.gain.value=v;o.connect(f).connect(g);g.connect(this.ana);g.connect(this.yan);o.start(c.currentTime+t)},
 pirinc(l,t,s,v){for(const f of l)this.n(f,{t,s,v,tip:'sawtooth',lp:2600,det:7,a:.03})},
 timpani(t,v=.4,f=73){this.n(f,{t,s:.9,v,tip:'sine',f2:f*.8});this.his(t,.12,v*.4,200)},
 tikla(){this.n(520,{s:.06,v:.05,yan:false})},
 sec(){this.n(392,{s:.18,v:.09});this.n(587,{t:.03,s:.22,v:.06})},
 soru(){this.timpani(0,.35);this.pirinc([146.8,220,293.7],.02,.7,.05);this.n(587,{t:.12,s:.6,v:.05,tip:'sine'})},
 kilit(){this.timpani(0,.55,55);this.pirinc([110,164.8],0,.9,.07);this.his(0,.35,.14,500)},
 /* cevap açıklanmadan önce: yükselen gerilim */
 gerilim(sn){const k=Math.floor(sn/.11);for(let i=0;i<k;i++)this.n(62+i*.5,{t:i*.11,s:.12,v:.05+.16*i/k,tip:'sine',yan:false});this.n(98,{s:sn,v:.07,tip:'sawtooth',f2:196,lp:900,det:12,a:sn*.7});this.his(0,sn,.16,1400,false,true)},
 dogru(b){const T=2**((b||0)%5/12);this.timpani(0,.45);[[293.7,370,440],[392,493.9,587.3],[440,554.4,659.3,880]].forEach((l,i)=>this.pirinc(l.map(f=>f*T),i*.16,i===2?1.1:.2,.055));[880,1174.7,1480,1760].forEach((f,i)=>this.n(f*T,{t:.34+i*.05,s:.5,v:.05,tip:'sine'}));this.his(.32,1.1,.1,6000)},
 yanlis(){this.timpani(0,.6,49);this.pirinc([233,277,329.6],0,.5,.06);this.pirinc([220,261.6,311],.35,.5,.06);this.pirinc([98,146.8,155.6],.7,1.8,.08);this.n(65,{t:.7,s:2,v:.25,tip:'sine',f2:41})},
 joker(){[659,880,1109,1319].forEach((f,i)=>this.n(f,{t:i*.06,s:.4,v:.07,tip:'sine'}));this.his(0,.4,.05,5000)},
 tik(n){this.n(n<=3?1250:930,{s:.05,v:.07,tip:'square',yan:false})},
 vin(){this.his(0,2.6,.12,900,false,true);this.n(196,{s:2.6,v:.06,tip:'sine',f2:784,a:1.5})},
 yapis(){this.his(0,.12,.6,300);this.n(90,{s:.3,v:.5,tip:'sine',f2:45});this.his(0,.05,.4,2500)},
 kazan(){const N=[[0,[293.7,440],.18],[.18,[293.7,440],.18],[.36,[293.7,440],.18],[.54,[392,587.3],.5],[1.05,[370,554.4],.24],[1.3,[440,659.3],.24],[1.55,[587.3,740,880],1.7]];for(const[t,l,s]of N){this.pirinc(l,t,s+.12,.07);this.timpani(t,.28,l[0]/4)}for(let i=0;i<14;i++)this.n([1174.7,1480,1760,2349][i%4],{t:1.6+i*.09,s:.4,v:.04,tip:'sine'});this.his(1.5,2,.16,5000)},
 alkis(sn=3){for(let i=0;i<sn*42;i++)this.his(Math.random()*sn,.035,.05+Math.random()*.08,900+Math.random()*1900)}};
const Muzik={z:0,i:0,ger:0,mod:'',
 dur(){clearTimeout(this.z);this.z=0;this.mod=''},
 _(m){if(this.mod!==m){this.dur();this.mod=m;this.i=0;this.vur()}},
 kasa(b){this.ger=b;this._('kasa')},arena(){this._('arena')},menu(){this._('menu')},
 vur(){const m=this.mod,i=this.i++,o={muzik:true};let s=200;
  const N=(f,x)=>Ses.n(f,{...o,...x}),H=(v,hz,d=.06)=>Ses.his(0,d,v,hz,true);
  if(m==='menu')s=230;else if(m==='arena')s=134;else s=[250,225,205,300][Math.min(3,Math.floor(this.ger/5))];
  if(!document.hidden&&Ses.c&&Ses.c.state==='running'){
   if(m==='menu'){ // ana tema: re minör, 8 ölçü
    const B=[73.4,73.4,58.3,65.4,73.4,73.4,49,55],A=[[293.7,349.2,440],[293.7,349.2,440],[233.1,293.7,349.2],[261.6,329.6,392],[293.7,349.2,440],[349.2,440,523.3],[196,233.1,293.7],[220,277.2,329.6]],M=[587,0,0,698,880,0,784,0,698,0,587,0,0,0,0,0,466,0,587,0,698,0,0,784,659,0,0,0,523,0,659,0,587,0,0,698,880,0,1047,0,880,0,0,0,698,0,880,0,784,0,698,0,587,0,466,0,554,0,0,0,659,0,0,0];
    const o8=(i>>3)%8;if(i%8===0){N(B[o8],{s:2,v:.13,tip:'triangle'});for(const f of A[o8])N(f,{s:2.2,v:.018,tip:'sawtooth',lp:900,det:8,a:.4})}if(i%4===2)N(B[o8]*2,{s:.3,v:.05});N(A[o8][i%3]*2,{s:.25,v:.016,tip:'sine'});if(M[i%64])N(M[i%64],{s:.7,v:.045,tip:'triangle',a:.02})}
   else if(m==='arena'){const B=[73,73,110,73,87,87,131,87,98,98,147,98,65,65,98,130];if(i%4===0)N(125,{s:.2,v:.32,tip:'sine',f2:44,yan:false});if(i%4===2)H(.11,8000);if(i%8===4)H(.22,1800,.16);N(B[(i>>1)%16],{s:.16,v:.1,tip:'sawtooth',lp:1200,yan:false});if([0,3,6,11,14].includes(i%16))N([587,698,784,523][(i>>4)%4],{s:.16,v:.03,tip:'square',lp:3000})}
   else{const t=Math.min(3,Math.floor(this.ger/5)),k=2**((this.ger%5)/12);
    if(t<3){ // tık tak eden bas ve yaylılar; baraj geçildikçe sıklaşır
     const B=[73.4,73.4,87.3,73.4,69.3,69.3,82.4,69.3];N(B[(i>>1)%8]*k,{s:.18,v:i%2?.03:.075,tip:'sawtooth',lp:500+t*350,yan:false});if(i%4===0)H(.05,6500,.03);if(i%32===0)for(const f of [146.8,174.6,220+t*13])N(f*k,{s:7,v:.013,tip:'sawtooth',lp:700,det:10,a:2});if(i%16===8)N([440,415,466,392][(i>>4)%4]*k,{s:1.6,v:.022,tip:'sine',a:.1})}
    if(t===3||t===2&&i%8<2||t<2&&i%16<2){if(i%4<2)N(55,{s:.26,v:t===3?.34:.17,tip:'sine',f2:39,yan:false})}
    if(t===3&&i%16===0){N(73.4,{s:4.6,v:.03,tip:'sawtooth',lp:300,det:14,a:2});N(1108.7,{s:4,v:.007,tip:'sine',a:2})}}}
  this.z=setTimeout(()=>{if(this.mod===m)this.vur()},s)}};
addEventListener('pointerdown',e=>{Ses.ac();if(e.target.closest?.('.dugme,.liste button,.kats button,.sec button'))Ses.tikla()},true);addEventListener('keydown',()=>Ses.ac(),true);

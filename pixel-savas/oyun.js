"use strict";
// ---- Piksel çizici: karakterler görsel dosyası değil, kemikli iskeletten piksel piksel çizilir ----
const hexCache = {};
function C(h){ // '#rrggbb' -> ABGR
  if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];
  return hexCache[h] ?? (hexCache[h] = (0xff000000 | (parseInt(h.slice(5,7),16)<<16) | (parseInt(h.slice(3,5),16)<<8) | parseInt(h.slice(1,3),16))>>>0);
}
const hsh2=(x,y)=>{let n=x*374761393+y*668265263|0;n=(n^n>>>13)*1274126177|0;return((n^n>>>16)>>>0)/4294967296};
const TAU=Math.PI*2, rad=d=>d*Math.PI/180, clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const dir=(a,l=1)=>({x:Math.sin(rad(a))*l,y:Math.cos(rad(a))*l}); // 0 aşağı, 90 ileri, 180 yukarı
const add=(p,q)=>({x:p.x+q.x,y:p.y+q.y});
const at=(p,a,l)=>add(p,dir(a,l));
const mixC={};function mixHex(a,b,t){const k=a+b+t;if(mixC[k])return mixC[k];const e=h=>h.length===4?'#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3]:h,A=e(a),B=e(b);let o='#';for(let i=1;i<7;i+=2)o+=Math.round(lerp(parseInt(A.slice(i,i+2),16),parseInt(B.slice(i,i+2),16),t)).toString(16).padStart(2,'0');return mixC[k]=o}
class Buf{ // s: ölçek. Dev boss'lar büyütülmez, aynı çizim daha yüksek çözünürlükte yapılır
  constructor(w,h,s=1){this.s=s;this.w=Math.round(w*s);this.h=Math.round(h*s);this.d=new Uint32Array(this.w*this.h)}
  // iç kontur: parça başka bir parçanın üstündeyse sert çizgi yerine koyu ton (balon görünümünü kırar)
  o(x,y,R){if(x<0||y<0||x>=this.w||y>=this.h)return;const i=y*this.w+x;this.d[i]=C(this.d[i]?mixHex(R[0],R[1],.62):R[0])}
  p(x,y,c){if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=C(c)}
  px(x,y,c){const s=this.s;if(s===1)return this.p(Math.round(x),Math.round(y),c);const n=Math.round(s),X=Math.round(x*s-n/2+.5),Y=Math.round(y*s-n/2+.5);for(let i=0;i<n;i++)for(let j=0;j<n;j++)this.p(X+i,Y+j,c)}
  // ramp: [kontur, koyu, orta, açık, parlak]
  tone(l){return l<-.45?1:l<.25?2:l<.78?3:4}
  cap(a,r1,b,r2,ramp,o=1){const s=this.s;if(s!==1){a={x:a.x*s,y:a.y*s};b={x:b.x*s,y:b.y*s};r1*=s;r2*=s}
    const m=Math.max(r1,r2)+2,x0=Math.floor(Math.min(a.x,b.x)-m),x1=Math.ceil(Math.max(a.x,b.x)+m),y0=Math.floor(Math.min(a.y,b.y)-m),y1=Math.ceil(Math.max(a.y,b.y)+m);
    const dx=b.x-a.x,dy=b.y-a.y,L=dx*dx+dy*dy||1e-6;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const t=clamp(((x-a.x)*dx+(y-a.y)*dy)/L,0,1),qx=x-a.x-dx*t,qy=y-a.y-dy*t,r=r1+(r2-r1)*t,d=Math.hypot(qx,qy);
      if(d<=r)this.p(x,y,ramp[this.tone((-qx*.55-qy*.83)/r)]);
      else if(o&&d<=r+1)this.o(x,y,ramp);
    }
  }
  ell(c,rx,ry,ramp,o=1){const s=this.s;if(s!==1){c={x:c.x*s,y:c.y*s};rx*=s;ry*=s}
    for(let y=Math.floor(c.y-ry-1);y<=c.y+ry+1;y++)for(let x=Math.floor(c.x-rx-1);x<=c.x+rx+1;x++){
      const nx=(x-c.x)/rx,ny=(y-c.y)/ry,d=nx*nx+ny*ny;
      if(d<=1)this.p(x,y,ramp[this.tone((-nx*.55-ny*.83)*Math.sqrt(d)*1.15)]);
      else if(o){const ox=(x-c.x)/(rx+1),oy=(y-c.y)/(ry+1);if(ox*ox+oy*oy<=1)this.o(x,y,ramp)}
    }
  }
  ribbon(c,r0,r1,ramp){const u=1/this.s;const n=c.length-1,r=i=>lerp(r0,r1,i/n);for(let i=n;i>0;i--)this.cap(c[i],r(i)+u,c[i-1],r(i-1)+u,[0,ramp[0],ramp[0],ramp[0],ramp[0]],0);for(let i=n;i>0;i--)this.cap(c[i],r(i),c[i-1],r(i-1),ramp,0)}
  poly(pts,ramp,tone=2,o=1){ const S=this.s,O=pts;if(S!==1)pts=pts.map(p=>({x:p.x*S,y:p.y*S}));
    let y0=1e9,y1=-1e9;for(const p of pts){y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)}
    for(let y=Math.round(y0);y<=Math.round(y1);y++){
      const xs=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];if((a.y<=y&&b.y>y)||(b.y<=y&&a.y>y))xs.push(a.x+(y-a.y)/(b.y-a.y)*(b.x-a.x))}
      xs.sort((a,b)=>a-b);
      for(let i=0;i+1<xs.length;i+=2)for(let x=Math.round(xs[i]);x<=Math.round(xs[i+1]);x++)this.p(x,y,ramp[typeof tone==='function'?clamp(tone(x/S,y/S)|0,1,4):tone]);
    }
    if(o)for(let i=0;i<O.length;i++)this.line(O[i],O[(i+1)%O.length],ramp[0],S===1?1:0);
  }
  line(a,b,c,w=1){const s=this.s;if(s!==1){const n=Math.max(1,Math.ceil(Math.max(Math.abs(b.x-a.x),Math.abs(b.y-a.y))*s)),q=w===0?1:Math.max(1,Math.round(s*(w>2?1.5:w>1?1.3:.8)));for(let i=0;i<=n;i++){const x=Math.round(lerp(a.x,b.x,i/n)*s),y=Math.round(lerp(a.y,b.y,i/n)*s);for(let j=0;j<q;j++)for(let k=0;k<q;k++)this.p(x+j,y+k,c)}return}
    const n=Math.max(1,Math.ceil(Math.max(Math.abs(b.x-a.x),Math.abs(b.y-a.y))));
    for(let i=0;i<=n;i++){const x=lerp(a.x,b.x,i/n),y=lerp(a.y,b.y,i/n);this.px(x,y,c);if(w>1){this.px(x+1,y,c);if(w>2)this.px(x,y+1,c)}}
  }
  lines(pts,c,w){for(let i=0;i+1<pts.length;i++)this.line(pts[i],pts[i+1],c,w)}
  // son kat: bütün gövdeye tek ışık. Sol üstten sıcak kenar ışığı, altta ve arkada soğuk gölge
  finish(){const{w,h,d}=this,s=d.slice(),n=Math.max(1,Math.round(this.s)),at=(x,y)=>x<0||y<0||x>=w||y>=h?0:s[y*w+x];let y0=h,y1=0;for(let i=0;i<s.length;i++)if(s[i]){const y=(i/w)|0;if(y<y0)y0=y;if(y>y1)y1=y}
    for(let y=y0;y<=y1;y++)for(let x=0;x<w;x++){const c=s[y*w+x];if(!c)continue;let r=c&255,g=c>>8&255,b=c>>16&255;const L=(r*.3+g*.59+b*.11)/255,edge=!at(x-1,y)||!at(x+1,y)||!at(x,y-1)||!at(x,y+1);let k=0;
      if(edge&&L<.3){r=r*.72+10;g=g*.68+6;b=b*.74+14}
      else{const v=(y-y0)/(y1-y0||1);k+=.07-v*.2;if(L<.93){if(!at(x-2*n,y-2*n)||!at(x-n,y-3*n))k+=.17;if(!at(x+3*n,y+n)||!at(x+2*n,y+3*n))k-=.2;else if(!at(x+5*n,y+2*n))k-=.09}
        if(L>.93&&k<0)k*=.55;const q=hsh2(x,y);if(L>.12&&L<.85)k+=(q-.5)*.05;
        if(k>0){r+=(255-r)*k*.55+k*26;g+=(248-g)*k*.5+k*16;b+=(225-b)*k*.4}else{r*=1+k*1.15;g*=1+k*1.05;b=b*(1+k*.75)-k*8}
        const m=(r+g+b)/3;r=m+(r-m)*.93;g=m+(g-m)*.93;b=m+(b-m)*.93}
      d[y*w+x]=(0xff000000|clamp(b|0,0,255)<<16|clamp(g|0,0,255)<<8|clamp(r|0,0,255))>>>0}}
  hue(deg,sat=1){ // ikinci renk seçeneği
    const m=new Map();
    for(let i=0;i<this.d.length;i++){const c=this.d[i];if(!c)continue;let n=m.get(c);
      if(n===undefined){let r=(c&255)/255,g=(c>>8&255)/255,b=(c>>16&255)/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,D=mx-mn;let h=0,s=0;
        if(D){s=D/(1-Math.abs(2*l-1));h=mx===r?((g-b)/D+6)%6:mx===g?(b-r)/D+2:(r-g)/D+4}
        h=(h+deg/60+6)%6;s=clamp(s*sat,0,1);const k=(1-Math.abs(2*l-1))*s,x=k*(1-Math.abs(h%2-1)),z=l-k/2;
        [r,g,b]=h<1?[k,x,0]:h<2?[x,k,0]:h<3?[0,k,x]:h<4?[0,x,k]:h<5?[x,0,k]:[k,0,x];
        n=(0xff000000|Math.round((b+z)*255)<<16|Math.round((g+z)*255)<<8|Math.round((r+z)*255))>>>0;m.set(c,n)}
      this.d[i]=n}
  }
  canvas(){const c=document.createElement('canvas');c.width=this.w;c.height=this.h;const x=c.getContext('2d'),im=x.createImageData(this.w,this.h);new Uint32Array(im.data.buffer).set(this.d);x.putImageData(im,0,0);return c}
}
// iki kemikli bacak çözücü: ayak yere basar, diz öne bükülür
function ik(h,f,l1,l2){
  let dx=f.x-h.x,dy=f.y-h.y,d=Math.hypot(dx,dy);const m=l1+l2-.1;if(d>m){f={x:h.x+dx/d*m,y:h.y+dy/d*m};d=m}if(d<1)d=1;
  const a=(l1*l1-l2*l2+d*d)/(2*d),b=Math.sqrt(Math.max(0,l1*l1-a*a)),ux=(f.x-h.x)/d,uy=(f.y-h.y)/d;
  return {k:{x:h.x+ux*a+uy*b,y:h.y+uy*a-ux*b},f};
}

// ---- Karakter çizimleri. Her karakterin kendi vücudu, silahı ve paleti vardır ----
const CW=176,CH=136,GX=88,GY=118; // kare boyutu ve ayak noktası
const FIRE=['#7a1408','#d93a0b','#ff7a1a','#ffc04a','#fff3b8'], ICE=['#123a63','#2b7fb8','#62c4ea','#b4ecfb','#ffffff'];
const FACE=['#3a1c1a','#d99470','#ecb28c','#f4c09a','#ffe0c4'],SKIN=['#3a1c1a','#a8644c','#d99470','#f4c09a','#ffe0c4'];
function rigOf(R,p){
  const hip={x:GX+p.x,y:GY-R.leg*2+p.y},sh=add(hip,{x:Math.sin(rad(p.t))*R.tor,y:-Math.cos(rad(p.t))*R.tor});
  const leg=(f,o)=>{const h={x:hip.x+o,y:hip.y};return{h,...ik(h,{x:GX+p.x+f[0],y:GY-3-f[1]},R.leg,R.leg-1)}};
  const X=1+(p.ex||0),arm=(a,o)=>{const s={x:sh.x+o,y:sh.y+2},e=at(s,a[0],R.up*X),h=at(e,a[0]+a[1],R.fo*X);return{s,e,h}};
  const ha=p.t*.6+p.h,hd={x:sh.x+Math.sin(rad(ha))*R.neck,y:sh.y-Math.cos(rad(ha))*R.neck};
  return{hip,sh,hd,ha,lF:leg(p.fF,R.hw),lB:leg(p.fB,-R.hw),aF:arm(p.aF,-R.sw),aB:arm(p.aB,R.sw)};
}
// kumaş/atkı zinciri
function chain(p,n,len,base,curl,ph,amp){const o=[p];let q=p;for(let i=0;i<n;i++){const a=base+curl*i+Math.sin(ph*TAU-i*.9)*amp*(i/n+.3);q=at(q,a,len);if(q.y>GY-2)q.y=GY-2;o.push(q)}return o}
function flame(b,p,h,w,ph,seed=0){ // küçük alev dili
  for(let i=0;i<h;i++){const k=i/h,r=w*(1-k)*(.8+.2*Math.sin(ph*TAU*2+i+seed)),cx=p.x+Math.sin(ph*TAU+i*.7+seed)*k*2.2;
    for(let x=-r;x<=r;x++)b.px(cx+x,p.y-i,FIRE[k>.72?1:Math.abs(x)>r*.55?2:k>.4?3:4])}}
const boot=(b,f,r,ramp,w=1.5)=>{r*=.86;b.cap({x:f.x-.8,y:f.y+.2},r,{x:f.x+r*w,y:f.y+1},r*.62,ramp)};

// bacak: baldır kası arkada, bilek ince
const shank=(b,l,r1,r2,S,T=S)=>{const m={x:lerp(l.k.x,l.f.x,.35)-.9,y:lerp(l.k.y,l.f.y,.35)};b.cap(l.h,r1,l.k,r2*.82,S);b.cap(l.k,r2*.84,m,r2*.98,T);b.cap(m,r2*.98,l.f,r2*.62,T)};
const DRAW={
ignar(b,p,ph,R){
  const S=['#0b0910','#1f1b2a','#322d42','#544d68','#8d86a3'],K=['#26050c','#5e0f16','#93201a','#cc3f1e','#f0702c'],g=rigOf(R,p);
  // pelerin
  const c=chain({x:g.sh.x-3,y:g.sh.y},6,4.8,-26-p.c,2,ph,16),w=[4,6,7.5,8.5,9.5,10,10.5],nn=c.map((q,i)=>{const a=c[Math.max(0,i-1)],z=c[Math.min(6,i+1)],l=Math.hypot(z.x-a.x,z.y-a.y)||1;return{x:(z.y-a.y)/l,y:-(z.x-a.x)/l,dx:(z.x-a.x)/l,dy:(z.y-a.y)/l}});
  const e1=c.map((q,i)=>({x:q.x-nn[i].x*w[i]*.55,y:q.y-nn[i].y*w[i]*.55})),e2=c.map((q,i)=>({x:q.x+nn[i].x*w[i]*.55,y:q.y+nn[i].y*w[i]*.55})),z=c[6],zn=nn[6],T=(k,l)=>({x:z.x+zn.x*k+zn.dx*l,y:z.y+zn.y*k+zn.dy*l});
  b.poly([...e1,T(-4,5),T(-2,0),T(1,6),T(3,1),...e2.reverse()],K,(x,y)=>{let m=9,v=0;for(let i=0;i<7;i++){const d=Math.hypot(x-c[i].x,y-c[i].y);if(d<m){m=d;v=(x-c[i].x)*nn[i].x+(y-c[i].y)*nn[i].y}}return v<-3?4:v<-1?3:v<1?2:v<3?3:2});
  limb(b,g.aB,3.3,3,S);
  for(const l of[g.lB,g.lF]){shank(b,l,3.8,3.2,S);boot(b,l.f,3,S);b.px(l.k.x+1,l.k.y,FIRE[2]);b.px(l.k.x+1,l.k.y+1,FIRE[3])}
  b.cap(g.hip,5,{x:g.sh.x,y:g.sh.y+3},7,S);
  const ch={x:g.sh.x+2,y:g.sh.y+4},pul=Math.sin(ph*TAU)>0?1:0;
  b.lines([{x:ch.x-2,y:ch.y-2},{x:ch.x,y:ch.y+1},{x:ch.x-1,y:ch.y+4},{x:ch.x+2,y:ch.y+8}],FIRE[2+pul]);b.lines([{x:ch.x,y:ch.y+1},{x:ch.x+4,y:ch.y-1}],FIRE[2]);b.px(ch.x,ch.y+1,FIRE[4]);
  b.line({x:g.hip.x-5,y:g.hip.y},{x:g.hip.x+5,y:g.hip.y},K[3],3);
  // miğfer
  const h=g.hd;flame(b,{x:h.x-3,y:h.y-5},11,3.4,ph,1);flame(b,{x:h.x-6,y:h.y-2},8,2.4,ph,3);
  b.ell(h,7.4,7.8,S);b.poly([{x:h.x+1,y:h.y-1},{x:h.x+8,y:h.y},{x:h.x+7,y:h.y+7},{x:h.x+2,y:h.y+7}],S,2);
  b.line({x:h.x+1,y:h.y},{x:h.x+7,y:h.y},FIRE[2],3);b.line({x:h.x+3,y:h.y},{x:h.x+6,y:h.y},FIRE[4]);b.px(h.x+4,h.y+4,FIRE[1]);b.px(h.x+6,h.y+4,FIRE[1]);
  b.poly([{x:h.x-1,y:h.y-6},{x:h.x+4,y:h.y-13},{x:h.x+4,y:h.y-5}],S,4);
  // kılıç
  const s=g.aF.h,u=dir(p.w),n={x:u.y,y:-u.x},P=(l,k)=>({x:s.x+u.x*l+n.x*k,y:s.y+u.y*l+n.y*k});
  b.line(P(-5,0),P(3,0),K[1],3);b.poly([P(5,-3),P(24,-3.4),P(31,0),P(24,3.4),P(5,3)],FIRE,(x,y)=>{const d=Math.abs((x-s.x)*n.x+(y-s.y)*n.y);return d<1.2?4:d<2.4?3:2});
  b.line(P(4,-5),P(4,5),S[4],3);for(let i=8;i<30;i+=4)flame(b,P(i,2),5+(i%3),1.6,ph,i);
  limb(b,g.aF,3.6,3.3,S);
  b.ell({x:g.aF.s.x-.5,y:g.aF.s.y-1},5.2,4.4,S);b.line({x:g.aF.s.x-4,y:g.aF.s.y+2},{x:g.aF.s.x+3,y:g.aF.s.y+2},FIRE[2]);
},
magmor(b,p,ph,R){
  const S=['#150d0d','#3a2824','#5a4138','#83655a','#b0917f'],g=rigOf(R,p),q=rad(p.t),L=Math.sin(ph*TAU)>0?FIRE[4]:FIRE[3];
  const T=(x,y)=>({x:tc.x+x*Math.cos(q)-y*Math.sin(q),y:tc.y+x*Math.sin(q)+y*Math.cos(q)}),tc={x:(g.hip.x+g.sh.x)/2,y:(g.hip.y+g.sh.y)/2-1};
  const crack=a=>{b.lines(a,FIRE[1],3);b.lines(a,L)};
  const arm=a=>{b.cap(a.s,6.5,a.e,5.5,S);b.cap(a.e,6,a.h,7,S);crack([{x:a.e.x-2,y:a.e.y},{x:a.e.x+2,y:a.e.y+2}]);b.ell(a.h,9.5,9,S);
    b.line({x:a.h.x+3,y:a.h.y-6},{x:a.h.x+7,y:a.h.y-1},S[0]);b.line({x:a.h.x,y:a.h.y-2},{x:a.h.x+4,y:a.h.y+4},S[0]);crack([{x:a.h.x-6,y:a.h.y+1},{x:a.h.x-2,y:a.h.y+3},{x:a.h.x,y:a.h.y+7}])};
  arm(g.aB);
  for(const l of[g.lB,g.lF]){b.cap(l.h,7,l.k,6.5,S);b.cap(l.k,6.5,l.f,6.5,S);boot(b,{x:l.f.x,y:l.f.y-1},5.5,S,.9);crack([{x:l.k.x-2,y:l.k.y-2},{x:l.k.x+2,y:l.k.y+2}])}
  // sırt kayaları
  for(const[x,y,s]of[[-14,-13,9],[-6,-19,11],[-18,-3,7]]){b.poly([T(x-4,y+5),T(x-4,y-s),T(x+5,y+3)],S,3);const t=T(x-4,y-s);flame(b,{x:t.x,y:t.y+2},6,1.8,ph,x)}
  b.ell(tc,19,17,S);
  for(const c of[[[-12,-6],[-5,-3],[-3,4],[4,7],[5,13]],[[-5,-3],[1,-9],[8,-8]],[[4,7],[12,4]]])crack(c.map(a=>T(...a)));
  b.ell(T(3,2),3.5,3.5,FIRE);
  const h=g.hd;b.ell(h,10,9,S);b.poly([{x:h.x-5,y:h.y-4},{x:h.x+10,y:h.y-3},{x:h.x+11,y:h.y-7},{x:h.x+2,y:h.y-10},{x:h.x-6,y:h.y-8}],S,4);
  b.line({x:h.x+1,y:h.y-2},{x:h.x+4,y:h.y-1},FIRE[3],3);b.line({x:h.x+2,y:h.y-1},{x:h.x+4,y:h.y-1},FIRE[4]);b.line({x:h.x+8,y:h.y-1},{x:h.x+9,y:h.y-1},FIRE[4],3);
  b.line({x:h.x+1,y:h.y+5},{x:h.x+9,y:h.y+5},S[0],3);b.line({x:h.x+2,y:h.y+5},{x:h.x+8,y:h.y+5},FIRE[2]);b.px(h.x+3,h.y+4,S[4]);b.px(h.x+7,h.y+4,S[4]);
  arm(g.aF);
},
kage(b,p,ph,R){
  const S=['#07060d','#1a1830','#2a284c','#45427a','#6c69ad'],V=['#260a40','#5b1b90','#8d33d4','#ba66f5','#e6b8ff'],M=['#1a1c2c','#5a6480','#94a3bd','#d6e2f0','#ffffff'],g=rigOf(R,p);
  const blade=(s,a,l)=>{const u=dir(a),n={x:u.y,y:-u.x},P=(k,m)=>({x:s.x+u.x*k+n.x*m,y:s.y+u.y*k+n.y*m});b.line(P(-4,0),P(2,0),V[1],2);b.poly([P(3,-1.3),P(l-3,-1.5),P(l,1),P(3,1.3)],M,(x,y)=>((x-s.x)*n.x+(y-s.y)*n.y)>0?4:3);b.line(P(3,-2.4),P(3,2.4),V[3])};
  // atkı
  for(const[o,l]of[[0,9],[3,7]]){const c=chain({x:g.hd.x-4,y:g.hd.y+5+o*.6},l,3.6,-62-p.c*.5+o*5,-4,ph+o*.13,24);b.ribbon(c,2.7,1.2,V)}
  blade(g.aB.h,p.w2??p.w-20,15);limb(b,g.aB,2.5,2.4,S);
  for(const l of[g.lB,g.lF]){shank(b,l,3.4,2.6,S);boot(b,l.f,2.1,S,1.8);b.line({x:l.f.x-2,y:l.f.y-4},{x:l.f.x+2,y:l.f.y-4},V[2])}
  b.cap(g.hip,4,{x:g.sh.x,y:g.sh.y+2},5,S);b.line({x:g.hip.x-4,y:g.hip.y-1},{x:g.hip.x+4,y:g.hip.y-1},V[2],3);b.line({x:g.sh.x-3,y:g.sh.y},{x:g.hip.x+3,y:g.hip.y-4},S[4]);
  const h=g.hd;b.ell(h,7,7.2,S);b.poly([{x:h.x,y:h.y-2},{x:h.x+7,y:h.y-2},{x:h.x+7,y:h.y+2},{x:h.x,y:h.y+2}],SKIN,2,0);
  b.line({x:h.x+2,y:h.y-1},{x:h.x+2,y:h.y+1},V[3],2);b.px(h.x+2,h.y-1,'#ffffff');b.line({x:h.x+6,y:h.y-1},{x:h.x+6,y:h.y+1},V[3]);
  b.line({x:h.x-6,y:h.y-4},{x:h.x+6,y:h.y-4},M[2],3);b.px(h.x+3,h.y-4,V[3]);
  b.cap({x:g.sh.x-4,y:g.sh.y},2.6,{x:g.sh.x+4,y:g.sh.y+1},2.6,V);
  blade(g.aF.h,p.w,18);limb(b,g.aF,2.7,2.5,S);b.line({x:g.aF.e.x-1,y:g.aF.e.y},{x:g.aF.h.x-1,y:g.aF.h.y},V[2]);
},
boreal(b,p,ph,R){
  const W=['#33506e','#9db7cf','#d3e3ef','#f4fbff','#ffffff'],T=['#0b2636','#17546b','#238296','#45b5bd','#94e6e0'],B=['#22140f','#4c2f22','#70493380'.slice(0,7),'#9a6b49','#c49a70'],g=rigOf(R,p);
  // sadak
  const q={x:g.sh.x-6,y:g.sh.y+2};b.cap({x:q.x-3,y:q.y-6},3,{x:q.x+2,y:q.y+9},3,B);for(let i=0;i<3;i++){b.line({x:q.x-6+i*3,y:q.y-13+i},{x:q.x-4+i*2,y:q.y-7},ICE[2]);b.px(q.x-6+i*3,q.y-14+i,ICE[4]);b.px(q.x-7+i*3,q.y-12+i,ICE[3])}
  // kürklü pelerin
  const c=chain({x:g.sh.x-3,y:g.sh.y+2},4,5,-18-p.c,-6,ph,10);b.ribbon(c,4,5,W);for(let i=1;i<5;i++)b.px(c[i].x+(i%2?-2:1),c[i].y+2,W[1]);
  const arm=a=>{limb(b,a,2.9,2.7,T);b.ell(a.h,2,1.9,B);b.px(a.e.x,a.e.y,T[4])};
  if(p.dr===undefined)arm(g.aF);
  for(const l of[g.lB,g.lF]){shank(b,l,3.4,2.8,T,B);boot(b,l.f,2.7,B);b.cap({x:l.k.x-2,y:l.k.y+1},1.6,{x:l.k.x+2,y:l.k.y+1},1.6,W)}
  b.cap(g.hip,4.6,{x:g.sh.x,y:g.sh.y+2},5.4,T);b.poly([{x:g.hip.x-5,y:g.hip.y-2},{x:g.hip.x+5,y:g.hip.y-2},{x:g.hip.x+6,y:g.hip.y+5},{x:g.hip.x,y:g.hip.y+3},{x:g.hip.x-6,y:g.hip.y+5}],T,2);
  b.line({x:g.hip.x-5,y:g.hip.y-2},{x:g.hip.x+5,y:g.hip.y-2},B[3],3);b.line({x:g.sh.x+4,y:g.sh.y+1},{x:g.hip.x-4,y:g.hip.y-4},B[3],2);
  const h=g.hd; // tüylü kapüşon
  for(const[x,y,x2,y2]of[[-5,-5,-13,-10],[-6,-1,-15,-3],[-2,-7,-6,-15]])b.poly([{x:h.x+x,y:h.y+y-2},{x:h.x+x2,y:h.y+y2},{x:h.x+x+1,y:h.y+y+3}],W,3);
  b.ell(h,8.2,8.2,W);b.ell({x:h.x+3,y:h.y+1},4.8,5.2,FACE);b.poly([{x:h.x-1,y:h.y-4},{x:h.x+7,y:h.y-4},{x:h.x+6,y:h.y-2},{x:h.x+2,y:h.y-1}],['#5b2d18','#7b3f1f','#a35a2b','#c97a3c','#e7a463'],3,0);
  b.line({x:h.x+3,y:h.y},{x:h.x+3,y:h.y+2},'#12304a',1);b.line({x:h.x+6,y:h.y},{x:h.x+6,y:h.y+2},'#12304a');b.px(h.x+3,h.y,ICE[2]);b.px(h.x+6,h.y,ICE[2]);b.px(h.x+5,h.y+4,SKIN[1]);
  b.cap({x:g.sh.x-5,y:g.sh.y},3,{x:g.sh.x+5,y:g.sh.y+1},2.8,W);
  // buz yay (arka/ileri el tutar)
  const s=g.aB.h,u=dir(p.w),n={x:u.y,y:-u.x},P=(l,k)=>({x:s.x+u.x*l+n.x*k,y:s.y+u.y*l+n.y*k}),pull=p.dr||0,bow=[];
  for(let i=-6;i<=6;i++)bow.push(P(3-(i*i)/36*8,i*2.7));
  const str=P(-6-pull*9,0);b.line(bow[0],str,'#dff8ff');b.line(str,bow[12],'#dff8ff');
  for(let i=0;i<12;i++)b.cap(bow[i],1.6-Math.abs(i-6)*.12,bow[i+1],1.6-Math.abs(i-5)*.12,ICE);
  for(const i of[2,10]){b.px(bow[i].x+u.x*3,bow[i].y+u.y*3,ICE[4]);b.px(bow[i].x+u.x*2,bow[i].y+u.y*2,ICE[3])}
  if(pull){b.line(str,P(14,0),ICE[4],2);b.poly([P(13,-2.4),P(19,0),P(13,2.4)],ICE,3)}
  arm(g.aB);if(p.dr!==undefined)arm(g.aF);
},
nivara(b,p,ph,R){
  const D=['#0d1c4a','#1f3f8f','#3566c4','#5f98e8','#a9d2ff'],H=['#5b6ea0','#aebfe0','#dbe6f8','#ffffff','#ffffff'],N=['#2a3357','#5b6796','#8a99c4','#c2cfec','#ffffff'],g=rigOf(R,p);
  // uzun saç
  for(const[o,l,a]of[[-3,8,-12],[0,9,-5],[-5,6,-20]]){const c=chain({x:g.hd.x-3+o*.4,y:g.hd.y},l,3.8,a-p.c,-3,ph+o*.07,14);b.ribbon(c,3.4,1,H);b.lines(c.slice(1),H[1])}
  b.cap(g.aB.s,2.2,g.aB.e,2.4,D);b.cap(g.aB.e,2.6,g.aB.h,3.2,D);b.ell(g.aB.h,1.8,1.8,SKIN);
  // elbise: süzülür, bacak yerine dalgalı etek
  const w=g.hip,by=GY-2-(p.fF[1]+p.fB[1])/2,sw=Math.sin(ph*TAU)*2.5,bx=GX+p.x-p.c*.25;
  const hem=[];for(let i=0;i<=8;i++)hem.push({x:bx-13+i*3.3+sw*(i%2?.6:1),y:by-(i%2?0:4)+Math.sin(ph*TAU+i)*1.2});
  b.poly([{x:w.x-4,y:w.y-5},...hem,{x:w.x+4,y:w.y-5}],D,(x,y)=>{const k=(x-lerp(w.x,bx,(y-w.y)/18))/(5+(y-w.y)*.5);return k<-.55?4:k<-.1?3:k<.5?2:1});
  for(let i=1;i<8;i+=2)b.line(hem[i],{x:hem[i].x,y:hem[i].y-2},D[4]);b.lines([{x:w.x+1,y:w.y-3},{x:bx+3,y:w.y+9},{x:bx+4+sw,y:by-3}],D[4]);
  b.cap({x:w.x,y:w.y-3},3.8,{x:g.sh.x,y:g.sh.y+3},4.4,D);b.line({x:w.x-4,y:w.y-5},{x:w.x+4,y:w.y-5},N[4],2);b.px(w.x+1,w.y-4,ICE[2]);
  const h=g.hd;b.ell(h,7,7.4,H);b.ell({x:h.x+2.4,y:h.y+1.4},4.8,5,FACE);
  b.poly([{x:h.x-3,y:h.y-5},{x:h.x+7,y:h.y-4},{x:h.x+4,y:h.y-1},{x:h.x+1,y:h.y-3},{x:h.x-2,y:h.y+4},{x:h.x-4,y:h.y+2}],H,2,0);
  b.line({x:h.x+2,y:h.y+1},{x:h.x+2,y:h.y+3},'#1b4fa0',2);b.px(h.x+2,h.y+1,ICE[3]);b.line({x:h.x+6,y:h.y+1},{x:h.x+6,y:h.y+3},'#1b4fa0');b.px(h.x+4,h.y+5,'#b5484e');
  for(const[x,l]of[[-4,5],[0,8],[4,6]])b.poly([{x:h.x+x-2,y:h.y-6},{x:h.x+x,y:h.y-7-l},{x:h.x+x+2,y:h.y-6}],ICE,3);
  // omuz pelerini
  b.poly([{x:g.sh.x-6,y:g.sh.y+6},{x:g.sh.x-3,y:g.sh.y-1},{x:g.sh.x+4,y:g.sh.y-1},{x:g.sh.x+6,y:g.sh.y+5},{x:g.sh.x,y:g.sh.y+8}],N,3);b.px(g.sh.x+1,g.sh.y+1,ICE[2]);
  // asa
  const s=g.aF.h,u=dir(p.w),P=l=>({x:s.x+u.x*l,y:s.y+u.y*l}),t=P(19);b.cap(P(-14),1,P(15),1,N);
  b.poly([{x:t.x,y:t.y-7},{x:t.x+4,y:t.y},{x:t.x,y:t.y+5},{x:t.x-4,y:t.y}],ICE,(x)=>x<t.x?4:2);
  b.cap(g.aF.s,2.3,g.aF.e,2.6,D);b.cap(g.aF.e,2.8,g.aF.h,3.6,D);b.ell(g.aF.h,1.8,1.8,SKIN);
  for(let i=0;i<3;i++){const a=ph*TAU+i*TAU/3,q={x:g.sh.x+Math.cos(a)*19,y:g.sh.y+4+Math.sin(a)*6};b.poly([{x:q.x,y:q.y-3},{x:q.x+2,y:q.y},{x:q.x,y:q.y+3},{x:q.x-2,y:q.y}],ICE,3)}
}};

// ---- Animasyonlar: [zaman, poz] anahtarları; aradaki kareler hesaplanır ----
const ease=t=>t*t*(3-2*t);
function mix(a,b,t){const o={};for(const k in b){const x=a[k]??b[k],y=b[k];o[k]=Array.isArray(y)?[lerp(x[0],y[0],t),lerp(x[1],y[1],t)]:lerp(x,y,t)}for(const k in a)if(!(k in o)&&k!=='dr')o[k]=a[k];return o}
function sample(an,t){const k=an.k;if(t<=k[0][0])return k[0][1];for(let i=0;i+1<k.length;i++)if(t<k[i+1][0])return mix(k[i][1],k[i+1][1],ease((t-k[i][0])/(k[i+1][0]-k[i][0])));return k[k.length-1][1]}
function anims(S,o,list){ // S: duruş, o: yürüyüş ayarları, list: karaktere özel saldırılar
  const P=(d={})=>({...S,...d}),A={},f=o.step,mk=(n,d,k,loop)=>A[n]={d,loop,k:k.map(([t,p])=>[t,P(p)])};
  const arm=(a,d,e=0)=>[a[0]+d,a[1]+e];
  mk('idle',48,[[0,{}],[24,{y:S.y+o.bob,aF:arm(S.aF,-4,5),aB:arm(S.aB,-4,5),h:S.h+2}],[48,{}]],1);
  const cyc=(n,d,s,l,t,sw)=>mk(n,d,[[0,{t,fF:[s,0],fB:[-s,2],aF:arm(S.aF,-sw),aB:arm(S.aB,sw),y:S.y+1}],[d/4,{t,fF:[0,0],fB:[2,l],y:S.y-1}],[d/2,{t,fF:[-s,2],fB:[s,0],aF:arm(S.aF,sw),aB:arm(S.aB,-sw),y:S.y+1}],[d*.75,{t,fF:[2,l],fB:[0,0],y:S.y-1}],[d,{t,fF:[s,0],fB:[-s,2],aF:arm(S.aF,-sw),aB:arm(S.aB,sw),y:S.y+1}]],1);
  cyc('walk',o.wd||36,f,4,S.t+3,14);cyc('back',o.wd||36,-f*.8,4,S.t-6,10);cyc('run',o.rd||24,f*1.6,8,S.t+o.runT,30);for(const k of A.run.k)k[1].c=26;
  mk('jump',16,[[0,{y:S.y+4,fF:[5,0],fB:[-5,0],c:0}],[5,{y:S.y-2,t:S.t+4,fF:[4,3],fB:[-6,0],aF:arm(S.aF,25),aB:arm(S.aB,40),c:-6}],[16,{y:S.y-2,fF:[7,10],fB:[-5,6],aB:arm(S.aB,30),c:-8}]]);
  mk('fall',12,[[0,{fF:[7,9],fB:[-5,6],c:10}],[12,{y:S.y-1,t:S.t+6,fF:[5,3],fB:[-6,6],aF:arm(S.aF,40),aB:arm(S.aB,60),c:44}]]);
  mk('land',10,[[0,{y:S.y+7,t:S.t+14,fF:[9,0],fB:[-9,0],c:30}],[10,{}]]);
  mk('block',8,[[0,{}],[4,{y:S.y+3,t:S.t-6,h:-4,fF:[9,0],fB:[-8,0],aF:o.blk||[70,85],aB:[80,80],w:o.blkW??175,c:0}],[8,{y:S.y+3,t:S.t-5,h:-4,fF:[9,0],fB:[-8,0],aF:o.blk||[70,85],aB:[80,80],w:o.blkW??175,c:0}]]);
  mk('hit',20,[[0,{}],[3,{x:-4,t:-20,h:-22,aF:[-30,30],aB:[-10,40],fF:[9,0],fB:[-6,0],c:-20}],[20,{t:-6}]]);
  mk('hit2',20,[[0,{}],[3,{y:S.y+5,t:30,h:26,aF:[10,40],aB:[10,50],fF:[7,0],fB:[-9,0],c:30}],[20,{t:8}]]);
  mk('launch',30,[[0,{t:-40,h:-25,y:0,fF:[14,8],fB:[8,3],aF:[60,20],aB:[80,20],c:30}],[30,{t:-86,h:-10,y:R0(S)-8,fF:[15,12],fB:[12,5],aF:[110,20],aB:[120,10],c:60}]]);
  const dn={t:-88,h:6,y:R0(S),x:4,fF:[17,1],fB:[14,0],aF:[-60,-20],aB:[-70,-10],w:o.dnW??-80,c:-50};
  mk('down',12,[[0,{...dn,y:R0(S)-5,fF:[17,9]}],[5,dn],[12,dn]]);
  mk('getup',22,[[0,dn],[12,{y:S.y+9,t:36,x:0,h:0,fF:[9,0],fB:[-8,0],aF:[20,30],aB:[10,20],w:S.w,c:0}],[22,{}]]);
  mk('stun',40,[[0,{t:14,h:16,aF:[8,10],aB:[4,10],y:S.y+3}],[20,{t:4,h:-8,x:3,aF:[14,10],aB:[-4,10],y:S.y+3}],[40,{t:14,h:16,aF:[8,10],aB:[4,10],y:S.y+3}]],1);
  mk('dodge',20,[[0,{}],[5,{y:S.y+6,t:36,fF:[12,2],fB:[-13,3],aF:[-30,20],aB:[-40,20],c:60}],[14,{y:S.y+6,t:30,fF:[12,2],fB:[-12,2],aF:[-30,20],aB:[-40,20],c:60}],[20,{}]]);
  mk('win',60,(o.win||[[0,{}],[16,{aF:[172,8],w:180,t:-5,h:-8}],[60,{aF:[176,6],w:180,t:-5,h:-8}]]).map(([t,p])=>[t,p]));
  for(const n in list)mk(n,list[n].at(-1)[0],list[n]);
  return A;
}
const R0=S=>S.R.leg*2-6; // yere uzanınca kalça yüksekliği
const RIG={ignar:{leg:9.8,tor:14,neck:9,hw:2.5,sw:4,up:8,fo:7},magmor:{leg:7,tor:20,neck:6,hw:8,sw:13,up:12,fo:12},kage:{leg:10.6,tor:12,neck:8.5,hw:2,sw:3,up:7,fo:7},boreal:{leg:10.2,tor:13,neck:9,hw:2,sw:3,up:7.5,fo:7},nivara:{leg:10.5,tor:12,neck:8.5,hw:1,sw:3,up:7,fo:7}};
const ST=(R,s)=>{const o={x:0,y:2,t:5,h:0,c:0,...s};Object.defineProperty(o,'R',{value:RIG[R]});return o};
const STANCE={
  ignar:ST('ignar',{y:.5,t:6,fF:[8,0],fB:[-7,0],aF:[25,55],aB:[30,70],w:140}),
  magmor:ST('magmor',{y:0,t:12,fF:[11,0],fB:[-11,0],aF:[12,24],aB:[24,30],w:0}),
  kage:ST('kage',{y:3.5,t:20,h:-8,fF:[10,0],fB:[-10,0],aF:[-20,70],aB:[50,60],w:120,w2:100}),
  boreal:ST('boreal',{y:.5,t:3,fF:[7,0],fB:[-7,0],aF:[-15,50],aB:[42,30],w:78}),
  nivara:ST('nivara',{y:-3,t:4,fF:[2,5],fB:[-2,5],aF:[28,62],aB:[30,50],w:172})};
const ANIM={
ignar:anims(STANCE.ignar,{step:9,bob:1.5,runT:16,win:[[0,{}],[16,{aF:[175,5],w:180,t:-4,h:-8}],[60,{aF:[178,2],w:180,t:-4,h:-8}]]},{
  a1:[[0,{aF:[170,40],w:235,t:-6}],[5,{aF:[185,30],w:240,t:-10}],[8,{aF:[75,5],w:75,t:18,fF:[13,0],x:3}],[12,{aF:[40,5],w:35,t:22,fF:[13,0],x:3}],[22,{}]],
  a2:[[0,{aF:[20,5],w:0,t:18,x:2}],[5,{aF:[-10,5],w:-30,t:20,x:2}],[8,{aF:[100,10],w:110,t:4,fF:[12,0],x:4}],[13,{aF:[150,20],w:190,t:-8,fF:[12,0],x:3}],[23,{}]],
  a3:[[0,{aF:[-30,80],w:88,t:-6}],[8,{aF:[-45,100],w:90,t:-12,x:-3}],[11,{aF:[85,4],w:90,t:24,fF:[17,0],fB:[-10,0],x:7}],[18,{aF:[85,4],w:90,t:22,fF:[17,0],fB:[-10,0],x:7}],[30,{}]],
  hv:[[0,{}],[8,{y:7,aF:[-20,10],w:-60,t:24}],[14,{y:8,aF:[-30,10],w:-70,t:28}],[18,{y:-3,aF:[120,10],w:130,t:-4,fF:[12,2],x:5}],[25,{y:-2,aF:[180,10],w:210,t:-14,fF:[10,0],x:4}],[40,{}]],
  air:[[0,{aF:[170,30],w:230,fF:[8,9],fB:[-4,8]}],[5,{aF:[180,30],w:240,fF:[8,9],fB:[-4,8],t:-8}],[9,{aF:[60,5],w:40,t:28,fF:[2,6],fB:[-9,9],c:40}],[22,{aF:[30,5],w:10,t:24,fF:[3,5],fB:[-8,8],c:40}]],
  sp:[[0,{}],[12,{aF:[185,10],aB:[175,20],w:190,t:-14,y:0}],[17,{aF:[190,10],aB:[180,20],w:195,t:-16,y:-1}],[20,{aF:[45,5],aB:[50,5],w:18,t:32,y:7,fF:[14,0],x:4}],[34,{aF:[45,5],aB:[50,5],w:18,t:32,y:7,fF:[14,0],x:4}],[46,{}]],
  ul:[[0,{}],[14,{aF:[176,4],aB:[-20,20],w:180,t:-6,h:-14,c:20}],[36,{aF:[178,4],aB:[-24,20],w:180,t:-8,h:-16,y:0,c:40}],[42,{aF:[40,5],aB:[40,5],w:10,t:34,y:8,fF:[14,0],x:3,c:50}],[96,{aF:[40,5],aB:[40,5],w:10,t:34,y:8,fF:[14,0],x:3,c:30}],[110,{}]]}),
magmor:anims(STANCE.magmor,{step:8,bob:1.5,wd:52,rd:40,runT:12,blk:[70,75],win:[[0,{}],[14,{aF:[150,30],aB:[150,30],t:-8,h:0}],[28,{aF:[80,80],aB:[80,80],t:6}],[42,{aF:[150,30],aB:[150,30],t:-8}],[60,{aF:[150,30],aB:[150,30],t:-8}]]},{
  a1:[[0,{aF:[-30,30],t:0}],[10,{aF:[-60,20],t:-8,x:-3}],[14,{aF:[80,8],t:26,fF:[17,0],x:7}],[20,{aF:[90,10],t:26,fF:[17,0],x:7}],[34,{}]],
  a2:[[0,{aB:[-20,30],t:16,x:4}],[10,{aB:[-50,30],t:10,x:2}],[14,{aB:[95,30],t:22,x:9,fB:[-4,0]}],[21,{aB:[130,30],t:14,x:8,fB:[-4,0]}],[36,{}]],
  hv:[[0,{}],[14,{aF:[165,20],aB:[165,20],t:-14,y:-2}],[21,{aF:[172,20],aB:[172,20],t:-18,y:-3}],[25,{aF:[45,10],aB:[55,10],t:36,y:5,x:5}],[40,{aF:[45,10],aB:[55,10],t:36,y:5,x:5}],[54,{}]],
  air:[[0,{aF:[165,20],aB:[165,20],t:-10,fF:[9,6],fB:[-7,5]}],[8,{aF:[172,20],aB:[172,20],t:-14,fF:[9,6],fB:[-7,5]}],[12,{aF:[30,10],aB:[40,10],t:34,fF:[8,8],fB:[-10,8]}],[30,{aF:[30,10],aB:[40,10],t:34,fF:[8,8],fB:[-10,8]}]],
  sp:[[0,{}],[12,{aF:[20,10],aB:[30,10],t:36,y:6}],[24,{aF:[178,10],aB:[172,10],t:-14,y:-1}],[30,{aF:[178,10],aB:[172,10],t:-18,y:-1}],[34,{aF:[90,10],aB:[90,10],t:26,x:6}],[42,{aF:[80,10],aB:[80,10],t:24,x:6}],[56,{}]],
  ul:[[0,{}],[18,{aF:[-30,50],aB:[-20,50],t:34,y:7}],[30,{aF:[170,10],aB:[170,10],t:-12,y:-4,fF:[9,6],fB:[-9,4]}],[50,{aF:[175,10],aB:[175,10],t:-12,y:-4,fF:[9,8],fB:[-9,6]}],[55,{aF:[40,5],aB:[50,5],t:38,y:7}],[92,{aF:[40,5],aB:[50,5],t:38,y:7}],[110,{}]]}),
kage:anims(STANCE.kage,{step:11,bob:1.2,wd:28,rd:18,runT:18,blk:[80,70],blkW:200,win:[[0,{}],[14,{t:-2,y:0,aF:[60,110],aB:[70,100],w:190,w2:170,fF:[4,0],fB:[-4,0],h:4}],[60,{t:-2,y:0,aF:[60,110],aB:[70,100],w:190,w2:170,fF:[4,0],fB:[-4,0],h:4}]]},{
  a1:[[0,{aF:[-40,60],w:20}],[3,{aF:[-50,70],w:10,t:10}],[5,{aF:[85,5],w:95,t:28,fF:[14,0],x:5}],[9,{aF:[110,10],w:140,t:24,fF:[14,0],x:5}],[15,{}]],
  a2:[[0,{aB:[140,40],w2:220,x:4}],[3,{aB:[160,40],w2:230,t:10,x:4}],[5,{aB:[70,5],w2:70,t:32,x:7,fF:[14,0]}],[9,{aB:[30,5],w2:20,t:34,x:7,fF:[14,0]}],[15,{}]],
  a3:[[0,{x:4,aF:[150,30],w:220}],[4,{x:4,aF:[170,30],w:240,t:4,y:2}],[7,{x:8,aF:[60,5],w:60,aB:[60,5],w2:80,t:34,fF:[16,0]}],[11,{x:8,aF:[20,5],w:10,aB:[30,5],w2:30,t:36,fF:[16,0]}],[18,{}]],
  a4:[[0,{x:4,t:0}],[6,{x:2,t:-14,aF:[-60,20],aB:[-50,20],w:-60,w2:-40,fF:[4,8]}],[9,{x:6,t:-30,y:0,fF:[24,17],fB:[0,0],aF:[-40,20],aB:[10,20],w:-60,w2:0}],[15,{x:6,t:-30,y:0,fF:[24,17],fB:[0,0],aF:[-40,20],aB:[10,20],w:-60,w2:0}],[25,{}]],
  hv:[[0,{}],[8,{y:9,t:30,aF:[-30,20],aB:[-20,20],w:-50,w2:-40}],[11,{y:-2,t:-24,fF:[17,28],fB:[-1,0],aF:[-60,10],aB:[60,10],w:-80,w2:60,x:4}],[17,{y:-2,t:-28,fF:[13,33],fB:[-1,0],aF:[-60,10],aB:[60,10],w:-80,w2:60,x:4}],[32,{}]],
  air:[[0,{fF:[8,10],fB:[-6,8]}],[3,{aF:[170,20],aB:[180,20],w:200,w2:220,t:0,fF:[8,10],fB:[-6,8]}],[6,{aF:[60,5],aB:[80,5],w:50,w2:80,t:40,fF:[-4,10],fB:[-12,12],c:50}],[18,{aF:[20,5],aB:[40,5],w:0,w2:30,t:40,fF:[-4,10],fB:[-12,12],c:50}]],
  sp:[[0,{y:9,t:30}],[8,{y:10,t:34,aF:[60,100],aB:[70,90],w:180,w2:170}],[14,{aF:[180,20],aB:[170,20],w:230,w2:220,t:-4,y:0}],[18,{aF:[50,5],aB:[70,5],w:40,w2:70,t:36,fF:[16,0],x:6,y:5}],[24,{aF:[20,5],aB:[40,5],w:10,w2:40,t:36,fF:[16,0],x:6,y:5}],[36,{}]],
  ul:[[0,{y:8,t:28}],[16,{t:0,y:3,aF:[60,110],aB:[70,100],w:185,w2:175}],[70,{y:10,t:36,aF:[-60,10],aB:[-50,10],w:-80,w2:-70,fF:[16,0],fB:[-14,0]}],[96,{y:10,t:36,aF:[-60,10],aB:[-50,10],w:-80,w2:-70,fF:[16,0],fB:[-14,0]}],[108,{}]]}),
boreal:anims(STANCE.boreal,{step:9,bob:1.2,runT:14,blkW:80,win:[[0,{}],[16,{aB:[172,4],w:178,t:-3,h:-8}],[60,{aB:[174,4],w:178,t:-3,h:-8}]]},{
  a1:[[0,{aB:[86,2],w:90,dr:.01,aF:[70,30]}],[7,{aB:[88,2],w:90,dr:1,aF:[-80,160],t:-3,fF:[10,0],fB:[-9,0]}],[9,{aB:[88,2],w:90,dr:1,aF:[-82,160],t:-4,fF:[10,0],fB:[-9,0]}],[10,{aB:[92,2],w:92,aF:[-70,60],t:0,fF:[10,0],fB:[-9,0]}],[20,{}]],
  a2:[[0,{aB:[160,20],w:200,t:-4}],[5,{aB:[175,20],w:210,t:-8}],[8,{aB:[70,5],w:60,t:22,fF:[14,0],x:4}],[13,{aB:[30,5],w:20,t:24,fF:[14,0],x:4}],[23,{}]],
  hv:[[0,{aB:[86,2],w:90,dr:.01,aF:[70,30]}],[12,{y:6,aB:[88,2],w:90,dr:1,aF:[-80,160],t:-4,fF:[12,0],fB:[-12,0]}],[23,{y:7,aB:[88,2],w:90,dr:1.3,aF:[-84,164],t:-8,fF:[12,0],fB:[-12,0]}],[24,{y:5,aB:[94,2],w:96,aF:[-90,40],t:-12,x:-4,fF:[12,0],fB:[-12,0]}],[42,{}]],
  air:[[0,{aB:[60,2],w:55,dr:.01,aF:[50,30],fF:[7,9],fB:[-4,6]}],[7,{aB:[55,2],w:55,dr:1,aF:[-110,160],t:14,fF:[7,9],fB:[-4,6]}],[8,{aB:[60,2],w:55,aF:[-100,40],t:8,fF:[7,9],fB:[-4,6]}],[20,{aB:[60,2],w:60,aF:[-50,40],fF:[7,8],fB:[-4,6]}]],
  sp:[[0,{aB:[86,2],w:90,dr:.01,aF:[70,30]}],[10,{aB:[90,2],w:92,dr:1,aF:[-80,160],t:-6,y:0}],[17,{aB:[90,2],w:92,dr:1.2,aF:[-82,164],t:-8,y:0}],[18,{aB:[96,2],w:94,aF:[-90,40],t:-10,x:-3}],[36,{}]],
  ul:[[0,{}],[12,{aB:[130,2],w:135,dr:.01,aF:[100,30],t:-10,h:-20}],[30,{aB:[135,2],w:138,dr:1,aF:[-35,160],t:-16,h:-24,fF:[11,0],fB:[-10,0]}],[40,{aB:[135,2],w:138,dr:1.3,aF:[-38,164],t:-18,h:-24,fF:[11,0],fB:[-10,0]}],[41,{aB:[140,2],w:140,aF:[-60,40],t:-18,h:-24,fF:[11,0],fB:[-10,0]}],[92,{aB:[140,2],w:140,aF:[-30,40],t:-12,h:-22,fF:[11,0],fB:[-10,0]}],[104,{}]]}),
nivara:anims(STANCE.nivara,{step:2,bob:-3,wd:60,rd:48,runT:18,blkW:178,dnW:-95,win:[[0,{}],[18,{aF:[150,10],aB:[140,10],w:176,t:-6,h:-10,y:-7,fF:[2,10],fB:[-2,10]}],[60,{aF:[155,10],aB:[145,10],w:176,t:-6,h:-10,y:-5,fF:[2,8],fB:[-2,8]}]]},{
  a1:[[0,{aF:[-10,70],w:160}],[6,{aF:[-30,80],w:190,t:-6}],[9,{aF:[80,10],w:100,t:14,x:3,c:20}],[14,{aF:[85,10],w:95,t:12,x:3,c:20}],[22,{}]],
  a2:[[0,{aB:[-10,60]}],[6,{aB:[-30,60],t:-6}],[9,{aB:[88,4],t:14,x:4,c:20}],[14,{aB:[92,4],t:12,x:4,c:20}],[22,{}]],
  a3:[[0,{aF:[150,20],w:200}],[8,{aF:[170,20],w:220,t:-12}],[12,{aF:[60,10],w:60,t:22,x:5,c:30}],[18,{aF:[50,10],w:50,t:22,x:5,c:30}],[32,{}]],
  hv:[[0,{}],[12,{aF:[150,10],w:178,aB:[120,20],y:-7,fF:[2,10],fB:[-2,10],t:-6}],[17,{aF:[155,10],w:178,aB:[130,20],y:-8,fF:[2,11],fB:[-2,11],t:-8}],[20,{aF:[50,20],w:178,aB:[60,10],y:2,fF:[2,0],fB:[-2,0],t:12}],[32,{aF:[50,20],w:178,aB:[60,10],y:2,fF:[2,0],fB:[-2,0],t:10}],[44,{}]],
  air:[[0,{aF:[140,20],w:170}],[6,{aF:[160,20],w:210,t:-8}],[9,{aF:[50,10],w:50,t:24,c:40}],[22,{aF:[40,10],w:40,t:20,c:40}]],
  sp:[[0,{}],[14,{aF:[-40,60],aB:[-30,60],w:200,t:-10,c:-10}],[18,{aF:[88,5],aB:[92,5],w:120,t:16,x:4,c:36}],[34,{aF:[88,5],aB:[92,5],w:120,t:14,x:4,c:30}],[46,{}]],
  ul:[[0,{}],[20,{aF:[165,5],aB:[160,5],w:180,t:-8,h:-16,y:-12,fF:[2,16],fB:[-2,16],c:20}],[88,{aF:[172,5],aB:[165,5],w:180,t:-10,h:-18,y:-14,fF:[2,18],fB:[-2,18],c:36}],[104,{}]]})};

// ---- Kare önbelleği ----
const frameCache=new Map(),HUE={ignar:[190,1],magmor:[165,.9],kage:[140,1],boreal:[150,1],nivara:[95,1]};
const COSN=['Klasik','Zıt renk','Şafak','Derin','Gümüş'],HB=(id,k)=>k===1?(HUE[id]||[150,1]):[null,null,[55,1.05],[-55,1],[0,.12]][k];
function frame(id,an,tick,alt=0,S=1,hat=''){
  const A=ANIM[id][an],d=A.d,t=A.loop?((tick%d)+d)%d:Math.min(tick,d),q=Math.floor(t/2)*2,ph=A.loop?q/d:(q/36)%1,k=id+an+q+'|'+alt+S+hat;
  let f=frameCache.get(k);if(f){return f}
  const b=new Buf(CW,CH,S),p=sample(A,t<2&&!A.loop?0:Math.min(q+1,d));DRAW[id](b,p,ph,RIG[id]);
  b.finish();if(alt)b.hue(...HB(id,alt));
  if(hat&&HATS[hat]){const h=headPos(id,p);HATS[hat].d(b,h,ph)}
  if(frameCache.size>3400)for(const z of frameCache.keys()){frameCache.delete(z);if(frameCache.size<2400)break}
  f=b.canvas();f.S=S;frameCache.set(k,f);return f;
}
function flash(c,color='#fff'){const k=color;c._f??={};if(c._f[k])return c._f[k];const o=document.createElement('canvas');o.width=c.width;o.height=c.height;const x=o.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=color;x.fillRect(0,0,o.width,o.height);return c._f[k]=o}

const HEAD={};
function headPos(id,p){return HEAD[id]?HEAD[id](p,rigOf(RIG[id],p)):{...rigOf(RIG[id],p).hd,r:8}}
function headShot(id,w,h,alt=0,hat=''){const c=document.createElement('canvas');c.width=w;c.height=h;const p=headPos(id,STANCE[id]);c.getContext('2d').drawImage(frame(id,'idle',0,alt,1,hat),Math.round(p.x-w/2+1),Math.round(p.y-h/2-1),w,h,0,0,w,h);return c}


// ---- İkinci bölüm karakterleri ----
const REDF=['#3a0508','#8e1414','#d02a1c','#f4602a','#ffb060'],GOLD=['#3f2006','#9a5a12','#dc9a26','#ffd05a','#fff4bd'],WHT=['#2a3350','#8d9cba','#cad5e8','#f4f8ff','#ffffff'],BLT=['#1a2a6a','#2f7fe0','#58d0ff','#fff36a','#ffffff'],YEL=['#2b2208','#8f6c10','#dcae1e','#ffe352','#fffcd6'],SUIT=['#0a0f20','#1b2645','#2e4070','#5069a8','#8fb0e8'],REDM=['#1c090b','#5e1a1d','#9b2a2b','#d54d40','#ff9c7c'],STL=['#12141c','#343a4c','#5a6379','#8d98b0','#cdd6e6'],WOOD=['#1a0f08','#3f2614','#64401f','#8e6231','#bb8d50'],LEAF=['#0c2410','#1f5a22','#3c8f2e','#77c23f','#c6ec7a'],POIS=['#1d0b2e','#54208a','#8b3cc8','#b7e04a','#eaffa0'],BONE=['#3a2f2c','#96897a','#cfc4ad','#f3ecd8','#ffffff'],SOUL=['#06302c','#12776a','#2fc4a0','#8dffd6','#ecfff8'],BLK=['#050409','#14111e','#232033','#3b364f','#5d5675'],TENT=['#2a0d33','#6a2370','#a83e96','#dc6fb4','#ffb9d6'],CREAM=['#4a3528','#b39474','#dcc29c','#f7e6c4','#fff8e4'],TIME=['#08303a','#137083','#23a9b0','#7fe6d8','#e4fff8'],LGT=['#a85a10','#f0a52a','#ffd968','#fff3b4','#ffffff'],SEAB=['#0c0716','#1c1030','#2c1a4a','#4a2f74','#7450a8'],HAIRO=['#3a1206','#8a3410','#c65a1c','#f08a34','#ffc070'];
const WP=(s,w)=>{const u=dir(w),n={x:u.y,y:-u.x};return(l,k=0)=>({x:s.x+u.x*l+n.x*k,y:s.y+u.y*l+n.y*k})};
// kol: omuzda dolgun, dirsekte ince, ön kolda kas, bilekte dar, ucunda yumruk
const limb=(b,a,r1,r2,S,T=S)=>{const m={x:lerp(a.e.x,a.h.x,.35),y:lerp(a.e.y,a.h.y,.35)},u={x:lerp(a.s.x,a.e.x,.4),y:lerp(a.s.y,a.e.y,.4)};b.cap(a.s,r1*.95,u,r1*.98,S);b.cap(u,r1*.98,a.e,r2*.74,S);b.cap(a.e,r2*.76,m,r2*.98,T);b.cap(m,r2*.98,a.h,r2*.62,T);b.ell(a.h,Math.max(1.8,r2*.8),Math.max(1.7,r2*.74),T)};
const O=(p,x,y)=>({x:p.x+x,y:p.y+y});
function wing(b,p,a0,n,len,ramp,ph,amp=10,tip){const f=Math.sin(ph*TAU)*amp;for(let i=n-1;i>=0;i--){const a=a0+i*14-f*(1-i/n*.4),l=len*(1-i*.085),m=at(p,a,l*.55),e=at(m,a+9,l*.45);b.cap(p,2.4,m,2.5,ramp);b.cap(m,2.5,e,1,ramp);if(tip)b.line(m,e,tip)}b.cap(p,3,at(p,a0-f,len*.4),2.4,ramp)}
const cloth=(b,g,bx,hw,S,ph,top=4,h=4)=>{const by=GY-2,w=g.hip,m=[];for(let i=0;i<=8;i++)m.push({x:bx-hw+i*hw/4+Math.sin(ph*TAU+i)*1.6,y:by-(i%2?0:h)+Math.sin(ph*TAU*1+i*2)*1.2});b.poly([O(w,-top,-4),...m,O(w,top,-4)],S,(x,y)=>{const k=(x-lerp(w.x,bx,(y-w.y)/18))/(top+(y-w.y)*.5);return k<-.6?4:k<-.15?3:k<.45?2:1})};
Object.assign(DRAW,{
solara(b,p,ph,R){const g=rigOf(R,p);
  wing(b,O(g.sh,-1,2),212-p.c*.3,6,33,REDF,ph,p.fl??10,FIRE[3]);
  for(const a of[-34,-52])b.ribbon(chain(g.hip,5,4.4,a-p.c*.4,-4,ph+a,12),2.4,.8,REDF);
  limb(b,g.aB,2.7,2.3,REDF,GOLD);for(let i=-1;i<2;i++)b.line(g.aB.h,at(g.aB.h,p.aB[0]+p.aB[1]+i*22,6),GOLD[4]);
  for(const l of[g.lB,g.lF]){b.cap(l.h,3.5,l.k,2.6,REDF);b.cap(l.k,2.2,l.f,1.7,GOLD);for(const x of[-3,2,5])b.line(l.f,{x:l.f.x+x,y:l.f.y+2},GOLD[3],2)}
  b.cap(g.hip,4,O(g.sh,0,3),5.6,REDF);b.poly([O(g.sh,-3,1),O(g.sh,6,1),O(g.sh,5,7),O(g.sh,1,11),O(g.sh,-2,7)],GOLD,3);b.px(g.sh.x+2,g.sh.y+5,FIRE[1]);b.px(g.sh.x+2,g.sh.y+6,FIRE[1]);
  const h=g.hd;for(let i=0;i<4;i++)b.cap(O(h,-2,-3),2.2,at(O(h,-2,-3),232-i*17+Math.sin(ph*TAU)*4,15-i*2),.8,REDF);flame(b,O(h,-1,-5),9,2.6,ph,2);
  b.ell(h,7,7.2,REDF);b.poly([O(h,1,-3),O(h,7,-1),O(h,13,3),O(h,6,4),O(h,2,3)],GOLD,(x,y)=>y<h.y+1?4:2);b.line(O(h,3,-2),O(h,5,-1),'#fff',2);b.px(h.x+5,h.y-1,'#31060a');b.line(O(h,0,-5),O(h,6,-4),GOLD[3],2);
  limb(b,g.aF,3,2.5,REDF,GOLD);for(let i=-1;i<2;i++)b.line(g.aF.h,at(g.aF.h,p.aF[0]+p.aF[1]+i*22,7),GOLD[4]);b.ell(O(g.aF.s,0,-1),4,3.4,GOLD)},
shiro(b,p,ph,R){const g=rigOf(R,p),D=['#101a33','#1f3a66','#2f5f97','#5a9bd0','#a6dcf5'];
  const s=O(g.hip,-3,-2);b.cap(s,1.6,at(s,-62-p.c*.2,20),1.3,D);
  limb(b,g.aB,3,2.6,D,WHT);
  for(const l of[g.lB,g.lF]){b.poly([O(l.h,-4,-1),O(l.h,4,-1),O(l.k,5,1),O(l.f,5,-2),O(l.f,-5,-2),O(l.k,-4,1)],D,(x)=>x<l.k.x-1?3:x%4<1?1:2);boot(b,l.f,2.2,WHT,1.6)}
  b.cap(g.hip,4.4,O(g.sh,0,3),6,WHT);for(let i=0;i<3;i++)b.line(O(g.sh,-5,5+i*3),O(g.sh,6,5+i*3),D[2+i%2]);b.poly([O(g.hip,-6,-2),O(g.hip,6,-2),O(g.hip,7,5),O(g.hip,-7,5)],WHT,(x)=>((x|0)%4)?3:1);b.line(O(g.hip,-5,-2),O(g.hip,5,-2),ICE[1],3);
  const h=g.hd;b.ell(h,7.2,7.4,WHT);b.poly([O(h,-8,2),O(h,-9,6),O(h,-2,6),O(h,-1,0)],WHT,2);b.poly([O(h,0,-1),O(h,7,-1),O(h,7,5),O(h,4,8),O(h,1,6)],BONE,4);
  b.line(O(h,2,1),O(h,4,2),ICE[1],2);b.line(O(h,6,1),O(h,7,1),ICE[1],2);b.line(O(h,2,5),O(h,6,5),'#b03a3a');b.line(O(h,-6,-2),O(h,8,-2),D[2],3);
  b.poly([O(h,2,-3),O(h,-3,-14),O(h,0,-13),O(h,5,-5)],ICE,3);b.poly([O(h,4,-3),O(h,11,-12),O(h,12,-9),O(h,7,-3)],ICE,4);
  const P=WP(g.aF.h,p.w);b.line(P(-6),P(3),D[3],3);b.poly([P(4,-1.2),P(26,-2),P(33,-.6),P(26,1.2),P(4,1.2)],ICE,(x,y)=>((x-g.aF.h.x)*(P(0,1).x-P(0).x)+(y-g.aF.h.y)*(P(0,1).y-P(0).y))>0?4:3);b.line(P(3,-3),P(3,3),GOLD[3],2);
  limb(b,g.aF,3.2,2.7,D,WHT);b.poly([O(g.aF.s,-5,-3),O(g.aF.s,4,-4),O(g.aF.s,5,4),O(g.aF.s,-6,5)],WHT,(x,y)=>((y|0)%3)?3:1)},
glacius(b,p,ph,R){const g=rigOf(R,p),F=['#4b6384','#a4bdd6','#d5e4f1','#f7fcff','#ffffff'],B=['#0e2f52','#235f92','#3f97c8','#86d0ee','#d8f6ff'],tc={x:(g.hip.x+g.sh.x)/2-1,y:(g.hip.y+g.sh.y)/2-1};
  const tuft=(c,rx,ry,n,s=0)=>{for(let i=0;i<n;i++){const a=i*TAU/n+s,q={x:c.x+Math.cos(a)*rx*.88,y:c.y+Math.sin(a)*ry*.88};b.cap(q,2.4,{x:q.x+Math.cos(a+.5)*5,y:q.y+Math.sin(a+.5)*4+1.5},.6,F)}};
  const arm=a=>{b.cap(a.s,6.5,a.e,5.5,F);b.cap(a.e,6,a.h,6.8,F);for(let i=0;i<3;i++)b.cap(O(a.e,-3+i*3,3),1.8,O(a.e,-5+i*3,8),.5,F);b.ell(a.h,7,6.4,B);const v=Math.atan2(a.h.y-a.e.y,a.h.x-a.e.x);for(let i=-1;i<2;i++)b.cap({x:a.h.x+Math.cos(v+i*.5)*5,y:a.h.y+Math.sin(v+i*.5)*5},1.7,{x:a.h.x+Math.cos(v+i*.4)*13,y:a.h.y+Math.sin(v+i*.4)*13},.4,ICE)};
  arm(g.aB);for(const l of[g.lB,g.lF]){b.cap(l.h,7,l.k,6,F);b.cap(l.k,6,l.f,5.6,F);b.ell(O(l.f,2,0),7,4,B)}
  tuft(tc,19,16,13);b.ell(tc,18,16,F);b.ell(O(tc,6,3),10,9,B);for(let i=0;i<6;i++)b.cap(O(tc,-10+i*4,-5+(i%3)*4),1.7,O(tc,-12+i*4,0+(i%3)*4),.5,F);
  const h=g.hd;for(const[s,k]of[[-1,0],[1,1]]){const c=[O(h,s*5,-5),O(h,s*11,-9),O(h,s*14,-15),O(h,s*11+(k?1:-1),-21)];b.ribbon(c,3,.7,B);b.px(c[1].x,c[1].y,B[4])}
  tuft(h,9,8,9,.3);b.ell(h,9.5,8.5,F);b.ell(O(h,4,2),7,6,B);b.line(O(h,1,-1),O(h,4,0),'#fff',2);b.line(O(h,8,-1),O(h,9,-1),'#fff',2);b.px(h.x+3,h.y,'#ff5a4a');b.px(h.x+9,h.y,'#ff5a4a');b.line(O(h,1,5),O(h,9,5),B[0],2);for(const x of[2,5,8])b.line(O(h,x,5),O(h,x,x===5?6:8),'#fff');
  arm(g.aF)},
volt(b,p,ph,R){const g=rigOf(R,p),z=(ph*8|0);
  limb(b,g.aB,2.8,2.5,SUIT,YEL);
  for(const l of[g.lB,g.lF]){shank(b,l,3.4,2.9,SUIT,YEL);boot(b,l.f,2.6,SUIT,1.7);b.line(O(l.k,0,1),O(l.f,0,-3),BLT[2])}
  b.cap(g.hip,4.2,O(g.sh,0,3),5.6,SUIT);b.poly([O(g.sh,-5,0),O(g.sh,6,0),O(g.sh,5,6),O(g.sh,1,10),O(g.sh,-4,6)],YEL,(x,y)=>x<g.sh.x-1?4:3);b.lines([O(g.sh,3,1),O(g.sh,0,5),O(g.sh,3,5),O(g.sh,0,9)],SUIT[1],2);b.line(O(g.hip,-4,-1),O(g.hip,4,-1),BLT[2],2);
  const h=g.hd;for(const[a,l]of[[232,17],[214,15],[196,14],[178,12],[158,10],[252,13]])b.cap(O(h,-1,-2),3.4,at(O(h,-1,-2),a+Math.sin(ph*TAU+a)*3-p.c*.2,l),.5,YEL);
  b.ell(h,6.8,7,YEL);b.ell(O(h,3,2),4.6,4.6,FACE);b.poly([O(h,0,-2),O(h,8,-2),O(h,8,2),O(h,0,2)],SUIT,2);b.line(O(h,2,0),O(h,7,0),BLT[2],2);b.line(O(h,2,0),O(h,3,0),'#fff');b.poly([O(h,-3,-5),O(h,7,-5),O(h,4,-2),O(h,1,-3),O(h,-1,-1)],YEL,3,0);b.line(O(h,4,5),O(h,6,5),SKIN[0]);
  const P=WP(g.aF.h,p.w),J=[P(4)];for(let i=1;i<=6;i++)J.push(P(4+i*4.6,(i%2?1:-1)*((z+i)%3?2.6:1.4)*(1-i/9)));b.line(P(-4),P(3),SUIT[3],3);b.lines(J,BLT[1],3);b.lines(J,BLT[3],2);b.lines(J,'#fff');b.line(P(3,-4),P(3,4),YEL[3],3);
  for(let i=0;i<3;i++){const a=((z*77+i*131)%360)*Math.PI/180,q=O(g.sh,Math.cos(a)*15,8+Math.sin(a)*16);b.line(q,O(q,(z+i)%2?3:-3,3),BLT[2+(i%2)])}
  limb(b,g.aF,3,2.6,SUIT,YEL);b.ell(O(g.aF.s,-.5,-1),4.6,3.8,YEL)},
titan9(b,p,ph,R){const g=rigOf(R,p),q=rad(p.t),tc={x:(g.hip.x+g.sh.x)/2,y:(g.hip.y+g.sh.y)/2-2},T=(x,y)=>({x:tc.x+x*Math.cos(q)-y*Math.sin(q),y:tc.y+x*Math.sin(q)+y*Math.cos(q)}),box=(x0,y0,x1,y1,S,t)=>b.poly([T(x0+2,y0),T(x1-2,y0),T(x1,y0+2),T(x1,y1-2),T(x1-2,y1),T(x0+2,y1),T(x0,y1-2),T(x0,y0+2)],S,t??((x,y)=>y<tc.y+y0+5?4:x<tc.x-4?3:x>tc.x+x1-6?1:2)),bl=(ph*4|0)%2;
  const arm=(a,c)=>{b.cap(a.s,5,a.e,4,STL);b.cap(a.e,6,a.h,7,REDM);b.line(O(a.e,-3,-2),O(a.h,-4,-3),REDM[4]);if(c){const P=WP(a.h,p.aF[0]+p.aF[1]);b.cap(P(4),5.5,P(13),5.2,STL);b.cap(P(12),3.4,P(14),3.2,[STL[0],FIRE[1],FIRE[2],FIRE[3],FIRE[4]])}else{b.ell(a.h,7.5,7,STL);b.line(O(a.h,3,-5),O(a.h,6,1),STL[0]);b.line(O(a.h,0,-1),O(a.h,3,4),STL[0])}};
  arm(g.aB);for(const l of[g.lB,g.lF]){b.cap(l.h,5,l.k,4,STL);b.poly([O(l.k,-6,-2),O(l.k,6,-2),O(l.f,8,0),O(l.f,8,4),O(l.f,-7,4),O(l.f,-7,0)],REDM,(x,y)=>y<l.k.y+1?4:x<l.k.x-1?3:2);b.line(O(l.f,-6,2),O(l.f,7,2),STL[3],2)}
  box(-22,-20,-8,-8,STL);for(let i=0;i<4;i++)b.ell(T(-18+(i%2)*6,-17+(i>>1)*5),1.8,1.8,FIRE);
  box(-9,8,10,17,STL);box(-17,-14,18,11,REDM);box(-3,-8,14,4,STL,2);b.ell(T(6,-2),4.5,4.5,[STL[0],FIRE[1],FIRE[bl?3:2],FIRE[3],FIRE[4]]);b.line(T(-14,-3),T(-6,-3),REDM[0]);b.line(T(-14,1),T(-6,1),REDM[0]);b.line(T(-14,6),T(15,6),GOLD[3],2);for(let i=-13;i<14;i+=6)b.line(T(i,6),T(i+3,7),'#1a1208',2);
  const h=g.hd;b.poly([O(h,-7,-6),O(h,6,-6),O(h,9,-2),O(h,9,4),O(h,-7,4)],REDM,(x,y)=>y<h.y-3?4:3);b.line(O(h,0,-1),O(h,8,-1),'#120608',3);b.line(O(h,1,-1),O(h,8,-1),GOLD[3],2);b.line(O(h,2+bl*3,-1),O(h,4+bl*3,-1),'#fff',2);b.line(O(h,-5,-6),O(h,-7,-14),STL[3]);b.px(h.x-7,h.y-15,bl?'#ff5040':'#6a1a18');
  arm(g.aF,1);b.ell(g.aF.s,7,6.4,REDM);b.line(O(g.aF.s,-3,-1),O(g.aF.s,3,-1),'#fff');b.line(O(g.aF.s,0,-3),O(g.aF.s,2,3),'#fff')},
myco(b,p,ph,R){const g=rigOf(R,p),V=['#260a38','#5b1f86','#8a3bbd','#b768e0','#e6b4ff'],h=g.hd,k=rad(p.t+p.h),pf=1+Math.sin(ph*TAU)*.03+(p.pf||0);
  limb(b,g.aB,2.6,2.4,CREAM);for(const l of[g.lB,g.lF]){b.cap(l.h,3.2,l.f,2.8,CREAM);boot(b,l.f,2.8,CREAM,1.2)}
  b.cap(g.hip,6.4,O(g.sh,0,1),5.4,CREAM);b.cap(O(g.hip,-1,-3),1,O(g.hip,3,-3),1,LEAF);b.line(O(g.hip,-6,-3),O(g.hip,6,-3),LEAF[2],2);
  b.ell(O(h,1,2),6.6,5.8,CREAM);b.line(O(h,2,2),O(h,2,4),'#2a1420',2);b.line(O(h,6,2),O(h,6,4),'#2a1420');b.px(h.x+2,h.y+2,'#fff');b.px(h.x+4,h.y+6,'#a0483c');b.px(h.x+0,h.y+5,'#f09a9a');
  const Q=(x,y)=>({x:h.x+(x*Math.cos(k*.6)-y*Math.sin(k*.6))*pf,y:h.y-3+(x*Math.sin(k*.6)+y*Math.cos(k*.6))*pf}),pts=[];for(let i=0;i<=14;i++){const a=Math.PI+i*Math.PI/14;pts.push(Q(Math.cos(a)*18,Math.sin(a)*15+1))}pts.push(Q(16,4),Q(8,2),Q(0,3),Q(-8,2),Q(-16,4));
  b.poly(pts,V,(x,y)=>{const d=(x-h.x)*.5+(y-h.y+3)*.9;return d<-11?4:d<-5?3:d<3?2:1});for(const[x,y,r]of[[-9,-6,3],[0,-10,3.4],[8,-5,2.6],[-14,0,1.8],[2,-2,1.8],[14,0,1.6]])b.ell(Q(x,y),r,r*.85,[V[1],'#cfe06a','#e4f28e','#f6ffc0','#fff']);
  for(let i=0;i<4;i++){const a=(ph+i*.25)%1;b.px(h.x-14+i*9+Math.sin(a*TAU)*3,h.y+4-a*24,POIS[3])}
  limb(b,g.aF,2.9,2.7,CREAM)},
root(b,p,ph,R){const g=rigOf(R,p),sw=Math.sin(ph*TAU);
  const arm=a=>{b.cap(a.s,5,a.e,4,WOOD);b.cap(a.e,4.4,a.h,3.6,WOOD);b.cap(O(a.e,0,0),2,O(a.e,-5,-6),.7,WOOD);b.ell(O(a.e,-6,-8),3.4,2.8,LEAF);const v=Math.atan2(a.h.y-a.e.y,a.h.x-a.e.x);for(let i=-2;i<3;i++){const m={x:a.h.x+Math.cos(v+i*.42)*6,y:a.h.y+Math.sin(v+i*.42)*6};b.cap(a.h,2,m,1.6,WOOD);b.cap(m,1.5,{x:m.x+Math.cos(v+i*.2)*6,y:m.y+Math.sin(v+i*.2)*6},.4,WOOD)}};
  arm(g.aB);for(const l of[g.lB,g.lF]){b.cap(l.h,6,l.k,5,WOOD);b.cap(l.k,5,l.f,5.4,WOOD);for(const x of[-9,-4,5,11])b.cap(O(l.f,0,0),2.4,O(l.f,x,3),.8,WOOD)}
  const top=O(g.hd,0,-4);for(const[x,y,r]of[[-13,-13,8],[2,-19,9],[14,-11,7],[-20,-4,6],[17,-2,5]]){const e=O(top,x+sw*.8,y);b.cap(top,3,e,1.6,WOOD)}
  for(const[x,y,r]of[[-20,-5,7],[17,-4,6],[-13,-14,8.5],[14,-12,7.5],[1,-20,9.5]]){b.ell(O(top,x+sw,y),r,r*.8,LEAF);for(let i=0;i<4;i++)b.px(top.x+x+sw+((i*37)%r)-r*.4,top.y+y+((i*23)%r)*.6-r*.3,LEAF[4])}
  b.cap(g.hip,10,O(g.sh,0,2),12.5,WOOD);b.cap(O(g.sh,0,0),11,g.hd,8.5,WOOD);
  for(const x of[-7,-3,6,9])b.lines([O(g.sh,x,2),O(g.sh,x-1+sw*.3,10),O(g.hip,x*.8,-3)],WOOD[1]);b.cap(O(g.sh,-9,8),2.2,O(g.hip,4,-2),2,LEAF);
  const h=g.hd;b.poly([O(h,-1,-4),O(h,5,-2),O(h,4,2),O(h,0,1)],WOOD,1,0);b.poly([O(h,7,-3),O(h,10,-3),O(h,10,1),O(h,7,1)],WOOD,1,0);b.line(O(h,1,-2),O(h,3,-1),LEAF[4],2);b.line(O(h,8,-2),O(h,8,-1),LEAF[4],2);b.lines([O(h,0,6),O(h,3,8),O(h,6,6),O(h,9,8)],'#120a04',2);b.cap(O(h,5,1),2,O(h,9,3),1.4,WOOD);
  arm(g.aF);b.ell(O(g.aF.s,-2,-3),6,4,LEAF)},
reaper(b,p,ph,R){const g=rigOf(R,p),bx=GX+p.x-p.c*.3-2;
  limb(b,g.aB,3.4,3.6,BLK);cloth(b,g,bx,15,BLK,ph,5,8);
  const c=chain(O(g.sh,-4,2),6,5,-20-p.c*.6,-5,ph,16);b.ribbon(c,6,2,BLK);
  b.cap(O(g.hip,0,-4),5,O(g.sh,0,3),6.6,BLK);for(let i=0;i<3;i++)b.line(O(g.sh,0,6+i*3),O(g.sh,5,5+i*3),BONE[2]);b.line(O(g.sh,2,4),O(g.sh,2,13),BONE[1]);
  const h=g.hd;b.poly([O(h,-9,8),O(h,-9,-3),O(h,-5,-10),O(h,2,-13),O(h,7,-9),O(h,9,-2),O(h,7,2),O(h,5,9)],BLK,(x,y)=>x<h.x-4?3:y<h.y-7?4:2);
  b.ell(O(h,3,0),5.4,6,BONE);b.line(O(h,1,-1),O(h,3,0),'#0a0c10',3);b.line(O(h,6,-1),O(h,7,0),'#0a0c10',3);b.px(h.x+2,h.y,SOUL[3]);b.px(h.x+7,h.y,SOUL[3]);b.px(h.x+5,h.y+2,BONE[0]);for(let i=1;i<7;i+=2)b.line(O(h,i,4),O(h,i,6),BONE[0]);
  const P=WP(g.aF.h,p.w);b.cap(P(-18),1.2,P(27),1.2,WOOD);const B=[],D=[];for(let i=0;i<=8;i++){const a=i/8;B.push(P(27+Math.sin(a*2.2)*6-a*a*13,-2-a*27));D.push(P(23+Math.sin(a*2)*3-a*a*8.5,-2-a*26))}b.poly([...B,...D.reverse()],STL,(x,y)=>4);b.lines(B,SOUL[3]);b.ell(P(26),2.4,2.4,BONE);
  for(let i=0;i<3;i++){const a=(ph+i/3)%1;b.px(bx-10+i*10,GY-4-a*18,SOUL[a<.5?3:2])}
  limb(b,g.aF,3.8,4.2,BLK);b.ell(g.aF.h,1.9,1.9,BONE)},
seraph(b,p,ph,R){const g=rigOf(R,p),WB=['#6a5a86','#b9b4dc','#e4e2f6','#ffffff','#ffffff'],HG=['#5a3208','#c98a1c','#f0c23e','#ffe684','#fffbd8'];
  wing(b,O(g.sh,1,2),200-p.c*.3,5,28,WB,ph+.1,9);wing(b,O(g.sh,-2,3),214-p.c*.3,7,36,WB,ph,11);
  limb(b,g.aB,2.6,2.3,WB,GOLD);
  for(const l of[g.lB,g.lF]){shank(b,l,3.2,2.6,WB,GOLD);boot(b,l.f,2.2,GOLD,1.4)}
  b.cap(g.hip,4,O(g.sh,0,3),5.4,GOLD);b.line(O(g.sh,2,2),O(g.hip,1,-3),GOLD[4]);b.poly([O(g.hip,-5,-3),O(g.hip,5,-3),O(g.hip,8,6),O(g.hip,3,4),O(g.hip,0,7),O(g.hip,-4,4),O(g.hip,-8,6)],WB,(x)=>x<g.hip.x?3:2);b.px(g.sh.x+3,g.sh.y+4,ICE[2]);
  const h=g.hd;b.ribbon(chain(O(h,-3,0),5,3.6,-24-p.c*.5,-5,ph,12),4,1.2,HG);b.ell(h,7,7.2,HG);b.ell(O(h,3,1.4),4.8,5,FACE);b.poly([O(h,-3,-6),O(h,7,-5),O(h,6,-1),O(h,3,-3),O(h,0,0),O(h,-2,3)],HG,3,0);b.line(O(h,3,1),O(h,3,3),'#7a4a10',1);b.line(O(h,6,1),O(h,6,3),'#7a4a10');b.px(h.x+3,h.y+1,GOLD[4]);b.px(h.x+5,h.y+5,SKIN[1]);
  const y=h.y-12+Math.sin(ph*TAU)*1;for(let i=0;i<20;i++){const a=i*TAU/20;b.px(h.x+Math.cos(a)*7,y+Math.sin(a)*2.2,LGT[i<10?3:1])}
  const P=WP(g.aF.h,p.w);b.cap(P(-16),1,P(20),1,GOLD);b.poly([P(19,-3.4),P(25,-3),P(34),P(25,3),P(19,3.4)],LGT,(x,yy)=>4);b.line(P(18,-5),P(18,5),GOLD[3],2);
  limb(b,g.aF,2.8,2.5,WB,GOLD);b.ell(O(g.aF.s,0,-1),4.4,3.6,GOLD)},
kraken(b,p,ph,R){const g=rigOf(R,p),h={x:g.sh.x+1,y:g.sh.y-4},base=O(g.hip,0,2),q=k=>{for(let i=1;i<k.length-1;i++){b.px(k[i].x+1,k[i].y+1.6,TENT[4])}};
  const leg=(x,s,o)=>{const e={x:base.x+x,y:GY-3-(p.fF[1]+p.fB[1])*.4},c=[];for(let i=0;i<=7;i++){const t=i/7;c.push({x:lerp(base.x+x*.2,e.x,t)+Math.sin(t*5+ph*TAU+o)*2.6*t,y:lerp(base.y-6,e.y,Math.pow(t,.7))+(i===7?-3*s:0)})}b.ribbon(c,4,1.2,TENT);q(c)};
  const arm=a=>{const v=Math.atan2(a.h.y-a.e.y,a.h.x-a.e.x),c=[a.s,{x:(a.s.x+a.e.x)/2,y:(a.s.y+a.e.y)/2},a.e,{x:(a.e.x+a.h.x)/2,y:(a.e.y+a.h.y)/2},a.h];let z=a.h;for(let i=1;i<6;i++){z={x:z.x+Math.cos(v-i*.32+Math.sin(ph*TAU)*.2)*4,y:z.y+Math.sin(v-i*.32+Math.sin(ph*TAU)*.2)*4};c.push(z)}b.ribbon(c,4.4,1,TENT);q(c)};
  arm(g.aB);leg(-18,1,0);leg(17,1,1.6);b.cap(O(g.hip,0,0),7.5,O(g.sh,0,2),9,TENT);
  b.ell(O(h,-4,-7),13,15,TENT);b.ell(h,12,10,TENT);for(const[x,y,r]of[[-11,-14,2.4],[-4,-18,2],[-13,-6,1.7],[2,-14,1.6]])b.ell(O(h,x,y),r,r,[TENT[1],TENT[1],TENT[1],TENT[2],TENT[3]],0);
  b.ell(O(h,2,0),3.6,4,GOLD);b.line(O(h,3,-2),O(h,3,2),'#1a0620',2);b.ell(O(h,10,0),2,3.6,GOLD);b.line(O(h,11,-2),O(h,11,2),'#1a0620');b.line(O(h,-2,-5),O(h,5,-3),TENT[0],2);b.line(O(h,8,-3),O(h,12,-5),TENT[0],2);
  leg(-9,-1,3);leg(9,-1,4.4);leg(0,1,2.4);arm(g.aF)},
ragnar(b,p,ph,R){const g=rigOf(R,p),L=['#23130c','#54311e','#7f4d2d','#ab7245','#d5a370'],FU=['#2e2119','#6f5744','#9c8069','#c9b096','#efdcc4'];
  const c=chain(O(g.sh,-4,1),5,4.8,-16-p.c,-4,ph,10);b.ribbon(c,6,5,FU);
  limb(b,g.aB,4,3.6,SKIN,L);
  for(const l of[g.lB,g.lF]){shank(b,l,4.4,3.8,L,FU);boot(b,l.f,3.2,L)}
  b.cap(g.hip,6,O(g.sh,0,3),7.6,SKIN);b.line(O(g.sh,-6,4),O(g.hip,5,-4),L[2],3);b.line(O(g.sh,3,5),O(g.sh,5,10),SKIN[1]);b.poly([O(g.hip,-7,-2),O(g.hip,7,-2),O(g.hip,8,6),O(g.hip,-8,6)],L,(x)=>((x|0)%4)?2:1);b.line(O(g.hip,-6,-2),O(g.hip,6,-2),GOLD[2],3);b.px(g.hip.x+1,g.hip.y-1,GOLD[4]);
  const h=g.hd;b.ell(h,7,7.4,FACE);b.poly([O(h,-5,2),O(h,1,3),O(h,8,2),O(h,8,8),O(h,5,15+Math.sin(ph*TAU)),O(h,1,13),O(h,-3,10)],HAIRO,(x,y)=>(x+y)%4<1?1:x<h.x+1?3:2);b.line(O(h,3,4),O(h,7,4),HAIRO[4],2);b.line(O(h,3,0),O(h,3,1),'#2b4f7a',1);b.line(O(h,7,0),O(h,7,1),'#2b4f7a');b.line(O(h,1,-2),O(h,5,-1),HAIRO[1],2);
  b.poly([O(h,-8,-1),O(h,-6,-8),O(h,0,-10),O(h,6,-8),O(h,8,-1)],STL,(x,y)=>x<h.x-2?4:3);b.line(O(h,-8,-1),O(h,8,-1),GOLD[2],2);b.line(O(h,5,-1),O(h,5,2),STL[2],2);b.ribbon([O(h,-6,-4),O(h,-13,-7),O(h,-14,-14)],2.6,.8,BONE);b.ribbon([O(h,6,-4),O(h,12,-7),O(h,13,-14)],2.6,.8,BONE);
  const P=WP(g.aF.h,p.w);b.cap(P(-10),1.4,P(27),1.4,L);b.poly([P(17,2),P(14,11),P(20,13),P(28,12),P(31,8),P(26,2)],STL,(x,y)=>3);b.poly([P(17,-2),P(14,-11),P(20,-13),P(28,-12),P(31,-8),P(26,-2)],STL,4);b.lines([P(14,11),P(20,13),P(28,12)],'#fff');b.line(P(21,-3),P(22,3),GOLD[3],3);
  limb(b,g.aF,4.2,3.7,SKIN,L);for(let i=0;i<4;i++)b.cap(O(g.aF.s,-4+i*3,-2),2.6,O(g.aF.s,-7+i*4,4),.8,FU);b.ell(O(g.aF.s,-1,-2),6,4,FU)},
orbix(b,p,ph,R){const g=rigOf(R,p),c={x:(g.hip.x+g.sh.x)/2,y:(g.hip.y+g.sh.y)/2-4},gl=p.gl||0,E=['#083a2c','#13966a','#3fe0a0','#a8ffd8','#ffffff'],k=rad(p.t),orb=i=>{const a=ph*TAU+i*TAU/4;return{q:{x:c.x+Math.cos(a)*23,y:c.y+Math.sin(a)*8+Math.cos(a)*4},z:Math.sin(a)}};
  for(let i=0;i<4;i++){const o=orb(i);if(o.z<0){b.ell(o.q,3.6,3.6,STL);b.px(o.q.x,o.q.y,E[3])}}
  for(let i=0;i<4;i++)flame2(b,{x:c.x-4+i*2.6,y:c.y+13},5+((i+ph*8|0)%3)*2,E);
  b.ell(c,14.5,14.5,STL);b.lines([O(c,-13,-4),O(c,-6,-6),O(c,2,-13)],STL[0]);b.lines([O(c,-12,6),O(c,-4,8),O(c,4,13)],STL[0]);b.line(O(c,-9,-1),O(c,-9,3),E[2],2);b.line(O(c,-5,-10),O(c,-3,-11),'#fff',2);
  const e={x:c.x+6+Math.sin(k)*3,y:c.y+Math.sin(k)*6};b.ell(e,7.5,7.5,['#06080c','#10141c','#171d28','#222a38','#2f3a4c']);b.ell(e,4.2+gl*2,4.2+gl*2,E);b.px(e.x-1,e.y-2,'#fff');b.px(e.x-2,e.y-1,'#fff');
  for(let i=0;i<4;i++){const o=orb(i);if(o.z>=0){b.ell(o.q,4,4,STL);b.line(O(o.q,-1,0),O(o.q,1,0),E[3],2)}}},
bones(b,p,ph,R){const g=rigOf(R,p),CO=['#1f060c','#5a1420','#8f2230','#c23c40','#ee7a66'],HT=['#07070c','#1b1a26','#2f2d3f','#4a4760','#726e8c'];
  const c=chain(O(g.sh,-2,3),5,4.6,-14-p.c,-3,ph,12);b.ribbon(c,5,4.4,CO);
  limb(b,g.aB,2.6,1.4,CO,BONE);b.ell(g.aB.h,2,2,BONE);
  for(const l of[g.lB,g.lF]){b.cap(l.h,1.5,l.k,1.2,BONE);b.ell(l.k,2,2,BONE);b.cap(l.k,1.2,l.f,1.2,BONE);boot(b,l.f,2.5,HT,1.7);b.cap(O(l.f,0,-4),2.4,O(l.f,0,-1),2.4,HT)}
  b.cap(g.hip,1.6,g.sh,1.6,BONE);for(let i=0;i<4;i++)b.cap(O(g.sh,-4+i*.4,3+i*2.6),.9,O(g.sh,5-i*.6,4+i*2.6),.9,BONE);b.ell(g.hip,4.4,2.6,BONE);b.poly([O(g.sh,-6,-1),O(g.sh,-1,0),O(g.hip,-1,2),O(g.hip,-7,5)],CO,(x)=>3);b.line(O(g.hip,-5,-2),O(g.hip,5,-2),L0[2],2);b.px(g.hip.x+2,g.hip.y-2,GOLD[4]);
  const h=g.hd;b.ell(O(h,0,-1),6.8,6.4,BONE);b.cap(O(h,2,4),2.8,O(h,5,4),2.6,BONE);b.ell(O(h,2,0),2,2.2,HT,0);b.ell(O(h,6,0),1.5,2,HT,0);b.px(h.x+2,h.y,'#ffcf5a');b.px(h.x+6,h.y,'#ffcf5a');b.px(h.x+5,h.y+2,BONE[0]);for(let i=1;i<7;i+=2)b.line(O(h,i,4),O(h,i,5),BONE[0]);
  b.poly([O(h,-11,-4),O(h,-6,-7),O(h,-3,-14),O(h,3,-15),O(h,8,-12),O(h,8,-7),O(h,13,-5),O(h,8,-3),O(h,-6,-3)],HT,(x,y)=>y<h.y-10?4:x<h.x?3:2);b.lines([O(h,-10,-4),O(h,0,-6),O(h,12,-5)],GOLD[3]);b.ell(O(h,3,-10),1.8,1.8,BONE,0);b.line(O(h,1,-8),O(h,5,-8),BONE[3]);
  const P=WP(g.aF.h,p.w),B=[],D=[];for(let i=0;i<=6;i++){const a=i/6;B.push(P(4+a*23,-1.5-Math.sin(a*2)*4));D.push(P(4+a*23,1.5-Math.sin(a*2)*4+(1-a)*1.6))}b.line(P(-4),P(2),GOLD[2],3);b.poly([...B,...D.reverse()],STL,4);b.lines([P(3,-4),P(1,-5),P(-4,-3)],GOLD[3],2);
  limb(b,g.aF,3,1.5,CO,BONE);b.ell(g.aF.h,2.1,2.1,BONE);b.ell(O(g.aF.s,0,-1),4,3,GOLD)},
chronos(b,p,ph,R){const g=rigOf(R,p),RB=['#0a1c33','#17395c','#245a86','#3f88b5','#86c8e0'],bx=GX+p.x-p.c*.25,h=g.hd,gear=(q,r,n,a,S)=>{for(let i=0;i<n;i++){const v=a+i*TAU/n;b.cap({x:q.x+Math.cos(v)*r*.8,y:q.y+Math.sin(v)*r*.8},1.3,{x:q.x+Math.cos(v)*(r+1.6),y:q.y+Math.sin(v)*(r+1.6)},1.2,S)}b.ell(q,r,r,S)};
  gear(O(g.sh,-6,-2),15,12,ph*TAU/12,GOLD);b.ell(O(g.sh,-6,-2),10.5,10.5,RB);
  limb(b,g.aB,3,2.8,RB,GOLD);cloth(b,g,bx,12,RB,ph,5,3);b.line(O(g.hip,2,-2),{x:bx+3,y:GY-5},GOLD[3],2);
  b.cap(O(g.hip,0,-3),4.8,O(g.sh,0,3),6.2,GOLD);gear(O(g.sh,2,7),3.6,6,-ph*TAU/6,STL);b.px(g.sh.x+2,g.sh.y+7,TIME[3]);b.line(O(g.hip,-5,-4),O(g.hip,5,-4),RB[1],3);
  b.poly([O(h,-8,8),O(h,-9,-2),O(h,-5,-9),O(h,2,-11),O(h,8,-7),O(h,9,0),O(h,6,8)],RB,(x,y)=>x<h.x-3?4:3);b.ell(O(h,1,-1),7,7,GOLD);b.ell(O(h,1,-1),5.4,5.4,BONE);for(let i=0;i<4;i++)b.px(h.x+1+Math.cos(i*1.571)*4.4,h.y-1+Math.sin(i*1.571)*4.4,RB[1]);const hc=O(h,1,-1);b.line(hc,{x:hc.x+Math.sin(ph*TAU)*4,y:hc.y-Math.cos(ph*TAU)*4},'#a02a2a');b.line(hc,O(hc,2,-1),RB[0],2);
  const P=WP(g.aF.h,p.w);b.cap(P(-16),1.1,P(17),1.1,GOLD);const s=P(24);b.line(O(s,-5,-7),O(s,5,-7),GOLD[3],3);b.line(O(s,-5,6),O(s,5,6),GOLD[3],3);b.poly([O(s,-4,-5),O(s,4,-5),O(s,.6,0),O(s,4,5),O(s,-4,5),O(s,-.6,0)],TIME,(x,y)=>y<s.y?(y>s.y-3?3:4):y>s.y+2?3:4);b.line(O(s,-2,4),O(s,2,4),GOLD[3],2);b.line(O(s,0,-1),O(s,0,3),GOLD[3]);
  limb(b,g.aF,3.2,3,RB,GOLD);b.ell(O(g.aF.s,0,-1),4.6,3.8,GOLD)},
azhur(b,p,ph,R){const g=rigOf(R,p),K=['#2a040a','#6a0f18','#a81e22','#d8402c','#ff8a50'],h=g.hd;
  wing(b,O(g.sh,-3,2),212-p.c*.2,5,42,K,ph,8,GOLD[2]);
  const t=chain(O(g.hip,-4,0),8,5,-58-p.c*.3,-5,ph,18);b.ribbon(t,5,1.2,GOLD);for(let i=1;i<8;i+=2)b.cap(O(t[i],0,-3),1.4,O(t[i],-2,-7),.4,K);
  const c=chain(O(g.sh,-5,1),6,6,-18-p.c,-2,ph,12);b.ribbon(c,8,7,K);
  const arm=a=>{b.cap(a.s,5,a.e,4.2,GOLD);b.cap(a.e,4.6,a.h,4.4,GOLD);b.line(O(a.e,-2,1),O(a.h,-2,-1),GOLD[4]);const v=Math.atan2(a.h.y-a.e.y,a.h.x-a.e.x);for(let i=-1;i<2;i++)b.cap({x:a.h.x+Math.cos(v+i*.5)*3,y:a.h.y+Math.sin(v+i*.5)*3},1.5,{x:a.h.x+Math.cos(v+i*.4)*10,y:a.h.y+Math.sin(v+i*.4)*10},.3,BONE)};
  arm(g.aB);for(const l of[g.lB,g.lF]){shank(b,l,5.6,4.8,GOLD);b.cap(O(l.f,-2,0),3.4,O(l.f,6,1),2.4,GOLD);for(const x of[5,8])b.line(O(l.f,x,1),O(l.f,x+3,3),'#fff',2);b.line(O(l.k,1,-3),O(l.k,3,-1),K[3],2)}
  b.cap(g.hip,7,O(g.sh,0,3),9.6,GOLD);for(let i=0;i<4;i++)b.cap(O(g.sh,1,4+i*4.4),1,O(g.sh,7-i*.8,4+i*4.4),1,K);for(let y=0;y<4;y++)for(let x=0;x<3;x++)b.px(g.sh.x-7+x*3+(y%2),g.sh.y+4+y*4,GOLD[1]);b.poly([O(g.hip,-8,-3),O(g.hip,8,-3),O(g.hip,5,9),O(g.hip,1,5),O(g.hip,-4,9)],K,(x)=>x<g.hip.x?3:2);b.line(O(g.hip,-7,-3),O(g.hip,7,-3),GOLD[4],3);
  for(const[x,y,l,a]of[[-3,-6,20,222],[2,-7,18,204]]){const s=O(h,x,y),m=at(s,a,l*.55),e=at(m,a-38,l*.55);b.ribbon([s,m,e],3.2,.6,BONE)}
  b.ell(h,8.4,8,GOLD);b.poly([O(h,2,-4),O(h,10,-2),O(h,16,1),O(h,16,4),O(h,8,5),O(h,2,5)],GOLD,(x,y)=>y<h.y-1?4:3);b.poly([O(h,2,5),O(h,9,6),O(h,14,6),O(h,10,9),O(h,3,9)],GOLD,2);b.line(O(h,5,5),O(h,14,5),FIRE[1],2);for(const x of[7,10,13])b.px(h.x+x,h.y+6,'#fff');b.line(O(h,3,-2),O(h,6,-1),'#ff3a1c',2);b.px(h.x+5,h.y-1,'#fff');b.px(h.x+15,h.y+1,GOLD[0]);
  for(let i=0;i<3;i++)b.cap(O(h,-6+i*2,-7),1.6,O(h,-10+i*3,-13),.4,K);b.ribbon(chain(O(h,11,6),4,3.4,-30,-8,ph,20),1.3,.4,K);
  arm(g.aF);b.ell(O(g.aF.s,-1,-2),7.4,5.4,K);b.line(O(g.aF.s,-6,1),O(g.aF.s,5,1),GOLD[3],2)}
});
const L0=['#23130c','#54311e','#7f4d2d','#ab7245','#d5a370'];
function flame2(b,p,h,R){for(let i=0;i<h;i++){const w=1.8*(1-i/h);for(let x=-w;x<=w;x++)b.px(p.x+x,p.y+i,R[i<h*.35?4:i<h*.65?3:2])}}
Object.assign(HEAD,{kraken:(p,g)=>({x:g.sh.x-1,y:g.sh.y-12,r:12}),orbix:(p,g)=>({x:(g.hip.x+g.sh.x)/2,y:(g.hip.y+g.sh.y)/2-6,r:12}),myco:(p,g)=>({x:g.hd.x,y:g.hd.y-5,r:12}),glacius:(p,g)=>({...g.hd,r:9}),root:(p,g)=>({...g.hd,y:g.hd.y-3,r:20}),azhur:(p,g)=>({x:g.hd.x+2,y:g.hd.y,r:8}),magmor:(p,g)=>({...g.hd,r:10})});

// ---- Aksesuarlar: her karakterin kafasına oturur, güce etkisi yoktur ----
const HATS={
  tac:{n:'Altın taç',c:400,d(b,h){const y=h.y-h.r+2;b.poly([{x:h.x-6,y:y},{x:h.x-7,y:y-7},{x:h.x-3,y:y-4},{x:h.x,y:y-9},{x:h.x+3,y:y-4},{x:h.x+7,y:y-7},{x:h.x+6,y}],GOLD,3);b.px(h.x,y-2,'#e0352c');b.px(h.x-4,y-2,ICE[2]);b.px(h.x+4,y-2,ICE[2])}},
  parti:{n:'Parti şapkası',c:150,d(b,h){const y=h.y-h.r+2;b.poly([{x:h.x-6,y},{x:h.x+1,y:y-15},{x:h.x+6,y}],['#3a0b3a','#a02a8a','#e0489e','#ff86c0','#ffd0ea'],(x,yy)=>((yy+x*.5)%6)<2?4:2);b.ell({x:h.x+1,y:y-15},2.2,2.2,GOLD)}},
  buyucu:{n:'Büyücü külahı',c:300,d(b,h){const y=h.y-h.r+3;b.poly([{x:h.x-12,y},{x:h.x-5,y:y-4},{x:h.x-5,y:y-13},{x:h.x-10,y:y-20},{x:h.x+3,y:y-14},{x:h.x+6,y:y-4},{x:h.x+12,y}],['#0b0a2a','#22206a','#3a3aa0','#6666d8','#a8b0ff'],(x)=>x<h.x-2?3:2);b.line({x:h.x-5,y:y-4},{x:h.x+6,y:y-4},GOLD[3],2);b.px(h.x,y-9,GOLD[4])}},
  hale:{n:'Işık halesi',c:350,d(b,h,ph){const y=h.y-h.r-6+Math.sin(ph*TAU);for(let i=0;i<24;i++){const a=i*TAU/24;b.px(h.x+Math.cos(a)*8,y+Math.sin(a)*2.6,LGT[i<12?3:2]);b.px(h.x+Math.cos(a)*8,y+1+Math.sin(a)*2.6,LGT[1])}}},
  gozluk:{n:'Güneş gözlüğü',c:200,d(b,h){b.line({x:h.x-5,y:h.y-1},{x:h.x+8,y:h.y-1},'#08080c',2);b.poly([{x:h.x+0,y:h.y-1},{x:h.x+4,y:h.y-1},{x:h.x+4,y:h.y+2},{x:h.x+1,y:h.y+2}],BLK,2);b.poly([{x:h.x+6,y:h.y-1},{x:h.x+9,y:h.y-1},{x:h.x+9,y:h.y+2},{x:h.x+6,y:h.y+2}],BLK,2);b.px(h.x+1,h.y,'#8fd0ff');b.px(h.x+7,h.y,'#8fd0ff')}},
  boynuz:{n:'Şeytan boynuzu',c:250,d(b,h){for(const s of[-1,1])b.ribbon([{x:h.x+s*4,y:h.y-h.r+2},{x:h.x+s*8,y:h.y-h.r-3},{x:h.x+s*7,y:h.y-h.r-9}],2.6,.5,REDF)}}};

// ---- Hareket kalıpları: vuruş anı ve açılar karaktere göre verilir ----
const cut=(d,a,w0,w1,x=4,o={})=>[[0,{aF:[w0>120?150:10,25],w:w0-8,t:-4}],[a-3,{aF:[w0>120?178:-15,22],w:w0,t:-10,...o}],[a+1,{aF:[w0>120?72:110,6],w:w1+(w0>w1?18:-18),t:20,fF:[13,0],x}],[a+6,{aF:[w0>120?44:148,6],w:w1,t:w0>w1?23:-5,fF:[13,0],x}],[d,{}]];
const thr=(d,a,x=6,w=90)=>[[0,{aF:[-20,80],w,t:-4}],[a-2,{aF:[-42,95],w,t:-12,x:-3}],[a+1,{aF:[86,3],w,t:24,fF:[16,0],fB:[-10,0],x}],[a+7,{aF:[86,3],w,t:22,fF:[16,0],fB:[-10,0],x}],[d,{}]];
const pun=(d,a,k='aF',x=5)=>[[0,{[k]:[-20,60],t:4}],[a-3,{[k]:[-50,70],t:-6,x:-2}],[a+1,{[k]:[86,4],t:22,fF:[14,0],x}],[a+6,{[k]:[90,6],t:20,fF:[14,0],x}],[d,{}]];
const up=(d,a,w=170)=>[[0,{}],[a-5,{y:7,aF:[-20,15],aB:[-10,20],w:-40,t:26}],[a+1,{y:-3,aF:[140,10],aB:[120,10],w,t:-6,fF:[11,2],x:5}],[a+8,{y:-2,aF:[176,8],aB:[150,8],w:w+20,t:-14,fF:[10,0],x:4}],[d,{}]];
const slam=(d,a,o={})=>[[0,{}],[a-9,{aF:[172,8],aB:[168,8],w:192,t:-14,y:-1,...o}],[a-3,{aF:[178,8],aB:[174,8],w:198,t:-18,y:-2,...o}],[a+1,{aF:[45,6],aB:[52,6],w:22,t:34,y:6,fF:[14,0],x:5}],[a+13,{aF:[45,6],aB:[52,6],w:22,t:34,y:6,fF:[14,0],x:5}],[d,{}]];
const cast=(d,a,h=10,w=95)=>[[0,{}],[a-5,{aF:[-35,65],aB:[-25,60],w:150,t:-9,c:-10}],[a,{aF:[88,5],aB:[90,8],w,t:15,x:4,c:30}],[a+h,{aF:[88,5],aB:[90,8],w,t:13,x:4,c:24}],[d,{}]];
const rise=(d,a,e,o={})=>[[0,{}],[a,{aF:[168,6],aB:[160,8],w:180,t:-9,h:-14,c:20,...o}],[e,{aF:[174,5],aB:[166,6],w:180,t:-11,h:-17,c:36,...o}],[d,{}]];
const dive=(d,a,w0=210,w1=20)=>[[0,{aF:[165,25],aB:[120,20],w:w0,fF:[8,9],fB:[-5,8]}],[a-2,{aF:[178,22],aB:[130,20],w:w0+8,t:-8,fF:[8,9],fB:[-5,8]}],[a+2,{aF:[55,5],aB:[60,10],w:w1,t:30,fF:[2,7],fB:[-9,9],c:40}],[d,{aF:[30,5],aB:[40,10],w:w1-15,t:26,fF:[3,6],fB:[-8,8],c:40}]];
Object.assign(RIG,{solara:{leg:10.3,tor:13,neck:8.5,hw:2,sw:3,up:7.5,fo:7},shiro:{leg:10.1,tor:13,neck:9,hw:3,sw:3.5,up:8,fo:7},glacius:{leg:6.5,tor:18,neck:7,hw:8,sw:12,up:12,fo:11},volt:{leg:10.5,tor:13,neck:9,hw:2,sw:3.5,up:7.5,fo:7},titan9:{leg:8,tor:19,neck:11,hw:8,sw:14,up:10,fo:10},myco:{leg:4.5,tor:8,neck:8,hw:3,sw:5,up:5.5,fo:5},root:{leg:8,tor:20,neck:12,hw:6,sw:11,up:12,fo:13},reaper:{leg:11.5,tor:14,neck:9,hw:1,sw:4,up:8,fo:8},seraph:{leg:11.3,tor:13,neck:9,hw:1.5,sw:3.5,up:7.5,fo:7},kraken:{leg:8,tor:12,neck:6,hw:3,sw:7,up:9,fo:9},ragnar:{leg:10.0,tor:15.5,neck:9.5,hw:3,sw:5.5,up:8.5,fo:8},orbix:{leg:10,tor:8,neck:6,hw:1,sw:3,up:6,fo:6},bones:{leg:10.8,tor:13,neck:9,hw:2,sw:3.5,up:8,fo:7.5},chronos:{leg:11,tor:14,neck:9.5,hw:1,sw:4,up:8,fo:7.5},azhur:{leg:10,tor:19,neck:11,hw:5,sw:9,up:11,fo:10}});
const N=(id,s,o,l)=>{STANCE[id]=ST(id,s);ANIM[id]=anims(STANCE[id],{step:9,bob:1.4,runT:14,...o},l)};
{
N('solara',{y:.5,t:8,fF:[8,0],fB:[-7,0],aF:[20,75],aB:[40,70],w:90,fl:10},{win:[[0,{}],[20,{aF:[150,15],aB:[150,15],t:-6,h:-8}],[60,{aF:[155,15],aB:[155,15],t:-6,h:-8}]]},{
  a1:pun(18,6),a2:pun(18,6,'aB',7),a3:[[0,{}],[7,{t:-12,aF:[-60,20],aB:[-60,20],fl:-30}],[11,{t:24,aF:[95,8],aB:[80,8],x:7,fl:40,fF:[16,0]}],[17,{t:22,aF:[100,8],aB:[85,8],x:7,fl:40,fF:[16,0]}],[29,{}]],
  hv:[[0,{}],[8,{y:8,t:26}],[12,{y:-3,t:-28,fF:[16,30],fB:[-2,0],aF:[-50,10],aB:[-60,10],fl:30}],[19,{y:-3,t:-32,fF:[11,34],fB:[-2,0],aF:[-50,10],aB:[-60,10],fl:30}],[36,{}]],
  air:[[0,{t:20,fF:[4,10],fB:[-4,8]}],[6,{t:52,aF:[70,5],aB:[80,5],fF:[-6,12],fB:[-13,14],fl:-20,c:50}],[26,{t:52,aF:[70,5],aB:[80,5],fF:[-6,12],fB:[-13,14],fl:-20,c:50}]],
  sp:[[0,{}],[12,{y:8,t:30,aF:[-50,20],aB:[-50,20],fl:-30}],[16,{t:62,y:1,aF:[80,5],aB:[84,5],fF:[-8,8],fB:[-16,8],fl:-20,c:50}],[32,{t:62,y:1,aF:[80,5],aB:[84,5],fF:[-8,8],fB:[-16,8],fl:-20,c:50}],[46,{}]],
  ul:rise(110,24,92,{y:-10,fF:[3,14],fB:[-3,14],fl:26})});
N('shiro',{t:10,y:2.5,fF:[10,0],fB:[-9,0],aF:[-18,55],aB:[20,75],w:-62},{runT:18,blk:[60,95],blkW:195,win:[[0,{}],[20,{aF:[30,60],aB:[25,75],w:-58,t:0,y:0,fF:[4,0],fB:[-4,0],h:8}],[60,{aF:[-10,60],aB:[25,75],w:-62,t:0,y:0,fF:[4,0],fB:[-4,0],h:8}]]},{
  a1:cut(17,6,215,30),a2:cut(18,6,-30,190),a3:[[0,{x:4}],[7,{aF:[100,60],w:200,t:-8,x:2}],[10,{aF:[90,4],w:86,t:30,x:9,fF:[19,0],fB:[-12,0]}],[16,{aF:[60,4],w:50,t:32,x:9,fF:[19,0],fB:[-12,0]}],[29,{}]],
  hv:[[0,{}],[10,{y:9,t:32,aF:[-25,60],aB:[10,60],w:-64,fF:[13,0],fB:[-12,0]}],[20,{y:9,t:34,aF:[-25,60],aB:[10,60],w:-64,fF:[13,0],fB:[-12,0]}],[23,{y:3,t:26,aF:[95,4],w:105,x:9,fF:[20,0],fB:[-14,0]}],[30,{y:3,t:22,aF:[125,4],w:140,x:9,fF:[20,0],fB:[-14,0]}],[45,{}]],
  air:dive(20,7,225,10),sp:cut(36,16,220,25,5),
  ul:[[0,{}],[30,{y:9,t:34,aF:[-25,60],aB:[10,60],w:-64,fF:[13,0],fB:[-12,0]}],[44,{y:9,t:36,aF:[-25,60],aB:[10,60],w:-64,fF:[13,0],fB:[-12,0]}],[47,{y:4,t:30,aF:[95,4],w:95,fF:[20,0],fB:[-14,0]}],[72,{y:4,t:28,aF:[100,4],w:100,fF:[20,0],fB:[-14,0]}],[88,{aF:[-10,60],aB:[25,75],w:-58,t:0,y:0,h:10}],[104,{}]]});
N('glacius',{y:0,t:16,fF:[11,0],fB:[-11,0],aF:[14,28],aB:[26,34],w:0},{step:8,wd:48,rd:34,blk:[70,75],win:[[0,{}],[14,{aF:[140,20],aB:[140,20],t:-10,h:-14}],[60,{aF:[150,20],aB:[150,20],t:-10,h:-14}]]},{
  a1:[[0,{aF:[60,20],t:4}],[9,{aF:[165,20],t:-8,x:-3}],[13,{aF:[55,8],t:28,x:7,fF:[16,0]}],[19,{aF:[25,8],t:30,x:7,fF:[16,0]}],[30,{}]],a2:[[0,{aB:[60,20],t:18,x:4}],[9,{aB:[165,20],t:4,x:2}],[13,{aB:[60,8],t:30,x:9}],[19,{aB:[25,8],t:32,x:9}],[32,{}]],
  hv:up(46,18),air:dive(28,10),sp:slam(52,24),ul:[[0,{}],[16,{aF:[150,20],aB:[150,20],t:-14,h:-20}],[40,{aF:[155,20],aB:[155,20],t:-16,h:-24}],[46,{aF:[45,6],aB:[52,6],t:36,y:6}],[96,{aF:[45,6],aB:[52,6],t:36,y:6}],[110,{}]]});
N('volt',{t:12,y:1.5,fF:[9,0],fB:[-9,0],aF:[-10,60],aB:[45,60],w:115},{wd:28,rd:18,runT:20},{
  a1:thr(15,5,6,92),a2:cut(16,5,200,30,6),a3:cut(16,6,-20,185,6),a4:[[0,{x:4}],[6,{t:-8,aF:[170,20],w:230,y:0}],[9,{t:36,aF:[60,5],w:55,x:9,fF:[18,0]}],[15,{t:36,aF:[30,5],w:25,x:9,fF:[18,0]}],[27,{}]],
  hv:up(33,11,175),air:dive(18,6,215,25),sp:cast(38,14,12,90),ul:rise(108,18,92,{aB:[-20,20]})});
N('titan9',{y:0,t:4,fF:[10,0],fB:[-10,0],aF:[14,60],aB:[20,50],w:0},{step:8,wd:52,rd:40,runT:8,blk:[60,100],win:[[0,{}],[20,{aF:[150,10],aB:[30,90],t:-4}],[60,{aF:[152,10],aB:[30,90],t:-4}]]},{
  a1:pun(32,12,'aB',6),a2:pun(34,13,'aF',8),hv:slam(54,24),air:dive(30,11),
  sp:[[0,{}],[14,{t:20,y:5,aF:[60,50],aB:[50,70]}],[40,{t:20,y:5,aF:[60,50],aB:[50,70]}],[52,{}]],
  ul:[[0,{}],[20,{t:0,y:4,aF:[86,4],aB:[70,40],fF:[14,0],fB:[-13,0]}],[34,{t:-2,y:4,aF:[86,4],aB:[70,40],fF:[14,0],fB:[-13,0]}],[36,{t:-8,x:-5,y:4,aF:[88,2],aB:[70,40],fF:[14,0],fB:[-13,0]}],[92,{t:-8,x:-5,y:4,aF:[88,2],aB:[70,40],fF:[14,0],fB:[-13,0]}],[108,{}]]});
N('myco',{y:0,t:6,fF:[6,0],fB:[-5,0],aF:[20,40],aB:[25,40],w:0,pf:0},{step:6,bob:1,wd:26,rd:18,win:[[0,{}],[15,{aF:[150,10],aB:[150,10],y:-4,fF:[6,5],fB:[-5,5],pf:.1}],[30,{aF:[150,10],aB:[150,10]}],[45,{aF:[150,10],aB:[150,10],y:-4,fF:[6,5],fB:[-5,5],pf:.1}],[60,{aF:[150,10],aB:[150,10]}]]},{
  a1:[[0,{t:-6}],[5,{t:-20,x:-3}],[8,{t:48,x:8,fF:[11,0]}],[13,{t:46,x:8,fF:[11,0]}],[20,{}]],a2:pun(18,6,'aF',6),a3:[[0,{}],[8,{y:3,pf:-.14,t:0}],[12,{y:-2,pf:.3,t:-4}],[18,{y:-1,pf:.2}],[28,{}]],
  hv:[[0,{}],[9,{y:4,t:28,pf:-.12}],[13,{y:-10,t:-6,fF:[4,10],fB:[-4,10],pf:.2,aF:[150,10],aB:[150,10]}],[20,{y:-9,t:-10,fF:[4,9],fB:[-4,9],pf:.15,aF:[150,10],aB:[150,10]}],[36,{}]],
  air:[[0,{pf:0}],[5,{pf:.1,fF:[5,6],fB:[-5,6],t:0}],[8,{pf:.3,t:70,fF:[-6,8],fB:[-9,9]}],[22,{pf:.25,t:70,fF:[-6,8],fB:[-9,9]}]],sp:slam(36,14),ul:[[0,{}],[18,{y:3,pf:-.15,aF:[60,40],aB:[60,40]}],[40,{y:3,pf:-.18,aF:[60,40],aB:[60,40]}],[44,{y:-4,pf:.4,aF:[140,10],aB:[140,10],fF:[6,4],fB:[-6,4]}],[92,{y:-1,pf:.25,aF:[140,10],aB:[140,10]}],[104,{}]]});
N('root',{y:0,t:6,fF:[9,0],fB:[-9,0],aF:[16,18],aB:[24,20],w:0,ex:0},{step:7,wd:56,rd:44,runT:10,blk:[70,70],win:[[0,{}],[20,{aF:[140,20],aB:[140,20],t:-6}],[60,{aF:[146,20],aB:[146,20],t:-6}]]},{
  a1:[[0,{aF:[-20,30]}],[10,{aF:[-50,40],t:-6,ex:-.1}],[14,{aF:[84,4],t:18,ex:1.1,x:4}],[20,{aF:[86,4],t:18,ex:1.2,x:4}],[34,{}]],a2:[[0,{aB:[120,20]}],[10,{aB:[165,20],t:-8,ex:.2}],[14,{aB:[60,4],t:24,ex:.9,x:5}],[20,{aB:[35,4],t:26,ex:.9,x:5}],[36,{}]],
  hv:slam(54,20),air:dive(30,11),sp:[[0,{}],[14,{aF:[60,110],aB:[60,110],t:14,y:5}],[34,{aF:[60,110],aB:[60,110],t:14,y:5}],[46,{}]],ul:slam(108,40)});
N('reaper',{y:-3,t:10,fF:[2,5],fB:[-2,5],aF:[30,50],aB:[48,40],w:165},{step:2,bob:-3,wd:56,rd:40,runT:20,blkW:180,win:[[0,{}],[20,{aF:[60,60],w:180,t:-4,h:6}],[60,{aF:[60,60],w:180,t:-4,h:6}]]},{
  a1:cut(27,10,225,40),a2:cut(28,10,-20,185),a3:cut(38,14,235,15,7),hv:up(42,16,185),air:dive(24,8,225,10),sp:cut(44,20,225,60,6),
  ul:[[0,{}],[30,{aF:[176,8],aB:[165,10],w:215,t:-16,y:-8,fF:[2,12],fB:[-2,12]}],[44,{aF:[178,8],aB:[168,10],w:222,t:-20,y:-10,fF:[2,14],fB:[-2,14]}],[49,{aF:[60,5],aB:[60,8],w:45,t:32,x:8}],[84,{aF:[40,5],aB:[50,8],w:20,t:32,x:8}],[104,{}]]});
N('seraph',{y:-2,t:4,fF:[5,3],fB:[-4,4],aF:[30,50],aB:[50,40],w:120},{step:3,bob:-2.5,wd:50,rd:36,runT:24,blkW:180},{
  a1:thr(20,7,6,92),a2:thr(20,7,7,78),a3:cut(30,10,215,30,6),hv:up(38,13,178),air:dive(24,8,30,30),sp:rise(42,14,30),ul:rise(112,24,96,{y:-14,fF:[2,18],fB:[-2,18]})});
N('kraken',{y:2,t:4,fF:[8,0],fB:[-8,0],aF:[30,60],aB:[50,50],w:0,ex:0},{step:7,wd:44,rd:30,blk:[70,80],win:[[0,{}],[20,{aF:[140,30],aB:[150,20],t:-6}],[60,{aF:[150,20],aB:[140,30],t:-6}]]},{
  a1:[[0,{aF:[-10,40]}],[8,{aF:[-45,20],t:-8}],[12,{aF:[84,6],t:16,ex:.7,x:3}],[18,{aF:[96,6],t:16,ex:.8,x:3}],[28,{}]],a2:[[0,{aB:[120,30]}],[8,{aB:[170,20],t:-8}],[12,{aB:[70,6],t:20,ex:.7,x:4}],[18,{aB:[35,6],t:20,ex:.7,x:4}],[28,{}]],a3:[[0,{}],[10,{aF:[170,10],aB:[-40,20],t:-10}],[14,{aF:[70,6],aB:[95,6],t:24,ex:.8,x:6}],[21,{aF:[45,6],aB:[120,6],t:24,ex:.8,x:6}],[36,{}]],
  hv:slam(46,18),air:dive(26,9),sp:cast(44,16,12),ul:rise(112,20,96)});
N('ragnar',{y:0,t:8,fF:[9,0],fB:[-9,0],aF:[8,52],aB:[45,45],w:122},{runT:18},{
  a1:cut(27,10,225,30,5),a2:cut(28,10,-25,185,5),a3:cut(40,15,240,10,8),hv:slam(48,18),air:dive(26,9,225,5),sp:cut(40,15,235,70,5),ul:rise(96,16,80,{aB:[165,10]})});
N('orbix',{y:0,t:0,fF:[2,4],fB:[-2,4],aF:[0,0],aB:[0,0],w:0,gl:0},{step:2,bob:-3,wd:60,rd:40,runT:20,win:[[0,{}],[20,{y:-8,gl:.6}],[40,{y:0,gl:.2}],[60,{y:-8,gl:.6}]]},{
  a1:[[0,{}],[7,{gl:.5,x:-2}],[9,{gl:1.2,x:3}],[20,{}]],a2:[[0,{}],[7,{gl:.5,t:14,x:-2}],[9,{gl:1.2,t:-10,x:3}],[20,{}]],hv:[[0,{}],[14,{gl:.9,y:3}],[18,{gl:1.6,y:-6}],[28,{gl:.8,y:-3}],[42,{}]],air:[[0,{}],[8,{gl:.8,t:30}],[24,{gl:.6,t:30}]],sp:[[0,{}],[14,{gl:.8,y:-4}],[28,{gl:.8,y:-4}],[38,{}]],ul:[[0,{}],[50,{gl:1.6,y:-12}],[58,{gl:1.9,y:-14}],[92,{gl:.7,y:-8}],[108,{}]]});
N('bones',{y:.5,t:7,fF:[8,0],fB:[-7,0],aF:[25,60],aB:[-10,40],w:135},{runT:14,win:[[0,{}],[15,{aF:[170,10],w:180,t:-6,h:-10}],[30,{aF:[150,10],w:160,t:4,h:8}],[45,{aF:[170,10],w:180,t:-6,h:-10}],[60,{aF:[150,10],w:160,t:4,h:8}]]},{
  a1:cut(19,7,215,35),a2:cut(19,7,-20,185),a3:thr(28,9,8),hv:up(36,12,180),air:dive(22,7,220,15),sp:cast(36,14,8,60),ul:rise(108,18,92,{aB:[-20,20]})});
N('chronos',{y:-1,t:4,fF:[3,2],fB:[-3,2],aF:[46,40],aB:[36,50],w:166},{step:3,bob:-2,wd:56,rd:44,runT:14,blkW:180},{
  a1:cast(22,9,5),a2:thr(22,8,5),a3:cut(34,12,220,30,6),hv:up(42,16,185),air:dive(24,8,210,20),sp:rise(40,12,28),ul:rise(60,20,50,{y:-8,fF:[3,10],fB:[-3,10]})});
N('azhur',{y:0,t:10,fF:[11,0],fB:[-10,0],aF:[14,45],aB:[30,45],w:0},{step:9,wd:46,rd:32,runT:16,blk:[70,80],win:[[0,{}],[20,{aF:[130,20],aB:[130,20],t:-8,h:-16}],[60,{aF:[136,20],aB:[136,20],t:-8,h:-16}]]},{
  a1:[[0,{aF:[60,30],t:2}],[7,{aF:[165,20],t:-8,x:-2}],[11,{aF:[60,6],t:26,x:7,fF:[17,0]}],[17,{aF:[25,6],t:28,x:7,fF:[17,0]}],[27,{}]],a2:pun(28,10,'aB',9),a3:up(38,13),
  hv:slam(48,20),air:dive(28,9),sp:[[0,{}],[14,{t:-12,h:-14,aF:[-30,30],aB:[-30,30]}],[20,{t:24,h:4,x:4,aF:[-40,20],aB:[-40,20]}],[52,{t:26,h:4,x:4,aF:[-40,20],aB:[-40,20]}],[66,{}]],ul:rise(120,24,104,{y:-22,fF:[8,20],fB:[-8,18]})});
}

// ---- Tugrion Evreni (Hop Bunny ve Bambi Dünyası'ndan) + Anadolu Efsaneleri ----
const FURW=['#3a3f5c','#a9afc6','#dcdfea','#f7f6f2','#ffffff'],SCARF=['#3c0810','#8c1722','#c92a30','#ec5548','#ff9a80'],LEA=['#22130c','#5a3420','#875433','#b27b4c','#d9a877'],CARR=['#5a1f06','#b8480c','#ef7a1c','#ffa94a','#ffd79a'],GREY=['#16171f','#3d404e','#666a7a','#9599a6','#c9ccd2'],NOTE=['#1c1040','#4a34a0','#7f6ae0','#b9a8ff','#f0eaff'],ECH=['#07060c','#15131f','#25213a','#3d3560','#665a96'],RING=['#3a0a2c','#a01e62','#ec4a8a','#ff9abc','#ffe6ef'],SNK=['#0a2620','#14584a','#1f8a6c','#46bd8a','#a8ecbc'],TURQ=['#0a2f3c','#147084','#26a9b4','#74dcd4','#dcfff4'],OCH=['#3a2210','#8a5a26','#c08a3e','#e4b868','#f8e0a8'],TEPE=['#2e1a14','#7a5038','#a8744e','#cf9c6c','#eec69a'],SHAG=['#07070b','#17171f','#292a36','#444656','#6e7186'],IRON=['#08090e','#1c2029','#323945','#566070','#93a0b0'],BLOOD=['#1e0409','#5c0d18','#971a24','#cf3a36','#ff8a6a'],HRED=['#2a0508','#701218','#b0241e','#e05230','#ff9c5c'],HORSE=['#3c3a52','#a7a6bc','#d6d6e4','#f4f4fa','#ffffff'],EMB=['#062a1c','#0f6b42','#22b06a','#7cf0a4','#e2ffe8'];
const eye=(b,x,y,c='#1c1420')=>{b.line({x,y},{x,y:y+2},c,2);b.px(x,y,'#fff')};
const hand=(b,h,v,n,l,R,r=1.1)=>{for(let i=0;i<n;i++){const a=v+(i-(n-1)/2)*.34;b.cap({x:h.x+Math.cos(a)*1.5,y:h.y+Math.sin(a)*1.5},r,{x:h.x+Math.cos(a)*l,y:h.y+Math.sin(a)*l},.4,R)}},va=a=>Math.atan2(a.h.y-a.e.y,a.h.x-a.e.x);
Object.assign(DRAW,{
hopi(b,p,ph,R){const g=rigOf(R,p),h=g.hd,sw=Math.sin(ph*TAU)*3;
  const s=chain(O(h,-4,7),6,4,-60-p.c*.6,-3,ph,20);
  limb(b,g.aB,2.4,2.3,FURW,LEA);b.ell(O(g.hip,-5,0),3,3,FURW);
  b.ribbon(s,2.8,1.8,SCARF);b.ribbon(chain(O(h,-4,8),5,3.6,-44-p.c*.6,-3,ph+.2,20),2.4,1.6,SCARF);
  for(const l of[g.lB,g.lF]){b.cap(l.h,3.8,l.k,3,FURW);b.cap(l.k,2.7,l.f,2.2,FURW);b.cap(O(l.f,-2,.4),2.4,O(l.f,6,1.2),1.9,FURW);b.line(O(l.f,3,1),O(l.f,6,2),'#f0b0b4')}
  b.cap(O(g.hip,0,-1),5.2,O(g.sh,0,3),5,FURW);b.ell(O(g.hip,2,-4),3.4,4.4,['#a9afc6','#dcdfea','#ffffff','#ffffff','#ffffff'],0);b.line(O(g.hip,-5,0),O(g.hip,5,0),LEA[2],3);b.px(g.hip.x+2,g.hip.y,GOLD[3]);b.px(g.hip.x+2,g.hip.y+1,GOLD[3]);
  for(const[x,a,k]of[[-4,204,1],[0,190,0]]){const q=O(h,x,-5),m=at(q,a+sw-p.c*.2,9),e=at(m,a+22+sw*2-p.c*.5,8);b.ribbon([q,m,e],3,1.5,FURW);if(!k){b.line(O(q,1,-1),O(m,1,0),'#f0b0b4',2)}}
  b.ell(h,7.4,7,FURW);b.ell(O(h,5,3),3.6,2.8,FURW);b.px(h.x+8,h.y+1,'#e8788a');b.px(h.x+7,h.y+1,'#e8788a');eye(b,h.x+2,h.y-1,'#2a3a6a');b.line(O(h,1,-4),O(h,4,-3),FURW[1]);b.line(O(h,5,5),O(h,8,4),'#6a4a58');
  b.cap(O(g.sh,-5,0),2.8,O(g.sh,5,1),2.8,SCARF);b.poly([O(g.sh,3,2),O(g.sh,6,3),O(g.sh,4,9)],CARR,3);b.line(O(g.sh,4,1),O(g.sh,6,0),LEAF[3],2);
  limb(b,g.aF,2.6,2.5,FURW,LEA);
  if(p.w>1){const P=WP(g.aF.h,p.w);b.poly([P(1,-2.6),P(5,-3.2),P(19,0),P(5,3.2),P(1,2.6)],CARR,(x,y)=>y<P(6).y?4:3);for(const k of[-2,0,2])b.line(P(0),P(-6,k*1.6),LEAF[3],2);for(const l of[7,11])b.line(P(l,-1.6),P(l,.6),CARR[1])}},
lumi(b,p,ph,R){const g=rigOf(R,p),h=g.hd,D=['#0f0c26','#2a2260','#42378e','#6a5cc0','#a99cf0'];
  for(const[a,l]of[[-70,13],[-92,12]]){const t=chain(O(g.hip,-3,-1),5,l*.42,a-p.c*.3,-9,ph+a*.01,14);b.ribbon(t,4.6,2.4,FURW)}
  limb(b,g.aB,2.4,2.2,D,FURW);cloth(b,g,GX+p.x-p.c*.2,10,D,ph,4,3);b.line(O(g.hip,-3,3),{x:GX+p.x-5,y:GY-6},D[4]);
  b.cap(O(g.hip,0,-3),3.8,O(g.sh,0,3),4.8,D);for(let i=0;i<4;i++)b.line(O(g.sh,1,4+i*3),O(g.sh,4,4+i*3),i%2?'#14101f':'#ffffff',2);b.cap(O(g.sh,-3,1),2.6,O(g.sh,3,2),2.6,FURW);
  for(const x of[-5,1]){b.poly([O(h,x-3,-4),O(h,x-1,-15),O(h,x+4,-5)],FURW,x<0?2:4);b.line(O(h,x,-6),O(h,x-.5,-11),'#c9a4d8',2)}
  b.ell(h,7,6.6,FURW);b.poly([O(h,3,-1),O(h,12,3),O(h,11,5),O(h,3,6)],FURW,4);b.px(h.x+12,h.y+3,'#20182e');b.px(h.x+11,h.y+3,'#20182e');b.line(O(h,2,-1),O(h,5,0),'#4a7ad8',2);b.px(h.x+3,h.y-1,'#0d1430');b.line(O(h,0,-2),O(h,5,-2),'#3a3050');b.line(O(h,6,6),O(h,10,5),'#6a5a7a');b.cap(O(h,-5,3),1.8,O(h,-3,6),1.6,FURW);
  b.poly([O(h,-7,-5),O(h,-2,-9),O(h,-1,-4),O(h,-6,-1)],NOTE,3);
  for(let i=0;i<9;i++){const a=(i-4)*.2,q=O(g.sh,17-Math.abs(a)*4,8+i*1.6-6+Math.sin(ph*TAU+i*.5)*1.2),x=g.aB.h.x-8+i*2.4,y=Math.max(g.aB.h.y,g.aF.h.y)+3-Math.sin(i/8*Math.PI)*3+Math.sin(ph*TAU+i*.6);b.line({x,y},{x,y:y+4},'#f4f2ff',2);if(i%3)b.px(x+1,y,'#14101f');if(i%3)b.px(x+1,y+1,'#14101f')}
  limb(b,g.aF,2.6,2.3,D,FURW)},
riffo(b,p,ph,R){const g=rigOf(R,p),h=g.hd,V=['#0c0a12','#2a2230','#43364a','#66536e','#94809c'],J=['#0f1a30','#223a66','#35589a','#5480c4','#8fb4e8'];
  const t=chain(O(g.hip,-4,0),7,4,-62-p.c*.3,-6,ph,16);b.ribbon(t,4.2,3,GREY);for(const i of[2,4,6])b.cap(O(t[i],0,-2.4),1.4,O(t[i],0,2.4),1.4,SHAG,0);
  limb(b,g.aB,2.8,2.6,GREY);for(const l of[g.lB,g.lF]){shank(b,l,3.6,3,J);boot(b,l.f,3,SCARF,1.6);b.px(l.k.x+1,l.k.y,GREY[3])}
  b.cap(g.hip,5,O(g.sh,0,3),5.8,GREY);b.poly([O(g.sh,-6,-1),O(g.sh,1,0),O(g.hip,-1,-1),O(g.hip,-6,1)],V,(x)=>x<g.sh.x-3?3:2);b.poly([O(g.sh,5,0),O(g.sh,7,2),O(g.hip,6,-1),O(g.hip,4,-1)],V,2);b.px(g.sh.x-3,g.sh.y+4,GOLD[4]);b.px(g.sh.x-3,g.sh.y+7,GOLD[4]);b.line(O(g.hip,-5,-1),O(g.hip,5,-1),GOLD[2],2);
  for(const x of[-5,3]){b.ell(O(h,x,-7),3,3.4,GREY);b.ell(O(h,x+.4,-6.6),1.5,1.8,SHAG,0)}b.ell(h,7.4,6.8,GREY);b.ell(O(h,2,-4),4.6,2,WHT,0);b.poly([O(h,-5,-1),O(h,2,-2.5),O(h,9,-1),O(h,8,3),O(h,0,3),O(h,-4,4)],SHAG,2,0);b.ell(O(h,7,3.4),4,2.8,WHT);b.px(h.x+11,h.y+2,'#101018');b.px(h.x+10,h.y+2,'#101018');b.line(O(h,3,0),O(h,4,1),'#ffd05a',2);b.line(O(h,8,0),O(h,8,1),'#ffd05a');b.line(O(h,6,5),O(h,9,5),'#3a2a34');
  for(let i=0;i<4;i++)b.cap(O(h,-3+i*2,-6),1.6,O(h,-6+i*3,-13+Math.sin(ph*TAU+i)),.4,SCARF);
  const P=WP(g.aF.h,p.w);b.cap(P(-2),1.4,P(-22),1.3,LEA);b.poly([P(-20,-2.4),P(-27,-3),P(-26,2.6),P(-20,2)],V,3);b.poly([P(0,-4),P(5,-9),P(12,-8),P(10,-3),P(15,0),P(11,4),P(13,9),P(5,8),P(0,4)],SCARF,(x,y)=>y<P(6).y?4:3);b.line(P(12),P(-24),'#f0f0f0');b.ell(P(6),2,2,STL);b.line(P(9,-3),P(9,3),'#111018',2);
  limb(b,g.aF,3,2.7,GREY)},
echoster(b,p,ph,R){const g=rigOf(R,p),h=g.hd,w=Math.sin(ph*TAU);
  for(const o of[.33,.66]){const q=(ph+o)%1,r=9+q*9;for(let a=0;a<TAU;a+=.22)if(((a*5|0)+(q*8|0))%2)b.px(h.x+2+Math.cos(a)*r,h.y+Math.sin(a)*r,RING[q<.5?2:1])}
  limb(b,g.aB,3,2.5,ECH);hand(b,g.aB.h,va(g.aB),4,11,ECH,1.5);
  for(const l of[g.lB,g.lF]){shank(b,l,3.4,2.5,ECH);hand(b,O(l.f,0,1),.2,3,8,ECH,1.4)}
  b.cap(g.hip,3.8,O(g.sh,0,2),6.4,ECH);for(let i=0;i<4;i++)b.line(O(g.sh,1-i*.4,5+i*3),O(g.sh,6-i,6+i*3),ECH[4]);for(let i=0;i<5;i++)b.cap(O(g.sh,-5+i*.5,2+i*3.4),1.3,O(g.sh,-10+w+i*.6,-1+i*3.6),.3,ECH);
  b.cap(O(h,-5,-3),4.6,O(h,-13,-9+w),1.4,ECH);b.cap(O(h,-5,0),3.8,O(h,-14,-1-w),1,ECH);
  b.ell(h,8,9,ECH);b.ell(O(h,2.6,0),6,7,RING);b.ell(O(h,3,0),4.2,5,['#07060c','#15131f','#15131f','#25213a','#25213a']);b.ell(O(h,3.4,0),2.2+w*.6,2.8+w*.8,RING);b.ell(O(h,3.6,0),.9,1.2,['#07060c','#07060c','#07060c','#07060c','#07060c'],0);for(let i=0;i<8;i++){const a=i*TAU/8;b.line({x:h.x+3+Math.cos(a)*5.4,y:h.y+Math.sin(a)*6.4},{x:h.x+3+Math.cos(a)*3.6,y:h.y+Math.sin(a)*4.4},'#fff')}
  limb(b,g.aF,3.2,2.7,ECH);hand(b,g.aF.h,va(g.aF),4,12,ECH,1.6)},
sahmeran(b,p,ph,R){const g=rigOf(R,p),h=g.hd,G=GY-5,x0=GX+p.x,w=Math.sin(ph*TAU);
  const tail=[{x:x0+6,y:G+1},{x:x0-6,y:G+2},{x:x0-17,y:G},{x:x0-25,y:G-6},{x:x0-31,y:G-15+w},{x:x0-32,y:G-25+w*2},{x:x0-26,y:G-32+w*2}];b.ribbon(tail,6,2.6,SNK);for(let i=1;i<6;i++){b.ell(O(tail[i],0,-1),2.2-i*.2,1.8-i*.14,i%2?SCARF:GOLD,0)}
  const tq=tail[6];b.poly([O(tq,-2,-3),O(tq,6,-3),O(tq,10,0),O(tq,6,2),O(tq,-2,3)],SNK,4);b.px(tq.x+5,tq.y-1,'#ffd05a');b.line(O(tq,10,0),O(tq,14,-1+w),'#ec4a4a');
  limb(b,g.aB,2.3,2.1,TURQ,SKIN);
  const c=[O(g.hip,0,-2),{x:lerp(g.hip.x,x0+9,.6),y:lerp(g.hip.y,G,.45)},{x:x0+12,y:G-5},{x:x0+7,y:G+1},{x:x0-4,y:G+1}];b.ribbon(c,5,6.4,SNK);for(let i=0;i<4;i++)b.ell(O(c[i],1,1),2.4,2,i%2?GOLD:SCARF,0);
  for(const[o,l]of[[-3,8],[-6,7]])b.ribbon(chain(O(h,o*.7,1),l,3.8,-9-p.c*.7+o,-2,ph+o*.05,9),3,1.4,['#0e0a14','#241a2c','#3a2a44','#5c4666','#8c7296']);
  b.cap(O(g.hip,0,-2),4,O(g.sh,0,3),4.8,TURQ);b.line(O(g.sh,-3,3),O(g.sh,5,4),GOLD[3],2);b.line(O(g.hip,-4,-3),O(g.hip,5,-3),GOLD[3],3);b.px(g.hip.x+2,g.hip.y-2,'#e0352c');
  b.ell(h,6.6,7,['#0e0a14','#241a2c','#3a2a44','#5c4666','#8c7296']);b.ell(O(h,2.6,1.2),4.8,5.2,FACE);b.poly([O(h,-3,-5),O(h,6,-5),O(h,4,-2),O(h,0,-1),O(h,-2,4)],['#0e0a14','#241a2c','#3a2a44','#5c4666','#8c7296'],2,0);b.line(O(h,2,0),O(h,4,0),'#1a1020',2);b.px(h.x+3,h.y+1,EMB[2]);b.line(O(h,6,0),O(h,7,0),'#1a1020',2);b.px(h.x+5,h.y+4,'#c03a44');b.px(h.x+4,h.y+4,'#c03a44');
  b.poly([O(h,-6,-5),O(h,-7,-11),O(h,-3,-8),O(h,0,-14),O(h,3,-8),O(h,7,-11),O(h,6,-5)],GOLD,(x)=>x<h.x?4:3);b.ell(O(h,0,-8),1.4,1.4,SCARF,0);b.px(h.x-2,h.y+5,GOLD[4]);b.px(h.x-2,h.y+6,GOLD[3]);
  limb(b,g.aF,2.5,2.2,TURQ,SKIN);b.line(O(g.aF.h,-2,-1),O(g.aF.h,-1,1),GOLD[3],2)},
tepegoz(b,p,ph,R){const g=rigOf(R,p),h=g.hd;
  limb(b,g.aB,6.6,6.4,TEPE);b.ell(g.aB.h,6,5.4,TEPE);
  for(const l of[g.lB,g.lF]){shank(b,l,7,6.4,TEPE);b.cap(O(l.f,-2,0),4.6,O(l.f,6,1),3.4,TEPE);for(let i=0;i<3;i++)b.px(l.f.x+5+i*2,l.f.y+2,BONE[3])}
  b.cap(O(g.hip,1,-2),12.5,O(g.sh,0,4),12,TEPE);b.ell(O(g.hip,5,-5),9,8,TEPE);b.px(g.hip.x+9,g.hip.y-4,TEPE[0]);b.line(O(g.sh,2,8),O(g.sh,9,9),TEPE[1]);
  b.poly([O(g.hip,-13,-3),O(g.hip,14,-3),O(g.hip,14,7),O(g.hip,9,4),O(g.hip,5,10),O(g.hip,0,5),O(g.hip,-6,10),O(g.hip,-13,5)],LEA,(x,y)=>(x*3+y)%7<1?1:x<g.hip.x-3?3:2);b.line(O(g.hip,-12,-3),O(g.hip,13,-3),OCH[3],3);for(const x of[-6,2,9])b.ell(O(g.hip,x,-1),2,2.4,BONE);
  b.line(O(g.sh,-9,-2),O(g.hip,8,-8),LEA[2],3);
  b.ell(h,10,9.4,TEPE);b.ell(O(h,-7,1),2.4,3.2,TEPE);b.ell(O(h,3,8),6.4,4,TEPE);b.line(O(h,-1,8),O(h,8,8),'#2a0d10',3);for(const x of[1,6])b.poly([O(h,x-1,8),O(h,x+1,8),O(h,x,4)],BONE,4);
  b.ell(O(h,4,-1),5,4.6,BONE);b.ell(O(h,5.4,-1),2.6,3,OCH,0);b.ell(O(h,5.8,-1),1.2,1.8,['#120808','#120808','#120808','#120808','#120808'],0);b.px(h.x+5,h.y-2,'#fff');b.line(O(h,-1,-6),O(h,9,-5),TEPE[0],3);b.ell(O(h,9,4),2,1.8,TEPE);
  for(let i=0;i<5;i++)b.cap(O(h,-6+i*2,-7),1.6,O(h,-10+i*3,-12-(i%2)*2),.4,SHAG);
  const P=WP(g.aF.h,p.w);b.cap(P(-9),2.2,P(8),3,WOOD);b.cap(P(8),3.4,P(30),6.6,WOOD);b.cap(P(30),6.6,P(34),5,WOOD);for(const[l,k]of[[16,-5],[23,5],[27,-7],[32,5],[34,-2]]){const q=P(l,k),e=P(l+1,k*1.7);b.cap(q,1.5,e,.4,STL)}
  limb(b,g.aF,7,6.6,TEPE);b.ell(g.aF.h,5.6,5,TEPE);b.poly([O(g.aF.s,-8,-5),O(g.aF.s,5,-6),O(g.aF.s,7,3),O(g.aF.s,2,6),O(g.aF.s,-7,5)],LEA,(x,y)=>(x+y*2)%6<1?1:3)},
karakoncolos(b,p,ph,R){const g=rigOf(R,p),h=g.hd,tc={x:(g.hip.x+g.sh.x)/2-1,y:(g.hip.y+g.sh.y)/2};
  const tuft=(c,rx,ry,n,l=6)=>{for(let i=0;i<n;i++){const a=i*TAU/n+.2,q={x:c.x+Math.cos(a)*rx*.8,y:c.y+Math.sin(a)*ry*.8};b.cap(q,2.4,{x:q.x+Math.cos(a)*l*.7-1.5,y:q.y+Math.sin(a)*l*.5+3+Math.sin(ph*TAU+i)*.6},.4,SHAG)}};
  const sk=O(g.sh,-11,2);b.ell(O(sk,-2,5),9,10,LEA);b.cap(sk,2.4,O(sk,3,-6),2,LEA);b.line(O(sk,-2,-1),O(sk,5,-2),OCH[3],2);b.line(O(sk,-6,4),O(sk,-2,9),LEA[1]);
  limb(b,g.aB,3.6,3.4,SHAG);hand(b,g.aB.h,va(g.aB),4,8,BONE,1);for(const l of[g.lB,g.lF]){b.cap(l.h,4.8,l.k,3.8,SHAG);b.cap(l.k,3.8,l.f,2.6,SHAG);for(let i=0;i<3;i++)b.cap(O(l.k,-2+i*2,1),1.6,O(l.k,-4+i*2,6),.4,SHAG);b.poly([O(l.f,-3,-2),O(l.f,4,-2),O(l.f,6,3),O(l.f,-3,3)],IRON,3)}
  tuft(tc,10,12,13);b.ell(tc,9.5,11,SHAG);for(let i=0;i<9;i++)b.line(O(tc,-6+(i*5)%13,-7+i*1.7),O(tc,-8+(i*5)%13,-3+i*1.7),SHAG[i%2?3:4]);
  b.line(O(g.sh,-4,4),O(g.sh,7,6),SCARF[2],3);b.ell(O(g.sh,5,9+Math.sin(ph*TAU)*.6),2.6,2.8,GOLD);b.px(g.sh.x+5,g.sh.y+11,'#120a08');
  for(const s of[-4,2])b.ribbon([O(h,s,-5),O(h,s-3,-11),O(h,s-10,-14),O(h,s-14,-10)],2.8,.7,OCH);
  tuft(h,7,7,9,5);b.ell(h,7.4,7.4,SHAG);b.poly([O(h,1,-2),O(h,8,0),O(h,9,4),O(h,5,7),O(h,1,5)],GREY,2);b.line(O(h,2,-1),O(h,4,0),'#ff4a2a',2);b.px(h.x+3,h.y-1,'#ffe08a');b.line(O(h,7,0),O(h,8,0),'#ff4a2a',2);b.line(O(h,3,5),O(h,8,4),'#1a0508',2);b.px(h.x+4,h.y+4,'#fff');b.px(h.x+7,h.y+4,'#fff');for(let i=0;i<4;i++)b.cap(O(h,1+i*2,7),1.4,O(h,0+i*2,13-(i%2)*2),.3,SHAG);
  const P=WP(g.aF.h,p.w);b.cap(P(-10),1.3,P(19),1.4,WOOD);b.ribbon([P(19),P(24,-1),P(26,-6),P(22,-9)],1.8,1,IRON);
  limb(b,g.aF,3.8,3.6,SHAG);hand(b,g.aF.h,va(g.aF),3,6,BONE,1)},
tulpar(b,p,ph,R){const g=rigOf(R,p),h=g.hd,M=['#2a1a4a','#5a3a9a','#8860d0','#b894f0','#e8d8ff'],q=rad(p.t);
  const hoof=(a,S)=>{b.cap(a.s,3.4,a.e,2.2,S);b.cap(a.e,2.2,a.h,1.6,S);b.poly([O(a.h,-2,-1),O(a.h,2,-1),O(a.h,3,3),O(a.h,-2,3)],GOLD,3)};
  hoof(g.aB,HORSE);{const l=g.lB;b.cap(l.h,4.6,l.k,2.6,HORSE);b.cap(l.k,2.4,l.f,1.7,HORSE);b.poly([O(l.f,-2,-1),O(l.f,2,-1),O(l.f,3,3),O(l.f,-2,3)],GOLD,3)}
  b.ribbon(chain(O(g.hip,-6,-3),7,4,-40-p.c*.5,-5,ph,18),3.4,1,M);
  wing(b,O(lerpP(g.hip,g.sh,.62),0,-5),214-(p.fl||0),5,30,HORSE,ph+.1,12);
  b.cap(g.hip,7.4,g.sh,7,HORSE);b.cap(O(g.hip,2,-1),7,lerpP(g.hip,g.sh,.5),6.6,HORSE);
  b.poly([O(lerpP(g.hip,g.sh,.25),0,-8),O(lerpP(g.hip,g.sh,.75),0,-8),O(lerpP(g.hip,g.sh,.7),1,2),O(lerpP(g.hip,g.sh,.3),-1,2)],SCARF,(x,y)=>(x+y)%5<1?3:2);b.line(O(lerpP(g.hip,g.sh,.3),0,2),O(lerpP(g.hip,g.sh,.7),0,2),GOLD[3],2);
  b.cap(g.sh,6,h,4,HORSE);for(let i=0;i<6;i++){const m=lerpP(g.sh,h,i/5);b.cap(O(m,-3,-3),2.2,O(m,-9-p.c*.05+Math.sin(ph*TAU+i)*1.4,-1+i*.4),.5,M)}
  const f=at(h,52+(p.h||0)*-.6,11);b.cap(h,4.2,f,2.6,HORSE);b.px(f.x+1,f.y+1,'#5a4a5a');b.line(O(h,2,0),O(h,3,1),'#2a1a4a',2);b.px(h.x+2,h.y,'#8fd0ff');b.line(O(h,5,-2),O(h,2,5),GOLD[3],2);for(const x of[-2,1])b.poly([O(h,x-1,-3),O(h,x-1,-9),O(h,x+2,-3)],HORSE,4);b.cap(O(h,0,-4),2,O(h,5,-2),.8,M);
  {const l=g.lF;b.cap(l.h,5,l.k,2.8,HORSE);b.cap(l.k,2.6,l.f,1.8,HORSE);b.poly([O(l.f,-2,-1),O(l.f,2,-1),O(l.f,3,3),O(l.f,-2,3)],GOLD,3)}hoof(g.aF,HORSE);
  wing(b,O(lerpP(g.hip,g.sh,.55),0,-4),206-(p.fl||0),6,38,HORSE,ph,14,TURQ[2])},
erlikhan(b,p,ph,R){const g=rigOf(R,p),h=g.hd;
  const c=chain(O(g.sh,-6,0),7,6,-14-p.c,-2,ph,10);b.ribbon(c,8,9,BLOOD);b.lines(c.map(q=>O(q,-5,0)),IRON[1],2);
  limb(b,g.aB,5,4.6,IRON);for(const l of[g.lB,g.lF]){shank(b,l,5.6,5,IRON);boot(b,l.f,4.6,IRON,1.5);b.line(O(l.k,-2,-2),O(l.k,3,-2),GOLD[2],2)}
  b.cap(g.hip,7,O(g.sh,0,3),9.6,IRON);for(let y=0;y<5;y++)for(let x=0;x<5;x++)b.px(g.sh.x-7+x*3.4+(y%2)*1.6,g.sh.y+4+y*3.4,IRON[4]);b.poly([O(g.hip,-8,-3),O(g.hip,8,-3),O(g.hip,9,9),O(g.hip,0,6),O(g.hip,-9,9)],BLOOD,(x)=>((x|0)%5)?2:3);b.line(O(g.hip,-7,-3),O(g.hip,7,-3),GOLD[2],3);b.ell(O(g.hip,2,-2),2.6,2.6,EMB);
  b.ell(O(g.sh,2,6),4,4,GOLD);b.ell(O(g.sh,2,6),2.2,2.2,EMB);
  for(const[s,l]of[[-5,0],[3,1]]){b.ribbon([O(h,s,-5),O(h,s*2-(l?-4:3),-11),O(h,s*2.2-(l?-6:4),-18),O(h,s*1.6-(l?-1:0),-23)],3.4,.7,SHAG);b.px(h.x+s*2-(l?-4:3),h.y-12,SHAG[4])}
  b.ell(h,8,8.2,['#141c24','#4a5f66','#6d868a','#93aaa8','#c2d2ca']);b.poly([O(h,-8,-3),O(h,-6,-9),O(h,0,-11),O(h,7,-9),O(h,9,-3)],IRON,(x)=>x<h.x?3:2);b.line(O(h,-8,-3),O(h,9,-3),GOLD[2],2);b.ell(O(h,2,-7),1.8,1.8,EMB,0);
  b.line(O(h,2,-1),O(h,4,0),'#ff3a24',2);b.px(h.x+3,h.y,'#ffe08a');b.line(O(h,8,-1),O(h,8,0),'#ff3a24',2);b.poly([O(h,5,0),O(h,10,3),O(h,6,4)],['#141c24','#4a5f66','#6d868a','#93aaa8','#c2d2ca'],3);
  for(const[x,a]of[[1,-4],[6,8]])b.ribbon(chain(O(h,x,5),6,4,a-p.c*.3,x>3?-3:3,ph+x*.1,8),3.2,.8,SHAG);b.ribbon([O(h,9,4),O(h,13,6),O(h,15,10)],1.6,.5,SHAG);
  const P=WP(g.aF.h,p.w);b.line(P(-8),P(2),GOLD[1],3);b.poly([P(4,-3),P(26,-5),P(38,-1),P(30,5),P(18,3),P(4,3)],IRON,(x,y)=>x+y<P(20).x+P(20).y?4:3);b.lines([P(8,0),P(16,-1),P(24,0),P(32,-1)],EMB[2],2);b.line(P(4,-6),P(4,6),GOLD[3],3);
  limb(b,g.aF,5.4,4.8,IRON);b.ell(O(g.aF.s,-1,-1),7,5.6,IRON);b.cap(O(g.aF.s,-3,-4),2,O(g.aF.s,-6,-11),.4,IRON);b.cap(O(g.aF.s,2,-5),2,O(g.aF.s,3,-12),.4,IRON);b.line(O(g.aF.s,-7,2),O(g.aF.s,5,2),GOLD[2],2)},
alkarisi(b,p,ph,R){const g=rigOf(R,p),h=g.hd,PALE=['#3a2430','#b08c94','#d6b8b8','#f0dcd6','#fff6ee'];
  for(const[o,l,a]of[[-4,10,-20],[-1,11,-10],[-6,8,-34]])b.ribbon(chain(O(h,o,-2),l,4,a-p.c*.7,-3,ph+o*.05,22),4,.8,HRED);
  limb(b,g.aB,2.4,2.2,BLOOD,PALE);hand(b,g.aB.h,va(g.aB),4,10,PALE,1);cloth(b,g,GX+p.x-p.c*.35,13,BLOOD,ph,4,7);
  b.cap(O(g.hip,0,-3),3.8,O(g.sh,0,3),4.6,BLOOD);b.line(O(g.sh,-2,3),O(g.sh,3,9),PALE[2],2);b.line(O(g.hip,-4,-4),O(g.hip,4,-4),OCH[3],2);for(let i=0;i<3;i++)b.ell(O(g.hip,-3+i*3.4,-2),1.4,1.6,GOLD);
  b.ell(h,6.8,7.2,HRED);b.ell(O(h,2.6,1.4),4.6,5.6,PALE);b.poly([O(h,-4,-5),O(h,5,-7),O(h,8,-3),O(h,4,-2),O(h,1,-3),O(h,-1,8),O(h,-5,8)],HRED,3,0);b.line(O(h,2,0),O(h,4,1),'#1a0408',2);b.px(h.x+3,h.y+1,'#ffcf5a');b.line(O(h,6,0),O(h,7,1),'#1a0408',2);b.px(h.x+7,h.y+1,'#ffcf5a');b.line(O(h,3,5),O(h,7,4),'#8a1424',2);
  for(let i=0;i<5;i++)b.px(h.x-5+i*3,h.y-7-(i%2),i%2?GOLD[3]:TURQ[3]);
  limb(b,g.aF,2.6,2.4,BLOOD,PALE);hand(b,g.aF.h,va(g.aF),4,11,PALE,1.1)}
});
const lerpP=(a,b,t)=>({x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t)});
Object.assign(HEAD,{tepegoz:(p,g)=>({...g.hd,r:10}),karakoncolos:(p,g)=>({...g.hd,r:9}),erlikhan:(p,g)=>({...g.hd,r:11}),echoster:(p,g)=>({...g.hd,r:10}),tulpar:(p,g)=>({x:g.hd.x+2,y:g.hd.y,r:8}),hopi:(p,g)=>({...g.hd,r:7})});
Object.assign(RIG,{hopi:{leg:8,tor:10,neck:9.5,hw:2.4,sw:3,up:6.4,fo:6},lumi:{leg:11,tor:13,neck:9,hw:1,sw:3,up:7.5,fo:7},riffo:{leg:9,tor:12.5,neck:9.5,hw:2.6,sw:4,up:7.5,fo:7},echoster:{leg:13,tor:16,neck:10,hw:2.5,sw:5,up:13,fo:13},sahmeran:{leg:11,tor:12,neck:9,hw:1,sw:3,up:7.5,fo:7},tepegoz:{leg:9.5,tor:20,neck:13,hw:7,sw:12,up:12,fo:11},karakoncolos:{leg:7.5,tor:14,neck:8,hw:4,sw:6,up:8.5,fo:8.5},tulpar:{leg:10,tor:24,neck:17,hw:3,sw:3,up:10,fo:10},erlikhan:{leg:12,tor:18,neck:11.5,hw:4,sw:9,up:11,fo:10},alkarisi:{leg:12,tor:13,neck:9,hw:1,sw:3,up:8,fo:8}});
N('hopi',{t:6,y:0,fF:[7,0],fB:[-6,0],aF:[20,80],aB:[30,75],w:120},{step:9,bob:1.8,wd:26,rd:18,runT:20,win:[[0,{}],[15,{y:-7,aF:[160,5],aB:[160,5],w:180,fF:[5,8],fB:[-4,8]}],[30,{y:3,aF:[150,5],aB:[150,5],w:170}],[45,{y:-7,aF:[160,5],aB:[160,5],w:180,fF:[5,8],fB:[-4,8]}],[60,{aF:[150,5],aB:[150,5],w:170}]]},{
  a1:cut(17,6,205,40,5),a2:[[0,{x:4}],[6,{t:-10,x:2,fF:[3,7]}],[9,{t:-26,fF:[21,16],fB:[-1,0],x:6}],[14,{t:-26,fF:[21,16],fB:[-1,0],x:6}],[20,{}]],a3:[[0,{}],[8,{y:7,t:24}],[12,{y:-9,t:-46,fF:[23,16],fB:[19,10],x:8,aF:[-50,20],aB:[-50,20]}],[18,{y:-8,t:-46,fF:[24,16],fB:[20,10],x:8,aF:[-50,20],aB:[-50,20]}],[30,{}]],
  hv:up(34,12,180),air:[[0,{fF:[7,9],fB:[-4,8]}],[5,{t:-30,fF:[8,2],fB:[3,1],aF:[120,10],aB:[120,10]}],[20,{t:-30,fF:[8,0],fB:[3,0],aF:[130,10],aB:[130,10]}]],sp:cast(36,14,8,95),ul:[[0,{}],[18,{y:6,t:20}],[30,{y:-10,t:-6,fF:[8,10],fB:[-4,10],aF:[150,5],aB:[150,5],w:180}],[92,{y:-10,t:10,fF:[9,9],fB:[-3,9],aF:[80,20],aB:[80,20],w:90,c:50}],[106,{}]]});
N('lumi',{t:3,y:-1,fF:[3,2],fB:[-3,2],aF:[40,60],aB:[48,55],w:0},{step:3,bob:-1.6,wd:54,rd:38,runT:14,win:[[0,{}],[20,{aF:[110,30],aB:[60,20],t:14,h:16}],[44,{aF:[110,30],aB:[60,20],t:16,h:18}],[60,{aF:[110,30],aB:[60,20],t:14,h:16}]]},{
  a1:cast(20,8,5),a2:pun(20,8,'aB',4),a3:[[0,{}],[9,{aF:[165,10],aB:[165,10],t:-10}],[13,{aF:[60,8],aB:[66,8],t:22,x:5}],[19,{aF:[55,8],aB:[60,8],t:22,x:5}],[33,{}]],hv:up(42,16),air:dive(24,8),sp:[[0,{}],[14,{aF:[70,40],aB:[95,30],t:8}],[20,{aF:[95,20],aB:[65,40],t:8}],[26,{aF:[65,40],aB:[95,20],t:8}],[42,{}]],ul:rise(108,22,92,{y:-7,fF:[2,9],fB:[-2,9]})});
N('riffo',{t:4,y:0,fF:[8,0],fB:[-7,0],aF:[14,64],aB:[62,40],w:-52},{runT:14,blkW:-20,win:[[0,{}],[12,{t:-16,h:-16,aF:[24,60],aB:[70,30],w:-60}],[24,{t:14,h:14,aF:[4,70],aB:[70,30],w:-60}],[36,{t:-16,h:-16,aF:[24,60],aB:[70,30],w:-60}],[48,{t:14,h:14,aF:[4,70],aB:[70,30],w:-60}],[60,{}]]},{
  a1:cut(24,8,-170,30,5),a2:cut(24,8,-60,160,5),a3:cut(36,13,215,10,8),hv:slam(46,18),air:dive(24,8,200,10),sp:[[0,{}],[12,{t:-12,aF:[34,60],h:-10}],[16,{t:14,aF:[-6,70],h:12,x:3}],[30,{t:12,aF:[0,70],h:10,x:3}],[42,{}]],
  ul:[[0,{}],[16,{t:-20,h:-20,aF:[40,50]}],...[24,34,44,54,64,74,84,94].map((t,i)=>[t,i%2?{t:-20,h:-18,aF:[36,55],fF:[12,0]}:{t:10,h:14,aF:[-8,70],fF:[12,0]}]),[108,{}]]});
N('echoster',{t:16,y:4,h:-6,fF:[10,0],fB:[-9,0],aF:[8,34],aB:[22,34],w:0},{step:11,wd:44,rd:28,runT:22,blk:[80,70],win:[[0,{}],[20,{aF:[120,40],aB:[130,30],t:-14,h:-20}],[60,{aF:[126,40],aB:[136,30],t:-14,h:-22}]]},{
  a1:pun(22,8,'aF',6),a2:pun(22,8,'aB',8),a3:[[0,{}],[10,{aF:[165,20],aB:[170,20],t:-14}],[14,{aF:[62,6],aB:[72,6],t:38,x:9,fF:[18,0]}],[21,{aF:[30,6],aB:[40,6],t:40,x:9,fF:[18,0]}],[35,{}]],hv:up(42,15),air:dive(26,9),sp:[[0,{}],[14,{t:-18,h:-24,aF:[-40,30],aB:[-40,30]}],[18,{t:30,h:4,aF:[-50,20],aB:[-50,20],x:5}],[34,{t:28,h:4,aF:[-50,20],aB:[-50,20],x:5}],[46,{}]],ul:[[0,{}],[22,{t:34,y:10,aF:[60,110],aB:[60,110]}],[30,{t:-22,h:-30,y:0,aF:[100,30],aB:[110,30]}],[94,{t:-24,h:-34,y:0,aF:[108,30],aB:[118,30]}],[110,{}]]});
N('sahmeran',{t:2,y:-1,fF:[3,0],fB:[-3,0],aF:[36,60],aB:[52,52],w:0},{step:2,bob:-1.8,wd:52,rd:36,runT:26,dnW:0},{
  a1:pun(20,7,'aF',7),a2:[[0,{x:3}],[7,{t:-20,x:-5}],[11,{t:52,x:16,aF:[-20,40],aB:[-20,40]}],[16,{t:52,x:16,aF:[-20,40],aB:[-20,40]}],[25,{}]],a3:[[0,{}],[9,{t:-18,x:-4,aF:[120,20],aB:[130,20]}],[13,{t:-30,x:8,y:-3,aF:[130,20],aB:[140,20]}],[20,{t:-30,x:8,y:-3}],[33,{}]],hv:up(40,15),air:dive(24,8),sp:cast(44,16,14),ul:rise(110,22,94,{y:-8})});
N('tepegoz',{y:0,t:10,fF:[12,0],fB:[-11,0],aF:[14,50],aB:[24,34],w:132},{step:9,wd:50,rd:36,runT:12,blk:[70,75],win:[[0,{}],[18,{aF:[160,10],w:190,aB:[60,90],t:-8}],[60,{aF:[164,10],w:192,aB:[60,90],t:-8}]]},{
  a1:cut(34,13,220,40,6),a2:pun(32,12,'aB',9),a3:cut(42,16,-30,185,7),hv:slam(56,24),air:dive(30,11,215,20),sp:[[0,{}],[14,{aB:[20,10],t:34,y:6}],[26,{aB:[176,10],t:-14}],[32,{aB:[178,10],t:-18}],[36,{aB:[88,10],t:24,x:6}],[44,{aB:[78,10],t:24,x:6}],[58,{}]],ul:[[0,{}],[22,{t:-14,h:-10,aF:[-20,40],aB:[-20,40]}],[34,{t:4,h:2,aF:[-10,40],aB:[-10,40],fF:[14,0]}],[94,{t:4,h:2,aF:[-10,40],aB:[-10,40],fF:[14,0]}],[110,{}]]});
N('karakoncolos',{y:2,t:24,h:-14,fF:[9,0],fB:[-9,0],aF:[10,60],aB:[30,50],w:150},{wd:30,rd:20,runT:12,win:[[0,{}],[14,{y:-4,fF:[9,6],fB:[-8,6],aF:[160,10],w:190,aB:[150,20]}],[28,{y:5}],[42,{y:-4,fF:[9,6],fB:[-8,6],aF:[160,10],w:190,aB:[150,20]}],[60,{}]]},{
  a1:cut(19,7,215,35,6),a2:pun(18,6,'aB',7),a3:[[0,{}],[8,{t:44,y:7}],[12,{t:56,x:12,y:2}],[18,{t:56,x:12,y:2}],[30,{}]],hv:up(36,13,190),air:dive(22,7,220,20),sp:cast(38,15,8),ul:rise(108,20,94)});
N('tulpar',{t:80,h:-26,y:0,fF:[4,0],fB:[-6,0],aF:[6,-4],aB:[-8,6],w:0,fl:0},{step:9,bob:.8,wd:36,rd:20,runT:2,blk:[60,40],dnW:0,win:[[0,{}],[18,{t:28,h:10,aF:[70,30],aB:[90,20],fl:24}],[40,{t:24,h:10,aF:[96,20],aB:[70,40],fl:24}],[60,{t:28,h:10,aF:[70,30],aB:[90,20],fl:24}]]},{
  a1:[[0,{}],[6,{t:66,aF:[40,60]}],[9,{t:62,aF:[96,4],x:6}],[14,{t:62,aF:[92,4],x:6}],[22,{}]],a2:[[0,{}],[6,{t:60,aB:[40,60]}],[9,{t:56,aB:[100,4],x:7}],[14,{t:58,aB:[94,4],x:7}],[22,{}]],a3:[[0,{}],[9,{t:22,aF:[110,40],aB:[120,30],fl:30}],[14,{t:74,aF:[62,4],aB:[70,4],x:12}],[20,{t:78,aF:[50,4],aB:[56,4],x:12}],[34,{}]],
  hv:[[0,{}],[10,{t:92,y:5}],[14,{t:14,aF:[130,10],aB:[146,10],x:4,fl:34}],[22,{t:10,aF:[126,10],aB:[140,10],x:4,fl:34}],[40,{}]],air:[[0,{fl:20}],[7,{t:104,h:-40,aF:[60,10],aB:[70,10],fF:[-9,6],fB:[-14,8]}],[24,{t:104,h:-40,aF:[60,10],aB:[70,10],fF:[-9,6],fB:[-14,8]}]],
  sp:[[0,{}],[12,{t:58,aF:[60,50],aB:[80,40],fl:26}],[16,{t:88,aF:[86,4],aB:[74,6],fF:[-12,3],fB:[-16,4],x:4,c:50}],[36,{t:88,aF:[86,4],aB:[74,6],fF:[-12,3],fB:[-16,4],x:4,c:50}],[48,{}]],ul:[[0,{}],[20,{t:20,aF:[110,20],aB:[130,20],fl:40}],[30,{t:70,y:-20,aF:[50,50],aB:[60,50],fF:[-6,14],fB:[-10,16],fl:20}],[96,{t:72,y:-20,aF:[50,50],aB:[60,50],fF:[-6,14],fB:[-10,16],fl:-6}],[112,{}]]});
N('erlikhan',{y:0,t:4,fF:[10,0],fB:[-9,0],aF:[20,40],aB:[26,40],w:24},{wd:46,rd:34,runT:14,blkW:185,win:[[0,{}],[20,{aF:[60,30],w:0,t:-6,h:-10}],[60,{aF:[60,30],w:0,t:-6,h:-10}]]},{
  a1:cut(28,11,225,35,6),a2:cut(29,11,-15,185,6),a3:thr(36,13,10),hv:up(46,18,185),air:dive(26,9,220,15),sp:slam(50,20),ul:rise(116,24,100)});
N('alkarisi',{t:8,y:-3,fF:[2,4],fB:[-2,4],aF:[40,44],aB:[60,36],w:0},{step:2,bob:-3,wd:54,rd:34,runT:26},{
  a1:cut(18,6,200,60,6),a2:pun(18,6,'aB',7),a3:[[0,{}],[8,{aF:[165,10],aB:[165,10],t:-10}],[12,{aF:[70,6],aB:[80,6],t:32,x:9}],[18,{aF:[40,6],aB:[50,6],t:34,x:9}],[30,{}]],hv:up(38,14),air:dive(22,7),sp:cast(42,14,14),ul:rise(108,20,94,{y:-9,fF:[2,12],fB:[-2,12]})});

// ---- Karakter verileri. Yeni karakter eklemek: DRAW + ANIM + buraya bir kayıt ----
const GROUPS=[
['Ateş','#ff7a1a',['Ignar|Kül Şövalyesi','Pyra|Alev Büyücüsü','Magmor|Lav Devi','Solara|Kızıl Anka','Cinder|Kül Suikastçısı']],
['Buz','#62c4ea',['Frost|Buz Muhafızı','Nivara|Kar Cadısı','Glacius|Buz Yaratığı','Shiro|Buz Samurayı','Boreal|Kutup Okçusu']],
['Teknoloji','#ffe14a',['Volt|Şimşek Savaşçısı','Gear|Mekanik Silahşor','Nexus|Yapay Savaşçı','Glitch|Kod Bozucu','Titan-9|Savaş Makinesi']],
['Doğa','#7bc950',['Sylvan|Orman Koruyucusu','Myco|Mantar Avcısı','Viper|Zehirli Hançer','Root|Kadim Ağaç','Bog|Bataklık Avcısı']],
['Gölge','#9a4dff',['Noctis|Gece Şövalyesi','Reaper|Ruh Biçici','Kage|Gölge Ninjası','Malakar|Karanlık Büyücü','Wraith|Gölge Yaratığı']],
['Işık','#ffd86b',['Aureon|Işık Paladini','Seraph|Göksel Muhafız','Elowen|Işık Şifacısı','Helios|Güneş Muhafızı','Luma|Kristal Peri']],
['Deniz','#2fa7c9',['Thalor|Deniz Savaşçısı','Marina|Derinlik Cadısı','Razorfin|Köpekbalığı Savaşçısı','Kraken|Deniz Canavarı','Rill|Akıntı Ninjası']],
['Savaşçı','#c9885a',['Ragnar|Kuzey Savaşçısı','Akagane|Kızıl Samuray','Rowan|Usta Okçu','Corsair|Korsan Kaptan','Maximus|Arena Gladyatörü']],
['Uzaylı','#58d6a0',['Zorak|Uzaylı Avcı','Astryx|Kozmik Büyücü','Xylo|Kristal Uzaylı','Vex|Boyut Avcısı','Orbix|Enerji Küresi']],
['Mitoloji','#d9534a',['Drakon|Ejderha Soylu','Bones|Kemik Korsanı','Minos|Labirent Canavarı','Specter|Hayalet Şövalye','Garg|Taş Muhafız']],
['Gizemli','#b9a27a',['Wander|Kayıp Gezgin','Morrow|Veba Doktoru','Chronos|Zaman Ustası','Hollow|Korkuluk','Melody|Ezgi Ustası']],
['Efsanevi','#ff5ea8',['Azhur|Ejderha İmparatoru','Void|Hiçlik','Aether|Kadim Makine','Zero|İsimsiz','Eon|Sonsuzluk']]];
const PURP=['#260a40','#5b1b90','#8d33d4','#ba66f5','#f3dcff'],ROCK=['#150d0d','#3a2824','#5a4138','#83655a','#b0917f'],SMOKE=['#0c0a16','#1e1b34','#3a3559','#5e5885','#8a84b0'];
// H: vuruş -> a:[ilk,son kare] b:[x0,y0,x1,y1] (öne, yukarı) dm hasar, hs sersemleme, kx/ky savurma, l:1 ağır
const H=(a,b,dm,hs,kx,ky=0,l=0,x={})=>({a,b,dm,hs,kx,ky,l,...x});
const CHARS={
ignar:{name:'Ignar',title:'Kül Şövalyesi',cls:'Savaşçı',col:'#ff7a1a',ramp:FIRE,hp:1000,spd:1.6,run:3,jump:6.3,w:9,h:42,
  stat:[7,7,6,5],bio:'Yanan şehrinin küllerinden doğdu. Zırhının içinde artık et değil, sönmeyen bir ateş var.',pro:'Dengeli, uzun menzilli kılıç',con:'Uzaktan vuranlara karşı yaklaşması gerekir',
  sn:'Lav Çatlağı',sd:'Kılıcını yere vurur, ilerleyen alev dalgası çıkarır.',un:'Kül Kıyameti',ud:'Arenayı iki yana doğru alev sütunlarıyla kaplar.',cd:200,rng:46,
  m:{a1:{d:22,can:13,nx:'a2',mv:[[5,9,2]],hits:[H([7,11],[4,4,44,46],50,17,1.6)],sl:[7,34,225,40,20]},
     a2:{d:23,can:14,nx:'a3',mv:[[5,9,1.6]],hits:[H([7,11],[4,4,44,54],48,18,1.6)],sl:[7,34,0,185,20]},
     a3:{d:30,mv:[[9,13,3.4]],hits:[H([10,15],[6,16,56,34],66,24,4,-2.2,1)],th:[10,58]},
     hv:{d:40,mv:[[14,18,2.6]],hits:[H([15,21],[0,0,42,66],82,30,1.4,-6,1)],sl:[15,38,-40,200,20]},
     air:{d:22,hits:[H([7,13],[-4,-14,40,40],58,20,1.6,2,1)],sl:[7,34,225,20,22]},
     sp:{d:46,hits:[H([18,22],[4,0,40,30],40,22,1.5)],ev:{19:(f,g)=>{g.shake(5);g.burst(f.x+f.face*32,f.y,FIRE,18,2.6);g.sfx('boom');g.proj({k:'wave',o:f,x:f.x+f.face*34,y:f.y,vx:f.face*3.6,w:18,h:38,life:44,oy:-19,hit:H(0,0,88,28,2,-4.6,1),ground:1})}}},
     ul:{d:110,ev:{42:(f,g)=>{g.shake(12);g.sfx('boom');g.flash('#ffb13d',6);const grp={n:3};for(let i=1;i<=9;i++)for(const s of[1,-1])g.later(i*6,()=>g.proj({k:'column',o:f,x:f.x+s*i*36,y:GROUND,w:30,h:120,life:34,oy:-60,grp,hit:H(0,0,98,30,1.2*s*f.face,-4.8,1,{abs:s})}))}}}}},
magmor:{name:'Magmor',title:'Lav Devi',cls:'Tank',col:'#e8562a',ramp:FIRE,hp:1130,spd:1.05,run:1.95,jump:5.6,w:17,h:58,big:1,
  stat:[9,10,2,3],bio:'Lav Vadisi’nin en yaşlı kayası. Bin yıl uyudu, uyandırana hiç gülmedi.',pro:'Vururken hafif darbeler onu durduramaz',con:'Çok yavaş, büyük hedef',
  sn:'Volkan Taşı',sd:'Yerden kopardığı kor kayayı fırlatır, düştüğü yerde patlar.',un:'Dağ Düştü',ud:'Göğe sıçrar, rakibin üstüne iner ve kaya yağmuru başlatır.',cd:270,rng:50,
  m:{a1:{d:34,can:21,nx:'a2',arm:[2,20],mv:[[11,15,2]],hits:[H([13,19],[4,6,54,52],66,20,2.2,0,1)],im:14},
     a2:{d:36,arm:[2,20],mv:[[11,15,2.2]],hits:[H([13,19],[4,8,56,60],78,26,3.8,-3,1)],im:14},
     hv:{d:54,arm:[2,30],hits:[H([25,29],[-10,0,58,44],108,32,3,-5.4,1)],ev:{25:(f,g)=>{g.shake(9);g.sfx('boom');for(const s of[1,-1]){g.burst(f.x+s*30,f.y,ROCK,14,3);g.proj({k:'quake',o:f,x:f.x+s*34,y:f.y,vx:s*3.2,w:18,h:16,life:26,oy:-8,ground:1,hit:H(0,0,48,24,1.6*s*f.face,-3,1,{abs:s})})}}}},
     air:{d:30,arm:[2,20],hits:[H([11,20],[-18,-16,34,40],96,28,1.4,4,1)],im:11},
     sp:{d:56,arm:[4,36],ev:{12:(f,g)=>{g.burst(f.x+f.face*18,f.y,ROCK,12,2);g.sfx('thud')},34:(f,g)=>{const o=g.other(f),d=clamp(Math.abs(o.x-f.x),50,260);g.sfx('swing');g.proj({k:'rock',o:f,x:f.x+f.face*24,y:f.y-64,vx:f.face*d/44,vy:-2.6,gr:.2,w:22,h:22,life:120,hit:H(0,0,98,30,2.4,-4.4,1),end:(p)=>{g.shake(7);g.sfx('boom');g.burst(p.x,p.y,FIRE,26,3.2);g.proj({k:'boom',o:f,x:p.x,y:p.y,w:58,h:46,life:8,oy:-14,hit:H(0,0,52,26,2,-4,1)})}})}}},
     ul:{d:110,arm:[0,110],ev:{30:(f,g)=>{const o=g.other(f);f.vy=-7.6;f.y-=2;f.vx=clamp((o.x-f.x)/24,-9,9);f.free=1;g.sfx('swing')},45:(f)=>{f.vx=0;f.vy=9},55:(f,g)=>{f.free=0;f.y=GROUND;f.vy=0;g.shake(16);g.flash('#ffb13d',5);g.sfx('boom');g.burst(f.x,f.y,FIRE,40,4.5);g.burst(f.x,f.y,ROCK,30,4);g.proj({k:'boom',o:f,x:f.x,y:f.y,w:150,h:60,life:8,oy:-30,big:1,hit:H(0,0,170,36,2,-6.4,1)});const grp={n:3};for(let i=0;i<12;i++)g.later(12+i*5,()=>{const o=g.other(f);g.proj({k:'rock',o:f,x:o.x+(g.rnd()-.5)*150,y:-20,vx:0,vy:4,gr:.12,w:20,h:20,life:90,grp,hit:H(0,0,44,22,1,-3,1),end:(p)=>{g.shake(3);g.sfx('thud');g.burst(p.x,p.y,FIRE,10,2.4)}})})}}}}},
kage:{name:'Kage',title:'Gölge Ninjası',cls:'Suikastçı',col:'#9a4dff',ramp:PURP,hp:950,spd:2,run:3.6,jump:6.9,w:8,h:38,
  stat:[6,4,10,4],bio:'Adını bilen kimse yok, gören de yok. Sadece mor atkının ucu görünür, o da son anda.',pro:'En hızlı, uzun kombolar',con:'Canı az, menzili kısa',
  sn:'Gölge Adımı',sd:'Dumana karışır, rakibin arkasında belirip keser.',un:'Bin Gölge',ud:'Rakibi yakalarsa görünmez olur, art arda keser.',cd:200,rng:34,
  m:{a1:{d:15,can:8,nx:'a2',mv:[[3,6,2.4]],hits:[H([4,8],[2,8,34,40],37,15,.9)],sl:[4,24,40,150,12]},
     a2:{d:15,can:8,nx:'a3',mv:[[3,6,2.4]],hits:[H([4,8],[2,4,34,40],37,15,.9)],sl:[4,24,200,20,12]},
     a3:{d:18,can:11,nx:'a4',mv:[[5,8,2.8]],hits:[H([6,10],[2,4,38,44],44,19,1.2)],sl:[6,27,220,10,14]},
     a4:{d:25,mv:[[6,10,2]],hits:[H([8,14],[2,10,36,52],62,24,4.4,-3.2,1)],im:9},
     hv:{d:32,mv:[[8,12,1.6]],hits:[H([10,16],[0,6,30,64],80,30,1.1,-6.4,1)],sl:[10,28,20,190,14]},
     air:{d:18,hits:[H([5,11],[-4,-14,32,34],54,18,1.4,1.5)],sl:[5,26,210,10,14]},
     sp:{d:36,hits:[H([16,21],[-4,0,38,48],112,28,2.6,-3.6,1)],sl:[16,30,230,10,16],ev:{8:(f,g)=>{g.burst(f.x,f.y-18,SMOKE,22,1.8);f.hide=6;f.inv=Math.max(f.inv,8);g.sfx('vanish')},12:(f,g)=>{const o=g.other(f);if(Math.abs(o.x-f.x)<270){const s=o.face||1;f.x=clamp(o.x-s*24,14,WORLD-14);f.y=Math.min(o.y,GROUND);f.face=Math.sign(o.x-f.x)||s;f.vx=0}g.burst(f.x,f.y-18,SMOKE,18,1.6)}}},
     ul:{d:108,ev:{16:(f,g)=>{const o=g.other(f);f.hide=54;f.inv=70;g.burst(f.x,f.y-18,SMOKE,26,2.2);g.sfx('vanish');f.lock=Math.abs(o.x-f.x)<190&&Math.abs(o.y-f.y)<90&&o.inv<=0&&!g.isDown(o);if(f.lock&&o.st==='block'&&o.guard>45)f.lock=2;if(f.lock){g.hold(o);g.dark=62}else g.word(f,'KAÇTI')},
        ...Object.fromEntries([22,28,34,40,46,52,58].map((t,i)=>[t,(f,g)=>{if(!f.lock)return;const o=g.other(f);g.cut(o.x,o.y-20,i*53+20);g.raw(f,o,f.lock===2?11:22);g.sfx('slash');g.shake(3)}])),
        70:(f,g)=>{const o=g.other(f);if(!f.lock){f.hide=0;return}const s=o.face||1;f.x=clamp(o.x-s*44,14,WORLD-14);f.y=GROUND;f.face=s;f.hide=0;g.unhold(o);g.cut(o.x,o.y-20,0);g.cut(o.x,o.y-20,90);g.hit(f,o,H(0,0,f.lock===2?60:116,34,3.4,-5,1,{abs:s}),1);g.shake(10);g.sfx('boom');f.lock=0}}}}},
boreal:{name:'Boreal',title:'Kutup Okçusu',near:'a2',cls:'Okçu',col:'#62c4ea',ramp:ICE,hp:855,spd:1.6,run:2.9,jump:6.5,w:8,h:42,
  stat:[6,5,7,10],bio:'Kuzeyin sonundaki kulede tek başına nöbet tutar. Oku hedefini bulduktan sonra sesi duyulur.',pro:'Bütün arenayı uzaktan kontrol eder',con:'Dibine girilirse zorlanır',
  sn:'Donduran Ok',sd:'İsabet ederse rakibi kısa süre buza hapseder.',un:'Kuzey Yağmuru',ud:'Göğe attığı ok, rakibin üstüne buz yağmuru olarak iner.',cd:290,rng:190,ranged:1,
  m:{a1:{d:20,can:15,nx:'a1',ev:{10:(f,g)=>{g.sfx('bow');g.proj({k:'arrow',o:f,x:f.x+f.face*22,y:f.y-27,vx:f.face*6.4,w:16,h:6,life:60,hit:H(0,0,24,12,1.2)})}}},
     a2:{d:23,can:14,nx:'hv',mv:[[5,9,1.6]],hits:[H([7,11],[0,2,36,46],44,20,3.4)],sl:[7,28,210,20,16]},
     hv:{d:42,ev:{24:(f,g)=>{g.sfx('bow2');g.shake(3);f.vx=-f.face*2;g.burst(f.x+f.face*24,f.y-26,ICE,10,2);g.proj({k:'parrow',o:f,x:f.x+f.face*24,y:f.y-26,vx:f.face*9.5,w:28,h:9,life:60,hit:H(0,0,74,28,4.4,-2.6,1)})}}},
     air:{d:20,ev:{8:(f,g)=>{g.sfx('bow');for(const a of[-.5,.6,1.7])g.proj({k:'arrow',o:f,x:f.x+f.face*16,y:f.y-22,vx:f.face*5.6,vy:3+a,w:14,h:7,life:50,hit:H(0,0,24,14,1.2)})}}},
     sp:{d:36,ev:{18:(f,g)=>{g.sfx('bow2');g.proj({k:'farrow',o:f,x:f.x+f.face*22,y:f.y-27,vx:f.face*7,w:18,h:9,life:60,hit:H(0,0,54,10,0,0,0,{frz:66})})}}},
     ul:{d:104,ev:{41:(f,g)=>{g.sfx('bow2');g.burst(f.x+f.face*14,f.y-50,ICE,16,2.6);g.cut(f.x+f.face*60,f.y-110,135,ICE);f.tx=g.other(f).x;const grp={n:10};for(let i=0;i<26;i++)g.later(14+i*2,()=>{const o=g.other(f);f.tx+=clamp(o.x-f.tx,-3.4,3.4);g.proj({k:'rain',o:f,x:f.tx+(g.rnd()-.5)*96-30,y:-16,vx:1.7,vy:9.5,w:8,h:18,life:40,grp,hit:H(0,0,27,16,.4,0),end:p=>{g.burst(p.x,p.y,ICE,3,1.4)}})})}}}}},
nivara:{name:'Nivara',title:'Kar Cadısı',cls:'Büyücü',col:'#8fb8ff',ramp:ICE,hp:970,spd:1.4,run:2.5,jump:6.2,w:9,h:44,float:1,
  stat:[8,4,5,8],bio:'Bir köy ondan kışı durdurmasını istedi. O da kışı içine aldı, bir daha bırakmadı.',pro:'Yavaşlatır, alanı ele geçirir',con:'Saldırıları hazırlık ister',
  sn:'Kar Fırtınası',sd:'Yavaşça ilerleyen, içindekini yavaşlatan bir fırtına yollar.',un:'Ebedi Kış',ud:'Arenayı tipi kaplar, sonunda dev buz kristali düşer.',cd:320,rng:130,ranged:1,
  m:{a1:{d:22,can:14,nx:'a2',ev:{9:(f,g)=>{g.sfx('ice');g.proj({k:'shard',o:f,x:f.x+f.face*24,y:f.y-26,vx:f.face*5,w:12,h:8,life:30,hit:H(0,0,31,16,1.1)})}}},
     a2:{d:22,can:14,nx:'a3',ev:{9:(f,g)=>{g.sfx('ice');for(const v of[-.5,.5])g.proj({k:'shard',o:f,x:f.x+f.face*22,y:f.y-26,vx:f.face*5,vy:v,w:12,h:8,life:28,hit:H(0,0,21,16,1.1)})}}},
     a3:{d:32,hits:[H([11,17],[2,2,46,50],58,24,3.8,-3,1)],sl:[11,34,220,30,20],ev:{12:(f,g)=>g.burst(f.x+f.face*30,f.y-22,ICE,16,2.6)}},
     hv:{d:44,ev:{20:(f,g)=>{g.sfx('ice2');g.shake(4);const grp={n:1};for(let i=0;i<4;i++)g.later(i*4,()=>g.proj({k:'spike',o:f,x:f.x+f.face*(28+i*19),y:GROUND,w:18,h:30+i*5,life:26,oy:-15-i*2,grp,s:i,hit:H(0,0,84,30,1.2,-6,1)}))}}},
     air:{d:22,hits:[H([8,13],[-6,-14,34,34],46,18,1.4,1.5)],sl:[8,28,220,10,18],ev:{9:(f,g)=>g.burst(f.x+f.face*18,f.y-8,ICE,8,2)}},
     sp:{d:46,ev:{18:(f,g)=>{g.sfx('wind');g.proj({k:'storm',o:f,x:f.x+f.face*36,y:f.y,vx:f.face*1.15,w:52,h:60,life:150,oy:-30,ground:1,multi:22,hit:H(0,0,22,12,.4,0,0,{slow:50})})}}},
     ul:{d:104,ev:{20:(f,g)=>{g.sfx('wind');g.snow=90;f.inv=74},...Object.fromEntries([30,40,50,60,70].map(t=>[t,(f,g)=>{const o=g.other(f);o.slow=30;if(o.inv<=0)g.raw(f,o,o.st==='block'?5:13)}])),
        46:(f,g)=>{const o=g.other(f);f.tx=o.x;g.proj({k:'mark',o:f,x:o.x,y:GROUND,w:0,h:0,life:36})},
        66:(f,g)=>{g.proj({k:'crystal',o:f,x:f.tx,y:-60,vy:8.5,gr:.35,w:44,h:70,life:80,oy:-10,hit:H(0,0,175,30,1.5,-5.6,1),end:p=>{g.shake(15);g.flash('#d8f6ff',6);g.sfx('ice2');g.sfx('boom');g.burst(p.x,GROUND,ICE,60,5);g.proj({k:'boom',ice:1,o:f,x:p.x,y:GROUND,w:90,h:50,life:7,oy:-25,hit:H(0,0,70,30,2,-5,1)})}})}}}}}};
const PLAY=Object.keys(CHARS);

// ---- İkinci bölüm: 15 karakterin güçleri ----
const AIM=f=>f.x+f.face*24,shot=(g,f,k,x)=>g.proj({k,o:f,x:f.x+f.face*24,y:f.y-26*(f.S||1),w:14,h:10,life:60,die:1,...x});
const mark=(g,f,x,n,fn,ramp)=>{g.proj({k:'mark',o:f,x,y:GROUND,w:0,h:0,life:n,ramp});g.later(n,()=>fn(x))};
const col=(g,f,x,ramp,hit,o={})=>g.proj({k:'column',o:f,x,y:GROUND,w:30,h:120,life:34,oy:-60,ramp,hit,...o});
const near=(g,f,r,y=60)=>{const o=g.other(f);return Math.abs(o.x-f.x)<r&&Math.abs(o.y-f.y)<y?o:null};
Object.assign(CHARS,{
solara:{name:'Solara',title:'Kızıl Anka',cls:'Savaşçı',col:'#f4602a',ramp:FIRE,hp:930,spd:1.7,run:3.1,jump:6.8,w:9,h:42,dj:1,stat:[6,6,8,5],rng:38,cd:210,ai:{ul:130,sp:[50,190]},
  bio:'Üç kere öldü, üçünde de daha öfkeli döndü. Dördüncüyü kimse denemek istemiyor.',pro:'Havada ikinci kez zıplar, kendini iyileştirir',con:'Yerde menzili kısa',
  sn:'Anka Dalışı',sd:'Alev alıp ileri fırlar, önündekini biçer.',un:'Yeniden Doğuş',ud:'Ateş formuna geçer, canı dolar, çevresini yakar.',
  m:{a1:{d:18,can:10,nx:'a2',mv:[[4,8,2.4]],hits:[H([5,9],[2,8,38,40],36,16,1.1)],sl:[5,26,30,150,12]},a2:{d:18,can:10,nx:'a3',mv:[[4,8,2.4]],hits:[H([5,9],[2,8,40,40],38,16,1.1)],sl:[5,26,200,30,12]},
     a3:{d:29,mv:[[10,14,2.2]],hits:[H([10,16],[-8,4,50,52],64,24,4.2,-2.8,1)],ev:{10:(f,g)=>g.burst(f.x+f.face*26,f.y-24,FIRE,14,3)}},hv:{d:36,hits:[H([12,19],[0,4,30,70],78,30,1.1,-6.4,1)],sl:[12,30,0,190,16]},
     air:{d:26,mv:[],hits:[H([5,24],[-8,-14,28,34],60,20,2,2,1)],ev:{4:f=>{f.vx=f.face*5.4;f.vy=5.2}}},
     sp:{d:46,mv:[],hits:[H([16,32],[-10,4,34,42],96,30,3,-4.6,1)],ev:{15:(f,g)=>{g.sfx('fire')},...Object.fromEntries([16,18,20,22,24,26,28,30].map(t=>[t,(f,g)=>{f.vx=f.face*7;f.vy=-.6;g.burst(f.x-f.face*10,f.y-20,FIRE,5,1.8);g.fx.push({k:'ghost',id:f.id,an:'sp',at:t,alt:f.alt,S:f.S,x:f.x,y:f.y,face:f.face,l:0,m:12,col:f.c.col})}]))}},
     ul:{d:110,ev:{24:(f,g)=>{f.inv=80;g.flash('#ffb13d',5);g.sfx('fire')},...Object.fromEntries([30,36,42,48,54,60,66,72,78,84].map(t=>[t,(f,g)=>{g.heal(f,f.max*.021);g.burst(f.x,f.y-20,FIRE,10,3)}])),...Object.fromEntries([40,62,86].map((t,i)=>[t,(f,g)=>{g.shake(8);g.sfx('boom');g.proj({k:'pulse',o:f,x:f.x,y:f.y-22,w:170,h:120,life:14,ramp:FIRE,hit:H(0,0,i===2?96:58,26,2.6,i===2?-5.4:-2,1)})}]))}}}},
shiro:{name:'Shiro',title:'Buz Samurayı',cls:'Savaşçı',col:'#9bd8f5',ramp:ICE,hp:960,spd:1.7,run:3.2,jump:6.3,w:9,h:42,stat:[8,5,7,7],rng:44,cd:190,ai:{ul:220,sp:[60,260]},
  bio:'Kılıcını günde yalnız bir kere çeker. O gün buradaysan şansına küs.',pro:'Güçlü vuruşu ekranın yarısına yetişir',con:'Iskalarsa açık verir',
  sn:'Ayaz Kesiği',sd:'Kılıcından ileri giden buzdan bir hilal fırlatır.',un:'Tek Kılıç',ud:'Rakibin içinden geçer, kın sesi gelince buz çatlar.',
  m:{a1:{d:17,can:10,nx:'a2',mv:[[4,7,2]],hits:[H([5,9],[4,4,46,42],38,16,1.1)],sl:[5,36,225,35,12]},a2:{d:18,can:11,nx:'a3',mv:[[4,7,2]],hits:[H([5,9],[4,4,46,54],40,17,1.1)],sl:[5,36,10,185,12]},a3:{d:29,mv:[[8,12,3.6]],hits:[H([9,14],[6,8,56,36],68,24,4,-2.4,1)],sl:[9,40,170,30,12]},
     hv:{d:45,mv:[[21,24,5]],hits:[H([22,27],[0,4,74,46],112,32,2.4,-4.8,1)],sl:[22,62,20,165,16]},air:{d:20,hits:[H([6,12],[-4,-14,42,38],54,19,1.4,2,1)],sl:[6,36,225,15,14]},
     sp:{d:36,ev:{16:(f,g)=>{g.sfx('slash');g.sfx('ice');shot(g,f,'blade',{y:f.y-22,vx:f.face*5.6,w:18,h:46,life:52,ramp:ICE,hit:H(0,0,78,24,2.6,-2.6,1)})}}},
     ul:{d:104,ev:{47:(f,g)=>{const o=g.other(f),x0=f.x,x1=clamp(f.x+f.face*230,16,WORLD-16);g.sfx('slash');for(let i=0;i<7;i++)g.fx.push({k:'ghost',id:f.id,an:'ul',at:48,alt:f.alt,S:f.S,x:lerp(x0,x1,i/7),y:f.y,face:f.face,l:-i,m:16,col:'#b4ecfb'});f.lock=o.x>Math.min(x0,x1)-14&&o.x<Math.max(x0,x1)+14&&Math.abs(o.y-f.y)<46&&o.inv<=0;f.x=x1;if(f.lock&&o.st==='block'&&o.guard>40)f.lock=2;if(f.lock)g.hold(o)},
        76:(f,g)=>{const o=g.other(f);if(!f.lock)return g.word(f,'ISKA');g.unhold(o);for(const a of[70,110,95])g.cut(o.x,o.y-20,a,ICE);g.burst(o.x,o.y-20,ICE,40,4);g.sfx('ice2');g.sfx('boom');g.shake(12);g.flash('#d8f6ff',5);g.hit(f,o,H(0,0,f.lock===2?110:235,34,2.4,-5.4,1),1);f.lock=0}}}}},
glacius:{name:'Glacius',title:'Buz Yaratığı',cls:'Tank',col:'#86d0ee',ramp:ICE,hp:1170,spd:1.2,run:2.5,jump:5.8,w:17,h:56,big:1,stat:[8,9,4,5],rng:46,cd:260,ai:{ul:400,sp:[70,260]},
  bio:'Zirvede bir iz bulursan geri dön. İzin sahibi seni zaten görmüştür.',pro:'Kartopu yolda büyür, ne kadar uzaksa o kadar sert',con:'Zıplaması kısa, hedefi büyük',
  sn:'Dev Kartopu',sd:'Yuvarlandıkça büyüyen bir kartopu yollar.',un:'Çığ',ud:'Kükreyişiyle bütün arenayı süpüren bir çığ indirir.',
  m:{a1:{d:30,can:18,nx:'a2',arm:[2,14],mv:[[9,13,2]],hits:[H([12,17],[2,2,52,54],62,20,1.8,0,1)],sl:[12,38,200,30,16]},a2:{d:32,arm:[2,14],mv:[[9,13,2.2]],hits:[H([12,17],[2,2,54,56],72,26,3.6,-3,1)],sl:[12,40,200,20,16]},hv:{d:46,arm:[4,24],hits:[H([18,25],[0,0,46,78],100,32,1.4,-6.4,1)],sl:[18,44,-10,195,18]},air:{d:28,hits:[H([9,17],[-16,-16,36,40],84,26,1.4,4,1)],im:9},
     sp:{d:52,arm:[4,30],ev:{24:(f,g)=>{g.sfx('thud');g.shake(4);g.proj({k:'ball',o:f,x:f.x+f.face*30,y:GROUND-8,vx:f.face*3.2,w:18,h:18,r:8,grow:.13,life:120,die:1,ground:1,ramp:WHT,hit:H(0,0,70,28,2.6,-4.4,1),end:p=>{g.burst(p.x,p.y,ICE,26,3.4);g.sfx('ice2')}})}}},
     ul:{d:110,arm:[0,110],ev:{40:(f,g)=>{g.sfx('wind');g.snow=90;g.shake(6)},50:(f,g)=>{g.shake(14);g.sfx('boom');const s=f.face,x=s>0?Math.max(-20,g.cam-60):Math.min(WORLD+20,g.cam+g.vw+60);g.proj({k:'aval',o:f,x,y:GROUND,vx:s*6.4,w:70,h:70,oy:-35,life:120,far:1,ground:1,multi:9,grp:{n:6},hit:H(0,0,46,22,3.4,-2.2,1,{slow:40})})}}}}},
volt:{name:'Volt',title:'Şimşek Savaşçısı',cls:'Suikastçı',col:'#ffe352',ramp:BLT,hp:890,spd:1.9,run:3.6,jump:6.7,w:8,h:41,stat:[6,4,9,6],rng:42,cd:210,ai:{ul:400,sp:[40,165]},
  bio:'Fırtınada uçurtma uçurdu, fırtına onu sevdi. O günden beri saati hep durmuş gösterir.',pro:'Çok hızlı, şimşeği kaçması zor',con:'Canı az',
  sn:'Zincir Şimşek',sd:'Yakındaki rakibe üç kere seken bir şimşek çarpar.',un:'Fırtınanın Gözü',ud:'Rakibi takip eden sekiz yıldırım düşürür.',
  m:{a1:{d:15,can:8,nx:'a2',mv:[[3,6,2.6]],hits:[H([4,8],[4,10,46,34],30,14,1)],th:[4,42]},a2:{d:16,can:9,nx:'a3',mv:[[3,6,2.4]],hits:[H([4,8],[2,4,42,44],31,14,1)],sl:[4,30,210,30,12]},a3:{d:16,can:9,nx:'a4',mv:[[3,6,2.4]],hits:[H([5,9],[2,4,42,50],33,15,1)],sl:[5,30,0,185,12]},a4:{d:27,mv:[[6,11,3.8]],hits:[H([8,13],[2,4,46,48],58,24,4.2,-3,1)],sl:[8,34,225,15,14],ev:{9:(f,g)=>g.burst(f.x+f.face*30,f.y-20,BLT,12,3)}},
     hv:{d:33,hits:[H([11,17],[0,4,34,74],72,30,1.1,-6.5,1)],sl:[11,34,-10,190,14]},air:{d:18,hits:[H([5,11],[-4,-14,38,36],50,18,1.4,1.6)],sl:[5,30,215,15,12]},
     sp:{d:38,ev:{14:(f,g)=>{const o=near(g,f,178,56);g.sfx('zap');if(!o||Math.sign(o.x-f.x)!==f.face){g.zap(f.x+f.face*26,f.y-24,f.x+f.face*150,f.y-24+(Math.random()-.5)*30);return}for(let i=0;i<3;i++)g.later(i*7,()=>{g.zap(f.x+f.face*24,f.y-24,o.x,o.y-22);g.sfx('zap');g.burst(o.x,o.y-22,BLT,8,2.6);g.hit(f,o,H(0,0,i===2?46:30,18,i===2?3.4:.4,i===2?-3:0,i===2?1:0,{pr:1}))})}}},
     ul:{d:108,ev:{18:(f,g)=>{f.inv=60;g.dark=90;g.sfx('wind')},...Object.fromEntries([28,36,44,52,60,68,76,84].map((t,i)=>[t,(f,g)=>{const o=g.other(f),x=o.x+o.vx*6;mark(g,f,x,9,X=>{g.sfx('zap');g.shake(5);g.zap(X+(Math.random()-.5)*60,-10,X,GROUND);g.zap(X,-10,X,GROUND);g.burst(X,GROUND,BLT,10,3);g.proj({k:'none',o:f,x:X,y:GROUND,w:26,h:130,oy:-60,life:4,hit:H(0,0,i===7?84:40,24,.7,-3.4,1)})},BLT)}]))}}}},
titan9:{name:'Titan-9',title:'Savaş Makinesi',cls:'Tank',col:'#d54d40',ramp:FIRE,hp:1190,spd:1.15,run:2.1,jump:5.5,w:17,h:56,big:1,stat:[9,10,2,9],rng:48,cd:270,ai:{ul:400,sp:[70,400]},
  bio:'Dokuzuncu model. İlk sekizi emirleri sorgulamıştı.',pro:'Füzeleri rakibi takip eder',con:'Dönüşü ve kaçışı ağır',
  sn:'Güdümlü Füze',sd:'Omzundan rakibi izleyen üç füze ateşler.',un:'Son Emir',ud:'Kolundan arenayı boydan boya yakan lazer çıkarır.',
  m:{a1:{d:32,can:20,nx:'a2',arm:[2,18],mv:[[9,13,2]],hits:[H([12,17],[6,8,56,44],64,20,2,0,1)],im:12},a2:{d:34,arm:[2,18],mv:[[10,14,2.4]],hits:[H([13,18],[6,8,60,46],76,27,4,-2.8,1)],th:[13,58]},hv:{d:54,arm:[2,30],hits:[H([24,28],[-10,0,58,40],98,32,2.4,-5.2,1)],ev:{24:(f,g)=>{g.shake(9);g.sfx('boom');for(const s of[1,-1])g.proj({k:'quake',o:f,x:f.x+s*36,y:f.y,vx:s*3.4,w:18,h:16,life:24,oy:-8,ground:1,ramp:STL,hit:H(0,0,44,24,1.6,-3,1,{abs:s})})}}},air:{d:30,arm:[2,20],hits:[H([10,19],[-18,-16,36,38],90,28,1.4,4,1)],im:10},
     sp:{d:52,arm:[4,40],ev:Object.fromEntries([16,24,32].map((t,i)=>[t,(f,g)=>{g.sfx('bow2');g.burst(f.x-f.face*14,f.y-58,SMOKE,8,1.4);g.proj({k:'missile',o:f,x:f.x-f.face*12,y:f.y-62,vx:-f.face*(.6+i*.5),vy:-3.4,home:.17,w:12,h:10,life:120,die:1,hit:H(0,0,44,22,1.8,-2.2,1),end:p=>{g.burst(p.x,p.y,FIRE,16,2.8);g.sfx('boom');g.shake(3)}})}]))},
     ul:{d:108,arm:[0,108],ev:{16:(f,g)=>g.sfx('charge'),36:(f,g)=>{g.sfx('beam');g.shake(10);g.flash('#ffb13d',3);g.proj({k:'beam',o:f,x:f.x,y:f.y,w:460,h:26,life:54,multi:7,ramp:FIRE,pos:p=>{p.x=f.x+f.face*(34+230);p.y=f.y-33*(f.S||1);if(f.st!=='move')p.dead=1;if(p.t%6===0)g.shake(4)},hit:H(0,0,34,12,1.1)})}}}}},
myco:{name:'Myco',title:'Mantar Avcısı',cls:'Kontrol',col:'#b768e0',ramp:POIS,hp:940,spd:1.5,run:2.7,jump:6.6,w:10,h:38,stat:[5,6,6,7],rng:36,cd:170,ai:{ul:180,sp:[30,300]},
  bio:'Ormandaki her mantar onun gözü. Sen onu görmeden o seni üç kere görmüştür.',pro:'Zehir bloktan bile sızar',con:'Kısa boylu, kısa kollu',
  sn:'Mantar Tuzağı',sd:'Yere basınca patlayan zehirli bir mantar eker.',un:'Spor Kıyameti',ud:'Arenada dev mantarlar bitirir, herkes zehirlenir.',
  m:{a1:{d:20,can:12,nx:'a2',mv:[[5,9,2.6]],hits:[H([7,11],[2,6,40,42],40,16,1.2)],im:7},a2:{d:18,can:11,nx:'a3',mv:[[4,8,2]],hits:[H([5,9],[2,4,36,34],36,16,1.1)]},a3:{d:28,hits:[H([11,17],[-24,0,40,52],50,24,3.4,-3,1,{poi:120})],ev:{11:(f,g)=>{g.sfx('puff');g.burst(f.x,f.y-24,POIS,26,2.8)}}},
     hv:{d:36,hits:[H([13,20],[-10,16,32,72],74,30,1,-6.4,1)],ev:{13:(f,g)=>g.sfx('boing')}},air:{d:22,hits:[H([6,16],[-14,-14,30,34],52,20,1.6,2.4,1)],im:7},
     sp:{d:36,ev:{14:(f,g)=>{g.sfx('boing');const m=g.P.filter(p=>p.k==='mine'&&p.o===f);if(m.length>2)m[0].dead=1;g.proj({k:'mine',o:f,x:clamp(f.x+f.face*52,14,WORLD-14),y:GROUND,w:26,h:22,oy:-11,life:900,arm:22,die:1,ground:1,hit:H(0,0,70,30,1.4,-5,1,{poi:240}),end:p=>{g.sfx('puff');g.shake(5);g.burst(p.x,p.y-8,POIS,34,3.6)}})}}},
     ul:{d:104,ev:{42:(f,g)=>{g.shake(9);g.sfx('puff');const o=g.other(f);for(let i=0;i<8;i++)g.later(i*5,()=>{const x=clamp(i%2?o.x+(g.rnd()-.5)*50:f.x+(g.rnd()-.5)*380,20,WORLD-20);mark(g,f,x,12,X=>{g.sfx('boing');g.proj({k:'shroom',o:f,x:X,y:GROUND,w:46,h:64,oy:-32,life:46,hit:H(0,0,62,28,1.2,-5,1,{poi:300})});g.burst(X,GROUND-30,POIS,14,2.6)},POIS)})}}}}},
root:{name:'Root',title:'Kadim Ağaç',cls:'Tank',col:'#77c23f',ramp:LEAF,hp:1060,spd:1,run:1.8,jump:5.2,w:16,h:62,big:1,stat:[8,10,1,8],rng:76,cd:330,ai:{ul:400,sp:[90,500]},
  bio:'Bu orman ondan önce bozkırdı. Kökleri hâlâ o günü hatırlar.',pro:'Kolları uzar, kendini onarır',con:'En yavaş dövüşçü',
  sn:'Kabuk Zırhı',sd:'Kabuğa bürünür, canı dolar, bir süre az hasar alır.',un:'Ormanın Öfkesi',ud:'Yerin altından arenayı saran dev kökler fışkırtır.',
  m:{a1:{d:34,can:22,nx:'a2',arm:[2,16],hits:[H([13,20],[10,18,78,46],52,18,1.4,0,1)],th:[13,82]},a2:{d:36,arm:[2,16],hits:[H([13,19],[4,0,72,60],74,26,3.6,-2.8,1)],im:13},hv:{d:54,arm:[2,26],ev:{18:(f,g)=>{g.shake(5);g.sfx('thud');const o=g.other(f),x=Math.abs(o.x-f.x)<230?o.x:f.x+f.face*90;mark(g,f,x,13,X=>{g.sfx('boom');g.burst(X,GROUND,WOOD,14,3);g.proj({k:'tent',o:f,x:X,y:GROUND,w:30,h:58,oy:-29,life:34,ramp:WOOD,hit:H(0,0,86,40,.3,-4.6,1)})},LEAF)}}},air:{d:30,hits:[H([10,19],[-18,-16,36,40],88,28,1.4,4,1)],im:10},
     sp:{d:46,arm:[0,46],ev:{16:(f,g)=>{g.sfx('heal');f.bark=360;g.word(f,'KABUK','#c6ec7a')},...Object.fromEntries([18,22,26,30].map(t=>[t,(f,g)=>{g.heal(f,f.max*.013);g.burst(f.x,f.y-30,LEAF,8,1.8)}]))}},
     ul:{d:108,arm:[0,108],ev:{40:(f,g)=>{g.shake(14);g.sfx('boom');const grp={n:3};for(let i=1;i<=10;i++)for(const s of[1,-1])g.later(i*5,()=>{g.sfx('thud');g.proj({k:'tent',o:f,x:f.x+s*i*34,y:GROUND,w:28,h:78,oy:-39,life:40,ramp:WOOD,grp,hit:H(0,0,92,30,1,-5,1,{abs:s})})})}}}}},
reaper:{name:'Reaper',title:'Ruh Biçici',cls:'Savaşçı',col:'#8dffd6',ramp:SOUL,hp:920,spd:1.4,run:2.7,jump:6.2,w:9,h:46,float:1,stat:[9,5,5,8],rng:54,cd:250,ai:{ul:120,sp:[50,220]},
  bio:'Defterinde her isim yazar. Seninkinin yanında küçük bir soru işareti var.',pro:'Çok geniş alan vurur, can çalar',con:'Saldırıları ağır başlar',
  sn:'Gölge Kapısı',sd:'Öne ışınlanır, tırpanını bumerang gibi fırlatır.',un:'Hasat',ud:'Dev bir ruh tırpanı savurur, aldığı canı kendine katar.',
  m:{a1:{d:27,can:17,nx:'a2',mv:[[8,12,1.6]],hits:[H([9,14],[0,2,58,54],56,19,1.4)],sl:[9,48,225,35,16]},a2:{d:28,can:18,nx:'a3',mv:[[8,12,1.6]],hits:[H([9,14],[0,2,58,62],58,20,1.4)],sl:[9,48,0,190,16]},a3:{d:38,mv:[[12,16,2.6]],hits:[H([13,19],[-12,2,62,56],86,28,4,-3,1)],sl:[13,52,240,-20,22]},hv:{d:42,hits:[H([16,23],[-20,2,50,82],88,32,1.2,-6.3,1)],sl:[16,52,-40,220,20]},air:{d:24,hits:[H([7,14],[-10,-14,50,44],62,22,1.6,2,1)],sl:[7,46,230,0,18]},
     sp:{d:44,ev:{8:(f,g)=>{g.burst(f.x,f.y-20,SMOKE,16,1.8);g.sfx('vanish');f.hide=7;f.inv=9},14:(f,g)=>{f.x=clamp(f.x+f.face*62,14,WORLD-14);g.burst(f.x,f.y-20,SOUL,14,1.8)},20:(f,g)=>{g.sfx('swing');shot(g,f,'scythe',{vx:f.face*6,back:.16,w:30,h:30,life:90,die:0,multi:18,ramp:SOUL,hit:H(0,0,50,22,.8,-1.6,1,{ls:.25})})}}},
     ul:{d:104,ev:{20:(f,g)=>{f.inv=34;g.dark=60;g.sfx('charge')},47:(f,g)=>{g.sfx('swingbig');g.fx.push({k:'slash',f,r:118,a0:250,a1:-30,w:26,l:0,m:16,ramp:SOUL,face:f.face})},50:(f,g)=>{g.shake(14);g.sfx('boom');g.proj({k:'none',o:f,x:f.x+f.face*56,y:f.y-40,w:176,h:120,life:8,hit:H(0,0,255,34,3,-5.4,1,{ls:.4})})}}}}},
seraph:{name:'Seraph',title:'Göksel Muhafız',cls:'Savaşçı',col:'#ffe684',ramp:LGT,hp:900,spd:1.6,run:3,jump:6.6,w:8,h:43,dj:1,stat:[7,5,7,8],rng:50,cd:230,ai:{ul:400,sp:[50,400]},
  bio:'Göksel Tapınak’ın kapısını bin yıl bekledi. Kapının neyi içeride tuttuğunu ona hiç söylemediler.',pro:'Uzun mızrak, iki kez zıplar',con:'Dibine giren rakibe karşı zayıf',
  sn:'Işık Yağmuru',sd:'Rakibin tepesinden üç ışık mızrağı indirir.',un:'Göğün Hükmü',ud:'Rakibi izleyen kutsal ışık sütunları indirir.',
  m:{a1:{d:20,can:12,nx:'a2',mv:[[5,9,2]],hits:[H([6,10],[8,12,60,34],38,16,1.2)],th:[6,58]},a2:{d:20,can:12,nx:'a3',mv:[[5,9,2.2]],hits:[H([6,10],[8,4,60,30],40,17,1.2)],th:[6,58]},a3:{d:30,mv:[[9,13,2.2]],hits:[H([9,14],[0,4,56,56],66,24,3.8,-2.8,1)],sl:[9,46,225,25,16]},hv:{d:38,hits:[H([13,20],[0,4,42,80],78,30,1.2,-6.4,1)],sl:[13,46,-20,190,16]},air:{d:24,hits:[H([7,15],[0,-20,44,30],56,20,1.6,2.4,1)],sl:[7,40,170,20,12]},
     sp:{d:42,ev:{16:(f,g)=>{g.sfx('holy');const o=g.other(f);for(let i=0;i<3;i++)g.later(i*9,()=>g.proj({k:'lspear',o:f,x:o.x+o.vx*8+(i-1)*14-f.face*36,y:-14,vx:f.face*2.6,vy:10,w:12,h:24,life:40,die:1,hit:H(0,0,42,22,.8,-1.4,1),end:p=>{g.burst(p.x,p.y,LGT,8,2)}}))}}},
     ul:{d:112,ev:{24:(f,g)=>{f.inv=76;g.sfx('holy');g.flash('#fff3b4',4)},...Object.fromEntries([34,46,58,70,82].map((t,i)=>[t,(f,g)=>{const o=g.other(f);mark(g,f,o.x+o.vx*8,13,X=>{g.sfx('holy');g.shake(6);col(g,f,X,LGT,H(0,0,i===4?98:56,28,.7,-4.2,1),{w:36})},LGT)}]))}}}},
kraken:{name:'Kraken',title:'Deniz Canavarı',cls:'Kontrol',col:'#dc6fb4',ramp:TENT,hp:1010,spd:1.45,run:2.6,jump:6,w:12,h:44,stat:[7,7,5,8],rng:62,cd:270,ai:{ul:400,sp:[50,260]},
  bio:'Batık Şehir’in ışıkları hâlâ yanıyor. Çünkü birisi içeride yaşıyor.',pro:'Kolları her yerden çıkar',con:'Yakın dövüşte orta hızlı',
  sn:'Mürekkep Bulutu',sd:'İçine gireni yavaşlatan ve yaralayan mürekkep püskürtür.',un:'Derinlerin Çağrısı',ud:'Rakibin çevresinden dev dokunaçlar yükselir.',
  m:{a1:{d:28,can:17,nx:'a2',hits:[H([11,17],[6,10,70,44],46,18,1.1)],th:[11,68]},a2:{d:28,can:17,nx:'a3',mv:[[9,13,1.6]],hits:[H([11,17],[4,0,66,56],48,18,1.2)]},a3:{d:36,mv:[[11,15,2]],hits:[H([13,20],[2,4,68,54],76,26,3.8,-3,1)],im:13},hv:{d:46,ev:{16:(f,g)=>{g.sfx('thud');const o=g.other(f),x=Math.abs(o.x-f.x)<210?o.x:f.x+f.face*80;mark(g,f,x,12,X=>{g.sfx('splash');g.burst(X,GROUND,ICE,14,3);g.proj({k:'tent',o:f,x:X,y:GROUND,w:26,h:72,oy:-36,life:32,ramp:TENT,hit:H(0,0,80,30,.6,-6,1)})},ICE)}}},air:{d:26,hits:[H([8,16],[-18,-14,34,38],62,22,1.6,2.6,1)],im:8},
     sp:{d:44,ev:{16:(f,g)=>{g.sfx('splash');g.proj({k:'cloud',o:f,x:f.x+f.face*36,y:f.y-22,vx:f.face*1.7,w:56,h:50,life:120,multi:20,ground:1,drag:.985,ramp:SEAB,hit:H(0,0,24,13,.4,0,0,{slow:60})})}}},
     ul:{d:112,ev:{20:(f,g)=>{f.inv=30;g.dark=80;g.sfx('wind')},...Object.fromEntries([28,38,48,58,68,80].map((t,i)=>[t,(f,g)=>{const o=g.other(f);mark(g,f,o.x+(i<5?(g.rnd()-.5)*24:0),11,X=>{g.sfx('splash');g.shake(6);g.burst(X,GROUND,ICE,18,3.6);g.proj({k:'tent',o:f,x:X,y:GROUND,w:i===5?56:30,h:i===5?130:92,oy:i===5?-65:-46,life:40,ramp:TENT,hit:H(0,0,i===5?110:46,26,.5,-4.4,1)})},ICE)}]))}}}},
ragnar:{name:'Ragnar',title:'Kuzey Savaşçısı',cls:'Savaşçı',col:'#d08a50',ramp:['#3a1206','#8a3410','#e0702c','#ffc070','#fff0d8'],hp:1040,spd:1.45,run:2.7,jump:5.9,w:11,h:46,rage:1,stat:[10,7,4,6],rng:48,cd:240,ai:{ul:300,sp:[70,300]},
  bio:'Son savaşını kazandığını söylediler. İnanmadı, yenisini aramaya çıktı.',pro:'Canı azaldıkça daha sert vurur',con:'Vuruşları geniş ama yavaş',
  sn:'Dönen Balta',sd:'Baltasını fırlatır, balta geri döner.',un:'Çılgın Öfke',ud:'Kükrer, bir süre daha hızlı ve çok daha sert vurur.',
  m:{a1:{d:27,can:17,nx:'a2',mv:[[8,12,2]],hits:[H([9,14],[2,2,52,52],62,20,1.6)],sl:[9,42,225,30,18]},a2:{d:28,can:18,nx:'a3',mv:[[8,12,2]],hits:[H([9,14],[2,2,52,60],64,20,1.6)],sl:[9,42,0,185,18]},a3:{d:40,mv:[[13,17,3]],hits:[H([14,20],[0,0,56,56],100,28,4.4,-3.2,1)],sl:[14,46,240,10,22]},hv:{d:48,arm:[4,20],hits:[H([18,23],[0,0,54,60],108,32,1.8,-5.6,1)],sl:[18,46,230,0,22],ev:{19:(f,g)=>{g.shake(8);g.sfx('boom');g.burst(f.x+f.face*36,f.y,ROCK,16,3)}}},air:{d:26,hits:[H([8,15],[-6,-14,46,42],78,24,1.8,3,1)],sl:[8,42,230,5,20]},
     sp:{d:40,ev:{15:(f,g)=>{g.sfx('swingbig');shot(g,f,'axe',{vx:f.face*6.4,back:.17,w:24,h:24,life:90,die:0,multi:16,hit:H(0,0,60,24,1.4,-1.8,1)})}}},
     ul:{d:96,ev:{16:(f,g)=>{g.sfx('roar');g.shake(10);f.inv=50;f.rageT=540;g.heal(f,f.max*.1);g.proj({k:'pulse',o:f,x:f.x,y:f.y-24,w:190,h:110,life:16,ramp:['#3a1206','#8a3410','#e0702c','#ffc070','#fff0d8'],hit:H(0,0,130,32,4.4,-4.4,1)})},...Object.fromEntries([24,34,44,54].map(t=>[t,(f,g)=>g.burst(f.x,f.y-24,FIRE,12,3)]))}}}},
orbix:{name:'Orbix',title:'Enerji Küresi',cls:'Okçu',col:'#3fe0a0',ramp:['#083a2c','#13966a','#3fe0a0','#a8ffd8','#ffffff'],hp:850,spd:1.6,run:2.9,jump:6.4,w:12,h:42,float:1,stat:[6,4,7,9],rng:170,ranged:1,cd:300,ai:{ul:110,sp:[0,120]},
  bio:'Kimse kimin gönderdiğini bilmiyor. Ölçtüğü şey ise git gide azalıyor.',pro:'Etrafındaki küreler yaklaşanı vurur',con:'Canı en az dövüşçülerden',
  sn:'Kalkan Küreleri',sd:'Dört küre çevresinde döner, değeni çarpar.',un:'Süpernova',ud:'Rakibi kendine çeker, sonra patlar.',
  m:{a1:{d:20,can:14,nx:'a2',ev:{9:(f,g)=>{g.sfx('laser');shot(g,f,'laser',{y:f.y-24,vx:f.face*8,w:20,h:7,life:44,hit:H(0,0,28,13,1)})}}},a2:{d:20,can:14,nx:'a1',ev:{9:(f,g)=>{g.sfx('laser');for(const v of[-.8,.8])shot(g,f,'laser',{y:f.y-24,vx:f.face*7.6,vy:v,w:18,h:7,life:40,hit:H(0,0,18,13,1)})}}},hv:{d:42,ev:{18:(f,g)=>{g.sfx('boom');g.shake(5);g.proj({k:'pulse',o:f,x:f.x,y:f.y-24,w:100,h:86,life:12,ramp:f.c.ramp,hit:H(0,0,82,30,3,-5.4,1)})}}},air:{d:24,ev:{8:(f,g)=>{g.sfx('laser');for(const a of[1,3.4,6])shot(g,f,'laser',{x:f.x+f.face*10,y:f.y-16,vx:f.face*a,vy:6.4,w:12,h:14,life:40,hit:H(0,0,26,14,1.2)})}}},
     sp:{d:38,ev:{14:(f,g)=>{g.sfx('charge');for(let i=0;i<4;i++)g.proj({k:'orb',o:f,x:f.x,y:f.y,w:13,h:13,life:330,ramp:f.c.ramp,pr1:1,pos:p=>{const a=p.t*.11+i*TAU/4;p.x=f.x+Math.cos(a)*40;p.y=f.y-24+Math.sin(a)*24;if(f.hp<=0)p.dead=1},die:1,hit:H(0,0,34,18,1.8,-1.6,1),end:p=>{g.burst(p.x,p.y,f.c.ramp,10,2.4)}})}}},
     ul:{d:108,ev:{14:(f,g)=>{f.inv=60;g.dark=48;g.sfx('charge')},...Object.fromEntries(Array.from({length:19},(_,i)=>[20+i*2,(f,g)=>{const o=g.other(f),d=f.x-o.x;if(Math.abs(d)<260&&!o.boss&&o.st!=='block'){o.x+=clamp(d*.06,-3.4,3.4)}const a=Math.random()*TAU;g.parts.push({x:f.x+Math.cos(a)*70,y:f.y-28+Math.sin(a)*50,vx:-Math.cos(a)*4,vy:-Math.sin(a)*3,g:0,l:0,m:17,ramp:f.c.ramp,s:2})}])),58:(f,g)=>{g.flash('#d6ffe9',7);g.shake(16);g.sfx('boom');g.burst(f.x,f.y-26,f.c.ramp,50,5);g.proj({k:'pulse',o:f,x:f.x,y:f.y-26,w:210,h:150,life:18,ramp:f.c.ramp,hit:H(0,0,270,36,3.6,-6,1)})}}}}},
bones:{name:'Bones',title:'Kemik Korsanı',cls:'Savaşçı',col:'#e6dcc2',ramp:['#3a2f2c','#c23c40','#f0a050','#f3ecd8','#ffffff'],hp:960,spd:1.7,run:3.1,jump:6.5,w:8,h:43,stat:[6,7,7,6],rng:40,cd:170,ai:{ul:400,sp:[70,280]},
  bio:'Gemisi battı, mürettebatı gitti, eti çürüdü. Borçlar ise duruyor.',pro:'Maçta bir kere öldükten sonra dağılıp yeniden birleşir',con:'Tek tek vuruşları hafif',
  sn:'Kemik Fırlat',sd:'Kendi kolundan üç kemik savurur.',un:'Hayalet Gemi',ud:'Sisin içinden gelen gemisi rakibi topa tutar.',
  m:{a1:{d:19,can:11,nx:'a2',mv:[[5,9,2]],hits:[H([6,10],[2,4,42,44],40,16,1.2)],sl:[6,33,215,35,12]},a2:{d:19,can:11,nx:'a3',mv:[[5,9,2]],hits:[H([6,10],[2,4,42,52],41,17,1.2)],sl:[6,33,0,185,12]},a3:{d:28,mv:[[8,12,3.6]],hits:[H([9,14],[6,10,54,34],64,24,4,-2.6,1)],th:[9,52]},hv:{d:36,hits:[H([12,18],[0,2,36,70],78,30,1.2,-6.4,1)],sl:[12,38,-20,195,14]},air:{d:22,hits:[H([6,12],[-4,-14,38,38],54,19,1.5,2,1)],sl:[6,34,220,15,14]},
     sp:{d:36,ev:{14:(f,g)=>{g.sfx('swing');for(const v of[-4.4,-2.8,-1.2])shot(g,f,'bone',{y:f.y-28,vx:f.face*(4.6-v*.1),vy:v,gr:.2,w:14,h:12,life:70,hit:H(0,0,36,18,1.4,-1.2)})}}},
     ul:{d:108,ev:{18:(f,g)=>{g.sfx('wind');f.inv=40;g.proj({k:'ship',o:f,x:f.x-f.face*120,y:84,vx:f.face*1.1,w:0,h:0,life:104,ground:1,far:1})},...Object.fromEntries([34,42,50,58,66,74,82].map((t,i)=>[t,(f,g)=>{const o=g.other(f),s=g.P.find(p=>p.k==='ship'),x=s?s.x+(i%3-1)*18:f.x;g.sfx('boom');g.shake(3);g.burst(x,96,SMOKE,8,1.4);const T=36;g.proj({k:'ball',o:f,x,y:96,vx:(o.x+o.vx*18-x+(i%2?14:-10))/T,vy:-.6,gr:.14,r:6,w:16,h:16,life:80,die:1,ramp:STL,hit:H(0,0,54,24,1.2,-3.2,1),end:p=>{g.burst(p.x,p.y,FIRE,18,3);g.sfx('thud');g.shake(4)}})}]))}}}},
chronos:{name:'Chronos',title:'Zaman Ustası',cls:'Büyücü',col:'#7fe6d8',ramp:TIME,hp:900,spd:1.5,run:2.6,jump:6.1,w:9,h:47,float:1,stat:[7,5,5,7],rng:120,ranged:1,cd:420,ai:{ul:120,sp:[0,500],low:.7},
  bio:'Bu dövüşü daha önce gördü. Sonunu beğenmediği için yeniden başlattı.',pro:'Aldığı hasarın bir kısmını geri alır',con:'Zamanlaması zor',
  sn:'Geri Sarma',sd:'Üç saniye önceki yerine döner, kaybettiği canın yarısını alır.',un:'Duran Saat',ud:'Zamanı durdurur, yalnız kendisi hareket eder.',
  m:{a1:{d:22,can:14,nx:'a2',ev:{9:(f,g)=>{g.sfx('laser');shot(g,f,'gear',{vx:f.face*4.8,w:14,h:14,life:36,ramp:GOLD,hit:H(0,0,34,17,1.1)})}}},a2:{d:22,can:14,nx:'a3',mv:[[6,10,2]],hits:[H([7,11],[6,12,52,38],42,17,1.2)],th:[7,48]},a3:{d:34,hits:[H([11,17],[0,4,52,54],66,25,3.8,-3,1)],sl:[11,42,220,25,18]},hv:{d:42,hits:[H([15,24],[-40,4,48,80],84,31,1.4,-6,1)],sl:[15,50,0,350,16]},air:{d:24,hits:[H([7,13],[-6,-14,40,38],54,20,1.5,2,1)],sl:[7,36,215,15,16]},
     sp:{d:40,ev:{4:(f,g)=>{f.inv=26;g.sfx('rewind')},14:(f,g)=>{const q=f.hist[0];if(!q)return;for(let i=0;i<f.hist.length;i+=4){const z=f.hist[i];g.fx.push({k:'ghost',id:f.id,an:'idle',at:0,alt:f.alt,S:f.S,x:z[0],y:z[1],face:f.face,l:-i*.3,m:16,col:'#7fe6d8'})}g.burst(f.x,f.y-22,TIME,20,2.4);if(q[2]>f.hp)g.heal(f,(q[2]-f.hp)*.5);f.x=q[0];f.y=q[1];f.vx=f.vy=0;g.burst(f.x,f.y-22,TIME,20,2.4)}}},
     ul:{d:60,ev:{20:(f,g)=>{f.inv=30;g.ts=150;g.tsO=f;g.flash('#d6fff6',6);g.sfx('timestop')},24:(f,g)=>g.set(f,'idle')}}}},
azhur:{name:'Azhur',title:'Ejderha İmparatoru',cls:'Efsanevi',col:'#ffb62e',ramp:FIRE,hp:1060,spd:1.4,run:2.6,jump:6.2,w:14,h:56,big:1,stat:[10,8,6,8],rng:46,cd:280,ai:{ul:400,sp:[40,150]},
  bio:'Lav Vadisi’ndeki volkan onun tahtı değil, nefesi. Beş Kıvılcım’ı da ister.',pro:'Her menzilde tehlikeli',con:'Hedefi büyük, ultisi uzun sürer',
  sn:'Ejder Nefesi',sd:'Önündeki her şeyi yakan uzun bir alev püskürtür.',un:'İmparatorun Gazabı',ud:'Havalanır, gökten ateş topları yağdırır.',
  m:{a1:{d:27,can:16,nx:'a2',mv:[[7,11,2.2]],hits:[H([10,15],[4,2,52,56],56,19,1.5)],sl:[10,40,210,25,16]},a2:{d:28,can:17,nx:'a3',mv:[[7,11,2.4]],hits:[H([10,15],[4,6,56,48],58,19,1.5)],im:10},a3:{d:38,hits:[H([13,19],[0,2,46,78],80,30,1.6,-5.4,1)],sl:[13,46,-10,190,18]},hv:{d:48,arm:[4,24],hits:[H([20,25],[-10,0,60,44],112,32,2.8,-4.8,1)],im:20,ev:{20:(f,g)=>{g.shake(9);g.sfx('boom');g.burst(f.x+f.face*32,f.y,FIRE,20,3.4)}}},air:{d:28,hits:[H([8,17],[-14,-16,40,42],84,25,1.6,3.4,1)],sl:[8,42,225,10,18]},
     sp:{d:66,arm:[4,54],ev:{14:(f,g)=>g.sfx('charge'),20:(f,g)=>{g.sfx('fire');g.proj({k:'breath',o:f,x:f.x,y:f.y,w:96,h:44,life:34,multi:7,ramp:FIRE,pos:p=>{p.x=f.x+f.face*74;p.y=f.y-34*(f.S||1);if(f.st!=='move')p.dead=1;if(p.t%9===0)g.sfx('fire')},hit:H(0,0,30,14,1.5)})}}},
     ul:{d:120,arm:[0,120],ev:{24:(f,g)=>{f.inv=80;g.sfx('roar');g.shake(8)},...Object.fromEntries(Array.from({length:14},(_,i)=>[34+i*5,(f,g)=>{const o=g.other(f),x=o.x+(g.rnd()-.5)*(i%3?120:20);g.proj({k:'ball',o:f,x:x-f.face*70,y:-16,vx:f.face*3,vy:7.4,r:8,w:20,h:20,life:60,die:1,ramp:FIRE,trail:1,hit:H(0,0,i%3?40:56,22,1,-2.6,1),end:p=>{g.burst(p.x,p.y,FIRE,16,3);g.sfx('thud');g.shake(4)}})}]))}}}}});
Object.assign(CHARS.ignar,{ai:{ul:230,sp:[40,170]}});Object.assign(CHARS.magmor,{ai:{ul:210,sp:[60,240]}});Object.assign(CHARS.kage,{ai:{ul:150,sp:[50,240]}});Object.assign(CHARS.boreal,{ai:{ul:400,sp:[50,300]}});Object.assign(CHARS.nivara,{ai:{ul:400,sp:[30,170]}});
PLAY.length=0;PLAY.push('ignar','magmor','kage','boreal','nivara','solara','shiro','glacius','volt','titan9','myco','root','reaper','seraph','kraken','ragnar','orbix','bones','chronos','azhur');

// ---- Boss'lar: her birinin aşama aşama açılan saldırıları ----
const rnd2=(g,a,b)=>a+g.rnd()*(b-a);
const BOSS={
root:{n:'Dev Root',ar:'orman',at:[
  (g,f,o,p)=>{for(let i=0;i<3+p;i++)g.later(i*16,()=>mark(g,f,o.x+o.vx*8,26,X=>{g.sfx('thud');g.shake(4);g.proj({k:'tent',o:f,x:X,y:GROUND,w:30,h:80,oy:-40,life:36,ramp:WOOD,hit:H(0,0,60,26,.6,-5,1)})},LEAF))},
  (g,f,o,p)=>{for(let i=0;i<4+p*2;i++)g.later(i*9,()=>g.proj({k:'ball',o:f,x:rnd2(g,40,WORLD-40),y:-10,vy:2,gr:.12,r:6,w:16,h:16,life:120,die:1,ramp:LEAF,hit:H(0,0,44,22,1,-2,1),end:q=>{g.burst(q.x,q.y,LEAF,12,2.4)}}))}]},
glacius:{n:'Dev Glacius',ar:'buz',at:[
  (g,f,o,p)=>{for(let i=0;i<4+p*2;i++)g.later(i*12,()=>{const x=i%2?o.x:rnd2(g,40,WORLD-40);mark(g,f,x,26,X=>g.proj({k:'crystal',o:f,x:X,y:-50,vy:8,gr:.3,w:30,h:50,life:60,sc:.6,die:1,hit:H(0,0,58,26,1,-4,1),end:q=>{g.burst(q.x,GROUND,ICE,20,3);g.sfx('ice2');g.shake(4)}}))})},
  (g,f,o,p)=>{for(let i=0;i<1+(p>1);i++)g.later(i*34,()=>{const s=i%2?-1:1;g.sfx('thud');g.proj({k:'ball',o:f,x:s>0?6:WORLD-6,y:GROUND-14,vx:s*(3+p*.4),r:15,w:30,h:30,life:260,ground:1,die:1,ramp:WHT,hit:H(0,0,74,28,2.4,-4.6,1),end:q=>g.burst(q.x,q.y,ICE,24,3.4)})})}]},
reaper:{n:'Dev Reaper',ar:'kale',at:[
  (g,f,o,p)=>{for(let i=0;i<2+p;i++)g.later(i*24,()=>{const s=i%2?-1:1;g.sfx('swing');g.proj({k:'scythe',o:f,x:o.x-s*230,y:i%3===2?o.y-52:o.y-20,vx:s*4.6,w:28,h:28,life:110,ramp:SOUL,hit:H(0,0,58,24,1.6,-2.4,1)})})},
  (g,f,o,p)=>{g.burst(f.x,f.y-30,SMOKE,30,2.4);g.sfx('vanish');f.x=clamp(o.x-o.face*60,40,WORLD-40);f.y=GROUND;f.face=Math.sign(o.x-f.x)||1;g.burst(f.x,f.y-30,SOUL,30,2.4);g.later(26,()=>{if(f.hp>0&&f.st!=='stun')g.move(f,'hv')});for(let i=0;i<p;i++)g.later(40+i*12,()=>mark(g,f,o.x,26,X=>col(g,f,X,SOUL,H(0,0,56,26,.6,-4.6,1))))}]},
titan9:{n:'Dev Titan-9',ar:'uzay',at:[
  (g,f,o,p)=>{for(let i=0;i<3+p*2;i++)g.later(i*9,()=>{g.sfx('bow2');g.proj({k:'missile',o:f,x:f.x-f.face*18,y:f.y-104,vx:rnd2(g,-3,3),vy:-3.4,home:.13,w:12,h:10,life:170,die:1,hit:H(0,0,44,22,1.6,-2.2,1),end:q=>{g.burst(q.x,q.y,FIRE,16,2.8);g.sfx('boom')}})})},
  (g,f,o,p)=>{const x=o.x;g.sfx('charge');for(let i=0;i<5+p*2;i++)g.later(i*7,()=>mark(g,f,x+(i%2?1:-1)*Math.ceil(i/2)*40,30,X=>{g.sfx('laser');col(g,f,X,REDM,H(0,0,54,26,.6,-4.4,1),{w:24})},FIRE))}]},
azhur:{n:'İmparator Azhur',ar:'lav',at:[
  (g,f,o,p)=>{for(let i=0;i<5+p*3;i++)g.later(i*8,()=>{g.proj({k:'ball',o:f,x:o.x+rnd2(g,-140,140)-f.face*60,y:-16,vx:f.face*2.6,vy:5.6,r:8,w:20,h:20,life:80,die:1,ramp:FIRE,trail:1,hit:H(0,0,48,22,1,-2.8,1),end:q=>{g.burst(q.x,q.y,FIRE,16,3);g.sfx('thud');g.shake(3)}})})},
  (g,f,o,p)=>{for(const s of p>1?[1,-1]:[1]){const n=9;for(let i=0;i<n;i++)g.later(i*8,()=>mark(g,f,s>0?40+i*62:WORLD-40-i*62,24,X=>col(g,f,X,FIRE,H(0,0,58,26,.8,-4.8,1))))}},
  (g,f,o,p)=>{g.sfx('roar');g.later(20,()=>{for(const s of[1,-1])for(let i=0;i<p;i++)g.later(i*22,()=>g.proj({k:'wave',o:f,x:f.x+s*40,y:GROUND,vx:s*3.6,w:18,h:38,oy:-19,life:110,ground:1,hit:H(0,0,56,26,1.6,-4.2,1)}))})}]}};

// ---- Macera ----
const WORLDS=[
{n:'Eski Orman',ar:'orman',c:'#77c23f',t:'Gökyüzü çatladı, Eon’un Kıvılcımı beş parçaya bölündü. İlk parça ormana düştü. Ağaçlar o geceden beri uyumuyor.',f:[['myco','Bastığın yere dikkat et, küçük şey.'],['ragnar','Parça mı? Bana dövüş yeter!'],['seraph','Kıvılcım’a dokunan herkes değişti. Sen de değişeceksin.'],['root','KÖKLERİM… ONU… VERMEZ.']]},
{n:'Buz Krallığı',ar:'buz',c:'#62c4ea',t:'İkinci parça buzun altında parlıyor. Krallık donalı çok oldu, ama nöbetçiler hâlâ ayakta.',f:[['boreal','Bir adım daha atarsan oku duyarsın.'],['shiro','Kılıcımı çektirme. Son uyarım.'],['nivara','Kış sana kızgın değil. Yalnızca aç.'],['glacius','GRAAAH! BENİM!']]},
{n:'Karanlık Kale',ar:'kale',c:'#9a4dff',t:'Kalede mumlar kendi kendine yanıyor. Üçüncü parçayı getiren kimse geri çıkmamış.',f:[['kage','Arkana bakma.'],['bones','Yarı yarıya paylaşalım. Senin yarın mezar.'],['chronos','Bu konuşmayı üçüncü kez yapıyoruz.'],['reaper','İsmin defterde. Mürekkebi hâlâ ıslak.']]},
{n:'Uzay İstasyonu',ar:'uzay',c:'#3fe0a0',t:'Dördüncü parça göğe geri sıçradı. İstasyondan aylardır tek bir sinyal geliyor: “GİRMEYİN.”',f:[['volt','Yetişebilirsen al!'],['orbix','ÖLÇÜM: TEHDİT DÜŞÜK.'],['kraken','Deney tankı boştu. Şimdi neden belli.'],['titan9','EMİR DOKUZ: KIVILCIMI KORU.']]},
{n:'Lav Vadisi',ar:'lav',c:'#ff7a1a',t:'Son parça volkanın kalbinde. İmparator Azhur dördünün de kokusunu aldı, seni bekliyor.',f:[['ignar','Bu ateş beni yaktı. Seni de yakar.'],['solara','Külden dönmeyi biliyor musun?'],['magmor','VADİ. UYANDI.'],['azhur','Diz çök. Beş Kıvılcım da benim olacak.']]}];
const ENDT='Beş parça avucunda birleşti ve gök bir anlığına sustu. Sonra uzaktan biri adını fısıldadı: Eon uyandı.';

// ---- Tugrion Evreni + Anadolu Efsaneleri: güçler ----
GROUPS.push(['Tugrion','#ff6a5a',['Hopi|Hop Bunny','Lumi|Gece Piyanisti','Riffo|Rakun Gitarist','Echoster|Yankı']],['Efsaneler','#e4b040',['Şahmeran|Yılanların Şahı','Tepegöz|Mağara Devi','Karakoncolos|Zemheri Gulyabanisi','Tulpar|Kanatlı At','Erlik Han|Yeraltının Hanı','Alkarısı|Kızıl Gelin']]);
const NOTES=['♪','♫'],EMBR=['#062a1c','#0f6b42','#22b06a','#7cf0a4','#e2ffe8'],SAND=['#5a3a1c','#a8743a','#d8a45a','#f0cc88','#fff0c8'];
Object.assign(CHARS,{
hopi:{name:'Hopi',title:'Hop Bunny',cls:'Suikastçı',col:'#ff7a5a',ramp:CARR,hp:900,spd:1.9,run:3.4,jump:7.2,w:8,h:42,dj:1,stat:[5,4,9,7],rng:38,cd:170,ai:{ul:400,sp:[60,300]},
  bio:'Nehirleri kızakla, çölleri zıplayarak geçti. Arenaya havucunu geri almaya geldi.',pro:'Herkesten yükseğe zıplar, iki kez zıplar',con:'Tek tek vuruşları hafif',
  sn:'Havuç Bombası',sd:'Yayla uçan üç havuç fırlatır, düşünce patlarlar.',un:'Roket Havuç',ud:'Dev bir havuç rokete atlar, arenayı baştan başa geçer.',
  m:{a1:{d:17,can:10,nx:'a2',mv:[[4,7,2.2]],hits:[H([5,9],[4,4,40,42],35,15,1.1)],sl:[5,30,215,35,12]},a2:{d:20,can:12,nx:'a3',mv:[[5,9,2]],hits:[H([8,13],[2,6,34,40],38,16,1.2)],im:8},a3:{d:30,mv:[[9,14,3.4]],hits:[H([11,17],[2,8,42,44],62,26,4.8,-3,1)],im:11},hv:{d:34,hits:[H([12,18],[0,2,34,72],74,30,1.1,-6.6,1)],sl:[12,34,-10,190,14]},air:{d:20,hits:[H([5,16],[-10,-16,26,26],52,20,1.4,3,1)]},
     sp:{d:36,ev:{14:(f,g)=>{g.sfx('swing');for(const v of[-5.2,-3.8,-2.4])shot(g,f,'carrot',{y:f.y-26,vx:f.face*(3.4-v*.2),vy:v,gr:.2,w:14,h:12,life:90,hit:H(0,0,34,20,1.4,-2.4,1),end:p=>{g.burst(p.x,p.y,CARR,14,2.6);g.sfx('thud')}})}}},
     ul:{d:106,ev:{30:(f,g)=>{const s=f.face;f.inv=70;f.hide=62;g.sfx('fire');const x=s>0?Math.max(-30,g.cam-50):Math.min(WORLD+30,g.cam+g.vw+50);g.proj({k:'rocket',o:f,x,y:GROUND-26,vx:s*8.4,w:70,h:52,life:110,far:1,ground:1,multi:8,grp:{n:5},hit:H(0,0,56,26,3,-3,1)})},88:(f,g)=>{const o=g.other(f);f.x=clamp(o.x-f.face*70,14,WORLD-14);f.y=GROUND;g.burst(f.x,f.y-20,CARR,20,3)}}}}},
lumi:{name:'Lumi',title:'Gece Piyanisti',cls:'Büyücü',col:'#a99cf0',ramp:NOTE,hp:900,spd:1.5,run:2.6,jump:6.2,w:9,h:48,float:1,stat:[7,4,5,9],rng:140,ranged:1,cd:290,ai:{ul:400,sp:[30,260]},
  bio:'Salon boşalınca çalmaya başlar. Son notayı duyan henüz olmadı.',pro:'Notaları havada süzülür, kaçması zor',con:'Dibine girilirse savunması zayıf',
  sn:'Yükselen Gam',sd:'Yerden sırayla yükselen beş piyano tuşu fırlatır.',un:'Son Konser',ud:'Notalar rakibi sarar, tepesine kuyruklu piyano düşer.',
  m:{a1:{d:20,can:13,nx:'a2',ev:{8:(f,g)=>{g.sfx('note1');shot(g,f,'note',{vx:f.face*3.6,wave:1,w:14,h:16,life:54,hit:H(0,0,32,16,1.1)})}}},a2:{d:20,can:13,nx:'a3',ev:{8:(f,g)=>{g.sfx('note2');for(const v of[-.7,.7])shot(g,f,'note',{vx:f.face*3.4,vy:v,wave:1,w:12,h:14,life:50,hit:H(0,0,22,15,1)})}}},a3:{d:33,hits:[H([12,18],[2,2,46,46],60,25,4,-3,1)],im:12,ev:{12:(f,g)=>{g.sfx('note3');g.burst(f.x+f.face*28,f.y-22,NOTE,16,2.8)}}},hv:{d:42,hits:[H([16,23],[0,2,34,74],82,30,1.2,-6.2,1)],ev:{16:(f,g)=>{g.sfx('note3');g.burst(f.x+f.face*18,f.y-40,NOTE,16,3)}}},air:{d:24,hits:[H([8,14],[-8,-14,32,34],50,19,1.4,1.6)],im:8},
     sp:{d:42,ev:Object.fromEntries([14,18,22,26,30].map((t,i)=>[t,(f,g)=>{g.sfx('note'+(1+i%3));g.proj({k:'keys',o:f,x:f.x+f.face*(30+i*24),y:GROUND,w:20,h:34+i*7,oy:-17-i*3.5,s:i,life:26,hit:H(0,0,36,22,.9,-3.6,1)})}]))},
     ul:{d:108,ev:{22:(f,g)=>{f.inv=66;g.dark=80;g.sfx('note3')},...Object.fromEntries([28,34,40,46,52,58].map((t,i)=>[t,(f,g)=>{const o=g.other(f),a=i*1.05;g.sfx('note'+(1+i%3));g.proj({k:'note',o:f,x:o.x+Math.cos(a)*90,y:o.y-24+Math.sin(a)*46,vx:-Math.cos(a)*3.4,vy:-Math.sin(a)*1.8,w:14,h:16,life:40,die:1,hit:H(0,0,17,16,.2)})}])),64:(f,g)=>{const o=g.other(f);mark(g,f,o.x,16,X=>{g.proj({k:'piano',o:f,x:X,y:-40,vy:8,gr:.4,w:64,h:40,oy:-16,life:60,die:1,hit:H(0,0,190,34,2,-5.6,1),end:p=>{g.shake(15);g.sfx('boom');for(const n of[1,2,3])g.sfx('note'+n);g.burst(p.x,GROUND-8,NOTE,46,5);g.burst(p.x,GROUND-8,WOOD,20,4)}})},NOTE)}}}}},
riffo:{name:'Riffo',title:'Rakun Gitarist',cls:'Savaşçı',col:'#ec5548',ramp:SCARF,hp:960,spd:1.6,run:3,jump:6.3,w:9,h:45,stat:[7,6,6,7],rng:44,cd:230,ai:{ul:190,sp:[30,280]},
  bio:'Lunapark kapandı, amfisi açık kaldı. Komşular şikâyetçi, o ise turnede.',pro:'Ses dalgaları bloktakini bile iter',con:'Gitarı ağır, ilk vuruşu yavaş',
  sn:'Bozuk Akor',sd:'Büyüyerek ilerleyen üç ses dalgası yollar.',un:'Solo',ud:'Amfiyi sonuna kadar açar, her vuruşta arena sarsılır.',
  m:{a1:{d:24,can:15,nx:'a2',mv:[[7,11,2]],hits:[H([8,13],[2,2,48,46],52,18,1.4)],sl:[8,38,215,30,18]},a2:{d:24,can:15,nx:'a3',mv:[[7,11,2]],hits:[H([8,13],[2,2,48,54],54,18,1.4)],sl:[8,38,0,180,18]},a3:{d:36,mv:[[12,16,2.8]],hits:[H([13,19],[0,2,50,54],84,27,4.2,-3,1)],sl:[13,42,230,10,20]},hv:{d:46,hits:[H([18,23],[-6,0,50,52],98,31,1.6,-5.8,1)],im:18,ev:{18:(f,g)=>{g.shake(8);g.sfx('chord');g.burst(f.x+f.face*32,f.y,SCARF,18,3.2)}}},air:{d:24,hits:[H([8,14],[-6,-14,42,38],64,22,1.6,2.4,1)],sl:[8,38,220,15,18]},
     sp:{d:42,ev:Object.fromEntries([16,21,26].map((t,i)=>[t,(f,g)=>{g.sfx('chord');g.shake(2);g.proj({k:'sound',o:f,x:f.x+f.face*26,y:f.y-24,vx:f.face*4.6,w:14,h:30,life:44,ground:1,gw:1,ramp:SCARF,hit:H(0,0,38,20,2.6,i===2?-3:0,i===2?1:0)})}]))},
     ul:{d:108,ev:{16:(f,g)=>{f.inv=60;g.dark=90},...Object.fromEntries([24,34,44,54,64,74,86].map((t,i)=>[t,(f,g)=>{g.sfx('chord');g.shake(i===6?14:7);if(i===6)g.sfx('boom');g.proj({k:'pulse',o:f,x:f.x,y:f.y-24,w:i===6?240:200,h:120,life:14,ramp:i%2?SCARF:GOLD,hit:H(0,0,i===6?96:34,20,i===6?4.4:.5,i===6?-5.2:-1.6,1)})}]))}}}},
echoster:{name:'Echoster',title:'Yankı',cls:'Kontrol',col:'#ec4a8a',ramp:RING,hp:930,spd:1.5,run:3.1,jump:6.4,w:10,h:56,stat:[8,5,7,7],rng:54,cd:320,ai:{ul:230,sp:[20,240]},
  bio:'Arkandan annenin sesini duyarsan dönme. Annen seni adınla çağırmaz.',pro:'Rakibinin özel gücünü taklit eder',con:'Uzun boyu onu kolay hedef yapar',
  sn:'Taklit',sd:'Karşısındaki kimse, onun özel gücünü kullanır.',un:'Bin Ses',ud:'Çığlığı arenanın her yerinden yankılanır.',
  m:{a1:{d:22,can:14,nx:'a2',mv:[[6,10,2.2]],hits:[H([7,12],[4,10,58,48],46,17,1.2)],im:7},a2:{d:22,can:14,nx:'a3',mv:[[6,10,2.2]],hits:[H([7,12],[4,8,58,50],48,17,1.2)],im:7},a3:{d:35,mv:[[12,16,2.6]],hits:[H([13,20],[0,0,62,58],84,27,4,-3,1)],sl:[13,50,210,20,18]},hv:{d:42,hits:[H([15,22],[0,4,44,84],86,31,1.2,-6.4,1)],sl:[15,48,-10,190,18]},air:{d:26,hits:[H([9,16],[-10,-16,42,46],62,22,1.6,2.6,1)],sl:[9,42,215,10,16]},
     sp:{d:46,ev:{6:(f,g)=>{g.sfx('timestop');g.proj({k:'pulse',o:f,x:f.x,y:f.y-40,w:60,h:60,life:12,ramp:RING,hit:H(0,0,0,0,0)});g.P[g.P.length-1].done=1},14:(f,g)=>{const o=g.other(f),m=o.c.m.sp;if(o.id==='echoster'){g.proj({k:'pulse',o:f,x:f.x,y:f.y-30,w:130,h:90,life:14,ramp:RING,hit:H(0,0,86,28,3,-4,1)});g.sfx('roar');return}g.word(f,o.c.sn.toLocaleUpperCase('tr'),RING[3]);const base=f.t;for(const t in m.ev)g.later(Math.max(1,(+t)*.7|0),()=>{if(f.hp>0&&g.phase==='fight'&&!['launch','down','held','frozen'].includes(f.st))m.ev[t](f,g)});if(m.hits)g.later(10,()=>{if(f.st==='move')g.proj({k:'none',o:f,x:f.x+f.face*30,y:f.y-26,w:66,h:54,life:8,hit:{...m.hits[0],dm:m.hits[0].dm}});g.fx.push({k:'slash',f,r:46,a0:210,a1:20,w:9,l:0,m:10,ramp:RING,face:f.face})})}}},
     ul:{d:110,ev:{24:(f,g)=>{f.inv=66;g.dark=80;g.sfx('roar')},...Object.fromEntries([32,42,52,62,72,84].map((t,i)=>[t,(f,g)=>{const o=g.other(f),x=i%2?f.x:clamp(o.x+(g.rnd()-.5)*40,20,WORLD-20);g.sfx(i%2?'roar':'chord');g.shake(6);g.fx.push({k:'ghost',id:f.id,an:'ul',at:50,alt:f.alt,S:f.S,x,y:GROUND,face:Math.sign(o.x-x)||1,l:0,m:20,col:RING[2]});g.proj({k:'pulse',o:f,x,y:GROUND-32,w:i===5?200:120,h:100,life:14,ramp:RING,hit:H(0,0,i===5?96:44,24,i===5?3.4:.7,i===5?-5.4:-3.2,1)})}]))}}}},
sahmeran:{name:'Şahmeran',title:'Yılanların Şahı',cls:'Kontrol',col:'#46bd8a',ramp:SNK,hp:960,spd:1.5,run:2.8,jump:6,w:10,h:44,stat:[7,6,6,7],rng:42,cd:260,ai:{ul:400,sp:[40,260]},
  bio:'Yedi kat yerin altında bir bahçesi var. Sırrını tutana şifa, tutamayana zehir verir.',pro:'Zehri rakibi eritirken kendini iyileştirir',con:'Zıplaması kısa',
  sn:'Şifa ve Zehir',sd:'Yerde kayan yılanlar yollar, ısırdıkça kendi canı dolar.',un:'Yılanlar Bahçesi',ud:'Yerden sayısız yılan yükselir, arena zehirle dolar.',
  m:{a1:{d:20,can:12,nx:'a2',mv:[[5,9,2.4]],hits:[H([6,11],[4,8,46,40],40,16,1.2)],im:6},a2:{d:25,can:16,nx:'a3',mv:[[9,13,2.6]],hits:[H([10,15],[2,2,54,40],52,18,1.3,0,0,{poi:70})],im:10},a3:{d:33,hits:[H([12,19],[-20,0,48,34],68,26,3.8,-3.2,1)],sl:[12,42,60,-60,16]},hv:{d:40,hits:[H([15,22],[0,2,40,72],80,31,1.2,-6.3,1)],sl:[15,40,-20,185,16]},air:{d:24,hits:[H([8,15],[-10,-14,36,34],54,20,1.5,2,1,{poi:60})],im:8},
     sp:{d:44,ev:{16:(f,g)=>{g.sfx('hiss');for(let i=0;i<3;i++)g.later(i*8,()=>g.proj({k:'snake',o:f,x:f.x+f.face*20,y:GROUND,vx:f.face*(3.8-i*.5),w:24,h:16,oy:-8,life:90,ground:1,gw:1,die:1,hit:H(0,0,34,18,.8,-1.2,1,{poi:120,ls:.7}),end:p=>g.burst(p.x,p.y-6,SNK,10,2)}))}}},
     ul:{d:110,ev:{22:(f,g)=>{f.inv=66;g.dark=80;g.sfx('hiss');g.heal(f,f.max*.08)},...Object.fromEntries([32,40,48,56,64,74].map((t,i)=>[t,(f,g)=>{const o=g.other(f);mark(g,f,o.x+(i<5?(g.rnd()-.5)*30:0),11,X=>{g.sfx('hiss');g.shake(5);g.proj({k:'cobra',o:f,x:X,y:GROUND,w:i===5?50:28,h:i===5?110:80,oy:i===5?-55:-40,big:i===5?1.5:1,life:38,hit:H(0,0,i===5?96:42,26,.6,-4.4,1,{poi:220})})},SNK)}]))}}}},
tepegoz:{name:'Tepegöz',title:'Mağara Devi',cls:'Tank',col:'#cf9c6c',ramp:SAND,hp:1170,spd:1.1,run:2.1,jump:5.4,w:17,h:62,big:1,stat:[10,10,2,5],rng:54,cd:280,ai:{ul:400,sp:[80,280]},
  bio:'Her gün altmış koyun yerdi. Koyunlar bitince köylüler ona kapıyı gösteremedi.',pro:'Sopası neredeyse her şeyi ezer',con:'En kolay vurulan hedef',
  sn:'Kaya Savur',sd:'Dağdan kopardığı kayayı rakibin üstüne atar.',un:'Tek Göz',ud:'Gözünden arenayı tarayan bir ışın çıkar.',
  m:{a1:{d:34,can:22,nx:'a2',arm:[2,18],mv:[[11,15,2]],hits:[H([12,18],[4,0,62,58],72,21,1.8,0,1)],sl:[12,50,220,40,24]},a2:{d:32,arm:[2,16],mv:[[11,15,2]],hits:[H([12,17],[4,8,58,50],66,21,1.8,0,1)],im:12,can:21,nx:'a3'},a3:{d:42,arm:[2,20],hits:[H([15,22],[0,2,58,82],98,30,2.6,-5,1)],sl:[15,54,-20,185,24]},hv:{d:56,arm:[2,30],hits:[H([24,29],[-6,0,66,54],124,34,2.6,-5.2,1)],ev:{24:(f,g)=>{g.shake(12);g.sfx('boom');g.burst(f.x+f.face*44,f.y,SAND,26,3.6);g.proj({k:'quake',o:f,x:f.x+f.face*56,y:f.y,vx:f.face*3.6,w:20,h:18,oy:-9,life:28,ground:1,ramp:SAND,hit:H(0,0,48,24,1.8,-3,1)})}}},air:{d:30,arm:[2,20],hits:[H([10,19],[-14,-16,52,44],98,29,1.6,4,1)],sl:[10,48,215,10,22]},
     sp:{d:58,arm:[4,38],ev:{14:(f,g)=>{g.sfx('thud');g.shake(3)},36:(f,g)=>{const o=g.other(f),T=44;g.sfx('swingbig');g.proj({k:'ball',r:13,o:f,x:f.x+f.face*30,y:f.y-60,vx:clamp((o.x-f.x-f.face*30)/T,-6,6),vy:-3,gr:.2,w:28,h:28,life:120,die:1,ramp:SAND,hit:H(0,0,106,32,2.2,-4.6,1),end:p=>{g.shake(8);g.sfx('boom');g.burst(p.x,p.y,SAND,30,3.6);g.proj({k:'boom',o:f,x:p.x,y:GROUND,w:70,h:40,oy:-16,life:8,hit:H(0,0,40,24,2,-3.6,1)})}})}}},
     ul:{d:110,arm:[0,110],ev:{18:(f,g)=>g.sfx('charge'),36:(f,g)=>{g.sfx('beam');g.shake(8);g.flash('#ffe08a',3);const grp={n:8};g.proj({k:'eyeray',o:f,x:f.x,y:f.y,w:0,h:0,life:56,pos:p=>{if(f.st!=='move'){p.dead=1;return}p.x=f.x+f.face*8;p.y=f.y-54*(f.S||1);p.a=lerp(1.15,-.02,Math.min(1,p.t/50));const o=g.other(f),dx=(o.x-p.x)*f.face,ty=p.y+Math.sin(p.a)/Math.max(.05,Math.cos(p.a))*dx;if(p.t%6===0){g.shake(3);if(dx>0&&grp.n>0&&ty>o.y-o.c.h-10&&ty<GROUND+26&&g.hit(f,o,H(0,0,38,14,1.2,p.t>44?-4.6:0,p.t>44?1:0,{pr:1,abs:f.face})))grp.n--}}})}}}}},
karakoncolos:{name:'Karakoncolos',title:'Zemheri Gulyabanisi',cls:'Suikastçı',col:'#8a93b8',ramp:SMOKE,hp:930,spd:1.8,run:3.3,jump:6.9,w:9,h:42,stat:[7,6,8,5],rng:38,cd:220,ai:{ul:400,sp:[40,260]},
  bio:'Zemheride kapıyı çalar, soru sorar. Cevabında “kara” geçmezse çuvalı açılır.',pro:'Çevik, çuvalı sürprizlerle dolu',con:'Çuvaldan ne çıkacağı belli olmaz',
  sn:'Çuval',sd:'Çuvalından rastgele bir şey fırlatır: kömür, buz ya da öfkeli bir çan.',un:'Zemheri',ud:'Karanlık çöker, her yandan pençeler saldırır.',
  m:{a1:{d:19,can:11,nx:'a2',mv:[[5,9,2.4]],hits:[H([6,10],[4,4,42,42],42,16,1.2)],sl:[6,34,215,35,14]},a2:{d:18,can:11,nx:'a3',mv:[[4,8,2.4]],hits:[H([5,9],[4,4,38,38],41,16,1.2)],sl:[5,28,200,30,14]},a3:{d:30,mv:[[10,15,3.4]],hits:[H([11,17],[0,8,42,44],64,26,4.2,-2.8,1)],im:11},hv:{d:36,hits:[H([13,19],[0,2,36,74],78,30,1.1,-6.4,1)],sl:[13,40,-10,195,16]},air:{d:22,hits:[H([7,13],[-6,-14,38,38],56,20,1.5,2.2,1)],sl:[7,34,220,15,16]},
     sp:{d:38,ev:{15:(f,g)=>{g.sfx('swing');const q=g.rnd()*3|0;if(q===0)for(const v of[-4.6,-3.2])shot(g,f,'ball',{r:6,vx:f.face*(4-v*.15),vy:v,gr:.2,w:15,h:15,life:90,ramp:FIRE,trail:1,hit:H(0,0,48,22,1.6,-3.2,1),end:p=>{g.burst(p.x,p.y,FIRE,18,3);g.sfx('fire')}});else if(q===1)shot(g,f,'ball',{r:7,vx:f.face*5.4,vy:-1.6,gr:.08,w:16,h:16,life:80,ramp:ICE,hit:H(0,0,46,16,.4,0,0,{frz:56}),end:p=>{g.burst(p.x,p.y,ICE,20,3);g.sfx('ice2')}});else{g.sfx('bell');g.proj({k:'bell',o:f,x:f.x+f.face*28,y:f.y-24,vx:f.face*3.4,home:.12,w:18,h:20,life:120,die:1,hit:H(0,0,72,30,2,-4,1),end:p=>{g.sfx('bell');g.burst(p.x,p.y,GOLD,18,3)}})}}}},
     ul:{d:108,ev:{20:(f,g)=>{f.inv=72;f.hide=64;g.dark=80;g.sfx('wind');g.burst(f.x,f.y-20,SMOKE,40,3)},...Object.fromEntries([30,37,44,51,58,65,74].map((t,i)=>[t,(f,g)=>{const o=g.other(f);g.sfx('slash');for(const d of[-9,0,9])g.fx.push({k:'cut',x:o.x+d,y:o.y-22,a:i%2?35:-35,l:0,m:12,ramp:SMOKE});g.proj({k:'none',o:f,x:o.x,y:o.y-20,w:26,h:40,life:3,hit:H(0,0,i===6?88:32,20,i===6?3.4:.2,i===6?-5:-.8,1,{abs:i%2?1:-1})})}])),84:(f,g)=>{const o=g.other(f);f.x=clamp(o.x-f.face*60,14,WORLD-14);f.y=GROUND;f.hide=0;g.burst(f.x,f.y-20,SMOKE,24,2.6)}}}}},
tulpar:{name:'Tulpar',title:'Kanatlı At',cls:'Savaşçı',col:'#b894f0',ramp:TURQ,hp:980,spd:1.9,run:4,jump:6.6,w:15,h:46,dj:1,stat:[7,6,10,5],rng:46,cd:230,ai:{ul:400,sp:[60,300]},
  bio:'Kanatlarını gören olmaz, çünkü gece gerer. Gören kişi de bir daha yürümek istemez.',pro:'Bozkırın en hızlısı, iki kez zıplar',con:'Gövdesi uzun, kolay vurulur',
  sn:'Dörtnala',sd:'Önündekini ezerek arenayı boydan boya koşar.',un:'Göğün Atı',ud:'Havalanır, kanat çırpışıyla rüzgâr bıçakları yağdırır.',
  m:{a1:{d:22,can:13,nx:'a2',mv:[[6,10,2]],hits:[H([7,13],[14,10,52,50],46,17,1.3)],im:8},a2:{d:22,can:13,nx:'a3',mv:[[6,10,2]],hits:[H([7,13],[14,8,54,50],47,17,1.3)],im:8},a3:{d:34,mv:[[12,16,2.4]],hits:[H([13,19],[6,0,56,50],80,27,4.4,-3,1)],im:13,ev:{14:(f,g)=>{g.sfx('thud');g.shake(5);g.burst(f.x+f.face*34,f.y,SAND,14,2.8)}}},hv:{d:40,hits:[H([13,21],[0,14,46,78],84,31,1.2,-6.4,1)]},air:{d:24,hits:[H([8,17],[-6,-14,42,30],60,22,1.6,3,1)]},
     sp:{d:48,arm:[14,38],hits:[H([16,36],[4,0,48,48],102,31,3.6,-4.4,1)],ev:{12:(f,g)=>g.sfx('swing'),...Object.fromEntries(Array.from({length:11},(_,i)=>[16+i*2,(f,g)=>{f.vx=f.face*8;g.burst(f.x-f.face*16,f.y,SAND,3,1.6);if(i%2===0){g.sfx('land');g.fx.push({k:'ghost',id:f.id,an:'sp',at:16+i*2,alt:f.alt,S:f.S,x:f.x,y:f.y,face:f.face,l:0,m:12,col:f.c.col})}}]))}},
     ul:{d:112,ev:{20:(f,g)=>{f.inv=80;g.sfx('wind')},...Object.fromEntries([34,41,48,55,62,69,76,86].map((t,i)=>[t,(f,g)=>{const o=g.other(f),dx=o.x-f.x,dy=o.y-22-(f.y-70),l=Math.hypot(dx,dy)||1;g.sfx('swing');g.proj({k:'gust',o:f,x:f.x+f.face*16,y:f.y-60,vx:dx/l*7,vy:dy/l*7,w:22,h:22,life:70,die:1,ground:0,ramp:TURQ,hit:H(0,0,i===7?84:36,20,i===7?3.4:.6,i===7?-4.8:-1.2,1),end:p=>g.burst(p.x,p.y,TURQ,10,2.6)})}]))}}}},
erlikhan:{name:'Erlik Han',title:'Yeraltının Hanı',cls:'Efsanevi',col:'#22b06a',ramp:EMBR,hp:1080,spd:1.35,run:2.5,jump:5.9,w:13,h:58,big:1,stat:[10,9,4,8],rng:58,cd:300,ai:{ul:400,sp:[30,300]},
  bio:'Yerin dokuz kat altında, yeşil demirden bir tahtı var. Misafirleri hep kalıcıdır.',pro:'Uzun kılıcı ve ruhlarıyla her mesafede tehlikeli',con:'Ağır adımlı',
  sn:'Yeraltı Çağrısı',sd:'Kılıcını yere saplar, iki yandan yeşil ruh alevleri ilerler.',un:'Dokuz Kat',ud:'Yer yarılır, rakibin altından dokuz ruh sütunu yükselir.',
  m:{a1:{d:28,can:18,nx:'a2',mv:[[9,13,2]],hits:[H([10,15],[4,2,66,58],62,20,1.6)],sl:[10,54,225,35,20]},a2:{d:29,can:18,nx:'a3',mv:[[9,13,2]],hits:[H([10,15],[4,2,66,68],64,20,1.6)],sl:[10,54,0,190,20]},a3:{d:36,mv:[[12,16,3]],hits:[H([13,18],[6,12,78,40],90,28,4.2,-2.8,1)],th:[13,74]},hv:{d:46,arm:[4,24],hits:[H([18,25],[-6,2,52,88],102,32,1.3,-6.2,1)],sl:[18,56,-20,195,22]},air:{d:26,hits:[H([9,16],[-8,-14,54,46],78,25,1.7,3,1)],sl:[9,50,220,10,20]},
     sp:{d:50,arm:[4,36],ev:{20:(f,g)=>{g.shake(7);g.sfx('boom');for(const s of[1,-1])g.proj({k:'wave',o:f,x:f.x+s*34,y:GROUND,vx:s*3.4,w:18,h:38,oy:-19,life:58,ground:1,ramp:EMBR,hit:H(0,0,84,28,1.8,-4.6,1,{ls:.2})})}}},
     ul:{d:116,arm:[0,116],ev:{24:(f,g)=>{f.inv=80;g.dark=90;g.sfx('roar');g.shake(8)},...Object.fromEntries(Array.from({length:9},(_,i)=>[34+i*7,(f,g)=>{const o=g.other(f);mark(g,f,clamp(o.x+(i%3-1)*(i===8?0:30)+o.vx*6,14,WORLD-14),11,X=>{g.sfx('fire');g.shake(5);col(g,f,X,EMBR,H(0,0,i===8?100:40,26,.6,-4.2,1,{ls:.15}),{w:i===8?44:26})},EMBR)}]))}}}},
alkarisi:{name:'Alkarısı',title:'Kızıl Gelin',cls:'Büyücü',col:'#e05230',ramp:HRED,hp:890,spd:1.6,run:3,jump:6.6,w:9,h:50,float:1,stat:[8,4,7,7],rng:44,cd:260,ai:{ul:400,sp:[30,220]},
  bio:'Ahırdaki atın yelesini örer, sabaha at yorgundur. Kimin yelesinin sırada olduğunu söylemez.',pro:'Saçları uzaktan yakalar, can çalar',con:'Demir gibi sert değil, canı az',
  sn:'Kızıl Saç',sd:'Uzayan saçlarıyla rakibi yakalayıp kendine çeker.',un:'Al Basması',ud:'Her yer kızıla boyanır, saçlar yerden fışkırıp canı emer.',
  m:{a1:{d:18,can:11,nx:'a2',mv:[[4,8,2.4]],hits:[H([5,10],[4,6,44,44],39,16,1.2)],sl:[5,32,190,50,12]},a2:{d:18,can:11,nx:'a3',mv:[[4,8,2.4]],hits:[H([5,10],[4,6,44,44],40,16,1.2)],sl:[5,32,200,30,12]},a3:{d:30,mv:[[10,14,2.8]],hits:[H([11,17],[0,4,50,54],68,26,4,-3,1,{ls:.2})],sl:[11,42,215,10,18]},hv:{d:38,hits:[H([14,20],[0,2,38,78],80,31,1.1,-6.4,1)],sl:[14,42,-10,195,16]},air:{d:22,hits:[H([7,13],[-8,-14,38,40],54,20,1.5,2,1)],sl:[7,36,215,10,14]},
     sp:{d:42,ev:{14:(f,g)=>{const o=g.other(f),d=(o.x-f.x)*f.face;g.sfx('swing');const ok=d>0&&d<185&&Math.abs(o.y-f.y)<54;g.fx.push({k:'hair',x:f.x+f.face*8,y:f.y-32,x2:ok?o.x:f.x+f.face*150,y2:ok?o.y-22:f.y-26,l:0,m:18,ramp:HRED});if(ok&&g.hit(f,o,H(0,0,78,34,0,0,0,{pr:1,ls:.35}))===1&&!o.boss){o.x=clamp(f.x+f.face*(o.c.w+20),14,WORLD-14);o.vx=0}}}},
     ul:{d:108,ev:{20:(f,g)=>{f.inv=66;g.red=90;g.sfx('wind')},...Object.fromEntries([28,37,46,55,64,76].map((t,i)=>[t,(f,g)=>{const o=g.other(f);mark(g,f,o.x+(i<5?(g.rnd()-.5)*24:0),11,X=>{g.sfx('slash');g.shake(5);g.proj({k:'tent',o:f,x:X,y:GROUND,w:i===5?48:28,h:i===5?116:86,oy:i===5?-58:-43,life:36,ramp:HRED,hit:H(0,0,i===5?92:42,26,.5,-4.4,1,{ls:.3})})},HRED)}]))}}}}});
PLAY.push('hopi','lumi','riffo','echoster','sahmeran','tepegoz','karakoncolos','tulpar','erlikhan','alkarisi');
Object.assign(BOSS,{
tepegoz:{n:'Dev Tepegöz',ar:'bozkir',at:[
  (g,f,o,p)=>{for(let i=0;i<3+p;i++)g.later(i*18,()=>{const x=o.x+o.vx*10;mark(g,f,x,30,X=>0,SAND);g.proj({k:'ball',r:12,o:f,x:x-60,y:-40,vx:2,vy:1.2,gr:.36,w:26,h:26,life:80,die:1,ramp:SAND,hit:H(0,0,58,26,1.2,-4,1),end:q=>{g.shake(6);g.sfx('boom');g.burst(q.x,q.y,SAND,24,3.4)}})})},
  (g,f,o,p)=>{g.sfx('thud');for(let i=0;i<p;i++)g.later(i*26,()=>{g.shake(9);g.sfx('boom');for(const s of[1,-1])g.proj({k:'quake',o:f,x:f.x+s*50,y:GROUND,vx:s*3.6,w:22,h:20,oy:-10,life:120,ground:1,ramp:SAND,hit:H(0,0,50,24,1.6,-3.8,1)})})}]},
echoster:{n:'Dev Echoster',ar:'lunapark',at:[
  (g,f,o,p)=>{for(let i=0;i<2+p;i++)g.later(i*22,()=>{const s=i%2?-1:1,x=clamp(o.x+s*110,30,WORLD-30);g.sfx('timestop');g.fx.push({k:'ghost',id:'echoster',an:'ul',at:50,alt:0,S:1,x,y:GROUND,face:-s,l:0,m:34,col:RING[2]});g.later(20,()=>{g.sfx('chord');g.proj({k:'sound',o:f,x:x-s*20,y:GROUND-28,vx:-s*4.6,w:14,h:36,life:70,ground:1,gw:1,ramp:RING,hit:H(0,0,56,24,1.8,-3,1)})})})},
  (g,f,o,p)=>{const v=PLAY.filter(x=>CHARS[x].m.sp.ev&&['ignar','titan9','bones','hopi','riffo','sahmeran'].includes(x)),x=v[g.rnd()*v.length|0],m=CHARS[x].m.sp;g.word(f,CHARS[x].sn.toLocaleUpperCase('tr'),RING[3]);for(const t in m.ev)g.later(20+(+t)*.7|0,()=>{if(f.hp>0)m.ev[t](f,g)})}]},
erlikhan:{n:'Erlik Han, Yeraltının Hanı',ar:'kale',at:[
  (g,f,o,p)=>{for(let i=0;i<4+p*2;i++)g.later(i*11,()=>mark(g,f,o.x+o.vx*8,24,X=>{g.sfx('fire');col(g,f,X,EMBR,H(0,0,54,26,.6,-4.4,1),{w:26})},EMBR))},
  (g,f,o,p)=>{g.sfx('roar');for(let i=0;i<p;i++)g.later(i*24,()=>{for(const s of[1,-1])g.proj({k:'wave',o:f,x:f.x+s*44,y:GROUND,vx:s*3.7,w:18,h:38,oy:-19,life:120,ground:1,ramp:EMBR,hit:H(0,0,56,26,1.6,-4.2,1)})})},
  (g,f,o,p)=>{for(let i=0;i<3+p;i++)g.later(i*15,()=>{const s=i%2?-1:1;g.sfx('vanish');g.proj({k:'orb',o:f,x:clamp(o.x+s*150,10,WORLD-10),y:30+i*14,vx:0,home:.11,w:14,h:14,life:170,die:1,ramp:EMBR,hit:H(0,0,44,22,1,-2.4,1),end:q=>g.burst(q.x,q.y,EMBR,16,2.8)})})}]}});
WORLDS.push({n:'Peri Bacaları',ar:'bozkir',c:'#e4b040',t:'Azhur düştü, ama Kıvılcım susmadı. Işığı, masalların hâlâ yaşadığı bir vadiyi uyandırdı.',f:[['karakoncolos','Nereden gelip nereye gidiyorsun? Cevabını iyi düşün.'],['tulpar','Bozkırda yarışı kaybeden yürüyerek döner.'],['sahmeran','Yerimi bilen iki kişi olmaz.'],['tepegoz','ALTMIŞ… BİRİNCİ… KOYUN.']]},
{n:'Gece Lunaparkı',ar:'lunapark',c:'#ff6a9a',t:'Kapalı bir lunaparkın ışıkları kendi kendine yandı. Hoparlörlerden senin sesin geliyor.',f:[['riffo','Ses kontrol! Sen kontrolsün.'],['lumi','Oturun. Son parça sizin için.'],['hopi','Havucum buraya düştü. Çekil, dostum!'],['echoster','“Havucum buraya düştü. Çekil, dostum.”']]});

// ---- Lav Vadisi ----
const VH=216,WORLD=620,GROUND=178;let PLATS=[{x:104,w:92,y:130},{x:424,w:92,y:130}];
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const hsh=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)},noise=x=>{const i=Math.floor(x),f=ease(x-i);return lerp(hsh(i),hsh(i+1),f)},fbm=x=>noise(x)*.55+noise(x*2.3+9)*.28+noise(x*5.1+3)*.17;
function mkc(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const LAV=(()=>{
  const L={};
  function build(){
    const sky=['#12060f','#1f0915','#35101c','#5a1820','#8a2620','#bd4120','#e56a26','#f79a3e','#ffc768'];
    let b=new Buf(520,VH);for(let y=0;y<VH;y++)for(let x=0;x<520;x++){const v=Math.pow(y/172,1.35)*(sky.length-1)+(BAY[(y&3)*4+(x&3)]/16-.5)*.6;b.px(x,y,sky[clamp(Math.round(v),0,8)])}
    for(let i=0;i<60;i++){const y=hsh(i)*70;b.px(hsh(i+99)*520,y,'#8a4a44')}
    for(let i=0;i<9;i++){const cx=hsh(i+7)*520,cy=18+hsh(i+20)*70,w=40+hsh(i+3)*70;for(let k=0;k<4;k++)for(let x=-w;x<w;x++){const e=(1-Math.abs(x)/w)*4*noise(x*.09+i*9)-k*.8;if(e>0)b.px(cx+x,cy-k+((x*.05)|0)%2,k?'#421420':'#2a0c18')}}
    L.sky=b.canvas();
    // yanardağ
    b=new Buf(560,VH);const V=['#0d0509','#1e0c14','#2e121a','#451a1e','#6b2622'];
    for(let x=0;x<560;x++){const d=Math.abs(x-300),h=d<26?122+Math.abs(d-14)*.1:Math.max(26+fbm(x*.03)*30,124-Math.pow(d-26,.86)*1.15+fbm(x*.12)*9);for(let y=VH-h-20;y<VH;y++){const q=(x-300)/60+noise(x*.2+y*.07)*1.6;b.px(x,y,V[clamp(q<-1?3:q<.2?2:1,1,4)])}}
    for(const[s,l,k]of[[-10,95,-.5],[4,110,.12],[16,70,.75]]){let x=300+s;for(let i=0;i<l;i++){x+=k+(hsh(i+s)-.5)*1.7;const w=1.6+Math.sin(i*.2)*.8+i*.012;for(let j=-w-1;j<=w+1;j++)b.px(x+j,75+i,Math.abs(j)>w?FIRE[1]:Math.abs(j)>w*.5?FIRE[2]:FIRE[3])}}
    b.ell({x:300,y:75},26,3,[FIRE[0],FIRE[2],FIRE[3],FIRE[4],FIRE[4]]);L.volc=b.canvas();
    // orta sıra: sivri kayalar ve yıkık sütunlar
    b=new Buf(640,VH);const M=['#0a0408','#170910','#240e16','#3a151a','#5c2320'];
    for(let x=0;x<640;x++){const h=24+Math.pow(fbm(x*.034+4),2)*92;for(let y=VH-h-36;y<VH;y++){const e=y-(VH-h-36);b.px(x,y,e<2?M[4]:noise(x*.16+y*.05)>.6?M[3]:M[2])}}
    for(const[x,h]of[[70,66],[98,40],[352,58],[540,74],[568,46]]){for(let y=0;y<h;y++)for(let k=-6;k<=6;k++){const jag=y<4&&hsh(k+x)>.5;if(!jag)b.px(x+k,176-h+y,k<-3?M[4]:k%3===0?M[1]:M[2])}b.poly([{x:x-9,y:172-h+8},{x:x+9,y:172-h+8},{x:x+7,y:172-h+13},{x:x-7,y:172-h+13}],M,3)}
    L.mid=b.canvas();
    // zemin
    b=new Buf(WORLD+40,VH-GROUND+14);const G=['#0c0608','#22141a','#33202a','#4a323a','#6e4c4e'];
    for(let x=0;x<WORLD+40;x++){const e=(fbm(x*.13)*4)|0;for(let y=8;y<b.h;y++){const v=noise(x*.07+Math.floor(y/9)*7.7),d=y-8;let c=d<2?G[4]:d<5+e?G[3]:v>.62?G[2]:G[1];if((x+Math.floor(y/9)*17)%34<1&&d>6)c=G[0];if(d>6&&(y%9)===0)c=G[0];b.px(x,y,c)}}
    for(let i=0;i<13;i++){let x=20+i*49+hsh(i)*22,y=16;for(let k=0;k<20+hsh(i+4)*16;k++){b.px(x,y,FIRE[k%5?2:3]);b.px(x+1,y,FIRE[1]);x+=(hsh(i*31+k)-.5)*3;y+=hsh(i*17+k)>.42?1:0}}
    for(let i=0;i<26;i++){const x=hsh(i+50)*660,r=1.5+hsh(i+70)*3;b.ell({x,y:8-r*.3},r*1.4,r,G)}
    L.gnd=b.canvas();
    b=new Buf(120,40);b.poly([{x:14,y:8},{x:106,y:8},{x:100,y:17},{x:84,y:24},{x:66,y:21},{x:50,y:31},{x:34,y:22},{x:20,y:18}],G,(x,y)=>y<11?4:y<15?3:noise(x*.2+y)>.5?2:1);b.lines([{x:40,y:12},{x:46,y:17},{x:44,y:22},{x:50,y:28}],FIRE[2]);b.lines([{x:80,y:12},{x:77,y:17},{x:82,y:21}],FIRE[2]);L.plat=b.canvas();
    b=new Buf(520,90);for(let y=0;y<90;y++)for(let x=0;x<520;x++)if(BAY[(y&3)*4+(x&3)]/16<Math.pow(y/90,2)*.5)b.px(x,y,'#ff6a1e');L.glow=b.canvas();b=new Buf(160,120);for(let y=0;y<120;y++)for(let x=0;x<160;x++){const d=Math.hypot((x-80)/78,(y-60)/56);if(BAY[(y&3)*4+(x&3)]/16<Math.pow(Math.max(0,1-d),1.6)*.9)b.px(x,y,d<.2?'#ffb54d':d<.4?'#f07a2a':'#c9431a')}L.halo=b.canvas();
  }
  const emb=[];for(let i=0;i<46;i++)emb.push({x:hsh(i)*520,y:hsh(i+200)*VH,s:.2+hsh(i+9)*.5,p:i});
  function back(c,cam,vw,t){
    if(!L.sky)build();const k=cam/(WORLD-vw||1);
    c.drawImage(L.sky,-k*(520-vw)|0,0);
    const vx=-k*(560-vw)*.55-20|0;
    for(let i=0;i<16;i++){const a=(t*.12+i*8)%128,x=vx+300+Math.sin(a*.06+i)*6+a*.32,r=5+a*.13;c.fillStyle=i%3?'#2a0f19':'#3b1520';disc(c,x,72-a*.8,r)}
    c.drawImage(L.volc,vx,0);
    const p=.5+.5*Math.sin(t*.05);c.globalAlpha=.55+.4*p;c.drawImage(L.halo,vx+220,14);c.globalAlpha=1;
    c.drawImage(L.mid,-k*(640-vw)*.8|0,0);
    // lav gölü
    const cols=['#8a1c0a','#c9330c','#f4620f','#ff9526','#ffd05e'];
    for(let y=158;y<GROUND+6;y+=2){const w=(y-150)*.5;for(let x=-((cam*.9)%8)-8;x<vw;x+=8){const X=x+cam*.9,v=noise(X*.035+t*.006+y*.31)+noise(X*.09-t*.011+y*.7)*.6;c.fillStyle=cols[clamp((v*3.6-.4)|0,0,4)];c.fillRect(x|0,y,8,2)}}
    c.globalAlpha=.4;c.drawImage(L.glow,0,92);c.globalAlpha=1;
    for(const q of ARENAS.lav.plats){const b=Math.round(Math.sin(t*.02+q.x)*0);c.drawImage(L.plat,q.x-14-cam|0,q.y-8+b)}
    c.drawImage(L.gnd,-20-cam|0,GROUND-8);
  }
  function front(c,cam,vw,t){for(const e of emb){const y=((e.y-t*e.s)%VH+VH)%VH,x=((e.x+Math.sin(t*.02+e.p)*9-cam*(.6+e.s))%520+520)%520;if(x<vw){c.fillStyle=y<70?'#a8331a':(t+e.p*7)%40<20?'#ff9a3c':'#ffd27a';c.fillRect(x|0,y|0,e.p%5?1:2,1)}}}
  return{back,front,build,L}
})();
function disc(c,x,y,r){x|=0;y|=0;r|=0;for(let i=-r;i<=r;i++){const w=Math.sqrt(r*r-i*i)|0;c.fillRect(x-w,y+i,w*2+1,1)}}

// ---- Diğer arenalar ----
function skyBuf(cols,h0=172,pw=1.2){const b=new Buf(520,VH);for(let y=0;y<VH;y++)for(let x=0;x<520;x++)b.px(x,y,cols[clamp(Math.round(Math.pow(y/h0,pw)*(cols.length-1)+(BAY[(y&3)*4+(x&3)]/16-.5)*.6),0,cols.length-1)]);return b}
function groundBuf(G,vein,brick=1){const b=new Buf(WORLD+40,VH-GROUND+14);for(let x=0;x<WORLD+40;x++){const e=(fbm(x*.13)*4)|0;for(let y=8;y<b.h;y++){const v=noise(x*.07+Math.floor(y/9)*7.7),d=y-8;let c=d<2?G[4]:d<5+e?G[3]:v>.62?G[2]:G[1];if(brick&&d>6&&((x+Math.floor(y/9)*17)%34<1||y%9===0))c=G[0];b.px(x,y,c)}}vein?.(b);return b}
const platBuf=(fn)=>{const b=new Buf(120,40);fn(b);return b.canvas()};
function simple(o){ // ortak iskelet: gök, uzak, orta, zemin, platform + hareketli katman
  const L={};let ok=0;const build=()=>{if(ok)return;ok=1;for(const k of['sky','far','mid','gnd'])L[k]=o[k]().canvas();L.plat=o.plat()};
  return{plats:o.plats,haz:o.haz,slip:o.slip,grav:o.grav,n:o.n,hz:o.hz,key:o.key,amb:o.amb,build,back(c,cam,vw,t){build();const k=cam/(WORLD-vw||1);c.drawImage(L.sky,-k*(520-vw)|0,0);o.sk?.(c,cam,vw,t,k);c.drawImage(L.far,-k*(560-vw)*.7|0,0);o.md?.(c,cam,vw,t,k);c.drawImage(L.mid,-k*(660-vw)*.9|0,0);o.lo?.(c,cam,vw,t,k);for(const q of o.plats)c.drawImage(L.plat,q.x-14-cam|0,q.y-8);c.drawImage(L.gnd,-20-cam|0,GROUND-8);o.gl?.(c,cam,vw,t)},front:o.fr}}
const motes=(n,cols,vy,sw=9,sz=1)=>(c,cam,vw,t)=>{for(let i=0;i<n;i++){const s=.2+hsh(i+9)*.6,y=((hsh(i+200)*VH+t*s*vy)%VH+VH)%VH,x=((hsh(i)*520+Math.sin(t*.02+i)*sw-cam*(.6+s*.5))%520+520)%520;if(x<vw){c.fillStyle=cols[i%cols.length];const z=i%4?sz:sz+1;c.fillRect(x|0,y|0,z,z)}}};
const ARENAS={
lav:{...LAV,amb:'#c4391a',plats:PLATS,haz:'geyser',n:'Lav Vadisi',hz:'Yerden lav fışkırır',key:0},
orman:simple({n:'Eski Orman',amb:'#2c7043',hz:'Zehirli mantarlar gaz saçar',key:-3,haz:'gas',plats:[{x:70,w:92,y:134},{x:264,w:92,y:104},{x:458,w:92,y:134}],
  sky:()=>{const b=skyBuf(['#04140f','#07211a','#0c3326','#15492f','#276a3a','#4a9149','#8dbb5e'],165,1.1);for(let i=0;i<7;i++){const x0=40+i*76,w=8+hsh(i)*16;for(let y=0;y<170;y++)for(let x=0;x<w;x++)if(BAY[(y&3)*4+((x+y)&3)]<5-y/50)b.px(x0+x+y*.45,y,'#a9d06a')}return b},
  far:()=>{const b=new Buf(560,VH);for(let i=0;i<22;i++){const x=i*27+hsh(i)*16,w=4+hsh(i+5)*7;for(let y=0;y<VH;y++)for(let k=-w;k<=w;k++)b.px(x+k+Math.sin(y*.03+i)*3,y,k<-w*.4?'#1c5238':'#123c2b')}for(let i=0;i<60;i++)b.ell({x:hsh(i)*560,y:hsh(i+30)*26-4},16,10,['#0e3324','#123c2b','#17482f','#1f5a38','#2c7043'],0);return b},
  mid:()=>{const b=new Buf(660,VH),T=['#07120c','#0e2417','#183622','#28502f','#4a7a3c'];for(const[x,w]of[[30,19],[168,14],[330,24],[492,15],[628,20]]){for(let y=0;y<184;y++){const q=w*(1+Math.pow(Math.max(0,(y-130)/54),2)*.9)+noise(y*.1+x)*3;for(let k=-q;k<=q;k++)b.px(x+k,y,k<-q*.55?T[4]:k<-q*.1?T[3]:noise(k*.4+y*.06+x)>.62?T[1]:T[2])}for(let j=0;j<3;j++){const y=60+j*34+hsh(x+j)*14,s=j%2?1:-1;b.ell({x:x+s*w,y},8,3,['#0b2a24','#1c7a6a','#34b89a','#7df0cf','#d8fff0']);b.ell({x:x+s*w,y:y+2},6,1.4,['#0b2a24','#0b2a24','#114a40','#114a40','#114a40'],0)}b.ell({x:x-w*.3,y:104},w*.35,8,T,1)}
    for(let i=0;i<90;i++)b.ell({x:hsh(i+77)*660,y:hsh(i+31)*22-6},15,9,['#081a10','#0e2a18','#174024','#255c30','#4b8a3d']);for(let i=0;i<26;i++){const x=hsh(i+4)*660,l=20+hsh(i+8)*44;for(let y=0;y<l;y++)b.px(x+Math.sin(y*.12+i)*2,12+y,y%7<2?'#4b8a3d':'#1d4a28')}for(let x=0;x<660;x++){const h=12+fbm(x*.05)*20;for(let y=178-h;y<VH;y++)b.px(x,y,y<180-h?'#2f6a34':'#0f2c1a')}return b},
  gnd:()=>groundBuf(['#0b0f08','#221a10','#33271a','#3f6a26','#8cc24a'],b=>{for(let i=0;i<190;i++){const x=hsh(i+3)*660,h=2+hsh(i+44)*6;for(let y=0;y<h;y++)b.px(x+y*.3*(i%2?1:-1),9-y,y>h-2?'#c6ec7a':'#5a9a34')}for(let i=0;i<16;i++)b.ell({x:hsh(i+90)*660,y:22+hsh(i+91)*18},2+hsh(i)*4,2,['#0b0f08','#3b3226','#55483a','#746552','#94866f']);for(let i=0;i<9;i++){const x=hsh(i+60)*660;b.cap({x,y:9},1,{x,y:5},1,CREAM);b.ell({x,y:4},4,2.4,REDF)}},0),
  plat:()=>platBuf(b=>{b.cap({x:18,y:13},5,{x:102,y:13},5,WOOD);for(let i=0;i<9;i++)b.line({x:20+i*9,y:11+i%3*2},{x:26+i*9,y:11+i%3*2},WOOD[1]);b.ell({x:103,y:13},4,5,['#1a0f08','#8e6231','#bb8d50','#dcb67a','#f0d6a0']);for(let i=0;i<34;i++)b.px(15+i*2.7,8-(i%3?0:1),LEAF[3-(i%2)]);for(const x of[34,72,90])for(let y=0;y<9+x%7;y++)b.px(x+Math.sin(y*.5),18+y,LEAF[2])}),
  fr:motes(34,['#eaffa0','#9dff8a','#c8f05a'],-.35,16)}),
buz:simple({n:'Buz Krallığı',amb:'#3f8fd0',hz:'Zemin kayar, tavandan sarkıt düşer',key:5,haz:'icicle',slip:1,plats:[{x:116,w:92,y:128},{x:412,w:92,y:128}],
  sky:()=>{const b=skyBuf(['#050a24','#0a1540','#12265c','#1d4078','#326a9c','#5b9cc4','#a4d4e6'],168,1.25);for(let i=0;i<110;i++)b.px(hsh(i)*520,hsh(i+99)*110,i%5?'#8fb4e0':'#fff');b.ell({x:410,y:40},13,13,['#c9e2f2','#c9e2f2','#e2f2fb','#f6fdff','#fff'],0);b.ell({x:406,y:44},3,2,['#b4d2e8','#b4d2e8','#b4d2e8','#c9e2f2','#c9e2f2'],0);return b},
  sk:(c,cam,vw,t)=>{for(let k=0;k<3;k++)for(let x=0;x<vw;x+=3){const X=x+cam*.2,y=34+k*13+Math.sin(X*.018+t*.008+k*2)*13+Math.sin(X*.05-t*.012)*4,h=20+Math.sin(X*.03+t*.02+k)*9;for(let i=0;i<h;i+=3){c.globalAlpha=(1-i/h)*.3;c.fillStyle=['#4dffc0','#46c8ff','#a77bff'][k];c.fillRect(x,(y+i)|0,3,2)}}c.globalAlpha=1},
  far:()=>{const b=new Buf(560,VH),M=['#16305a','#2a5288','#3f73a8','#74a9cc','#d6f0fa'];for(let x=0;x<560;x++){const h=44+Math.pow(fbm(x*.021+2),2)*150;for(let y=VH-h-22;y<VH;y++){const e=y-(VH-h-22);b.px(x,y,e<9+noise(x*.3)*12?M[4]:noise(x*.13+y*.09)>.55?M[2]:M[1])}}
    for(const[x,h,w]of[[250,92,9],[274,118,11],[302,100,9],[232,66,7],[326,72,7]]){for(let y=0;y<h;y++)for(let k=-w;k<=w;k++)b.px(x+k,178-y,k<-w*.4?'#b8e4f4':k<w*.3?'#7ab8da':'#4a86b4');for(let y=0;y<w*3;y++)for(let k=-w*(1-y/w/3);k<=w*(1-y/w/3);k++)b.px(x+k,178-h-y,k<0?'#e6fbff':'#8fcde8');for(let i=0;i<3;i++)b.line({x:x,y:178-h+14+i*22},{x:x,y:178-h+20+i*22},'#ffe9a0',3)}return b},
  mid:()=>{const b=new Buf(660,VH);for(let i=0;i<46;i++){const x=hsh(i+3)*660,h=16+hsh(i+5)*48,w=5+hsh(i+8)*8,l=(hsh(i+2)-.5)*12;b.poly([{x:x-w,y:182},{x:x-w*.5+l*.5,y:182-h*.6},{x:x+l,y:182-h},{x:x+w*.6+l*.4,y:182-h*.5},{x:x+w,y:182}],['#1c4a78','#2f78ac','#5aaed4','#a6e2f4','#f2fdff'],q=>q<x-w*.15+l*.4?4:q<x+w*.4?3:1)}for(let i=0;i<40;i++){const x=hsh(i+60)*660,h=8+hsh(i+61)*30;for(let y=0;y<h;y++){const w=(1-y/h)*3.4;b.line({x:x-w,y},{x:x+w,y},'#5aaed4');b.px(x-w*.5,y,'#e6fbff')}}return b},
  lo:(c,cam,vw,t)=>{for(let y=164;y<GROUND+4;y+=2)for(let x=-((cam*.9)%10)-10;x<vw;x+=10){const v=noise((x+cam*.9)*.03+y*.4)+Math.sin(t*.01+(x+cam)*.02+y)*.12;c.fillStyle=v>.7?'#cdf1fb':v>.45?'#7cc0dd':'#4a90ba';c.fillRect(x|0,y,10,2)}},
  gnd:()=>groundBuf(['#17406c','#2f77a8','#4797c4','#8fd2ea','#ffffff'],b=>{for(let i=0;i<34;i++){const x=hsh(i)*660,y=13+hsh(i+6)*28;b.line({x,y},{x:x+6+hsh(i)*12,y:y-5},'#c4effa')}for(let i=0;i<30;i++)b.ell({x:hsh(i+20)*660,y:8},5+hsh(i)*9,2.6,WHT,0)}),
  plat:()=>platBuf(b=>{const I=['#17406c','#2f77a8','#5aaed4','#b4ecfb','#ffffff'];b.poly([{x:14,y:8},{x:106,y:8},{x:98,y:18},{x:20,y:18}],I,(x,y)=>y<11?4:(x+y)%23<5?4:3);for(let i=0;i<9;i++){const x=24+i*9,h=5+hsh(i+2)*12;b.poly([{x:x-3,y:18},{x:x+3,y:18},{x,y:18+h}],I,3)}}),
  fr:motes(70,['#fff','#cfeefa','#9fd4ee'],1.7,14)}),
kale:simple({n:'Karanlık Kale',amb:'#4a2f90',hz:'Tavandan avizeler düşer',key:-5,haz:'lamp',plats:[{x:52,w:92,y:130},{x:210,w:92,y:108},{x:318,w:92,y:108},{x:476,w:92,y:130}],
  sky:()=>{const b=skyBuf(['#080616','#110c2a','#1e1546','#33226a','#55388e','#8a5cb0'],170,1.1);b.ell({x:250,y:62},30,30,['#e8dcff','#d8c8f8','#ece2ff','#f8f3ff','#fff'],0);for(const[x,y,r]of[[240,54,5],[262,70,7],[250,80,3]])b.ell({x,y},r,r*.8,['#cdbcf0','#cdbcf0','#cdbcf0','#d8c8f8','#d8c8f8'],0);for(let i=0;i<50;i++)b.px(hsh(i)*520,hsh(i+9)*120,'#a894dc');return b},
  sk:(c,cam,vw,t)=>{c.fillStyle='#0b0818';for(let i=0;i<6;i++){const x=((i*97+t*.5*(1+i*.1))%(vw+60))-30,y=40+i*9+Math.sin(t*.03+i)*10,w=(t>>3)+i&1?3:1;c.fillRect(x|0,y|0,3,2);c.fillRect(x-4|0,y-w|0,4,2);c.fillRect(x+3|0,y-w|0,4,2)}},
  far:()=>{const b=new Buf(560,VH),K=['#08060f','#141024','#201a38','#2e264e','#443a6e'];for(let y=0;y<VH;y++)for(let x=0;x<560;x++){const X=((x+30)%140)-70,ar=Math.abs(X)<34&&y>22+Math.pow(Math.abs(X)/34,2.2)*34&&y<150;if(ar){const f=Math.abs(X)>31||Math.abs(X)<1.5||(y%32<2);if(f)b.px(x,y,K[1]);continue}const r=(y/10|0),e=(x+r*13)%26<1||y%10<1;b.px(x,y,e?K[0]:noise(x*.05+r*3)>.6?K[3]:K[2])}
    return b},
  mid:()=>{const b=new Buf(660,VH),K=['#0a0814','#1a152e','#2b2448','#453b6c','#6d61a0'];for(const x of[20,170,330,490,640]){for(let y=0;y<184;y++){const w=y<14||y>166?17:12;for(let k=-w;k<=w;k++)b.px(x+k,y,(k+99)%6===0&&w===12?K[1]:k<-w*.5?K[4]:k<w*.2?K[3]:K[2])}}
    for(const[x,s]of[[95,0],[250,1],[410,0],[565,1]]){const R_=s?['#2a0710','#5a1020','#8a1c30','#b83646','#e0606a']:['#1a0a36','#3a1670','#5a2aa0','#8250cc','#b48cf0'];b.poly([{x:x-13,y:16},{x:x+13,y:16},{x:x+13,y:88},{x,y:100},{x:x-13,y:88}],R_,(q,y)=>q%7<1?1:q<x-4?3:2);b.ell({x,y:48},7,7,GOLD);b.line({x:x-4,y:48},{x:x+4,y:48},R_[1],3);b.line({x,y:42},{x,y:54},R_[1],2);b.cap({x:x-15,y:15},1.2,{x:x+15,y:15},1.2,GOLD)}return b},
  lo:(c,cam,vw,t,k)=>{const o=-k*(660-vw)*.9|0;for(const x of[56,134,292,370,528,602]){const X=x+o;if(X<-10||X>vw+10)continue;c.fillStyle=GOLD[2];c.fillRect(X-1,122,3,54);c.fillRect(X-6,120,13,2);c.globalAlpha=.13+.03*Math.sin(t*.2+x);c.fillStyle='#ffb54d';disc(c,X,112,20);disc(c,X,112,11);c.globalAlpha=1;for(const q of[-6,0,6]){c.fillStyle=BONE[3];c.fillRect(X+q-1,114,2,6);flameCol(c,X+q,114,4,7,t,FIRE,x+q)}}},
  gnd:()=>groundBuf(['#07050e','#1c1730','#2a2344','#3f3662','#7063a4'],b=>{for(let x=0;x<660;x++)for(let y=9;y<15;y++)b.px(x,y,y<10?'#e0606a':y>13?GOLD[2]:(x+y)%11<2?'#8a1c30':'#a82638')}),
  plat:()=>platBuf(b=>{const K=['#0a0814','#2b2448','#453b6c','#6d61a0','#a397d4'];b.poly([{x:14,y:8},{x:106,y:8},{x:106,y:14},{x:96,y:19},{x:24,y:19},{x:14,y:14}],K,(x,y)=>y<10?4:y<14?3:2);for(const x of[26,60,94]){b.ell({x,y:20},4,3.4,K);b.px(x-1,20,'#ffcf5a');b.px(x+2,20,'#ffcf5a')}for(let i=0;i<4;i++)b.line({x:18+i*24,y:12},{x:28+i*24,y:12},K[1])}),
  fr:motes(26,['#8a78c0','#c9b6ff'],.25,12)}),
uzay:simple({n:'Uzay İstasyonu',amb:'#3a3f80',hz:'Zemine elektrik verilir, zıpla',key:2,haz:'zap',grav:.255,plats:[{x:90,w:92,y:122},{x:264,w:92,y:92},{x:438,w:92,y:122}],
  sky:()=>{const b=new Buf(520,VH);for(let y=0;y<VH;y++)for(let x=0;x<520;x++){const n=fbm(x*.012+y*.02)+noise(x*.02-y*.03+40)*.5+(BAY[(y&3)*4+(x&3)]/16-.5)*.16;b.px(x,y,n>1.02?'#5a2a78':n>.88?'#34205e':n>.72?'#191541':'#0a0a22')}for(let i=0;i<230;i++)b.px(hsh(i)*520,hsh(i+99)*VH,['#fff','#9fc4ff','#ffd9a0','#7a7ab0'][i%4]);const P=['#0f2a3c','#17506a','#2a86a0','#5cc2c4','#c4f5e4'];b.ell({x:120,y:70},42,42,P,0);for(let y=30;y<112;y++)for(let x=78;x<163;x++){const d=Math.hypot(x-120,y-70);if(d<42&&noise(x*.05+Math.sin(y*.24)*1.4+y*.12)>.64)b.px(x,y,d>30&&x>120?'#1d6a80':'#8fe0d0')}for(let a=0;a<TAU;a+=.006)for(let r=0;r<7;r++){const x=120+Math.cos(a)*(58+r),y=70+Math.sin(a)*(11+r*.3)+Math.cos(a)*9;if(Math.sin(a)>0||Math.hypot(x-120,y-70)>42)b.px(x,y,r%3?'#e0b888':'#a87a5a')}b.ell({x:430,y:36},9,9,['#4a3a4a','#6a5562','#94798a','#c8adb6','#f4dfe0'],0);return b},
  sk:(c,cam,vw,t)=>{const q=t%520;if(q<46){c.fillStyle='#fff';for(let i=0;i<16;i++){c.globalAlpha=1-i/16;c.fillRect(vw-q*9+i*3|0,14+q*1.6-i*.6|0,3,1)}c.globalAlpha=1}},
  far:()=>{const b=new Buf(560,VH),S=['#0b0e18','#1b2233','#2b354c','#43516e','#7487a8'];for(let x=0;x<560;x++){const X=x%140;for(let y=0;y<VH;y++){const w=y<16||y>146||X<13||Math.abs(y-16-(X<34?34-X:X>119?X-119:0))<4;if(!w)continue;b.px(x,y,X<2||y===146||y===15?S[4]:X>10&&X<13?S[1]:(x*3+y)%23<1?S[1]:y>146&&y<152?S[3]:S[2])}}for(let i=0;i<70;i++)b.px(hsh(i)*560,154+hsh(i+5)*20,['#3fe0a0','#ff5a4a','#ffd05a','#58d0ff'][i%4]);return b},
  mid:()=>{const b=new Buf(660,VH),S=['#0b0e18','#202838','#354058','#53617e','#8b9dbe'];for(const[x,h]of[[54,50],[210,34],[372,58],[540,40]]){b.poly([{x:x-22,y:182},{x:x-22,y:182-h},{x:x-16,y:176-h},{x:x+16,y:176-h},{x:x+22,y:182-h},{x:x+22,y:182}],S,(q)=>q<x-14?4:q>x+12?1:2);b.poly([{x:x-15,y:182-h},{x:x+15,y:182-h},{x:x+15,y:196-h},{x:x-15,y:196-h}],['#0b0e18','#083a2c','#0c5a42','#0c5a42','#0c5a42'],1);for(let i=0;i<26;i++)b.px(x-13+i,189-h+Math.sin(i*.8+x)*4,'#3fe0a0');for(let i=0;i<4;i++)b.line({x:x-13+i*7,y:201-h},{x:x-10+i*7,y:201-h},['#ff5a4a','#ffd05a','#58d0ff','#3fe0a0'][i],2)}for(const y of[6,12])b.cap({x:0,y},2,{x:660,y},2,S);for(let i=0;i<9;i++){const x=40+i*74;b.lines([{x,y:12},{x:x+10,y:26+hsh(i)*12},{x:x+26,y:24},{x:x+34,y:12}],S[1],2)}return b},
  lo:(c,cam,vw,t)=>{for(let i=0;i<14;i++){const x=i*48-(cam*.9)%48;c.fillStyle=((t>>4)+i)%7===0?'#ff5a4a':'#5a2030';c.fillRect(x|0,170,4,3)}},
  gnd:()=>groundBuf(['#0b0e18','#222a3c','#303b54','#48577a','#9db0d4'],b=>{for(let x=0;x<660;x++){if(x%55<1)for(let y=9;y<b.h;y++)b.px(x,y,'#0b0e18');if(x%55===4||x%55===50){b.px(x,14,'#9db0d4');b.px(x,30,'#9db0d4')}for(let y=18;y<22;y++)b.px(x,y,(x+y)%12<6?'#ffd05a':'#1a1a22')}},0),
  plat:()=>platBuf(b=>{const S=['#0b0e18','#202838','#43516e','#7487a8','#cfdcf4'];b.poly([{x:14,y:8},{x:106,y:8},{x:102,y:17},{x:18,y:17}],S,(x,y)=>y<10?4:x%20<1?1:2);for(let i=0;i<7;i++)b.line({x:22+i*12,y:13},{x:26+i*12,y:13},'#3fe0a0',2);for(const x of[32,88]){b.poly([{x:x-6,y:17},{x:x+6,y:17},{x:x+3,y:22},{x:x-3,y:22}],S,2);for(let i=0;i<7;i++)b.line({x:x-2+i*.3,y:23+i},{x:x+2-i*.3,y:23+i},i<3?'#cffff0':'#3fe0a0')}}),
  fr:motes(16,['#58d0ff','#7487a8'],-.2,6)})};
Object.assign(ARENAS,{
bozkir:simple({n:'Peri Bacaları',amb:'#c07a3a',hz:'Yamaçtan kaya yuvarlanır',key:-1,haz:'rock',plats:[{x:60,w:92,y:132},{x:220,w:92,y:104},{x:470,w:92,y:126}],
  sky:()=>{const b=skyBuf(['#2a2350','#4a3468','#7c4a78','#b8627a','#e4866e','#f7b070','#fbd596','#fdeec0'],170,1.05);b.ell({x:372,y:118},20,20,['#fff0c0','#ffe0a0','#fff0c0','#fffbe6','#ffffff'],0);for(let i=0;i<8;i++){const cx=hsh(i+3)*520,cy=24+hsh(i+11)*70,w=36+hsh(i+5)*60;for(let k=0;k<4;k++)for(let x=-w;x<w;x++){const e=(1-Math.abs(x)/w)*5*noise(x*.07+i*7)-k*1.1;if(e>0)b.px(cx+x,cy-k,k>1?'#fbd0a0':'#d88a86')}}return b},
  sk:(c,cam,vw,t,k)=>{for(let i=0;i<7;i++){const x=((i*91+t*.05*(1+i%3*.4)-cam*.16)%(vw+80)+vw+80)%(vw+80)-40,y=26+(i*37)%58+Math.sin(t*.012+i)*4,r=[9,6,11,5,7,8,5][i],S=[SCARF,TURQ,CARR,NOTE,GOLD,LEAF,SCARF][i];for(let j=-r;j<=r*1.3;j++){const w=j<0?Math.sqrt(r*r-j*j):r*(1-j/(r*1.3))*.95+1.4;c.fillStyle=S[3];c.fillRect(x-w|0,y+j|0,Math.ceil(w*2),1);c.fillStyle=S[2];c.fillRect(x-w*.3|0,y+j|0,Math.ceil(w*.9),1);c.fillStyle=S[1];c.fillRect(x+w*.55|0,y+j|0,Math.ceil(w*.45),1)}c.fillStyle='#5a3420';c.fillRect(x-1.5|0,y+r*1.3+3|0,4,3)}},
  far:()=>{const b=new Buf(560,VH);for(let x=0;x<560;x++){const h=30+fbm(x*.018)*66;for(let y=VH-h-30;y<VH;y++){const q=Math.floor((y+noise(x*.03)*10)/7);b.px(x,y,['#a8607a','#b86e7c','#c67e80','#b0667a'][q&3])}}
    for(let i=0;i<20;i++){const x=hsh(i+40)*560,h=30+hsh(i+7)*46,w=5+hsh(i+9)*5;for(let y=0;y<h;y++){const q=w*(1-y/h*.62);for(let k=-q;k<=q;k++)b.px(x+k,178-y,k<-q*.3?'#e09a86':k<q*.35?'#c87c7c':'#9c5870')}b.poly([{x:x-w*.8,y:178-h+2},{x:x-1,y:178-h-9},{x:x+w*.8,y:178-h+2}],['#5a3048','#7a4258','#8c4e62','#b0707a','#d89a90'],k=>k<x-1?4:2)}return b},
  mid:()=>{const b=new Buf(660,VH),T=['#4a2c20','#9a6440','#c48a58','#e6b47c','#f8dcae'],K=['#2a1a18','#4a3028','#6a4638','#8a6048','#b08a68'];for(const[x,h,w]of[[34,88,20],[86,58,13],[196,104,24],[252,66,15],[372,80,18],[430,112,26],[498,62,14],[600,94,22]]){for(let y=0;y<h;y++){const q=w*(1-Math.pow(y/h,1.3)*.55)+noise(y*.13+x)*2.4;for(let k=-q;k<=q;k++){const s=k/q+noise(y*.2+x)*.3;b.px(x+k,181-y,(y%17<1&&noise(k*.3+y)>.4)?T[1]:s<-.45?T[4]:s<.1?T[3]:s<.55?T[2]:T[1])}}b.poly([{x:x-w*.72,y:182-h+3},{x:x-w*.42,y:182-h-9},{x:x+2,y:182-h-15},{x:x+w*.5,y:182-h-6},{x:x+w*.7,y:182-h+3}],K,k=>k<x-w*.1?4:k<x+w*.3?3:2);for(let i=0;i<(h>70?3:1);i++){const wx=x+(hsh(i+x)-.5)*w*.8,wy=180-h*.25-i*20;b.ell({x:wx,y:wy},2.6,3.4,['#2a1614','#1a0c0c','#1a0c0c','#2a1614','#2a1614']);if((i+x)%2)b.px(wx,wy+1,'#ffcf6a')}}for(let x=0;x<660;x++){const h=7+fbm(x*.04)*13;for(let y=179-h;y<VH;y++)b.px(x,y,y<181-h?'#e6b47c':'#a8703f')}return b},
  gnd:()=>groundBuf(['#4a2a18','#8a5a34','#a8713f','#cf9656','#f4cf90'],b=>{for(let i=0;i<120;i++){const x=hsh(i+3)*660,h=2+hsh(i+44)*5;for(let y=0;y<h;y++)b.px(x+y*.4*(i%2?1:-1),9-y,y>h-2?'#f8e6a0':'#b89a4a')}for(let i=0;i<18;i++)b.ell({x:hsh(i+90)*660,y:20+hsh(i+91)*20},2+hsh(i)*5,2,['#4a2a18','#8a5a34','#c48a58','#e6b47c','#f8dcae']);for(let k=0;k<2;k++)for(let x=0;x<660;x++)b.px(x,20+k*13+noise(x*.03+k*9)*5,'#7a4c2a')},0),
  plat:()=>platBuf(b=>{const T=['#4a2c20','#9a6440','#c48a58','#e6b47c','#f8dcae'];b.poly([{x:14,y:8},{x:106,y:8},{x:98,y:16},{x:70,y:19},{x:60,y:29},{x:48,y:19},{x:22,y:16}],T,(x,y)=>y<11?4:noise(x*.2+y*.4)>.55?3:2);b.poly([{x:30,y:8},{x:90,y:8},{x:88,y:12},{x:32,y:12}],SCARF,(x,y)=>((x|0)+(y|0)*2)%10<3?4:((x|0)%10<6?2:3));for(let i=0;i<20;i++)b.px(31+i*3,13,'#ffd79a')}),
  fr:motes(26,['#fff0c0','#f8d890'],.4,18)}),
lunapark:simple({n:'Gece Lunaparkı',amb:'#7a2a8a',hz:'Çarpışan araba geçer, zıpla',key:4,haz:'car',plats:[{x:92,w:92,y:128},{x:436,w:92,y:128}],
  sky:()=>{const b=skyBuf(['#07061a','#0f0c2c','#1c1444','#33205e','#562c74','#863c80','#bc5a80'],172,1.3);for(let i=0;i<120;i++)b.px(hsh(i)*520,hsh(i+99)*110,i%4?'#6a64a8':'#fff');b.ell({x:88,y:38},12,12,['#ffe9b8','#f4d898','#ffe9b8','#fff6dc','#fff'],0);b.ell({x:94,y:35},10,10,['#0f0c2c','#0f0c2c','#0f0c2c','#0f0c2c','#0f0c2c'],0);return b},
  sk:(c,cam,vw,t,k)=>{const X=vw*.66-k*60|0,Y=92,r=62;c.fillStyle='#241a44';for(let i=0;i<86;i++){c.fillRect(X-i*.42|0,Y+i,3,1);c.fillRect(X+i*.42|0,Y+i,3,1)}const a=t*.0045;for(let i=0;i<12;i++){const q=a+i*TAU/12;c.fillStyle='#4a3a7c';for(let j=6;j<r;j+=2)c.fillRect(X+Math.cos(q)*j|0,Y+Math.sin(q)*j|0,1,1)}for(let i=0;i<120;i++){const q=i*TAU/120;c.fillStyle=((i+(t>>4))%6)<3?'#ffd05a':'#ff6a9a';c.fillRect(X+Math.cos(q)*r|0,Y+Math.sin(q)*r|0,1+(i%2),1+(i%2))}for(let i=0;i<12;i++){const q=a+i*TAU/12,x=X+Math.cos(q)*r|0,y=Y+Math.sin(q)*r|0;c.fillStyle=['#ec5548','#26a9b4','#ffa94a','#7f6ae0'][i%4];c.fillRect(x-5,y+2,11,7);c.fillStyle='#fff0c0';c.fillRect(x-3,y+4,7,2);c.fillStyle='#241a44';c.fillRect(x-6,y+1,13,1)}c.fillStyle='#ffe89a';disc(c,X,Y,4)},
  far:()=>{const b=new Buf(560,VH),S='#2a1c50';for(let x=0;x<560;x++){const y=96+Math.sin(x*.021)*34+Math.sin(x*.047+1)*15;for(let j=0;j<3;j++)b.px(x,y+j,j?'#5a3a86':'#a86ac0');if(x%9===0)for(let j=y+3;j<180;j++)b.px(x,j,S);if(x%9<5&&x%27<9){const m=(x%9);for(let j=0;j<4;j++)b.px(x,y+20+m*4+j,S)}}for(let i=0;i<70;i++){const x=i*8,y=96+Math.sin(x*.021)*34+Math.sin(x*.047+1)*15;b.px(x,y-1,i%2?'#ffd05a':'#ff6a9a')}return b},
  mid:()=>{const b=new Buf(660,VH);for(const[x,w,h,A,B]of[[60,44,60,SCARF,WHT],[214,34,46,TURQ,WHT],[340,50,68,NOTE,GOLD],[486,36,48,CARR,WHT],[606,46,60,SCARF,GOLD]]){b.poly([{x:x-w,y:182-h*.55},{x,y:182-h-18},{x:x+w,y:182-h*.55}],A,1);for(let y=0;y<h*.45+18;y++){const q=w*y/(h*.45+18);for(let k=-q;k<=q;k++){const s=Math.floor((k/q)*4+8)%2;b.px(x+k,182-h-18+y,(s?A:B)[k<-q*.3?3:k<q*.4?2:1])}}for(let y=0;y<h*.55;y++)for(let k=-w+4;k<=w-4;k++)b.px(x+k,182-h*.55+y,Math.abs(k)<9&&y>6?'#120a20':(Math.floor((k+99)/8)%2?A:B)[k<0?2:1]);for(let k=-w;k<=w;k++)b.px(x+k,182-h*.55+Math.abs(((k+90)%12)-6)*.7,B[3]);b.line({x,y:182-h-18},{x,y:182-h-30},'#c9ccd2');b.poly([{x:x+1,y:182-h-30},{x:x+11,y:182-h-27},{x:x+1,y:182-h-23}],A,3)}
    for(const x of[136,276,412,550]){for(let y=60;y<182;y++)for(let k=0;k<3;k++)b.px(x+k,y,k?'#241a44':'#5a4a8c');b.ell({x:x+1,y:58},4,4,['#a85a10','#ffd968','#fff3b4','#fff','#fff'])}for(let x=0;x<660;x++){const u=(x%138)/138,y=60+Math.sin(u*3.14)*16;b.px(x,y,'#241a44');if(x%8<2)b.px(x,y+1,['#ffd05a','#ff6a9a','#74dcd4'][(x/8|0)%3]);if(x%8<2)b.px(x,y+2,['#ffd05a','#ff6a9a','#74dcd4'][(x/8|0)%3])}return b},
  lo:(c,cam,vw,t,k)=>{const o=-k*(660-vw)*.9|0;c.fillStyle='#ffd968';for(const x of[136,276,412,550]){c.globalAlpha=.1+.02*Math.sin(t*.1+x);disc(c,x+o+1,58,22);disc(c,x+o+1,58,12)}c.globalAlpha=1},
  gnd:()=>groundBuf(['#14101f','#2a2140','#392c56','#4c3c70','#8a72b0'],b=>{for(let x=0;x<660;x++)for(let y=9;y<13;y++)b.px(x,y,(x>>3)%2?'#c92a30':'#e8e4f0');for(let i=0;i<40;i++){const x=hsh(i)*660,y=18+hsh(i+7)*26;b.px(x,y,['#ffd05a','#ff6a9a','#74dcd4'][i%3]);b.px(x+1,y,['#ffd05a','#ff6a9a','#74dcd4'][i%3])}}),
  plat:()=>platBuf(b=>{b.poly([{x:14,y:8},{x:106,y:8},{x:102,y:17},{x:18,y:17}],SCARF,(x,y)=>y<10?4:(x/9|0)%2?2:4);for(let i=0;i<12;i++)b.ell({x:19+i*7.4,y:19},1.8,1.8,i%2?GOLD:['#3a0a2c','#ec4a8a','#ff9abc','#ffe6ef','#fff'],0);b.line({x:26,y:0},{x:26,y:8},'#8a72b0');b.line({x:94,y:0},{x:94,y:8},'#8a72b0')}),
  fr:motes(22,['#ffd05a','#ff6a9a','#74dcd4'],.3,14)})});
const Arena=ARENAS.lav;
function arenaShot(k,w,h){const W=Math.min(WORLD,Math.ceil(VH*w/h)),a=ARENAS[k],c=mkc(w,h),t=mkc(W,VH);const o=PLATS;PLATS=a.plats;a.back(t.getContext('2d'),(WORLD-W)/2,Math.min(W,518),60);a.front(t.getContext('2d'),(WORLD-W)/2,W,60);PLATS=o;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(t,0,0,Math.min(W,518),Math.min(W,518)*h/w,0,0,w,h);return c}

const PW={ignar:1.03,magmor:0.98,kage:1.08,boreal:0.87,nivara:0.91,solara:1.06,shiro:1.26,glacius:1.14,volt:1.01,titan9:1.22,myco:1.05,root:0.77,reaper:1.06,seraph:1.03,kraken:0.95,ragnar:0.78,orbix:0.71,bones:1.16,chronos:1.19,azhur:0.95,hopi:1.43,lumi:1.03,riffo:1.23,echoster:1.08,sahmeran:0.83,tepegoz:0.77,karakoncolos:1.45,tulpar:1.3,erlikhan:0.76,alkarisi:0.93}; // denge çarpanları (simülasyonla ayarlandı)
// ---- Dövüş motoru: saniyede 60 sabit adım ----
const BTN=['a','h','s','u','j','d','b']; // vur, güçlü, özel, ulti, zıpla, kaç, blok
const newInput=()=>({l:0,r:0,b:0,buf:{}});
const press=(i,k)=>{i.buf[k]=9};
class Fighter{
  constructor(id,x,face,alt,o={}){this.id=id;this.c=CHARS[id];this.alt=alt;this.hat=o.hat||'';this.pow=(o.pow||1)*(PW[id]||1);this.S=1;if(o.boss){this.boss=1;this.S=1.7;this.c={...this.c,name:BOSS[id].n,w:this.c.w*1.55,h:this.c.h*1.65,spd:this.c.spd*.95,run:this.c.run*.95,big:1}}this.in=newInput();this.max=Math.round(this.c.hp*(o.hp||1));this.reset(x,face);this.en=0}
  reset(x,face){Object.assign(this,{x,y:GROUND,vx:0,vy:0,face,st:'idle',t:0,hp:this.max,shown:this.max,guard:100,cd:0,mv:null,mvn:'',hits:new Set,con:false,inv:0,hide:0,slow:0,frz:0,frzImm:0,stunT:0,combo:0,comboT:0,comboD:0,dcd:0,air:0,parryCd:0,flash:0,free:0,lock:0,trail:0,tx:x,poi:0,bark:0,rageT:0,dj:0,hist:[],phase:0,poise:260,bt:200,rc:0});this.in.buf={}}
  get ground(){return this.vy>=0&&(this.y>=GROUND||this.plat())}
  plat(){for(const p of PLATS)if(this.x>p.x&&this.x<p.x+p.w&&Math.abs(this.y-p.y)<.01)return p}
}
class Game{
  constructor(ui){this.ui=ui;this.vw=384;this.seed=1;this.clear()}
  clear(){Object.assign(this,{f:[],proj:[],parts:[],fx:[],timers:[],t:0,stop:0,cine:0,shk:0,cam:WORLD/2-this.vw/2,dark:0,snow:0,fl:0,flc:'#fff',phase:'off',pt:0,round:1,time:60*60,koT:0,gey:null,geyT:400,best:0})}
  rnd(){this.seed=(this.seed*1664525+1013904223)>>>0;return this.seed/4294967296}
  other(f){return this.f[0]===f?this.f[1]:this.f[0]}
  sfx(n){this.ui.sfx(n)}
  shake(n){this.shk=Math.max(this.shk,this.noShake?0:n)}
  flash(c,n){if(this.noFlash)return;this.flc=c;this.fl=n}
  later(t,fn){this.timers.push({t,fn})}
  isDown(o){return o.st==='down'||o.st==='getup'||o.st==='ko'}
  burst(x,y,ramp,n,v){for(let i=0;i<n;i++){const a=Math.random()*TAU,s=v*(.3+Math.random()*.7);this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-v*.5,g:ramp===SMOKE?-.02:.13,l:0,m:16+Math.random()*18,ramp,s:ramp===SMOKE?4:Math.random()<.35?2:1})}if(this.parts.length>420)this.parts.splice(0,this.parts.length-420)}
  cut(x,y,a,ramp=PURP){this.fx.push({k:'cut',x,y,a,l:0,m:13,ramp})}
  word(f,s,c){this.ui.word(f,s,c)}
  proj_(p){return p}
  heal(f,n){if(f.hp<=0)return;f.hp=Math.min(f.max,f.hp+n);if(f.shown<f.hp)f.shown=f.hp;f.hn=(f.hn||0)+n;if(f.hn>=9){this.ui.num(f.x,f.y-f.c.h,'+'+Math.round(f.hn),0,'#9dff8a');f.hn=0}}
  zap(x,y,x2,y2){this.fx.push({k:'zap',x,y,x2,y2,l:0,m:10,s:Math.random()*99})}
  hold(o){o.vx=o.vy=0;if(!o.boss)this.set(o,'held')}
  unhold(o){if(o.st==='held')this.set(o,'idle')}
  start(a,b,opt={}){this.clear();this.opt=opt;this.ar=ARENAS[opt.ar]||ARENAS.lav;PLATS=this.ar.plats;let al=[opt.altA||0,opt.altB||0];if(a===b&&al[0]===al[1])al[1]=al[0]===1?2:1;this.f=[new Fighter(a,WORLD/2-70,1,al[0],{hat:opt.hatA,pow:opt.powA,hp:opt.hpA}),new Fighter(b,WORLD/2+70,-1,al[1],{hat:opt.hatB,pow:opt.powB,hp:opt.hpB,boss:opt.boss})];if(opt.startHp)this.sh=opt.startHp;this.ts=0;this.wins=[0,0];this.seed=(opt.seed??(Math.random()*1e9))|0;this.cam=WORLD/2-this.vw/2;this.beginRound()}
  beginRound(){this.proj=[];this.timers=[];this.fx=[];this.gey=null;this.geyT=460;this.dark=this.snow=this.red=0;this.f[0].reset(WORLD/2-70,1);this.f[1].reset(WORLD/2+70,-1);if(this.sh){this.f[0].hp=this.f[0].shown=this.sh;this.sh=0}this.ts=0;this.time=(this.opt.time||60)*60;this.phase='intro';this.pt=0;this.ui.round(this.round)}
  set(f,st){f.st=st;f.t=0;f.hits.clear();f.con=false;if(st!=='move'){f.mv=null;f.mvn='';f.free=0;f.lock=0;if(f.hide&&st!=='move')f.hide=0}}
  move(f,n){const m=f.c.m[n];this.set(f,'move');f.mv=m;f.mvn=n;
    if(n==='sp'){f.cd=f.c.cd}
    if(n==='ul'){f.en=0;f.ulN=(f.ulN||0)+1;f.inv=Math.max(f.inv,f.id==='kage'?16:46);this.cine=46;this.cineF=f;this.ui.cine(f);this.sfx('ult')}
    if(m.hits&&n!=='sp')this.sfx(f.c.big?'swingbig':'swing')}
  can(f,k){const b=f.in.buf[k]>0;if(b)f.in.buf[k]=0;return b}
  attack(f){ // tampondaki tuşlara göre saldırı seç
    const i=f.in,air=!f.ground;
    if(i.buf.u>0){i.buf.u=0;if(f.en>=100&&!air)return this.move(f,'ul'),1}
    if(i.buf.s>0){if(f.cd<=0&&!air)return i.buf.s=0,this.move(f,'sp'),1;if(f.cd>0)i.buf.s=0}
    if(i.buf.h>0){i.buf.h=0;return this.move(f,air?'air':'hv'),1}
    if(i.buf.a>0){i.buf.a=0;let n='a1';if(f.c.near&&Math.abs(this.other(f).x-f.x)<40+this.other(f).c.w-8)n=f.c.near;return this.move(f,air?'air':n),1}
    return 0}
  proj(){}
  // ---- isabet ----
  hit(a,d,h,force){
    if(!force&&(d.inv>0||this.isDown(d)))return 0;
    if(this.phase!=='fight')return 0;
    const s=h.abs??a.face,kx=Math.abs(h.kx),hx=d.x-s*4,hy=d.y-d.c.h*.55;
    const front=h.abs?true:Math.sign(a.x-d.x)===d.face||a.x===d.x;
    if(d.st==='block'&&front&&!force){
      if(d.t<8&&!d.parryCd){ // tam zamanında blok: karşı saldırı
        d.en=Math.min(100,d.en+14);this.ui.ev&&this.ui.ev('par',d);this.stop=11;this.sfx('parry');this.fx.push({k:'ring',x:d.x+d.face*12,y:hy,l:0,m:16,ramp:['#8a6a1a','#e0a92c','#ffe27a','#fff6c8','#fff']});this.word(d,'KARŞI!','#ffe27a');
        if(!h.pr){this.set(a,'stun');a.stunT=46;a.vx=-a.face*1.5}d.inv=10;this.set(d,'idle');return 2}
      d.guard-=h.dm*.62;d.vx=s*(1.2+kx*.5);d.hp=Math.max(1,d.hp-h.dm*.1);this.stop=3;this.sfx('block');this.fx.push({k:'spark',x:d.x+d.face*13,y:hy,l:0,m:9,ramp:['#3a4a6a','#7c93bd','#b9cdec','#fff','#fff']});
      if(d.guard<=0){d.guard=100;this.set(d,'stun');d.stunT=84;this.word(d,'KALKAN KIRILDI','#ff8a7a');this.sfx('break');this.shake(5)}
      a.con=true;return 2}
    const crit=this.rnd()<.07,sc=Math.max(.35,Math.pow(.92,d.combo)),stun=d.st==='stun';
    let dm=Math.round(h.dm*(crit?1.5:1)*sc*a.pow*(a.c.rage?1+(1-a.hp/a.max)*.28:1)*(a.rageT>0?1.25:1)*(d.bark>0?.62:1));
    if(d.boss&&!['stun','launch','hit'].includes(d.st)){d.poise-=dm;if(d.poise<=0&&d.hp>dm){d.poise=300+d.phase*60;d.hp-=dm;d.flash=4;this.set(d,'stun');d.stunT=110;this.word(d,'DENGESİ BOZULDU','#ffe27a');this.sfx('break');this.shake(8);this.stop=12;this.ui.num(d.x,d.y-d.c.h,dm,1);a.con=true;a.en=Math.min(100,a.en+8);return 1}}
    const arm=d.boss?!['stun','launch','hit'].includes(d.st)&&dm<d.hp:d.st==='move'&&d.mv?.arm&&d.t>=d.mv.arm[0]&&d.t<=d.mv.arm[1]&&!h.l;
    if(arm&&!d.boss)dm=Math.round(dm*.75);if(h.ls)this.heal(a,dm*h.ls);if(h.poi)d.poi=Math.max(d.poi,h.poi);
    d.hp-=dm;a.dealt=(a.dealt||0)+dm;d.flash=4;a.con=true;a.en=Math.min(100,a.en+(a.mvn==='ul'?0:dm*.105));d.en=Math.min(100,d.en+dm*.055);
    d.combo++;d.comboT=0;d.comboD+=dm;if(d.combo>1)this.ui.combo(a,d.combo,d.comboD);this.best=Math.max(this.best,a===this.f[0]?d.combo:0);
    this.stop=h.l?9:5;this.shake(h.l?5:2);this.sfx(h.l?(a.c.big?'hitbig':'hith'):'hit');this.ui.num(d.x,d.y-d.c.h,dm,crit);
    this.fx.push({k:h.l?'impact':'spark',x:hx,y:hy,l:0,m:h.l?14:10,ramp:a.c.ramp});this.burst(hx,hy,a.c.ramp,h.l?14:7,h.l?3:2.2);
    if(crit)this.word(d,'KRİTİK','#ffe27a');
    if(h.slow)d.slow=Math.max(d.slow,h.slow);
    if(d.hp<=0&&d.id==='bones'&&!d.boss&&!d.rev){d.rev=1;d.hp=Math.round(d.max*.22);d.shown=d.hp;this.burst(d.x,d.y-20,BONE,40,4);this.word(d,'YENİDEN BİRLEŞTİ','#f3ecd8');this.sfx('break');this.set(d,'down');d.inv=70;return 1}
    if(d.hp<=0){d.hp=0;this.ko(a,d,s);return 1}
    if(arm)return 1;
    if(h.frz&&d.boss){d.slow=80;return 1}if(h.frz&&d.frzImm<=0&&d.ground){this.set(d,'frozen');d.frz=h.frz;d.frzImm=360;d.vx=0;this.sfx('ice2');return 1}
    d.frz=0;const air=!d.ground;
    if(h.ky<0||air||d.combo>=11){this.set(d,'launch');d.vy=d.combo>=11?-3:h.ky<0?h.ky*(d.c.big?.8:1)*Math.max(.55,1-d.combo*.05):-2.3;d.vx=s*(kx+.3);if(h.ky>0)d.vy=5;if(d.combo>=11)d.maxed=1}
    else{this.set(d,'hit');d.stunT=h.hs+(stun?6:0);d.vx=s*kx*1.35;d.v2=h.l||d.combo%2===0}
    return 1}
  raw(a,d,dm){if(this.phase!=='fight')return;dm=Math.round(dm*a.pow);d.hp=Math.max(d.hp>0?1:0,d.hp-dm);d.flash=3;d.combo++;d.comboT=0;d.comboD+=dm;this.ui.num(d.x+(this.rnd()-.5)*20,d.y-d.c.h,dm);if(d.combo>1)this.ui.combo(a,d.combo,d.comboD)}
  ko(a,d,s){this.phase='ko';this.pt=0;this.stop=22;this.shake(12);this.flash('#ffffff',5);this.sfx('ko');this.set(d,'launch');d.vy=-5.2;d.vx=s*3.2;d.dead=1;this.timers=[];this.snow=0;this.dark=0;a.hide=0;this.ui.ko(this.f.indexOf(a),false)}
  // ---- adım ----
  step(){
    this.t++;
    if(this.cine>0){this.cine--;if(!this.cine)this.ui.cineEnd();return}
    if(this.shk>0)this.shk*=.86;if(this.shk<.4)this.shk=0;if(this.fl>0)this.fl--;
    if(this.stop>0){this.stop--;return}
    if(this.phase==='ko'&&this.pt<70&&this.t%3)return;
    this.pt++;if(this.dark)this.dark--;if(this.red)this.red--;if(this.snow)this.snow--;
    if(this.phase==='intro'&&this.pt===60)this.ui.fight();
    if(this.phase==='intro'&&this.pt>=84)this.phase='fight';
    if(this.phase==='fight'&&!this.opt.train){this.time--;if(this.time<=0)this.timeUp()}
    for(let i=0;i<this.timers.length;i++)if(--this.timers[i].t<=0){const q=this.timers.splice(i--,1)[0];q.fn()}
    if(this.ts>0)this.ts--;const fz=this.ts>0?this.other(this.tsO):null;for(const f of this.f)if(f!==fz)this.fighter(f);else{if(f.flash>0)f.flash--;f.comboT=0}
    for(const f of this.f)if(f.boss&&f!==fz)this.bossStep(f);
    this.bodies();for(const f of this.f)this.moveHits(f);
    this.projectiles();this.hazard();this.effects();
    const mx=(this.f[0].x+this.f[1].x)/2,c=clamp(mx-this.vw/2,0,Math.max(0,WORLD-this.vw));this.cam+=(c-this.cam)*.1;
    if(this.phase==='ko'&&this.pt>150)this.endRound();
    if(this.phase==='fight'&&this.opt.train)for(const f of this.f){if(f.comboT>50||!f.combo){f.hp=Math.min(f.max,f.hp+12)}f.en=Math.min(100,f.en+.4)}
  }
  bossStep(f){
    if(this.phase!=='fight'||f.hp<=0)return;const o=this.other(f),ph=f.hp<f.max*.34?2:f.hp<f.max*.67?1:0;
    if(ph>f.phase){f.phase=ph;this.stop=14;this.shake(14);this.flash('#ffffff',5);this.sfx('roar');this.word(f,ph===2?'SON ÖFKE':'ÖFKELENDİ','#ff8a5a');f.en=Math.min(100,f.en+50);f.bt=70;f.c.spd*=1.12;f.c.run*=1.12;this.set(f,'idle');this.burst(f.x,f.y-40,f.c.ramp,50,5);this.proj({k:'pulse',o:f,x:f.x,y:f.y-40,w:200,h:130,life:16,ramp:f.c.ramp,hit:H(0,0,30,26,5,-3.4,1)});return}
    if(f.st==='stun')return;if(--f.bt<=0){const l=BOSS[f.id].at;f.bt=300-ph*55+this.rnd()*50;this.sfx('roar');this.fx.push({k:'ring',x:f.x,y:f.y-f.c.h*.6,l:0,m:24,ramp:f.c.ramp});l[f.rc++%Math.min(l.length,ph+2)](this,f,o,ph+1)}
  }
  timeUp(){const[a,b]=this.f,ra=a.hp/a.max,rb=b.hp/b.max;this.phase='ko';this.pt=60;this.winner=Math.abs(ra-rb)<.001?-1:ra>rb?0:1;for(const f of this.f)if(f.ground&&!['launch','down'].includes(f.st))this.set(f,'idle');this.ui.ko(this.winner,true);this.tu=1}
  endRound(){
    let w=this.tu?this.winner:this.f[0].hp>0?0:1;this.tu=0;for(const f of this.f)f.dead=0;
    if(w<0){this.wins[0]++;this.wins[1]++}else this.wins[w]++;
    this.ui.pips(this.wins);
    if(this.opt.train){this.wins=[0,0];this.beginRound();return}
    const[a,b]=this.wins;if((a>=(this.opt.best1?1:2)||b>=(this.opt.best1?1:2))&&a!==b){this.phase='end';this.ui.matchEnd(a>b?0:1)}else if(a>=2&&b>=2){this.wins=[1,1];this.round++;this.beginRound();this.ui.pips(this.wins)}else{this.round++;this.beginRound()}
  }
  fighter(f){
    const c=f.c,i=f.in,o=this.other(f);for(const k of BTN)if(i.buf[k]>0)i.buf[k]--;
    f.t++;if(f.inv>0)f.inv--;if(f.hide>0)f.hide--;if(f.cd>0)f.cd--;if(f.dcd>0)f.dcd--;if(f.slow>0)f.slow--;if(f.frzImm>0)f.frzImm--;if(f.parryCd>0)f.parryCd--;if(f.flash>0)f.flash--;
    if(f.st!=='block')f.guard=Math.min(100,f.guard+.22);f.comboT++;
    if(f.combo&&['idle','walk','run','block','jump','fall','getup','move','dodge'].includes(f.st)){f.combo=0;f.comboD=0;f.maxed=0}
    if(f.bark>0)f.bark--;if(f.rageT>0){f.rageT--;if(f.rageT%5===0)this.parts.push({x:f.x+(Math.random()-.5)*20,y:f.y-Math.random()*40,vx:0,vy:-1,g:0,l:0,m:18,ramp:FIRE,s:2})}if(f.poi>0&&this.phase==='fight'){f.poi--;if(f.poi%24===0){f.hp=Math.max(1,f.hp-7);f.comboT=0;this.ui.num(f.x,f.y-f.c.h,7,0,'#c8f05a');this.burst(f.x,f.y-24,POIS,3,1)}}if(this.t%6===0){f.hist.push([f.x,f.y,f.hp]);if(f.hist.length>30)f.hist.shift()}
    f.shown=f.shown>f.hp?(f.comboT>26?Math.max(f.hp,f.shown-f.max*.012):f.shown):f.hp;
    const act=this.phase==='fight',sl=(f.slow>0?.5:1)*(f.rageT>0?1.25:1),ax=act?(i.r?1:0)-(i.l?1:0):0,gr=f.ground;
    let grav=this.ar.grav||.31;const fr=this.ar.slip&&f.y>=GROUND?.95:0;
    switch(f.st){
      case'idle':case'walk':case'run':{
        if(this.phase==='ko'&&this.pt>40&&f.hp>0&&this.winner!==1-this.f.indexOf(f)&&!o.hp){this.set(f,'win');break}
        if(!gr){this.set(f,'fall');break}
        f.face=Math.sign(o.x-f.x)||f.face;f.air=0;f.dj=0;
        if(act){if(this.attack(f))break;
          if(this.can(f,'d')&&f.dcd<=0){this.dodge(f,ax);break}
          if(i.b){this.set(f,'block');break}
          if(this.can(f,'j')){f.vy=-c.jump*(f.slow?.8:1);f.vx=ax*c.run*.8*sl;f.y-=.1;this.set(f,'jump');this.sfx('jump');this.dust(f);break}}
        if(ax){const fw=ax===f.face,far=Math.abs(o.x-f.x)>70,st=fw&&far?'run':'walk';if(f.st!==st)this.set(f,st);f.back=!fw;const v=(st==='run'?c.run:fw?c.spd*1.15:c.spd)*sl;f.vx+=(ax*v-f.vx)*(fr?.07:.3);if(st==='run'&&f.t%14===7&&!c.float)this.dust(f)}
        else{if(f.st!=='idle')this.set(f,'idle');f.vx*=fr||.7}
        break}
      case'jump':case'fall':
        if(act){if(c.dj&&!f.dj&&f.t>7&&this.can(f,'j')){f.dj=1;f.vy=-c.jump*.86;this.set(f,'jump');this.sfx('jump');this.burst(f.x,f.y-10,c.ramp,8,1.6);break}if(this.attack(f))break;if(this.can(f,'d')&&!f.air&&f.dcd<=0){f.air=1;this.dodge(f,ax);break}}
        f.vx+=(ax*c.run*.85*sl-f.vx)*.07;if(f.st==='jump'&&f.vy>1)this.set(f,'fall');
        if(gr&&f.t>2){this.set(f,'land');this.sfx('land');this.dust(f);if(c.big)this.shake(3)}break;
      case'land':f.vx*=.7;if(act&&f.t>3&&this.attack(f))break;if(act&&f.t>3&&(i.b||i.buf.j>0||i.buf.d>0||ax)){this.set(f,'idle');break}if(f.t>=9)this.set(f,'idle');break;
      case'block':f.vx*=.8;f.face=Math.sign(o.x-f.x)||f.face;if(!i.b&&f.t>8){f.parryCd=16;this.set(f,'idle')}else if(act&&this.can(f,'d')&&f.dcd<=0)this.dodge(f,ax||-f.face);else if(act&&i.buf.u>0&&f.en>=100)this.attack(f);break;
      case'dodge':f.vx*=.93;grav=f.air?.08:.31;if(f.t%3===0)this.fx.push({k:'ghost',id:f.id,an:'dodge',at:f.t,alt:f.alt,S:f.S,x:f.x,y:f.y,face:f.face,l:0,m:12,col:c.col});if(f.t>=20)this.set(f,gr?'idle':'fall');break;
      case'move':{const m=f.mv;
        if(f.free)grav=.24;else if(gr)f.vx*=.78;
        for(const[a,b,v]of m.mv||[])if(f.t>=a&&f.t<=b&&Math.abs(o.x-f.x)>c.w+o.c.w+1)f.vx=f.face*v*(f.mvn==='air'?.5:1);
        if(m.ev?.[f.t])m.ev[f.t](f,this);
        if(f.st!=='move'||f.mv!==m)break;
        if(m.sl&&f.t===m.sl[0])this.fx.push({k:'slash',f,r:m.sl[1]*f.S,a0:m.sl[2],a1:m.sl[3],w:m.sl[4]*.5,l:0,m:9,ramp:c.ramp,face:f.face});
        if(m.th&&f.t===m.th[0])this.fx.push({k:'thrust',f,r:m.th[1]*f.S,l:0,m:9,ramp:c.ramp,face:f.face});
        if(m.im&&f.t===m.im)this.fx.push({k:'whoosh',f,l:0,m:8,ramp:c.ramp,face:f.face});
        if(f.mvn==='air'&&gr&&f.t>3){this.set(f,'land');this.sfx('land');this.dust(f);if(c.big){this.shake(6);this.burst(f.x,f.y,ROCK,10,2.4)}break}
        if(act&&m.can&&f.t>=m.can){
          if(i.buf.a>0&&m.nx){i.buf.a=0;let n=m.nx;if(c.near){n=Math.abs(o.x-f.x)<32+o.c.w?(f.mvn==='a2'?'hv':'a2'):'a1'}f.face=Math.sign(o.x-f.x)||f.face;this.move(f,n);break}
          if(f.con&&(i.buf.h>0||(i.buf.s>0&&f.cd<=0)||(i.buf.u>0&&f.en>=100))){this.attack(f);break}}
        if(f.con&&f.mvn==='hv'&&f.t>20&&i.buf.j>0&&!c.big&&f.id!=='boreal'){i.buf.j=0;f.vy=-c.jump*1.04;f.y-=.1;f.vx=f.face*1.8;this.set(f,'jump');this.sfx('jump');break}
        if(f.t>=m.d)this.set(f,gr?'idle':'fall');break}
      case'hit':f.vx*=.86;if(f.t>=f.stunT)this.set(f,'idle');break;
      case'stun':f.vx*=.8;if(f.t>=f.stunT)this.set(f,'idle');break;
      case'frozen':f.vx=0;if(--f.frz<=0){this.burst(f.x,f.y-20,ICE,16,2.4);this.sfx('ice');this.set(f,'idle')}break;
      case'held':f.vx=f.vy=0;grav=0;if(f.t>80)this.set(f,'idle');break;
      case'launch':grav=.27+f.combo*.012;f.vx*=.985;if(f.y>=GROUND&&f.vy>=0&&f.t>3){if(f.vy>3.6&&!f.bnc){f.bnc=1;f.vy=-f.vy*.35;f.y-=.1;f.vx*=.6;this.sfx('thud');this.dust(f);this.shake(3)}else{f.bnc=0;this.set(f,'down');f.inv=52;this.sfx('thud');this.dust(f)}}break;
      case'down':f.vx*=.75;f.inv=Math.max(f.inv,2);if(f.hp>0&&f.t>=26)this.set(f,'getup');break;
      case'getup':f.vx=0;f.inv=Math.max(f.inv,14);if(f.t>=22)this.set(f,'idle');break;
      case'win':f.vx=0;break;
    }
    // hareket + tek yönlü platformlar
    const py=f.y;if(!f.ground||f.vy<0)f.vy=Math.min(9,f.vy+grav);f.x+=f.vx;f.y+=f.vy;
    if(f.st==='held'){f.y=py}
    if(f.vy>=0&&f.st!=='launch'&&!f.free)for(const p of PLATS)if(py<=p.y+.01&&f.y>=p.y&&f.x>p.x&&f.x<p.x+p.w&&!(i.dn&&f.st!=='move')){f.y=p.y;f.vy=0}
    if(f.y>=GROUND){f.y=GROUND;if(f.vy>0)f.vy=0}
    const e=c.w+4;if(f.x<e){f.x=e;f.vx=f.st==='launch'?-f.vx*.4:0}if(f.x>WORLD-e){f.x=WORLD-e;f.vx=f.st==='launch'?-f.vx*.4:0}
  }
  dodge(f,ax){const d=ax||f.face;f.face=d;f.vx=d*(f.c.run*1.05+2.6);f.vy=f.air?-.6:0;this.set(f,'dodge');f.inv=Math.max(f.inv,14);f.dcd=44;this.sfx('dash');this.dust(f)}
  dust(f){for(let i=0;i<5;i++)this.parts.push({x:f.x+(Math.random()-.5)*14,y:f.y,vx:(Math.random()-.5)*1.4,vy:-Math.random()*.7,g:.01,l:0,m:12+Math.random()*8,ramp:['#2a1a20','#4a323a','#6e4c4e','#8f6a66','#a98780'],s:2})}
  bodies(){const[a,b]=this.f;if([a,b].some(f=>this.isDown(f)||f.st==='dodge'||f.st==='launch'||f.hide||f.free))return;const d=b.x-a.x,m=a.c.w+b.c.w,s=Math.sign(d)||1;if(Math.abs(d)<m&&Math.abs(a.y-b.y)<34){const k=(m-Math.abs(d))*.25;a.x-=s*k;b.x+=s*k}}
  hurt(f){const l=f.st==='launch';return l?{x0:f.x-18,x1:f.x+18,y0:f.y-24,y1:f.y+2}:{x0:f.x-f.c.w,x1:f.x+f.c.w,y0:f.y-f.c.h,y1:f.y}}
  moveHits(f){if(f.st!=='move'||(this.ts>0&&f!==this.tsO))return;const m=f.mv,o=this.other(f),z=f.S;m.hits?.forEach((h,n)=>{if(z>1)h={...h,b:h.b.map(v=>v*z*.94)};if(f.hits.has(n)||f.t<h.a[0]||f.t>h.a[1])return;const s=f.face,x0=f.x+(s>0?h.b[0]:-h.b[2]),x1=f.x+(s>0?h.b[2]:-h.b[0]),q=this.hurt(o);
    if(x1>q.x0&&x0<q.x1&&f.y-h.b[1]>q.y0&&f.y-h.b[3]<q.y1){const r=this.hit(f,o,h);if(r)f.hits.add(n)}})}
  projectiles(){
    for(const p of this.P){if(p.dead||(this.ts>0&&p.o!==this.tsO))continue;p.t++;p.vy+=p.gr||0;if(p.back)p.vx-=Math.sign(p.vx0??=p.vx)*p.back;if(p.drag)p.vx*=p.drag;if(p.wave)p.y+=Math.cos(p.t*.28)*1.3;if(p.gw&&p.t%3===0){p.h=Math.min(64,p.h+2);if(p.k==='sound'&&p.y+p.h/2>GROUND)p.y=GROUND-p.h/2}if(p.grow&&p.r<19){p.r+=p.grow;p.w=p.h=p.r*2;p.y=GROUND-p.r;p.hit={...p.hit,dm:p.hit.dm+.9}}
      if(p.home&&p.t>12){const q=this.other(p.o),a=Math.atan2(q.y-22-p.y,q.x-p.x);p.vx=clamp(p.vx+Math.cos(a)*p.home,-4.2,4.2);p.vy=clamp(p.vy+Math.sin(a)*p.home,-4.2,4.2)}
      if((p.trail||p.home)&&p.t%2===0)this.parts.push({x:p.x,y:p.y,vx:0,vy:-.2,g:-.01,l:0,m:16,ramp:p.home?SMOKE:FIRE,s:3});p.x+=p.vx;p.y+=p.vy;if(p.pos)p.pos(p);if(p.dead)continue;const o=this.other(p.o);if(p.back&&p.t>14&&Math.abs(p.x-p.o.x)<14&&Math.sign(p.vx)!==Math.sign(p.vx0)){p.dead=1;continue}
      if(p.t===1&&p.k==='column'){this.sfx('fire');this.shake(4)}
      if((p.k==='wave'||p.k==='quake')&&p.t%3===0)this.burst(p.x,p.y,p.ramp||(p.k==='wave'?FIRE:ROCK),3,1.8);
      if(p.k==='rock'&&p.t%2===0)this.parts.push({x:p.x,y:p.y,vx:0,vy:-.3,g:-.01,l:0,m:16,ramp:FIRE,s:3});
      if(p.k==='storm'&&p.t%2===0)this.parts.push({x:p.x+(Math.random()-.5)*50,y:p.y-Math.random()*58,vx:(Math.random()-.5)*3,vy:-.4,g:0,l:0,m:16,ramp:ICE,s:1+(Math.random()<.3)});
      if(p.k==='farrow'&&p.t%2===0)this.parts.push({x:p.x,y:p.y,vx:0,vy:.2,g:.02,l:0,m:18,ramp:ICE,s:2});
      const act=p.k==='column'?p.t>5&&p.t<24:p.k==='spike'||p.k==='tent'||p.k==='shroom'||p.k==='cobra'||p.k==='keys'?p.t>1&&p.t<14:p.k==='mine'?p.t>p.arm:p.k==='pulse'?p.t<8:p.k!=='mark';
      if(act&&p.w&&(!p.grp||p.grp.n>0)&&!(p.done&&!p.multi)&&!(p.multi&&p.t%p.multi!==0)){const q=this.hurt(o),y=p.y+(p.oy||0);
        if(p.x+p.w/2>q.x0&&p.x-p.w/2<q.x1&&y+p.h/2>q.y0&&y-p.h/2<q.y1){const was=o.st==='block'&&o.t<8&&!o.parryCd,r=this.hit(p.o,o,{...p.hit,abs:p.hit.abs??(Math.sign(p.vx)||Math.sign(o.x-p.o.x)||1),pr:1});
          if(r){if(p.grp)p.grp.n--;p.done=1;if(was&&r===2&&(p.die||['arrow','parrow','farrow','shard'].includes(p.k))&&!p.pos&&!p.ground){Object.assign(p,{o,vx:-p.vx*1.15,done:0,t:0});continue}
            if(p.die||['arrow','parrow','farrow','shard','rock','rain','crystal'].includes(p.k)){p.dead=1;p.end?.(p)}}}}
      if(p.y>=GROUND&&!p.ground&&!p.pos&&!['column','spike','boom','mark','tent','shroom','pulse','none','cobra','keys','eyeray'].includes(p.k)){p.y=GROUND;p.dead=1;p.end?.(p)}
      if(p.t>p.life||(!p.far&&!p.pos&&(p.x<-30||p.x>WORLD+30))||p.x<-200||p.x>WORLD+200)p.dead=1}
    this.P=this.P.filter(p=>!p.dead)}
  get proj(){return this._mk}
  set proj(v){this.P=v;this._mk=p=>{this.P.push({t:0,vy:0,vx:0,oy:0,seed:Math.random()*9,...p})}}
  hazard(){ // arena tehlikeleri: hepsi önce uyarır, sonra vurur
    if(this.opt.noHaz||this.phase!=='fight'||this.ts>0)return;const K=this.ar.haz;
    if(!this.gey){if(--this.geyT<=0){this.gey={k:K,x:60+this.rnd()*(WORLD-120),t:0,h:new Set};this.geyT=420+this.rnd()*300}return}
    const g=this.gey;g.t++;const strike=(w,a,b,h)=>{if(g.t>a&&g.t<b)for(const f of this.f)if(!g.h.has(f)&&Math.abs(f.x-g.x)<w+f.c.w*.6&&(K==='car'?f.y>GROUND-26:f.y>70)&&f.inv<=0&&!this.isDown(f)){g.h.add(f);const o=this.other(f),e=o.en,c=o.con,q=o.pow;o.pow=1;this.hit(o,f,{...h,abs:Math.sign(f.x-g.x)||1});o.en=e;o.con=c;o.pow=q}};
    if(K==='geyser'){if(g.t<80&&g.t%5===0)this.parts.push({x:g.x+(Math.random()-.5)*22,y:GROUND,vx:0,vy:-1.2-Math.random(),g:.05,l:0,m:26,ramp:FIRE,s:2});if(g.t===20)this.sfx('bubble');if(g.t===80){this.sfx('fire');this.shake(5)}strike(15,82,112,H(0,0,60,26,1.6,-5.4,1));if(g.t>124)this.gey=null}
    else if(K==='icicle'||K==='lamp'||K==='rock'){if(g.t===10)this.sfx(K==='lamp'?'block':'ice');if(g.t===92){this.shake(7);this.sfx(K==='lamp'?'break':'ice2');this.burst(g.x,GROUND-4,K==='lamp'?FIRE:K==='rock'?SAND:ICE,30,3.6)}strike(K==='lamp'?26:16,86,95,H(0,0,64,28,1.6,-4,1));if(g.t>100)this.gey=null}
    else if(K==='car'){if(g.t===1){g.s=this.rnd()<.5?1:-1;g.x=g.s>0?-30:WORLD+30}if(g.t===10)this.sfx('bell');if(g.t>70){g.x+=g.s*5.2;if(g.t%14===0)this.sfx('land');strike(20,70,400,H(0,0,58,28,3.4,-4.2,1))}if(g.t>70&&(g.x<-60||g.x>WORLD+60))this.gey=null}
    else if(K==='gas'){if(g.t===50)this.sfx('puff');if(g.t>50&&g.t<230){if(g.t%3===0)this.parts.push({x:g.x+(Math.random()-.5)*70,y:GROUND-Math.random()*34,vx:(Math.random()-.5)*.6,vy:-.3,g:0,l:0,m:34,ramp:POIS,s:4});for(const f of this.f)if(Math.abs(f.x-g.x)<38&&f.y>GROUND-40)f.poi=Math.max(f.poi,50)}if(g.t>250)this.gey=null}
    else if(K==='zap'){if(g.t===20)this.sfx('charge');if(g.t===80)this.sfx('zap');if(g.t>80&&g.t<116&&g.t%5===0){const x=g.x-44+Math.random()*88;this.zap(x,GROUND,x+(Math.random()-.5)*50,GROUND-18-Math.random()*16)}const keep=this.f.filter(f=>f.y<GROUND-3&&!g.h.has(f));keep.forEach(f=>g.h.add(f));strike(44,80,116,H(0,0,50,34,.6,0,1));keep.forEach(f=>g.h.delete(f));if(g.t>120)this.gey=null}}
  effects(){for(const p of this.parts){p.l++;p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;if(p.y>GROUND+2&&p.vy>0){p.vy*=-.35;p.vx*=.6}}this.parts=this.parts.filter(p=>p.l<p.m);for(const e of this.fx)e.l++;this.fx=this.fx.filter(e=>e.l<e.m)}
}

const BK=new Set(['cobra','keys','piano','column','spike','mark','mine','shroom','ship','tent']);
// ---- Çizim ----
function animOf(f){switch(f.st){case'walk':return[f.back?'back':'walk',f.t];case'move':return[f.mvn,f.t];case'hit':return[f.v2?'hit2':'hit',f.t];case'frozen':return['hit',3];case'held':return['hit',4];case'launch':return['launch',f.t];case'stun':return['stun',f.t];case'ko':return['down',12];default:return[f.st,f.t]}}
const R=(c,x,y,w,h)=>c.fillRect(Math.round(x),Math.round(y),w,h);
function band(c,cx,cy,r0,r1,a0,a1,ramp,k,face=1){ // kılıç izi: piksel hilal
  const n=Math.ceil(Math.abs(a1-a0)*r1/50),q=new Set;for(let i=0;i<=n;i++){const u=i/n;if(u<k*1.1-.25)continue;const a=rad(lerp(a0,a1,u)),w=(r1-r0)*Math.sin(Math.min(1,u*1.15)*Math.PI*.92)*(1-k*.6);
    for(let j=0;j<w;j++){const r=r1-j,x=Math.round(cx+Math.sin(a)*r*face),y=Math.round(cy+Math.cos(a)*r),id=x*999+y;if(q.has(id))continue;q.add(id);const m=j/w+k*.7;c.fillStyle=ramp[m<.25?4:m<.55?3:m<.95?2:1];c.fillRect(x,y,1,1)}}}
function flameCol(c,x,y,w,h,t,ramp,seed=0){for(let i=0;i<h;i+=2){const k=i/h,r=w/2*(k<.12?.8+k*1.6:1-Math.pow(k,3)*.75)+Math.sin(t*.5+i*.24+seed)*2.4,cx=x+Math.sin(t*.3+i*.1+seed)*2.5*k;for(const[m,q]of[[1,1],[.78,2],[.52,3],[.26,4]]){const z=Math.max(0,r*m*(q>2?1-k*.5:1));c.fillStyle=ramp[q];R(c,cx-z,y-i-2,Math.round(z*2),2)}}}
function drawProj(c,p,t){
  const f=Math.sign(p.vx)||1,x=p.x,y=p.y,k=p.t/p.life;
  switch(p.k){
    case'carrot':case'rocket':{const z=p.k==='rocket'?3.4:1,a=p.k==='rocket'?0:Math.atan2(p.vy,Math.abs(p.vx)),L=11*z;for(let i=-L;i<=L;i++){const w=(i<0?1:1-i/L)*4*z*(i<-L*.8?.8:1);for(let j=-w;j<=w;j++){const X=(i*Math.cos(a)-j*Math.sin(a))*f,Y=i*Math.sin(a)+j*Math.cos(a);c.fillStyle=Math.abs(j)>w-1?CARR[0]:(i+99|0)%(6*z|0)<1&&j<w*.2?CARR[1]:j<-w*.3?CARR[3]:CARR[2];R(c,x+X,y+Y,1.6,1.6)}}for(let i=0;i<4;i++){c.fillStyle=LEAF[3-i%2];R(c,x-f*(L+3*z)-(2*z),y-(i-1.5)*2.4*z,4*z,2*z)}if(z>1){for(let i=0;i<26;i+=2){const w=9*(1-i/26)+Math.sin(p.t+i)*2;for(const[m,q]of[[1,1],[.7,3],[.35,4]]){c.fillStyle=FIRE[q];R(c,x-f*(L+8+i)-1,y-w*m,3,w*m*2)}}blit(c,frame(p.o.id,'ul',50,p.o.alt,1,p.o.hat),x-f*4,y+4,f)}break}
    case'note':{const q=['#f0eaff','#b9a8ff','#ffd05a'][(p.seed*3|0)%3];for(const[o,h]of[['#1c1040',1],[q,0]]){c.fillStyle=o;disc(c,x-2,y+4,3+h);R(c,x+1-h,y-8-h,2+h*2,12+h);R(c,x+1-h,y-8-h,7+h*2,3+h*2);R(c,x+6-h,y-6,2+h*2,4+h)}break}
    case'keys':{const g=p.t<4?p.t/4:p.t>18?1-(p.t-18)/8:1,h=p.h*g,b=p.s%2;c.fillStyle='#14101f';R(c,x-10,y-h-1,20,h+1);c.fillStyle='#f4f2ff';R(c,x-9,y-h,18,h);c.fillStyle='#b9a8ff';R(c,x+5,y-h,4,h);c.fillStyle='#14101f';if(b)R(c,x-3,y-h,7,h*.55);R(c,x,y-h*.45,1,h*.45);break}
    case'piano':{c.fillStyle='#07060f';for(let i=0;i<22;i++)R(c,x-34+i*.4,y-30+i,66-i*1.1,1);c.fillStyle='#2a2260';for(let i=0;i<14;i++)R(c,x-30+i*.3,y-28+i,56-i*.8,1);c.fillStyle='#5a48a8';R(c,x-30,y-28,54,1);c.fillStyle='#f4f2ff';R(c,x-36,y-10,60,5);c.fillStyle='#14101f';for(let i=0;i<14;i++)R(c,x-33+i*4,y-10,2,3);c.fillStyle='#07060f';for(const d of[-28,0,24])R(c,x+d,y-6,4,10);c.fillStyle='#ffd05a';for(const d of[-28,0,24])R(c,x+d,y+3,4,2);break}
    case'sound':{const h=p.h;for(let q=0;q<3;q++){const r=h/2-q*2;for(let i=-r;i<=r;i++){const o=Math.sqrt(Math.max(0,1-(i/r)**2))*h*.34;c.fillStyle=p.ramp[4-q];R(c,x+f*(o-q*6)-1,y+i,q?2:3,1)}}break}
    case'snake':{const L=26;for(let i=0;i<L;i++){const yy=y-4+Math.sin(i*.42+p.t*.5)*3,w=i<5?4:3.4*(1-i/L)+1;c.fillStyle=SNK[0];R(c,x-f*i,yy-w-1,1,w*2+2);c.fillStyle=i%6<2?'#ffd05a':SNK[i%2?2:3];R(c,x-f*i,yy-w,1,w*2)}c.fillStyle='#ffe08a';R(c,x-f,y-7,2,2);c.fillStyle='#ec4a4a';R(c,x+f*3,y-4,4,1);break}
    case'cobra':{const g=p.t<6?p.t/6:p.t>p.life-8?(p.life-p.t)/8:1,z=p.big||1,h=72*z*g,d=p.o.face;let hx=x;for(let i=0;i<h;i++){const u=i/(72*z),w=(7-u*2.5+(u>.62?Math.sin((u-.62)/.38*3.1)*7:0))*z,cx=x+Math.sin(u*5+p.seed)*8*z*u;hx=cx;c.fillStyle=SNK[0];R(c,cx-w-1,y-i,w*2+2,1);c.fillStyle=SNK[2];R(c,cx-w,y-i,w*2,1);c.fillStyle=SNK[3];R(c,cx-w,y-i,w*.6,1);c.fillStyle='#e8d890';if(i%4<2)R(c,cx-w*.2,y-i,w*.8,1)}const hy=y-h;c.fillStyle=SNK[0];disc(c,hx+d*3*z,hy,7*z+1);c.fillStyle=SNK[3];disc(c,hx+d*3*z,hy,7*z);c.fillStyle='#ffd05a';R(c,hx+d*5*z,hy-3*z,2*z,2*z);c.fillStyle='#fff';R(c,hx+d*8*z,hy+3*z,z,4*z);break}
    case'eyeray':{const d=p.o.face,a=p.a||0,on=Math.min(1,p.t/5,(p.life-p.t)/6),L=520;for(const[w,q]of[[13,'#a8743a'],[9,'#f0b040'],[5,'#ffe89a'],[2,'#ffffff']]){c.fillStyle=q;const W=w*on+Math.sin(p.t)*.6;for(let i=0;i<L;i+=3){const X=x+d*Math.cos(a)*i,Y=y+Math.sin(a)*i;if(Y>GROUND+2)break;R(c,X-1,Y-W/2,4,W)}}const gx=Math.sin(a)>.05?(GROUND-y)/Math.tan(a):0;if(gx&&gx<L){c.fillStyle='#fff';disc(c,x+d*gx,GROUND,6+Math.sin(p.t)*2)}break}
    case'bell':{const s=Math.sin(p.t*.6)*2;for(const[q,o]of[[GOLD[0],1],[GOLD[2],0]]){c.fillStyle=q;for(let i=0;i<14;i++){const w=3+i*.45+(i>11?2:0)+o;R(c,x-w+s*(i/14),y-8+i,w*2,1)}}c.fillStyle=GOLD[4];R(c,x-3+s*.4,y-5,2,8);c.fillStyle=GOLD[0];disc(c,x+s*1.6,y+7,2);break}
    case'gust':{const a=Math.atan2(p.vy,p.vx);for(let i=-11;i<=11;i++){const o=Math.sqrt(1-(i/11.5)**2)*8;for(let j=0;j<4;j++){const X=o-j*1.6,Y=i;c.fillStyle=TURQ[j<1?4:j<3?3:2];R(c,x+Math.cos(a)*X-Math.sin(a)*Y,y+Math.sin(a)*X+Math.cos(a)*Y,2,2)}}break}
    case'laser':c.fillStyle=p.o.c.ramp[2];R(c,x-10,y-2,20,5);c.fillStyle=p.o.c.ramp[4];R(c,x-8,y-1,17,3);break;
    case'blade':case'scythe':{if(p.k==='blade'){for(let i=-24;i<=24;i++){const o=Math.sqrt(1-(i/25)**2)*13,w=Math.max(1,(1-Math.abs(i)/25)*9);c.fillStyle=ICE[2];R(c,x+f*(o-w-2)-(f<0?w:0),y+i,w+2,1);c.fillStyle='#fff';R(c,x+f*o-(f<0?2:0),y+i,2,1)}break}
      const a0=p.t*.42*f;for(let i=0;i<30;i++){const a=a0+i*.075,q=1-i/30;for(let j=0;j<6*Math.sin(q*3.1)+1;j++){c.fillStyle=j<1?SOUL[4]:j<3?SOUL[3]:SOUL[2];R(c,x+Math.cos(a)*(15-j),y+Math.sin(a)*(15-j),2,2)}}c.fillStyle=WOOD[3];for(let i=-13;i<13;i++)R(c,x+Math.cos(a0+.2)*i,y+Math.sin(a0+.2)*i,2,2);break}
    case'axe':{const a=p.t*.5*f;c.fillStyle=WOOD[3];for(let i=-14;i<9;i++)R(c,x+Math.cos(a)*i,y+Math.sin(a)*i,2,2);for(const s of[-1,1])for(let i=0;i<9;i++){const w=3+i*.5;for(let j=-w;j<=w;j++){c.fillStyle=i>7?'#fff':STL[s>0?3:4];R(c,x+Math.cos(a)*(6+j)-Math.sin(a)*i*s,y+Math.sin(a)*(6+j)+Math.cos(a)*i*s,2,2)}}break}
    case'bone':{const a=p.t*.4;c.fillStyle=BONE[3];for(let i=-6;i<=6;i++)R(c,x+Math.cos(a)*i,y+Math.sin(a)*i,2,2);for(const s of[-7,7])for(const q of[-2,2]){c.fillStyle=BONE[4];R(c,x+Math.cos(a)*s-Math.sin(a)*q-1,y+Math.sin(a)*s+Math.cos(a)*q-1,3,3)}break}
    case'gear':{const a=p.t*.2,q=p.ramp;for(let i=0;i<8;i++){c.fillStyle=q[1];R(c,x+Math.cos(a+i*TAU/8)*8-1,y+Math.sin(a+i*TAU/8)*8-1,3,3)}c.fillStyle=q[2];disc(c,x,y,7);c.fillStyle=q[4];disc(c,x-1,y-1,4);c.fillStyle=q[0];disc(c,x,y,2);break}
    case'ball':{const q=p.ramp,r=p.r;c.fillStyle=q[0];disc(c,x,y,r+1);c.fillStyle=q[2];disc(c,x,y,r);c.fillStyle=q[3];disc(c,x-r*.2,y-r*.25,r*.68);c.fillStyle=q[4];disc(c,x-r*.35,y-r*.4,r*.3);const a=p.t*.2*f;c.fillStyle=q[1];for(let i=0;i<3;i++)R(c,x+Math.cos(a+i*2.1)*r*.6,y+Math.sin(a+i*2.1)*r*.6,2,2);break}
    case'missile':{const a=Math.atan2(p.vy,p.vx);for(let i=-6;i<=6;i++){c.fillStyle=i>3?REDM[3]:i<-4?FIRE[3]:STL[4];R(c,x+Math.cos(a)*i-1,y+Math.sin(a)*i-1,i>4?2:4,i>4?2:4)}break}
    case'lspear':for(let i=0;i<26;i++){c.fillStyle=i<8?'#fff':LGT[i<16?3:2];const w=i<8?1+i*.6:2;R(c,x-i*.25*f-w/2,y-i,Math.ceil(w),1)}break;
    case'orb':{const q=p.ramp;c.globalAlpha=.4;c.fillStyle=q[2];disc(c,x,y,8);c.globalAlpha=1;c.fillStyle=STL[2];disc(c,x,y,5);c.fillStyle=STL[4];disc(c,x-1,y-1,3);c.fillStyle=q[3];R(c,x-1,y-1,3,3);break}
    case'pulse':{const r=p.w/2*Math.min(1,.25+k*1.1);c.globalAlpha=1-k*.8;for(let i=0;i<4;i++){c.fillStyle=p.ramp[4-i];const z=r-i*4;if(z<2)continue;for(let a=0;a<TAU;a+=2/z)R(c,x+Math.cos(a)*z,y+Math.sin(a)*z*(p.h/p.w),3,3)}c.globalAlpha=1;break}
    case'beam':{const q=p.ramp,x0=x-f0(p)*p.w/2,on=Math.min(1,p.t/4,(p.life-p.t)/6),h=Math.round(26*on+Math.sin(p.t*.9)*2);for(const[m,i]of[[1,1],[.76,2],[.5,3],[.26,4]]){c.fillStyle=q[i];R(c,x-p.w/2,y-h*m/2,p.w,h*m)}for(let i=0;i<20;i++){c.fillStyle=q[3+i%2];R(c,x-p.w/2+((i*67+p.t*19*f0(p))%p.w+p.w)%p.w,y+Math.sin(i*7+p.t)*h*.7,8,1)}break}
    case'breath':{const d=p.o.face,x0=x-d*p.w/2,L=p.w*Math.min(1,p.t/8);for(let i=0;i<L;i+=2){const u=i/p.w,h=(5+u*40)*(.8+.2*Math.sin(p.t*.9+i*.3));for(const[m,q]of[[1,1],[.8,2],[.55,3],[.28,4]]){if(q>2&&u>.85)continue;c.fillStyle=FIRE[q];R(c,x0+d*i,y+Math.sin(p.t*.5+i*.12)*3*u-h*m/2+u*6,2,h*m)}}break}
    case'cloud':{const a=Math.min(1,p.t/10,(p.life-p.t)/20);for(let i=0;i<11;i++){const q=i*2.4+p.t*.03,r=(9+(i%4)*3)*a;c.fillStyle=p.ramp[1+i%3];disc(c,x+Math.cos(q)*19,y+Math.sin(q*1.3)*13,r)}c.fillStyle=p.ramp[4];for(let i=0;i<6;i++)R(c,x+Math.cos(i*2+p.t*.05)*22,y+Math.sin(i*3+p.t*.04)*16,2,2);break}
    case'mine':{const g=Math.min(1,p.t/14),b=Math.sin(p.t*.12)*1;c.fillStyle=CREAM[2];R(c,x-3,y-9*g,6,9*g);c.fillStyle='#260a38';disc(c,x,y-10*g,11*g+b);c.fillStyle='#8a3bbd';disc(c,x,y-11*g,10*g+b);c.fillStyle='#b768e0';disc(c,x-2,y-13*g,6*g);c.fillStyle='#120616';R(c,x-13,y-7*g,26,3);c.fillStyle=CREAM[2];R(c,x-3,y-7*g,6,7*g);c.fillStyle=p.t>p.arm&&p.t%30<15?'#eaffa0':'#cfe06a';R(c,x-6,y-14*g,3,3);R(c,x+2,y-17*g,3,2);R(c,x+5,y-12*g,2,2);break}
    case'shroom':{const g=p.t<7?p.t/7*1.15:p.t>36?Math.max(0,1-(p.t-36)/10):1,H_=58*g;c.fillStyle=CREAM[1];R(c,x-7,y-H_,14,H_);c.fillStyle=CREAM[3];R(c,x-5,y-H_,5,H_);for(let i=0;i<22*g;i++){const w=Math.sqrt(1-(i/22/g)**2)*30*g;c.fillStyle=i<3?'#260a38':i<10?'#5b1f86':'#8a3bbd';R(c,x-w,y-H_-i,w*2,1);c.fillStyle='#b768e0';R(c,x-w+2,y-H_-i,w*.6,i>4?1:0)}c.fillStyle='#e4f28e';if(g>.8){disc(c,x-13,y-H_-9,4);disc(c,x+4,y-H_-15,4);disc(c,x+17,y-H_-6,3)}break}
    case'tent':{const g=p.t<6?p.t/6:p.t>p.life-9?(p.life-p.t)/9:1,H_=p.h*1.08*g,q=p.ramp,wd=q===WOOD;c.fillStyle=q[0];R(c,x-p.w*.4,y-2,p.w*.8,3);for(let i=0;i<H_;i++){const u=i/p.h,w=Math.max(1.5,p.w*.3*(1-u*.85)),cx=x+Math.sin(u*(wd?4:6)+p.seed+p.t*(wd?.02:.12))*u*(wd?7:15);c.fillStyle=q[0];R(c,cx-w-1,y-i,w*2+2,1);c.fillStyle=q[2];R(c,cx-w,y-i,w*2,1);c.fillStyle=q[3];R(c,cx-w,y-i,w*.8,1);if(wd){if(i%13===6){c.fillStyle=q[1];R(c,cx+w*.2,y-i,w*.8,2);c.fillStyle=LEAF[3];R(c,cx+(i%2?w:-w-4),y-i-2,5,3)}}else if(i%6<3){c.fillStyle=q[4];R(c,cx+w*.3,y-i,2,1)}}break}
    case'aval':for(let i=0;i<34;i++){const q=hsh(i)*70,h=hsh(i+9)*66*(1-q/90),r=8+hsh(i+3)*11;c.fillStyle=WHT[1+(i%4)];disc(c,x-f*(q-30)+Math.sin(p.t*.4+i)*3,y-h*(.8+.2*Math.sin(p.t*.5+i)),r)}break;
    case'ship':{const a=Math.min(1,p.t/16,(p.life-p.t)/16),d=p.o.face,B=(X,Y,w,h)=>R(c,x+(d>0?X:-X-w),y+Y,w,h);c.globalAlpha=a*.85;c.fillStyle='#1a3a44';for(let i=0;i<20;i++)B(-46+i*.9,i-2,96-i*1.6,1);c.fillStyle='#2f6a70';B(-46,-4,98,3);B(-50,-14,22,11);c.fillStyle='#8dffd6';for(let i=0;i<5;i++)B(-28+i*15,5,5,4);c.fillStyle='#1a3a44';B(-20,-64,3,62);B(16,-58,3,56);c.fillStyle='#5fb8a8';for(let i=0;i<34;i++){const w=Math.sin(i/34*3.1)*6+18;if((i*7)%23>2){B(-17,-60+i,w,1);B(19,-54+i,w*.85,1)}}c.fillStyle='#0c1c22';B(-9,-50,7,6);B(-7,-44,3,3);c.globalAlpha=1;break}
    case'arrow':case'farrow':case'parrow':{const big=p.k!=='arrow',l=p.k==='parrow'?26:14,sl=p.vy/(p.vx||1);for(let i=0;i<l+10;i++){const xx=x-f*i,yy=y-sl*f*i;c.fillStyle=i<4?ICE[4]:i<l?ICE[3]:ICE[2];if(i>=l&&(i+p.t)%2)continue;R(c,xx,yy-(i<3?1:0),1,i<3?3:1);if(big&&i<l){c.fillStyle=ICE[i%3?2:3];R(c,xx,yy-(i<8?2:1),1,1);R(c,xx,yy+(i<8?2:1),1,1)}}if(p.k==='farrow'){c.fillStyle='#b4ecfb';for(let i=0;i<6;i++){const a=p.t*.3+i*TAU/6;R(c,x+Math.cos(a)*7,y+Math.sin(a)*7,2,2)}}break}
    case'shard':for(let i=-7;i<=7;i++){const h=Math.round((1-Math.abs(i)/7.5)*3);c.fillStyle=i*f>2?ICE[4]:ICE[3];R(c,x+i,y-h,1,h);c.fillStyle=ICE[2];R(c,x+i,y,1,h)}c.fillStyle=ICE[2];for(let i=0;i<4;i++)R(c,x-f*(10+i*4),y+Math.sin(p.t+i)*2,2,1);break;
    case'wave':const q=p.ramp||FIRE;flameCol(c,x,y,24,40,t,q,p.seed);flameCol(c,x-f*12,y,16,24,t+3,q,p.seed+2);flameCol(c,x-f*22,y,10,13,t+5,q,p.seed+4);break;
    case'column':{const h=p.t<6?8:p.t<24?Math.min(1,(p.t-5)/4)*128:128*(1-(p.t-24)/11);flameCol(c,x,y,p.t<6?26:p.w*(p.t<24?1:1-(p.t-24)/14),Math.max(4,h),t,p.ramp||FIRE,p.seed);break}
    case'rock':{const a=p.t*.16;for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){const d=i*i+j*j;if(d>104+Math.sin(Math.atan2(j,i)*5+a)*16)continue;const u=i*Math.cos(a)+j*Math.sin(a),v=-i*Math.sin(a)+j*Math.cos(a);c.fillStyle=d>86?ROCK[0]:Math.abs(u-Math.sin(v*.6)*2)<1||Math.abs(v+u*.4)<.8?FIRE[3]:-i-j>5?ROCK[4]:-i-j>-4?ROCK[3]:ROCK[2];R(c,x+i,y+j,1,1)}break}
    case'quake':for(let i=0;i<4;i++){const h=6+((p.t*3+i*7)%14);const q=p.ramp||ROCK;c.fillStyle=q[2];R(c,x-f*i*6-3,y-h,6,h);c.fillStyle=q[4];R(c,x-f*i*6-3,y-h,6,2);c.fillStyle=FIRE[3];R(c,x-f*i*6-1,y-h+3,1,h-3)}break;
    case'rain':for(let i=0;i<16;i++){c.fillStyle=ICE[i<4?4:i<10?3:2];R(c,x-i*.18,y-i,i<3?2:1,1)}break;
    case'spike':{const g=p.t<4?p.t/4:p.t>18?1-(p.t-18)/9:1;for(const[o,q,w]of[[0,1,7],[-7,.6,5],[6,.5,5]]){const H_=p.h*q*g;for(let i=0;i<H_;i++){const w2=w*(1-i/H_);c.fillStyle=ICE[1];R(c,x+o-w2-1+i*.08*p.o.face,y-i,Math.ceil(w2*2)+2,1);c.fillStyle=ICE[4];R(c,x+o-w2+i*.08*p.o.face,y-i,Math.max(1,Math.ceil(w2*.7)),1);c.fillStyle=ICE[2];R(c,x+o+i*.08*p.o.face,y-i,Math.ceil(w2),1)}}break}
    case'storm':{const a=Math.min(1,p.t/12,(p.life-p.t)/14);for(let i=0;i<60*a;i+=2){const w=10+i*.32,o=Math.sin(p.t*.22+i*.13)*w;c.fillStyle=ICE[(i/2+p.t>>2)%4?3:2];R(c,x-w+Math.sin(p.t*.1+i)*2,y-i,Math.round(w*.5),1);R(c,x+o*.6,y-i,Math.round(w*.55),1);c.fillStyle='#ffffff';R(c,x+o,y-i,3,1)}break}
    case'none':break;case'mark':if(p.t%8<5){c.fillStyle=(p.ramp||ICE)[3];for(let i=0;i<9;i++)R(c,x-26+i*6,y,4,1);c.fillStyle='#fff';R(c,x-1,y-4,2,8)}break;
    case'crystal':for(let q=p.sc||1,i=Math.round(-44*q);i<=30*q;i++){const w=(i<0?(1+i/44/q)*20:(1-i/30/q)*20)*q;c.fillStyle=ICE[1];R(c,x-w-1,y+i,Math.ceil(w*2)+2,1);c.fillStyle=ICE[4];R(c,x-w,y+i,Math.ceil(w*.6),1);c.fillStyle=ICE[3];R(c,x-w*.4,y+i,Math.ceil(w*.7),1);c.fillStyle=ICE[2];R(c,x+w*.3,y+i,Math.ceil(w*.7),1)}break;
    case'boom':{const r=(p.w/2)*(.5+k*.6),q=p.ice?ICE:FIRE;c.globalAlpha=1-k*.6;for(let i=0;i<4;i++){c.fillStyle=q[1+i];for(let a=0;a<TAU;a+=.12){const z=r*(1-i*.2);R(c,x+Math.cos(a)*z,y+p.oy*.4+Math.sin(a)*z*.55,4-i*.5,4-i*.5)}}c.globalAlpha=1;break}
  }}
const f0=p=>p.o.face;
function drawCar(c,x,y,s,t){const B=(X,Y,w,h,q)=>{c.fillStyle=q;R(c,x+(s>0?X:-X-w),y+Y,w,h)};B(-24,-6,48,5,'#14121c');B(-22,-17,44,12,'#c92a30');B(-22,-17,44,3,'#ff9a80');B(-22,-8,44,2,'#8c1722');B(10,-22,10,6,'#c92a30');B(-14,-25,12,9,'#3c0810');B(4,-24,2,8,'#c9ccd2');B(19,-14,4,4,'#fff4bd');B(-25,-8,50,3,'#e8e4f0');B(-20,-62,2,46,'#666a7a');for(let i=0;i<3;i++)B(-20+Math.sin(t+i)*3,-64-i*2,2,2,i%2?'#fff':'#58d0ff')}
function drawFx(c,e){if(e.l<0)return;const k=e.l/e.m,r=e.ramp;switch(e.k){
  case'hair':{const n=Math.hypot(e.x2-e.x,e.y2-e.y)*Math.min(1,k*3.4)|0,L=Math.hypot(e.x2-e.x,e.y2-e.y)||1;for(let q=0;q<5;q++)for(let i=0;i<n;i+=2){const u=i/L,w=Math.sin(u*9+q*1.3+e.l*.5)*(7-q*.6)*Math.sin(u*3.1+.2);c.fillStyle=e.ramp[1+(q+(i>>3))%4];R(c,lerp(e.x,e.x2,u),lerp(e.y,e.y2,u)+w+(q-2)*1.6,3,2)}break}
  case'zap':{const n=Math.max(4,Math.hypot(e.x2-e.x,e.y2-e.y)/11|0);for(let q=0;q<2;q++){let px=e.x,py=e.y;for(let i=1;i<=n;i++){const j=i===n?0:1,x=lerp(e.x,e.x2,i/n)+(hsh(e.s+i+q*40+(e.l>>1)*7)-.5)*17*j,y=lerp(e.y,e.y2,i/n)+(hsh(e.s+i*3+q*50+(e.l>>1)*5)-.5)*17*j,m=Math.ceil(Math.max(Math.abs(x-px),Math.abs(y-py)))||1;for(let z=0;z<m;z++){const X=lerp(px,x,z/m),Y=lerp(py,y,z/m);if(!q){c.fillStyle=k<.6?BLT[2]:BLT[1];R(c,X-1,Y-1,3,3)}c.fillStyle=k<.4?'#fff':BLT[3];R(c,X,Y,1,1)}px=x;py=y}}break}
  case'slash':{const f=e.f,y=f.y-f.c.h*.5;band(c,f.x+f.face*4,y,e.r-e.w,e.r+6,e.a0,e.a1,r,k,e.face);break}
  case'thrust':{const f=e.f,y=f.y-24,l=e.r*(.5+.5*Math.min(1,k*3));for(let i=8;i<l;i++){const w=Math.sin((i-8)/(l-8)*Math.PI)*5*(1-k);c.fillStyle=r[3];R(c,f.x+e.face*i,y-w,1,Math.ceil(w*2));c.fillStyle=r[4];R(c,f.x+e.face*i,y-w*.4,1,Math.ceil(w*.8)+(k<.6?1:0))}break}
  case'whoosh':{const f=e.f;band(c,f.x+f.face*18,f.y-28,14,30,150,40,ROCK.map((q,i)=>i>2?FIRE[i]:q),k,e.face);break}
  case'cut':{const a=rad(e.a),L=120,w=(1-k)*4.5,n=L*Math.min(1,k*5);for(let i=-n;i<n;i++){const z=w*(1-Math.abs(i)/L);if(z<.3)continue;const x=e.x+Math.sin(a)*i,y=e.y+Math.cos(a)*i;c.fillStyle=r[3];R(c,x-z/2,y-z/2,Math.ceil(z),Math.ceil(z));if(z>2){c.fillStyle='#fff';R(c,x,y,1,1)}}break}
  case'spark':case'impact':{const big=e.k==='impact',n=big?10:6,L=(big?30:16)*Math.sqrt(k);if(k<.35){c.fillStyle='#fff';disc(c,e.x,e.y,(big?11:6)*(1-k*2));}for(let i=0;i<n;i++){const a=i*TAU/n+e.x,l=L*(i%2?1:.65);for(let j=l*.45;j<l;j++){c.fillStyle=r[j>l*.8?4:3];R(c,e.x+Math.cos(a)*j,e.y+Math.sin(a)*j,big&&k<.5?2:1,big&&k<.5?2:1)}}if(big)ring(c,e.x,e.y,26*k+4,r[2],k);break}
  case'ring':ring(c,e.x,e.y,8+30*k,r[3],k);ring(c,e.x,e.y,4+20*k,r[4],k);break;
  case'ghost':{const fr=flash(frame(e.id,e.an,e.at,e.alt,e.S||1),e.col);c.globalAlpha=.5*(1-k);blit(c,fr,e.x,e.y,e.face);c.globalAlpha=1;break}
}}
function ring(c,x,y,r,col,k){c.fillStyle=col;const s=k<.4?2:1;for(let a=0;a<TAU;a+=1/r)R(c,x+Math.cos(a)*r,y+Math.sin(a)*r,s,s)}
function blit(c,fr,x,y,face){const S=fr.S||1,gx=Math.round(GX*S),gy=Math.round(GY*S);x=Math.round(x);y=Math.round(y);if(face>0)c.drawImage(fr,x-gx,y-gy);else{c.save();c.translate(x,0);c.scale(-1,1);c.drawImage(fr,-gx,y-gy);c.restore()}}
function drawFighter(c,g,f){
  const sh=f.c.w+6,gy=PLATS.find(p=>f.x>p.x&&f.x<p.x+p.w&&f.y<=p.y+1)?.y??GROUND,q=clamp(1-(gy-f.y)/130,.3,1);
  if(!f.hide){c.fillStyle='rgba(8,2,6,.55)';R(c,f.x-sh*q,gy,Math.round(sh*2*q),2);R(c,f.x-sh*q*.7,gy+2,Math.round(sh*1.4*q),1)}
  if(f.hide)return;const[a,t]=animOf(f),fr=frame(f.id,a,t,f.alt,f.S,f.hat),jx=f.st==='frozen'&&f.frz<18?(f.frz%4<2?1:-1):f.st==='held'?(g.t%4<2?1:-1):g.stop&&f.flash?(g.stop%2?1:-1):0;
  if(f.mvn==='ul'&&f.st==='move'&&g.t%8<4){const o=flash(fr,f.c.col);for(const[x,y]of[[-1,0],[1,0],[0,-1]])blit(c,o,f.x+x,f.y+y,f.face)}
  blit(c,f.flash>1&&!g.noFlash&&(g.stop?g.stop%6>3:f.flash>2)?flash(fr):fr,f.x+jx,f.y,f.face);
  if(g.ar.amb){c.globalAlpha=.13;blit(c,flash(fr,g.ar.amb),f.x+jx,f.y,f.face);c.globalAlpha=1}
  if(f.st==='frozen'){c.globalAlpha=.55;blit(c,flash(fr,'#8fe0ff'),f.x+jx,f.y,f.face);c.globalAlpha=1;c.fillStyle='#fff';for(let i=0;i<7;i++)R(c,f.x-12+i*4,f.y-6-((i*13)%f.c.h),2,2)}
  else if(f.slow>0){c.globalAlpha=.28;blit(c,flash(fr,'#8fe0ff'),f.x,f.y,f.face);c.globalAlpha=1}
  if(f.bark>0&&(f.bark>40||f.bark%6<3)){c.fillStyle=LEAF[3];for(let i=0;i<9;i++){const a=g.t*.05+i*TAU/9;R(c,f.x+Math.cos(a)*(f.c.w+7),f.y-f.c.h*.5+Math.sin(a)*f.c.h*.5,3,3)}}
  if(f.poi>0&&g.t%4<2){c.globalAlpha=.25;blit(c,flash(fr,'#b7e04a'),f.x,f.y,f.face);c.globalAlpha=1}
  if(f.st==='stun')for(let i=0;i<4;i++){const a=g.t*.12+i*TAU/4;c.fillStyle=i%2?'#ffe27a':'#fff';R(c,f.x+Math.cos(a)*12,f.y-f.c.h-6+Math.sin(a)*3,2,2)}
}
function render(c,g){
  const vw=g.vw,sx=g.shk?Math.round((Math.random()-.5)*g.shk):0,sy=g.shk?Math.round((Math.random()-.5)*g.shk*.7):0,cam=Math.round(g.cam);
  c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;c.translate(sx,sy);g.ar.back(c,cam,vw,g.t);
  if(g.ts>0){c.fillStyle='rgba(20,120,120,.42)';c.fillRect(-20,-20,vw+40,VH+40)}if(g.red){c.fillStyle='rgba(120,10,16,.38)';c.fillRect(-20,-20,vw+40,VH+40)}const dk=g.cine>0?.66:g.dark?.55:g.snow?.35:0;if(dk){c.fillStyle=g.snow?`rgba(12,34,66,${dk+.1})`:`rgba(6,2,14,${dk})`;c.fillRect(-20,-20,vw+40,VH+40)}
  c.translate(-cam,0);
  if(g.gey&&g.gey.k!=='geyser'){const q=g.gey;if(q.k==='car'){if(q.t<70){c.fillStyle=q.t%12<6?'#ffd05a':'#c92a30';const x=q.s>0?cam+4:cam+vw-14;for(let i=0;i<3;i++)R(c,x+(q.s>0?i*5:-i*5),GROUND-22-i%2*2,4,12)}else drawCar(c,q.x,GROUND,q.s,g.t)}
    else if(q.k==='rock'){if(q.t<92){c.fillStyle=q.t%12<6?'#fff1dc':'#c9431a';R(c,q.x-16,GROUND,32,1);if(q.t>70)drawProj(c,{k:'ball',ramp:SAND,r:14,x:q.x,y:lerp(-20,GROUND-12,((q.t-70)/22)**2),vx:1,t:q.t,life:9},g.t)}}
    else if(q.k==='icicle'||q.k==='lamp'){const w=q.k==='lamp'?28:16;if(q.t<92){c.fillStyle=q.t%12<6?'#fff1dc':'#c9431a';R(c,q.x-w,GROUND,w*2,1);const y=q.t<78?(q.k==='lamp'?-6+Math.sin(q.t*.5)*2:-14+q.t*.2):lerp(0,GROUND-22,((q.t-78)/14)**2);if(q.k==='icicle')drawProj(c,{k:'crystal',x:q.x,y:y,t:1,life:9,sc:.72,o:g.f[0]},g.t);else{c.fillStyle=GOLD[1];R(c,q.x-1,y-200,2,200);c.fillStyle=GOLD[2];R(c,q.x-26,y,52,4);R(c,q.x-14,y+8,28,3);R(c,q.x-3,y,6,14);c.fillStyle=GOLD[4];R(c,q.x-26,y,52,1);for(const i of[-26,-13,0,13,24]){c.fillStyle=BONE[3];R(c,q.x+i-1,y-6,3,6);flameCol(c,q.x+i,y-6,5,8,g.t,FIRE,i)}}}}
    else if(q.k==='gas'){c.fillStyle=q.t<50?(q.t%10<5?POIS[3]:POIS[2]):POIS[2];R(c,q.x-36,GROUND,72,1);if(q.t<230)drawProj(c,{k:'mine',x:q.x,y:GROUND,t:q.t,arm:0,life:9,o:g.f[0]},g.t)}
    else{c.fillStyle=q.t<80?(q.t%8<4?BLT[3]:BLT[1]):'#fff';R(c,q.x-46,GROUND,92,2);if(q.t>=80&&q.t<116){c.globalAlpha=.35;c.fillStyle=BLT[2];R(c,q.x-46,GROUND-14,92,14);c.globalAlpha=1}}}
  else if(g.gey){const q=g.gey;if(q.t<80){c.fillStyle=q.t%10<5?FIRE[3]:FIRE[1];R(c,q.x-14,GROUND,28,2);R(c,q.x-9,GROUND+2,18,1)}else flameCol(c,q.x,GROUND+2,28,q.t<88?(q.t-80)*13:q.t<112?104:104*(1-(q.t-112)/13),g.t,FIRE)}
  for(const p of g.P)if(BK.has(p.k))drawProj(c,p,g.t);
  for(const e of g.fx)if(e.k==='ghost')drawFx(c,e);
  const o=g.f.slice().sort((a,b)=>(a.st==='move')-(b.st==='move'));for(const f of o)drawFighter(c,g,f);
  for(const p of g.P)if(!BK.has(p.k))drawProj(c,p,g.t);
  for(const p of g.parts){const k=p.l/p.m,s=p.s>2?Math.max(1,Math.round(p.s*(1-k)+1)):p.s;c.fillStyle=p.ramp[k<.2?4:k<.45?3:k<.75?2:1];R(c,p.x,p.y,s,s)}
  for(const e of g.fx)if(e.k!=='ghost')drawFx(c,e);
  c.translate(cam,0);g.ar.front(c,cam,vw,g.t);
  if(g.snow){const a=Math.min(1,g.snow/14);c.globalAlpha=a;for(let i=0;i<130;i++){const s=1+hsh(i)*2.4,x=((hsh(i+5)*700-g.t*s*3.4)%(vw+30)+vw+30)%(vw+30),y=((hsh(i+40)*300+g.t*s*1.1)%VH);c.fillStyle=i%3?'#e6f7ff':'#9bd6f2';R(c,x,y,i%4?2:5,1+(i%7===0))}c.globalAlpha=1}
  if(g.fl){c.globalAlpha=g.fl/9;c.fillStyle=g.flc;c.fillRect(-20,-20,vw+40,VH+40);c.globalAlpha=1}
}

// ---- Bilgisayar rakip: oyuncuyla aynı tuşlara basar, hile yapmaz ----
const LV=[{n:'Kolay',th:26,blk:.12,ag:.38,ul:.35,parry:0},{n:'Normal',th:15,blk:.38,ag:.62,ul:.7,parry:.12},{n:'Zor',th:8,blk:.66,ag:.86,ul:1,parry:.3}];
class AI{
  constructor(g,i,lv){this.g=g;this.i=i;this.l=LV[lv];this.w=0;this.hold=0;this.mode='in';this.mt=0}
  step(){
    const g=this.g,f=g.f[this.i],o=g.other(f),i=f.in,l=this.l,r=()=>g.rnd();if(g.phase!=='fight'){i.l=i.r=i.b=0;return}
    if(this.hold>0){this.hold--;i.b=1;i.l=i.r=0;return}i.b=0;
    const d=Math.abs(o.x-f.x),s=Math.sign(o.x-f.x)||1,dy=o.y-f.y,go=v=>{i.r=v>0?1:0;i.l=v<0?1:0};
    if(f.st==='move'&&f.con&&f.t>4){ // kombo devamı
      if(r()<l.ag*.45){const q=r();if(f.en>=100&&q<l.ul*.4)press(i,'u');else if(f.cd<=0&&q<.4)press(i,'s');else if(q<.55)press(i,'h');else press(i,'a')}
      if(f.mvn==='hv'&&r()<l.ag*.2){press(i,'j');press(i,'a')}return}
    if(!f.ground&&d<44&&Math.abs(dy)<50&&r()<l.ag*.2)press(i,'a');
    if(g.gey&&g.gey.t>30&&g.gey.t<110&&Math.abs(g.gey.x-f.x)<34&&r()<.1+l.ag*.2){go(Math.sign(f.x-g.gey.x)||-s);if(r()<.3)press(i,'d');this.w=8;return}
    if(--this.w>0)return;this.w=l.th*(.6+r()*.8);
    const threat=o.st==='move'&&o.mv&&o.mv.hits&&d<(o.mv.hits[0].b[2]||40)+26&&o.t<o.mv.hits[0].a[1],pr=g.P.find(p=>p.o===o&&p.w&&Math.abs(p.x-f.x)<90&&(Math.sign(p.vx)===Math.sign(f.x-p.x)||!p.vx));
    if((threat||pr)&&r()<l.blk){const q=r();if(q<.6||f.dcd>0||f.boss)this.hold=(threat?16:22)+(r()*10|0);else if(q<.8){press(i,'d');go(pr&&!threat?s:-s)}else press(i,'j');return}
    if(o.st==='down'||o.st==='getup'){if(f.c.ranged){go(d<110?-s:0)}else go(d>54?s:d<34?-s:0);return}
    if(f.en>=100&&r()<l.ul){const near=f.c.ai.ul+(f.boss?60:0);if(d<near&&o.ground&&(o.st!=='block'||r()<.2)){press(i,'u');go(0);return}}
    if(f.cd<=0&&r()<l.ag*.45){const w=f.c.ai.sp;if((!f.c.ai.low||f.hp<(f.hist[0]?.[2]??0)-90)&&d>w[0]&&d<w[1]&&Math.abs(dy)<30){press(i,'s');go(0);return}}
    if(dy<-26&&d<130){press(i,'j');go(s);if(d<50)press(i,'a');return}
    if(--this.mt<0){this.mt=3+r()*6;const q=r();this.mode=f.c.ranged?(q<.62?'far':'in'):(q<.8?'in':q<.9?'wait':'far')}
    const reach=f.c.ranged?(this.mode==='far'?210:120):f.c.rng*(f.S>1?1.45:1)+o.c.w-6;
    if(f.c.ranged&&d<78&&r()<.55){if(d<44&&r()<l.ag){press(i,r()<.6?'a':'h');go(0);return}go(-s);if(f.dcd<=0&&r()<.3)press(i,'d');else if(r()<.25)press(i,'j');return}
    if(d<=reach){go(0);if(r()<l.ag){const q=r();if(q<.74)press(i,'a');else if(q<.94)press(i,'h');else if(!f.c.ranged){press(i,'j');go(s)}}else if(this.mode==='wait'||r()<.3)go(-s);return}
    go(this.mode==='wait'?(r()<.5?-s:0):s);
    if(this.mode==='in'&&d>90&&f.dcd<=0&&r()<l.ag*.18)press(i,'d');else if(this.mode==='in'&&d<110&&d>60&&r()<.12)press(i,'j');
  }
}

// ---- Ses: dosya yok, hepsi anında üretilir ----
const Snd=(()=>{
  let ac,mg,sg,nb,tm,step=0,next=0,mode='menu',key=0,tempo=148;const v={m:.5,s:.8};
  function init(){if(ac){if(ac.state==='suspended')ac.resume().catch(()=>{});return}try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
    const cp=ac.createDynamicsCompressor();cp.connect(ac.destination);mg=ac.createGain();sg=ac.createGain();mg.connect(cp);sg.connect(cp);vol();
    nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;next=ac.currentTime+.1;tm=setInterval(seq,50)}
  function vol(){if(!ac)return;mg.gain.value=v.m*.34;sg.gain.value=v.s*.6}
  function tone(o,f0,f1,d,g,type='square',t=ac.currentTime){const q=ac.createOscillator(),a=ac.createGain();q.type=type;q.frequency.setValueAtTime(f0,t);q.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+d);q.connect(a).connect(o);q.start(t);q.stop(t+d+.02)}
  function nz(o,f0,f1,d,g,type='bandpass',q=1,t=ac.currentTime){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),a=ac.createGain();s.buffer=nb;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+d);a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(a).connect(o);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
  const S={
    swing:()=>nz(sg,900,2600,.12,.35),swingbig:()=>nz(sg,260,900,.24,.7),slash:()=>{nz(sg,3000,7000,.09,.4);tone(sg,1800,700,.07,.1,'sawtooth')},
    hit:()=>{nz(sg,1800,300,.1,.8,'lowpass');tone(sg,240,90,.09,.4)},hith:()=>{nz(sg,2200,160,.2,1.1,'lowpass');tone(sg,180,45,.2,.7)},hitbig:()=>{nz(sg,900,80,.32,1.4,'lowpass');tone(sg,110,30,.34,1,'sine')},
    block:()=>{tone(sg,520,380,.09,.22);nz(sg,3400,1800,.06,.3)},parry:()=>{tone(sg,1250,1900,.28,.22,'triangle');tone(sg,1880,2500,.34,.16,'sine')},break:()=>{nz(sg,4200,500,.4,.8);tone(sg,700,90,.34,.3,'sawtooth')},
    jump:()=>tone(sg,230,480,.11,.13),land:()=>nz(sg,420,120,.08,.45,'lowpass'),dash:()=>nz(sg,1500,500,.16,.4),thud:()=>{nz(sg,320,60,.18,.9,'lowpass');tone(sg,90,35,.18,.6,'sine')},
    boom:()=>{nz(sg,900,40,.75,1.5,'lowpass');tone(sg,95,24,.7,1.1,'sine')},fire:()=>nz(sg,500,1800,.4,.55,'bandpass',.6),bubble:()=>{for(let i=0;i<4;i++)tone(sg,140+i*40,320+i*60,.09,.14,'sine',ac.currentTime+i*.11)},
    vanish:()=>{nz(sg,2600,300,.3,.5);tone(sg,620,120,.28,.14,'triangle')},bow:()=>{tone(sg,420,190,.09,.2,'triangle');nz(sg,2600,4200,.1,.28)},bow2:()=>{tone(sg,300,900,.16,.2,'sawtooth');nz(sg,1500,5200,.24,.5)},
    ice:()=>{tone(sg,1900,2700,.09,.12,'triangle');nz(sg,5200,7500,.09,.2)},ice2:()=>{for(let i=0;i<4;i++)tone(sg,2300-i*330,2900-i*300,.16,.11,'triangle',ac.currentTime+i*.035);nz(sg,6000,1200,.34,.5)},wind:()=>nz(sg,420,1300,1.1,.6,'bandpass',.8),
    zap:()=>{nz(sg,6500,900,.18,.7,'highpass');tone(sg,1700,110,.16,.28,'sawtooth')},holy:()=>[880,1109,1319,1760].forEach((f,i)=>tone(sg,f,f*1.01,.36,.09,'sine',ac.currentTime+i*.03)),splash:()=>{nz(sg,1200,300,.4,.7,'bandpass',.6);tone(sg,320,80,.24,.3,'sine')},boing:()=>{tone(sg,160,620,.18,.3,'sine');tone(sg,620,300,.16,.16,'sine',ac.currentTime+.14)},puff:()=>nz(sg,1800,240,.4,.65,'lowpass'),laser:()=>tone(sg,1500,260,.13,.18,'square'),beam:()=>{tone(sg,190,150,.9,.4,'sawtooth');tone(sg,96,80,.9,.5,'square');nz(sg,3000,2200,.9,.35)},charge:()=>{tone(sg,110,900,.55,.17,'sawtooth');nz(sg,400,3800,.55,.24)},
    roar:()=>{tone(sg,130,52,.75,.7,'sawtooth');tone(sg,97,40,.75,.5,'square');nz(sg,700,160,.75,.9,'lowpass')},heal:()=>[523,659,784].forEach((f,i)=>tone(sg,f,f*1.02,.24,.12,'triangle',ac.currentTime+i*.07)),rewind:()=>{tone(sg,260,1500,.42,.16,'triangle');nz(sg,900,5200,.42,.25)},timestop:()=>{tone(sg,1300,70,.75,.3,'triangle');nz(sg,5200,160,.8,.5)},coin:()=>{tone(sg,988,988,.07,.12);tone(sg,1319,1319,.2,.12,'square',ac.currentTime+.07)},
    note1:()=>tone(sg,523,520,.5,.2,'triangle'),note2:()=>tone(sg,659,655,.5,.2,'triangle'),note3:()=>[392,494,587,784].forEach((f,i)=>tone(sg,f,f,.7,.12,'triangle',ac.currentTime+i*.03)),chord:()=>{for(const f of[98,147,196,294])tone(sg,f,f*.985,.42,.19,'sawtooth');nz(sg,2600,900,.18,.3)},hiss:()=>nz(sg,5200,7800,.42,.34,'highpass'),
    ult:()=>{tone(sg,70,420,.65,.35,'sawtooth');tone(sg,140,844,.65,.2,'square');nz(sg,200,5200,.7,.5)},ko:()=>{nz(sg,1400,30,1.1,1.6,'lowpass');tone(sg,220,28,1,.8,'sawtooth')},
    ui:()=>tone(sg,520,680,.05,.11),ok:()=>{tone(sg,520,520,.06,.13);tone(sg,784,784,.11,.13,'square',ac.currentTime+.06)},no:()=>tone(sg,200,130,.13,.16),bell:()=>{tone(sg,880,860,.5,.16,'triangle');tone(sg,1320,1300,.4,.08,'triangle')},
    win:()=>[523,659,784,1047].forEach((f,i)=>tone(sg,f,f,.26,.16,'square',ac.currentTime+i*.13)),lose:()=>[392,349,311,233].forEach((f,i)=>tone(sg,f,f*.98,.32,.16,'square',ac.currentTime+i*.17))};
  // 16'lık adımlarla müzik: ağır davul, zırhlı bas, tiz ezgi (re frigyen)
  const N=n=>146.83*Math.pow(2,(n+key)/12),B=[0,0,0,1,0,0,3,1,0,0,0,1,5,3,1,-2],B2=[-4,-4,-4,-2,-4,-4,0,-2,-5,-5,-5,-4,-2,-2,1,-2],L1=[12,,,13,,12,,,15,,13,,12,,8,,],L2=[7,,8,,,7,,5,,3,,5,,1,,,],L3=[12,,15,,17,,15,13,12,,13,,8,,7,,];
  function seq(){if(!ac||ac.state!=='running')return;if(next<ac.currentTime-.5)next=ac.currentTime+.05;const F=mode==='fight',d=60/(F?tempo:92)/4;
    while(next<ac.currentTime+.16){const s=step%16,b=Math.floor(step/16)%8,t=next,bs=(b%4<2?B:B2)[s];
      if(F){if(s%4===0||s===10)tone(mg,130,38,.15,1.1,'sine',t);if(s%8===4)nz(mg,1900,900,.13,.8,'bandpass',.7,t);if(s%2)nz(mg,8000,9000,.03,.22,'highpass',1,t);tone(mg,N(bs-24),N(bs-24),d*.9,.42,'sawtooth',t);const l=(b<2?L1:b<4?L2:b<6?L3:L1)[s];if(l!==undefined&&b!==1){tone(mg,N(l),N(l),d*2,.13,'square',t);tone(mg,N(l-12),N(l-12),d*2,.09,'triangle',t)}}
      else{if(s===0||s===6)tone(mg,85,34,.4,.8,'sine',t);if(s%4===0)tone(mg,N((b%4<2?0:-4)-24),N((b%4<2?0:-4)-24),d*4,.3,'triangle',t);const l=(b%2?L2:L1)[s];if(l!==undefined)tone(mg,N(l-12),N(l-12),d*5,.13,'triangle',t);if(s%4===2)tone(mg,N([0,3,7,8][(step>>2)%4]),N([0,3,7,8][(step>>2)%4]),d*3,.045,'square',t)}
      step++;next+=d}}
  return{init,v,vol,music:(m,k=0,t=148)=>{if(mode!==m||key!==k){mode=m;key=k;tempo=t;step=0}},play:n=>{if(ac&&ac.state==='running'&&S[n])try{S[n]()}catch(e){}},pause:p=>{if(ac)(p?ac.suspend():ac.resume()).catch(()=>{})}};
})();

// ---- Ekranlar, kontroller, kayıt ----
const $=s=>document.querySelector(s),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const cv=$('#cv'),cx=cv.getContext('2d'),KEY='pixelsavas1';
let save={set:{m:.5,s:.8,shake:1,flash:1,haz:1,lv:1},win:0,loss:0,combo:0,cups:0,by:{},last:'ignar'};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&typeof s==='object')save={...save,...s,set:{...save.set,...s.set},by:{...s.by}}}catch(e){}
if(!CHARS[save.last])save.last='ignar';save.set.lv=clamp(save.set.lv|0,0,2);
const NW=WORLDS.length*4;
{const o=(v,d)=>v&&typeof v==='object'&&!Array.isArray(v)?v:d,a=v=>Array.isArray(v)?v:[],n=v=>Number.isFinite(v)?Math.max(0,v):0;Object.assign(save,{coin:n(save.coin),xp:o(save.xp,{}),own:a(save.own).filter(x=>CHARS[x]),cos:o(save.cos,{}),ocos:a(save.ocos),hat:o(save.hat,{}),ohat:a(save.ohat).filter(x=>HATS[x]),story:Math.min(NW,n(save.story)|0),surv:n(save.surv),ach:o(save.ach,{}),cnt:o(save.cnt,{}),day:o(save.day,{})})}
const FREE=['ignar','magmor','kage','boreal','nivara'],owns=id=>FREE.includes(id)||save.own.includes(id),price=id=>CHARS[id].cls==='Efsanevi'?900:300,lvOf=id=>Math.min(20,1+Math.floor(Math.sqrt((save.xp[id]||0)/60))),lvXp=l=>(l-1)*(l-1)*60,altOf=id=>save.cos[id]|0,hatOf=id=>HATS[save.hat[id]]?save.hat[id]:'',COSP=[0,120,120,160,220];
if(!owns(save.last))save.last='ignar';
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch(e){}};
const BOSSL=WORLDS.map(w=>[w.f[3][0],w.ar]).concat([['erlikhan','kale']]);let run=null,node=0,arPick='';let screen='menu',paused=false,mode='solo',pick=[null,null],who=0,sel=save.last,match=null,ais=[],cup=null,scale=3,tick=0,touchOn=matchMedia('(pointer:coarse)').matches;
const mob=()=>touchOn;

const ui={
  sfx:n=>{if(screen==='game')Snd.play(n)},
  layer:(x,y,cls,txt,ms,col)=>{if(screen!=='game')return;const e=el('b',cls,txt);if(col)e.style.color=col;e.style.left=clamp(x-g.cam,18,g.vw-18)*scale+'px';e.style.top=clamp(y,40,190)*scale+'px';$('#pops').append(e);setTimeout(()=>e.remove(),ms)},
  num(x,y,n,crit,col){this.nk=(this.nk|0)+1;this.layer(x+(this.nk%3-1)*13,y+4-(this.nk%4)*6,crit?'num crit':'num',n,620,col)},
  word(f,s,c){this.wk=(this.wk|0)+1;this.layer(f.x,f.y-f.c.h-10-(this.wk%3)*15,'word',s,900,c)},
  combo(a,n,d){const e=$('#cb'+g.f.indexOf(a));e.innerHTML='';e.append(el('b','',n),el('span','','vuruş'),el('i','',d+' hasar'));e.className='combo c'+g.f.indexOf(a)+' on';clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1100)},
  big(t,sub,ms){const e=$('#big');e.textContent='';e.append(el('b','',t));if(sub)e.append(el('span','',sub));e.className='';void e.offsetWidth;e.className='on';clearTimeout(e._t);e._t=setTimeout(()=>e.className='',ms)},
  round(n){if(screen!=='game')return;this.pips(g.wins);if(g.opt.train)return this.big('Antrenman','Can ve enerji kendiliğinden dolar',1200);if(g.opt.best1)return this.big(g.f[1].boss?g.f[1].c.name:mode==='surv'?(run.i+1)+'. dalga':'Tek raunt',g.f[1].boss?'Dengesini bozunca savunmasız kalır':'',1100);this.big(n+'. Raunt',n>2?'Son raunt':'',1000)},
  fight(){if(screen==='game'){this.big('Dövüş!','',650);Snd.play('bell')}},
  ko(w,t){if(screen==='game')this.big(t?'Süre doldu':'Nakavt!',w<0?'Berabere':g.f[w].c.name+' kazandı',2100)},
  pips(w){[0,1].forEach(i=>$('#pp'+i).innerHTML='<i></i><i></i>'.replace(/<i>/g,(m,o)=>w[i]>(o?1:0)?'<i class="on">':'<i>'))},
  cine(f){if(screen!=='game')return;const e=$('#cine'),i=g.f.indexOf(f);e.style.setProperty('--c',f.c.col);e.className='on s'+i;$('#cinen').textContent=f.c.un;$('#cinew').textContent=f.c.name;const c=$('#cinec'),x=c.getContext('2d');c.width=64;c.height=56;x.imageSmoothingEnabled=false;if(i){x.translate(64,0);x.scale(-1,1)}x.drawImage(headShot(f.id,64,56,f.alt),0,0)},
  cineEnd(){$('#cine').className=''},
  ev(k,f){if(screen==='game'&&f===g.f[0])gain(k,1)},
  matchEnd(w){if(screen!=='game'){attract();return}done(w)}
};
const g=new Game(ui);
function opts(){g.noShake=!save.set.shake;g.noFlash=!save.set.flash;Snd.v.m=save.set.m;Snd.v.s=save.set.s;Snd.vol()}
function attract(){const p=PLAY.slice().sort(()=>Math.random()-.5),k=Object.keys(ARENAS);g.start(p[0],p[1],{ar:k[Math.random()*k.length|0]});ais=[new AI(g,0,2),new AI(g,1,2)]}

// ---- maç akışı ----
const pl=(a,lv)=>({altA:altOf(a),hatA:hatOf(a),...(lv?{powA:1+(lvOf(a)-1)*.015,hpA:1+(lvOf(a)-1)*.02}:{})}),any=a=>a[Math.random()*a.length|0],KS=Object.keys(ARENAS);
const D3=()=>save.set.lv;
function go(a,b,o={}){Object.keys(keys).forEach(k=>delete keys[k]);pick=[a,b];screen='game';paused=false;$('#pops').textContent='';
  const q={train:mode==='train',noHaz:!save.set.haz||mode==='train',ar:o.ar||arPick||any(KS),altB:mode==='duo'?altOf(b):0,hatB:mode==='duo'?hatOf(b):'',...pl(a,['story','surv','boss'].includes(mode)),...o};if(o.boss){q.best1=1;q.time=120}go.last=[a,b,o];
  ais=[];if(mode==='solo')ais=[new AI(g,1,D3())];if(mode==='cup')ais=[new AI(g,1,run.i<1?0:run.i<3?1:2)];if(mode==='story'){const w=node>>2;ais=[new AI(g,1,q.boss?1:clamp(((w+1)/2+D3()-1)|0,0,2))]}if(mode==='surv')ais=[new AI(g,1,run.i<3?0:run.i<8?1:2)];if(mode==='boss')ais=[new AI(g,1,clamp(D3(),0,2))];
  show('game');g.start(a,b,q);const A=ARENAS[q.ar];Snd.music('fight',A.key,q.boss?164:148);if(CHARS[a]&&mode!=='train'&&owns(a))save.last=a;store();hudk='';
  [0,1].forEach(i=>{const f=g.f[i],c=$('#fc'+i),x=c.getContext('2d');$('#nm'+i).textContent=f.c.name;c.width=24;c.height=22;if(i){x.translate(24,0);x.scale(-1,1)}x.drawImage(headShot(f.id,24,22,f.alt,f.hat),0,0);$('#cb'+i).className='combo c'+i;$('#pp'+i).hidden=!!q.best1});g.ui.round(1)}
const BH=[.85,.95,1.05,1.1,1.2,1.2,1.25,1.35],BP=[.34,.37,.4,.42,.44,.45,.46,.48],bossOpt=(i,k=1)=>{const d=[.8,1,1.25][D3()];return{boss:1,hpB:BH[i]*(d>1?1.15:d<1?.85:1),powB:BP[i]*d*k}};
function startRun(a){const o=PLAY.filter(x=>x!==a).sort(()=>Math.random()-.5);
  if(mode==='cup'){run={i:0,q:o.slice(0,4)};return go(a,run.q[0])}
  if(mode==='boss'){run={i:0};return bossNext(a,0)}
  if(mode==='surv'){run={i:0};return survNext(a,0)}}
function bossNext(a,hp){const[b,ar]=BOSSL[run.i];go(a,b,{...bossOpt(run.i),ar,startHp:hp})}
function survNext(a,hp){const i=run.i,bo=i%6===5,b=bo?any(Object.keys(BOSS)):any(PLAY.filter(x=>x!==a&&x!==g.f[1]?.id));go(a,b,bo?{...bossOpt(Math.min(7,i/6|0)),ar:BOSS[b].ar,startHp:hp}:{best1:1,time:90,ar:any(KS),startHp:hp,hpB:Math.min(1.3,.5+i*.05),powB:Math.min(1.3,.55+i*.045)})}
function storyGo(a){const w=WORLDS[node>>2],k=node%4,b=w.f[k][0];go(a,b,k===3?{...bossOpt(node>>2),ar:w.ar}:{ar:w.ar,hpB:.72+node*.013,powB:.7+node*.013})}

// ---- seviye, altın, görev, başarım ----
const DAY=()=>{const d=new Date;return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const QP=[['win',3,'3 maç kazan'],['ult',5,'5 kere ulti kullan'],['par',4,'4 karşı saldırı yap'],['dmg',5000,'Toplam 5000 hasar ver'],['boss',1,'Bir boss yen'],['story',2,'Macerada 2 savaş kazan'],['surv',5,'Hayatta kalmada 5 dalga geç'],['fire',2,'2 maçı hiç raunt kaybetmeden kazan'],['match',5,'5 maç oyna']];
const ACH=[['win',1,'İlk kan','İlk maçını kazan'],['win',25,'Arena müdavimi','25 maç kazan'],['win',100,'Efsane','100 maç kazan'],['par',25,'Duvar gibi','25 karşı saldırı yap'],['ult',50,'Gösteri zamanı','50 ulti kullan'],['dmg',50000,'Yıkıcı','Toplam 50.000 hasar ver'],['boss',1,'Dev avcısı','Bir boss yen'],['boss',15,'Devlerin korkusu','15 boss yen'],['cmb',10,'Kombo ustası','10 vuruşluk kombo yap'],['srv',10,'Dayanıklı','Hayatta kalmada 10. dalgayı geç'],['cup',1,'Şampiyon','Bir turnuva kazan'],['sty',20,'Kıvılcım Taşıyıcı','İmparator Azhur’u yen'],['sty',28,'Son yankı','Macerayı bitir'],['own',20,'Kalabalık kadro','20 karakter aç'],['own',30,'Tam kadro','30 karakteri aç'],['lvl',10,'Usta','Bir karakteri 10. seviyeye çıkar']];
function daily(){const d=DAY();if(save.day.d!==d||!Array.isArray(save.day.q)){let h=[...d].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);const p=QP.map((_,i)=>i),q=[];while(q.length<3){h=(h*1664525+1013904223)>>>0;q.push(p.splice(h%p.length,1)[0])}save.day={d,q,p:[0,0,0],f:[0,0,0]}}return save.day}
const achV=k=>({cmb:save.combo,srv:save.surv,cup:save.cups,sty:save.story,own:PLAY.filter(owns).length,lvl:Math.max(...PLAY.map(lvOf))})[k]??(save.cnt[k]||0);
function gain(k,n){save.cnt[k]=(save.cnt[k]||0)+n;const d=daily();d.q.forEach((q,i)=>{const Q=QP[q];if(Q&&Q[0]===k&&!d.f[i]){d.p[i]=Math.min(Q[1],(d.p[i]||0)+n);if(d.p[i]>=Q[1]){d.f[i]=1;save.coin+=80;toast('Görev bitti: '+Q[2]+' (+80 altın)')}}})}
function checkAch(){ACH.forEach((a,i)=>{const id=a[0]+a[1];if(!save.ach[id]&&achV(a[0])>=a[1]){save.ach[id]=1;save.coin+=100;toast('Başarım: '+a[2]+' (+100 altın)')}})}
function toast(t){const e=el('div','toast',t);$('#toasts').append(e);Snd.play('coin');setTimeout(()=>e.remove(),4200)}
function unlock(id){if(!owns(id)){save.own.push(id);return 1}}

function done(w){const me=w===0,vs=mode==='duo',f=g.f[0],o=g.f[1],a=pick[0],L=[],btn=[];
  if(!vs){const l0=lvOf(a);save[me?'win':'loss']++;save.combo=Math.max(save.combo,g.best);gain('match',1);gain('ult',f.ulN||0);gain('dmg',Math.round(f.dealt||0));if(me){save.by[a]=(save.by[a]|0)+1;gain('win',1);if(!g.wins[1])gain('fire',1)}
    const c=(me?50+D3()*15:15)+(o.boss&&me?70:0),x=(me?60:25)+(o.boss&&me?60:0);save.coin+=c;save.xp[a]=(save.xp[a]||0)+x;L.push('+'+c+' altın, +'+x+' tecrübe');if(lvOf(a)>l0)L.push(CHARS[a].name+' '+lvOf(a)+'. seviyeye çıktı');if(o.boss&&me){gain('boss',1);if(mode==='boss'&&unlock(o.id))L.push(CHARS[o.id].name+' artık senin!')}}
  const F=g.f[w];let t=vs?F.c.name+' kazandı':me?'Zafer!':'Yenildin',s='';const again=()=>go(...go.last);
  if(mode==='cup'){if(me){run.i++;if(run.i>=run.q.length){save.cups++;save.coin+=200;t='Şampiyon!';s='Dört rakibi de devirdin. +200 altın ödül.';btn.push(['Yeniden turnuva',()=>openSelect('cup')])}else{s='Sıradaki rakip: '+CHARS[run.q[run.i]].name+' ('+(run.i+1)+'/4)';btn.push(['Sıradaki maç',()=>go(a,run.q[run.i])])}}else{s='Turnuvada '+run.i+' rakip yendin.';btn.push(['Bu maçı tekrar dene',again])}}
  else if(mode==='story'){const W=WORLDS[node>>2];if(me){gain('story',1);const nw=node===save.story;if(nw)save.story=node+1;if(unlock(o.id))L.push(CHARS[o.id].name+' artık senin, karakterlerine eklendi!');if(node===NW-1){t='Kıvılcım tamamlandı';s=ENDT}else if(node%4===3)s=W.n+' kurtuldu. Yeni dünya: '+WORLDS[(node>>2)+1].n+'.';btn.push([node<NW-1?'Sıradaki savaş':'Haritaya dön',()=>{if(node<NW-1){node++;brief(a)}else openMap()}])}else{s=o.boss?'İpucu: Vurdukça dengesi bozulur, o an savunmasız kalır.':'Bir daha dene, ya da başka karakter seç.';btn.push(['Tekrar dene',again],['Karakter değiştir',()=>openSelect('story')])}btn.push(['Harita',openMap])}
  else if(mode==='surv'){if(me){run.i++;gain('surv',1);save.surv=Math.max(save.surv,run.i);const h=Math.round(Math.min(f.max,Math.max(1,f.hp)+f.max*.35));s=run.i+'. dalgayı geçtin. Canın '+Math.round(h/f.max*100)+'% oldu.'+(run.i%6===5?' Sırada bir boss var!':'');btn.push(['Sıradaki dalga',()=>survNext(a,h)])}else{t='Buraya kadar';s=run.i+' dalga dayandın. Rekorun '+save.surv+'.';btn.push(['Yeniden başla',()=>startRun(a)])}}
  else if(mode==='boss'){if(me){run.i++;if(run.i>=BOSSL.length){t='Devlerin sonu';s='Bütün boss’ları devirdin. +300 altın ödül.';save.coin+=300;btn.push(['Yeniden',()=>openSelect('boss')])}else{const h=Math.round(Math.min(f.max,Math.max(1,f.hp)+f.max*.5));s='Sırada: '+BOSS[BOSSL[run.i][0]].n;btn.push(['Sıradaki boss',()=>bossNext(a,h)])}}else{s=run.i+' boss yendin. İpucu: Vurdukça dengesi bozulur, o an savunmasız kalır.';btn.push(['Bu boss’u tekrar dene',()=>bossNext(a,0)])}}
  else{s=(vs?'Skor ':F.c.name+', skor ')+Math.max(...g.wins)+'–'+Math.min(...g.wins)+'.'+(vs?'':' En uzun kombon: '+g.best+'.');btn.push(['Rövanş',again],['Karakter değiştir',()=>openSelect(mode)])}
  btn.push(['Ana menü',()=>home()]);checkAch();store();Snd.play(vs||me?'win':'lose');Snd.music('menu');
  $('#rt').textContent=t;$('#rs').textContent=s;$('#rl').textContent='';L.forEach(x=>$('#rl').append(el('p','',x)));$('#rb').textContent='';btn.forEach(([n,fn],i)=>{const b=el('button',i?'':'main',n);b.onclick=()=>{Snd.play('ok');fn()};$('#rb').append(b)});setTimeout(()=>{if(screen==='game'&&g.phase==='end'){show('result');$('#rb button').focus({preventScroll:true})}},500)}

// ---- harita, konuşma, mağaza, görevler ----
let mapOk=0;
function openMap(){screen='map';mode='story';Snd.music('menu');if(g.phase==='end')attract();const M=$('#worlds');M.textContent='';WORLDS.forEach((w,i)=>{const op=save.story>=i*4,d=el('section','world'+(op?'':' off'));d.style.setProperty('--c',w.c);const cvs=arenaShot(w.ar,480,130);d.append(cvs);const h=el('div','wh');h.append(el('h3','',(i+1)+'. '+w.n),el('p','',op?ARENAS[w.ar].hz+'.':'Önceki dünyayı bitirince açılır.'));d.append(h);const r=el('div','nodes');w.f.forEach(([id],k)=>{const n=i*4+k,b=el('button','node'+(n<save.story?' ok':n===save.story?' now':'')+(k===3?' bs':''));b.disabled=n>save.story;b.append(headShot(id,k===3?30:26,k===3?28:24),el('span','',n>save.story?'?':(k===3?BOSS[id].n:CHARS[id].name)));b.onclick=()=>{node=n;Snd.play('ok');openSelect('story')};r.append(b)});d.append(r);M.append(d)});
  $('#mapp').textContent=save.story>=NW?'Macera bitti. İstediğin savaşı yeniden oynayabilirsin.':save.story+'/'+NW+' savaş tamam. Yendiğin her rakip kadrona katılır.';show('map');const nw=M.querySelector('.now');nw?.scrollIntoView({block:'center'})}
function brief(a){const w=WORLDS[node>>2],k=node%4,[id,q]=w.f[k];screen='brief';pick=[a,id];$('#bw').textContent=w.n+', '+(node%4+1)+'. savaş';$('#bt').textContent=k===0?w.t:'';$('#bn').textContent=k===3?BOSS[id].n:CHARS[id].name;$('#bq').textContent='“'+q+'”';const c=$('#bc'),x=c.getContext('2d');c.width=130;c.height=110;x.translate(130,0);x.scale(-1,1);x.drawImage(frame(id,'idle',0),-23,-14);$('#brief').style.setProperty('--c',CHARS[id].col);$('#bp').textContent='Sen: '+CHARS[a].name+', seviye '+lvOf(a);if(g.phase==='end')attract();show('brief');$('#bgo').focus({preventScroll:true})}
function buy(c,fn){if(save.coin<c){Snd.play('no');toast2('Altının yetmiyor: '+(c-save.coin)+' altın daha lazım');return}save.coin-=c;fn();checkAch();store();Snd.play('coin');coins()}
function toast2(t){const e=el('div','toast no',t);$('#toasts').append(e);setTimeout(()=>e.remove(),2600)}
function coins(){document.querySelectorAll('.coin').forEach(e=>e.textContent=Math.round(save.coin)+' altın')}
function openShop(){screen='shop';coins();const C=$('#shc'),A=$('#sha');C.textContent=A.textContent='';const L=PLAY.filter(x=>!owns(x));if(!L.length)C.append(el('p','','Bütün hazır karakterler sende.'));
  L.forEach(id=>{const b=el('button','card');b.style.setProperty('--c',CHARS[id].col);b.append(headShot(id,34,30),el('b','',CHARS[id].name),el('span','',CHARS[id].cls+', '+price(id)+' altın'));b.onclick=()=>buy(price(id),()=>{unlock(id);toast(CHARS[id].name+' kadrona katıldı');openShop()});C.append(b)});
  for(const h in HATS){const o=save.ohat.includes(h),b=el('button','card');b.style.setProperty('--c','#ffd05a');b.append(headShot(save.last,40,36,altOf(save.last),h),el('b','',HATS[h].n),el('span','',o?'Sende var':HATS[h].c+' altın'));b.disabled=o;b.onclick=()=>buy(HATS[h].c,()=>{save.ohat.push(h);save.hat[save.last]=h;toast(HATS[h].n+' alındı ve '+CHARS[save.last].name+' taktı');openShop()});A.append(b)}show('shop')}
function openQuests(){screen='quest';const d=daily(),Q=$('#qd'),A=$('#qa');Q.textContent=A.textContent='';const row=(P,t,s,v,m,ok)=>{const r=el('div','q'+(ok?' ok':''));r.append(el('b','',t),el('span','',s));const i=el('i');i.style.setProperty('--v',Math.min(100,v/m*100)+'%');r.append(i,el('em','',ok?'Tamam':Math.min(v,m)+'/'+m));P.append(r)};d.q.forEach((q,i)=>row(Q,QP[q][2],'80 altın',d.p[i]||0,QP[q][1],d.f[i]));ACH.forEach(a=>row(A,a[2],a[3],achV(a[0]),a[1],save.ach[a[0]+a[1]]));coins();store();show('quest')}
function pause(p){if(screen!=='game'||g.phase==='end')return;$('#pmode').textContent=mode==='train'?'Antrenman':ARENAS_NAME();paused=p;show(p?'pause':'game');if(p)$('#resume').focus({preventScroll:true})}
function home(){run=null;screen='menu';paused=false;show('menu');Snd.music('menu');attract();stats()}
const ARENAS_NAME=()=>g.ar.n+': '+g.ar.hz;
function stats(){coins();daily();const n=Math.min(save.story,NW-1),w=WORLDS[n>>2],k=n%4,done=save.story>=NW;$('#mA').textContent=done?'Bitti! Savaşları yeniden oyna':save.story?w.n+': '+(k===3?BOSS[w.f[3][0]].n:CHARS[w.f[k][0]].name):'Kıvılcım’ın hikâyesine başla';$('#mAt').textContent=save.story&&!done?'Maceraya devam et':'Macera';$('#mK').textContent=PLAY.filter(owns).length+'/'+PLAY.length+' karakter açık';const d=save.day.f.filter(x=>x).length;$('#mG').textContent=d+'/3';$('#stats').textContent=save.win+save.loss?`${save.win} galibiyet, ${save.loss} yenilgi. En uzun kombo ${save.combo}`:''}
const MODES=[['solo','Hızlı maç','Rakibini ve arenanı seç, tek maç yap.','orman'],['cup','Turnuva','Dört rakibi üst üste yen, kupayı al.','kale'],['surv','Hayatta kalma','Canın bitene kadar dalga dalga dövüş.','buz'],['boss','Boss savaşı','Sekiz devi art arda devirmeyi dene.','lav'],['duo','İki kişi','Aynı klavyede arkadaşınla kapış.','lunapark'],['train','Antrenman','Bütün karakterleri özgürce dene.','uzay']];
function openModes(){screen='modes';Snd.music('menu');if(g.phase==='end')attract();const M=$('#mlist');if(!M.childElementCount)MODES.forEach(([k,n,t,ar])=>{const b=el('button','mode');b.append(arenaShot(ar,260,96));const d=el('div');d.append(el('b','',n),el('span','',k==='duo'&&touchOn?'Klavye gerekir. Telefonda oynanmaz.':t));b.append(d);b.disabled=k==='duo'&&touchOn;b.onclick=()=>{Snd.play('ok');openSelect(k)};M.append(b)});show('modes')}
function show(n){document.body.dataset.s=n;for(const e of document.querySelectorAll('.scr'))e.hidden=e.id!==n;document.body.classList.toggle('duo',mode==='duo');$('#hud').hidden=!['game','pause','result'].includes(n);$('#touch').hidden=!(n==='game'&&mob());size()}

// ---- karakter seçimi ----
const cells={},gc=()=>getComputedStyle($('#grid')).gridTemplateColumns.split(' ').length;
function slug(n){return n.toLowerCase().replace(/[şıöçğü]/g,c=>({ş:'s',ı:'i',ö:'o',ç:'c',ğ:'g',ü:'u'})[c]).replace(/[^a-z0-9]/g,'')}
GROUPS.forEach(([gn,col,l])=>l.forEach(q=>{const[n,t]=q.split('|'),id=slug(n);if(!CHARS[id])return;const b=el('button','cell');b.type='button';b.style.setProperty('--c',col);b.setAttribute('aria-label',n+', '+t);b.append(headShot(id,30,26),el('span','',n),el('u'));
  b.onclick=()=>{if(sel===id&&mode!=='view'&&!$('#ok').disabled)return confirmPick();sel=id;Snd.play('ui');info()};cells[id]={b,n,t,gn,col};$('#grid').append(b)}));
const CLS={'Savaşçı':'Yakın dövüşte dengeli','Tank':'Çok can, yavaş hareket','Suikastçı':'Çok hızlı, az can','Okçu':'Uzaktan vurur','Büyücü':'Büyüyle menzil tutar','Kontrol':'Tuzak ve alanla bunaltır','Efsanevi':'Her alanda güçlü'};
const needs=id=>!owns(id)&&mode!=='train'&&!(who&&mode==='solo');
function info(){coins();const c=cells[sel],d=CHARS[sel];for(const k in cells){cells[k].b.classList.toggle('sel',k===sel);if(CHARS[k])cells[k].b.classList.toggle('need',needs(k));cells[k].b.classList.toggle('p1',mode!=='view'&&pick[0]===k&&who===1)}
  const I=$('#info');I.style.setProperty('--c',c.col);$('#iname').textContent=c.n;$('#ititle').textContent=c.t;$('#pv').hidden=!d;$('#ok').disabled=!d||needs(sel);const b=$('#idet');b.textContent='';
  if(!d){b.append(el('p','','Bu karakter yapım aşamasında. Çizimi, saldırıları ve ultisi bitince burada açılacak.'));return}
  if(needs(sel)){const u=el('button','main',price(sel)+' altına aç');u.onclick=()=>buy(price(sel),()=>{unlock(sel);toast(CHARS[sel].name+' kadrona katıldı');info()});const w=WORLDS.findIndex(w=>w.f.some(f=>f[0]===sel));b.append(el('p','cls','Kilitli. '+(w>=0?'Macerada, '+WORLDS[w].n+' dünyasında yenince de açılır.':'')),u)}
  const lv=lvOf(sel),xp=save.xp[sel]||0,L=el('div','lv');L.append(el('b','','Seviye '+lv));const li=el('i');li.style.setProperty('--v',(lv>=20?100:(xp-lvXp(lv))/(lvXp(lv+1)-lvXp(lv))*100)+'%');L.append(li);if(owns(sel))b.append(L);
  if(mode==='view'&&owns(sel)){const mkr=(t,arr)=>{const r=el('div','chips');r.append(el('span','',t));arr.forEach(x=>{const q=el('button',x.on?'on':'',x.n+(x.c?' ('+x.c+')':''));q.onclick=x.f;r.append(q)});b.append(r)},ap=()=>{store();info()};
    mkr('Kostüm',COSN.map((n,i)=>{const k=sel+i,o=!i||save.ocos.includes(k);return{n,c:o?0:COSP[i],on:altOf(sel)===i,f:()=>o?(save.cos[sel]=i,Snd.play('ui'),ap()):buy(COSP[i],()=>{save.ocos.push(k);save.cos[sel]=i;info()})}}));
    mkr('Aksesuar',[{n:'Yok',on:!hatOf(sel),f:()=>{save.hat[sel]='';ap()}},...save.ohat.map(h=>({n:HATS[h].n,on:hatOf(sel)===h,f:()=>{save.hat[sel]=h;Snd.play('ui');ap()}}))])}
  b.append(el('p','cls',d.cls+': '+CLS[d.cls].toLocaleLowerCase('tr')));const st=el('div','st');['Güç','Dayanıklılık','Hız','Menzil'].forEach((n,i)=>{const r=el('div');r.append(el('span','',n));const m=el('i');m.style.setProperty('--v',d.stat[i]*10+'%');m.setAttribute('role','img');m.setAttribute('aria-label',d.stat[i]+'/10');r.append(m);st.append(r)});b.append(st);
  const dl=el('dl');for(const[a,x]of[[d.sn,d.sd],[d.un,d.ud],['Artısı',d.pro],['Eksisi',d.con]]){dl.append(el('dt','',a),el('dd','',x))}b.append(dl,el('p','bio',d.bio));if(save.by[sel])b.append(el('p','bio',save.by[sel]+' galibiyet'))}
function openSelect(m){mode=m;who=0;pick=[null,null];screen='sel';sel=save.last;$('#lv').hidden=!['solo','story','boss'].includes(m);$('#arb').hidden=!['solo','duo','train'].includes(m);$('#ok').hidden=$('#rand').hidden=m==='view';if(g.phase==='end')attract();title();info();show('select');Snd.music('menu')}
function title(){$('#stitle').textContent=mode==='view'?'Karakterler':mode==='duo'?(who?'2. oyuncu, seç':'1. oyuncu, seç'):who?'Rakibini seç':'Karakterini seç';$('#ok').textContent=who||['cup','surv','boss'].includes(mode)?'Dövüş':'Seç'}
function confirmPick(){if(!CHARS[sel])return;Snd.play('ok');pick[who]=sel;if(needs(sel))return;if(['cup','surv','boss'].includes(mode))return startRun(sel);if(mode==='story')return brief(sel);
  if(!who){who=1;const o=PLAY.filter(x=>x!==sel);sel=o[Math.random()*o.length|0];title();info();return}go(...pick)}
$('#ok').onclick=confirmPick;$('#rand').onclick=()=>{sel=any(PLAY.filter(x=>!needs(x)));Snd.play('ui');info()};
$('#back').onclick=()=>{Snd.play('ui');if(who){who=0;sel=pick[0];title();info()}else if(mode==='story')openMap();else if(mode==='view')home();else openModes()};
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{Snd.init();Snd.play('ok');const k=b.dataset.go;k==='settings'?(screen='set',show('settings')):k==='map'?openMap():k==='modes'?openModes():k==='shop'?openShop():k==='quest'?openQuests():openSelect(k)});
document.querySelectorAll('[data-home]').forEach(b=>b.onclick=()=>{Snd.play('ui');home()});
$('#resume').onclick=()=>pause(false);$('#pbtn').onclick=()=>pause(true);$('#again').onclick=()=>go(...go.last);$('#bgo').onclick=()=>{Snd.play('ok');storyGo(pick[0])};$('#bch').onclick=()=>{Snd.play('ui');openSelect('story')};$('#bmap').onclick=()=>{Snd.play('ui');openMap()};
const arL=()=>$('#arb').textContent='Arena: '+(arPick?ARENAS[arPick].n:'Rastgele');$('#arb').onclick=()=>{const a=['',...KS];arPick=a[(a.indexOf(arPick)+1)%a.length];arL();Snd.play('ui')};arL();
document.querySelectorAll('#lv button').forEach((b,i)=>b.onclick=()=>{save.set.lv=i;store();lv();Snd.play('ui')});
function lv(){document.querySelectorAll('#lv button').forEach((b,i)=>b.setAttribute('aria-pressed',i===save.set.lv))}
for(const[id,k]of[['vm','m'],['vs','s']]){const e=$('#'+id);e.value=save.set[k]*100;e.oninput=()=>{save.set[k]=e.value/100;opts();store()};e.onchange=()=>Snd.play('hit')}
for(const[id,k]of[['tsh','shake'],['tfl','flash'],['thz','haz']]){const e=$('#'+id);e.checked=!!save.set[k];e.onchange=()=>{save.set[k]=e.checked?1:0;opts();store()}}
$('#full').onclick=()=>{const d=document;try{(d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen())?.catch(()=>{$('#full').textContent='Burada tam ekran açılmıyor'})}catch(e){$('#full').textContent='Burada tam ekran açılmıyor'}};

// ---- klavye ----
const keys={};
const K1={KeyA:'l',KeyD:'r',KeyS:'b',KeyW:'j',Space:'j',ArrowLeft:'l',ArrowRight:'r',ArrowDown:'b',ArrowUp:'j',KeyJ:'a',KeyK:'h',KeyL:'s',KeyI:'u',KeyU:'d',ShiftLeft:'d',ShiftRight:'d'};
const D1={KeyA:'l',KeyD:'r',KeyS:'b',KeyW:'j',KeyF:'a',KeyG:'h',KeyH:'s',KeyT:'u',KeyR:'d'},D2={ArrowLeft:'l',ArrowRight:'r',ArrowDown:'b',ArrowUp:'j',KeyJ:'a',KeyK:'h',KeyL:'s',KeyI:'u',KeyU:'d'};
addEventListener('keydown',e=>{Snd.init();if(screen==='game'){if((e.code==='Escape'||e.code==='KeyP')&&!e.repeat){e.preventDefault();return pause(!paused)}if(paused||g.phase==='end')return;const c=e.code;if(K1[c]||D2[c])e.preventDefault();if(e.repeat)return;keys[c]=1;if(mode==='duo'){D1[c]&&down(0,D1[c]);D2[c]&&down(1,D2[c])}else K1[c]&&down(0,K1[c])}
  else if(e.code==='Escape'){if(screen==='sel')$('#back').click();else if(screen==='brief')openMap();else if(['set','map','shop','quest','modes'].includes(screen))home()}
  else if(screen==='sel'&&e.code.startsWith('Arrow')&&document.activeElement?.closest('#grid')){e.preventDefault();const all=Object.keys(cells),i=all.indexOf(sel),n=i+({ArrowLeft:-1,ArrowRight:1,ArrowUp:-gc(),ArrowDown:gc()})[e.code];if(all[n]){sel=all[n];cells[sel].b.focus();info();Snd.play('ui')}}});
addEventListener('keyup',e=>{delete keys[e.code]});
function down(p,k){if('ahsujd'.includes(k))press(g.f[p].in,k)}
const tc={l:0,r:0,b:0};
function poll(){const H=(m,k)=>{for(const c in m)if(m[c]===k&&keys[c])return 1;return 0};if(mode==='duo'){[D1,D2].forEach((m,p)=>{const i=g.f[p].in;i.l=H(m,'l');i.r=H(m,'r');i.b=H(m,'b');i.dn=i.b});if(touchOn){const i=g.f[0].in;i.l|=tc.l;i.r|=tc.r;i.b|=tc.b}}else{const i=g.f[0].in;i.l=H(K1,'l')|tc.l;i.r=H(K1,'r')|tc.r;i.b=H(K1,'b')|tc.b;i.dn=i.b}}
addEventListener('blur',()=>{for(const k in keys)delete keys[k];tc.l=tc.r=tc.b=0;if(screen==='game'&&!paused)pause(true)});
document.addEventListener('visibilitychange',()=>{Snd.pause(document.hidden);if(document.hidden&&screen==='game'&&!paused)pause(true)});

// ---- dokunmatik ----
addEventListener('pointerdown',e=>{Snd.init();if(e.pointerType==='touch'&&!touchOn){touchOn=true;if(screen==='game')show('game')}});
{const s=$('#stick'),n=$('#nub');let id=null,ox=0,oy=0,jl=0;const mv=e=>{if(e.pointerId!==id)return;const q=s.getBoundingClientRect(),m=q.width*.3,dx=clamp(e.clientX-ox,-m,m),dy=clamp(e.clientY-oy,-m,m);n.style.transform=`translate(${dx}px,${dy}px)`;tc.l=dx<-m*.3?1:0;tc.r=dx>m*.3?1:0;if(dy<-m*.62){if(!jl){jl=1;down(0,'j')}}else if(dy>-m*.35)jl=0};
const up=e=>{if(e.pointerId!==id)return;id=null;tc.l=tc.r=0;jl=0;n.style.transform=''};
s.addEventListener('pointerdown',e=>{e.preventDefault();id=e.pointerId;try{s.setPointerCapture(id)}catch(_){ }const q=s.getBoundingClientRect();ox=q.left+q.width/2;oy=q.top+q.height/2;mv(e)});s.addEventListener('pointermove',mv);s.addEventListener('pointerup',up);s.addEventListener('pointercancel',up);
for(const b of document.querySelectorAll('[data-k]')){const k=b.dataset.k,off=()=>{b.classList.remove('dn');if(k==='b')tc.b=0};b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){ }b.classList.add('dn');if(k==='b')tc.b=1;else if(!paused)down(0,k)});b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off)}
document.addEventListener('contextmenu',e=>{if(e.target.closest('#touch,#cv'))e.preventDefault()})}

// ---- boyut ve döngü ----
function size(){const w=innerWidth,h=innerHeight,p=h>w*1.05;scale=p?w/330:h/VH;let vw=p?330:Math.round(clamp(w/scale,330,480));if(!p&&w/scale<330){vw=330;scale=w/330}if(!p&&w/scale>480)vw=480;const game=['game','pause','result'].includes(document.body.dataset.s);if(p&&!game){vw=210;scale=w/210}
  g.vw=vw;cv.width=vw;cv.height=VH;const W=vw*scale,Hh=VH*scale,top=p&&!game?0:p?Math.max(0,(h-Hh-300)*.6):Math.max(0,(h-Hh)/2);for(const e of[cv,$('#hud')]){e.style.width=W+'px';e.style.height=Hh+'px';e.style.left=(w-W)/2+'px';e.style.top=top+'px'}document.documentElement.style.setProperty('--u',scale+'px');document.body.classList.toggle('port',p);g.cam=clamp(g.cam,0,Math.max(0,WORLD-vw))}
addEventListener('resize',size);
let lt=0,acc=0,hudk='';
function hud(){[0,1].forEach(i=>{const f=g.f[i];$('#hp'+i).style.transform=`scaleX(${Math.max(0,f.hp/f.max)})`;$('#sh'+i).style.transform=`scaleX(${Math.max(0,f.shown/f.max)})`;$('#gd'+i).style.transform=`scaleX(${f.guard/100})`;const e=$('#en'+i);e.style.transform=`scaleX(${f.en/100})`;e.parentNode.classList.toggle('full',f.en>=100);const s=$('#cd'+i);s.style.setProperty('--p',1-f.cd/f.c.cd);s.classList.toggle('rdy',f.cd<=0)});
  $('#tmr').textContent=g.opt.train?'∞':Math.max(0,Math.ceil(g.time/60));if(!$('#touch').hidden){const f=g.f[0];$('#tS').classList.toggle('off',f.cd>0);$('#tU').classList.toggle('full',f.en>=100);$('#tU').classList.toggle('off',f.en<100)}}
function preview(){const d=CHARS[sel];if(screen!=='sel'||!d)return;const c=$('#pv'),x=c.getContext('2d'),seq=[['idle',96],['a1',d.m.a1.d+4],['idle',30],['hv',d.m.hv.d+4],['idle',40],['sp',d.m.sp.d+4],['run',72],['jump',16],['fall',14],['land',9]];let t=tick%seq.reduce((a,b)=>a+b[1],0),i=0;while(t>=seq[i][1])t-=seq[i++][1];x.clearRect(0,0,c.width,c.height);const oy=seq[i][0]==='jump'?Math.sin(t/16*1.57)*26:seq[i][0]==='fall'?Math.cos(t/14*1.57)*26:0,al=who&&pick[0]===sel?1:altOf(sel),hh=hatOf(sel);x.fillStyle='rgba(0,0,0,.45)';x.fillRect(50-d.w-6,104,d.w*2+12,3);x.drawImage(frame(sel,seq[i][0],t,al,1,hh),50-GX,105-GY-Math.round(oy))}
function loop(t){requestAnimationFrame(loop);const dt=Math.min(100,t-lt||16);lt=t;acc+=dt;let n=0;while(acc>=1000/60&&n<5){acc-=1000/60;n++;tick++;if(!paused){if(screen==='game')poll();for(const a of ais)a.step();g.step()}}if(n>=5)acc=0;render(cx,g);if(screen==='game')hud();preview()}
$('#settings form').addEventListener('submit',e=>e.preventDefault());
daily();opts();lv();attract();stats();show('menu');document.fonts?.ready.then(size);requestAnimationFrame(loop);

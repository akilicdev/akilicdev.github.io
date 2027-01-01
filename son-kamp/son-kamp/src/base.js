// Ortak yardımcılar ve gürültü tabloları
export const TAU=Math.PI*2, clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
export const ss=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
export const hyp=Math.hypot, dist=(a,b)=>hyp(a.x-b.x,a.y-b.y);
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const UPM=86; // 1 metre = 86 oyun birimi
export const wx=x=>(x-800)/UPM, wy=y=>-y/UPM; // oyun -> 3B dünya (metre)
export const gx=X=>X*UPM+800, gy=Y=>-Y*UPM;
const NS=1024,NM=NS-1;let N0,V1,C1,V2,C2;
function layer(out,cells,amp,r){const g=new Float32Array(cells*cells);for(let i=0;i<g.length;i++)g[i]=r();const st=NS/cells;
 for(let y=0;y<NS;y++){const q=y/st,y0=q|0,fy=q-y0,sy=fy*fy*(3-2*fy),a=(y0%cells)*cells,b=((y0+1)%cells)*cells;for(let x=0;x<NS;x++){const p=x/st,x0=p|0,fx=p-x0,sx=fx*fx*(3-2*fx),x1=(x0+1)%cells;const u=g[a+x0]+(g[a+x1]-g[a+x0])*sx,v=g[b+x0]+(g[b+x1]-g[b+x0])*sx;out[y*NS+x]+=(u+(v-u)*sy)*amp}}}
function facets(gx_,gy_,r){const V=new Float32Array(NS*NS),C=new Float32Array(NS*NS),P=[],cw=NS/gx_,ch=NS/gy_;
 for(let j=0;j<gy_;j++)for(let i=0;i<gx_;i++)P.push({x:(i+.12+r()*.76)*cw,y:(j+.12+r()*.76)*ch,o:r()-.5,tx:(r()-.5)*2/cw,ty:(r()-.5)*2/ch});const asp=cw/ch;
 for(let y=0;y<NS;y++){const cj=y/ch|0;for(let x=0;x<NS;x++){const ci=x/cw|0;let d1=1e9,d2=1e9,b=null,bx=0,by=0;
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){let ii=ci+i,jj=cj+j,ox=0,oy=0;if(ii<0){ii+=gx_;ox=-NS}else if(ii>=gx_){ii-=gx_;ox=NS}if(jj<0){jj+=gy_;oy=-NS}else if(jj>=gy_){jj-=gy_;oy=NS}
   const p=P[jj*gx_+ii],dx=x-p.x-ox,dy=y-p.y-oy,ey=dy*asp,d=Math.abs(dx)*.4+Math.sqrt(dx*dx+ey*ey)*.65;if(d<d1){d2=d1;d1=d;b=p;bx=dx;by=dy}else if(d<d2)d2=d}
  const k=y*NS+x;V[k]=b.o+b.tx*bx*.8+b.ty*by*.8;C[k]=(d2-d1)/cw}}
 return[V,C]}
export function initNoise(){const r=rng(77);N0=new Float32Array(NS*NS);let a=.5;for(const c of[8,16,32,64,128,256]){layer(N0,c,a,r);a*=.52}[V1,C1]=facets(7,5,r);[V2,C2]=facets(19,15,r)}
// yumuşak örnekleme (0..1, ort .5)
export function fb(x,y){const x0=Math.floor(x),y0=Math.floor(y),u=x-x0,v=y-y0,a=(y0&NM)*NS,b=((y0+1)&NM)*NS,i=x0&NM,j=(x0+1)&NM,p=N0[a+i]+(N0[a+j]-N0[a+i])*u,q=N0[b+i]+(N0[b+j]-N0[b+i])*u;return p+(q-p)*v}
export const cell1=(x,y)=>{const k=((Math.floor(y)&NM)*NS)+(Math.floor(x)&NM);cell1.c=C1[k];return V1[k]};
export const cell2=(x,y)=>{const k=((Math.floor(y)&NM)*NS)+(Math.floor(x)&NM);cell2.c=C2[k];return V2[k]};

// 3B kaya: duvar yüzeyi, parça parça ağ üretimi, tek tek yontulmuş tutamaklar
import * as THREE from '../lib/three.module.min.js';
import {fb,cell1,cell2,clamp,ss,lerp,rng,UPM,wx,wy} from './base.js?v=3';
import {edges,HT} from './mountains.js?v=3';
const hash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
let L=null,off=0,topYm=0;
export function useLevel(l){L=l;off=l.seed*3.7;topYm=l.H/UPM}
const ed=[0,0];
export function wallZ(X,Y,sd=0,free=false){const Z=L.m.z,o=off+sd*517;const px=X*64+o,py=Y*64+o*.3,w1=(fb(X*20+o,Y*20)-.5)*80,w2=(fb(X*20,Y*20+o+300)-.5)*80;
 const f1=cell1(px+w1,py+w2),c1=cell1.c,f2=cell2(px+w1*.6+Y*5,py+w2*.6),c2=cell2.c;const m=ss(.36,.62,fb(X*14+o+77,Y*11));
 let z=Z.big*(fb(X*13+o,Y*7+o)-.5)*1.7+Z.fac*f1*1.05+Z.sm*f2*(.6+1.1*m)+Z.sm*.42*cell2(px*2.3+w2,py*2.1+w1)*(1.25-m)+(fb(px*1.4,py*1.4)-.5)*.10;
 if(c1<.12)z-=Z.crk*(1-c1/.12)*ss(.3,.55,fb(X*17,Y*17+o));if(c2<.10)z-=.07*(1-c2/.10)*m;
 if(Z.str>.02){const t=Y/Z.sh+(fb(X*11+o,Y*5)-.5)*1.7+X*.05,i=Math.floor(t),f=t-i;z+=Z.str*(hash(i,3+sd)-.35)*(1-.25*f)+Z.str*.28*hash(i*7,Math.floor(X*.7+hash(i,1)*5))-Z.str*.55*Math.exp(-f*f*180)}
 if(Z.col>.02){const u=X*1.65+(fb(X*9,Y*9+o)-.5)*1.2,i=Math.floor(u),f=u-i-.5,j=Math.floor(Y/2.6+hash(i,9)*4);z+=Z.col*((hash(i,2)-.5)+.55*(hash(i,j)-.5)-f*f*1.5)}
 if(free)return z;
 const e=edges(L,Math.min(-Y*UPM,20)),e0=wx(e[0]),e1=wx(e[1]);let d=Math.min(X-e0,e1-X)+f1*.55+(fb(X*26+o,Y*26)-.5)*1.5;
 for(const l of L.ledges){const q=Y-wy(l.y);if(q>-1.4&&q<3.4&&!l.top){const c=wx(l.camp.x),r=l.y?2.1:5.5,k=ss(3.4,2.4,q)*(l.y?ss(-1.4,-.3,q):1)*ss(r+1.3,r,Math.abs(X-c));if(k>0)z=lerp(z,z*.22-.18,k)}}
 const cx=wx(L.routeX(-L.H)),ty=topYm-Math.max(0,Math.abs(X-cx)-1.75)*.85+(fb(X*40,9)-.5)*.5*ss(1.4,2.4,Math.abs(X-cx))-Y+.02;
 if(d<1.3){const q=(1.3-d)/1.3;z-=q*q*.95;if(d<0)z+=d*3.4}
 if(ty<1.2){const q=(1.2-Math.max(ty,0))/1.2;z-=q*q*.5*ss(1.2,2,Math.abs(X-cx));if(ty<0)z+=ty*5.5;if(ty<-.10)return -60}
 return z}
// zirve bloğunun yan yüzü: ağ (topMesh) ile aynı biçim, tırmanıcı ve tutamaklar dışında kalır
export const topK=(c,s,r)=>(1+(fb(c*70+9,s*70)-.5)*.34)*(1-.27*ss(1.0,1.13,r));
export const surf=(x,y)=>{const X=wx(x),Y=wy(y),z=wallZ(X,Y),d=topYm-Y;if(d<-3||d>4.4)return z;const r=Math.min(1.13,Math.pow(Math.max(d,.02)/1.7,1/13)),c=(X-(L.tcx??(L.tcx=wx(L.routeX(-L.H)))))/(2.75*r);if(Math.abs(c)>=1)return z;const s=Math.sqrt(1-c*c);return Math.max(z,-1.55+s*r*2.72*topK(c,s,r))};
// ---- yontulmuş kaya parçası ----
export function chunkRock(seed,sx,sy,sz,nu=16,nv=11,kind='free'){const r=rng(seed),P=[];for(let i=0;i<12;i++){let a=r()*6.283,z=r()*2-1,q=Math.sqrt(1-z*z);P.push([q*Math.cos(a),z,q*Math.sin(a),.66+r()*.3])}
 if(kind==='jug'){P.push([0,.98,.2,.42],[.1,.95,-.25,.46],[0,-.72,.69,.74])}if(kind==='crimp')P.push([0,.99,.12,.5],[0,-.45,.9,.6]);if(kind==='slope'){for(const p of P)p[3]=.86+r()*.12}if(kind==='crumb')for(let i=0;i<5;i++){P[i][3]=.5+r()*.2}
 const pos=[],idx=[];for(let j=0;j<=nv;j++)for(let i=0;i<nu;i++){const th=i/nu*6.2832,ph=(j/nv-.5)*3.1416,c=Math.cos(ph),d=[Math.cos(th)*c,Math.sin(ph),Math.sin(th)*c];let m=1.08;for(const p of P){const t=d[0]*p[0]+d[1]*p[1]+d[2]*p[2];if(t>.05){const q=p[3]/t;if(q<m)m=q}}m*=1+(fb(d[0]*60+seed%997,d[1]*60+d[2]*47)-.5)*.13;pos.push(d[0]*m*sx,d[1]*m*sy,d[2]*m*sz)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*nu+i,b=j*nu+(i+1)%nu,c=a+nu,e=b+nu;idx.push(a,c,b,b,c,e)}return{pos,idx}}
function normals(pos,idx){const n=new Float32Array(pos.length);for(let i=0;i<idx.length;i+=3){const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3,ux=pos[b]-pos[a],uy=pos[b+1]-pos[a+1],uz=pos[b+2]-pos[a+2],vx=pos[c]-pos[a],vy=pos[c+1]-pos[a+1],vz=pos[c+2]-pos[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const k of[a,b,c]){n[k]+=x;n[k+1]+=y;n[k+2]+=z}}for(let i=0;i<n.length;i+=3){const l=Math.hypot(n[i],n[i+1],n[i+2])||1;n[i]/=l;n[i+1]/=l;n[i+2]/=l}return n}
export function geo(pos,idx,aT){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pos),3));g.setAttribute('normal',new THREE.BufferAttribute(normals(pos,idx),3));if(aT)g.setAttribute('aT',new THREE.BufferAttribute(new Float32Array(aT),4));g.setIndex(idx.length>65535*3||pos.length/3>65535?new THREE.BufferAttribute(new Uint32Array(idx),1):new THREE.BufferAttribute(new Uint16Array(idx),1));return g}
export const moving=h=>h.t==='crumb'||h.t==='drift'||h.t==='glass';
export const LD={hn:[18,12]};
export function holdShape(h){const T=HT[h.t],s=T.r*h.s,k=h.t==='ice'?'slope':h.t==='drift'?'jug':h.t;return chunkRock(h.sd,s,s*T.ry,s*T.rz,LD.hn[0],LD.hn[1],k)}
export const holdZ=h=>h._z??(h._z=surf(h.x0,h.y0)+HT[h.t].r*.12);
// ---- duvar parçaları ----
export const CHM=6;const XR=9.6;
export class Wall{constructor(scene,mat,step){this.scene=scene;this.mat=mat;this.step=step;this.map=new Map();this.job=null;const n=Math.ceil(XR*2/step);this.nx=n+1;this.ny=Math.round(CHM/step);this.dy=CHM/this.ny}
 dispose(){for(const m of this.map.values()){this.scene.remove(m);m.geometry.dispose()}this.map.clear();this.job=null}
 begin(i){const pad=this.pad=Math.ceil(.9/this.step/2)*2,w=this.nx,h=this.ny+1+pad*2;return{i,row:0,w,h,z:new Float32Array(w*h),y0:i*CHM}}
 run(j,ms){const t=performance.now(),st=this.step,pad=this.pad;while(j.row<j.h){const Y=j.y0+(j.row-pad)*this.dy;for(let x=0;x<j.w;x++)j.z[j.row*j.w+x]=wallZ(-XR+x*st,Y);j.row++;if(ms&&performance.now()-t>ms)return false}this.finish(j);return true}
 finish(j){const{w,h}=j;let z=j.z;{const s=new Float32Array(z);for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const k=y*w+x;s[k]=z[k]*.6+(z[k-1]+z[k+1]+z[k-w]+z[k+w])*.08+(z[k-w-1]+z[k-w+1]+z[k+w-1]+z[k+w+1])*.02}z=s}const st=this.step,pad=this.pad,ny=this.ny,N=w*(ny+1),pos=new Float32Array(N*3),nor=new Float32Array(N*3),aT=new Float32Array(N*4),idx=[];
  // bütünleyici tablo ile geniş kapalılık (AO)
  const S=new Float32Array((w+1)*(h+1));for(let y=0;y<h;y++){let r=0;for(let x=0;x<w;x++){r+=Math.max(z[y*w+x],-6);S[(y+1)*(w+1)+x+1]=S[y*(w+1)+x+1]+r}}
  const box=(x,y,r)=>{const x0=Math.max(0,x-r),x1=Math.min(w,x+r+1),y0=Math.max(0,y-r),y1=Math.min(h,y+r+1);return(S[y1*(w+1)+x1]-S[y0*(w+1)+x1]-S[y1*(w+1)+x0]+S[y0*(w+1)+x0])/((x1-x0)*(y1-y0))};const r1=Math.max(1,Math.round(.22/st)),r2=Math.round(.8/st);
  const m=L.m;for(let y=0;y<=ny;y++)for(let x=0;x<w;x++){const k=(y+pad)*w+x,v=z[k],a=y*w+x,X=-XR+x*st,Y=j.y0+y*this.dy;pos[a*3]=X;pos[a*3+1]=Y;pos[a*3+2]=v;const dx=(z[k+(x<w-1?1:0)]-z[k-(x>0?1:0)])/(2*st),dy=(z[k+w]-z[k-w])/(2*this.dy),l=1/Math.sqrt(dx*dx+dy*dy+1);nor[a*3]=-dx*l;nor[a*3+1]=-dy*l;nor[a*3+2]=l;
   const o=clamp(1-Math.max(0,box(x,y+pad,r1)-v)*2.9-Math.max(0,box(x,y+pad,r2)-v)*.95,.12,1);aT[a*4]=o;aT[a*4+1]=0;aT[a*4+2]=0;aT[a*4+3]=m.ice?ss(.56-m.ice*.14,.66-m.ice*.12,fb(X*17+off+400,Y*8.5)+.13*Math.max(0,.9-o)):0}
  const push=(P,I,f)=>{};
  for(let y=0;y<ny;y++)for(let x=0;x<w-1;x++){const a=y*w+x,b=a+1,c=a+w,d=c+1;if(Math.min(pos[a*3+2],pos[b*3+2],pos[c*3+2],pos[d*3+2])<-26)continue;if((x+y)&1)idx.push(a,b,c,b,d,c);else idx.push(a,b,d,a,d,c)}
  // tutamakları aynı ağa kat
  const P=[Array.from(pos)],eP=[],eN=[],eT=[],y1=j.y0+CHM;let base=N;for(const q of L.holds){const Y=wy(q.y0);if(Y<j.y0||Y>=y1||!HT[q.t].ry||moving(q))continue;const s=holdShape(q),cx=wx(q.x0),cz=holdZ(q),n=normals(s.pos,s.idx),ca=Math.cos(q.ph*.05-.15),sa=Math.sin(q.ph*.05-.15);for(let i=0;i<s.pos.length;i+=3){const X=s.pos[i]*ca-s.pos[i+1]*sa,Yq=s.pos[i]*sa+s.pos[i+1]*ca;eP.push(cx+X,Y+Yq,cz+s.pos[i+2]);eN.push(n[i]*ca-n[i+1]*sa,n[i]*sa+n[i+1]*ca,n[i+2]);const oc=clamp(.5+s.pos[i+2]*4+s.pos[i+1]*1.2,.35,1);eT.push(oc,1,0,q.t==='ice'?1:0)}for(const i of s.idx)idx.push(base+i);base+=s.pos.length/3}
  const cat=(a,b)=>{const r=new Float32Array(a.length+b.length);r.set(a);r.set(b,a.length);return r};const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(cat(pos,eP),3));g.setAttribute('normal',new THREE.BufferAttribute(cat(nor,eN),3));g.setAttribute('aT',new THREE.BufferAttribute(cat(aT,eT),4));g.setIndex(new THREE.BufferAttribute(base>65535?new Uint32Array(idx):new Uint16Array(idx),1));g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,j.y0+CHM/2,-3),16);
  const me=new THREE.Mesh(g,this.mat);me.castShadow=me.receiveShadow=true;me.matrixAutoUpdate=false;this.scene.add(me);this.map.set(j.i,me)}
 // görünür aralığı hazırla
 tick(Y0,Y1,ms,sync){const a=Math.max(-1,Math.floor((Y0-1)/CHM)),b=Math.min(Math.ceil((topYm+3)/CHM),Math.floor((Y1+1)/CHM));for(const[k,m]of this.map){m.visible=k>=a&&k<=b;if(k<a-3||k>b+3){this.scene.remove(m);m.geometry.dispose();this.map.delete(k)}}
  const want=[];for(let i=a;i<=b;i++)want.push(i);want.push(b+1,a-1);if(sync){for(let i=a;i<=b;i++)if(!this.map.has(i))this.run(this.begin(i),0);return true}
  if(this.job&&(this.job.i<a-2||this.job.i>b+2||this.map.has(this.job.i)))this.job=null;if(!this.job){const i=want.find(q=>q>=-1&&!this.map.has(q));if(i!==undefined)this.job=this.begin(i)}if(this.job&&this.run(this.job,ms))this.job=null;return!want.slice(0,b-a+1).some(q=>!this.map.has(q))}}
// ---- komşu sırtlar (orta plan) ----
export function wings(mat){const G=new THREE.Group();const H=topYm;const D=L.m.isles?[]:[[-37,-34,15,.62,2],[40,-42,17,.86,3],[-74,-92,28,1.05,4],[84,-110,30,.74,5]];
 for(const[cx,cz,hw,hf,sd]of D){const st=.9,hh=H*hf,nx=Math.ceil(hw*2.4/st),ny=Math.ceil((hh+14)/st),pos=[],idx=[],aT=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const X=-hw*1.2+i*st,Y=-12+j*st;let z=wallZ(X/2.6,Y/2.6,sd,true)*2.6+(fb(X*2.2+sd*90,Y*1.5)-.5)*9;const w=hw*(1-.55*Math.pow(clamp(Y/hh,0,1),1.7))+(fb(Y*6+sd*50,sd*31)-.5)*8;const d=w-Math.abs(X)+(fb(X*8,Y*8+sd*77)-.5)*3;if(d<3)z-=(3-d)*(3-d)*.16+(d<0?-d*2.6:0);const t=hh-Math.abs(X)*.55-Y+(fb(X*9+sd*20,5)-.5)*6;if(t<0)z+=t*3;pos.push(cx+X,Y,cz+Math.max(z,-60));aT.push(clamp(.62+z*.05,.35,1),0,0,L.m.ice?ss(.5,.62,fb(X*6+sd*40,Y*3)):0)}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;if(Math.min(pos[a*3+2],pos[d*3+2],pos[b*3+2],pos[c*3+2])-cz<-34)continue;idx.push(a,b,d,a,d,c)}const m=new THREE.Mesh(geo(pos,idx,aT),mat);m.receiveShadow=false;G.add(m)}
 return G}
// ---- kamp çıkıntısı ----
export function ledgeMesh(mat,l){const x0=wx(l.x0)-.35,x1=wx(l.x1)+.35,Y=wy(l.y),n=Math.ceil((x1-x0)/.11),pr=[];
 // profil: (z,y) arkadan öne ve alttan duvara
 const pf=[[-1.2,0],[-.6,0],[-.1,.0],[.3,0],[.7,0],[1.1,0],[1.5,0],[1.8,-.01],[2.02,-.05],[2.12,-.16],[2.1,-.34],[1.95,-.6],[1.7,-.85],[1.45,-1.15],[1.1,-1.45],[.8,-1.85],[.35,-2.25],[-.2,-2.7],[-1.2,-3.1]];const pos=[],idx=[],aT=[],k=pf.length,sd=l.y*.01;
 for(let i=0;i<=n;i++){const X=lerp(x0,x1,i/n),u=Math.abs(i/n*2-1),nar=Math.pow(1-Math.pow(u,3.2),.6);for(let j=0;j<k;j++){let[z,y]=pf[j];z=z>0?z*(.28+.72*nar)+(fb(X*40+sd,j*9)-.5)*.55*ss(1,2,z):z;if(y<-.02){y*=.45+.55*nar;y+=(cell2(X*64+sd*5,y*90+j*7))*.13;z+=cell1(X*50+sd,y*64)*.25}else y+=(fb(X*50+sd,z*50)-.5)*.09*(z>1.2?1:.6);const w=wallZ(X,Y+y);pos.push(X,Y+y,Math.max(w-.5,0)*0+z+.0+(j===0?w-1.2:0));aT.push(clamp(y<-.05?.55:1-.35*Math.exp(-Math.max(0,z-.1)*2.2),.3,1),0,y>-.06?1:0,0)}}
 for(let i=0;i<n;i++)for(let j=0;j<k-1;j++){const a=i*k+j,b=a+1,c=a+k,d=c+1;idx.push(a,b,c,b,d,c)}const m=new THREE.Mesh(geo(pos,idx,aT),mat);m.castShadow=m.receiveShadow=true;return m}

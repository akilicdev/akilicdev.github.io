(()=>{var Tf=Object.defineProperty;var jo=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var wf=(i,t)=>{for(var e in t)Tf(i,e,{get:t[e],enumerable:!0})};function Ef(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function iu(){let i=Ws("canvas");return i.style.display="block",i}function nc(...i){let t="THREE."+i.shift();ms?ms("log",t,...i):console.log(t,...i)}function su(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=su(i);let t="THREE."+i.shift();if(ms)ms("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Lt(...i){i=su(i);let t="THREE."+i.shift();if(ms)ms("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Dn(...i){let t=i.join(" ");t in jc||(jc[t]=!0,Dt(...i))}function ru(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function If(i,t){return(i%t+t)%t}function tl(i,t,e){return(1-e)*i+e*t}function Ao(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Nf(){let i={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qt&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Vs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zi]:{primaries:t,whitePoint:n,transfer:Vs,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:Qt,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}function ll(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function gl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fi.fromArray(i,r);let o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=t.dot(Fi),c=e.dot(Fi),h=n.dot(Fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function $f(i,t,e,n,s,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ti,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Kr);return c<e.near||c>e.far?null:{distance:c,point:Kr.clone(),object:i}}function jr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Wr),i.getVertexAttribute("position",l,Xr),i.getVertexAttribute("position",c,qr);let h=$f(i,t,e,n,Wr,Xr,qr,mh);if(h){let d=new H;Zs.getBarycoord(mh,Wr,Xr,qr,d),s&&(i.getVertexAttribute("uv",o,Yr),i.getVertexAttribute("uv",l,Zr),i.getVertexAttribute("uv",c,Jr),h.uv=new zt().addScaledVector(Yr,d.x).addScaledVector(Zr,d.y).addScaledVector(Jr,d.z)),r&&(i.getVertexAttribute("uv1",o,Yr),i.getVertexAttribute("uv1",l,Zr),i.getVertexAttribute("uv1",c,Jr),h.uv1=new zt().addScaledVector(Yr,d.x).addScaledVector(Zr,d.y).addScaledVector(Jr,d.z)),a&&(i.getVertexAttribute("normal",o,fh),i.getVertexAttribute("normal",l,dh),i.getVertexAttribute("normal",c,ph),h.normal=new H().addScaledVector(fh,d.x).addScaledVector(dh,d.y).addScaledVector(ph,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};Zs.getNormal(Wr,Xr,qr,u.normal),h.face=u,h.barycoord=d}return h}function Zi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(vh(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(vh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=Zi(i[e]);for(let s in n)t[s]=n[s]}return t}function vh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}function hs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function cu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function nd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function id(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=cu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=nd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function yh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Mh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function oc(i,t,e,n){let s=fd(n);switch(e){case Zl:return i*t;case Ha:return i*t/s.components*s.byteLength;case Wa:return i*t/s.components*s.byteLength;case Ei:return i*t*2/s.components*s.byteLength;case Xa:return i*t*2/s.components*s.byteLength;case Jl:return i*t*3/s.components*s.byteLength;case Ke:return i*t*4/s.components*s.byteLength;case qa:return i*t*4/s.components*s.byteLength;case or:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:case $a:return Math.max(i,16)*Math.max(t,8)/4;case Ya:case Ja:return Math.max(i,8)*Math.max(t,8)/2;case Ka:case ja:case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:case ur:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ro:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case po:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _o:case vo:case yo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mo:case So:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fr:case bo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fd(i){switch(i){case Ve:case Wl:return{byteLength:1,components:1};case As:case Xl:case En:return{byteLength:2,components:1};case Ga:case Va:return{byteLength:2,components:4};case wn:case ka:case Je:return{byteLength:4,components:1};case ql:case Yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Ah,Rl,Th,sr,wh,Ss,Ti,Ze,zn,Xi,bs,Cl,Il,Pl,Eh,qi,Rh,Ch,Ih,Ph,Lh,Nh,Dh,Uh,Ll,Nl,Fh,Oh,Bh,zh,kh,Gh,Vh,Hh,Wh,oa,la,ca,ps,ha,ua,fa,da,Dl,Xh,qh,gn,Ul,Fl,Ol,Bl,zl,kl,Gl,Vl,si,wi,rr,ar,pa,Nn,ma,_e,za,Hl,Le,Yh,ri,Ve,Wl,Xl,As,ka,wn,Je,En,Ga,Va,Yi,ql,Yl,Zl,Jl,Ke,Un,kn,Ha,Wa,Ei,Xa,qa,or,lr,cr,hr,Ya,Za,Ja,$a,Ka,ja,Qa,to,eo,ur,no,io,so,ro,ao,oo,lo,co,ho,uo,fo,po,mo,go,xo,_o,vo,yo,Mo,So,fr,bo,Gs,ga,ra,Sl,bl,Al,Tl,Zh,$l,Jh,ai,rn,zi,Vs,Qt,aa,$h,Kh,jh,Qh,Kl,tu,eu,jl,Ql,nu,tc,ec,pn,Hs,Rf,jc,ms,au,Fn,ke,Qo,xa,zt,mn,H,el,Qc,Ut,nl,th,eh,Wt,Qi,_a,Df,gs,Uf,sl,$e,le,va,an,Xs,ya,se,ts,Mn,Ff,Of,di,Nr,nn,nh,ih,xi,qs,Bf,sh,es,$n,Dr,Us,zf,kf,rh,ah,oh,lh,Gf,ns,rl,al,ol,On,ei,Vf,xs,ou,Sn,Di,Zt,Ge,Ys,bn,Kn,cl,jn,is,ss,ch,hl,ul,fl,dl,pl,ml,Zs,Bn,Qn,An,Ur,rs,as,os,pi,mi,Ui,Fs,Fr,Or,Fi,Hf,Te,Br,Wf,ge,_s,vs,fe,Xf,Os,xl,_i,qf,dn,_l,ls,sn,Bs,Pn,zr,kr,we,vl,Yf,Zf,Tn,Jf,ki,ti,yl,Gr,Vr,Ma,Gi,hh,Oi,Hr,uh,Wr,Xr,qr,fh,dh,ph,Yr,Zr,Jr,Ml,$r,mh,Kr,ce,vi,yi,cs,gh,Qr,xh,Kf,zs,ks,Js,Bi,jf,ta,Vi,_h,Sa,$s,ii,Ks,js,Mi,Qs,ba,tr,Hi,Wi,ys,lu,td,ed,Fe,Aa,Ta,wa,Si,Ea,Ra,Ca,Ia,on,bi,Pa,La,Na,er,Ai,Da,Ua,hu,Fa,na,ia,Ln,nr,gi,Sh,bh,Ye,Oa,ir,us,fs,Ms,Ba,rc,sd,ac,rd,ad,od,ld,cd,hd,ud,sa,wl,ue,Zx,El,lc=jo(()=>{Ah=0,Rl=1,Th=2,sr=1,wh=2,Ss=3,Ti=0,Ze=1,zn=2,Xi=0,bs=1,Cl=2,Il=3,Pl=4,Eh=5,qi=100,Rh=101,Ch=102,Ih=103,Ph=104,Lh=200,Nh=201,Dh=202,Uh=203,Ll=204,Nl=205,Fh=206,Oh=207,Bh=208,zh=209,kh=210,Gh=211,Vh=212,Hh=213,Wh=214,oa=0,la=1,ca=2,ps=3,ha=4,ua=5,fa=6,da=7,Dl=0,Xh=1,qh=2,gn=0,Ul=1,Fl=2,Ol=3,Bl=4,zl=5,kl=6,Gl=7,Vl=300,si=301,wi=302,rr=303,ar=304,pa=1e3,Nn=1001,ma=1002,_e=1003,za=1004,Hl=1005,Le=1006,Yh=1007,ri=1008,Ve=1009,Wl=1010,Xl=1011,As=1012,ka=1013,wn=1014,Je=1015,En=1016,Ga=1017,Va=1018,Yi=1020,ql=35902,Yl=35899,Zl=1021,Jl=1022,Ke=1023,Un=1026,kn=1027,Ha=1028,Wa=1029,Ei=1030,Xa=1031,qa=1033,or=33776,lr=33777,cr=33778,hr=33779,Ya=35840,Za=35841,Ja=35842,$a=35843,Ka=36196,ja=37492,Qa=37496,to=37488,eo=37489,ur=37490,no=37491,io=37808,so=37809,ro=37810,ao=37811,oo=37812,lo=37813,co=37814,ho=37815,uo=37816,fo=37817,po=37818,mo=37819,go=37820,xo=37821,_o=36492,vo=36494,yo=36495,Mo=36283,So=36284,fr=36285,bo=36286,Gs=2300,ga=2301,ra=2302,Sl=2303,bl=2400,Al=2401,Tl=2402,Zh=3200,$l=0,Jh=1,ai="",rn="srgb",zi="srgb-linear",Vs="linear",Qt="srgb",aa=7680,$h=519,Kh=512,jh=513,Qh=514,Kl=515,tu=516,eu=517,jl=518,Ql=519,nu=35044,tc=35048,ec="300 es",pn=2e3,Hs=2001;Rf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rf.Float16Array=Float16Array);jc={},ms=null;au={[oa]:oa,[ca]:fa,[ha]:ha,[ps]:ua,[la]:la,[fa]:ca,[da]:da,[ua]:ps},Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qo=Math.PI/180,xa=180/Math.PI;zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],x=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==x||h!==g){let p=l*u+c*x+h*g+d*y;p<0&&(u=-u,x=-x,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),A=Math.sin(v);m=Math.sin(m*v)/A,o=Math.sin(o*v)/A,l=l*m+u*o,c=c*m+x*o,h=h*m+g*o,d=d*m+y*o}else{l=l*m+u*o,c=c*m+x*o,h=h*m+g*o,d=d*m+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],x=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*x-c*u,t[e+1]=l*g+h*u+c*d-o*x,t[e+2]=c*g+h*x+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),x=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*x*g,this._y=c*x*d-u*h*g,this._z=c*h*g+u*x*d,this._w=c*h*d-u*x*g;break;case"YXZ":this._x=u*h*d+c*x*g,this._y=c*x*d-u*h*g,this._z=c*h*g-u*x*d,this._w=c*h*d+u*x*g;break;case"ZXY":this._x=u*h*d-c*x*g,this._y=c*x*d+u*h*g,this._z=c*h*g+u*x*d,this._w=c*h*d-u*x*g;break;case"ZYX":this._x=u*h*d-c*x*g,this._y=c*x*d+u*h*g,this._z=c*h*g-u*x*d,this._w=c*h*d+u*x*g;break;case"YZX":this._x=u*h*d+c*x*g,this._y=c*x*d+u*h*g,this._z=c*h*g-u*x*d,this._w=c*h*d-u*x*g;break;case"XZY":this._x=u*h*d-c*x*g,this._y=c*x*d-u*h*g,this._z=c*h*g+u*x*d,this._w=c*h*d+u*x*g;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let x=.5/Math.sqrt(u+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>d){let x=2*Math.sqrt(1+n-o-d);this._w=(h-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>d){let x=2*Math.sqrt(1+o-n-d);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+d-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return el.copy(this).projectOnVector(t),this.sub(el)}reflect(t){return this.sub(el.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},el=new H,Qc=new mn,Ut=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],x=n[5],g=n[8],y=s[0],p=s[3],m=s[6],v=s[1],A=s[4],M=s[7],I=s[2],T=s[5],_=s[8];return r[0]=a*y+o*v+l*I,r[3]=a*p+o*A+l*T,r[6]=a*m+o*M+l*_,r[1]=c*y+h*v+d*I,r[4]=c*p+h*A+d*T,r[7]=c*m+h*M+d*_,r[2]=u*y+x*v+g*I,r[5]=u*p+x*A+g*T,r[8]=u*m+x*M+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,x=c*r-a*l,g=e*d+n*u+s*x;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=x*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nl.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nl.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nl=new Ut,th=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt=Nf();_a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qi===void 0&&(Qi=Ws("canvas")),Qi.width=t.width,Qi.height=t.height;let s=Qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ws("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Df=0,gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(il(s[a].image)):r.push(il(s[a]))}else r=il(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Uf=0,sl=new H,$e=class i extends Fn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=Le,a=ri,o=Ke,l=Ve,c=i.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=dr(),this.name="",this.source=new gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Vl;$e.DEFAULT_ANISOTROPY=1;le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],x=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+x+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(x+1)/2,I=(m+1)/2,T=(h+u)/4,_=(d+y)/4,C=(g+p)/4;return A>M&&A>I?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=_/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=C/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=_/r,s=C/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+x+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends Fn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xs=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ya=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,x,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,x,g,y,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,x,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=x,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),a=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,x=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=x+g*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=g+x*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,x=l*d,g=c*h,y=c*d;e[0]=u+y*o,e[4]=g*o-x,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=x*o-g,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,x=l*d,g=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=g+x*o,e[1]=x+g*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,x=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=g*c-x,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=x*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,x=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=g*d+x,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=x*d+g,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,x=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=x*d-g,e[2]=g*d-x,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ff,t,Of)}lookAt(t,e,n){let s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),di.crossVectors(n,nn),di.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),di.crossVectors(n,nn)),di.normalize(),Nr.crossVectors(nn,di),s[0]=di.x,s[4]=Nr.x,s[8]=nn.x,s[1]=di.y,s[5]=Nr.y,s[9]=nn.y,s[2]=di.z,s[6]=Nr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],x=n[13],g=n[2],y=n[6],p=n[10],m=n[14],v=n[3],A=n[7],M=n[11],I=n[15],T=s[0],_=s[4],C=s[8],F=s[12],N=s[1],z=s[5],G=s[9],f=s[13],E=s[2],R=s[6],S=s[10],D=s[14],P=s[3],O=s[7],V=s[11],Z=s[15];return r[0]=a*T+o*N+l*E+c*P,r[4]=a*_+o*z+l*R+c*O,r[8]=a*C+o*G+l*S+c*V,r[12]=a*F+o*f+l*D+c*Z,r[1]=h*T+d*N+u*E+x*P,r[5]=h*_+d*z+u*R+x*O,r[9]=h*C+d*G+u*S+x*V,r[13]=h*F+d*f+u*D+x*Z,r[2]=g*T+y*N+p*E+m*P,r[6]=g*_+y*z+p*R+m*O,r[10]=g*C+y*G+p*S+m*V,r[14]=g*F+y*f+p*D+m*Z,r[3]=v*T+A*N+M*E+I*P,r[7]=v*_+A*z+M*R+I*O,r[11]=v*C+A*G+M*S+I*V,r[15]=v*F+A*f+M*D+I*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],x=t[14],g=t[3],y=t[7],p=t[11],m=t[15],v=l*x-c*u,A=o*x-c*d,M=o*u-l*d,I=a*x-c*h,T=a*u-l*h,_=a*d-o*h;return e*(y*v-p*A+m*M)-n*(g*v-p*I+m*T)+s*(g*A-y*I+m*_)-r*(g*M-y*T+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],x=t[11],g=t[12],y=t[13],p=t[14],m=t[15],v=e*o-n*a,A=e*l-s*a,M=e*c-r*a,I=n*l-s*o,T=n*c-r*o,_=s*c-r*l,C=h*y-d*g,F=h*p-u*g,N=h*m-x*g,z=d*p-u*y,G=d*m-x*y,f=u*m-x*p,E=v*f-A*G+M*z+I*N-T*F+_*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=(o*f-l*G+c*z)*R,t[1]=(s*G-n*f-r*z)*R,t[2]=(y*_-p*T+m*I)*R,t[3]=(u*T-d*_-x*I)*R,t[4]=(l*N-a*f-c*F)*R,t[5]=(e*f-s*N+r*F)*R,t[6]=(p*M-g*_-m*A)*R,t[7]=(h*_-u*M+x*A)*R,t[8]=(a*G-o*N+c*C)*R,t[9]=(n*N-e*G-r*C)*R,t[10]=(g*T-y*M+m*v)*R,t[11]=(d*M-h*T-x*v)*R,t[12]=(o*F-a*z-l*C)*R,t[13]=(e*z-n*F+s*C)*R,t[14]=(y*A-g*I-p*v)*R,t[15]=(h*I-d*A+u*v)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,x=r*h,g=r*d,y=a*h,p=a*d,m=o*d,v=l*c,A=l*h,M=l*d,I=n.x,T=n.y,_=n.z;return s[0]=(1-(y+m))*I,s[1]=(x+M)*I,s[2]=(g-A)*I,s[3]=0,s[4]=(x-M)*T,s[5]=(1-(u+m))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(g+A)*_,s[9]=(p-v)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ts.set(s[0],s[1],s[2]).length(),o=ts.set(s[4],s[5],s[6]).length(),l=ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);let c=1/a,h=1/o,d=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,e.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),x=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===pn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Hs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),x=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===pn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Hs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ts=new H,Mn=new se,Ff=new H(0,0,0),Of=new H(1,1,1),di=new H,Nr=new H,nn=new H,nh=new se,ih=new mn,xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ih.setFromEuler(this),this.setFromQuaternion(ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bf=0,sh=new H,es=new mn,$n=new se,Dr=new H,Us=new H,zf=new H,kf=new mn,rh=new H(1,0,0),ah=new H(0,1,0),oh=new H(0,0,1),lh={type:"added"},Gf={type:"removed"},ns={type:"childadded",child:null},rl={type:"childremoved",child:null},al=!0,ol=!0,On=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new xi,n=new mn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Ut}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=al,this.matrixWorldAutoUpdate=ol,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(rh,t)}rotateY(t){return this.rotateOnAxis(ah,t)}rotateZ(t){return this.rotateOnAxis(oh,t)}translateOnAxis(t,e){return sh.copy(t).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rh,t)}translateY(t){return this.translateOnAxis(ah,t)}translateZ(t){return this.translateOnAxis(oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Us,Dr,this.up):$n.lookAt(Dr,Us,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),es.setFromRotationMatrix($n),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lh),ns.child=t,this.dispatchEvent(ns),ns.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gf),rl.child=t,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lh),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),x=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),x.length>0&&(n.animations=x),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),al}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),al=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ol}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ol=t}};On.DEFAULT_UP=new H(0,1,0);ei=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vf={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),x=.02,g=.005;c.inputState.pinching&&u>x+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=x-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Di={h:0,s:0,l:0};Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=If(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ll(a,r,t+1/3),this.g=ll(a,r,t),this.b=ll(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Wt.workingToColorSpace(Ge.copy(this),t),Math.round(Yt(Ge.r*255,0,255))*65536+Math.round(Yt(Ge.g*255,0,255))*256+Math.round(Yt(Ge.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=rn){Wt.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(Di),Sn.s===0&&(Sn.h=Di.h),Di.s===0&&(Di.h=Sn.h);let n=tl(Sn.h,Di.h,e),s=tl(Sn.s,Di.s,e),r=tl(Sn.l,Di.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Zt;Zt.NAMES=ou;Ys=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bn=new H,Kn=new H,cl=new H,jn=new H,is=new H,ss=new H,ch=new H,hl=new H,ul=new H,fl=new H,dl=new le,pl=new le,ml=new le,Zs=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Kn.subVectors(n,e),cl.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(Kn),l=bn.dot(cl),c=Kn.dot(Kn),h=Kn.dot(cl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,x=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-x-g,g,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return dl.setScalar(0),pl.setScalar(0),ml.setScalar(0),dl.fromBufferAttribute(t,e),pl.fromBufferAttribute(t,n),ml.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dl,r.x),a.addScaledVector(pl,r.y),a.addScaledVector(ml,r.z),a}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Kn.subVectors(t,e),bn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),bn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;is.subVectors(s,n),ss.subVectors(r,n),hl.subVectors(t,n);let l=is.dot(hl),c=ss.dot(hl);if(l<=0&&c<=0)return e.copy(n);ul.subVectors(t,s);let h=is.dot(ul),d=ss.dot(ul);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(is,a);fl.subVectors(t,r);let x=is.dot(fl),g=ss.dot(fl);if(g>=0&&x<=g)return e.copy(r);let y=x*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ss,o);let p=h*g-x*d;if(p<=0&&d-h>=0&&x-g>=0)return ch.subVectors(r,s),o=(d-h)/(d-h+(x-g)),e.copy(s).addScaledVector(ch,o);let m=1/(p+y+u);return a=y*m,o=u*m,e.copy(n).addScaledVector(is,a).addScaledVector(ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fs),Fr.subVectors(this.max,Fs),rs.subVectors(t.a,Fs),as.subVectors(t.b,Fs),os.subVectors(t.c,Fs),!gl(Hf,rs,as,os,Fr)))return!1;pi.subVectors(as,rs),mi.subVectors(os,as),Ui.subVectors(rs,os);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Ui.z,Ui.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Ui.z,0,-Ui.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Ui.y,Ui.x,0];return gl(e,rs,as,os,Fr)?(Or.crossVectors(pi,mi),e=[Or.x,Or.y,Or.z],gl(e,rs,as,os,Fr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qn=[new H,new H,new H,new H,new H,new H,new H,new H],An=new H,Ur=new Bn,rs=new H,as=new H,os=new H,pi=new H,mi=new H,Ui=new H,Fs=new H,Fr=new H,Or=new H,Fi=new H,Hf=[1,0,0,0,1,0,0,0,1];Te=new H,Br=new zt,Wf=0,ge=class extends Fn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nu,this.updateRanges=[],this.gpuType=Je,this.version=0,this._normalizationScale=t!==void 0?ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lf(t,this.array)}},_s=class extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}},vs=class extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}},fe=class extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xf=new Bn,Os=new H,xl=new H,_i=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(xl)),this.expandByPoint(Os.copy(t.center).sub(xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qf=0,dn=new se,_l=new On,ls=new H,sn=new Bn,Bs=new Bn,Pn=new H,zr=new H,kr=new H,we=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ef(t)?vs:_s)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return _l.lookAt(t),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,sn.min),kr.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(sn.min,Bs.min),kr.addVectors(sn.max,Bs.max),sn.expandByPoint(zr),sn.expandByPoint(kr)):(sn.expandByPoint(Bs.min),sn.expandByPoint(Bs.max))}sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pn.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(t,c),Pn.add(ls)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new H,l[F]=new H;let h=new H,d=new H,u=new H,x=new zt,g=new zt,y=new zt,p=new H,m=new H;function v(F,N,z){c[F]=c[N]=c[z]=1,h.fromBufferAttribute(n,F),d.fromBufferAttribute(n,N),u.fromBufferAttribute(n,z),x.fromBufferAttribute(r,F),g.fromBufferAttribute(r,N),y.fromBufferAttribute(r,z),d.sub(h),u.sub(h),g.sub(x),y.sub(x);let G=1/(g.x*y.y-y.x*g.y);isFinite(G)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(G),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(G),o[F].add(p),o[N].add(p),o[z].add(p),l[F].add(m),l[N].add(m),l[z].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let F=0,N=A.length;F<N;++F){let z=A[F],G=z.start,f=z.count;for(let E=G,R=Math.min(t.count,G+f);E<R;E+=3)v(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let M=new H,I=new H,T=new H,_=new H;function C(F){T.fromBufferAttribute(s,F),_.copy(T);let N=o[F];M.copy(N),M.sub(T.multiplyScalar(T.dot(N))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),I.crossVectors(_,N);let G=I.dot(l[F])<0?-1:1;a.setXYZW(F,M.x,M.y,M.z,G)}for(let F=0,N=n.count;F<N;++F)c[F]&&C(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,x=n.count;u<x;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let u=0,x=t.count;u<x;u+=3){let g=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,x=e.count;u<x;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),x=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?x=l[y]*o.data.stride+o.offset:x=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[x++]}return new ge(u,h,d)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],x=t(u,n);l.push(x)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let x=c[d];h.push(x.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,x=d.length;u<x;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vl=new H,Yf=new H,Zf=new Ut,Tn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vl.subVectors(n,e).cross(Yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zf.getNormalMatrix(t),s=this.coplanarPoint(vl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jf=0,ki=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=bs,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Nl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ti=new H,yl=new H,Gr=new H,Vr=new H,Ma=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yl.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),Vr.copy(this.origin).sub(yl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Gr),o=Vr.dot(this.direction),l=-Vr.dot(Gr),c=Vr.lengthSq(),h=Math.abs(1-a*a),d,u,x,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,x=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),x=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),x=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),x=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),x=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),x=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),x=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(yl).addScaledVector(Gr,u),x}intersectSphere(t,e){if(t.radius<0)return null;ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,x=t.z-a.z,g=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,A=n.z-a.z,M=Math.abs(l),I=Math.abs(c),T=Math.abs(h),_,C,F,N,z,G,f,E,R,S,D,P;if(M>=I&&M>=T?(F=l,G=d,R=g,P=m,l>=0?(_=c,C=h,N=u,z=x,f=y,E=p,S=v,D=A):(_=h,C=c,N=x,z=u,f=p,E=y,S=A,D=v)):I>=T?(F=c,G=u,R=y,P=v,c>=0?(_=h,C=l,N=x,z=d,f=p,E=g,S=A,D=m):(_=l,C=h,N=d,z=x,f=g,E=p,S=m,D=A)):(F=h,G=x,R=p,P=A,h>=0?(_=l,C=c,N=d,z=u,f=g,E=y,S=m,D=v):(_=c,C=l,N=u,z=d,f=y,E=g,S=v,D=m)),F===0)return null;let O=_/F,V=C/F,Z=1/F,tt=N-O*G,vt=z-V*G,J=f-O*R,rt=E-V*R,pt=S-O*P,At=D-V*P,ft=pt*rt-At*J,wt=tt*At-vt*pt,$t=J*vt-rt*tt;if(s){if(ft<0||wt<0||$t<0)return null}else if((ft<0||wt<0||$t<0)&&(ft>0||wt>0||$t>0))return null;let Et=ft+wt+$t;if(Et===0)return null;let Kt=Z*(ft*G+wt*R+$t*P);return(Et>0?Kt<0:Kt>0)?null:this.at(Kt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gi=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hh=new se,Oi=new Ma,Hr=new _i,uh=new H,Wr=new H,Xr=new H,qr=new H,fh=new H,dh=new H,ph=new H,Yr=new zt,Zr=new zt,Jr=new zt,Ml=new le,$r=new le,mh=new H,Kr=new H,ce=class extends On{constructor(t=new we,e=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){$r.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Ml.fromBufferAttribute(a[c],e),o?$r.addScaledVector(Ml,d):$r.addScaledVector(Ml.sub(n),d))}n.add($r)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Oi.copy(t.ray).recast(t.near),!(Hr.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Hr,uh)===null||Oi.origin.distanceToSquared(uh)>(t.far-t.near)**2))&&(hh.copy(r).invert(),Oi.copy(t.ray).applyMatrix4(hh),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,x.start),A=Math.min(o.count,Math.min(p.start+p.count,x.start+x.count));for(let M=v,I=A;M<I;M+=3){let T=o.getX(M),_=o.getX(M+1),C=o.getX(M+2);s=jr(this,m,t,n,c,h,d,T,_,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,x.start),y=Math.min(o.count,x.start+x.count);for(let p=g,m=y;p<m;p+=3){let v=o.getX(p),A=o.getX(p+1),M=o.getX(p+2);s=jr(this,a,t,n,c,h,d,v,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,x.start),A=Math.min(l.count,Math.min(p.start+p.count,x.start+x.count));for(let M=v,I=A;M<I;M+=3){let T=M,_=M+1,C=M+2;s=jr(this,m,t,n,c,h,d,T,_,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let p=g,m=y;p<m;p+=3){let v=p,A=p+1,M=p+2;s=jr(this,a,t,n,c,h,d,v,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};vi=class extends $e{constructor(t=null,e=1,n=1,s,r,a,o,l,c=_e,h=_e,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yi=class extends ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cs=new se,gh=new se,Qr=[],xh=new Bn,Kf=new se,zs=new ce,ks=new _i,Js=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),xh.copy(t.boundingBox).applyMatrix4(cs),this.boundingBox.union(xh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),ks.copy(t.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),t.ray.intersectsSphere(ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),gh.multiplyMatrices(n,cs),zs.matrixWorld=gh,zs.raycast(t,Qr);for(let a=0,o=Qr.length;a<o;a++){let l=Qr[a];l.instanceId=r,l.object=this,e.push(l)}Qr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(s*this.count),s,this.count,Ha,Je));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bi=new _i,jf=new zt(.5,.5),ta=new H,Vi=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],x=r[7],g=r[8],y=r[9],p=r[10],m=r[11],v=r[12],A=r[13],M=r[14],I=r[15];if(s[0].setComponents(c-a,x-h,m-g,I-v).normalize(),s[1].setComponents(c+a,x+h,m+g,I+v).normalize(),s[2].setComponents(c+o,x+d,m+y,I+A).normalize(),s[3].setComponents(c-o,x-d,m-y,I-A).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,x-u,m-p,I-M).normalize();else if(s[4].setComponents(c-l,x-u,m-p,I-M).normalize(),e===pn)s[5].setComponents(c+l,x+u,m+p,I+M).normalize();else if(e===Hs)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);let e=jf.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_h=new se,Sa=class i{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vi),n[s].setFromProjectionMatrix(_h,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},$s=class extends $e{constructor(t=[],e=si,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ii=class extends $e{constructor(t,e,n=wn,s,r,a,o=_e,l=_e,c,h=Un,d=1){if(h!==Un&&h!==kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ks=class extends ii{constructor(t,e=wn,n=si,s,r,a=_e,o=_e,l,c=Un){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},js=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mi=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,x=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(d,2));function g(y,p,m,v,A,M,I,T,_,C,F){let N=M/_,z=I/C,G=M/2,f=I/2,E=T/2,R=_+1,S=C+1,D=0,P=0,O=new H;for(let V=0;V<S;V++){let Z=V*z-f;for(let tt=0;tt<R;tt++){let vt=tt*N-G;O[y]=vt*v,O[p]=Z*A,O[m]=E,c.push(O.x,O.y,O.z),O[y]=0,O[p]=0,O[m]=T>0?1:-1,h.push(O.x,O.y,O.z),d.push(tt/_),d.push(1-V/C),D+=1}}for(let V=0;V<C;V++)for(let Z=0;Z<_;Z++){let tt=u+Z+R*V,vt=u+Z+R*(V+1),J=u+(Z+1)+R*(V+1),rt=u+(Z+1)+R*V;l.push(tt,vt,rt),l.push(vt,J,rt),P+=6}o.addGroup(x,P,F),x+=P,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Qs=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],x=[],g=0,y=[],p=n/2,m=0;v(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(x,2));function v(){let M=new H,I=new H,T=0,_=(e-t)/n;for(let C=0;C<=r;C++){let F=[],N=C/r,z=N*(e-t)+t;for(let G=0;G<=s;G++){let f=G/s,E=f*l+o,R=Math.sin(E),S=Math.cos(E);I.x=z*R,I.y=-N*n+p,I.z=z*S,d.push(I.x,I.y,I.z),M.set(R,_,S).normalize(),u.push(M.x,M.y,M.z),x.push(f,1-N),F.push(g++)}y.push(F)}for(let C=0;C<s;C++)for(let F=0;F<r;F++){let N=y[F][C],z=y[F+1][C],G=y[F+1][C+1],f=y[F][C+1];(t>0||F!==0)&&(h.push(N,z,f),T+=3),(e>0||F!==r-1)&&(h.push(z,G,f),T+=3)}c.addGroup(m,T,0),m+=T}function A(M){let I=g,T=new zt,_=new H,C=0,F=M===!0?t:e,N=M===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,p*N,0),u.push(0,N,0),x.push(.5,.5),g++;let z=g;for(let G=0;G<=s;G++){let E=G/s*l+o,R=Math.cos(E),S=Math.sin(E);_.x=F*S,_.y=p*N,_.z=F*R,d.push(_.x,_.y,_.z),u.push(0,N,0),T.x=R*.5+.5,T.y=S*.5*N+.5,x.push(T.x,T.y),g++}for(let G=0;G<s;G++){let f=I+G,E=z+G;M===!0?h.push(E,E+1,f):h.push(E+1,E,f),C+=3}c.addGroup(m,C,M===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ba=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let A=new H,M=new H,I=new H;for(let T=0;T<e.length;T+=3)x(e[T+0],A),x(e[T+1],M),x(e[T+2],I),l(A,M,I,v)}function l(v,A,M,I){let T=I+1,_=[];for(let C=0;C<=T;C++){_[C]=[];let F=v.clone().lerp(M,C/T),N=A.clone().lerp(M,C/T),z=T-C;for(let G=0;G<=z;G++)G===0&&C===T?_[C][G]=F:_[C][G]=F.clone().lerp(N,G/z)}for(let C=0;C<T;C++)for(let F=0;F<2*(T-C)-1;F++){let N=Math.floor(F/2);F%2===0?(u(_[C][N+1]),u(_[C+1][N]),u(_[C][N])):(u(_[C][N+1]),u(_[C+1][N+1]),u(_[C+1][N]))}}function c(v){let A=new H;for(let M=0;M<r.length;M+=3)A.x=r[M+0],A.y=r[M+1],A.z=r[M+2],A.normalize().multiplyScalar(v),r[M+0]=A.x,r[M+1]=A.y,r[M+2]=A.z}function h(){let v=new H;for(let A=0;A<r.length;A+=3){v.x=r[A+0],v.y=r[A+1],v.z=r[A+2];let M=p(v)/2/Math.PI+.5,I=m(v)/Math.PI+.5;a.push(M,1-I)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let A=a[v+0],M=a[v+2],I=a[v+4],T=Math.max(A,M,I),_=Math.min(A,M,I);T>.9&&_<.1&&(A<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),I<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function x(v,A){let M=v*3;A.x=t[M+0],A.y=t[M+1],A.z=t[M+2]}function g(){let v=new H,A=new H,M=new H,I=new H,T=new zt,_=new zt,C=new zt;for(let F=0,N=0;F<r.length;F+=9,N+=6){v.set(r[F+0],r[F+1],r[F+2]),A.set(r[F+3],r[F+4],r[F+5]),M.set(r[F+6],r[F+7],r[F+8]),T.set(a[N+0],a[N+1]),_.set(a[N+2],a[N+3]),C.set(a[N+4],a[N+5]),I.copy(v).add(A).add(M).divideScalar(3);let z=p(I);y(T,N+0,v,z),y(_,N+2,A,z),y(C,N+4,M,z)}}function y(v,A,M,I){I<0&&v.x===1&&(a[A]=v.x-1),M.x===0&&M.z===0&&(a[A]=I/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},tr=class i extends ba{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Hi=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,x=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let v=m*u-a;for(let A=0;A<c;A++){let M=A*d-r;g.push(M,-v,0),y.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let A=v+c*m,M=v+c*(m+1),I=v+1+c*(m+1),T=v+1+c*m;x.push(A,M,T),x.push(M,I,T)}this.setIndex(x),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Wi=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new H,u=new H,x=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let v=[],A=m/n,M=a+A*o,I=t*Math.cos(M),T=Math.sqrt(t*t-I*I),_=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){let F=C/e,N=s+F*r;d.x=-T*Math.cos(N),d.y=I,d.z=T*Math.sin(N),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(F+_,1-A),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let A=h[m][v+1],M=h[m][v],I=h[m+1][v],T=h[m+1][v+1];(m!==0||a>0)&&x.push(A,M,T),(m!==n-1||l<Math.PI)&&x.push(M,I,T)}this.setIndex(x),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ys=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new H,x=new H,g=new H;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let m=0;m<=s;m++){let v=m/s*r;x.x=(t+e*Math.cos(p))*Math.cos(v),x.y=(t+e*Math.cos(p))*Math.sin(v),x.z=e*Math.sin(p),c.push(x.x,x.y,x.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(x,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,A=(s+1)*(y-1)+p,M=(s+1)*y+p;l.push(m,v,M),l.push(v,A,M)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};lu={clone:Zi,merge:He},td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=td,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zi(t.uniforms),this.uniformsGroups=Qf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Aa=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ta=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wa=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Si=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ea=class extends Si{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Al:r=t,o=2*e-n;break;case Tl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Al:a=t,l=2*n-e;break;case Tl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,x=this._weightNext,g=(n-e)/(s-e),y=g*g,p=y*g,m=-u*p+2*u*y-u*g,v=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*g+1,A=(-1-x)*p+(1.5+x)*y+.5*g,M=x*p-x*y;for(let I=0;I!==o;++I)r[I]=m*a[h+I]+v*a[c+I]+A*a[l+I]+M*a[d+I];return r}},Ra=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ca=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ia=class extends Si{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),y=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*g;return r}let u=o*2,x=t-1;for(let g=0;g!==o;++g){let y=a[c+g],p=a[l+g],m=x*u+g*2,v=d[m],A=d[m+1],M=t*u+g*2,I=h[M],T=h[M+1],_=id(n,e,v,I,s);r[g]=cu(_,y,A,T,p)}return r}};on=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hs(e,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hs(t.times,Array),values:hs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ea(t.settings)&&(n.settings={inTangents:hs(t.settings.inTangents,Array),outTangents:hs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ia(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gs:e=this.InterpolantFactoryMethodDiscrete;break;case ga:e=this.InterpolantFactoryMethodLinear;break;case ra:e=this.InterpolantFactoryMethodSmooth;break;case Sl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return ra;case this.InterpolantFactoryMethodBezier:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ea(this.settings)&&(yh(this.settings.inTangents,t),yh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ea(this.settings)&&(Mh(this.settings.inTangents,t),Mh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Lt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Lt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Cf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ra,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,x=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[u+g]||y!==e[x+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let x=0;x!==n;++x)e[u+x]=e[d+x]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=ga;bi=class extends on{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Gs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;Pa=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Pa.prototype.ValueTypeName="color";La=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="number";Na=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},er=class extends on{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;Ai=class extends on{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Gs;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;Da=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Da.prototype.ValueTypeName="vector";Ua=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let x=c[d],g=c[d+1];if(x.global&&(x.lastIndex=0),x.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hu=new Ua,Fa=class{constructor(t){this.manager=t!==void 0?t:hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";na=new H,ia=new mn,Ln=new H,nr=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(na,ia,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Ln.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(na,ia,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,Ln.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gi=new H,Sh=new zt,bh=new zt,Ye=class extends nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,Sh,bh),e.subVectors(bh,Sh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Oa=class extends nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ir=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},us=-90,fs=1,Ms=class extends On{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(us,fs,t,e);s.layers=this.layers,this.add(s);let r=new Ye(us,fs,t,e);r.layers=this.layers,this.add(r);let a=new Ye(us,fs,t,e);a.layers=this.layers,this.add(a);let o=new Ye(us,fs,t,e);o.layers=this.layers,this.add(o);let l=new Ye(us,fs,t,e);l.layers=this.layers,this.add(l);let c=new Ye(us,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,x),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ba=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},rc="\\[\\]\\.:\\/",sd=new RegExp("["+rc+"]","g"),ac="[^"+rc+"]",rd="[^"+rc.replace("\\.","")+"]",ad=/((?:WC+[\/:])*)/.source.replace("WC",ac),od=/(WCOD+)?/.source.replace("WCOD",rd),ld=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),cd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),hd=new RegExp("^"+ad+od+ld+cd+"$"),ud=["material","materials","bones","map"],sa=["__proto__","constructor","prototype"],wl=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sd,"")}static parseTrackName(t){let e=hd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(sa.includes(n)||sa.includes(e.objectIndex)||sa.includes(s)||sa.includes(r)){Lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=wl;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Zx=new Float32Array(1),El=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Lu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yd(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let x=0;for(let g=1;g<u.length;g++){let y=u[x],p=u[g];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++x,u[x]=p)}u.length=x+1;for(let g=0,y=u.length;g<y;g++){let p=u[g];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Ro(i,t,e){return new gr(i,{minFilter:ri,generateMipmaps:t,type:En,colorSpace:zi,depthBuffer:e})}function ws(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:Ze,blending:Xi,depthTest:!1,depthWrite:!1})}function uu(i){return ws(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function fu(i){return ws(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function n0(){return ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function s0(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,x=new WeakMap,g=null;function y(I){let T=I.isScene===!0?I.background:null;if(T&&T.isTexture){let _=T.mapping;(_===si||_===wi||_===rr||_===ar)&&I.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(I):T=t.get(T)}return T}function p(I){let T=I.background,_=x.get(I);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},x.set(I,_));let C=I.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==C){let F=T.image;if(!(F&&(T.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;g===null&&(g=new uc(i)),_.renderTarget=g.fromTexture(T,C,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=C}return _.renderTarget.texture}function m(I){let T=!1,_=y(I);_===null?A(a,o):_&&_.isColor&&(A(_,1),T=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(I,T){let _=y(T);_&&_.isCubeTexture?(c===void 0&&(c=new ce(new Mi(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Zi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,F,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nu),c.material.toneMapped=Wt.getTransfer(_.colorSpace)!==Qt,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ce(new Hi(2,2),new Fe({name:"BackgroundMaterial",uniforms:Zi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(_.colorSpace)!==Qt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function A(I,T){I.getRGB(To,sc(i)),e.buffers.color.setClear(To.r,To.g,To.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(I,T=1){a.set(I),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,A(a,o)},render:m,addToRenderList:v,dispose:M}}function r0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(z,G,f,E,R){let S=!1,D=d(z,E,f,G);r!==D&&(r=D,c(r.object)),S=x(z,E,f,R),S&&g(z,E,f,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,M(z,G,f,E),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function d(z,G,f,E){let R=E.wireframe===!0,S=n[G.id];S===void 0&&(S={},n[G.id]=S);let D=z.isInstancedMesh===!0?z.id:0,P=S[D];P===void 0&&(P={},S[D]=P);let O=P[f.id];O===void 0&&(O={},P[f.id]=O);let V=O[R];return V===void 0&&(V=u(l()),O[R]=V),V}function u(z){let G=[],f=[],E=[];for(let R=0;R<e;R++)G[R]=0,f[R]=0,E[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:f,attributeDivisors:E,object:z,attributes:{},index:null}}function x(z,G,f,E){let R=r.attributes,S=G.attributes,D=0,P=f.getAttributes();for(let O in P)if(P[O].location>=0){let Z=R[O],tt=S[O];if(tt===void 0&&(O==="instanceMatrix"&&z.instanceMatrix&&(tt=z.instanceMatrix),O==="instanceColor"&&z.instanceColor&&(tt=z.instanceColor)),Z===void 0||Z.attribute!==tt||tt&&Z.data!==tt.data)return!0;D++}return r.attributesNum!==D||r.index!==E}function g(z,G,f,E){let R={},S=G.attributes,D=0,P=f.getAttributes();for(let O in P)if(P[O].location>=0){let Z=S[O];Z===void 0&&(O==="instanceMatrix"&&z.instanceMatrix&&(Z=z.instanceMatrix),O==="instanceColor"&&z.instanceColor&&(Z=z.instanceColor));let tt={};tt.attribute=Z,Z&&Z.data&&(tt.data=Z.data),R[O]=tt,D++}r.attributes=R,r.attributesNum=D,r.index=E}function y(){let z=r.newAttributes;for(let G=0,f=z.length;G<f;G++)z[G]=0}function p(z){m(z,0)}function m(z,G){let f=r.newAttributes,E=r.enabledAttributes,R=r.attributeDivisors;f[z]=1,E[z]===0&&(i.enableVertexAttribArray(z),E[z]=1),R[z]!==G&&(i.vertexAttribDivisor(z,G),R[z]=G)}function v(){let z=r.newAttributes,G=r.enabledAttributes;for(let f=0,E=G.length;f<E;f++)G[f]!==z[f]&&(i.disableVertexAttribArray(f),G[f]=0)}function A(z,G,f,E,R,S,D){D===!0?i.vertexAttribIPointer(z,G,f,R,S):i.vertexAttribPointer(z,G,f,E,R,S)}function M(z,G,f,E){y();let R=E.attributes,S=f.getAttributes(),D=G.defaultAttributeValues;for(let P in S){let O=S[P];if(O.location>=0){let V=R[P];if(V===void 0&&(P==="instanceMatrix"&&z.instanceMatrix&&(V=z.instanceMatrix),P==="instanceColor"&&z.instanceColor&&(V=z.instanceColor)),V!==void 0){let Z=V.normalized,tt=V.itemSize,vt=t.get(V);if(vt===void 0)continue;let J=vt.buffer,rt=vt.type,pt=vt.bytesPerElement,At=rt===i.INT||rt===i.UNSIGNED_INT||V.gpuType===ka;if(V.isInterleavedBufferAttribute){let ft=V.data,wt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,$t=V.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Et=0;Et<O.locationSize;Et++)m(O.location+Et,ft.meshPerAttribute);z.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Et=0;Et<O.locationSize;Et++)p(O.location+Et);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Et=0;Et<O.locationSize;Et++)A(O.location+Et,tt/O.locationSize,rt,Z,wt*pt,($t+tt/O.locationSize*Et)*pt,At)}else{if(V.isInstancedBufferAttribute){for(let ft=0;ft<O.locationSize;ft++)m(O.location+ft,V.meshPerAttribute);z.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ft=0;ft<O.locationSize;ft++)p(O.location+ft);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ft=0;ft<O.locationSize;ft++)A(O.location+ft,tt/O.locationSize,rt,Z,tt*pt,tt/O.locationSize*ft*pt,At)}}else if(D!==void 0){let Z=D[P];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(O.location,Z);break;case 3:i.vertexAttrib3fv(O.location,Z);break;case 4:i.vertexAttrib4fv(O.location,Z);break;default:i.vertexAttrib1fv(O.location,Z)}}}}v()}function I(){F();for(let z in n){let G=n[z];for(let f in G){let E=G[f];for(let R in E){let S=E[R];for(let D in S)h(S[D].object),delete S[D];delete E[R]}}delete n[z]}}function T(z){if(n[z.id]===void 0)return;let G=n[z.id];for(let f in G){let E=G[f];for(let R in E){let S=E[R];for(let D in S)h(S[D].object),delete S[D];delete E[R]}}delete n[z.id]}function _(z){for(let G in n){let f=n[G];for(let E in f){let R=f[E];if(R[z.id]===void 0)continue;let S=R[z.id];for(let D in S)h(S[D].object),delete S[D];delete R[z.id]}}}function C(z){for(let G in n){let f=n[G],E=z.isInstancedMesh===!0?z.id:0,R=f[E];if(R!==void 0){for(let S in R){let D=R[S];for(let P in D)h(D[P].object),delete D[P];delete R[S]}delete f[E],Object.keys(f).length===0&&delete n[G]}}}function F(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:N,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfObject:C,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function a0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let x=0;x<h;x++)u+=c[x];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function o0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Ke&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let C=_===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ve&&_!==Je&&!C&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:x,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:M,maxSamples:I,samples:T}}function l0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Tn,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let x=d.length!==0||u||n!==0||s;return s=u,n=d.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,x){let g=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,A=v*4,M=m.clippingState||null;l.value=M,M=h(g,u,A,x);for(let I=0;I!==A;++I)M[I]=e[I];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,x,g){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=x+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,M=x;A!==y;++A,M+=4)a.copy(d[A]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function p0(){return ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Du}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function m0(){return ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function g0(){return ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function x0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,x=!1){return u==null?null:x?a(u):r(u)}function r(u){if(u&&u.isTexture){let x=u.mapping;if(x===rr||x===ar)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new gr(g.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let x=u.mapping,g=x===rr||x===ar,y=x===si||x===wi;if(g||y){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Co(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Co(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,x){return x===rr?u.mapping=si:x===ar&&(u.mapping=wi),u}function l(u){let x=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&x++;return x===g}function c(u){let x=u.target;x.removeEventListener("dispose",c);let g=t.get(x);g!==void 0&&(t.delete(x),g.dispose())}function h(u){let x=u.target;x.removeEventListener("dispose",h);let g=e.get(x);g!==void 0&&(e.delete(x),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function _0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function v0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function d(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,A=p.count>=65535?vs:_s,M=new A(Math.ceil(v/3)*6,1),I=M.array;if(y!==null){let _=y.array;m=y.version;for(let C=0,F=0;C<v;C+=3){let N=_[C+0],z=_[C+1],G=_[C+2];I[F++]=N,I[F++]=z,I[F++]=z,I[F++]=G,I[F++]=G,I[F++]=N}}else{m=p.version;for(let _=0,C=0;_<v;_+=3){let F=_+0,N=_+1,z=_+2;I[C++]=F,I[C++]=N,I[C++]=N,I[C++]=z,I[C++]=z,I[C++]=F}}M.version=m;let T=r.get(g);T&&t.remove(T),r.set(g,M)}function u(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&d(g)}else d(g);return r.get(g)}function x(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:x}}function y0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,x){x!==0&&(i.drawElementsInstanced(n,u,r,d*a,x),e.update(u,n,x))}function h(d,u,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,x);let y=0;for(let p=0;p<x;p++)y+=u[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function M0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function S0(i,t,e){let n=new WeakMap,s=new le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let F=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let x=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;x===!0&&(A=1),g===!0&&(A=2),y===!0&&(A=3);let M=o.attributes.position.count*A,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*I*4*d),_=new Xs(T,M,I,d);_.type=Je,_.needsUpdate=!0;let C=A*4;for(let N=0;N<d;N++){let z=p[N],G=m[N],f=v[N],E=M*I*4*N;for(let R=0;R<z.count;R++){let S=R*C;x===!0&&(s.fromBufferAttribute(z,R),T[E+S+0]=s.x,T[E+S+1]=s.y,T[E+S+2]=s.z,T[E+S+3]=0),g===!0&&(s.fromBufferAttribute(G,R),T[E+S+4]=s.x,T[E+S+5]=s.y,T[E+S+6]=s.z,T[E+S+7]=0),y===!0&&(s.fromBufferAttribute(f,R),T[E+S+8]=s.x,T[E+S+9]=s.y,T[E+S+10]=s.z,T[E+S+11]=f.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new zt(M,I)},n.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let y=0;y<c.length;y++)x+=c[y];let g=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function b0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function T0(i,t,e,n,s,r){let a=new an(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new we;h.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fe([0,2,0,0,2,0],2));let d=new Aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ce(h,d),x=new Oa(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,v=null,A=[],M=!1,I=performance.now();this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let C=0;C<A.length;C++){let F=A[C];F.setSize&&F.setSize(T,_)}},this.setEffects=function(T){A=T,M=A.length>0&&A[0].isRenderPass===!0;let _=a.width,C=a.height;A.length>0&&o===null&&(o=new an(_,C,{type:En,depthBuffer:!1,stencilBuffer:!1}),l=new an(_,C,{type:En,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&A.some(N=>N.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new ii(_,C),r===!0&&(c.format=kn,c.type=Yi)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let N=0;N<A.length;N++){let z=A[N];z.setSize&&z.setSize(_,C),F&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(T,_){if(p||T.toneMapping===gn&&A.length===0)return!1;if(v=_,_!==null){let C=_.width,F=_.height;(a.width!==C||a.height!==F)&&this.setSize(C,F)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=gn,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=m,p=!0;let _=performance.now(),C=(_-I)/1e3;I=_;let F=a,N=o;for(let z=0;z<A.length;z++){let G=A[z];G.enabled!==!1&&(G.render(T,N,F,C),G.needsSwap!==!1&&(F=N,N=N===o?l:o))}if(g!==T.outputColorSpace||y!==T.toneMapping){g=T.outputColorSpace,y=T.toneMapping,d.defines={},Wt.getTransfer(g)===Qt&&(d.defines.SRGB_TRANSFER="");let z=A0[y];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=F.texture,T.setRenderTarget(v),T.render(u,x),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function Es(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mu[s];if(r===void 0&&(r=new Float32Array(s),mu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Po(i,t){let e=gu[t];e===void 0&&(e=new Int32Array(t),gu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function I0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),Ie(e,n)}}function P0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;_u.set(n),i.uniformMatrix3fv(this.addr,!1,_u),Ie(e,n)}}function L0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Ce(e,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),Ie(e,n)}}function N0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function O0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function Lo(i){return i.version===0&&(i.compareFunction=Ql,i.needsUpdate=!0),i}function G0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lo(Ou):r=Fu,e.setTexture2D(t||r,s)}function V0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ku,s)}function H0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lo(Bu):r=Gu,e.setTextureCube(t||r,s)}function W0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zu,s)}function X0(i){switch(i){case 5126:return w0;case 35664:return E0;case 35665:return R0;case 35666:return C0;case 35674:return I0;case 35675:return P0;case 35676:return L0;case 5124:case 35670:return N0;case 35667:case 35671:return D0;case 35668:case 35672:return U0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return z0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return W0}}function q0(i,t){i.uniform1fv(this.addr,t)}function Y0(i,t){let e=Es(t,this.size,2);i.uniform2fv(this.addr,e)}function Z0(i,t){let e=Es(t,this.size,3);i.uniform3fv(this.addr,e)}function J0(i,t){let e=Es(t,this.size,4);i.uniform4fv(this.addr,e)}function $0(i,t){let e=Es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function K0(i,t){let e=Es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function j0(i,t){let e=Es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Q0(i,t){i.uniform1iv(this.addr,t)}function tg(i,t){i.uniform2iv(this.addr,t)}function eg(i,t){i.uniform3iv(this.addr,t)}function ng(i,t){i.uniform4iv(this.addr,t)}function ig(i,t){i.uniform1uiv(this.addr,t)}function sg(i,t){i.uniform2uiv(this.addr,t)}function rg(i,t){i.uniform3uiv(this.addr,t)}function ag(i,t){i.uniform4uiv(this.addr,t)}function og(i,t,e){let n=this.cache,s=t.length,r=Po(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Lo(Ou):a=Fu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function lg(i,t,e){let n=this.cache,s=t.length,r=Po(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ku,r[a])}function cg(i,t,e){let n=this.cache,s=t.length,r=Po(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Lo(Bu):a=Gu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function hg(i,t,e){let n=this.cache,s=t.length,r=Po(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zu,r[a])}function ug(i){switch(i){case 5126:return q0;case 35664:return Y0;case 35665:return Z0;case 35666:return J0;case 35674:return $0;case 35675:return K0;case 35676:return j0;case 5124:case 35670:return Q0;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}function yu(i,t){i.seq.push(t),i.map[t.id]=t}function fg(i,t,e){let n=i.name,s=n.length;for(cc.lastIndex=0;;){let r=cc.exec(n),a=cc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yu(e,c===void 0?new fc(o,i,t):new dc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new pc(o),yu(e,d)),e=d}}}function Mu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function mg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function gg(i){Wt._getMatrix(Su,Wt.workingColorSpace,i);let t=`mat3( ${Su.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Vs:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+mg(i.getShaderSource(t),o)}else return r}function xg(i,t){let e=gg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function vg(i,t){let e=_g[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function yg(){Wt.getLuminanceCoefficients(wo);let i=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function Sg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function mr(i){return i!==""}function Au(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function mc(i){return i.replace(Ag,Tg)}function Tg(i,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mc(e)}function wu(i){return i.replace(wg,Eg)}function Eg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Cg(i){return Rg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Pg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ig[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Ng(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lg[i.combine]||"ENVMAP_BLENDING_NONE"}function Dg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Cg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Pg(e),d=Ng(e),u=Mg(e),x=Sg(r),g=s.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(mr).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(mr).join(`
`),p.length>0&&(p+=`
`)):(y=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),p=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gn?"#define TONE_MAPPING":"",e.toneMapping!==gn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==gn?vg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,xg("linearToOutputTexel",e.outputColorSpace),yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),a=mc(a),a=Au(a,e),a=Tu(a,e),o=mc(o),o=Au(o,e),o=Tu(o,e),a=wu(a),o=wu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+y+a,A=m+p+o,M=Mu(s,s.VERTEX_SHADER,v),I=Mu(s,s.FRAGMENT_SHADER,A);s.attachShader(g,M),s.attachShader(g,I),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(N){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(M)||"",f=s.getShaderInfoLog(I)||"",E=z.trim(),R=G.trim(),S=f.trim(),D=!0,P=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,I);else{let O=bu(s,M,"vertex"),V=bu(s,I,"fragment");Lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+E+`
`+O+`
`+V)}else E!==""?Dt("WebGLProgram: Program Info Log:",E):(R===""||S==="")&&(P=!1);P&&(N.diagnostics={runnable:D,programLog:E,vertexShader:{log:R,prefix:y},fragmentShader:{log:S,prefix:p}})}s.deleteShader(M),s.deleteShader(I),_=new Ts(s,g),C=bg(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let C;this.getAttributes=function(){return C===void 0&&T(this),C};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,dg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=I,this}function Fg(i){return i===Ei||i===ur||i===fr}function Og(i,t,e,n,s,r){let a=new qs,o=new gc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,C,F,N,z,G){let f=N.fog,E=z.geometry,R=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,S=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||R,S),P=u[_.type],O=n.precision;_.precision!==null&&(O=n.getMaxPrecision(_.precision),O!==_.precision&&Dt("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));let V=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,Z=V!==void 0?V.length:0,tt=0;E.morphAttributes.position!==void 0&&(tt=1),E.morphAttributes.normal!==void 0&&(tt=2),E.morphAttributes.color!==void 0&&(tt=3);let vt,J,rt,pt;if(P){let gt=Vn[P];vt=gt.vertexShader,J=gt.fragmentShader}else{vt=_.vertexShader,J=_.fragmentShader;let gt=o.getVertexShaderStage(_),kt=o.getFragmentShaderStage(_);o.update(_,gt,kt),rt=gt.id,pt=kt.id}let At=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),wt=z.isInstancedMesh===!0,$t=z.isBatchedMesh===!0,Et=!!_.map,Kt=!!_.matcap,ae=!!D,Vt=ae&&D.isPMREMTexture===!0,De=!!_.aoMap,ve=!!_.lightMap,cn=!!_.bumpMap&&_.wireframe===!1,de=!!_.normalMap,_n=!!_.displacementMap,Ue=!!_.emissiveMap,en=!!_.metalnessMap,hn=!!_.roughnessMap,un=_.anisotropy>0,k=_.clearcoat>0,fn=_.diffuseRoughness>0,pe=_.dispersion>0,me=_.retroreflectivity>0,lt=_.iridescence>0,Ee=_.sheen>0,It=_.transmission>0,Ft=un&&!!_.anisotropyMap,L=k&&!!_.clearcoatMap,b=k&&!!_.clearcoatNormalMap,W=k&&!!_.clearcoatRoughnessMap,et=fn&&!!_.diffuseRoughnessMap,Q=lt&&!!_.iridescenceMap,at=lt&&!!_.iridescenceThicknessMap,ct=Ee&&!!_.sheenColorMap,K=Ee&&!!_.sheenRoughnessMap,j=!!_.specularMap,ot=!!_.specularColorMap,yt=!!_.specularIntensityMap,U=It&&!!_.transmissionMap,$=It&&!!_.thicknessMap,nt=!!_.gradientMap,st=!!_.alphaMap,dt=_.alphaTest>0,mt=!!_.alphaHash,Pt=!!_.extensions,it=gn;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(it=i.toneMapping);let Bt=Vt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Tt={shaderID:P,shaderType:_.type,shaderName:_.name,vertexShader:vt,fragmentShader:J,defines:_.defines,customVertexShaderID:rt,customFragmentShaderID:pt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:$t,batchingColor:$t&&z._colorsTexture!==null,instancing:wt,instancingColor:wt&&z.instanceColor!==null,instancingMorph:wt&&z.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Et,matcap:Kt,envMap:ae,envMapMode:ae&&D.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?Bt.length-1:null,envMapSize:Vt?Bt[0].width:null,aoMap:De,lightMap:ve,bumpMap:cn,normalMap:de,displacementMap:_n,emissiveMap:Ue,normalMapObjectSpace:de&&_.normalMapType===Jh,normalMapTangentSpace:de&&_.normalMapType===$l,packedNormalMap:de&&_.normalMapType===$l&&Fg(_.normalMap.format),metalnessMap:en,roughnessMap:hn,anisotropy:un,anisotropyMap:Ft,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:fn,diffuseRoughnessMap:et,dispersion:pe,retroreflection:me,iridescence:lt,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:Ee,sheenColorMap:ct,sheenRoughnessMap:K,specularMap:j,specularColorMap:ot,specularIntensityMap:yt,transmission:It,transmissionMap:U,thicknessMap:$,gradientMap:nt,opaque:_.transparent===!1&&_.blending===bs&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:dt,alphaHash:mt,combine:_.combine,mapUv:Et&&x(_.map.channel),aoMapUv:De&&x(_.aoMap.channel),lightMapUv:ve&&x(_.lightMap.channel),bumpMapUv:cn&&x(_.bumpMap.channel),normalMapUv:de&&x(_.normalMap.channel),displacementMapUv:_n&&x(_.displacementMap.channel),emissiveMapUv:Ue&&x(_.emissiveMap.channel),metalnessMapUv:en&&x(_.metalnessMap.channel),roughnessMapUv:hn&&x(_.roughnessMap.channel),anisotropyMapUv:Ft&&x(_.anisotropyMap.channel),clearcoatMapUv:L&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&x(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&x(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&x(_.sheenRoughnessMap.channel),specularMapUv:j&&x(_.specularMap.channel),specularColorMapUv:ot&&x(_.specularColorMap.channel),specularIntensityMapUv:yt&&x(_.specularIntensityMap.channel),transmissionMapUv:U&&x(_.transmissionMap.channel),thicknessMapUv:$&&x(_.thicknessMap.channel),alphaMapUv:st&&x(_.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(de||un),vertexNormals:!!E.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!E.attributes.uv&&(Et||st),fog:!!f,useFog:_.fog===!0,fogExp2:!!f&&f.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||E.attributes.normal===void 0&&de===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:tt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Et&&_.map.isVideoTexture===!0&&Wt.getTransfer(_.map.colorSpace)===Qt,decodeVideoTextureEmissive:Ue&&_.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(_.emissiveMap.colorSpace)===Qt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===zn,flipSided:_.side===Ze,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&_.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function y(_){let C=[];if(_.shaderID?C.push(_.shaderID):(C.push(_.customVertexShaderID),C.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)C.push(F),C.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(p(C,_),m(C,_)),C.push(_.customProgramCacheKey),C.join()}function p(_,C){_.push(C.precision),_.push(C.outputColorSpace),_.push(C.envMapMode),_.push(C.envMapPMREM),_.push(C.envMapMaxLod),_.push(C.envMapSize),_.push(C.mapUv),_.push(C.alphaMapUv),_.push(C.lightMapUv),_.push(C.aoMapUv),_.push(C.bumpMapUv),_.push(C.normalMapUv),_.push(C.displacementMapUv),_.push(C.emissiveMapUv),_.push(C.metalnessMapUv),_.push(C.roughnessMapUv),_.push(C.anisotropyMapUv),_.push(C.clearcoatMapUv),_.push(C.clearcoatNormalMapUv),_.push(C.clearcoatRoughnessMapUv),_.push(C.diffuseRoughnessMapUv),_.push(C.iridescenceMapUv),_.push(C.iridescenceThicknessMapUv),_.push(C.sheenColorMapUv),_.push(C.sheenRoughnessMapUv),_.push(C.specularMapUv),_.push(C.specularColorMapUv),_.push(C.specularIntensityMapUv),_.push(C.transmissionMapUv),_.push(C.thicknessMapUv),_.push(C.combine),_.push(C.fogExp2),_.push(C.sizeAttenuation),_.push(C.morphTargetsCount),_.push(C.numSunLights),_.push(C.numDirLights),_.push(C.numPointLights),_.push(C.numSpotLights),_.push(C.numSpotLightMaps),_.push(C.numHemiLights),_.push(C.numRectAreaLights),_.push(C.numSunLightShadows),_.push(C.numDirLightShadows),_.push(C.numPointLightShadows),_.push(C.numSpotLightShadows),_.push(C.numSpotLightShadowsWithMaps),_.push(C.numLightProbeGrids),_.push(C.shadowMapType),_.push(C.toneMapping),_.push(C.numClippingPlanes),_.push(C.numClipIntersection),_.push(C.depthPacking)}function m(_,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let C=u[_.type],F;if(C){let N=Vn[C];F=lu.clone(N.uniforms)}else F=_.uniforms;return F}function A(_,C){let F=h.get(C);return F!==void 0?++F.usedTimes:(F=new Dg(i,C,_,s),c.push(F),h.set(C,F)),F}function M(_){if(--_.usedTimes===0){let C=c.indexOf(_);c[C]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function I(_){o.remove(_)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:I,programs:c,dispose:T}}function Bg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function zg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let x=0;return u.isInstancedMesh&&(x+=2),u.isSkinnedMesh&&(x+=1),x}function o(u,x,g,y,p,m){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:x,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},i[t]=v):(v.id=u.id,v.object=u,v.geometry=x,v.material=g,v.materialVariant=a(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=p,v.group=m),t++,v}function l(u,x,g,y,p,m,v){v.reversedDepth===!0&&(p=-p);let A=o(u,x,g,y,p,m);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):e.push(A)}function c(u,x,g,y,p,m){let v=o(u,x,g,y,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,x){e.length>1&&e.sort(u||zg),n.length>1&&n.sort(x||Ru),s.length>1&&s.sort(x||Ru)}function d(){for(let u=t,x=i.length;u<x;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function kg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Cu,i.set(n,[a])):s>=r.length?(a=new Cu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Zt};break;case"SpotLight":e={position:new H,direction:new H,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Vg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Wg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xg(i){let t=new Gg,e=Vg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new se,a=new se;function o(c){let h=0,d=0,u=0,x=0,g=0,y=0,p=0,m=0,v=0,A=0,M=0,I=0,T=0,_=0,C=0,F=0;c.sort(Wg);for(let z=0,G=c.length;z<G;z++){let f=c[z],E=f.color,R=f.intensity,S=f.distance,D=null;if(f.shadow&&f.shadow.map&&(f.shadow.map.texture.format===Ei?D=f.shadow.map.texture:D=f.shadow.map.depthTexture||f.shadow.map.texture),f.isAmbientLight)h+=E.r*R,d+=E.g*R,u+=E.b*R;else if(f.isSunLight){let P=t.get(f);if(P.color.copy(f.color).multiplyScalar(f.intensity),f.castShadow){let O=f.shadow,V=e.get(f);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=V,n.sunShadowMap[g]=D;let Z=O.getViewportCount();for(let tt=0;tt<Z;tt++)n.sunShadowMatrix[y+tt]=O.getMatrix(tt),n.sunShadowCascade[y+tt]=O._cascadeData[tt];y+=Z,g++}n.sun[x]=P,x++}else if(f.isDirectionalLight){let P=t.get(f);if(P.color.copy(f.color).multiplyScalar(f.intensity),f.castShadow){let O=f.shadow,V=e.get(f);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=f.shadow.matrix,I++}n.directional[p]=P,p++}else if(f.isSpotLight){let P=t.get(f);P.position.setFromMatrixPosition(f.matrixWorld),P.color.copy(E).multiplyScalar(R),P.distance=S,P.coneCos=Math.cos(f.angle),P.penumbraCos=Math.cos(f.angle*(1-f.penumbra)),P.decay=f.decay,n.spot[v]=P;let O=f.shadow;if(f.map&&(n.spotLightMap[C]=f.map,C++,O.updateMatrices(f),f.castShadow&&F++),n.spotLightMatrix[v]=O.matrix,f.castShadow){let V=e.get(f);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=D,_++}v++}else if(f.isRectAreaLight){let P=t.get(f);P.color.copy(E).multiplyScalar(R),P.halfWidth.set(f.width*.5,0,0),P.halfHeight.set(0,f.height*.5,0),n.rectArea[A]=P,A++}else if(f.isPointLight){let P=t.get(f);if(P.color.copy(f.color).multiplyScalar(f.intensity),P.distance=f.distance,P.decay=f.decay,f.castShadow){let O=f.shadow,V=e.get(f);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,V.shadowCameraNear=O.camera.near,V.shadowCameraFar=O.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=f.shadow.matrix,T++}n.point[m]=P,m++}else if(f.isHemisphereLight){let P=t.get(f);P.skyColor.copy(f.color).multiplyScalar(R),P.groundColor.copy(f.groundColor).multiplyScalar(R),n.hemi[M]=P,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let N=n.hash;(N.sunLength!==x||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==v||N.rectAreaLength!==A||N.hemiLength!==M||N.numSunShadows!==g||N.numDirectionalShadows!==I||N.numPointShadows!==T||N.numSpotShadows!==_||N.numSpotMaps!==C)&&(n.sun.length=x,n.directional.length=p,n.spot.length=v,n.rectArea.length=A,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+C-F,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=F,N.sunLength=x,N.directionalLength=p,N.pointLength=m,N.spotLength=v,N.rectAreaLength=A,N.hemiLength=M,N.numSunShadows=g,N.numDirectionalShadows=I,N.numPointShadows=T,N.numSpotShadows=_,N.numSpotMaps=C,n.version=Hg++)}function l(c,h){let d=0,u=0,x=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let M=c[v];if(M.isSunLight){let I=n.sun[d];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let I=n.directional[u];I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),u++}else if(M.isSpotLight){let I=n.spot[g];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let I=n.rectArea[y];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let I=n.point[x];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(m),x++}else if(M.isHemisphereLight){let I=n.hemi[p];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let t=new Xg(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Iu(i),t.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Kg(i,t,e){let n=new Vi,s=new zt,r=new zt,a=new le,o=new Ta,l=new wa,c={},h=e.maxTextureSize,d={[Ti]:Ze,[Ze]:Ti,[zn]:zn},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:Yg,fragmentShader:Zg}),x=u.clone();x.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ce(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let m=this.type;this.render=function(T,_,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===wh&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let F=i.getRenderTarget(),N=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Xi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let f=m!==this.type;f&&_.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(R=>R.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,R=T.length;E<R;E++){let S=T[E],D=S.shadow;if(D===void 0){Dt("WebGLShadowMap:",S,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let P=D.getFrameExtents();s.multiply(P),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/P.x),s.x=r.x*P.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/P.y),s.y=r.y*P.y,D.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=O,D.map===null||f===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Ss){if(S.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new an(s.x,s.y,{format:Ei,type:En,minFilter:Le,magFilter:Le,generateMipmaps:!1}),D.map.texture.name=S.name+".shadowMap",D.map.depthTexture=new ii(s.x,s.y,Je),D.map.depthTexture.name=S.name+".shadowMapDepth",D.map.depthTexture.format=Un,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=_e,D.map.depthTexture.magFilter=_e}else S.isPointLight?(D.map=new gr(s.x),D.map.depthTexture=new Ks(s.x,wn)):(D.map=new an(s.x,s.y),D.map.depthTexture=new ii(s.x,s.y,wn)),D.map.depthTexture.name=S.name+".shadowMap",D.map.depthTexture.format=Un,this.type===sr?(D.map.depthTexture.compareFunction=O?jl:Kl,D.map.depthTexture.minFilter=Le,D.map.depthTexture.magFilter=Le):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=_e,D.map.depthTexture.magFilter=_e);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let V=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();S.isPointLight!==!0&&D.updateMatrices(S,C);let Z=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:C.layers;for(let tt=0;tt<V;tt++){let vt=D.getCamera(tt);if(S.isPointLight){let J=D.camera,rt=D.matrix,pt=S.distance||J.far;pt!==J.far&&(J.far=pt,J.updateProjectionMatrix()),pr.setFromMatrixPosition(S.matrixWorld),J.position.copy(pr),hc.copy(J.position),hc.add(Jg[tt]),J.up.copy($g[tt]),J.lookAt(hc),J.updateMatrixWorld(),rt.makeTranslation(-pr.x,-pr.y,-pr.z),Pu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Pu,J.coordinateSystem,J.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(D.map),i.clear());let J=D.getViewport(tt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),G.viewport(a)}n=D.getFrustum(tt),M(_,C,vt,S,Z,this.type)}D.isPointLightShadow!==!0&&this.type===Ss&&v(D,C),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(F,N,z)};function v(T,_){let C=t.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,x.needsUpdate=!0),T.mapPass===null?T.mapPass=new an(s.x,s.y,{format:Ei,type:En}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,C,u,y,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,C,x,y,null)}function A(T,_,C,F){let N=null,z=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(z!==void 0)N=z;else if(N=C.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let G=N.uuid,f=_.uuid,E=c[G];E===void 0&&(E={},c[G]=E);let R=E[f];R===void 0&&(R=N.clone(),E[f]=R,_.addEventListener("dispose",I)),N=R}if(N.visible=_.visible,N.wireframe=_.wireframe,F===Ss?N.side=_.shadowSide!==null?_.shadowSide:_.side:N.side=_.shadowSide!==null?_.shadowSide:d[_.side],N.alphaMap=_.alphaMap,N.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,N.map=_.map,N.clipShadows=_.clipShadows,N.clippingPlanes=_.clippingPlanes,N.clipIntersection=_.clipIntersection,N.displacementMap=_.displacementMap,N.displacementScale=_.displacementScale,N.displacementBias=_.displacementBias,N.wireframeLinewidth=_.wireframeLinewidth,N.linewidth=_.linewidth,C.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let G=i.properties.get(N);G.light=C}return N}function M(T,_,C,F,N,z){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&z===Ss)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let E=t.update(T),R=T.material;if(Array.isArray(R)){let S=E.groups;for(let D=0,P=S.length;D<P;D++){let O=S[D],V=R[O.materialIndex];if(V&&V.visible){let Z=A(T,V,F,z);T.onBeforeShadow(i,T,_,C,E,Z,O),i.renderBufferDirect(C,null,E,Z,T,O),T.onAfterShadow(i,T,_,C,E,Z,O)}}}else if(R.visible){let S=A(T,R,F,z);T.onBeforeShadow(i,T,_,C,E,S,null),i.renderBufferDirect(C,null,E,S,T,null),T.onAfterShadow(i,T,_,C,E,S,null)}}let f=T.children;for(let E=0,R=f.length;E<R;E++)M(f[E],_,C,F,N,z)}function I(T){T.target.removeEventListener("dispose",I);for(let C in c){let F=c[C],N=T.target.uuid;N in F&&(F[N].dispose(),delete F[N])}}}function jg(i,t){function e(){let U=!1,$=new le,nt=null,st=new le(0,0,0,0);return{setMask:function(dt){nt!==dt&&!U&&(i.colorMask(dt,dt,dt,dt),nt=dt)},setLocked:function(dt){U=dt},setClear:function(dt,mt,Pt,it,Bt){Bt===!0&&(dt*=it,mt*=it,Pt*=it),$.set(dt,mt,Pt,it),st.equals($)===!1&&(i.clearColor(dt,mt,Pt,it),st.copy($))},reset:function(){U=!1,nt=null,st.set(-1,0,0,0)}}}function n(){let U=!1,$=!1,nt=null,st=null,dt=null;return{setReversed:function(mt){if($!==mt){let Pt=t.get("EXT_clip_control");mt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),$=mt;let it=dt;dt=null,this.setClear(it)}},getReversed:function(){return $},setTest:function(mt){mt?ft(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(mt){nt!==mt&&!U&&(i.depthMask(mt),nt=mt)},setFunc:function(mt){if($&&(mt=au[mt]),st!==mt){switch(mt){case oa:i.depthFunc(i.NEVER);break;case la:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case fa:i.depthFunc(i.GREATER);break;case da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=mt}},setLocked:function(mt){U=mt},setClear:function(mt){dt!==mt&&(dt=mt,$&&(mt=1-mt),i.clearDepth(mt))},reset:function(){U=!1,nt=null,st=null,dt=null,$=!1}}}function s(){let U=!1,$=null,nt=null,st=null,dt=null,mt=null,Pt=null,it=null,Bt=null;return{setTest:function(Tt){U||(Tt?ft(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(Tt){$!==Tt&&!U&&(i.stencilMask(Tt),$=Tt)},setFunc:function(Tt,gt,kt){(nt!==Tt||st!==gt||dt!==kt)&&(i.stencilFunc(Tt,gt,kt),nt=Tt,st=gt,dt=kt)},setOp:function(Tt,gt,kt){(mt!==Tt||Pt!==gt||it!==kt)&&(i.stencilOp(Tt,gt,kt),mt=Tt,Pt=gt,it=kt)},setLocked:function(Tt){U=Tt},setClear:function(Tt){Bt!==Tt&&(i.clearStencil(Tt),Bt=Tt)},reset:function(){U=!1,$=null,nt=null,st=null,dt=null,mt=null,Pt=null,it=null,Bt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},x=new WeakMap,g=[],y=null,p=!1,m=null,v=null,A=null,M=null,I=null,T=null,_=null,C=new Zt(0,0,0),F=0,N=!1,z=null,G=null,f=null,E=null,R=null,S=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,P=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=P>=1):O.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=P>=2);let V=null,Z={},tt=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),J=new le().fromArray(tt),rt=new le().fromArray(vt);function pt(U,$,nt,st){let dt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(U,mt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<nt;Pt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D($+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return mt}let At={};At[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(ps),de(!1),_n(Rl),ft(i.CULL_FACE),ve(Xi);function ft(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function wt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function $t(U,$){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===$&&u[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),u[i.DRAW_FRAMEBUFFER]=$,u[i.READ_FRAMEBUFFER]=$,!0):u[U]===$?!1:(i.bindFramebuffer(U,$),u[U]=$,!0)}function Et(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function Kt(U,$){let nt=g,st=!1;if(U){nt=x.get($),nt===void 0&&(nt=[],x.set($,nt));let dt=U.textures;if(nt.length!==dt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Pt=dt.length;mt<Pt;mt++)nt[mt]=i.COLOR_ATTACHMENT0+mt;nt.length=dt.length,st=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,st=!0);st&&i.drawBuffers(nt)}function ae(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let Vt={[qi]:i.FUNC_ADD,[Rh]:i.FUNC_SUBTRACT,[Ch]:i.FUNC_REVERSE_SUBTRACT};Vt[Ih]=i.MIN,Vt[Ph]=i.MAX;let De={[Lh]:i.ZERO,[Nh]:i.ONE,[Dh]:i.SRC_COLOR,[Ll]:i.SRC_ALPHA,[kh]:i.SRC_ALPHA_SATURATE,[Bh]:i.DST_COLOR,[Fh]:i.DST_ALPHA,[Uh]:i.ONE_MINUS_SRC_COLOR,[Nl]:i.ONE_MINUS_SRC_ALPHA,[zh]:i.ONE_MINUS_DST_COLOR,[Oh]:i.ONE_MINUS_DST_ALPHA,[Gh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[Hh]:i.CONSTANT_ALPHA,[Wh]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(U,$,nt,st,dt,mt,Pt,it,Bt,Tt){if(U===Xi){p===!0&&(wt(i.BLEND),p=!1);return}if(p===!1&&(ft(i.BLEND),p=!0),U!==Eh){if(U!==m||Tt!==N){if((v!==qi||I!==qi)&&(i.blendEquation(i.FUNC_ADD),v=qi,I=qi),Tt)switch(U){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cl:i.blendFunc(i.ONE,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Lt("WebGLState: Invalid blending: ",U);break}else switch(U){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Il:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",U);break}A=null,M=null,T=null,_=null,C.set(0,0,0),F=0,m=U,N=Tt}return}dt=dt||$,mt=mt||nt,Pt=Pt||st,($!==v||dt!==I)&&(i.blendEquationSeparate(Vt[$],Vt[dt]),v=$,I=dt),(nt!==A||st!==M||mt!==T||Pt!==_)&&(i.blendFuncSeparate(De[nt],De[st],De[mt],De[Pt]),A=nt,M=st,T=mt,_=Pt),(it.equals(C)===!1||Bt!==F)&&(i.blendColor(it.r,it.g,it.b,Bt),C.copy(it),F=Bt),m=U,N=!1}function cn(U,$){U.side===zn?wt(i.CULL_FACE):ft(i.CULL_FACE);let nt=U.side===Ze;$&&(nt=!nt),de(nt),U.blending===bs&&U.transparent===!1?ve(Xi):ve(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let st=U.stencilWrite;o.setTest(st),st&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),en(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(U){z!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),z=U)}function _n(U){U!==Ah?(ft(i.CULL_FACE),U!==G&&(U===Rl?i.cullFace(i.BACK):U===Th?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),G=U}function Ue(U){U!==f&&(D&&i.lineWidth(U),f=U)}function en(U,$,nt){U?(ft(i.POLYGON_OFFSET_FILL),(E!==$||R!==nt)&&(E=$,R=nt,a.getReversed()&&($=-$,nt=-nt),i.polygonOffset($,nt))):wt(i.POLYGON_OFFSET_FILL)}function hn(U){U?ft(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function un(U){U===void 0&&(U=i.TEXTURE0+S-1),V!==U&&(i.activeTexture(U),V=U)}function k(U,$,nt){nt===void 0&&(V===null?nt=i.TEXTURE0+S-1:nt=V);let st=Z[nt];st===void 0&&(st={type:void 0,texture:void 0},Z[nt]=st),(st.type!==U||st.texture!==$)&&(V!==nt&&(i.activeTexture(nt),V=nt),i.bindTexture(U,$||At[U]),st.type=U,st.texture=$)}function fn(){let U=Z[V];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function lt(){try{i.texSubImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function L(){try{i.texStorage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function b(){try{i.texStorage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function W(){try{i.texImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function et(){try{i.texImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function Q(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function at(U,$){d[U]!==$&&(i.pixelStorei(U,$),d[U]=$)}function ct(U){J.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function K(U){rt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),rt.copy(U))}function j(U,$){let nt=c.get($);nt===void 0&&(nt=new WeakMap,c.set($,nt));let st=nt.get(U);st===void 0&&(st=i.getUniformBlockIndex($,U.name),i.uniformBlockBinding($,st,st),nt.set(U,st))}function ot(U,$,nt){let dt=c.get($).get(U);l[dt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,nt),l[dt]=nt)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},V=null,Z={},u={},l={},x=new WeakMap,g=[],y=null,p=!1,m=null,v=null,A=null,M=null,I=null,T=null,_=null,C=new Zt(0,0,0),F=0,N=!1,z=null,G=null,f=null,E=null,R=null,J.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:wt,bindFramebuffer:$t,getBoundFramebuffer:Et,drawBuffers:Kt,useProgram:ae,setBlending:ve,setMaterial:cn,setFlipSided:de,setCullFace:_n,setLineWidth:Ue,setPolygonOffset:en,setScissorTest:hn,activeTexture:un,bindTexture:k,unbindTexture:fn,compressedTexImage2D:pe,compressedTexImage3D:me,texImage2D:W,texImage3D:et,pixelStorei:at,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:ot,texStorage2D:L,texStorage3D:b,texSubImage2D:lt,texSubImage3D:Ee,compressedTexSubImage2D:It,compressedTexSubImage3D:Ft,scissor:ct,viewport:K,reset:yt}}function Qg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,d=new Set,u,x=new WeakMap,g=new Set,y=new FinalizationRegistry(L=>g.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,b){return p?new OffscreenCanvas(L,b):Ws("canvas")}function v(L,b,W){let et=1,Q=Ft(L);if((Q.width>W||Q.height>W)&&(et=W/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let at=Math.floor(et*Q.width),ct=Math.floor(et*Q.height);u===void 0&&(u=m(at,ct));let K=b?m(at,ct):u;return K.width=at,K.height=ct,K.getContext("2d").drawImage(L,0,0,at,ct),Dt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ct+")."),K}else return"data"in L&&Dt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function A(L){return L.type===Je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){i.generateMipmap(L)}function I(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(L,b,W,et,Q,at=!1){if(L!==null){if(i[L]!==void 0)return i[L];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ct;et&&(ct=t.get("EXT_texture_norm16"),ct||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===i.RED&&(W===i.FLOAT&&(K=i.R32F),W===i.HALF_FLOAT&&(K=i.R16F),W===i.UNSIGNED_BYTE&&(K=i.R8),W===i.UNSIGNED_SHORT&&ct&&(K=ct.R16_EXT),W===i.SHORT&&ct&&(K=ct.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.R8UI),W===i.UNSIGNED_SHORT&&(K=i.R16UI),W===i.UNSIGNED_INT&&(K=i.R32UI),W===i.BYTE&&(K=i.R8I),W===i.SHORT&&(K=i.R16I),W===i.INT&&(K=i.R32I)),b===i.RG&&(W===i.FLOAT&&(K=i.RG32F),W===i.HALF_FLOAT&&(K=i.RG16F),W===i.UNSIGNED_BYTE&&(K=i.RG8),W===i.UNSIGNED_SHORT&&ct&&(K=ct.RG16_EXT),W===i.SHORT&&ct&&(K=ct.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RG8UI),W===i.UNSIGNED_SHORT&&(K=i.RG16UI),W===i.UNSIGNED_INT&&(K=i.RG32UI),W===i.BYTE&&(K=i.RG8I),W===i.SHORT&&(K=i.RG16I),W===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGB8UI),W===i.UNSIGNED_SHORT&&(K=i.RGB16UI),W===i.UNSIGNED_INT&&(K=i.RGB32UI),W===i.BYTE&&(K=i.RGB8I),W===i.SHORT&&(K=i.RGB16I),W===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),W===i.UNSIGNED_INT&&(K=i.RGBA32UI),W===i.BYTE&&(K=i.RGBA8I),W===i.SHORT&&(K=i.RGBA16I),W===i.INT&&(K=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&ct&&(K=ct.RGB16_EXT),W===i.SHORT&&ct&&(K=ct.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),b===i.RGBA){let j=at?Vs:Wt.getTransfer(Q);W===i.FLOAT&&(K=i.RGBA32F),W===i.HALF_FLOAT&&(K=i.RGBA16F),W===i.UNSIGNED_BYTE&&(K=j===Qt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ct&&(K=ct.RGBA16_EXT),W===i.SHORT&&ct&&(K=ct.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(L,b){let W;return L?b===null||b===wn||b===Yi?W=i.DEPTH24_STENCIL8:b===Je?W=i.DEPTH32F_STENCIL8:b===As&&(W=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===wn||b===Yi?W=i.DEPTH_COMPONENT24:b===Je?W=i.DEPTH_COMPONENT32F:b===As&&(W=i.DEPTH_COMPONENT16),W}function C(L,b){return A(L)===!0||L.isFramebufferTexture&&L.minFilter!==_e&&L.minFilter!==Le?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function F(L){let b=new WeakRef(L);n.get(L).__ref=b,g.add(b),y.register(L,b,b)}function N(L){let b=n.get(L).__ref;b!==void 0&&(g.delete(b),y.unregister(b))}function z(L){f(L.target)}function G(L){E(L.target)}function f(L){L.removeEventListener("dispose",z),N(L),S(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function E(L){L.removeEventListener("dispose",G),N(L),P(L)}function R(){for(let L of g){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?E(b):f(b))}g.clear(),d.clear()}function S(L){let b=n.get(L);if(b.__webglInit===void 0)return;let W=L.source,et=x.get(W);if(et){let Q=et[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&D(L),Object.keys(et).length===0&&x.delete(W)}n.remove(L)}function D(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let W=L.source,et=x.get(W);delete et[b.__cacheKey],a.memory.textures--}function P(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&f(W),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let at=0;at<b.__webglFramebuffer[Q].length;at++)i.deleteFramebuffer(b.__webglFramebuffer[Q][at]);else i.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let et=L.textures;for(let Q=0,at=et.length;Q<at;Q++){let ct=n.get(et[Q]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(L)}let O=0;function V(){O=0}function Z(){return O}function tt(L){O=L}function vt(){let L=O;return L>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,L}function J(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function rt(L,b){let W=n.get(L);if(L.isVideoTexture&&Ee(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let et=L.image;if(et===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(W,L,b);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function pt(L,b){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){ve(W,L,b);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function At(L,b){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){ve(W,L,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function ft(L,b){let W=n.get(L);if(L.version>0&&W.__version!==L.version){cn(W,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let wt={[pa]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},$t={[_e]:i.NEAREST,[za]:i.NEAREST_MIPMAP_NEAREST,[Hl]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[Yh]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},Et={[Kh]:i.NEVER,[Ql]:i.ALWAYS,[jh]:i.LESS,[Kl]:i.LEQUAL,[Qh]:i.EQUAL,[jl]:i.GEQUAL,[tu]:i.GREATER,[eu]:i.NOTEQUAL};function Kt(L,b){let W=b.magFilter,et=b.minFilter;if(b.type===Je&&b.format!==Un&&b.format!==kn&&t.has("OES_texture_float_linear")===!1&&((W!==_e||et!==_e&&et!==za)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=_e,et=et!==_e&&et!==Le&&b.mipmaps.length>0?za:_e),i.texParameteri(L,i.TEXTURE_WRAP_S,wt[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,wt[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,wt[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,$t[W]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,$t[et]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===_e||b.minFilter!==Hl&&b.minFilter!==ri||b.type===Je&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ae(L,b){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",z),F(b));let et=b.source,Q=x.get(et);Q===void 0&&(Q={},x.set(et,Q));let at=J(b);if(at!==L.__cacheKey){Q[at]===void 0&&(Q[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),Q[at].usedTimes++;let ct=Q[L.__cacheKey];ct!==void 0&&(Q[L.__cacheKey].usedTimes--,ct.usedTimes===0&&D(b)),L.__cacheKey=at,L.__webglTexture=Q[at].texture}return W}function Vt(L,b,W){return Math.floor(Math.floor(L/W)/b)}function De(L,b,W,et){let at=L.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,et,b.data);else{at.sort((yt,U)=>yt.start-U.start);let ct=0;for(let yt=1;yt<at.length;yt++){let U=at[ct],$=at[yt],nt=U.start+U.count,st=Vt($.start,b.width,4),dt=Vt(U.start,b.width,4);$.start<=nt+1&&st===dt&&Vt($.start+$.count-1,b.width,4)===st?U.count=Math.max(U.count,$.start+$.count-U.start):(++ct,at[ct]=$)}at.length=ct+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let yt=0,U=at.length;yt<U;yt++){let $=at[yt],nt=Math.floor($.start/4),st=Math.ceil($.count/4),dt=nt%b.width,mt=Math.floor(nt/b.width),Pt=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,dt,mt,Pt,it,W,et,b.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function ve(L,b,W){let et=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(et=i.TEXTURE_3D);let Q=ae(L,b),at=b.source;e.bindTexture(et,L.__webglTexture,i.TEXTURE0+W);let ct=n.get(at);if(at.version!==ct.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let it=Wt.getPrimaries(Wt.workingColorSpace),Bt=b.colorSpace===ai?null:Wt.getPrimaries(b.colorSpace),Tt=b.colorSpace===ai||it===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let j=v(b.image,!1,s.maxTextureSize);j=It(b,j);let ot=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),U=T(b.internalFormat,ot,yt,b.normalized,b.colorSpace,b.isVideoTexture);Kt(et,b);let $,nt=b.mipmaps,st=b.isVideoTexture!==!0,dt=ct.__version===void 0||Q===!0,mt=at.dataReady,Pt=C(b,j);if(b.isDepthTexture)U=_(b.format===kn,b.type),dt&&(st?e.texStorage2D(i.TEXTURE_2D,1,U,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,U,j.width,j.height,0,ot,yt,null));else if(b.isDataTexture)if(nt.length>0){st&&dt&&e.texStorage2D(i.TEXTURE_2D,Pt,U,nt[0].width,nt[0].height);for(let it=0,Bt=nt.length;it<Bt;it++)$=nt[it],st?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,ot,yt,$.data):e.texImage2D(i.TEXTURE_2D,it,U,$.width,$.height,0,ot,yt,$.data);b.generateMipmaps=!1}else st?(dt&&e.texStorage2D(i.TEXTURE_2D,Pt,U,j.width,j.height),mt&&De(b,j,ot,yt)):e.texImage2D(i.TEXTURE_2D,0,U,j.width,j.height,0,ot,yt,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){st&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,U,nt[0].width,nt[0].height,j.depth);for(let it=0,Bt=nt.length;it<Bt;it++)if($=nt[it],b.format!==Ke)if(ot!==null)if(st){if(mt)if(b.layerUpdates.size>0){let Tt=oc($.width,$.height,b.format,b.type);for(let gt of b.layerUpdates){let kt=$.data.subarray(gt*Tt/$.data.BYTES_PER_ELEMENT,(gt+1)*Tt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,gt,$.width,$.height,1,ot,kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,j.depth,ot,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,U,$.width,$.height,j.depth,0,$.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,j.depth,ot,yt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,U,$.width,$.height,j.depth,0,ot,yt,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{st&&dt&&e.texStorage2D(i.TEXTURE_2D,Pt,U,nt[0].width,nt[0].height);for(let it=0,Bt=nt.length;it<Bt;it++)$=nt[it],b.format!==Ke?ot!==null?st?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,ot,$.data):e.compressedTexImage2D(i.TEXTURE_2D,it,U,$.width,$.height,0,$.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,ot,yt,$.data):e.texImage2D(i.TEXTURE_2D,it,U,$.width,$.height,0,ot,yt,$.data)}else if(b.isDataArrayTexture)if(st){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,U,j.width,j.height,j.depth),mt)if(b.layerUpdates.size>0){let it=oc(j.width,j.height,b.format,b.type);for(let Bt of b.layerUpdates){let Tt=j.data.subarray(Bt*it/j.data.BYTES_PER_ELEMENT,(Bt+1)*it/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,j.width,j.height,1,ot,yt,Tt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ot,yt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,j.width,j.height,j.depth,0,ot,yt,j.data);else if(b.isData3DTexture)st?(dt&&e.texStorage3D(i.TEXTURE_3D,Pt,U,j.width,j.height,j.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ot,yt,j.data)):e.texImage3D(i.TEXTURE_3D,0,U,j.width,j.height,j.depth,0,ot,yt,j.data);else if(b.isFramebufferTexture){if(dt)if(st)e.texStorage2D(i.TEXTURE_2D,Pt,U,j.width,j.height);else{let it=j.width,Bt=j.height;for(let Tt=0;Tt<Pt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,U,it,Bt,0,ot,yt,null),it>>=1,Bt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==it){it.appendChild(j),d.add(b),it.onpaint=kt=>{let Ae=kt.changedElements;for(let vn of d)Ae.includes(vn.image)&&(vn.needsUpdate=!0)},it.requestPaint();return}let Bt;try{Bt=it.getElementImageDefaultSize(j)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;it.requestPaint();return}let Tt=Math.ceil(Bt.width),gt=Math.ceil(Bt.height);if(Tt===0||gt===0)return;(dt||L.__width!==Tt||L.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Tt,L.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Tt,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&dt){let it=Ft(nt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,U,it.width,it.height)}for(let it=0,Bt=nt.length;it<Bt;it++)$=nt[it],st?mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ot,yt,$):e.texImage2D(i.TEXTURE_2D,it,U,ot,yt,$);b.generateMipmaps=!1}else if(st){if(dt){let it=Ft(j);e.texStorage2D(i.TEXTURE_2D,Pt,U,it.width,it.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,yt,j)}else e.texImage2D(i.TEXTURE_2D,0,U,ot,yt,j);A(b)&&b.mipmapsAutoUpdate===!0&&M(et),ct.__version=at.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function cn(L,b,W){if(b.image.length!==6)return;let et=ae(L,b),Q=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+W);let at=n.get(Q);if(Q.version!==at.__version||et===!0){e.activeTexture(i.TEXTURE0+W);let ct=Wt.getPrimaries(Wt.workingColorSpace),K=b.colorSpace===ai?null:Wt.getPrimaries(b.colorSpace),j=b.colorSpace===ai||ct===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ot=b.isCompressedTexture||b.image[0].isCompressedTexture,yt=b.image[0]&&b.image[0].isDataTexture,U=[];for(let gt=0;gt<6;gt++)!ot&&!yt?U[gt]=v(b.image[gt],!0,s.maxCubemapSize):U[gt]=yt?b.image[gt].image:b.image[gt],U[gt]=It(b,U[gt]);let $=U[0],nt=r.convert(b.format,b.colorSpace),st=r.convert(b.type),dt=T(b.internalFormat,nt,st,b.normalized,b.colorSpace),mt=b.isVideoTexture!==!0,Pt=at.__version===void 0||et===!0,it=Q.dataReady,Bt=C(b,$);Kt(i.TEXTURE_CUBE_MAP,b);let Tt;if(b.isDepthTexture){if(dt=_(b.format===kn,b.type),Pt)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,$.width,$.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,$.width,$.height,0,nt,st,null)}else if(ot){mt&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,dt,$.width,$.height);for(let gt=0;gt<6;gt++){Tt=U[gt].mipmaps;for(let kt=0;kt<Tt.length;kt++){let Ae=Tt[kt];b.format!==Ke?nt!==null?mt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,0,0,Ae.width,Ae.height,nt,Ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,dt,Ae.width,Ae.height,0,Ae.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,0,0,Ae.width,Ae.height,nt,st,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,dt,Ae.width,Ae.height,0,nt,st,Ae.data)}}}else{if(Tt=b.mipmaps,mt&&Pt){Tt.length>0&&Bt++;let gt=Ft(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,dt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(yt){mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,U[gt].width,U[gt].height,nt,st,U[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,U[gt].width,U[gt].height,0,nt,st,U[gt].data);for(let kt=0;kt<Tt.length;kt++){let vn=Tt[kt].image[gt].image;mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,0,0,vn.width,vn.height,nt,st,vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,dt,vn.width,vn.height,0,nt,st,vn.data)}}else{mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt,st,U[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,nt,st,U[gt]);for(let kt=0;kt<Tt.length;kt++){let Ae=Tt[kt];mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,0,0,nt,st,Ae.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,dt,nt,st,Ae.image[gt])}}}A(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),at.__version=Q.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function de(L,b,W,et,Q,at){let ct=r.convert(W.format,W.colorSpace),K=r.convert(W.type),j=T(W.internalFormat,ct,K,W.normalized,W.colorSpace),ot=n.get(b),yt=n.get(W);if(yt.__renderTarget=b,!ot.__hasExternalTextures){let U=Math.max(1,b.width>>at),$=Math.max(1,b.height>>at);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,j,U,$,b.depth,0,ct,K,null):e.texImage2D(Q,at,j,U,$,0,ct,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),lt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,yt.__webglTexture,0,me(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,yt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _n(L,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let et=b.depthTexture,Q=et&&et.isDepthTexture?et.type:null,at=_(b.stencilBuffer,Q),ct=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(b),at,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(b),at,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,L)}else{let et=b.textures;for(let Q=0;Q<et.length;Q++){let at=et[Q],ct=r.convert(at.format,at.colorSpace),K=r.convert(at.type),j=T(at.internalFormat,ct,K,at.normalized,at.colorSpace);lt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(b),j,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(b),j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(L,b,W){let et=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(b.depthTexture);Q.__renderTarget=b;let at=et?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||at.width!==b.width||at.height!==b.height)&&(at.width=b.width,at.height=b.height,b.depthTexture.needsUpdate=!0),et?ft(b.depthTexture,0):rt(b.depthTexture,0);let ct=Q.__webglTexture,K=me(b),j=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ot=b.depthTexture.format===kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Un)lt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,j,ct,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ot,j,ct,0);else if(b.depthTexture.format===kn)lt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,j,ct,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ot,j,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function en(L){let b=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let et=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),et){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=et}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let et=0;et<6;et++)Ue(b.__webglFramebuffer[et],L,et);else L.texture.mipmaps.length>0?Ue(b.__webglFramebuffer[0],L,0):Ue(b.__webglFramebuffer,L,0);else if(W){b.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[et]),b.__webglDepthbuffer[et]===void 0)b.__webglDepthbuffer[et]=i.createRenderbuffer(),_n(b.__webglDepthbuffer[et],L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),_n(b.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(L,b,W){let et=n.get(L);b!==void 0&&de(et.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&en(L)}function un(L){let b=L.texture,W=n.get(L),et=n.get(b);L.addEventListener("dispose",G),F(L);let Q=L.textures,at=L.isWebGLCubeRenderTarget===!0,ct=Q.length>1;if(ct||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=b.version,a.memory.textures++),at){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let j=0;j<b.mipmaps.length;j++)W.__webglFramebuffer[K][j]=i.createFramebuffer()}else W.__webglFramebuffer[K]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)W.__webglFramebuffer[K]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ct)for(let K=0,j=Q.length;K<j;K++){let ot=n.get(Q[K]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&lt(L)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];W.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let ot=r.convert(j.format,j.colorSpace),yt=r.convert(j.type),U=T(j.internalFormat,ot,yt,j.normalized,j.colorSpace,L.isXRRenderTarget===!0),$=me(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,U,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,W.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),_n(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)de(W.__webglFramebuffer[K][j],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else de(W.__webglFramebuffer[K],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let K=0,j=Q.length;K<j;K++){let ot=Q[K],yt=n.get(ot),U=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,yt.__webglTexture),Kt(U,ot),de(W.__webglFramebuffer,L,ot,i.COLOR_ATTACHMENT0+K,U,0),A(ot)&&M(U)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(K=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,et.__webglTexture),Kt(K,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)de(W.__webglFramebuffer[j],L,b,i.COLOR_ATTACHMENT0,K,j);else de(W.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,K,0);A(b)?M(K):b.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&en(L)}function k(L){let b=L.textures;for(let W=0,et=b.length;W<et;W++){let Q=b[W];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let at=I(L),ct=n.get(Q).__webglTexture;e.bindTexture(at,ct),M(at),e.unbindTexture()}}}let fn=[];function pe(L){if(L.samples>0){if(lt(L)===!1){let b=L.textures,W=L.width,et=L.height,Q=i.COLOR_BUFFER_BIT,at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(L),K=b.length>1;if(K)for(let ot=0;ot<b.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ot=0;ot<b.length;ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let yt=n.get(b[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,W,et,0,0,W,et,Q,i.NEAREST),l===!0&&(fn.length=0,fn.push(i.COLOR_ATTACHMENT0+ot),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&fn.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ot=0;ot<b.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let yt=n.get(b[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function me(L){return Math.min(s.maxSamples,L.samples)}function lt(L){let b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ee(L){let b=a.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function It(L,b){let W=L.colorSpace,et=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==zi&&W!==ai&&(Wt.getTransfer(W)===Qt?(et!==Ke||Q!==Ve)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",W)),b}function Ft(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=vt,this.resetTextureUnits=V,this.getTextureUnits=Z,this.setTextureUnits=tt,this.setTexture2D=rt,this.setTexture2DArray=pt,this.setTexture3D=At,this.setTextureCube=ft,this.rebindTextures=hn,this.setupRenderTarget=un,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=en,this.setupFrameBufferTexture=de,this.useMultisampledRTT=lt,this.dispose=R}function tx(i,t){function e(n,s=ai){let r,a=Wt.getTransfer(s);if(n===Ve)return i.UNSIGNED_BYTE;if(n===Ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wl)return i.BYTE;if(n===Xl)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===Je)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===Zl)return i.ALPHA;if(n===Jl)return i.RGB;if(n===Ke)return i.RGBA;if(n===Un)return i.DEPTH_COMPONENT;if(n===kn)return i.DEPTH_STENCIL;if(n===Ha)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===hr)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===Ja||n===$a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===ja||n===Qa||n===to||n===eo||n===ur||n===no)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===ja)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===to)return r.COMPRESSED_R11_EAC;if(n===eo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ur)return r.COMPRESSED_RG11_EAC;if(n===no)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===io)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===so)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ro)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ao)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===co)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ho)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===po)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===go)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===vo||n===yo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_o)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mo||n===So||n===fr||n===bo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function sx(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,sc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&x(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ze&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ze&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),A=v.envMap,M=v.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(ix.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Vu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=A*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function x(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rx(i,t,e,n){let s={},r={};function a(v,A){let M=A.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,A){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let I=A.program;n.updateUBOMapping(v,I);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let A=i.createBuffer(),M=v.__size,I=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,I),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],M=v.uniforms,I=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,_=M.length;T<_;T++){let C=M[T];if(Array.isArray(C))for(let F=0,N=C.length;F<N;F++)h(C[F],T,F,I);else h(C,T,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,A,M,I){if(u(v,A,M,I)===!0){let T=v.__offset,_=v.value;if(Array.isArray(_)){let C=0;for(let F=0;F<_.length;F++){let N=_[F],z=y(N,!0);d(N,v.__data,C),C+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function d(v,A,M){typeof v=="number"||typeof v=="boolean"?A[M]=v:v.isMatrix3?(A[M]=v.elements[0],A[M+1]=v.elements[1],A[M+2]=v.elements[2],A[M+3]=0,A[M+4]=v.elements[3],A[M+5]=v.elements[4],A[M+6]=v.elements[5],A[M+7]=0,A[M+8]=v.elements[6],A[M+9]=v.elements[7],A[M+10]=v.elements[8],A[M+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-M),M):v.toArray(A,M)}function u(v,A,M,I){let T=v.value,_=A+"_"+M;if(Array.isArray(T)){I[_]===void 0&&(I[_]=[]);let C=I[_],F=!1;for(let N=0;N<T.length;N++)x(T[N],C,N)===!0&&(F=!0);return F}return x(T,I,_)}function x(v,A,M){if(A[M]===void 0)return typeof v=="number"||typeof v=="boolean"?A[M]=v:ArrayBuffer.isView(v)?A[M]=v.slice():A[M]=v.clone(),!0;{let I=A[M];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return A[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function g(v){let A=v.uniforms,M=0,I=16;for(let _=0,C=A.length;_<C;_++){let F=Array.isArray(A[_])?A[_]:[A[_]];for(let N=0,z=F.length;N<z;N++){let G=F[N],f=Array.isArray(G.value)?G.value:[G.value],E=Array.isArray(A[_])||Array.isArray(G.value),R=M;for(let D=0,P=f.length;D<P;D++){let O=f[D],V=y(O,E),Z=M%I,tt=Z%V.boundary,vt=Z+tt;M+=tt,vt!==0&&I-vt<V.storage&&(M+=I-vt),D===0&&(R=M),M+=V.storage}let S=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new S((M-R)/Float32Array.BYTES_PER_ELEMENT),G.__offset=R}}let T=M%I;return T>0&&(M+=I-T),v.__size=M,v.__cache={},this}function y(v,A){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let A=v.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}function ox(){return Gn===null&&(Gn=new vi(ax,16,16,Ei,En),Gn.name="DFG_LUT",Gn.minFilter=Le,Gn.magFilter=Le,Gn.wrapS=Nn,Gn.wrapT=Nn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var Md,Sd,bd,Ad,Td,wd,Ed,Rd,Cd,Id,Pd,Ld,Nd,Dd,Ud,Fd,Od,Bd,zd,kd,Gd,Vd,Hd,Wd,Xd,qd,Yd,Zd,Jd,$d,Kd,jd,Qd,tp,ep,np,ip,sp,rp,ap,op,lp,cp,hp,up,fp,dp,pp,mp,gp,xp,_p,vp,yp,Mp,Sp,bp,Ap,Tp,wp,Ep,Rp,Cp,Ip,Pp,Lp,Np,Dp,Up,Fp,Op,Bp,zp,kp,Gp,Vp,Hp,Wp,Xp,qp,Yp,Zp,Jp,$p,Kp,jp,Qp,tm,em,nm,im,sm,rm,am,om,lm,cm,hm,um,fm,dm,pm,mm,gm,xm,_m,vm,ym,Mm,Sm,bm,Am,Tm,wm,Em,Rm,Cm,Im,Pm,Lm,Nm,Dm,Um,Fm,Om,Bm,zm,km,Gm,Vm,Hm,Wm,Xm,qm,Ym,Zm,Jm,$m,Km,jm,Qm,Gt,gr,Eo,t0,du,e0,uc,xt,Vn,To,i0,Nu,pu,c0,h0,Du,Uu,u0,f0,d0,Co,A0,Fu,Ou,Bu,zu,ku,Gu,mu,gu,xu,_u,vu,fc,dc,pc,cc,Ts,dg,pg,Su,_g,wo,Ag,wg,Rg,Ig,Lg,Ug,gc,xc,Hg,Yg,Zg,Jg,$g,Pu,pr,hc,ex,nx,_c,vc,ix,Vu,ax,Gn,Io,xr=jo(()=>{lc();lc();Md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ed=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ld=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ud=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Wd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Xd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,up=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,fp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_p=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,vp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ip=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,rm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Em=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Rm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Cm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Nm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Um=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Om=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,zm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,km=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Gm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Xm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ym=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Jm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$m=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Km=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gt={alphahash_fragment:Md,alphahash_pars_fragment:Sd,alphamap_fragment:bd,alphamap_pars_fragment:Ad,alphatest_fragment:Td,alphatest_pars_fragment:wd,aomap_fragment:Ed,aomap_pars_fragment:Rd,batching_pars_vertex:Cd,batching_vertex:Id,begin_vertex:Pd,beginnormal_vertex:Ld,bsdfs:Nd,iridescence_fragment:Dd,bumpmap_pars_fragment:Ud,clipping_planes_fragment:Fd,clipping_planes_pars_fragment:Od,clipping_planes_pars_vertex:Bd,clipping_planes_vertex:zd,color_fragment:kd,color_pars_fragment:Gd,color_pars_vertex:Vd,color_vertex:Hd,common:Wd,defaultnormal_vertex:Xd,displacementmap_pars_vertex:qd,displacementmap_vertex:Yd,emissivemap_fragment:Zd,emissivemap_pars_fragment:Jd,colorspace_fragment:$d,colorspace_pars_fragment:Kd,envmap_fragment:jd,envmap_common_pars_fragment:Qd,envmap_pars_fragment:tp,envmap_pars_vertex:ep,envmap_physical_pars_fragment:fp,envmap_vertex:np,fog_vertex:ip,fog_pars_vertex:sp,fog_fragment:rp,fog_pars_fragment:ap,gradientmap_pars_fragment:op,lightmap_pars_fragment:lp,lights_lambert_fragment:cp,lights_lambert_pars_fragment:hp,lights_pars_begin:up,lights_toon_fragment:dp,lights_toon_pars_fragment:pp,lights_phong_fragment:mp,lights_phong_pars_fragment:gp,lights_physical_fragment:xp,lights_physical_pars_fragment:_p,lights_fragment_begin:vp,lights_fragment_maps:yp,lights_fragment_end:Mp,lightprobes_pars_fragment:Sp,logdepthbuf_fragment:bp,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:Tp,logdepthbuf_vertex:wp,map_fragment:Ep,map_pars_fragment:Rp,map_particle_fragment:Cp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Pp,metalnessmap_pars_fragment:Lp,morphinstance_vertex:Np,morphcolor_vertex:Dp,morphnormal_vertex:Up,morphtarget_pars_vertex:Fp,morphtarget_vertex:Op,normal_fragment_begin:Bp,normal_fragment_maps:zp,normal_pars_fragment:kp,normal_pars_vertex:Gp,normal_vertex:Vp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Yp,opaque_fragment:Zp,packing:Jp,premultiplied_alpha_fragment:$p,project_vertex:Kp,dithering_fragment:jp,dithering_pars_fragment:Qp,roughnessmap_fragment:tm,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:nm,shadowmap_pars_vertex:im,shadowmap_vertex:sm,shadowmask_pars_fragment:rm,skinbase_vertex:am,skinning_pars_vertex:om,skinning_vertex:lm,skinnormal_vertex:cm,specularmap_fragment:hm,specularmap_pars_fragment:um,tonemapping_fragment:fm,tonemapping_pars_fragment:dm,transmission_fragment:pm,transmission_pars_fragment:mm,uv_pars_fragment:gm,uv_pars_vertex:xm,uv_vertex:_m,worldpos_vertex:vm,background_vert:ym,background_frag:Mm,backgroundCube_vert:Sm,backgroundCube_frag:bm,cube_vert:Am,cube_frag:Tm,depth_vert:wm,depth_frag:Em,distance_vert:Rm,distance_frag:Cm,equirect_vert:Im,equirect_frag:Pm,linedashed_vert:Lm,linedashed_frag:Nm,meshbasic_vert:Dm,meshbasic_frag:Um,meshlambert_vert:Fm,meshlambert_frag:Om,meshmatcap_vert:Bm,meshmatcap_frag:zm,meshnormal_vert:km,meshnormal_frag:Gm,meshphong_vert:Vm,meshphong_frag:Hm,meshphysical_vert:Wm,meshphysical_frag:Xm,meshtoon_vert:qm,meshtoon_frag:Ym,points_vert:Zm,points_frag:Jm,shadow_vert:$m,shadow_frag:Km,sprite_vert:jm,sprite_frag:Qm},gr=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $s(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Mi(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Xi});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===ri&&(e.minFilter=Le),new Ms(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Eo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ms(1,10,null),this._boxMesh=new ce(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===si||t.mapping===wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};t0=256,du=256,e0=512,uc=class{constructor(t){this._cubeMapGenerator=new Eo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ao(6/r),16),t0),o=Math.min(2*a,du),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ro(a,!1,!1),n.texture.minFilter=Le);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=n0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===si||t.mapping===wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ao(s),du),e0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ro(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};xt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Vn={basic:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:He([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:He([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:He([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:He([xt.points,xt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:He([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:He([xt.common,xt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:He([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:He([xt.sprite,xt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:He([xt.common,xt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:He([xt.lights,xt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Vn.physical={uniforms:He([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};To={r:0,b:0,g:0},i0=new se,Nu=new Ut;Nu.set(-1,0,0,0,1,0,0,0,1);pu=256,c0=3,h0=20,Du=256,Uu=16,u0=3,f0=new H,d0=new Zt,Co=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=f0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,x=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(d0));let p=new Ms(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=x,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pu,Ao(t))}_fromTexture(t,e){t.mapping===si||t.mapping===wi?this._setSize(t.image.length===0?pu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ro(t,!1,!1),n=Math.log2(t)-c0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ro(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=p0(),this._integrationMaterial=m0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Uu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-u0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Du*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=g0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};A0={[Ul]:"LINEAR_TONE_MAPPING",[Fl]:"REINHARD_TONE_MAPPING",[Ol]:"CINEON_TONE_MAPPING",[Bl]:"ACES_FILMIC_TONE_MAPPING",[kl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[zl]:"CUSTOM_TONE_MAPPING"};Fu=new $e,Ou=new ii(1,1),Bu=new Ks(1),zu=new Xs,ku=new ya,Gu=new $s,mu=[],gu=[],xu=new Float32Array(16),_u=new Float32Array(9),vu=new Float32Array(4);fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=X0(e.type)}},dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ug(e.type)}},pc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},cc=/(\w+)(\])?(\[|\.)?/g;Ts=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);fg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};dg=37297,pg=0;Su=new Ut;_g={[Ul]:"Linear",[Fl]:"Reinhard",[Ol]:"Cineon",[Bl]:"ACESFilmic",[kl]:"AgX",[Gl]:"Neutral",[zl]:"Custom"};wo=new H;Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Rg={[sr]:"SHADOWMAP_TYPE_PCF",[Ss]:"SHADOWMAP_TYPE_VSM"};Ig={[wi]:"ENVMAP_MODE_REFRACTION"};Lg={[Dl]:"ENVMAP_BLENDING_MULTIPLY",[Xh]:"ENVMAP_BLENDING_MIX",[qh]:"ENVMAP_BLENDING_ADD"};Ug=0,gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xc(t),e.set(t,n)),n}},xc=class{constructor(t){this.id=Ug++,this.code=t,this.usedTimes=0}};Hg=0;Yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Jg=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],$g=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Pu=new se,pr=new H,hc=new H;ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new js(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:ex,fragmentShader:nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vc=class extends Fn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,x=null,g=null,y=typeof XRWebGLBinding<"u",p=new _c,m={},v=e.getContextAttributes(),A=null,M=null,I=[],T=[],_=new zt,C=null,F=null,N=new Ye;N.viewport=new le;let z=new Ye;z.viewport=new le;let G=[N,z],f=new Ba,E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let rt=I[J];return rt===void 0&&(rt=new xs,I[J]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(J){let rt=I[J];return rt===void 0&&(rt=new xs,I[J]=rt),rt.getGripSpace()},this.getHand=function(J){let rt=I[J];return rt===void 0&&(rt=new xs,I[J]=rt),rt.getHandSpace()};function S(J){let rt=T.indexOf(J.inputSource);if(rt===-1)return;let pt=I[rt];pt!==void 0&&(pt.update(J.inputSource,J.frame,c||a),pt.dispatchEvent({type:J.type,data:J.inputSource}))}function D(){s.removeEventListener("select",S),s.removeEventListener("selectstart",S),s.removeEventListener("selectend",S),s.removeEventListener("squeeze",S),s.removeEventListener("squeezestart",S),s.removeEventListener("squeezeend",S),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",P);for(let J=0;J<I.length;J++){let rt=T[J];rt!==null&&(T[J]=null,I[J].disconnect(rt))}E=null,R=null,p.reset();for(let J in m)delete m[J];if(t.setRenderTarget(A),x=null,u=null,d=null,s=null,M=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(_.width,_.height,!1),F!==null){let J=F.camera;J.fov=F.fov,J.zoom=F.zoom,J.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:x},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",S),s.addEventListener("selectstart",S),s.addEventListener("selectend",S),s.addEventListener("squeeze",S),s.addEventListener("squeezestart",S),s.addEventListener("squeezeend",S),s.addEventListener("end",D),s.addEventListener("inputsourceschange",P),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,At=null,ft=null;v.depth&&(ft=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=v.stencil?kn:Un,At=v.stencil?Yi:wn);let wt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new an(u.textureWidth,u.textureHeight,{format:Ke,type:Ve,depthTexture:new ii(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),M=new an(x.framebufferWidth,x.framebufferHeight,{format:Ke,type:Ve,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function P(J){for(let rt=0;rt<J.removed.length;rt++){let pt=J.removed[rt],At=T.indexOf(pt);At>=0&&(T[At]=null,I[At].disconnect(pt))}for(let rt=0;rt<J.added.length;rt++){let pt=J.added[rt],At=T.indexOf(pt);if(At===-1){for(let wt=0;wt<I.length;wt++)if(wt>=T.length){T.push(pt),At=wt;break}else if(T[wt]===null){T[wt]=pt,At=wt;break}if(At===-1)break}let ft=I[At];ft&&ft.connect(pt)}}function O(J,rt){rt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(rt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let rt=J.near,pt=J.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(pt=p.depthFar)),f.near=z.near=N.near=rt,f.far=z.far=N.far=pt,(E!==f.near||R!==f.far)&&(s.updateRenderState({depthNear:f.near,depthFar:f.far}),E=f.near,R=f.far),f.layers.mask=J.layers.mask|6,N.layers.mask=f.layers.mask&-5,z.layers.mask=f.layers.mask&-3;let At=J.parent,ft=f.cameras;O(f,At);for(let wt=0;wt<ft.length;wt++)O(ft[wt],At);f.projectionMatrix.copy(N.projectionMatrix),f.projectionMatrixInverse.copy(N.projectionMatrixInverse),F===null&&J.isPerspectiveCamera&&(F={camera:J,fov:J.fov,zoom:J.zoom}),V(J,f,At)};function V(J,rt,pt){pt===null?J.matrix.copy(rt.matrixWorld):(J.matrix.copy(pt.matrixWorld),J.matrix.invert(),J.matrix.multiply(rt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(rt.projectionMatrix),J.projectionMatrixInverse.copy(rt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=xa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return f},this.getFoveation=function(){if(!(u===null&&x===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(f)},this.getCameraTexture=function(J){return m[J]};let Z=null;function tt(J,rt){if(h=rt.getViewerPose(c||a),g=rt,h!==null){let pt=h.views;x!==null&&(t.setRenderTargetFramebuffer(M,x.framebuffer),t.setRenderTarget(M));let At=!1;pt.length!==f.cameras.length&&(f.cameras.length=0,At=!0);for(let Et=0;Et<pt.length;Et++){let Kt=pt[Et],ae=null;if(x!==null)ae=x.getViewport(Kt);else{let De=d.getViewSubImage(u,Kt);ae=De.viewport,Et===0&&(t.setRenderTargetTextures(M,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(M))}let Vt=G[Et];Vt===void 0&&(Vt=new Ye,Vt.layers.enable(Et),Vt.viewport=new le,G[Et]=Vt),Vt.matrix.fromArray(Kt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Kt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(ae.x,ae.y,ae.width,ae.height),Et===0&&(f.matrix.copy(Vt.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale)),At===!0&&f.cameras.push(Vt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Et=d.getDepthInformation(pt[0]);Et&&Et.isValid&&Et.texture&&p.init(Et,s.renderState)}if(ft&&ft.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Et=0;Et<pt.length;Et++){let Kt=pt[Et].camera;if(Kt){let ae=m[Kt];ae||(ae=new js,m[Kt]=ae);let Vt=d.getCameraImage(Kt);ae.sourceTexture=Vt}}}}for(let pt=0;pt<I.length;pt++){let At=T[pt],ft=I[pt];At!==null&&ft!==void 0&&ft.update(At,rt,c||a)}Z&&Z(J,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let vt=new Lu;vt.setAnimationLoop(tt),this.setAnimationLoop=function(J){Z=J},this.dispose=function(){}}},ix=new se,Vu=new Ut;Vu.set(-1,0,0,0,1,0,0,0,1);ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;Io=class{constructor(t={}){let{canvas:e=iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:x=Ve}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=x,p=new Set([qa,Xa,Wa]),m=new Set([Ve,wn,As,Yi,Ga,Va]),v=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,T=null,_=[],C=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,z=!1,G=null,f=null,E=null,R=null;this._outputColorSpace=rn;let S=0,D=0,P=null,O=-1,V=null,Z=new le,tt=new le,vt=null,J=new Zt(0),rt=0,pt=e.width,At=e.height,ft=1,wt=null,$t=null,Et=new le(0,0,pt,At),Kt=new le(0,0,pt,At),ae=!1,Vt=new Vi,De=new Sa,ve=!1,cn=!1,de=new se,_n=new H,Ue=new le,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},hn=!1;function un(){return P===null?ft:1}let k=n;function fn(w,B){return e.getContext(w,B)}let pe,me,lt,Ee,It,Ft,L,b,W,et,Q,at,ct,K,j,ot,yt,U,$,nt,st,dt,mt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),k===null){let B="webgl2";if(k=fn(B,w),k===null)throw fn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(w){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Lt("WebGLRenderer: "+w.message),w}function Pt(){pe=new _0(k),pe.init(),st=new tx(k,pe),me=new o0(k,pe,t,st),lt=new jg(k,pe),me.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),f=k.createFramebuffer(),E=k.createFramebuffer(),R=k.createFramebuffer(),Ee=new M0(k),It=new Bg,Ft=new Qg(k,pe,lt,It,me,st,Ee),L=new x0(N),b=new yd(k),dt=new r0(k,b),W=new v0(k,b,Ee,dt),et=new b0(k,W,b,dt,Ee),U=new S0(k,me,Ft),j=new l0(It),Q=new Og(N,L,pe,me,dt,j),at=new sx(N,It),ct=new kg,K=new qg(pe),yt=new s0(N,L,lt,et,g,l),ot=new Kg(N,et,me),mt=new rx(k,Ee,me,lt),$=new a0(k,pe,Ee),nt=new y0(k,pe,Ee),Ee.programs=Q.programs,N.capabilities=me,N.extensions=pe,N.properties=It,N.renderLists=ct,N.shadowMap=ot,N.state=lt,N.info=Ee}y!==Ve&&(F=new T0(y,e.width,e.height,o,s,r));let it=new vc(N,k);this.xr=it,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=pe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(w){w===void 0||w===ft||(ft=w,this.setSize(pt,At,!1))},this.getSize=function(w){return w.set(pt,At)},this.setSize=function(w,B,Y=!0){if(it.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=w,At=B,e.width=Math.floor(w*ft),e.height=Math.floor(B*ft),Y===!0&&(e.style.width=w+"px",e.style.height=B+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(pt*ft,At*ft).floor()},this.setDrawingBufferSize=function(w,B,Y){pt=w,At=B,ft=Y,e.width=Math.floor(w*Y),e.height=Math.floor(B*Y),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(y===Ve){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Z)},this.getViewport=function(w){return w.copy(Et)},this.setViewport=function(w,B,Y,X){w.isVector4?Et.set(w.x,w.y,w.z,w.w):Et.set(w,B,Y,X),lt.viewport(Z.copy(Et).multiplyScalar(un()).round())},this.getScissor=function(w){return w.copy(Kt)},this.setScissor=function(w,B,Y,X){w.isVector4?Kt.set(w.x,w.y,w.z,w.w):Kt.set(w,B,Y,X),lt.scissor(tt.copy(Kt).multiplyScalar(un()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){lt.setScissorTest(ae=w)},this.setOpaqueSort=function(w){wt=w},this.setTransparentSort=function(w){$t=w},this.getClearColor=function(w){return w.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,Y=!0){let X=0;if(w){let q=!1;if(P!==null){let ht=P.texture.format;q=p.has(ht)}if(q){let ht=P.texture.type,Mt=m.has(ht),ut=yt.getClearColor(),_t=yt.getClearAlpha(),Rt=ut.r,Nt=ut.g,qt=ut.b;Mt?(v[0]=Rt,v[1]=Nt,v[2]=qt,v[3]=_t,k.clearBufferuiv(k.COLOR,0,v)):(A[0]=Rt,A[1]=Nt,A[2]=qt,A[3]=_t,k.clearBufferiv(k.COLOR,0,A))}else X|=k.COLOR_BUFFER_BIT}B&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),G=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),F!==null&&F.dispose(),yt.dispose(),ct.dispose(),K.dispose(),Ft.dispose(),It.dispose(),L.dispose(),et.dispose(),W.dispose(),dt.dispose(),mt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",Vc),it.removeEventListener("sessionend",Hc),Pi.stop()};function Bt(w){w.preventDefault(),nc("WebGLRenderer: Context Lost."),z=!0}function Tt(){nc("WebGLRenderer: Context Restored."),z=!1;let w=Ee.autoReset,B=ot.enabled,Y=ot.autoUpdate,X=ot.needsUpdate,q=ot.type;Pt(),Ee.autoReset=w,ot.enabled=B,ot.autoUpdate=Y,ot.needsUpdate=X,ot.type=q}function gt(w){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function kt(w){let B=w.target;B.removeEventListener("dispose",kt),Ae(B)}function Ae(w){vn(w),It.remove(w)}function vn(w){let B=It.get(w).programs;B!==void 0&&(B.forEach(function(Y){Q.releaseProgram(Y)}),(w.isShaderMaterial||w.isNodeMaterial)&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,Y,X,q,ht){B===null&&(B=en);let Mt=q.isMesh&&q.matrixWorld.determinantAffine()<0,ut=Sf(w,B,Y,X,q);lt.setMaterial(X,Mt);let _t=Y.index,Rt=1;if(X.wireframe===!0){if(_t=W.getWireframeAttribute(Y),_t===void 0)return;Rt=2}let Nt=Y.drawRange,qt=Y.attributes.position,bt=Nt.start*Rt,Ht=(Nt.start+Nt.count)*Rt;ht!==null&&(bt=Math.max(bt,ht.start*Rt),Ht=Math.min(Ht,(ht.start+ht.count)*Rt)),_t!==null?(bt=Math.max(bt,0),Ht=Math.min(Ht,_t.count)):qt!=null&&(bt=Math.max(bt,0),Ht=Math.min(Ht,qt.count));let ye=Ht-bt;if(ye<0||ye===1/0)return;dt.setup(q,X,ut,Y,_t);let oe,re=$;if(_t!==null&&(oe=b.get(_t),re=nt,re.setIndex(oe)),q.isMesh)X.wireframe===!0?(lt.setLineWidth(X.wireframeLinewidth*un()),re.setMode(k.LINES)):re.setMode(k.TRIANGLES);else if(q.isLine){let Be=X.linewidth;Be===void 0&&(Be=1),lt.setLineWidth(Be*un()),q.isLineSegments?re.setMode(k.LINES):q.isLineLoop?re.setMode(k.LINE_LOOP):re.setMode(k.LINE_STRIP)}else q.isPoints?re.setMode(k.POINTS):q.isSprite&&re.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Be=q._multiDrawStarts,St=q._multiDrawCounts,qe=q._multiDrawCount,jt=_t?b.get(_t).bytesPerElement:1,Li=It.get(X).currentProgram.getUniforms();for(let ze=0;ze<qe;ze++)Li.setValue(k,"_gl_DrawID",ze),re.render(Be[ze]/jt,St[ze])}else if(q.isInstancedMesh)re.renderInstances(bt,ye,q.count);else if(Y.isInstancedBufferGeometry){let Be=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,St=Math.min(Y.instanceCount,Be);re.renderInstances(bt,ye,St)}else re.render(bt,ye)};function Gc(w,B,Y,X){G!==null&&w.isNodeMaterial&&G.setObject(X,w),ve===!0&&j.setState(w,Y,!1),w.transparent===!0&&w.side===zn&&w.forceSinglePass===!1?(w.side=Ze,w.needsUpdate=!0,Ds(w,B,X),w.side=Ti,w.needsUpdate=!0,Ds(w,B,X),w.side=zn):Ds(w,B,X)}this.compile=function(w,B,Y=null){Y===null&&(Y=w),G!==null&&G.renderStart(w,B,Y),T=K.get(Y),T.init(B),C.push(T),Y.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),w!==Y&&w.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),G!==null&&G.updateLights(T.state.lightsArray),cn=this.localClippingEnabled,ve=j.init(this.clippingPlanes,cn),ve===!0&&j.setGlobalState(this.clippingPlanes,B),G!==null&&ot.render(T.state.shadowsArray,Y,B);let X=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ht=q.material;if(ht)if(Array.isArray(ht))for(let Mt=0;Mt<ht.length;Mt++){let ut=ht[Mt];Gc(ut,Y,B,q),X.add(ut)}else Gc(ht,Y,B,q),X.add(ht)}),T=C.pop(),G!==null&&G.renderEnd(),X},this.compileAsync=function(w,B,Y=null){let X=this.compile(w,B,Y);return new Promise(q=>{function ht(){if(X.forEach(function(Mt){let _t=It.get(Mt).currentProgram;(_t===void 0||_t.isReady())&&X.delete(Mt)}),X.size===0){q(w);return}setTimeout(ht,10)}pe.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let $o=null;function yf(w){$o&&$o(w)}function Vc(){Pi.stop()}function Hc(){Pi.start()}let Pi=new Lu;Pi.setAnimationLoop(yf),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(w){$o=w,it.setAnimationLoop(w),w===null?Pi.stop():Pi.start()},it.addEventListener("sessionstart",Vc),it.addEventListener("sessionend",Hc),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;G!==null&&G.renderStart(w,B);let Y=it.enabled===!0&&it.isPresenting===!0,X=F!==null&&(P===null||Y)&&F.begin(N,P);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(B),B=it.getCamera()),w.isScene===!0&&w.onBeforeRender(N,w,B,P),T=K.get(w,C.length),T.init(B),T.state.textureUnits=Ft.getTextureUnits(),C.push(T),de.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?De.setFromArrayCamera(B):Vt.setFromProjectionMatrix(de,pn,B.reversedDepth),cn=this.localClippingEnabled,ve=j.init(this.clippingPlanes,cn),I=ct.get(w,_.length),I.init(),_.push(I),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Mt=N.xr.getDepthSensingMesh();Mt!==null&&Ko(Mt,B,-1/0,N.sortObjects)}Ko(w,B,0,N.sortObjects),I.finish(),G!==null&&G.updateLights(T.state.lightsArray),N.sortObjects===!0&&I.sort(wt,$t),hn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,hn&&yt.addToRenderList(I,w),this.info.autoReset===!0&&this.info.reset(),ve===!0&&j.beginShadows();let q=T.state.shadowsArray;if(ot.render(q,w,B),ve===!0&&j.endShadows(),(X&&F.hasRenderPass())===!1){let Mt=I.opaque,ut=I.transmissive;if(T.setupLights(),B.isArrayCamera){let _t=B.cameras;if(ut.length>0)for(let Rt=0,Nt=_t.length;Rt<Nt;Rt++){let qt=_t[Rt];Xc(Mt,ut,w,qt)}hn&&yt.render(w);for(let Rt=0,Nt=_t.length;Rt<Nt;Rt++){let qt=_t[Rt];Wc(I,w,qt,qt.viewport)}}else ut.length>0&&Xc(Mt,ut,w,B),hn&&yt.render(w),Wc(I,w,B)}P!==null&&D===0&&(Ft.updateMultisampleRenderTarget(P),Ft.updateRenderTargetMipmap(P)),X&&F.end(N),w.isScene===!0&&w.onAfterRender(N,w,B),dt.resetDefaultState(),O=-1,V=null,C.pop(),C.length>0?(T=C[C.length-1],Ft.setTextureUnits(T.state.textureUnits),ve===!0&&j.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?I=_[_.length-1]:I=null,G!==null&&G.renderEnd()};function Ko(w,B,Y,X){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Mt=B.isArrayCamera?De:Vt;if(!w.frustumCulled||w.intersectsFrustum(Mt)){X&&Ue.setFromMatrixPosition(w.matrixWorld).applyMatrix4(de);let ut=et.update(w),_t=w.material;_t.visible&&I.push(w,ut,_t,Y,Ue.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Mt=B.isArrayCamera?De:Vt;if(!w.frustumCulled||w.intersectsFrustum(Mt)){let ut=et.update(w),_t=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ue.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ue.copy(ut.boundingSphere.center)),Ue.applyMatrix4(w.matrixWorld).applyMatrix4(de)),Array.isArray(_t)){let Rt=ut.groups;for(let Nt=0,qt=Rt.length;Nt<qt;Nt++){let bt=Rt[Nt],Ht=_t[bt.materialIndex];Ht&&Ht.visible&&I.push(w,ut,Ht,Y,Ue.z,bt,B)}}else _t.visible&&I.push(w,ut,_t,Y,Ue.z,null,B)}}}let ht=w.children;for(let Mt=0,ut=ht.length;Mt<ut;Mt++)Ko(ht[Mt],B,Y,X)}function Wc(w,B,Y,X){let{opaque:q,transmissive:ht,transparent:Mt}=w;T.setupLightsView(Y),ve===!0&&j.setGlobalState(N.clippingPlanes,Y),X&&lt.viewport(Z.copy(X)),q.length>0&&Pr(q,B,Y),ht.length>0&&Pr(ht,B,Y),Mt.length>0&&Pr(Mt,B,Y),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Xc(w,B,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){let bt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new an(1,1,{generateMipmaps:!0,type:bt?En:Ve,minFilter:ri,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let ht=T.state.transmissionRenderTarget[X.id],Mt=X.viewport||Z;ht.setSize(Mt.z*N.transmissionResolutionScale,Mt.w*N.transmissionResolutionScale);let ut=N.getRenderTarget(),_t=N.getActiveCubeFace(),Rt=N.getActiveMipmapLevel();N.setRenderTarget(ht),N.getClearColor(J),rt=N.getClearAlpha(),rt<1&&N.setClearColor(16777215,.5),N.clear(),hn&&yt.render(Y);let Nt=N.toneMapping;N.toneMapping=gn;let qt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),ve===!0&&j.setGlobalState(N.clippingPlanes,X),Pr(w,Y,X),Ft.updateMultisampleRenderTarget(ht),Ft.updateRenderTargetMipmap(ht),pe.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Ht=0,ye=B.length;Ht<ye;Ht++){let oe=B[Ht],{object:re,geometry:Be,material:St,group:qe}=oe;if(St.side===zn&&re.layers.test(X.layers)){let jt=St.side;St.side=Ze,St.needsUpdate=!0,qc(re,Y,X,Be,St,qe),St.side=jt,St.needsUpdate=!0,bt=!0}}bt===!0&&(Ft.updateMultisampleRenderTarget(ht),Ft.updateRenderTargetMipmap(ht))}N.setRenderTarget(ut,_t,Rt),N.setClearColor(J,rt),qt!==void 0&&(X.viewport=qt),N.toneMapping=Nt}function Pr(w,B,Y){let X=B.isScene===!0?B.overrideMaterial:null;for(let q=0,ht=w.length;q<ht;q++){let Mt=w[q],{object:ut,geometry:_t,group:Rt}=Mt,Nt=Mt.material;Nt.allowOverride===!0&&X!==null&&(Nt=X),ut.layers.test(Y.layers)&&qc(ut,B,Y,_t,Nt,Rt)}}function qc(w,B,Y,X,q,ht){G!==null&&q.isNodeMaterial&&G.setObject(w,q),w.onBeforeRender(N,B,Y,X,q,ht),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(N,B,Y,X,w,ht),q.transparent===!0&&q.side===zn&&q.forceSinglePass===!1?(q.side=Ze,q.needsUpdate=!0,N.renderBufferDirect(Y,B,X,q,w,ht),q.side=Ti,q.needsUpdate=!0,N.renderBufferDirect(Y,B,X,q,w,ht),q.side=zn):N.renderBufferDirect(Y,B,X,q,w,ht),w.onAfterRender(N,B,Y,X,q,ht)}function Yc(w){let B=0;for(let Y of w)Y.texture!==null&&B++;return B}function Ds(w,B,Y){B.isScene!==!0&&(B=en);let X=It.get(w),q=T.state.lights,ht=T.state.shadowsArray,Mt=q.state.version,ut=Q.getParameters(w,q.state,ht,B,Y,T.state.lightProbeGridArray),_t=Q.getProgramCacheKey(ut),Rt=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Nt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=L.get(w.envMap||X.environment,Nt),X.envMapRotation=X.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Rt===void 0&&(w.addEventListener("dispose",kt),Rt=new Map,X.programs=Rt,X.programVariants=new Map);let qt=Rt.get(_t);if(qt!==void 0){if(X.currentProgram===qt&&X.lightsStateVersion===Mt)return Jc(w,ut),qt}else ut.uniforms=Q.getUniforms(w),G!==null&&w.isNodeMaterial&&G.build(w,Y,ut),w.onBeforeCompile(ut,N),qt=Q.acquireProgram(ut,_t),Rt.set(_t,qt),X.uniforms=ut.uniforms;let bt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(bt.clippingPlanes=j.uniform),Jc(w,ut),X.needsLights=Af(w),X.lightsStateVersion=Mt,X.needsLights&&(bt.ambientLightColor.value=q.state.ambient,bt.sunLights.value=q.state.sun,bt.sunLightShadows.value=q.state.sunShadow,bt.directionalLights.value=q.state.directional,bt.directionalLightShadows.value=q.state.directionalShadow,bt.spotLights.value=q.state.spot,bt.spotLightShadows.value=q.state.spotShadow,bt.rectAreaLights.value=q.state.rectArea,bt.ltc_1.value=q.state.rectAreaLTC1,bt.ltc_2.value=q.state.rectAreaLTC2,bt.pointLights.value=q.state.point,bt.pointLightShadows.value=q.state.pointShadow,bt.hemisphereLights.value=q.state.hemi,bt.sunShadowMatrix.value=q.state.sunShadowMatrix,bt.sunShadowCascade.value=q.state.sunShadowCascade,bt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,bt.spotLightMatrix.value=q.state.spotLightMatrix,bt.spotLightMap.value=q.state.spotLightMap,bt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Yc(T.state.lightProbeGridArray),X.currentProgram=qt,X.uniformsList=null,qt}function Mf(w,B,Y,X,q){let ht=It.get(w),Mt=ht.currentProgram.id+","+X+","+q,ut=ht.programVariants.get(Mt);return ut===void 0?(ut=Ds(w,B,Y),ht.programVariants.set(Mt,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=X,ht.toneMapping=q),ut}function Zc(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Ts.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Jc(w,B){let Y=It.get(w);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Sf(w,B,Y,X,q){B.isScene!==!0&&(B=en),Ft.resetTextureUnits();let ht=B.fog,Mt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,ut=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Wt.workingColorSpace,_t=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Rt=L.get(X.envMap||Mt,_t),Nt=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),bt=!!Y.morphAttributes.position,Ht=!!Y.morphAttributes.normal,ye=!!Y.morphAttributes.color,oe=gn;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(oe=N.toneMapping);let re=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Be=re!==void 0?re.length:0,St=It.get(X),qe=T.state.lights;if(ve===!0&&(cn===!0||w!==V)){let he=w===V&&X.id===O;j.setState(X,w,he)}let jt=!1,Li=!1;X.version===St.__version?St.needsLights&&St.lightsStateVersion!==qe.state.version||q.isBatchedMesh&&St.batching===!1||!q.isBatchedMesh&&St.batching===!0||q.isBatchedMesh&&St.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&St.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&St.instancing===!1||!q.isInstancedMesh&&St.instancing===!0||q.isSkinnedMesh&&St.skinning===!1||!q.isSkinnedMesh&&St.skinning===!0||q.isInstancedMesh&&St.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&St.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&St.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&St.instancingMorph===!1&&q.morphTexture!==null||St.envMap!==Rt||X.fog===!0&&St.fog!==ht||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==j.numPlanes||St.numIntersection!==j.numIntersection)||St.vertexAlphas!==Nt||St.vertexTangents!==qt||St.morphTargets!==bt||St.morphNormals!==Ht||St.morphColors!==ye||St.morphTargetsCount!==Be||St.numLightProbeGrids!==Yc(T.state.lightProbeGridArray)?jt=!0:(St.outputColorSpace!==ut||St.toneMapping!==oe)&&(Li=!0):(jt=!0,St.__version=X.version);let ze=St.currentProgram;(jt===!0||Li===!0)&&(ze=Li===!0?Mf(X,B,q,ut,oe):Ds(X,B,q),G&&X.isNodeMaterial&&G.onUpdateProgram(X,ze,St));let Lr=!1,fi=!1,Ni=!1,Jt=ze.getUniforms(),Pe=St.uniforms;if(lt.useProgram(ze.program)&&(Lr=!0,fi=!0,Ni=!0),X.id!==O&&(O=X.id,fi=!0),Lr||V!==w){lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Jt.setValue(k,"projectionMatrix",w.projectionMatrix),Jt.setValue(k,"viewMatrix",w.matrixWorldInverse);let Re=Jt.map.cameraPosition;Re!==void 0&&Re.setValue(k,_n.setFromMatrixPosition(w.matrixWorld)),me.logarithmicDepthBuffer&&Jt.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Jt.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),V!==w&&(V=w,fi=!0,Ni=!0)}if(St.needsLights&&(qe.state.sunShadowMap.length>0&&Jt.setValue(k,"sunShadowMap",qe.state.sunShadowMap,Ft),qe.state.directionalShadowMap.length>0&&Jt.setValue(k,"directionalShadowMap",qe.state.directionalShadowMap,Ft),qe.state.spotShadowMap.length>0&&Jt.setValue(k,"spotShadowMap",qe.state.spotShadowMap,Ft),qe.state.pointShadowMap.length>0&&Jt.setValue(k,"pointShadowMap",qe.state.pointShadowMap,Ft)),q.isSkinnedMesh){Jt.setOptional(k,q,"bindMatrix"),Jt.setOptional(k,q,"bindMatrixInverse");let he=q.skeleton;he&&(he.boneTexture===null&&he.computeBoneTexture(),Jt.setValue(k,"boneTexture",he.boneTexture,Ft))}q.isBatchedMesh&&(Jt.setOptional(k,q,"batchingTexture"),Jt.setValue(k,"batchingTexture",q._matricesTexture,Ft),Jt.setOptional(k,q,"batchingIdTexture"),Jt.setValue(k,"batchingIdTexture",q._indirectTexture,Ft),Jt.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&Jt.setValue(k,"batchingColorTexture",q._colorsTexture,Ft));let yn=Y.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&U.update(q,Y,ze),(fi||St.receiveShadow!==q.receiveShadow)&&(St.receiveShadow=q.receiveShadow,Jt.setValue(k,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(Pe.envMapIntensity.value=B.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=ox()),fi){if(Jt.setValue(k,"toneMappingExposure",N.toneMappingExposure),St.needsLights&&bf(Pe,Ni),ht&&X.fog===!0&&at.refreshFogUniforms(Pe,ht),at.refreshMaterialUniforms(Pe,X,ft,At,T.state.transmissionRenderTarget[w.id]),St.needsLights&&St.numLightProbeGrids>0){let he=M,Re=0;for(let In of T.state.lightProbeGridArray)In.texture!==null&&(he.textures[Re]=In.texture,he.min[Re]=In.boundingBox.min,he.max[Re]=In.boundingBox.max,he.resolution[Re]=In.resolution,he.intensity[Re]=In.intensity,Re++);for(let In in he)he[In].length=Re;Pe.probesSH.value=he.textures,Pe.probesMin.value=he.min,Pe.probesMax.value=he.max,Pe.probesResolution.value=he.resolution,Pe.probesIntensity.value=he.intensity}Ts.upload(k,Zc(St),Pe,Ft)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ts.upload(k,Zc(St),Pe,Ft),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Jt.setValue(k,"center",q.center),Jt.setValue(k,"modelViewMatrix",q.modelViewMatrix),Jt.setValue(k,"normalMatrix",q.normalMatrix),Jt.setValue(k,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let he=X.uniformsGroups;for(let Re=0,In=he.length;Re<In;Re++){let Kc=he[Re];mt.update(Kc,ze),mt.bind(Kc,ze)}}return ze}function bf(w,B){w.ambientLightColor.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Af(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,B,Y){let X=It.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),It.get(w.texture).__webglTexture=B,It.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let Y=It.get(w);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,Y=0){P=w,S=B,D=Y;let X=null,q=!1,ht=!1;if(w){let ut=It.get(w);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(k.FRAMEBUFFER,ut.__webglFramebuffer),Z.copy(w.viewport),tt.copy(w.scissor),vt=w.scissorTest,lt.viewport(Z),lt.scissor(tt),lt.setScissorTest(vt),O=-1;return}else if(ut.__webglFramebuffer===void 0)Ft.setupRenderTarget(w);else if(ut.__hasExternalTextures)Ft.rebindTextures(w,It.get(w.texture).__webglTexture,It.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Nt=w.depthTexture;if(ut.__boundDepthTexture!==Nt){if(Nt!==null&&It.has(Nt)&&(w.width!==Nt.image.width||w.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(w)}}let _t=w.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ht=!0);let Rt=It.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Rt[B])?X=Rt[B][Y]:X=Rt[B],q=!0):w.samples>0&&Ft.useMultisampledRTT(w)===!1?X=It.get(w).__webglMultisampledFramebuffer:Array.isArray(Rt)?X=Rt[Y]:X=Rt,Z.copy(w.viewport),tt.copy(w.scissor),vt=w.scissorTest}else Z.copy(Et).multiplyScalar(ft).round(),tt.copy(Kt).multiplyScalar(ft).round(),vt=ae;if(Y!==0&&(X=f),lt.bindFramebuffer(k.FRAMEBUFFER,X)&&lt.drawBuffers(w,X),lt.viewport(Z),lt.scissor(tt),lt.setScissorTest(vt),q){let ut=It.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,ut.__webglTexture,Y)}else if(ht){let ut=B;for(let _t=0;_t<w.textures.length;_t++){let Rt=It.get(w.textures[_t]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+_t,Rt.__webglTexture,Y,ut)}}else if(w!==null&&Y!==0){let ut=It.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ut.__webglTexture,Y)}O=-1};function $c(w){let B=It.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=me.textureFormatReadable(w.format),B.__typeReadable=me.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,Y,X,q,ht,Mt,ut=0){if(!(w&&w.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(_t=_t[Mt]),Array.isArray(_t)&&(_t=_t[0]),_t){let Rt=lt.getBoundFramebuffer(k.READ_FRAMEBUFFER);lt.bindFramebuffer(k.READ_FRAMEBUFFER,_t);try{let Nt=w.textures[ut],qt=Nt.format,bt=Nt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);let Ht=$c(Nt);if(Ht.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-X&&Y>=0&&Y<=w.height-q&&k.readPixels(B,Y,X,q,st.convert(qt),st.convert(bt),ht)}finally{lt.bindFramebuffer(k.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(w,B,Y,X,q,ht,Mt,ut=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(_t=_t[Mt]),Array.isArray(_t)&&(_t=_t[0]),_t)if(B>=0&&B<=w.width-X&&Y>=0&&Y<=w.height-q){let Rt=lt.getBoundFramebuffer(k.READ_FRAMEBUFFER);lt.bindFramebuffer(k.READ_FRAMEBUFFER,_t);let Nt=w.textures[ut],qt=Nt.format,bt=Nt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ut);let Ht=$c(Nt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ye),k.bufferData(k.PIXEL_PACK_BUFFER,ht.byteLength,k.STREAM_READ),k.readPixels(B,Y,X,q,st.convert(qt),st.convert(bt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);let oe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ru(k,oe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ye),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ht),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ye),k.deleteSync(oe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,Y=0){let X=Math.pow(2,-Y),q=Math.floor(w.image.width*X),ht=Math.floor(w.image.height*X),Mt=B!==null?B.x:0,ut=B!==null?B.y:0;Ft.setTexture2D(w,0),lt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Mt,ut,q,ht),lt.unbindTexture()},this.copyTextureToTexture=function(w,B,Y=null,X=null,q=0,ht=0){let Mt,ut,_t,Rt,Nt,qt,bt,Ht,ye,oe=w.isCompressedTexture?w.mipmaps[ht]:w.image;if(Y!==null)Mt=Y.max.x-Y.min.x,ut=Y.max.y-Y.min.y,_t=Y.isBox3?Y.max.z-Y.min.z:1,Rt=Y.min.x,Nt=Y.min.y,qt=Y.isBox3?Y.min.z:0;else{let Jt=Math.pow(2,-q);Mt=Math.floor(w.width*Jt),ut=Math.floor(w.height*Jt),w.isDataArrayTexture?_t=oe.depth:w.isData3DTexture?_t=Math.floor(oe.depth*Jt):_t=1,Rt=0,Nt=0,qt=0}X!==null?(bt=X.x,Ht=X.y,ye=X.z):(bt=0,Ht=0,ye=0);let re=st.convert(B.format),Be=st.convert(B.type),St;B.isData3DTexture?(Ft.setTexture3D(B,0),St=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ft.setTexture2DArray(B,0),St=k.TEXTURE_2D_ARRAY):(Ft.setTexture2D(B,0),St=k.TEXTURE_2D),lt.activeTexture(k.TEXTURE0),lt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),lt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),lt.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let qe=lt.getParameter(k.UNPACK_ROW_LENGTH),jt=lt.getParameter(k.UNPACK_IMAGE_HEIGHT),Li=lt.getParameter(k.UNPACK_SKIP_PIXELS),ze=lt.getParameter(k.UNPACK_SKIP_ROWS),Lr=lt.getParameter(k.UNPACK_SKIP_IMAGES);lt.pixelStorei(k.UNPACK_ROW_LENGTH,oe.width),lt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,oe.height),lt.pixelStorei(k.UNPACK_SKIP_PIXELS,Rt),lt.pixelStorei(k.UNPACK_SKIP_ROWS,Nt),lt.pixelStorei(k.UNPACK_SKIP_IMAGES,qt);let fi=w.isDataArrayTexture||w.isData3DTexture,Ni=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let Jt=It.get(w),Pe=It.get(B),yn=It.get(Jt.__renderTarget),he=It.get(Pe.__renderTarget);lt.bindFramebuffer(k.READ_FRAMEBUFFER,yn.__webglFramebuffer),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Re=0;Re<_t;Re++)fi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.get(w).__webglTexture,q,qt+Re),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.get(B).__webglTexture,ht,ye+Re)),k.blitFramebuffer(Rt,Nt,Rt+Mt,Nt+ut,bt,Ht,bt+Mt,Ht+ut,k.DEPTH_BUFFER_BIT,k.NEAREST);lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||It.has(w)){let Jt=It.get(w),Pe=It.get(B);lt.bindFramebuffer(k.READ_FRAMEBUFFER,E),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,R);for(let yn=0;yn<_t;yn++)fi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.__webglTexture,q,qt+yn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Jt.__webglTexture,q),Ni?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pe.__webglTexture,ht,ye+yn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pe.__webglTexture,ht),q!==0?k.blitFramebuffer(Rt,Nt,Rt+Mt,Nt+ut,bt,Ht,bt+Mt,Ht+ut,k.COLOR_BUFFER_BIT,k.NEAREST):Ni?k.copyTexSubImage3D(St,ht,bt,Ht,ye+yn,Rt,Nt,Mt,ut):k.copyTexSubImage2D(St,ht,bt,Ht,Rt,Nt,Mt,ut);lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ni?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(St,ht,bt,Ht,ye,Mt,ut,_t,re,Be,oe.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(St,ht,bt,Ht,ye,oe.width,oe.height,_t,re,oe.data):k.texSubImage3D(St,ht,bt,Ht,ye,Mt,ut,_t,re,Be,oe):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ht,bt,Ht,Mt,ut,re,Be,oe.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ht,bt,Ht,oe.width,oe.height,re,oe.data):k.texSubImage2D(k.TEXTURE_2D,ht,bt,Ht,Mt,ut,re,Be,oe);lt.pixelStorei(k.UNPACK_ROW_LENGTH,qe),lt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,jt),lt.pixelStorei(k.UNPACK_SKIP_PIXELS,Li),lt.pixelStorei(k.UNPACK_SKIP_ROWS,ze),lt.pixelStorei(k.UNPACK_SKIP_IMAGES,Lr),ht===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(St),lt.unbindTexture()},this.initRenderTarget=function(w){It.get(w).__webglFramebuffer===void 0&&Ft.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ft.setTextureCube(w,0):w.isData3DTexture?Ft.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ft.setTexture2DArray(w,0):Ft.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){S=0,D=0,P=null,lt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}}});var Xu={};wf(Xu,{T:()=>_r,buildAtlas:()=>Mc,buildSky:()=>Sc});function Mc(i){let t=document.createElement("canvas");t.width=Rn,t.height=Hn;let e=t.cloneNode(),n=t.getContext("2d",{willReadFrequently:!0}),s=e.getContext("2d",{willReadFrequently:!0}),r=0,a=0,o=[[0,0,Rn,Hn]],l="#f00",c="#000",h="#0f0",d=[],u=(...f)=>d.push(f);function x(f,E,R,S,D=l){let P=E+2*Ne,O=R+2*Ne,V=-1,Z=1e9;if(o.forEach((wt,$t)=>{if(wt[2]>=P&&wt[3]>=O){let Et=Math.min(wt[2]-P,wt[3]-O);Et<Z&&(Z=Et,V=$t)}}),V<0)throw Error("atlas dolu "+f);let tt=o.splice(V,1)[0];[r,a]=tt,tt[2]-P<tt[3]-O?o.push([r+P,a,tt[2]-P,O],[r,a+O,tt[2],tt[3]-O]):o.push([r+P,a,tt[2]-P,tt[3]],[r,a+O,P,tt[3]-O]);let vt=document.createElement("canvas");vt.width=E,vt.height=R;let J=vt.cloneNode(),rt=vt.getContext("2d"),pt=J.getContext("2d");rt.fillStyle="#fff",rt.fillRect(0,0,E,R),pt.fillStyle=D,pt.fillRect(0,0,E,R),S(rt,E,R,(wt,$t,Et,Kt,ae,Vt)=>{rt.fillStyle=ae,rt.fillRect(wt,$t,Et,Kt),Vt&&(pt.fillStyle=Vt,pt.fillRect(wt,$t,Et,Kt))},pt);for(let[wt,$t]of[[vt,n],[J,s]])$t.imageSmoothingEnabled=!1,$t.drawImage(wt,0,0,E,1,r+Ne,a,E,Ne),$t.drawImage(wt,0,R-1,E,1,r+Ne,a+Ne+R,E,Ne),$t.drawImage(wt,0,0,1,R,r,a+Ne,Ne,R),$t.drawImage(wt,E-1,0,1,R,r+Ne+E,a+Ne,Ne,R),$t.drawImage(wt,r*0,0,E,R,r+Ne,a+Ne,E,R);let ft=.6;_r[f]=[(r+Ne+ft)/Rn,1-(a+Ne+R-ft)/Hn,(r+Ne+E-ft)/Rn,1-(a+Ne+ft)/Hn]}let g=(f,E,R,S,D,P=3)=>{for(let O=0;O<S;O++)f.fillStyle=`rgba(${te()<.5?"255,255,255":"20,24,50"},${te()*D})`,f.fillRect(te()*E,te()*R,1+te()*P,1+te()*P)},y=(f,E,R,S,D,...P)=>{let O=f.createLinearGradient(E,R,S,D);return P.forEach((V,Z)=>O.addColorStop(Z/(P.length-1),V)),O},p=(f,E,R,S)=>{for(let D of[.235,.765]){let P=D*R;for(let[O,V,Z]of[[-15,30,"rgba(25,26,44,.5)"],[-9,18,"#3b4157"],[-5,9,"#aeb9c8"],[-3,4,"#eef6ff"]])f.fillStyle=Z,f.fillRect(P+O,0,V,S);E.fillStyle=c,E.fillRect(P-15,0,30,S)}};u("road0",512,512,(f,E,R,S,D)=>{f.fillStyle="#7f7f93",f.fillRect(0,0,E,R);for(let P=0;P<16;P++)for(let O=-1;O<11;O++){let V=ee(-15,15),Z=E/10,tt=O*Z+P%2*Z/2;f.fillStyle=`rgb(${163+V},${158+V},${168+V*.8})`,f.beginPath(),f.roundRect(tt+2,P*32+2,Z-4,28,7),f.fill(),f.fillStyle="rgba(255,246,226,.25)",f.beginPath(),f.roundRect(tt+4,P*32+3,Z-9,8,5),f.fill(),f.fillStyle="rgba(50,44,84,.14)",f.beginPath(),f.roundRect(tt+4,P*32+21,Z-8,8,5),f.fill()}f.fillStyle="#8d8ea2";for(let P of[.235,.765])f.fillRect(P*E-26,0,52,R);p(f,D,E,R)},c);let m=(f,E,R)=>(S,D,P,O,V)=>{S.fillStyle=f,S.fillRect(0,0,D,P);for(let Z=0;Z<2600;Z++){let tt=te();S.fillStyle=E[Z%E.length],S.globalAlpha=.45+tt*.5,S.beginPath(),S.ellipse(te()*D,te()*P,ee(4,11),ee(3,8),te()*3,0,7),S.fill()}S.globalAlpha=1;for(let Z=0;Z<4;Z++){let tt=Z*128+34;S.fillStyle="rgba(20,18,44,.38)",S.beginPath(),S.roundRect(26,tt+8,D-52,62,8),S.fill(),S.fillStyle=y(S,0,tt,0,tt+56,R[0],R[1]),S.beginPath(),S.roundRect(28,tt,D-56,56,7),S.fill(),S.strokeStyle="rgba(50,22,18,.28)",S.lineWidth=2;for(let vt=0;vt<5;vt++)S.beginPath(),S.moveTo(34,tt+9+vt*10),S.bezierCurveTo(150,tt+4+vt*10,300,tt+15+vt*10,D-34,tt+8+vt*10),S.stroke();S.fillStyle="rgba(255,236,196,.35)",S.fillRect(34,tt+2,D-68,4);for(let vt of[.235,.765])S.fillStyle="#4a5068",S.fillRect(vt*D-32,tt+10,64,34)}p(S,V,D,P)};u("road1",512,512,m("#77808f",["#8f99a8","#a7afba","#6a7385","#b9bfc6"],["#a98063","#835a47"]),c),u("road2",512,512,m("#a97f52",["#bd935f","#93693f","#cba877","#7f9b45"],["#b5794a","#8a5535"]),c),u("road3",512,512,(f,E,R,S,D)=>{f.fillStyle="#8c7f86",f.fillRect(0,0,E,R),g(f,E,R,3800,.13,5);for(let P=0;P<5;P++)f.fillStyle="rgba(44,28,52,.1)",f.beginPath(),f.ellipse(te()*E,te()*R,ee(30,90),ee(20,60),te()*3,0,7),f.fill();f.fillStyle="rgba(40,26,50,.5)",f.fillRect(0,0,E,4),f.fillRect(0,256,E,4),f.fillStyle="rgba(255,225,200,.25)",f.fillRect(0,4,E,3),f.fillRect(0,260,E,3),f.fillStyle="#6a606d";for(let P of[.235,.765])f.fillRect(P*E-30,0,60,R);p(f,D,E,R)},c),u("road4",512,512,(f,E,R,S,D)=>{for(let P=0;P<8;P++){let O=ee(-11,11);f.fillStyle=`rgb(${226+O},${190+O},${143+O})`,f.fillRect(0,P*64,E,64),f.strokeStyle="rgba(146,92,52,.2)",f.lineWidth=2;for(let V=0;V<5;V++)f.beginPath(),f.moveTo(0,P*64+8+V*12),f.bezierCurveTo(160,P*64+ee(0,18)+V*11,340,P*64+ee(0,18)+V*11,E,P*64+8+V*12),f.stroke();f.fillStyle="rgba(112,66,48,.55)",f.fillRect(0,P*64,E,4),f.fillStyle="rgba(255,248,224,.5)",f.fillRect(0,P*64+4,E,4);for(let V of[18,E-22])f.fillStyle="#8b6650",f.beginPath(),f.arc(V,P*64+33,4,0,7),f.fill()}p(f,D,E,R)},c),u("road5",512,512,(f,E,R,S,D)=>{f.fillStyle="#4a4878",f.fillRect(0,0,E,R),g(f,E,R,4200,.1,4);for(let P=0;P<9;P++){let O=te()*E,V=te()*R,Z=f.createRadialGradient(O,V,4,O,V,100),tt=["rgba(255,84,190,.20)","rgba(66,224,255,.18)","rgba(140,110,255,.2)"][P%3];Z.addColorStop(0,tt),Z.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=Z,f.fillRect(0,0,E,R)}p(f,D,E,R);for(let P of[6,E-12])S(P,40,6,180,"#7df3ff",h),S(P,296,6,180,"#ff8ae2",h)},c),u("pave",256,256,(f,E,R)=>{f.fillStyle="#c9c3c9",f.fillRect(0,0,E,R);for(let S=0;S<4;S++)for(let D=0;D<4;D++){let P=ee(-9,7);f.fillStyle=`rgb(${242+P},${236+P},${230+P})`,f.beginPath(),f.roundRect(D*64+2,S*64+2,60,60,5),f.fill(),f.fillStyle="rgba(255,255,255,.55)",f.fillRect(D*64+5,S*64+4,53,3)}g(f,E,R,500,.05)}),u("grass",256,256,(f,E,R)=>{f.fillStyle="#d8dcc8",f.fillRect(0,0,E,R);for(let S=0;S<1500;S++){let D=te()*E,P=te()*R;f.strokeStyle=["rgba(255,255,220,.5)","rgba(120,140,110,.36)","rgba(255,250,190,.3)"][S%3],f.lineWidth=2,f.beginPath(),f.moveTo(D,P),f.lineTo(D+ee(-4,4),P-ee(5,13)),f.stroke()}}),u("water",256,256,(f,E,R)=>{f.fillStyle="#dfe9ef",f.fillRect(0,0,E,R);for(let S=0;S<40;S++){f.strokeStyle=S%3?"rgba(255,255,255,.75)":"rgba(70,120,170,.2)",f.lineWidth=ee(2,5);let D=ee(-30,E),P=te()*R,O=ee(24,70);f.beginPath(),f.moveTo(D,P),f.quadraticCurveTo(D+O/2,P-ee(4,12),D+O,P),f.stroke()}}),u("brick",256,256,(f,E,R)=>{f.fillStyle="#d3c6c1",f.fillRect(0,0,E,R);for(let S=0;S<12;S++)for(let D=-1;D<6;D++){let P=ee(-22,10);f.fillStyle=`rgb(${240+P},${236+P},${234+P})`;let O=E/5;f.fillRect(D*O+S%2*O/2+2,S*R/12+2,O-4,R/12-4),f.fillStyle="rgba(255,255,255,.3)",f.fillRect(D*O+S%2*O/2+2,S*R/12+2,O-4,3)}}),u("plank",256,256,(f,E,R)=>{for(let S=0;S<6;S++){let D=ee(-14,8),P=R/6;f.fillStyle=`rgb(${242+D},${236+D},${230+D})`,f.fillRect(0,S*P,E,P),f.strokeStyle="rgba(90,50,40,.16)",f.lineWidth=2;for(let O=0;O<3;O++)f.beginPath(),f.moveTo(0,S*P+10+O*12),f.bezierCurveTo(80,S*P+ee(0,40),170,S*P+ee(0,40),E,S*P+10+O*12),f.stroke();f.fillStyle="rgba(70,36,40,.45)",f.fillRect(0,S*P,E,4),f.fillStyle="rgba(255,255,255,.5)",f.fillRect(0,S*P+4,E,3)}}),u("corr",256,256,(f,E,R)=>{for(let S=0;S<8;S++)f.fillStyle=y(f,S*32,0,S*32+32,0,"#b9b5c0","#ffffff","#f2f0f2","#a9a4b2"),f.fillRect(S*32,0,33,R);f.fillStyle="rgba(40,30,60,.28)",f.fillRect(0,0,E,7),f.fillRect(0,R-7,E,7),g(f,E,R,160,.07,6)}),u("roof",256,256,(f,E,R)=>{f.fillStyle="#a79ba3",f.fillRect(0,0,E,R);for(let S=7;S>=0;S--)for(let D=-1;D<8;D++){let P=ee(-18,8),O=36.6;f.fillStyle=y(f,0,S*32,0,S*32+36,`rgb(${222+P},${214+P},${214+P})`,`rgb(${252+P*.3},${250+P*.3},${246+P*.3})`),f.beginPath(),f.roundRect(D*O+S%2*O/2+1,S*32-8,O-3,38,[0,0,15,15]),f.fill()}}),u("leaf",256,256,(f,E,R)=>{f.fillStyle="#c6ccc2",f.fillRect(0,0,E,R);for(let S=0;S<900;S++){let D=te()*E,P=te()*R;f.fillStyle=S<350?"rgba(66,92,98,.3)":S%3?"rgba(255,255,226,.55)":"rgba(236,246,190,.7)";for(let[O,V]of[[0,0],[E,0],[-E,0],[0,R],[0,-R]])f.save(),f.translate(D+O,P+V),f.rotate(S),f.beginPath(),f.ellipse(0,0,10,5,0,0,7),f.fill(),f.restore()}});let v=(f,E,R,S,D,P,O,V=h)=>{f.save(),f.beginPath(),E.beginPath();for(let Z of[f,E])O?Z.roundRect(R,S,D,P,[D/2,D/2,0,0]):Z.rect(R,S,D,P);f.fillStyle=y(f,R,S,R+D*.4,S+P,"#3f6f9f","#7fc4de","#bfeaf0"),f.fill(),E.fillStyle=V,E.fill(),f.clip(),f.fillStyle="rgba(255,255,255,.34)",f.beginPath(),f.moveTo(R+D*.1,S+P),f.lineTo(R+D*.55,S),f.lineTo(R+D*.85,S),f.lineTo(R+D*.4,S+P),f.fill(),f.fillStyle="rgba(255,250,236,.55)",f.beginPath(),f.moveTo(R,S),f.quadraticCurveTo(R+D*.3,S+P*.5,R,S+P*.85),f.fill(),f.beginPath(),f.moveTo(R+D,S),f.quadraticCurveTo(R+D*.7,S+P*.5,R+D,S+P*.85),f.fill(),f.restore()},A=(f,E,R)=>{f.fillStyle="#fbf7f4",f.fillRect(0,0,E,R),g(f,E,R,260,.035,6)};u("winA",256,256,(f,E,R,S,D)=>{A(f,E,R),f.fillStyle="rgba(40,26,70,.2)",f.fillRect(58,40,150,182),S(66,34,124,178,"#fffdf6",c),v(f,D,78,46,100,154),S(124,46,8,154,"#fffdf6",c),S(78,104,100,7,"#fffdf6",c);for(let P of[24,190]){S(P,36,42,172,"#39777c",c);for(let O=0;O<13;O++)S(P+5,43+O*12.4,32,5,"#2a5b64"),S(P+5,48+O*12.4,32,3,"#67a5a5")}S(54,210,150,13,"#fffdf6",c),f.fillStyle="rgba(40,26,70,.25)",f.fillRect(54,223,150,7);for(let P=0;P<24;P++){f.fillStyle=["#ff5d78","#ffd050","#ff8fb4","#58a84b","#3f8f46"][P%5],D.fillStyle=c;let O=ee(64,192),V=ee(190,211);for(let Z of[f,D])Z.beginPath(),Z.arc(O,V,7,0,7),Z.fill()}}),u("winB",256,256,(f,E,R,S,D)=>{A(f,E,R),f.fillStyle="rgba(40,26,70,.18)",f.beginPath(),f.roundRect(58,26,150,230,[75,75,0,0]),f.fill(),f.fillStyle="#fffaf0",D.fillStyle=c;for(let P of[f,D])P.beginPath(),P.roundRect(58,18,140,238,[70,70,0,0]),P.fill();v(f,D,74,34,108,212,1),S(124,34,8,212,"#fffaf0",c),S(74,100,108,7,"#fffaf0",c),S(74,170,108,7,"#fffaf0",c),S(112,10,32,26,"#f3e6d2",c)}),u("winC",256,256,(f,E,R,S,D)=>{A(f,E,R),S(26,44,204,150,"#333a58",c);for(let P=0;P<3;P++)v(f,D,34+P*65,52,58,134);S(18,194,220,12,"#f6efe6",c),f.fillStyle="rgba(40,26,70,.22)",f.fillRect(18,206,220,7)}),u("winD",256,256,(f,E,R,S,D)=>{f.fillStyle="#d3c6c1",f.fillRect(0,0,E,R);for(let P=0;P<12;P++)for(let O=-1;O<6;O++){let V=ee(-22,10),Z=E/5;f.fillStyle=`rgb(${240+V},${236+V},${234+V})`,f.fillRect(O*Z+P%2*Z/2+2,P*R/12+2,Z-4,R/12-4)}D.fillStyle=c,f.fillStyle="#4b3a4c";for(let P of[f,D])P.beginPath(),P.roundRect(40,28,176,204,[88,88,0,0]),P.fill();v(f,D,50,38,156,188,1);for(let P=1;P<4;P++)S(50+P*39-3,38,6,188,"#4b3a4c",c);for(let P=0;P<4;P++)S(50,80+P*40,156,6,"#4b3a4c",c);S(34,226,188,14,"#e8ccae",c)}),u("winN",256,256,(f,E,R,S,D)=>{f.fillStyle="#f2f0fa",f.fillRect(0,0,E,R);for(let P=0;P<4;P++)for(let O=0;O<4;O++){let V=te();if(S(O*64+9,P*64+12,46,40,"#1d1c46",c),V<.62){let Z=["#ffd88a","#8beaff","#ff9be0","#ffe9b8"][Math.floor(te()*4)];S(O*64+12,P*64+15,40,34,Z,h),f.fillStyle="rgba(60,30,80,.3)",f.fillRect(O*64+12,P*64+15+ee(0,14),40,3),te()<.5&&f.fillRect(O*64+20,P*64+30,12,19)}else S(O*64+12,P*64+15,40,34,"#37407c",c)}});let M=(f,E,R)=>(S,D,P,O,V)=>{O(0,0,D,P,f,c),S.fillStyle="rgba(255,255,255,.16)",S.fillRect(0,0,D,5);let Z=(tt,vt,J,rt)=>{S.fillStyle=y(S,0,vt,0,vt+rt,E[0],E[1]),S.fillRect(tt,vt,J,rt),V.fillStyle=h,V.fillRect(tt,vt,J,rt);for(let pt of[.25,.75]){let At=S.createRadialGradient(tt+J*pt,vt,2,tt+J*pt,vt+8,60);At.addColorStop(0,"rgba(255,252,220,.95)"),At.addColorStop(1,"rgba(255,240,190,0)"),S.fillStyle=At,S.fillRect(tt,vt,J,70)}};Z(12,18,142,178),R(S,12,18,142,178),S.fillStyle="rgba(255,255,255,.2)",S.beginPath(),S.moveTo(30,196),S.lineTo(84,18),S.lineTo(112,18),S.lineTo(58,196),S.fill(),O(12,196,142,7,"#fff6e2",c),S.fillStyle="rgba(0,0,0,.16)",S.fillRect(22,214,122,30),Z(172,18,70,150),S.fillStyle="rgba(60,34,54,.35)",S.fillRect(190,70,30,98),S.fillStyle="rgba(255,255,255,.25)",S.fillRect(180,24,12,138),O(206,16,5,226,f),O(172,168,70,78,f),S.fillStyle="rgba(0,0,0,.18)",S.fillRect(180,176,54,60),O(226,140,7,34,"#ffd873",c)},I=(f,E,R,S,D,P)=>{for(let O=0;O<3;O++){let V=R+58+O*52;f.fillStyle="#8c5638",f.fillRect(E,V,S,7),f.fillStyle="rgba(60,20,20,.25)",f.fillRect(E,V+7,S,7);for(let Z=0;Z<6;Z++)P(f,E+13+Z*23,V,O,Z)}},T=(f,E,R,S,D)=>{f.fillStyle=D,f.beginPath(),f.arc(E,R,S,0,7),f.fill()};u("shop0",256,256,M("#b64a36",["#ffe7ae","#f3b76b"],(f,...E)=>I(f,...E,(R,S,D,P,O)=>{R.fillStyle=["#c9773a","#e0a055","#b8622e"][(O+P)%3],R.beginPath(),R.ellipse(S,D-9,11,9,0,0,7),R.fill(),R.strokeStyle="#ffdf9e",R.lineWidth=2;for(let V of[-4,1,6])R.beginPath(),R.moveTo(S+V-2,D-14),R.lineTo(S+V+1,D-7),R.stroke()}))),u("shop1",256,256,M("#2c7f74",["#dff5da","#a5d9a4"],(f,...E)=>I(f,...E,(R,S,D,P,O)=>{R.fillStyle="#c96f48",R.fillRect(S-7,D-11,14,11);for(let V=0;V<5;V++)T(R,S+Math.cos(V*1.3)*8,D-19+Math.sin(V*1.3)*6,6,["#ff5f86","#ffd24f","#b673e8","#ff914d"][(O+P)%4]);T(R,S,D-19,4,"#fff4b0")}))),u("shop2",256,256,M("#2d4a86",["#ffe9c0","#e7b183"],(f,...E)=>I(f,...E,(R,S,D,P,O)=>{for(let V=0;V<3;V++){R.fillStyle=["#e5484f","#3f8ed0","#f2b838","#58a86a","#8c5cc4"][(O*3+V+P)%5];let Z=23+(O*7+V*5)%11;R.fillRect(S-10+V*7,D-Z,6,Z)}}))),u("shop3",256,256,M("#7c4467",["#ffeccb","#ffb58f"],(f,E,R,S,D)=>{I(f,E,R,S,D*.3,(P,O,V,Z,tt)=>{Z>1||(P.fillStyle=["#fffaf0","#ffd2dc","#bfe8ef"][(tt+Z)%3],P.fillRect(O-7,V-14,13,14),T(P,O+8,V-8,4,"#fff"))}),f.fillStyle="#70402f",f.fillRect(E,R+132,S,46);for(let P=0;P<4;P++)T(f,E+22+P*34,R+124,11,["#ff8ca6","#8b5638","#ffdf8a","#9fd6b4"][P]),T(f,E+22+P*34,R+114,5,"#fff")})),u("shop4",256,256,M("#39337d",["#fb9fe5","#6f5cf0"],(f,E,R,S,D)=>{for(let P=0;P<3;P++)f.fillStyle=["#2b2564","#4a2270","#203c77"][P],f.fillRect(E+8+P*45,R+50,38,128),f.fillStyle=["#70f7ff","#fff27a","#ff7ac8"][P],f.fillRect(E+13+P*45,R+66,28,32),T(f,E+20+P*45,R+116,4,"#ff5c7d"),T(f,E+33+P*45,R+116,4,"#7dffb2")}));let _=(f,E,R,S,D=256,P=64,O="C",V=!1)=>u(f,D,P,(Z,tt,vt,J,rt)=>{Z.fillStyle=R,Z.fillRect(0,0,tt,vt),Z.strokeStyle=S,Z.globalAlpha=.8,Z.lineWidth=3,Z.strokeRect(6,6,tt-12,vt-12),Z.globalAlpha=1;let pt=vt*.66;Z.font=`italic 900 ${pt}px C, sans-serif`;let At=Z.measureText(E).width;At>tt*.84&&(pt*=tt*.84/At),Z.font=`italic 900 ${pt}px C, sans-serif`,Z.textAlign="center",Z.textBaseline="middle",V&&(Z.shadowColor=S,Z.shadowBlur=14),Z.fillStyle=S,Z.fillText(E,tt/2,vt/2+pt*.05),V&&(rt.fillStyle=h,rt.fillRect(0,0,tt,vt))},c);[["s0","FIRIN","#8f2f28","#ffe9b8"],["s1","ÇİÇEKÇİ","#1c5f58","#fff3cf"],["s2","KİTAPÇI","#1e3568","#ffe08a"],["s3","PASTANE","#5b2c4d","#ffd6df"],["s4","ATARİ","#171446","#6ff4ff"],["s5","OTEL","#1f3b55","#ffd873"],["s6","MANAV","#c9562b","#fff4d6"],["s7","KAFE","#176f7c","#fff4d6"]].forEach(f=>_(...f,256,64,"C",f[0]==="s4")),[["n0","NEON","#1a1146","#ff7fd8"],["n1","TAVŞAN","#101c4a","#77f6ff"],["n2","HAVUÇ","#2a0f45","#ffc15e"],["n3","GECE 7/24","#0e2246","#9dffb9"]].forEach(f=>_(...f,256,64,"C",!0)),["GÜNEŞ MEYDANI","MERKEZ GARI","ÇAM VADİSİ","DÖKÜMHANE","MAVİ RIHTIM","NEON BULVARI"].forEach((f,E)=>_("g"+E,f,["#d9482f","#1f5f86","#2f6b3c","#4a3040","#0f7f96","#26125a"][E],E===5?"#8df4ff":"#fff6dc",512,96,"C",E===5)),u("white",16,16,()=>{}),u("glow",16,16,()=>{},h),u("glass",128,128,(f,E,R,S,D)=>{f.fillStyle=y(f,0,0,40,R,"#274a70","#5fa4c6","#a9e2ec"),f.fillRect(0,0,E,R),f.fillStyle="rgba(255,255,255,.4)",f.beginPath(),f.moveTo(14,R),f.lineTo(62,0),f.lineTo(92,0),f.lineTo(44,R),f.fill(),f.fillStyle="rgba(255,255,255,.2)",f.beginPath(),f.moveTo(58,R),f.lineTo(106,0),f.lineTo(114,0),f.lineTo(66,R),f.fill()},c),u("awn",128,128,(f,E,R,S)=>{for(let D=0;D<4;D++)S(D*32+16,0,16,R,"#fffaf0",c);f.fillStyle=y(f,0,0,0,R,"rgba(255,255,255,.25)","rgba(60,20,60,.14)"),f.fillRect(0,0,E,R)}),u("haz",128,64,(f,E,R)=>{f.fillStyle="#ffc933",f.fillRect(0,0,E,R),f.fillStyle="#2b2b42";for(let S=-2;S<5;S++)f.beginPath(),f.moveTo(S*42,R),f.lineTo(S*42+R*.7,0),f.lineTo(S*42+R*.7+21,0),f.lineTo(S*42+21,R),f.fill()},c),u("barr",256,64,(f,E,R)=>{f.fillStyle="#fff8ea",f.fillRect(0,0,E,R),f.fillStyle="#ef4136";for(let S=-2;S<8;S++)f.beginPath(),f.moveTo(S*52,R),f.lineTo(S*52+36,0),f.lineTo(S*52+62,0),f.lineTo(S*52+26,R),f.fill();f.fillStyle="rgba(255,255,255,.35)",f.fillRect(0,0,E,9),f.fillStyle="rgba(60,0,40,.18)",f.fillRect(0,R-10,E,10)},c),u("down",256,96,(f,E,R)=>{f.fillStyle=y(f,0,0,0,R,"#22c4c4","#0c8f9f"),f.fillRect(0,0,E,R),f.strokeStyle="#eaffff",f.lineWidth=5,f.strokeRect(8,8,E-16,R-16),f.lineWidth=12,f.lineCap=f.lineJoin="round";for(let S of[70,128,186])f.beginPath(),f.moveTo(S-18,35),f.lineTo(S,57),f.lineTo(S+18,35),f.stroke()},c),u("crate",256,256,(f,E,R)=>{f.fillStyle="#a56a3b",f.fillRect(0,0,E,R);for(let S=0;S<5;S++)f.fillStyle=["#c98a4f","#bd7d45","#d2955a","#c28349","#cb8c52"][S],f.fillRect(S*51+2,0,48,R);f.strokeStyle="#8a5330",f.lineWidth=46,f.beginPath(),f.moveTo(20,R-20),f.lineTo(E-20,20),f.stroke(),f.strokeStyle="#e0a869",f.lineWidth=36,f.stroke(),f.strokeStyle="#8a5330",f.lineWidth=42,f.strokeRect(17,17,E-34,R-34),f.strokeStyle="#e9b376",f.lineWidth=32,f.strokeRect(17,17,E-34,R-34);for(let S of[18,E-18])for(let D of[18,R-18])T(f,S,D,6,"#6a4634")},c),u("face",256,256,(f,E,R,S)=>{f.fillStyle="#fff",f.fillRect(0,0,E,R),S(18,18,220,118,"#22304f",c),f.fillStyle=y(f,0,24,90,130,"#31557e","#7cc0d8"),f.fillRect(25,25,206,104),f.fillStyle="rgba(255,255,255,.35)",f.beginPath(),f.moveTo(50,129),f.lineTo(110,25),f.lineTo(150,25),f.lineTo(90,129),f.fill(),S(122,18,10,118,"#22304f"),S(62,2,132,15,"#1a2036",c),f.fillStyle="#ffd25a",f.font="italic 900 15px C, sans-serif",f.textAlign="center",f.fillText("MERKEZ 07",128,15),S(0,152,E,12,"#fff6dd",c),S(20,176,46,34,"#26304c",c),S(190,176,46,34,"#26304c",c),S(25,181,36,24,"#fff6c4",h),S(195,181,36,24,"#fff6c4",h),S(84,178,88,38,"#26304c",c);for(let D=0;D<4;D++)S(90,183+D*8,76,3,"#7c8aa6");S(0,224,E,32,"#2b3350",c)}),u("tside",256,256,(f,E,R,S,D)=>{f.fillStyle="#fff",f.fillRect(0,0,E,R),S(0,40,E,96,"#22304f",c);for(let P=0;P<3;P++)v(f,D,8+P*84,48,72,80,0);S(0,150,E,12,"#fff6dd",c),S(0,214,E,42,"#2b3350",c),f.fillStyle="rgba(0,0,0,.14)",f.fillRect(0,0,4,R)});let C=(f,E)=>u(f,256,160,E,h);C("ad0",(f,E,R)=>{f.fillStyle=y(f,0,0,E,R,"#ffb53a","#ff6a3d"),f.fillRect(0,0,E,R),f.fillStyle="rgba(255,255,255,.18)";for(let S=0;S<12;S++)f.beginPath(),f.moveTo(190,90),f.arc(190,90,260,S*.5236,S*.5236+.26),f.fill();f.save(),f.translate(196,88),f.rotate(.5),f.fillStyle="#ff7a1c",f.beginPath(),f.moveTo(-24,-30),f.quadraticCurveTo(0,-46,24,-30),f.lineTo(0,62),f.fill(),f.fillStyle="#55b648";for(let S of[-.5,0,.5])f.save(),f.translate(0,-36),f.rotate(S),f.beginPath(),f.ellipse(0,-15,7,19,0,0,7),f.fill(),f.restore();f.restore(),f.fillStyle="#fff",f.font="italic 900 50px C, sans-serif",f.fillText("TAZE",20,74),f.fillText("HAVUÇ!",20,124)}),C("ad1",(f,E,R)=>{f.fillStyle=y(f,0,0,E,R,"#2a1c78","#d23c9c"),f.fillRect(0,0,E,R);for(let S=0;S<40;S++)T(f,te()*E,te()*R,te()*2,"#fff");T(f,200,58,34,"#ffe69a"),T(f,212,50,30,"#7a2b8c"),f.fillStyle="#fff",f.font="italic 900 46px C, sans-serif",f.fillText("GECE",20,82),f.fillText("KOŞUSU",20,130)}),C("ad2",(f,E,R)=>{f.fillStyle=y(f,0,0,0,R,"#4fd0e8","#1b86c4"),f.fillRect(0,0,E,R),T(f,206,44,24,"#ffe27a");for(let S=0;S<3;S++){f.fillStyle=["#2fa4d6","#1c7fbd","#125f9c"][S],f.beginPath(),f.moveTo(0,R);for(let D=0;D<=E;D+=8)f.lineTo(D,98+S*18+Math.sin(D*.05+S*2)*7);f.lineTo(E,R),f.fill()}f.fillStyle="#fff",f.font="italic 900 42px C, sans-serif",f.fillText("MAVİ",20,54),f.fillText("TATİL",20,94)}),u("clock",128,128,(f,E,R)=>{f.fillStyle="#2b3350",f.fillRect(0,0,E,R),T(f,64,64,60,"#ffd873"),T(f,64,64,51,"#fffaf0"),f.strokeStyle="#26304c",f.lineCap="round",f.lineWidth=4;for(let S=0;S<12;S++)f.beginPath(),f.moveTo(64+40*Math.cos(S*.5236),64+40*Math.sin(S*.5236)),f.lineTo(64+46*Math.cos(S*.5236),64+46*Math.sin(S*.5236)),f.stroke();f.lineWidth=7,f.beginPath(),f.moveTo(64,34),f.lineTo(64,64),f.lineTo(86,74),f.stroke()},c),["M34 22v40a30 30 0 0 0 60 0V22H76v40a12 12 0 0 1-24 0V22z","M64 14 24 58h24v50h32V58h24z","M64 14 24 30v34q4 32 40 48 36-16 40-48V30z","","M26 26l36 38-36 38h22l36-38-36-38zm38 0 36 38-36 38h18l36-38-36-38z"].forEach((f,E)=>u("p"+E,128,128,(R,S,D)=>{let P="#"+[16732296,4913325,3787519,16760617,11045119][E].toString(16);R.fillStyle=P,R.fillRect(0,0,S,D),R.fillStyle="rgba(255,255,255,.28)",R.fillRect(0,0,S,46),R.fillStyle="#fff",R.shadowColor="rgba(20,10,60,.5)",R.shadowOffsetY=5,f?R.fill(new Path2D(f)):(R.font="italic 900 84px C, sans-serif",R.textAlign="center",R.fillText("×2",62,95))},c)),d.sort((f,E)=>Math.max(E[1],E[2])-Math.max(f[1],f[2])||E[2]-f[2]).forEach(f=>x(...f));let F=n.getImageData(0,0,Rn,Hn).data,N=s.getImageData(0,0,Rn,Hn).data,z=new Uint8Array(Rn*Hn*4);for(let f=0;f<Hn;f++)for(let E=0;E<Rn;E++){let R=(f*Rn+E)*4,S=((Hn-1-f)*Rn+E)*4;z[S]=F[R],z[S+1]=F[R+1],z[S+2]=F[R+2],z[S+3]=128+(N[R]>>1)-(N[R+1]>>1)}let G=new vi(z,Rn,Hn,Ke,Ve);return G.magFilter=Le,G.minFilter=ri,G.generateMipmaps=!0,G.anisotropy=Math.min(4,i),G.needsUpdate=!0,G}function Sc(){let n=document.createElement("canvas");n.width=1024,n.height=256*5;let s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,1024,256*5),s.globalCompositeOperation="lighter";let r=(d,u)=>{s.save(),s.beginPath(),s.rect(0,d*256,1024,256),s.clip(),s.translate(0,d*256),u(),s.restore()},a=(d,u,x,g,y)=>{for(let p=0;p<u;p++){let m=ee(26,70),v=p*1024/u+ee(-8,8),A=ee(x,g);s.globalCompositeOperation="source-over",s.globalCompositeOperation="lighten",s.fillStyle=d,s.fillRect(v,256-A,m,A);let M=te();if(M<.3?s.fillRect(v+m*.25,256-A-16,m*.5,17):M<.5?(s.beginPath(),s.moveTo(v,256-A),s.lineTo(v+m/2,256-A-26),s.lineTo(v+m,256-A),s.fill()):M<.62&&s.fillRect(v+m/2-2,256-A-34,4,36),y)for(let I=v+6;I<v+m-6;I+=9)for(let T=256-A+8;T<248;T+=12)te()<.5&&(s.fillStyle="#00f",s.globalCompositeOperation="lighter",s.fillRect(I,T,4,6),s.globalCompositeOperation="lighten")}},o=(d,u,x,g,y,p)=>{s.globalCompositeOperation="lighten",s.fillStyle=d,s.beginPath(),s.moveTo(0,256);for(let m=0;m<=1024;m+=4){let v=m/1024*Math.PI*2,A=Math.sin(v*g+y)*.5+Math.sin(v*(g*2)+y*2)*.3+Math.sin(v*g*5)*.08;p&&(A=1-Math.abs(Math.sin(v*g/2+y))*1.5+Math.sin(v*g*3)*.14),s.lineTo(m,256-u-x*A)}s.lineTo(1024,256),s.fill()};r(0,()=>{a("#0f0",18,110,190),a("#f00",22,50,120)}),r(1,()=>{o("#0f0",120,70,7,1,1),o("#f00",62,26,3,2);for(let d=0;d<70;d++){s.fillStyle="#f00";let u=te()*1024,x=ee(24,46);s.beginPath(),s.moveTo(u-9,196),s.lineTo(u,190-x),s.lineTo(u+9,196),s.fill()}}),r(2,()=>{a("#0f0",14,60,110);for(let d=0;d<9;d++){let u=d*114+ee(0,50);s.fillStyle="#0f0",s.fillRect(u,256-ee(150,215),16,220)}a("#f00",17,40,80);for(let d=0;d<7;d++){let u=d*150+40;s.fillStyle="#f00",s.beginPath(),s.moveTo(u,256),s.lineTo(u+12,126),s.lineTo(u+48,126),s.lineTo(u+60,256),s.fill()}}),r(3,()=>{o("#0f0",74,34,2,.5),o("#f00",34,16,3,2.4)}),r(4,()=>{a("#0f0",20,120,215,1),a("#f00",24,60,135,1)});let l=s.getImageData(0,0,1024,256*5).data,c=new Uint8Array(1024*256*5*4);for(let d=0;d<256*5;d++)c.set(l.subarray(d*1024*4,(d+1)*1024*4),(256*5-1-d)*1024*4);let h=new vi(c,1024,256*5,Ke,Ve);return h.magFilter=h.minFilter=Le,h.wrapS=1e3,h.needsUpdate=!0,h}var _r,Rn,Hn,Ne,Wu,te,ee,No=jo(()=>{xr();_r={},Rn=2048,Hn=3072,Ne=8,Wu=7,te=()=>(Wu=Wu*16807%2147483647)/2147483647,ee=(i,t)=>i+te()*(t-i)});xr();xr();function yc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new we;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,x=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),x++}if(x!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let x=i[u].index;for(let g=0;g<x.count;++g)d.push(x.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Hu(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let x=[];for(let y=0;y<a[h].length;++y)x.push(a[h][y][u]);let g=Hu(x);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Hu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Je:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ge(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,x=h.count;u<x;u++)for(let g=0;g<e;g++){let y=h.getComponent(u,g);o.setComponent(u+d,g,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var cx=new Float64Array(1),Ay=new Int32Array(cx.buffer);No();xr();No();var bc=[.48,.72,.5];{let i=Math.hypot(...bc);for(let t=0;t<3;t++)bc[t]/=i}var Ji=i=>i<0?0:i>1?1:i,Do=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],qu=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Yu=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],vr=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Xt=(i,t,e)=>{let n=s=>Math.round((i>>s&255)*(1-e)+(t>>s&255)*e)<<s;return n(16)|n(8)|n(0)},hx={},$i=class{constructor(t=!0){this.baked=t,this.p=[],this.n=[],this.uv=[],this.c=[],this.s=[],this.i=[],this.m=1,this.o=[0,0,0],this.sh=1,this.sway=0,this.gl=0,this.dp=[],this.dc=[],this.di=[]}at(t,e,n,s=1){return this.o=[t,e,n],this.m=s,this}v(t,e,n,s,r,a,o,l){let c=this.p.length/3,h=this.m;this.p.push(t[0]*h+this.o[0],t[1]+this.o[1],t[2]+this.o[2]);let d=[e[0]*h,e[1],e[2]];this.n.push(...d),this.uv.push(n,s),this.c.push(r>>16&255,r>>8&255,r&255,this.gl*255);let u=Ji(Yu(d,bc)*1.45)*l,x=a*(.86+.14*d[1]);return this.s.push(u*255,Ji(x)*255,Ji(o)*255,0),c}quad(t,e,n,s,r,a={}){let o=_r[a.t||"white"],l=qu(Do(e,t),Do(s,t));l[0]**2+l[1]**2+l[2]**2<1e-9&&(l=qu(Do(n,e),Do(t,e))),l=vr(l);let c=!1;a.out&&Yu(l,a.out)<0&&(l=l.map(T=>-T),c=!0);let[h,d,u,x]=o;if(a.uv){let[T,_,C,F]=a.uv,N=u-h,z=x-d;[h,d,u,x]=[h+N*T,d+z*_,h+N*C,d+z*F]}this.m<0!=!!a.fu&&([h,u]=[u,h]);let g=a.ao??1,y=Array.isArray(g)?g:[g,g,g,g],p=a.sw??this.sway,m=Array.isArray(p)?p:[p,p,p,p],v=a.sh??this.sh,A=a.n||[l,l,l,l],M=a.tt||[r,r,r,r],I=[this.v(t,A[0],h,d,M[0],y[0],m[0],v),this.v(e,A[1],u,d,M[1],y[1],m[1],v),this.v(n,A[2],u,x,M[2],y[2],m[2],v),this.v(s,A[3],h,x,M[3],y[3],m[3],v)];return c!==this.m<0?this.i.push(I[0],I[2],I[1],I[0],I[3],I[2]):this.i.push(I[0],I[1],I[2],I[0],I[2],I[3]),this}box(t,e,n,s,r,a,o,l={}){let c=t-s/2,h=t+s/2,d=e+r,u=n-a/2,x=n+a/2,g=l.ao??(e<.3&&r>.5?.72:.95),y=[g,g,1,1],p=l.t,m=!this.baked||l.all,v=a>4.2?Math.ceil(a/3.5):1;this.quad([c,e,x],[h,e,x],[h,d,x],[c,d,x],o,{t:l.tz||p,ao:y,sw:l.sw});for(let A=0;A<v;A++){let M=u+a*A/v,I=u+a*(A+1)/v;this.quad([c,e,M],[c,e,I],[c,d,I],[c,d,M],o,{t:p,ao:y,sw:l.sw}),m&&this.quad([h,e,I],[h,e,M],[h,d,M],[h,d,I],o,{t:p,ao:y,sw:l.sw}),this.quad([c,d,I],[h,d,I],[h,d,M],[c,d,M],l.top??o,{t:l.tt2||p,sw:l.sw}),(e>2.6||l.bot)&&this.quad([c,e,I],[h,e,I],[h,e,M],[c,e,M],o,{ao:.55,out:[0,-1,0],sw:l.sw})}return m&&this.quad([h,e,u],[c,e,u],[c,d,u],[h,d,u],o,{t:p,ao:y}),this}rbox(t,e,n,s,r,a,o,l,c={}){let h=[s/2,r/2,a/2],d=[t,e+r/2,n],u=h.map(m=>m-o),x=(m,v,A,M)=>[d[0]+m*(M===0?h[0]:u[0]),d[1]+v*(M===1?h[1]:u[1]),d[2]+A*(M===2?h[2]:u[2])],g=[[1,0,0],[0,1,0],[0,0,1]],y=a>4?Math.ceil(a/3):1;for(let m of[-1,1]){let v=[m,0,0],A=[0,m,0],M=[0,0,m];for(let I=0;I<y;I++){let T=-1+2*I/y,_=-1+2*(I+1)/y,C=e<.5?.74:1;this.quad(x(m,-1,m*_,0),x(m,-1,m*T,0),x(m,1,m*T,0),x(m,1,m*_,0),l,{t:c.tx||c.t,out:v,ao:[C,C,1,1]}),this.quad(x(-1,m,_,1),x(1,m,_,1),x(1,m,T,1),x(-1,m,T,1),m>0?c.top??l:l,{t:m>0?c.ty||c.t:0,out:A,ao:m>0?1:.5})}this.quad(x(-m,-1,m,2),x(m,-1,m,2),x(m,1,m,2),x(-m,1,m,2),c.fc??l,{t:c.tz||c.t,out:M,ao:[e<.5?.76:1,e<.5?.76:1,1,1]})}let p=(m,v)=>{let A=3-m-v;for(let M of[-1,1])for(let I of[-1,1]){let T=(F,N)=>{let z=[0,0,0];return z[m]=M,z[v]=I,z[A]=F,x(...z,N)},_=g[m].map(F=>F*M),C=g[v].map(F=>F*I);this.quad(T(-1,m),T(1,m),T(1,v),T(-1,v),c.edge??l,{out:_.map((F,N)=>F+C[N]),n:[_,_,C,C]})}};p(0,1),p(0,2),p(1,2);for(let m of[-1,1])for(let v of[-1,1])for(let A of[-1,1])this.quad(x(m,v,A,0),x(m,v,A,1),x(m,v,A,2),x(m,v,A,2),c.edge??l,{out:[m,v,A],n:[[m,0,0],[0,v,0],[0,0,A],[0,0,A]]});return this}cyl(t,e,n,s,r,a,o={}){let l=o.seg||8,c=o.r2??s,h=o.ao??(e<.2?.72:.95),d=y=>y/l*Math.PI*2+(o.rot||0),u=o.ax||"y",x=(y,p,m)=>{let v=Math.cos(y)*p,A=Math.sin(y)*p;return u==="y"?[t+v,e+m,n+A]:u==="x"?[t+m,e+A,n+v]:[t+v,e+A,n+m]},g=y=>{let p=Math.cos(y),m=Math.sin(y),v=(s-c)/(r||1);return vr(u==="y"?[p,v,m]:u==="x"?[v,m,p]:[p,m,v])};for(let y=0;y<l;y++){let p=d(y),m=d(y+1),v=g(p),A=g(m);this.baked&&u==="y"&&v[2]+A[2]<-.9||this.quad(x(m,s,0),x(p,s,0),x(p,c,r),x(m,c,r),a,{t:o.t,out:g((p+m)/2),n:[A,v,v,A],ao:[h,h,1,1],uv:o.t?[y/l,0,(y+1)/l,1]:0,sw:o.sw!=null?[o.sw0||0,o.sw0||0,o.sw,o.sw]:void 0});let M=u==="y"?[0,1,0]:u==="x"?[1,0,0]:[0,0,1];if(c>.01&&o.cap!==0&&this.quad(x(p,c,r),x(m,c,r),x((p+m)/2,0,r),x((p+m)/2,0,r),o.top??a,{out:M,n:[M,M,M,M],sw:o.sw}),o.bot){let I=M.map(T=>-T);this.quad(x(p,s,0),x(m,s,0),x((p+m)/2,0,0),x((p+m)/2,0,0),o.top??a,{out:I,n:[I,I,I,I]})}}return this}ball(t,e,n,s,r,a,o,l={}){let c=l.d??1,h=hx[c]||=new tr(1,c),d=h.attributes.position,u=l.lo??Xt(o,1849948,.45),x=l.hi??o,g=l.nz||0,y=_r[l.t||"white"];for(let p=0;p<d.count;p+=3){let m=[0,1,2].map(A=>{let M=[d.getX(p+A),d.getY(p+A),d.getZ(p+A)],I=1+g*(Math.sin(M[0]*5.1+t*3)*Math.cos(M[1]*4.7+n)+Math.sin(M[2]*6.3+e*2))*.5;return{a:M,p:[t+M[0]*s*I,e+M[1]*r*I,n+M[2]*a*I]}});if(this.baked&&!l.all&&m.every(A=>A.a[2]<-.45))continue;let v=m.map(A=>{let M=vr([A.a[0]/s,A.a[1]/r,A.a[2]/a]),I=Ji(A.a[1]*.62+.5),T=Xt(u,x,I),_=Math.abs(.5+A.a[0]*.42+A.a[1]*.05),C=Math.abs(.5+A.a[1]*.42);return this.v(A.p,M,y[0]+(y[2]-y[0])*Ji(_),y[1]+(y[3]-y[1])*Ji(C),T,l.ao??.72+.28*I,l.sw??this.sway,l.sh??this.sh)});this.m<0?this.i.push(v[0],v[2],v[1]):this.i.push(...v)}return this}prism(t,e,n,s,r={}){let a=t.length,o=0,l=0;t.forEach(([g,y])=>{l+=g/a,o+=y/a});let c=t.map(([g,y])=>{let p=Math.hypot(g-l,y-o);return[g+(l-g)/p*n*1.3,y+(o-y)/p*n*1.3]}),h=r.x||0,d=r.taper||0,u=g=>e-d*Ji((g-(r.y0||0))/(r.yh||1)),x=t.map((g,y)=>{let p=t[(y+a-1)%a],m=t[(y+1)%a],v=vr([0,m[0]-p[0],-(m[1]-p[1])]);return v[1]*(g[1]-o)+v[2]*(g[0]-l)<0&&(v=v.map(A=>-A)),v});for(let g=0;g<a;g++){let y=(g+1)%a,[p,m]=t[g],[v,A]=t[y],M=vr([0,v-p,-(A-m)]);M[1]*((m+A)/2-o)+M[2]*((p+v)/2-l)<0&&(M=M.map(F=>-F));let I=r.smooth?[x[g],x[g],x[y],x[y]]:[M,M,M,M],T=r.e?.[g]||{},_=u(m)-n,C=u(A)-n;this.quad([h-_,m,p],[h+_,m,p],[h+C,A,v],[h-C,A,v],T.c??s,{t:T.t,out:M,n:I,ao:m<.3&&A<.3?.5:1});for(let F of[-1,1])this.quad([h+F*_,m,p],[h+F*C,A,v],[h+F*u(c[y][1]),c[y][1],c[y][0]],[h+F*u(c[g][1]),c[g][1],c[g][0]],s,{out:[F,M[1],M[2]],n:[I[0],I[2],[F,0,0],[F,0,0]]})}for(let g of[-1,1])for(let y=1;y<a-1;y++){let p=[c[0],c[y],c[y+1]].map(([m,v])=>[h+g*u(v),v,m]);this.quad(p[0],p[1],p[2],p[2],r.cap??s,{out:[g,0,0],ao:.94})}return this}dec(t,e,n,s,r,a,o){let l=this.dp.length/3,c=this.m;for(let[h,d,u]of[[t,s,0],[e,s,1],[e,n,2],[t,n,3]])this.dp.push(h*c+this.o[0],r,d+this.o[2]),this.dc.push(a>>16&255,a>>8&255,a&255,(Array.isArray(o)?o[u]:o)*255);return c<0?this.di.push(l,l+2,l+1,l,l+3,l+2):this.di.push(l,l+1,l+2,l,l+2,l+3),this}blob(t,e,n,s,r=.03,a=.36,o=1776458){let l=this.dp.length/3,c=10,h=this.m;this.dp.push(t*h+this.o[0],r,e+this.o[2]),this.dc.push(o>>16&255,o>>8&255,o&255,a*255);for(let d=0;d<c;d++){let u=d/c*6.2832;this.dp.push((t+Math.cos(u)*n)*h+this.o[0],r,e+Math.sin(u)*s+this.o[2]),this.dc.push(o>>16&255,o>>8&255,o&255,0);let x=l+1+(d+1)%c,g=l+1+d;h<0?this.di.push(l,g,x):this.di.push(l,x,g)}return this}geo(){let t=new we,e=(s,r,a,o,l)=>t.setAttribute(s,new ge(new o(r),a,l));e("position",this.p,3,Float32Array),e("uv",this.uv,2,Float32Array),e("aC",this.c,4,Uint8Array,!0),this.baked?e("aS",this.s,4,Uint8Array,!0):e("normal",this.n.map(s=>Math.round(Math.max(-1,Math.min(1,s))*127)),3,Int8Array,!0),this.baked||e("aS",this.s,4,Uint8Array,!0);let n=this.p.length/3;return t.setIndex(new ge(new(n>65535?Uint32Array:Uint16Array)(this.i),1)),t}decal(){if(!this.dp.length)return null;let t=new we;return t.setAttribute("position",new ge(new Float32Array(this.dp),3)),t.setAttribute("aC",new ge(new Uint8Array(this.dc),4,!0)),t.setIndex(this.di),t}};var Go=24,ci=3,Oo=1,Bo=()=>(Oo=Oo*48271%2147483647)/2147483647,ne=(i,t)=>i+Bo()*(t-i),Cn=i=>i[Math.floor(Bo()*i.length)],Ct=16777215,je=16774111,xe=2831960,Ki=16764762,Ku=11036991,yr=7619888;var oi=15288380,wc=2074024,Ac=6713999,Me=(i,t,e,n,s,r,a,o)=>i.quad([t,s,-n],[t,s,-e],[t,r,-e],[t,r,-n],a,o),Oe=(i,t,e,n,s,r,a,o)=>i.quad([t,s,-n],[e,s,-n],[e,r,-n],[t,r,-n],a,o),Xn=(i,t,e,n,s,r,a,o)=>i.quad([t,r,-n],[e,r,-n],[e,r,-s],[t,r,-s],a,o),Ri=(i,t,e,n,s,r,a=3,o={})=>{let l=Math.max(1,Math.round((e-t)/a)),c=Math.round(Go/a);for(let h=0;h<l;h++)for(let d=0;d<c;d++)Xn(i,t+(e-t)*h/l,t+(e-t)*(h+1)/l,d*a,(d+1)*a,n,s,{t:r,...o})};function Rs(i,t,e=Ct){for(let n=-1;n<=1;n++)for(let s=0;s<8;s++)Xn(i,n*3.07-1.535,n*3.07+1.535,s*3,s*3+3,0,e,{t:"road"+t})}function ju(i,t,e,n=.2){for(let s=0;s<8;s++)i.box(4.83,-.05,-(s*3+1.5),.46,n+.05,3,s%2?t:e,{ao:.8})}var ux=[[5616978,12905576],[4171880,11069048],[7650630,14872168]];function Mr(i,t,e,n=3.1,s=1,r=Cn(ux)){let a=-e;i.cyl(t,0,a,.2*s,n,9066040,{r2:.13*s,seg:7,t:"plank",sw:.12,cap:0});for(let[h,d]of[[.5,.9],[2.5,1],[4.4,.8]])i.cyl(t,n*.72,a,.1*s,n*.3,9066040,{r2:.05,seg:5,cap:0});let o=Xt(r[0],1727080,.3),l=ne(0,6),c={t:"leaf",lo:o,nz:.16,sw:.3,d:2};i.ball(t,n+.75*s,a,1.5*s,1.25*s,1.45*s,r[0],{...c,hi:Xt(...r,.55)});for(let h=0;h<4;h++){let d=l+h*1.57;i.ball(t+Math.cos(d)*.95*s,n+(.5+.28*(h%2))*s,a+Math.sin(d)*.9*s,.88*s,.78*s,.88*s,r[0],{...c,d:1,hi:Xt(...r,.5+.25*(h%2))})}i.ball(t-.25*s,n+1.6*s,a+.2*s,.98*s,.78*s,.95*s,r[1],{...c,lo:Xt(...r,.2),hi:r[1]}),i.blob(t-.9,a-.6,2.2*s,1.9*s,.235,.34)}function Vo(i,t,e,n,s=5219666,r=.2){for(let a=0;a<3;a++)i.ball(t+ne(-.3,.3)*n,r+.34*n,-e+(a-1)*.62*n,.58*n,.5*n,.58*n,s,{t:"leaf",hi:Xt(s,14086010,.5),lo:Xt(s,1392469,.45),nz:.2,sw:.12});for(let a=0;a<7;a++){let o=ne(0,6.28);i.ball(t+Math.cos(o)*.5*n,r+ne(.5,.85)*n,-e+Math.sin(o)*1*n,.1,.1,.1,Cn([16740241,16767055,16777215,16752578]),{d:0,lo:15160448,sw:.16})}}function Ec(i,t,e,n=2.3,s=14186586){i.box(t,.2,-e,.95,.62,n,s,{top:7029812,t:"plank"}),i.box(t,.74,-e,1.06,.12,n+.1,Xt(s,Ct,.35)),Vo(i,t,e,.82,Cn([5219666,6467658,4168294]),.72),i.blob(t,-e,.95,n*.72,.225,.4)}function zo(i,t,e,n=3099238,s=!1){let r=-e;i.cyl(t,.2,r,.2,.5,n,{r2:.13,seg:8}),i.cyl(t,.7,r,.075,3.9,n,{r2:.055,seg:6}),i.cyl(t,2.1,r,.11,.14,Ki,{seg:6}),i.box(t-.45,4.5,r,1,.08,.08,n),i.cyl(t-.88,4.05,r,.24,.42,Ct,{r2:.17,seg:8,t:"glow",ao:1}),i.cyl(t-.88,4.46,r,.3,.18,n,{r2:.05,seg:8}),i.ball(t-.52,3.72,r,.34,.28,.34,5810251,{t:"leaf",hi:12574832,sw:.2});for(let a=0;a<5;a++)i.ball(t-.52+Math.cos(a*1.3)*.28,3.78+.1*(a%2),r+Math.sin(a*1.3)*.28,.1,.1,.1,a%2?16740241:16767055,{d:0,sw:.2});i.blob(t,r,.55,.5,.225,.4)}function Rc(i,t,e,n=Ku){let s=-e;for(let r of[-.8,.8])i.box(t,.2,s+r,.6,.42,.12,xe),i.box(t+.3,.6,s+r,.09,.6,.1,xe);for(let r=0;r<3;r++)i.box(t-.22+r*.22,.62,s,.18,.07,2.1,n,{top:Xt(n,Ct,.25)});for(let r=0;r<2;r++)i.box(t+.28,.86+r*.25,s,.07,.18,2.1,n);i.blob(t,s,.8,1.5,.225,.38)}function ko(i,t,e,n){let s=-e;i.cyl(t,.2,s,.05,2.35,Ct,{seg:5});for(let r=0;r<8;r++){let a=r*.7854+.39,o=a+.7854,l=(h,d,u)=>[t+Math.cos(h)*d,u,s+Math.sin(h)*d],c=r%2?Ct:n;i.quad(l(a,1.25,2.15),l(o,1.25,2.15),[t,2.75,s],[t,2.75,s],c,{out:[Math.cos(a+.39)*.5,.8,Math.sin(a+.39)*.5],sw:[.1,.1,0,0]}),i.quad(l(a,1.25,1.96),l(o,1.25,1.96),l(o,1.25,2.15),l(a,1.25,2.15),c,{out:[Math.cos(a+.39),0,Math.sin(a+.39)],sw:.1,ao:.9})}i.cyl(t,.93,s,.5,.07,Ct,{seg:10});for(let r of[-.85,.85])i.cyl(t,.2,s+r,.26,.5,n,{seg:7,top:Xt(n,Ct,.4)});i.ball(t-.1,1.1,s,.09,.11,.09,16747100,{d:0}),i.blob(t-.3,s,1.5,1.4,.225,.34)}function qn(i,t,e,n=.2){let s=-e,r=Cn([[15770458,16773336,"cat"],[10119754,15254426,"bear"],[12172496,16052986,"cat"],[16177576,16774882,"bun"],[7175078,14147314,"bear"]]),a=Cn([4165328,15291499,15906872,3844223,9198788]),o={sw:.1};i.cyl(t-.14,n,s,.11,.3,xe,{seg:6}),i.cyl(t+.14,n,s,.11,.3,xe,{seg:6}),i.ball(t,n+.62,s,.36,.44,.3,a,{d:2,...o}),i.ball(t,n+1.28,s,.44,.4,.38,r[0],{d:2,lo:Xt(r[0],4202560,.18),...o}),i.ball(t-.16,n+1.18,s+.3,.2,.15,.12,r[1],o),i.ball(t-.16,n+1.24,s+.42,.05,.04,.04,3809328,o);for(let l of[-.3,.06])i.ball(t+l,n+1.36,s+.345,.055,.075,.04,2366e3,o);for(let l of[-.27,.27])r[2]==="bun"?i.ball(t+l*.7,n+1.9,s,.11,.36,.08,r[0],o):r[2]==="cat"?i.cyl(t+l,n+1.55,s,.15,.28,r[0],{r2:.01,seg:4,...o}):i.ball(t+l*1.15,n+1.6,s,.15,.15,.1,r[0],o);i.ball(t+.36,n+.7,s+.06,.1,.26,.1,a,o),i.ball(t-.46,n+1.02,s+.06,.1,.27,.1,a,{sw:.32}),i.ball(t-.5,n+1.3,s+.06,.11,.11,.11,r[0],{sw:.42}),i.blob(t,s,.6,.5,n+.03,.42)}function Qu(i,t,e=8.9,n=[oi,Ki,wc,Ct,16744360]){let a=o=>{let l=o/18*2-1;return[l*8.3,e-1.25*(1-l*l)]};for(let o=0;o<18;o++){let l=a(o),c=a(o+1),h=-t;i.quad([l[0],l[1]-.02,h],[c[0],c[1]-.02,h],[c[0],c[1]+.02,h],[l[0],l[1]+.02,h],xe,{sw:.12});let d=[(l[0]+c[0])/2,(l[1]+c[1])/2-.44];i.quad([d[0],d[1],h+.01],[c[0]-.06,c[1],h+.01],[l[0]+.06,l[1],h+.01],[l[0]+.06,l[1],h+.01],n[o%n.length],{out:[0,0,1],sw:[.6,.12,.12,.12]})}}function tf(i,t,e,n,s,r){let l=Math.max(1,Math.round((n-e)/2));for(let c=0;c<l;c++){let h=e+(n-e)*c/l,d=e+(n-e)*(c+1)/l;i.quad([t-1.45,s-.42,-d],[t-1.45,s-.42,-h],[t,s+.42*.6,-h],[t,s+.42*.6,-d],r,{t:"awn",out:[-.4,.9,0]}),i.quad([t-1.45,s-.42-.3,-d],[t-1.45,s-.42-.3,-h],[t-1.45,s-.42,-h],[t-1.45,s-.42,-d],r,{t:"awn",out:[-1,0,0],ao:.94,sw:[.1,.1,0,0]})}i.quad([t-1.45,s-.42,-e],[t,s-.42,-e],[t,s+.42*.6,-e],[t,s+.42*.6,-e],r,{out:[0,0,1]})}var fx=[15028799,3120516,3960772,15231640,8016598],dx=[["s0"],["s1"],["s2"],["s3","s7"],["s4"]];function Wn(i,t,e,n,s,r,a={}){let o=a.x??8.5,l=7,c=Math.round(e/4),h=e/c,d=3.05,u=a.noshop?0:3.75,x=u+n*d,g=a.trim??je,y=-(t+e/2);if(!a.noshop){for(let A=0;A<c;A++){let M=t+A*h,I=a.shops?a.shops[A%a.shops.length]:Math.floor(Bo()*4);Me(i,o,M,M+h,.2,u-.35,Ct,{t:"shop"+I,ao:[.85,.85,.94,.94]}),tf(i,o,M+.18,M+h-.18,u-.5,fx[I]),Me(i,o-.1,M+.5,M+h-.5,u-.18,u+.62,Ct,{t:Cn(dx[I])}),i.box(o-.02,u-.24,-(M+h/2),.14,.92,h-.8,Xt(g,xe,.5))}for(let A=0;A<=c;A++)i.box(o-.02,.2,-(t+A*h),.3,u-.3,.34,g)}for(let A=0;A<n;A++)for(let M=0;M<c;M++){let I=t+M*h,T=u+A*d;if(Me(i,o,I,I+h,T,T+d,r,{t:s,ao:A===0?[.88,.88,1,1]:1}),a.balc&&(M+A)%2===0){i.box(o-.45,T+.28,-(I+h/2),.95,.13,h*.66,g);for(let _=0;_<7;_++)i.box(o-.88,T+.4,-(I+h*.2+_*h*.1),.05,.66,.05,xe);i.box(o-.88,T+1.04,-(I+h/2),.09,.07,h*.66,xe);for(let _=0;_<3;_++)i.ball(o-.92,T+1.02,-(I+h*.3+_*h*.2),.24,.2,.34,5810251,{t:"leaf",hi:_%2?16744351:16765018,sw:.1})}}i.box(o-.06,u+.62,y,.34,.16,e,g),n>1&&i.box(o-.03,u+d-.07,y,.24,.13,e,g);for(let A=0;A<2;A++){Oe(i,o+A*l/2,o+(A+1)*l/2,t,u,u+d,Xt(r,Ct,.08),{t:s});for(let M=1;M<n;M++)Oe(i,o+A*l/2,o+(A+1)*l/2,t,u+M*d,u+(M+1)*d,r,{t:s})}Oe(i,o,o+l,t,0,u,Xt(r,6965858,.28),{t:"brick",ao:[.72,.72,1,1]}),i.box(o+l/2-.25,x,y,l+.5,.34,e+.3,g,{});let p=a.roof??Math.floor(Bo()*3),m=a.rc??Cn([13787210,5992352,11883082,5081738]),v=x+.34;if(p===0){for(let M=0;M<c;M++){let I=t+M*h,T=I+h;i.quad([o-.25,v,-T],[o-.25,v,-I],[o+1.5,v+2.1,-I],[o+1.5,v+2.1,-T],m,{t:"roof"}),i.box(o+.35,v+.25,-(I+h/2),1.1,1.25,1.35,r),Me(i,o-.21,I+h/2-.5,I+h/2+.5,v+.38,v+1.38,Ct,{t:"glass"}),i.box(o+.3,v+1.5,-(I+h/2),1.5,.16,1.7,m)}i.quad([o-.25,v,-t],[o+l,v,-t],[o+l,v+2.1,-t],[o+1.5,v+2.1,-t],r,{t:"brick"}),Xn(i,o+1.5,o+l,t,t+e,v+2.1,m),i.box(o+2.4,v+1.6,-(t+1.3),.8,1.9,.8,11886926,{t:"brick"}),i.cyl(o+2.4,v+3.5,-(t+1.3),.18,.4,14256732,{seg:6})}else if(p===1){i.box(o-.05,v,y,.3,.62,e,g),i.box(o+l/2,v,-(t+.1),l,.62,.2,g),i.cyl(o+2,v+.9,y,1,1.7,11564620,{seg:10,t:"plank"}),i.cyl(o+2,v+2.6,y,1.15,.7,m,{r2:.05,seg:10});for(let[A,M]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])i.box(o+2+A,v,y+M,.12,.95,.12,xe);for(let A=0;A<3;A++)Vo(i,o+.7,t+2+A*(e-4)/2,.9,5219666,v)}else{let M=t+e/2;for(let I=0;I<2;I++);i.quad([o,v,-(t+e)],[o,v,-t],[o,v+2.5,-M],[o,v+2.5,-M],r,{out:[-1,0,0]}),i.quad([o-.35,v-.1,-t+.3],[o+l,v-.1,-t+.3],[o+l,v+2.5+.15,-M],[o-.35,v+2.5+.15,-M],m,{t:"roof",out:[0,.7,.7]}),i.quad([o-.35,v-.1,-(t+e)-.3],[o-.35,v+2.5+.15,-M],[o-.35,v+2.5-.1,-M],[o-.35,v-.35,-(t+e)-.3],g,{out:[-1,0,0]}),i.quad([o-.35,v-.35,-t+.3],[o-.35,v-.1,-t+.3],[o-.35,v+2.5+.15,-M],[o-.35,v+2.5-.1,-M],g,{out:[-1,0,0]}),i.cyl(o-.03,v+.8,-M,.52,.05,je,{seg:12,ax:"x",bot:1}),Me(i,o-.05,M-.36,M+.36,v+.44,v+1.16,Ct,{t:"glass"}),i.box(o+3,v+1.3,-(t+e*.25),.8,2,.8,11886926,{t:"brick"})}a.nosh||(i.m>0?i.dec(3.2,8.5,-(t+e),-t,.225,2040152,[0,.34,.34,0]):i.dec(7.2,8.5,-(t+e),-t,.225,2040152,[0,.3,.3,0])),a.sign&&px(i,o,t+e-.6,u+1.1,a.sign)}function px(i,t,e,n,s){i.box(t-.3,n+.35,-e,.6,.1,.1,xe),i.box(t-1.35,n,-e-.05,1.9,.84,.12,xe),Oe(i,t-2.25,t-.45,e-.03,n+.07,n+.77,Ct,{t:s})}var li=[-1,1];function mx(i,t){Rs(i,0);for(let e of li){i.at(0,0,0,e),ju(i,16183270,14866128),Ri(i,5.06,8.6,.2,e>0?15983567:16181206,"pave",2.4),Xn(i,8.6,60,0,24,.1,12179850);let n=e>0?[16761963,16751996,9425103,16769178]:[10408934,16758696,16767372,13231002];if(t===0)Wn(i,.3,11.6,e>0?2:3,e>0?"winA":"winB",n[0],{shops:e>0?[0,1,3]:[2,3,0],balc:e<0,roof:e>0?0:1}),Wn(i,12.1,11.6,e>0?3:2,"winA",n[1],{shops:e>0?[2,0,1]:[1,3,2],roof:e>0?1:2,sign:e>0?"s5":"s7"});else if(t===1)Wn(i,.3,7.6,3,"winB",n[2],{shops:[1,0],roof:2}),Wn(i,8.1,7.6,2,"winA",n[3],{shops:[3],roof:0,balc:1}),Wn(i,15.9,7.8,e>0?2:3,e>0?"winC":"winA",n[0],{shops:[2,1],roof:1,sign:"s6"});else if(e>0){Ri(i,8.6,26,.2,11132276,"grass",3);for(let s=0;s<5;s++)Mr(i,ne(10.5,13)+s%2*5,2.5+s*4.7,2.8,1.15);i.cyl(9.6,.2,-12,2,.5,je,{seg:16}),i.cyl(9.6,.62,-12,1.75,.06,6738670,{seg:16,t:"water"}),i.cyl(9.6,.6,-12,.3,1.1,je,{seg:8}),i.cyl(9.6,1.6,-12,.35,.24,je,{r2:.95,seg:12,top:9430005}),i.cyl(9.6,1.8,-12,.14,.7,13235967,{r2:.05,seg:6,sw:.3});for(let s=0;s<7;s++)i.ball(9.6+Math.cos(s*.9)*.85,1.7,-12+Math.sin(s*.9)*.85,.12,.4,.12,14220031,{d:1,sw:.1});i.blob(9.6,-12,2.8,2.6,.23,.3);for(let s of[3.5,20.5])Vo(i,8.9,s,1.1)}else Wn(i,.3,8,2,"winA",n[1],{shops:[3,0],roof:0,balc:1}),Wn(i,16,7.7,2,"winB",n[3],{shops:[1,2],roof:2}),i.box(10.5,0,-12.2,4,11,4,16769972,{t:"brick"}),i.box(10.5,3.6,-12.2,4.4,.35,4.4,je),i.box(10.5,8,-12.2,4.4,.3,4.4,je),i.box(10.5,11,-12.2,4.7,.5,4.7,je),i.cyl(10.5,11.5,-12.2,3.1,3.6,4165527,{r2:.1,seg:4,rot:.7854,t:"roof"}),i.ball(10.5,15.3,-12.2,.3,.3,.3,Ki),Me(i,8.44,10.8,13.6,8.35,10.9,Ct,{t:"clock"}),Oe(i,9.1,11.9,10.16,8.35,10.9,Ct,{t:"clock"}),Me(i,8.45,11.2,13.2,.2,3.2,16769972,{t:"winB"}),i.dec(7,8.5,-14.2,-10.2,.225,2040152,[0,.3,.3,0]);zo(i,5.5,1.5+e),Mr(i,6.05,6.2+e*.6,2.9,.86),Ec(i,5.75,10.1),zo(i,5.5,13.5+e),Mr(i,6.05,18.2+e*.5,2.8,.82),t!==1?Rc(i,5.9,15.6):ko(i,6.3,10.1+3,e>0?oi:wc),t===0&&ko(i,6.5,22,e>0?16757053:4165328),qn(i,7.2,3.4+t*3),t!==0&&qn(i,7.3,21.5)}i.at(0,0,0,1),t<2&&Qu(i,12)}function gx(i,t){Rs(i,1);for(let e of li){i.at(0,0,0,e),i.box(4.9,-.1,-12,.5,.97,24,12564157,{t:"brick"}),Ri(i,4.65,9.4,.9,15327202,"pave",2.4);for(let s=0;s<8;s++)i.box(5.1,.9,-(s*3+1.5),.3,.03,2.9,16763709);i.box(9.4,-.2,-12,.2,1.1,24,9208468),Xn(i,9.5,16,0,24,-.2,8225938);let n=e>0?[2920391,16757818,3778679][t]:[14701119,2795936,6970568][t];if(t===2&&e<0)for(let s=0;s<3;s++){i.box(12,0,-(4+s*7.5),2.2,1.5,5.6,9198140,{t:"plank",top:4864576});for(let r=0;r<6;r++)i.ball(12+ne(-.8,.8),1.5,-(4+s*7.5)+ne(-2.3,2.3),.7,.5,.7,[4208716,14725216,14049327][s],{nz:.5})}else for(let[s,r]of[[1,10.6],[12.3,10.6]]){for(let a=0;a<4;a++)Me(i,11,s+r*a/4,s+r*(a+1)/4,.3,3.7,n,{t:"tside",ao:[.8,.8,1,1]});Oe(i,11,14,s,.3,3.7,n,{t:"face"}),i.quad([11,3.7,-s-r],[11,3.7,-s],[11.6,4.15,-s],[11.6,4.15,-s-r],Xt(n,Ct,.45)),Xn(i,11.6,14,s,s+r,4.15,Xt(n,Ct,.6))}for(let s=0;s<6;s++){let r=s*4;Me(i,17,r,r+4,-.2,4.6,15179900,{t:"brick"}),Me(i,17,r,r+4,4.6,9,15179900,{t:"winD"})}i.box(16.9,9,-12,.5,.5,24,je),i.box(16.95,4.4,-12,.4,.3,24,je);for(let s of[4,16]){let r=-s;i.box(7.9,.9,r,.62,.6,.62,2379883),i.cyl(7.9,1.5,r,.2,5.2,3112338,{seg:8,r2:.16}),i.cyl(7.9,6.4,r,.2,.5,Ki,{r2:.42,seg:8});for(let a of[-1,1])for(let o=0;o<5;o++){let l=o*.314,c=l+.314,h=(d,u)=>[7.9+a*(1.9-Math.cos(d)*u),5.2+Math.sin(d)*u,r];i.quad(h(l,1.9),h(l,1.72),h(c,1.72),h(c,1.9),3112338,{out:[0,0,1]})}i.box(6.6,4.45,r,.06,1.1,.06,xe),i.cyl(6.6,4,r,.34,.42,2379883,{r2:.1,seg:8}),i.cyl(6.6,3.94,r,.3,.07,Ct,{seg:8,t:"glow",bot:1,top:16773312}),i.blob(7.9,r,.9,.8,.925,.4)}if(i.box(7.9,7.05,-12,.3,.34,24,3112338),i.box(6.9,7.35,-12,3.9,.12,24,14282480,{top:10801112}),t===0&&(Rc(ef(i,.7),6.6,9.5,14256970),i.o=[0,0,0]),t===1&&(i.box(7.9,.9,-10,1.7,2.3,3.2,wc),Me(i,7.03,8.6,11.4,1.9,3,Ct,{t:"shop3",uv:[.05,.25,.62,.92]}),tf(i,7.05,8.5,11.5,3.15,oi),Oe(i,7.1,8.7,8.38,3.2,3.9,Ct,{t:"s7"}),i.box(7.9,3.2,-10,1.7,.75,3.2,1535868)),t===2)for(let s=0;s<4;s++){let r=Cn([11888703,4159656,13193052,14262335]);i.box(6.9+ne(0,.9),.9,-(8.4+s*.95),.9,ne(.6,1.1),.7,r,{top:Xt(r,Ct,.25)})}for(let s=0;s<2;s++)qn(i,ne(6.2,7),[2+t,20-t*2][s],.9);Me(i,16.7,5,11,5,8.6,Ct,{t:"ad"+t%3})}i.at(0,0,0,1);for(let e of[4,16]){let n=-e,s=16,r=(a,o)=>{let l=Math.PI*(.12+.76*a/s);return[Math.cos(l)*o*1.05,4.6+Math.sin(l)*o*.72,n]};for(let a=0;a<s;a++){for(let[o,l]of[[10,.3],[9,.2]])i.quad(r(a+1,o),r(a,o),r(a,o+l),r(a+1,o+l),3116963,{out:[0,0,1]});i.quad(r(a+a%2,9.1),r(a+a%2,9.24),r(a+1-a%2,10.1),r(a+1-a%2,9.96),3842228,{out:[0,0,1]})}}{let e=n=>[Math.cos(n)*10.6,4.7+Math.sin(n)*7.2];for(let n of[.55,.95,2.19,2.59]){let[s,r]=e(n);i.box(s,r,-12,.2,.2,24,3116963,{all:1})}}t===0&&(i.box(0,6.1,-4,.1,5,.1,xe),i.box(0,5.2,-4,2,2,.4,2379883,{all:1}),Oe(i,-.9,.9,3.78,5.3,7.1,Ct,{t:"clock"}))}var ef=(i,t)=>(i.o=[0,t,0],i);function Zu(i,t,e,n=1,s=Cn([3841635,5025368,3247208])){let r=-e,a=i.py||0;i.cyl(t,a-.3,r,.24*n,1.6*n,8671800,{seg:6,cap:0});for(let o=0;o<4;o++){let l=(1.75-.38*o)*n,c=a+(1.05+o*1.02)*n,h=1.75*n,d=9,u=o*.5+t;for(let x=0;x<d;x++){let g=u+x/d*6.2832,y=u+(x+1)/d*6.2832,p=(g+y)/2,m=(I,T,_)=>[t+Math.cos(I)*T,_,r+Math.sin(I)*T];if(Math.sin(p)<-.55)continue;let v=Xt(s,1195858,.38),A=Xt(s,13167740,.28+.1*o),M=[Math.cos(p),.5,Math.sin(p)];i.quad(m(g,l*.8,c+.16*n),m(p,l*1.08,c-.12*n),[t,c+h,r],[t,c+h,r],s,{out:M,tt:[v,s,A,A],ao:[.75,.95,1,1],sw:[.12,.12,.04*o+.05,.04*o+.05],t:"leaf"}),i.quad(m(p,l*1.08,c-.12*n),m(y,l*.8,c+.16*n),[t,c+h,r],[t,c+h,r],s,{out:M,tt:[s,v,A,A],ao:[.95,.75,1,1],sw:[.12,.12,.04*o+.05,.04*o+.05],t:"leaf"})}}i.blob(t-.7,r-.4,2*n,1.8*n,a+.06,.34)}var Fo=(i,t,e,n,s=0,r=11052472)=>{i.ball(t,s+.25*n,-e,n,.72*n,n*.9,r,{d:1,nz:.45,lo:6973064,hi:14275796}),i.ball(t+.2*n,s+.72*n,-e,.6*n,.2*n,.55*n,8369490,{d:1,nz:.3})};function xx(i,t){Rs(i,2);for(let e of li){i.at(0,0,0,e);let n=9686878,s=t===1&&e>0,r=[[4.6,-.05],[5.4,.22],[7.6,.35],[10.5,1.1],[15,3],[24,6.2],[46,10]];for(let o=0;o<8;o++)for(let l=0;l<r.length-1;l++){let[c,h]=r[l],[d,u]=r[l+1];s&&(l===1?u=-.45:l===2?(h=-.5,u=-.5):l===3&&(h=-.5));let x=s&&l===2;i.quad([c,h,-o*3],[d,u,-o*3],[d,u,-o*3-3],[c,h,-o*3-3],x?5227488:Xt(n,5218136,l*.13),{t:x?"water":"grass",sw:0})}if(s)for(let o=1;o<5;o++){let[l,c]=r[o],[h,d]=r[o+1];i.quad([l,-.7,-23.98],[h,-.7,-23.98],[h,d+.02,-23.98],[l,c+.02,-23.98],o===2?11463414:10123868,{t:o===2?"water":"brick",out:[0,0,1]})}if(s)for(let o of[7.5,10.6,11.6])Fo(i,o,23.2,ne(.8,1.1),-.2);for(let o=0;o<9;o++)Zu(Object.assign(i,{py:2.2+o%3*1.5}),13.2+o%3*4+ne(-1,1),o*2.7+1,ne(.95,1.5));let a=t*1.7+(e>0?1:3.4);if(i.py=.3,!s)for(let o=0;o<3;o++)Zu(i,ne(8.5,9.9),a+o*7.7,ne(.9,1.15));if(i.py=0,t===0&&e>0){i.box(9.3+1.5,.3,-13,4.6,.5,6.4,11052472,{t:"brick"}),i.box(9.3+1.5,.8,-13,4,2.5,5.6,12614476,{t:"plank"}),Me(i,9.3-.53,13-2.2,13-.7,1.5,2.8,Ct,{t:"glass"}),Me(i,9.3-.53,14,13+2.2,1.4,2.8,Ct,{t:"glass"}),i.box(9.3-.55,.8,-13-.15,.1,2,1,8011564),Oe(i,9.3+.4,9.3+2,10.18,1.5,2.7,Ct,{t:"glass"}),i.quad([9.3-1.3,2.9,-13-3.3],[9.3-1.3,2.9,-13+3.3],[9.3+1.5,5.2,-13+3.3],[9.3+1.5,5.2,-13-3.3],13784383,{t:"roof"}),i.quad([9.3-.5,3.3,-13+2.8],[9.3+3.5,3.3,-13+2.8],[9.3+1.5,5,-13+2.8],[9.3+1.5,5,-13+2.8],14195299,{t:"plank",out:[0,0,1]}),i.box(9.3+2,4,-13-1.2,.8,2.2,.8,11052472,{t:"brick"});for(let h=0;h<3;h++)i.ball(9.3+2+h*.25,6.6+h*.8,-13-1.2,.35+h*.15,.3+h*.12,.35+h*.12,Ct,{sw:.5,lo:14673650});i.blob(9.3+1,-13,4,4.4,.42,.3),qn(i,7.6,9.5,.34),Ec(ef(i,.12),7.7,16.5,2.2,Ku),i.o=[0,0,0]}if(t===1&&e<0){for(let o=0;o<3;o++)Fo(i,8.6+ne(-.6,.8),4+o*7,ne(1,1.7),.4);for(let o=0;o<5;o++)i.cyl(ne(6.3,7.6),.3,-ne(1,23),.09,.34,je,{seg:5})}if(t===1&&e>0){for(let o=0;o<8;o++)Fo(i,o%2?7.5:10.6,o*3+1,ne(.35,.7),-.4);i.cyl(9,-.5,-12,2.4,.02,9428208,{seg:10})}if(t===2)if(e>0)for(let o=0;o<4;o++){let l=-(8+o*2.3),c=[Ki,8308966,16752508,Ct][o];i.box(8.1,.4,l,1,.3,1.1,yr),i.box(8.1,.7,l,.9,.7,1,c,{t:"plank"}),i.box(8.1,1.4,l,1,.16,1.1,9080741)}else{for(let[o,l]of[[0,.35],[1,.35],[2,.35],[.5,.98],[1.5,.98],[1,1.6]])i.cyl(8.3,l+.35,-(13.8+o*.72),.35,3,10249280,{seg:9,ax:"x",t:"plank"});Oe(i,8,8.01,13,0,.1,yr),i.cyl(7.2,.3,-9,.5,.55,10249280,{seg:9,top:15187334}),qn(i,7.3,20,.34)}for(let o=0;o<8;o++){let l=o*3+.7;i.box(5.75,.2,-l,.2,.95,.2,12154954,{t:"plank",top:14723956})}i.box(5.68,.5,-12,.09,.16,24,13208151),i.box(5.68,.86,-12,.09,.16,24,13208151);for(let o=0;o<16;o++){let l=ne(6.1,s?6.7:9),c=ne(.3,23.7),h=Cn([16740241,16767055,Ct,11565808,16751183]);i.box(l,.25,-c,.05,.34,.05,5810251,{sw:.1}),i.ball(l,.66,-c,.15,.11,.15,h,{d:0,lo:h,sw:.25})}for(let o=0;o<2;o++){let l=ne(6.3,6.8),c=ne(2,22);i.cyl(l,.25,-c,.11,.35,je,{seg:6}),i.ball(l,.62,-c,.36,.22,.36,oi,{lo:12070714});for(let h=0;h<4;h++)i.ball(l+Math.cos(h*1.6)*.2,.77,-c+Math.sin(h*1.6)*.2,.06,.04,.06,Ct,{d:0})}Vo(i,7.1,t*5+5,.85,4890453,.25)}if(i.at(0,0,0,1),t===2){for(let e of li)i.at(0,0,0,e),i.box(5.3,0,-12,.5,5.6,.5,11036991,{t:"plank"}),i.box(5.3,0,-14.4,.5,5.6,.5,11036991,{t:"plank"}),i.quad([5.3,4,-11.7],[5.5,3.7,-11.7],[3.6,5.6,-11.7],[3.3,5.6,-11.7],yr,{out:[0,0,1]});i.at(0,0,0,1),i.box(0,5.5,-13.2,22,.34,3.2,13208151,{t:"plank",all:1}),i.box(0,6.6,-11.8,22,.16,.16,12154954);for(let e=-8;e<=8;e++)i.box(e*1.3,5.8,-11.8,.13,.85,.13,12154954);i.dec(-4.6,4.6,-15,-11.4,.03,2040152,.24);for(let e=0;e<6;e++)i.ball(-9+e*3.6,5.5,-11.7,.5,.34,.3,5810251,{t:"leaf",hi:12574832,sw:.15})}}function Ju(i,t,e,n,s=16769999){for(let r=0;r<5;r++)i.ball(t+r*.7,e+r*1.05,n-r*.2,.7+r*.28,.6+r*.22,.7+r*.24,Xt(s,Ct,r*.12),{lo:12160933,sw:.5+r*.1,nz:.2})}function $u(i,t,e,n){i.cyl(t,e,-24,.34,24,n,{ax:"z",seg:9,cap:0});for(let s=0;s<5;s++)i.cyl(t,e,-(s*5+1.6),.45,.34,Xt(n,xe,.35),{ax:"z",seg:9})}function _x(i,t){Rs(i,3);for(let e of li){i.at(0,0,0,e);for(let a=0;a<8;a++)i.box(4.85,0,-(a*3+1.5),.5,.42,2.8,Ct,{t:"haz",top:a%2?16763187:3814984,tt2:"white"});Ri(i,5.1,9.2,.12,13480616,"pave",3),Xn(i,9.2,60,0,24,0,10254962);let n=e>0?14251098:14715490,s=(a,o,l)=>{let c=Math.round(o/4);for(let h=0;h<c;h++){let d=a+h*4,u=d+4;Me(i,9,d,u,.1,2.2,Xt(n,5909572,.25),{t:"brick",ao:[.7,.7,1,1]}),Me(i,9,d,u,2.2,l,n,{t:"winD"}),i.box(8.95,.1,-d,.35,l,.5,Xt(n,5909572,.2),{t:"brick"}),i.quad([8.8,l,-d],[16,l,-d],[16,l+2.4,-d-.9],[8.8,l+2.4,-d-.9],16767392,{t:"glass",out:[0,0,1]}),i.quad([8.8,l,-u],[16,l,-u],[16,l+2.4,-d-.9],[8.8,l+2.4,-d-.9],6968432,{t:"corr",out:[0,1,0]}),i.quad([8.8,l,-d],[8.8,l,-u],[8.8,l+2.4,-d-.9],[8.8,l+2.4,-d-.9],n,{out:[-1,0,0]})}Oe(i,9,16,a,.1,l,n,{t:"brick"}),i.box(8.9,l-.12,-(a+o/2),.4,.3,o,15256750)},r=(a,o,l)=>{i.cyl(a,0,-o,1.15,l,14251098,{r2:.78,seg:10,t:"brick"});for(let c of[.72,.84])i.cyl(a,l*c,-o,.93,.7,Ct,{r2:.9,seg:10});i.cyl(a,l,-o,.95,.5,4930124,{seg:10}),Ju(i,a,l+.9,-o)};if(t===0)s(0,24,5.4),r(12,8,14),e>0&&r(13.5,18,11);else if(t===1){for(let a=0;a<3;a++)for(let o=0;o<(a===1?3:2);o++){let l=Cn([3122076,15901498,14504772,4880576,9418056]);i.box(10.4,.12+o*2.55,-(4+a*8),2.7,2.5,7.2,l,{t:"corr",top:Xt(l,Ct,.2)})}if(i.blob(9.6,-12,2.4,13,.15,.3),e>0){for(let a of[3,21])i.box(8.5,0,-a,.5,10.5,.5,16758062),i.box(14.5,0,-a,.5,10.5,.5,16758062);i.box(11.5,10.3,-3,8,.7,.7,16758062),i.box(11.5,10.3,-21,8,.7,.7,16758062),i.box(8.5,10.9,-12,.7,.6,19,16758062),i.box(11.3,10.1,-11,2,1.2,2,14504772),i.cyl(11.3,7,-11,.05,3.2,xe,{seg:4})}else r(16,12,13)}else{s(0,8,4.8),s(16,8,4.8),i.cyl(11.6,0,-12,2.9,5,8022656,{r2:2.3,seg:12,t:"corr"}),i.cyl(11.6,5,-12,2.3,2.4,6970484,{r2:1.3,seg:12}),i.cyl(11.6,7.4,-12,1.2,1.8,9140880,{seg:10});for(let a of[1.2,3.8])i.cyl(11.6,a,-12,2.95,.3,16758062,{seg:12,r2:2.75});Me(i,8.72,11,13,.3,2.2,16752708,{t:"glow"}),i.box(8.74,.1,-12,.1,2.5,2.5,3944520),i.dec(5,8.7,-14,-10,.15,16752704,[0,.55,.55,0]),Ju(i,11.6,9.6,-12)}$u(i,8.1,.75,4825756),$u(i,8.15,4.9,14721596);for(let a of[3,11,19])i.box(8.1,0,-a,.16,4.6,.16,Ac);zo(i,5.9,t*3+2,5916e3);for(let a=0;a<3;a++){let o=[14504772,4170652,15901498][(a+t)%3],l=9+t*3+a*.95;i.cyl(6.2+a%2*.5,.12,-l,.42,1.1,o,{seg:10,top:Xt(o,xe,.3)}),i.cyl(6.2+a%2*.5,.62,-l,.44,.1,Xt(o,xe,.25),{seg:10,cap:0})}i.blob(6.3,-(10+t*3),1.1,1.9,.15,.42),i.box(6.4,.12,-(18-t*2),1.5,1.2,1.5,Ct,{t:"crate"}),i.box(6.3,1.32,-(18.1-t*2),1,.9,1,Ct,{t:"crate"}),i.blob(6.3,-(18-t*2),1.3,1.3,.15,.45),t===1&&qn(i,6.5,4.5,.12)}if(i.at(0,0,0,1),t!==1){let e=t?6.6:7.2;for(let n of li)i.at(0,0,0,n),i.box(5.6,0,-12,.45,e+1.2,.45,Ac),i.box(5.6,0,-12,.8,.5,.8,16758062);i.at(0,0,0,1),i.cyl(-11,e+.3,-12.2,.4,22,4825756,{ax:"x",seg:9}),i.cyl(-11,e+1.05,-12.1,.26,22,14504772,{ax:"x",seg:8}),i.box(0,e-.3,-12,11.4,.26,.5,Ac,{all:1});for(let n=-3;n<4;n++)i.cyl(n*3.1,e+.3,-12.2,.52,.3,3108210,{ax:"x",seg:9})}}function Tc(i,t,e,n=5){let s=-e,r=t,a=0;for(let o=0;o<5;o++){let l=t-.06*(o+1)**2;i.cyl((r+l)/2,a,s,.21-.018*o,n/5+.05,o%2?12158293:11039562,{r2:.17-.018*o,seg:7,cap:0}),r=l,a+=n/5}for(let o=0;o<9;o++){let l=o*.698+.2,c=Math.cos(l),h=Math.sin(l),d=2.35,u=null;for(let x=0;x<=4;x++){let g=x/4,y=r+c*d*g,p=s+h*d*g,m=a+.55*Math.sin(g*2.5)-1.25*g*g,v=.42*Math.sin(Math.PI*Math.min(1,g*.86+.12)),A=[[y-h*v,m-.12,p+c*v],[y,m+.1,p],[y+h*v,m-.12,p-c*v],g];if(u){let M=Xt(3119970,11919974,g);for(let I of[0,1])i.quad(u[I],u[I+1],A[I+1],A[I],M,{out:[0,1,0],sw:[u[3]*.5,u[3]*.5,g*.5,g*.5],ao:I?1:.86})}u=A}}for(let o=0;o<3;o++)i.ball(r+Math.cos(o*2)*.22,a-.15,s+Math.sin(o*2)*.22,.17,.19,.17,9066040);i.blob(r-.6,s-.3,2.2,1.8,.16,.3)}function Uo(i,t,e,n,s){let r=-e,a=-.85,o=i.o;i.o=[o[0],o[1],r],i.prism([[-2.1*n,a+.85*n],[-1.7*n,a],[1.5*n,a],[2.5*n,a+1.05*n]],.85*n,.16*n,s,{x:t}),i.o=o,i.box(t,a+.84*n,r+.1,1.45*n,.1,3.9*n,je),i.box(t,a+.93*n,r-.5*n,1*n,.6*n,1.3*n,Ct),i.cyl(t,a+.9*n,r+.35*n,.06*n,5.2*n,yr,{seg:5}),i.quad([t-.06,a+1.7*n,r+.2*n],[t-.06,a+5.8*n,r+.28*n],[t-.5,a+1.7*n,r-2*n],[t-.5,a+1.7*n,r-2*n],Ct,{out:[-1,0,.3],sw:[0,.1,.3,.3]}),i.quad([t-.06,a+1.5*n,r+.5*n],[t-.3,a+1.5*n,r+2.2*n],[t-.06,a+5*n,r+.45*n],[t-.06,a+5*n,r+.45*n],s,{out:[-1,0,.3],sw:[0,.3,.1,.1]})}function vx(i,t){Rs(i,4);for(let e of li)if(i.at(0,0,0,e),ju(i,16775920,5421263),e<0){Ri(i,5.06,7.4,.2,16244662,"pave",2.4),i.box(7.5,-1.2,-12,.3,1.5,24,14930621,{t:"brick"});for(let n=0;n<5;n++)for(let s=0;s<4;s++){let r=[6283484,3458008,2467536,2068420,1932982],a=7.6+n*n*2.4+n*3,o=7.6+(n+1)**2*2.4+(n+1)*3;Xn(i,a,o,s*6,s*6+6,-.85,r[n],{t:"water",tt:[r[n],r[Math.min(4,n+1)],r[Math.min(4,n+1)],r[n]]})}for(let n=0;n<8;n++){let s=n*3+.6;i.cyl(7.1,.2,-s,.07,.95,Ct,{seg:6}),i.ball(7.1,1.2,-s,.12,.12,.12,Ki)}for(let n of[.62,1.02])i.box(7.1,n,-12,.06,.06,24,16054780);if(t===0){Uo(i,13,7,1.15,oi),Uo(i,21,18,1.5,2912192),i.box(9.4,-.5,-15,3.6,.16,1.7,13208151,{t:"plank"});for(let n of[8.4,10.6])i.cyl(n,-1.3,-14.2,.13,1.6,yr,{seg:6})}if(t===1){for(let n=0;n<9;n++)Fo(i,22+Math.cos(n*.7)*3.1,12+Math.sin(n*.7)*3.1,ne(1,1.6),-1.1);i.cyl(22,-.4,-12,2.7,1,14274502,{seg:12});for(let n=0;n<5;n++)i.cyl(22,.6+n*1.9,-12,1.75-n*.14,1.9,n%2?Ct:oi,{r2:1.61-n*.14,seg:12,cap:0});i.cyl(22,10.1,-12,1.5,.3,xe,{seg:12}),i.cyl(22,10.4,-12,.8,1.3,16773296,{seg:10,t:"glow"}),i.cyl(22,11.7,-12,1.15,1.1,oi,{r2:.1,seg:12}),Uo(i,12.6,20,1,15901498)}t===2&&(i.box(13,-1,-9,3.4,1.4,12,14176319),i.box(13,.4,-9,3.1,.3,11.4,je),i.box(13,.7,-10,2.5,1.5,6.5,Ct),Me(i,11.72,7,13,1,1.9,Ct,{t:"glass"}),i.box(13,2.2,-10,2.9,.18,7,3121072),i.cyl(13,2.3,-10,.5,1.3,16758062,{seg:9}),i.ball(13,4,-10.4,.5,.4,.5,Ct,{sw:.4}),i.ball(13.5,4.8,-10.8,.7,.5,.7,Ct,{sw:.6}),Uo(i,25,20,1.4,3844223)),Tc(i,6.3,5+t,5.3),Tc(i,6.3,17+t,4.9),Rc(i,6.2,11);for(let n of[1.6,13.6,21.5])i.cyl(6.9,.2,-n,.2,.5,xe,{r2:.15,seg:7}),i.cyl(6.9,.68,-n,.25,.12,xe,{seg:7});i.cyl(7,.55,-8.6,.42,.14,oi,{ax:"x",seg:12,bot:1}),i.cyl(6.97,.55,-8.6,.2,.03,10477806,{ax:"x",seg:8,bot:1});for(let n=0;n<3;n++){let s=ne(9,18),r=ne(4,8),a=ne(2,22);i.quad([s-.6,r+.22,-a],[s,r,-a+.14],[s,r+.06,-a-.1],[s,r+.06,-a-.1],Ct,{out:[0,.3,1],sw:.9}),i.quad([s,r,-a+.14],[s+.6,r+.22,-a],[s,r+.06,-a-.1],[s,r+.06,-a-.1],Ct,{out:[0,.3,1],sw:.9})}qn(i,6.3,13.4+t)}else{Ri(i,5.06,8.6,.2,16244662,"pave",2.4),Xn(i,8.6,60,0,24,.1,14995358);let n=[16748410,8378064,16766839,16230080,10275056,16773336],s=t*2;Wn(i,.2,7.7,2+(t===1),"winA",n[s%6],{shops:[3,1],roof:2,rc:14838090,balc:1}),Wn(i,8.1,7.7,3-(t===1),"winB",n[(s+1)%6],{shops:[0,2],roof:1,rc:4167600}),Wn(i,16,7.7,2,"winA",n[(s+2)%6],{shops:[2,3],roof:0,rc:14838090,sign:t===0?"s5":"s7"}),ko(i,6.5,4+t,2074056),Tc(i,5.9,9.8+t,4.6),ko(i,6.5,14+t,16748380),Ec(i,5.8,18,2.2,4172228),i.box(6.2,.2,-21.5,1.3,.8,2,13208151,{t:"plank"});for(let r=0;r<8;r++)i.ball(6.2+(r%2?.3:-.3),1.1,-(20.7+(r>>1)*.5),.24,.22,.24,[16747068,15289420,16765775,9423183][r>>1]);qn(i,7.3,7.4),zo(i,5.5,1.2,3112858)}i.at(0,0,0,1),t===1&&Qu(i,10,8.7,[16777215,3126479,16748380])}function yx(i,t){Rs(i,5);let e=[4778751,16736198,16761165,10124287,7208880];for(let n of li){i.at(0,0,0,n),i.box(4.83,-.05,-12,.46,.25,24,5919648),i.box(4.63,.1,-12,.07,.09,24,n>0?e[1]:e[0],{t:"glow"}),i.dec(3,4.62,-24,0,.02,n>0?e[1]:e[0],[0,.5,.5,0]),Ri(i,5.06,8.6,.2,7631032,"pave",2.4),Xn(i,8.6,60,0,24,.1,2433104);let s=(a,o,l,c,h)=>{let d=Math.round(o/4),u=o/d,x=8.6,g=3.8+l*4;for(let y=0;y<d;y++){let p=a+y*u,m=(y+h+t)%2?4:3;Me(i,x,p,p+u,.2,3.5,Ct,{t:"shop"+m}),i.box(x-.6,3.45,-(p+u/2),1.2,.22,u-.3,2893152),i.box(x-1.2,3.42,-(p+u/2),.08,.28,u-.3,e[(y+h)%5],{t:"glow"}),Me(i,x-.12,p+.5,p+u-.5,3.75,4.6,Ct,{t:["s4","n3","n1","n2"][(y+h)%4]}),i.dec(5.1,8.5,-(p+u),-p,.22,m===4?16748520:16765066,[0,.42,.42,0]);for(let v=0;v<l;v++)Me(i,x,p,p+u,3.8+v*4,7.8+v*4,c,{t:"winN"})}for(let y=0;y<2;y++)for(let p=0;p<l;p++)Oe(i,x+y*3.6,x+y*3.6+3.6,a,3.8+p*4,7.8+p*4,c,{t:"winN"});Oe(i,x,x+7.2,a,0,3.8,3814520),i.box(x+3.4,g,-(a+o/2),7.4,.5,o,Xt(c,xe,.4));for(let y of[a+.1,a+o-.1])i.box(x-.06,3.8,-y,.1,l*4+.4,.1,e[h%5],{t:"glow"});i.box(x-.08,g+.2,-(a+o/2),.1,.12,o,e[(h+1)%5],{t:"glow"})},r=[9274592,11957976,7312104,13926592];if(t===0)s(.2,11.6,n>0?3:4,r[n>0?0:1],n>0?0:2),s(12.2,11.6,n>0?4:3,r[2],3);else if(t===1)s(.2,7.6,4,r[3],1),s(8.2,7.6,2,r[0],n>0?2:4),s(16.2,7.6,3,r[2],0),i.box(9.7,11.9,-12,.4,4.4,7,2893152),Me(i,9.45,8.9,15.1,12.2,16,Ct,{t:n>0?"ad1":"ad0"});else{s(.2,7.6,3,r[2],4),s(16.2,7.6,4,r[1],1),Ri(i,8.6,17,.2,6248616,"pave",2.8),i.cyl(10.8,.2,-12,2.2,.4,4866704,{seg:14}),i.cyl(10.8,.6,-12,1.9,.08,e[0],{seg:14,t:"glow"}),i.cyl(10.8,1,-12,.12,3.4,16748348,{r2:1.1,seg:10,t:"glow"});for(let a of[-.55,0,.55])i.ball(10.8+a*.9,5.2,-12,.28,1,.28,7208864,{t:"glow",lo:4185226,sw:.1});i.dec(6,8.8,-15,-9,.22,16752720,[0,.5,.5,0])}for(let[a,o]of[[7.7,n>0?"n1":"n0"],[20,n>0?"n2":"n3"]]){let c=ne(5,6.4);i.box(8.6-1.3,c,-a-.06,2.5,.9,.14,1182772),Oe(i,8.6-2.5,8.6-.1,a-.03,c+.07,c+.83,Ct,{t:o})}for(let a of[3.5,15.5])i.cyl(5.6,.2,-a,.07,4.4,3814520,{seg:6}),i.box(5,4.6,-a,1.3,.09,.12,3814520),i.box(4.8,4.5,-a,.9,.09,.2,a<9?e[0]:e[1],{t:"glow"}),i.blob(4.6,-a,2,2.2,.03,.42,a<9?e[0]:e[1]);Mr(i,6.3,9.5,2.5,.75,[11554728,16751320]),Mr(i,6.3,21.5,2.4,.72,[4875976,9426687]),i.box(6.2,.2,-12.6,.95,1.9,.9,14698108),Oe(i,5.8,6.6,12.13,.7,1.9,9434367,{t:"glow"}),qn(i,7.1,5+t*2),t!==2&&qn(i,7.2,18.4)}if(i.at(0,0,0,1),t===1)for(let n=0;n<2;n++){let s=6+n*12,r=14;for(let a=0;a<r;a++){let o=h=>{let d=h/r*2-1;return[d*8.5,8.8-1.1*(1-d*d)]},l=o(a),c=o(a+1);i.quad([l[0],l[1],-s],[c[0],c[1],-s],[c[0],c[1]+.04,-s],[l[0],l[1]+.04,-s],2893152),i.ball(c[0],c[1]-.3,-s,.27,.24,.27,e[(a+n)%5],{t:"glow",lo:e[(a+n)%5],sw:.25})}}if(t===0){i.box(0,8.2,-12,30,.7,1.4,5327008,{all:1}),i.box(0,8.14,-11.28,30,.1,.06,e[0],{t:"glow"}),i.box(-3,8.95,-12,9,1.9,1.9,15329023,{all:1});for(let n=0;n<4;n++)Oe(i,-7+n*2.1,-5.2+n*2.1,11.02,9.5,10.4,11465983,{t:"glow"})}}function nf(i){let t=new $i(!0);Oo=99+i;let e=[16757322,3112338,11036991,6968432,16774886,2893152][i],n=[oi,Ki,5810251,16758062,3123656,4778751][i];for(let s of li)t.at(0,0,0,s),t.box(5.35,0,-.4,1,.9,1,Xt(e,xe,.35)),t.box(5.35,.9,-.4,.66,5.5,.66,e,{t:i===2?"plank":i===3?"brick":0}),t.box(5.35,6.4,-.4,.95,.35,.95,n,{t:i===5?"glow":0}),t.ball(5.35,7.1,-.4,.42,.42,.42,i===5?16736198:n,{t:i===5?"glow":0,d:2}),t.quad([5,4.6,-.1],[5,4.95,-.1],[3.9,5.5,-.1],[3.6,5.5,-.1],Xt(e,xe,.2),{out:[0,0,1]}),t.blob(5.35,-.4,1.2,1.1,.24,.4);return t.at(0,0,0,1),t.box(0,5.35,-.4,10.2,1.75,.4,Xt(e,xe,.3),{all:1}),Oe(t,-4.6,4.6,.17,5.45,7,Ct,{t:"g"+i}),t.box(0,7.1,-.4,10.6,.22,.6,n,{t:i===5?"glow":0,all:1}),t}var Mx=[mx,gx,xx,_x,vx,yx];function sf(i,t){let e=new $i(!0);return Oo=1e3+i*131+t*17,Mx[i](e,t),e}var We=16777215,Cs=2831184,Sr=16774877,Sx=16762936,rf=15679798,bx=[15748663,3120856,16760878,4042874];function Ax(i,t,e,n){for(let s of[-1,1])for(let r of[-1,1])i.cyl(s*t-.12,n,r*e,n,.24,2303546,{ax:"x",seg:14,bot:1,top:3224908}),i.cyl(s*(t+.005)-.13,n,r*e,n*.58,.26,14673648,{ax:"x",seg:10,bot:1})}function Cc(i){let t=new $i(!1);t.gl=.25;let[e,n]=i.split("|"),s=+n||0;if(e==="coin"){t.gl=1,t.cyl(0,0,-.06,.36,.12,16757535,{ax:"z",seg:20,bot:1,top:16765514});for(let r of[-1,1]){for(let o=0;o<20;o++){let l=o/20*6.283,c=(o+1)/20*6.283,h=(d,u,x)=>[Math.cos(d)*u,Math.sin(d)*u,x*r];t.quad(h(l,.36,.06),h(c,.36,.06),h(c,.33,.1),h(l,.33,.1),16769658,{out:[0,0,r]}),t.quad(h(l,.33,.1),h(c,.33,.1),h(c,.27,.065),h(l,.27,.065),16095764,{out:[0,0,r]})}t.quad([-.085,.07,.1*r],[.085,.07,.1*r],[0,-.2,.085*r],[0,-.2,.085*r],16747038,{out:[0,0,r]});for(let o of[-.5,0,.5])t.quad([-.03,.07,.1*r],[.03,.07,.1*r],[o*.16+.02,.2,.1*r],[o*.16-.02,.2,.1*r],5814344,{out:[0,0,r]})}}else if(e==="gem"){t.gl=1;let r=6,a=(o,l,c)=>[Math.cos(o*1.0472)*l,c,Math.sin(o*1.0472)*l];for(let o=0;o<r;o++){let l=a(o+.5,1,.3),c=o%2?4059360:9437170;t.quad(a(o,.42,.12),a(o+1,.42,.12),[0,-.55,0],[0,-.55,0],c,{out:[l[0],-.4,l[2]]}),t.quad(a(o,.42,.12),a(o+1,.42,.12),a(o+1,.25,.4),a(o,.25,.4),o%2?13238266:5567974,{out:l}),t.quad(a(o,.25,.4),a(o+1,.25,.4),[0,.4,0],[0,.4,0],15007740,{out:[0,1,0]})}}else if(e[0]==="p"){t.gl=.9;let r=+e[1],a=[16732232,4913293,3787455,16760937,11045119][r];t.rbox(0,-.5,0,1,1,1,.17,We,{t:"p"+r,edge:a})}else if(e==="car"){let r=bx[s%4];if(t.gl=.7,Ax(t,1.1,1.28,.38),s%4===3){t.prism([[2.05,.3],[2.08,.72],[1.86,.9],[1.5,1.5],[-1.9,1.56],[-2.05,1.3],[-2.05,.3]],1.17,.1,r,{taper:.13,y0:.8,yh:.8,smooth:0,e:{2:{t:"glass",c:We},3:{c:Sr}}});for(let a of[-1,1])for(let o=0;o<3;o++)t.quad([a*1.13,.9,1.3-o*1.05],[a*1.13,.9,.4-o*1.05],[a*1.06,1.38,.4-o*1.05],[a*1.06,1.38,1.16-o*1.05],We,{t:"glass",out:[a,0,0]});t.box(0,1.56,-.4,1.7,.1,2.4,9067322,{t:"plank"}),t.rbox(-.3,1.66,-.6,.8,.35,1.1,.06,14184522),t.rbox(.5,1.66,-.1,.6,.28,.8,.06,4165328)}else{t.prism([[2.05,.3],[2.1,.56],[1.95,.8],[1,.92],[-1.3,.94],[-2,.86],[-2.08,.55],[-2.03,.3]],1.18,.12,r,{smooth:0}),t.prism([[1.02,.88],[.42,1.42],[.2,1.5],[-.95,1.5],[-1.2,1.42],[-1.66,.9]],1.02,.07,r,{taper:.2,y0:.88,yh:.6,e:{0:{t:"glass",c:We},1:{c:Xt(r,We,.3)},2:{c:Xt(r,We,.35)},4:{t:"glass",c:We}}});for(let a of[-1,1])for(let[o,l,c,h]of[[.82,-.28,-.28,.38],[-.38,-1.4,-1.12,-.38]])t.quad([a*1.025,.95,o],[a*1.025,.95,l],[a*.87,1.4,c],[a*.87,1.4,h],We,{t:"glass",out:[a,.2,0]});for(let a of[-1,1])t.rbox(a*1.17,.9,.72,.22,.16,.14,.04,r);s%4===2&&(t.rbox(0,1.5,-.35,.72,.24,.34,.05,We,{fc:Sr}),t.quad([-1.19,.62,1.5],[-1.19,.62,-1.5],[-1.19,.78,-1.5],[-1.19,.78,1.5],We,{t:"haz",out:[-1,0,0]}),t.quad([1.19,.62,1.5],[1.19,.62,-1.5],[1.19,.78,-1.5],[1.19,.78,1.5],We,{t:"haz",out:[1,0,0]}))}t.rbox(0,.26,2.06,2.2,.2,.2,.06,15331062),t.rbox(0,.48,2.06,.9,.2,.12,.04,Cs);for(let a of[-1,1])t.rbox(a*.8,.5,2.04,.44,.25,.15,.06,14673648),t.quad([a*.8-.17,.54,2.122],[a*.8+.17,.54,2.122],[a*.8+.17,.71,2.122],[a*.8-.17,.71,2.122],16775112,{t:"glow"});t.quad([-.28,.3,2.165],[.28,.3,2.165],[.28,.43,2.165],[-.28,.43,2.165],Sr)}else if(e==="train"){let r=[15222844,2072494,8019152,15964716][s%4];t.gl=.55,t.rbox(0,.34,0,2.5,2.9,9.1,.2,r),t.quad([-1.1,.5,4.56],[1.1,.5,4.56],[1.1,3.1,4.56],[-1.1,3.1,4.56],r,{t:"face"});for(let a of[-1,1])for(let o=0;o<3;o++)t.quad([a*1.256,.5,4.35-o*2.9],[a*1.256,.5,1.45-o*2.9],[a*1.256,3.05,1.45-o*2.9],[a*1.256,3.05,4.35-o*2.9],r,{t:"tside",out:[a,0,0]});t.rbox(0,3.22,0,2.3,.24,8.9,.1,Sr);for(let a of[-2.4,1.6])t.rbox(0,3.44,a,1.4,.24,1.8,.07,12174032);t.box(0,.1,0,2.1,.3,8.4,Cs);for(let a of[-3.1,-1.7,1.7,3.1])for(let o of[-1,1])t.cyl(o*.92-.1,.36,a,.36,.2,4015456,{ax:"x",seg:10,bot:1});t.rbox(0,.2,4.56,2.3,.26,.3,.07,16762936)}else if(e==="bar"){for(let r of[-1,1])t.rbox(r*1.05,0,0,.34,.14,.95,.05,Cs),t.rbox(r*1.05,.1,0,.16,.95,.16,.04,Cs),t.cyl(r*1.05,1.03,0,.13,.14,16769136,{seg:10,t:"glow"});for(let r of[.28,.66])t.rbox(0,r,0,2.6,.3,.16,.05,rf),t.quad([-1.24,r+.03,.083],[1.24,r+.03,.083],[1.24,r+.27,.083],[-1.24,r+.27,.083],We,{t:"barr"})}else if(e==="arch"){for(let r of[-1,1])t.rbox(r*1.22,0,0,.4,.2,.8,.06,Cs),t.rbox(r*1.22,.15,0,.2,2.75,.2,.05,15922938),t.quad([r*1.22-.1,.2,.104],[r*1.22+.1,.2,.104],[r*1.22+.1,1.3,.104],[r*1.22-.1,1.3,.104],We,{t:"haz"});t.rbox(0,1.38,0,2.66,1.1,.3,.1,1484717),t.quad([-1.2,1.46,.155],[1.2,1.46,.155],[1.2,2.4,.155],[-1.2,2.4,.155],We,{t:"down"}),t.rbox(0,2.62,0,2.8,.24,.36,.09,Sx)}else if(e==="log"){for(let[r,a,o]of[[.34,.33,.35],[.34,-.34,.34],[.68,0,.3]]){t.cyl(-1.25,r,a,o,2.5,10512962,{ax:"x",seg:12,bot:1,top:15779468,t:"plank"});for(let l of[-1,1])t.cyl(l*1.256-.005,r,a,o*.55,.01,14262116,{ax:"x",seg:10,bot:1})}for(let r of[-.7,.7])t.rbox(r,0,0,.14,1,1.06,.05,5923974);t.ball(.3,.95,.1,.34,.1,.22,7650642,{t:"leaf"}),t.ball(-.4,.74,.55,.13,.13,.13,rf)}else if(e==="wall")for(let r=0;r<3;r++){let a=[[2792859,15901498,14833226],[14833226,4880576,15901498]][s%2][r];t.rbox(0,r*1.14,0,2.56,1.12,1.3,.05,a,{t:"corr"}),t.rbox(0,r*1.14+.42,.66,.5,.22,.05,.02,16183782)}else{let r=e==="bin"?1.24:1.08;if(e==="bin")for(let a of[-1,1]){let o=a<0?3711337:3244750;t.rbox(a*.62,.1,0,1.14,.9,1,.12,o),t.rbox(a*.62,.98,.02,1.22,.24,1.12,.09,Xt(o,We,.25)),t.rbox(a*.62,.84,.53,.7,.1,.1,.03,Cs),t.rbox(a*.62,.36,.5,.4,.34,.04,.015,Sr);for(let l of[-.35,.35])t.cyl(a*.62+l-.06,.13,.36,.13,.12,2303546,{ax:"x",seg:8,bot:1})}else{for(let a of[-1,1])t.rbox(a*.63,0,0,1.2,r,1.1,.05,We,{t:"crate",edge:15315830});for(let a=0;a<5;a++)t.ball(-.95+a*.19,r+.02,.1+a%2*.18,.15,.17,.15,16747050);t.ball(.6,r+.05,0,.4,.16,.36,6469708,{t:"leaf"})}}return t.geo()}var Ic={coin:[.6,.35,.3],gem:[.8,.6,.3],car:[3.1,5.2,.55],train:[3.3,10.4,.6],bar:[3.1,1.3,.4],arch:[3.1,1.2,.36],log:[3,1.8,.5],wall:[3.2,2,.55],bin:[3.1,1.8,.5],box:[3.1,1.8,.5]};var Pc=["Mıknatıs","Süper zıplama","Kalkan","Çift puan","Turbo"],br=[16732296,4913325,3787519,16760617,11045119],af=["Güneş Meydanı","Merkez Garı","Çam Vadisi","Dökümhane","Mavi Rıhtım","Neon Bulvarı"],Ho=i=>Math.floor(Math.max(0,i)/240)%6,Yn=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),of=class{constructor(){Object.assign(this,{best:0,coins:0,gems:0,runs:0,owned:[0],skin:0,up:[0,0,0,0,0],sound:!0,music:!0,hd:!0,shake:!0,claimed:[],meters:0,total:0,items:0,jumps:0});try{Object.assign(this,JSON.parse(localStorage.hoppyCity1))}catch{}}commit(){try{localStorage.hoppyCity1=JSON.stringify(this)}catch{}}},Tx=class{x=0;target=0;lean=0;move(i){this.target=Yn(this.target+i,-1,1)}step(i){let t=Yn(this.target*3-this.x,-i*20,i*20);this.x+=t,this.lean+=(t/i/20-this.lean)*(1-Math.exp(-16*i))}},wx=class{y=0;v=0;land=0;buffer=0;step(i){return this.land=Math.max(0,this.land-i),this.buffer-=i,!this.y&&!this.v?!1:(this.v-=23*i,this.y+=this.v*i,this.y<=0?(this.v=this.y=0,this.land=.17,!0):!1)}},Ex=class{time=0;blend=0;step(i){this.time=Math.max(0,this.time-i),this.blend+=Yn(+!!this.time-this.blend,-i*8,i*13)}},Rx=class{lane=new Tx;jump=new wx;slide=new Ex;constructor(i){this.r=i}input(i){let t=this.jump,e=this.slide,n=this.r;if((i===1||i===-1)&&this.lane.move(i),i===2){if(t.y||t.v){t.v<0&&t.y<.65&&(t.buffer=.13);return}t.v=n.power.t[1]?12.6:9.6,e.time=t.buffer=0,n.save.jumps++,n.emit("jump")}i===-2&&(e.time=.73,t.buffer=0,(t.y||t.v)&&(t.v=-17),this.r.emit("slide"))}step(i){this.lane.step(i),this.slide.step(i),this.jump.step(i)&&(this.r.emit("land"),this.jump.buffer>0&&this.input(2))}},Cx=class{t=[0,0,0,0,0];grace=0;take(i,t){this.t[i]=i===2?1:[9,8,1,10,4][i]+t[i]*(i===4?.6:2)}step(i){this.t.forEach((t,e)=>{e!==2&&(this.t[e]=Math.max(0,t-i))}),this.grace=Math.max(0,this.grace-i)}},Ix=class{distance=0;points=0;gold=0;gems=0;add(i,t){this.points+=i*(t.t[3]?2:1)}},Px=class{next=34;safe=0;row=0;powerAt=2;num=0;constructor(i=Math.random){this.rand=i}generate(i){let t=this.next,e=this.row++,n=this.rand,s=Ho(t),r=Yn(t/1350),a=this.safe,o=[-1,0,1].filter(g=>Math.abs(a-g)<=1),l=this.safe=e<2?0:o[Math.floor(n()*o.length)],c=32-6*r+n()*4;this.next+=c;let h=e===0?"bar":e===1?"arch":e%5===3?n()<.5?"arch":"bar":null,d=[["car","bin","bar","arch"],["train","train","arch","box"],["log","box","arch","wall"],["box","bin","wall","bar"],["wall","box","car","arch"],["car","train","bar","bin"]][s],u=!1;for(let g of[-1,0,1]){let y=g===l?h:d[Math.floor(n()*d.length)];if(!(g!==l&&!h&&n()<.35*(1-r))&&(e<2&&g!==l&&(y=e?"wall":"car"),y)){let p=!h&&!u&&(y==="train"||y==="car")&&e>3&&n()<.55?4:0;p&&(u=!0),i(y,g,t,0,p)}}let x=e===this.powerAt;x&&(this.powerAt+=3+Math.floor(n()*2));for(let g=-4;g<=2;g++){let y=h==="bar"?.82+Math.max(0,1.65-.32*g*g):h==="arch"?.46:.82,p=g===-3&&x?"p"+this.num++%5:g===2&&e%4===3?"gem":"coin";i(p,l,t+g*2.25,y,0)}}},Lx=class{hit(i,t){let e=i.d,n=i.k==="train",s=n?4.6:i.k==="car"?2.05:.54;return Math.abs(e)>s+.18||Math.abs(i.x-t.lane.x)>(n?1.49:1.32)?!1:i.k==="arch"?!t.slide.time||t.jump.y>.19:t.jump.y<({bar:1.02,box:1.12,bin:1.26,log:.92,car:1.53}[i.k]||8)}},Nx=class{step(i,t,e){let n=t.player,s=n.lane.x-i.x,r=n.jump.y+.85-i.y;if(i.k==="coin"&&t.power.t[0]&&Math.hypot(s,i.d)<9&&(i.x+=s*e*14,i.y+=r*e*14,i.d*=1-e*8),Math.abs(i.d)>.83||Math.abs(s)>.92||Math.abs(r)>1.22)return;i.used=!0;let a=t.score,o=t.save;i.k==="coin"?(a.gold++,o.coins++,o.total++,a.add(15,t.power)):i.k==="gem"?(a.gems++,o.gems++,o.coins+=20,a.gold+=20,a.add(250,t.power)):(t.power.take(+i.k[1],o.up),o.items++),t.emit(i.k,i)}},lf=class{score=new Ix;power=new Cx;player=new Rx(this);obs=new Lx;pickup=new Nx;objects=[];free=[];dead=!1;phase=0;speed=12;time=0;constructor(i,t=()=>{},e){this.save=i,this.emit=t,this.gen=new Px(e),this.fill()}fill(){for(;this.gen.next<this.score.distance+132;)this.gen.generate((i,t,e,n,s)=>{let r=this.free.pop()||{};Object.assign(r,{k:i,x:t*3,start:e,d:e-this.score.distance,y:n,v:s,used:!1}),this.objects.push(r)})}step(i){if(this.dead)return;let t=this.player,e=this.save,n=this.score,s=this.power;this.time+=i,this.speed=12+10*(1-Math.exp(-n.distance/900))+(s.t[4]?6:0);let r=this.speed*i;n.distance+=r,e.meters+=r,n.add(r*5,s),t.step(i);let a=this.phase;this.phase+=i*(12+this.speed*.46),!t.jump.y&&!t.slide.time&&Math.floor(a/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.emit("foot");for(let l=this.objects.length-1;l>=0;l--){let c=this.objects[l];if(c.d-=r,c.v&&c.d<30&&c.start-n.distance-c.d<5&&(c.d-=i*c.v),c.y)this.pickup.step(c,this,i);else if(!s.grace&&!s.t[4]&&this.obs.hit(c,t))if(s.t[2])s.t[2]=0,s.grace=1.35+e.up[2]*.35,this.emit("break");else{this.dead=!0,e.best=Math.max(e.best,Math.floor(n.points)),e.runs++,e.commit(),this.emit("crash");return}(c.used||c.d<-12)&&(this.free.push(c),this.objects.splice(l,1),this.emit("release",c))}let o=s.t[4];s.step(i),o&&!s.t[4]&&(s.grace=1),this.fill()}};Wt.enabled=!1;var Ci=H,Zn=6,Ar=8,tn=i=>new Zt(i),Dx=[{top:2066152,hor:12577535,sun:[1.07,1,.9],sh:[.63,.66,.84],fog:12575734,lamp:.12,par:16757707,row:0,far:10472942,near:8828638,k:0},{top:2855897,hor:14086644,sun:[1.05,1.01,.95],sh:[.66,.7,.84],fog:13625838,lamp:.35,par:16777215,row:0,far:11129826,near:9420242,k:1},{top:2461926,hor:14284772,sun:[1.06,1.03,.88],sh:[.6,.7,.8],fog:13036764,lamp:.1,par:16774048,row:1,far:10473688,near:7189914,k:0},{top:6971320,hor:16761993,sun:[1.12,.92,.74],sh:[.66,.56,.76],fog:16760724,lamp:.6,par:16752704,row:2,far:15179669,near:11957132,k:2},{top:1019115,hor:13170431,sun:[1.09,1.03,.92],sh:[.64,.72,.88],fog:12775162,lamp:.1,par:16777215,row:3,far:9687008,near:7322037,k:1},{top:1183039,hor:9060254,sun:[.7,.64,1.02],sh:[.5,.44,.86],fog:5977488,lamp:1,par:9303295,row:4,far:6962328,near:3810418,k:2}],xn={map:{value:null},curve:{value:new zt(0,9e-4)},time:{value:0},sunC:{value:new Ci},shC:{value:new Ci},fog:{value:tn(0)},lamp:{value:0}},Ux=`attribute vec4 aC;attribute vec4 aS;uniform vec2 curve;uniform float time;varying vec2 vU;varying vec4 vC;varying vec3 vL;varying float vF;
#ifdef LIT
varying vec3 vN;varying vec3 vP;
#else
uniform vec3 sunC,shC;
#endif
void main(){vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;
#endif
#ifndef LIT
p.x+=aS.z*.3*sin(time*1.9+position.z*.7+position.y*.5);p.y+=aS.z*.07*sin(time*2.7+position.z+position.x);
vL=mix(shC,sunC,aS.x)*aS.y;
#else
vN=normal;
#ifdef USE_INSTANCING
vN=mat3(instanceMatrix)*vN;
#endif
vN=mat3(modelMatrix)*vN;vL=vec3(aS.y);
#endif
p=modelMatrix*p;
#ifdef LIT
vP=p.xyz;
#endif
float d=max(0.,-p.z-3.);p.x+=curve.x*d*d;p.y-=curve.y*d*d;
vU=uv;vC=aC;vF=smoothstep(38.,142.,d);gl_Position=projectionMatrix*viewMatrix*p;}`,Fx=`uniform sampler2D map;uniform vec3 fog;uniform float lamp;varying vec2 vU;varying vec4 vC;varying vec3 vL;varying float vF;
#ifdef LIT
varying vec3 vN;varying vec3 vP;uniform vec3 sunC,shC;
#endif
void main(){vec4 t=texture2D(map,vU);float k=clamp(2.*t.a-1.,0.,1.),g=clamp(1.-2.*t.a,0.,1.);vec3 a=t.rgb*mix(vec3(1.),vC.rgb,max(k,g));
#ifdef LIT
vec3 n=normalize(vN),v=normalize(cameraPosition-vP),s=vec3(.42,.66,.62);float w=dot(n,s);
vec3 c=a*mix(shC*1.06,sunC,smoothstep(-.35,.75,w))*mix(.8,1.,vL.x)*(.93+.09*n.y);
c+=pow(max(0.,dot(n,normalize(s+v))),48.)*vC.a*.6;c+=fog*pow(1.-max(0.,dot(n,v)),3.)*.2;
#else
vec3 c=a*vL;
#endif
c=mix(c,a*1.12,g*lamp);gl_FragColor=vec4(mix(c,fog,vF),1.);}`,cf=i=>new Fe({uniforms:xn,vertexShader:Ux,fragmentShader:Fx,defines:i?{LIT:1}:{}}),ln={world:cf(!1),lit:cf(!0)};ln.decal=new Fe({uniforms:xn,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute vec4 aC;uniform vec2 curve;varying vec4 c;void main(){vec4 p=modelMatrix*vec4(position,1.);float d=max(0.,-p.z-3.);p.x+=curve.x*d*d;p.y-=curve.y*d*d;c=aC;c.a*=1.-smoothstep(50.,110.,d);gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:"varying vec4 c;void main(){gl_FragColor=c;}"});ln.shadow=new Fe({uniforms:xn,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"uniform vec2 curve;varying vec2 u;varying float a;void main(){vec4 p=instanceMatrix*vec4(position,1.);a=p.y;p.y=.035;float d=max(0.,-p.z-3.);p.x+=curve.x*d*d;p.y-=curve.y*d*d;a*=1.-smoothstep(50.,110.,d);u=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:"varying vec2 u;varying float a;void main(){vec2 q=smoothstep(1.,.35,abs(u));gl_FragColor=vec4(.09,.08,.26,q.x*q.y*a);}"});var ji=class{constructor(t){this.color=tn(t.color??16777215),this.gloss=t.gloss??(t.roughness!=null?Yn(1.05-t.roughness):.1),this.slot=t.slot||0}},Lc=new Map,Oc=(i,t)=>(Lc.has(i)||Lc.set(i,t()),Lc.get(i)),wr=(i,t=.72)=>i.color?i:new ji({color:i,roughness:t}),Nc=i=>new ji({color:i,gloss:0}),Qe=(i,t=0,e=0,n=0)=>{let s=new ei;return i.add(s),s.position.set(t,e,n),s},Yo=(i,t,e,n=0,s=0,r=0)=>{let a=new ce(t,wr(e));return a.position.set(n,s,r),i.add(a),a},Tr=(i,t,e,n,s,r,a,o)=>{let l=Yo(i,Oc("box",()=>new Mi),t,e,n,s);return l.scale.set(r,a,o),l},ie=(i,t,e,n,s,r,a=r,o=r,l=0)=>{let c=l||(r<.09?8:r<.17?14:r<.3?20:32),h=Yo(i,Oc("s"+c,()=>new Wi(1,c,Math.round(c*.7))),t,e,n,s);return h.scale.set(r,a,o),h},Wo=(i,t,e,n,s,r,a,o=r,l=16)=>Yo(i,new Qs(o,r,a,Math.min(l,20)),t,e,n,s),Xo=(i,t,e,n,s,r,a)=>Yo(i,new ys(r,a,a<.05?6:8,a<.05?20:28),t,e,n,s),Er=[["Klasik",15213088,8864288,0],["Okyanus",47048,2373980,120],["Böğürtlen",10241765,4334915,260],["Altın ekspres",16756234,1648182,460]],Ox=class{constructor(i){let t=this.root=Qe(i),e=this.body=Qe(t,0,.95),n=this.head=Qe(e,0,.89,.05),s=new ji({color:16774637,roughness:.91}),r=this.cloth=new ji({color:13966101}),a=this.leather=new ji({color:8864288,roughness:.56}),o=wr(16759633,.28,.62),l=4724505,c=16740741;this.ears=[],this.eyes=[],this.arms=[],this.feet=[],this.scarf=[],ie(e,s,0,.065,0,.47,.61,.385);let h=ie(n,s,0,0,0,.68,.59,.572),d=h.geometry=h.geometry.clone();d=d.attributes.position;for(let y=0;y<d.count;y++){let p=d.getY(y);d.setX(y,d.getX(y)*(1+.095*Math.exp(-((p+.5)**2)/.087)-.075*p))}h.geometry.computeVertexNormals();for(let y of[-1,1]){let p=y,m=Qe(n,.236*p,.41,-.045);this.ears.push(m);let v=ie(m,s,0,.485,0,.226,.598,.145,40),A=v.geometry=v.geometry.clone(),M=A.attributes.position;for(let N=0;N<M.count;N++){let z=M.getX(N),G=M.getY(N),f=M.getZ(N);M.setXYZ(N,z*(1+.4*G),G,f>0?f-.41*f**6:f)}A.computeVertexNormals();let I=ie(m,c,0,.5,.06,.162,.494,.093,40);I.geometry=A,I.material=wr(16737911);let T=Qe(n,p*.303,-.075,.507);this.eyes.push(T),T.rotation.y=p*.34,ie(T,3216658,0,0,0,.11,.156,.062),ie(T,wr(591890,.21),0,.025,.021,.1,.122,.059),ie(T,Nc(16777215),.031,.077,.074,.031,.037,.014),ie(T,Nc(16768194),-.046,-.041,.069,.012),ie(n,16746897,p*.461,-.213,.448,.106,.073,.037).rotation.y=p*.63,ie(n,s,p*.079,-.241,.532,.099,.068,.06),ie(n,s,.02*p,.572,-.01,.055,.096,.052).rotation.z=p*.71;let _=Qe(e,p*.34,.325,0);this.arms.push(_),ie(_,s,0,-.18,0,.139,.265,.139),Wo(_,a,0,-.346,0,.16,.11,.156,32),Wo(_,5776659,0,-.398,0,.161,.022,.161,32),ie(_,a,0,-.51,.008,.139,.173,.147),ie(_,a,-p*.113,-.484,.102,.069,.091,.073);for(let N=-1;N<=1;N++)ie(_,a,N*.067,-.613,.04,.059,.084,.083);let C=Qe(e,p*.263,-.28,0);this.feet.push(C),ie(C,s,0,-.144,0,.218,.304,.225);let F=Qe(C,0,-.265,.02);C.shin=F,ie(F,s,0,-.115,-.013,.158,.192,.159),ie(F,s,0,-.249,.072,.196,.147,.274);for(let N=-1;N<=1;N++)ie(F,s,N*.102,-.264,.245-Math.abs(N)*.03,.091,.119,.124)}ie(n,wr(16009043,.32),0,-.172,.588,.078,.049,.045),ie(n,Nc(16763583),.02,-.151,.626,.017,.009,.008),this.mouth=Qe(n,0,-.309,.485),ie(this.mouth,l,0,0,0,.143,.117,.049),ie(this.mouth,c,0,-.062,.022,.086,.047,.037);for(let y=0;y<3;y++){let p=Xo(e,r,0,.302+y*.067,0,.397+y*.033,.085);p.rotation.set(Math.PI/2-.25+y*.094,0,0),p.rotation.y=.09*(y-1),p.scale.y=.93}ie(e,r,-.32,.393,-.32,.133);for(let y=0;y<2;y++){let p=Qe(e,-.345,.364,-.31);this.scarf.push(p),ie(p,r,0,0,-.36+y*.08,.102,.055,.413-y*.08)}let u=Wo(e,a,0,-.134,0,.453,.134,.482,48);u.scale.z=.86,Tr(e,o,0,-.134,.397,.247,.183,.044,.028),Tr(e,a,0,-.134,.42,.164,.109,.027,.012),Tr(e,o,-.063,-.13,.439,.09,.022,.021);{let y=Qe(e,0,.104,0);y.rotation.z=-.664;let p=Xo(y,a,0,0,0,.5,.066);p.scale.set(1.13,.74,1),p.rotation.x=0,p.rotation.y=0,p.rotation.y=Math.PI/2,p.scale.set(.76,1.016,1)}let x=Qe(e,-.428,-.151,.123);x.rotation.y=-.69,Tr(x,a,0,0,0,.281,.306,.188,.044),Tr(x,a,0,.066,.091,.279,.146,.067,.028),ie(x,o,0,.027,.131,.025),ie(e,s,0,-.193,-.412,.186);let g=Qe(e,.138,.168,.418);g.rotation.z=-.61,Wo(g,16745984,0,0,0,.018,.18,.066,24),ie(g,16750336,0,.084,0,.065,.044,.065);for(let y=-1;y<=1;y++)ie(g,7779377,y*.035,.138,0,.024,.046,.026).rotation.z=-.65*y;this.badge=Xo(e,o,0,.18,-.387,.073,.018),this.extra=Qe(n),Xo(this.extra,o,0,.28,0,.63,.027).rotation.x=Math.PI/2}dress(i){this.cloth.color.set(Er[i][1]),this.leather.color.set(Er[i][2]),this.extra.visible=i===3}animate(i,t,e,n,s=0){let r=t.player,a=r.jump,o=r.slide.blend,l=r.lane.lean,c=Yn(n*2),h=Yn(a.y*4),d=t.phase,u=Math.sin(d),x=e?0:(1-o)*(1-h)*(1-c),g=Math.sin(i*3),y=this.body,p=s?Math.sin(Math.PI*Yn(s)):0;y.position.y=.93+.072*Math.cos(2*d+Math.PI)*x+.023*g-.43*o-.14*a.land/.17-.45*c+.38*p,y.rotation.set(e?-.026*g:-.18-.09*x+.055*Math.sin(2*d)*x-1.04*o+.019*a.v+1.46*c,.15*u*x,-.29*l+.035*u*x+.42*c),this.head.rotation.set(.08*x+.04*g+.42*o,e?.115*Math.sin(i*1.3):-.09*u*x-.18*l,e?.064*Math.sin(i*1.75):.06*u*x),this.mouth.scale.y=.87+.13*g;for(let m=0;m<2;m++){let v=m?1:-1,A=u*v,M=Math.cos(d)*v;this.eyes[m].scale.y=c>.6?.06:1-.96*Math.exp(-((i%3.7-2.1)**2)/.005),this.ears[m].rotation.set((e?-.08:-.5)-o*1.08+.085*Math.sin((e?i*3:d*2)+m)+a.v*.018,-v*.11,-v*(.322+.044*g+.14*h)-.17*l),this.arms[m].rotation.set(A*.92*x+.17+.43*h+.71*o+.19*M*x,0,v*(.61-.26*x+.73*h+1.95*p+.07*g+c)),this.feet[m].rotation.x=-A*.92*x-.24*x-1.25*o+h*(v*.57-.46)-c*.7,this.feet[m].shin.rotation.x=x*(.22+.93*Math.max(0,-M))+.83*h,this.scarf[m].rotation.set((e?-.72:-.12)+.19*Math.sin((e?i*4:d)+m),(e?1.16:.38)+.32*m+.17*Math.sin(i*5+m)-.4*l,.23*Math.sin(i*8))}}};function Bx(i){let t=[];i.traverse(n=>{n.isGroup&&t.push(n)});let e=[];for(let n of t){let s=n.children.filter(c=>c.isMesh);if(!s.length)continue;let r=s.map(c=>{c.updateMatrix();let h=c.geometry.clone().applyMatrix4(c.matrix),d=h.attributes.position.count,u=new Uint8Array(d*4),x=new Uint8Array(d*4).fill(255);for(let y=0;y<d;y++)u[y*4]=c.material.color.r*255,u[y*4+1]=c.material.color.g*255,u[y*4+2]=c.material.color.b*255,u[y*4+3]=c.material.gloss*255;let g=Dc;return h.setAttribute("uv",new ge(new Float32Array(d*2).map((y,p)=>g[p%2]),2)),h.setAttribute("aC",new ge(u,4,!0)),h.setAttribute("aS",new ge(x,4,!0)),h}),a=yc(r),o=new ce(a,ln.lit);o.frustumCulled=!1;let l=0;s.forEach((c,h)=>{let d=r[h].attributes.position.count;e.push({m:c.material,a:a.attributes.aC,at:l,n:d}),l+=d,n.remove(c)}),n.add(o)}return()=>{for(let n of e){for(let s=n.at;s<n.at+n.n;s++)n.a.array[s*4]=n.m.color.r*255,n.a.array[s*4+1]=n.m.color.g*255,n.a.array[s*4+2]=n.m.color.b*255;n.a.needsUpdate=!0}}}var Dc=[0,0],Is=new se,hf=new mn,uf=new Ci,zx=new Ci(1,1,1),kx=new Ci(0,1,0),Uc=class{pool=new Map;blocks=[];constructor(t){this.s=t,this.cache=[],this.gates=[];for(let n=0;n<Ar;n++){let s={m:new ce(void 0,ln.world),d:new ce(void 0,ln.decal),key:-1};for(let r of[s.m,s.d])r.frustumCulled=!1,r.matrixAutoUpdate=!1,t.add(r);s.d.renderOrder=2,this.blocks.push(s)}this.gate=[new ce(void 0,ln.world),new ce(void 0,ln.decal)];for(let n of this.gate)n.frustumCulled=!1,n.visible=!1,t.add(n);this.gate[1].renderOrder=2;let e=(n,s,r)=>{let a=new Js(n,s,r);return a.frustumCulled=!1,a.count=0,a.instanceMatrix.setUsage(tc),t.add(a),a};this.coins=e(Cc("coin"),ln.lit,128),this.sh=e(new Hi(1,1).rotateX(-Math.PI/2),ln.shadow,160),this.sh.renderOrder=3}key(t){return t<0?(t%ci+ci)%ci:(Math.floor(t/10)%Zn+Zn)%Zn*ci+(t%10+10)%10%ci}prep(t){return this.cache[t]||=(e=>({g:e.geo(),d:e.decal()}))(sf(Math.floor(t/ci),t%ci))}prepGate(t){return this.gates[t]||=(e=>({g:e.geo(),d:e.decal()}))(nf(t))}update(t){let e=Math.floor(t/Go)-1;for(let a=0;a<Ar;a++){let o=e+a,l=this.blocks[(o%Ar+Ar)%Ar],c=this.key(o);if(l.key!==c){let d=this.prep(c);l.m.geometry=d.g,l.d.geometry=d.d,l.key=c}let h=t-o*Go;for(let d of[l.m,l.d])d.matrix.elements[14]=h,d.matrixWorldNeedsUpdate=!0}let n=Math.ceil((t-12)/240),s=t-n*240,r=s>-150&&n>0;if(this.gate.forEach(a=>a.visible=r),r){let a=this.prepGate(n%Zn);this.gate[0].geometry=a.g,this.gate[1].geometry=a.d,this.gate.forEach(o=>o.position.z=s)}this.nc=this.ns=0}shadow(t,e,n,s,r){this.ns>=160||(Is.makeScale(n,1,s),Is.elements[12]=t,Is.elements[13]=r,Is.elements[14]=e,this.sh.setMatrixAt(this.ns++,Is))}show(t,e,n){let s=t.y+(t.y?.087*Math.sin(e*4+t.start):0);if(t.k==="coin"){n&&this.nc<128&&(hf.setFromAxisAngle(kx,e*3.2+t.start*.35),uf.set(t.x,s,-t.d),this.coins.setMatrixAt(this.nc++,Is.compose(uf,hf,zx)),t.d<60&&this.shadow(t.x,-t.d,.9,.5,.3));return}let r=Math.floor(t.start*.37+t.x+9)%4,a=t.k+"|"+(t.k==="car"||t.k==="train"?r:t.k==="wall"?r%2:0);if(!t.m||t.mk!==a){this.hide(t);let o=this.pool.get(a)||[];this.pool.set(a,o),t.m=o.pop()||new ce(this.obj(a),ln.lit),t.m.frustumCulled=!1,t.mk=a,this.s.add(t.m)}if(t.m.visible=n,t.m.position.set(t.x,s,-t.d),t.y&&(t.m.rotation.y=e*2),n){let o=Ic[t.k]||Ic.gem;this.shadow(t.x-(t.y?0:.14),-t.d-(t.y?0:.1),o[0],o[1],o[2])}}obj(t){return(this.og||={})[t]||=Cc(t)}end(){for(let[t,e]of[[this.coins,this.nc],[this.sh,this.ns]])t.count=e,t.instanceMatrix.needsUpdate=!0}hide(t){t.m&&(t.m.removeFromParent(),this.pool.get(t.mk).push(t.m),t.m=null)}},Fc=class extends Ye{cx=0;lane=0;lift=0;follow(t,e,n,s,r){let a=innerWidth,o=innerHeight,l=a/o<.87;this.aspect=a/o,this.near=.4,this.far=420,this.clearViewOffset(),n?(this.fov=36,this.position.set(.95,1.55,l?9.51:6.8),this.lookAt(0,l?1.67:1.87,0),this.setViewOffset(a,o,-a*(l?.096:.171),l?-o*.012:0,a,o),this.lane=this.lift=0):(this.lane+=(e.lane.x-this.lane)*(1-Math.exp(-t*10)),this.lift+=(e.jump.y-this.lift)*(1-Math.exp(-t*6)),this.fov=(l?69:57)+r*7,this.position.set(this.lane*.74+s*(Math.random()-.5),5+this.lift*.2+s*(Math.random()-.5),l?8.9:7.8),this.lookAt(this.lane*.56,(l?3.1:2.25)+this.lift*.17,-8),this.rotateZ(-e.lane.lean*.012)),this.updateProjectionMatrix()}},qo=class{time=0;shake=0;burst=[];fast=0;constructor(t,e){let n=!e.hd,s=1;try{n||=localStorage.hoppyLow==="1",s=Math.min(1,(+localStorage.hoppyScale||1)*1.15)}catch{}try{let a=document.createElement("canvas").getContext("webgl2"),o=a.getExtension("WEBGL_debug_renderer_info"),l=a.getParameter(o?o.UNMASKED_RENDERER_WEBGL:a.RENDERER);/swiftshader|llvmpipe|basic render|HD Graphics( [2-5]\d00| Family)?[ ,(]|GMA|Mali-[4T]|Adreno \(TM\) [345]\d\d|PowerVR/i.test(l+" ")&&(n=!0),a.getExtension("WEBGL_lose_context")?.loseContext()}catch{}this.low=n;let r=this.gl=new Io({canvas:t,antialias:!n,powerPreference:"high-performance",stencil:!1});r.outputColorSpace=zi,r.toneMapping=gn,r.sortObjects=!0,this.save=e,this.scale=Math.max(.6,s),this.scene=new Ys,this.cam=new Fc,this.avg=[],this.sick=0,this.pal=Dx.map(a=>({...a,top:tn(a.top),hor:tn(a.hor),fog:tn(a.fog),par:tn(a.par),far:tn(a.far),near:tn(a.near),sun:new Ci(...a.sun),sh:new Ci(...a.sh)}))}async load(t){let e=this.scene,n=p=>(t(p),new Promise(m=>setTimeout(m)));await n(.04),xn.map.value=Mc(this.low?2:this.gl.capabilities.getMaxAnisotropy()),Dc=[0,0];let s=(await Promise.resolve().then(()=>(No(),Xu))).T.white;Dc=[(s[0]+s[2])/2,(s[1]+s[3])/2],await n(.25),this.su={top:{value:tn(0)},hor:{value:tn(0)},fogc:{value:tn(0)},far:{value:tn(0)},near:{value:tn(0)},sky:{value:Sc()},rows:{value:new H},inv:{value:new se},night:{value:0},turn:{value:0},time:xn.time};let r=new we;r.setAttribute("position",new ge(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.sky=new ce(r,new Fe({uniforms:this.su,depthWrite:!1,depthTest:!0,vertexShader:"varying vec3 v;uniform mat4 inv;void main(){vec4 a=inv*vec4(position.xy,1.,1.);v=a.xyz/a.w-cameraPosition;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec3 v;uniform vec3 top,hor,far,near,fogc,rows;uniform sampler2D sky;uniform float night,turn,time;
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+vec2(1,1),vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
void main(){vec3 d=normalize(v);float e=d.y,a=atan(d.x,-d.z);vec3 c=mix(hor,top,smoothstep(.0,.55,e));
float sd=length(vec2(a+.34,(e-.25)*1.05));c+=mix(vec3(1.,.86,.55),vec3(.55,.6,.9),night)*(smoothstep(.062,.055,sd)*.9+.05/(.1+sd*sd*9.)*.32);
if(e>.0){vec2 p=vec2((a+turn)*5.+time*.012,e*13.);float q=n2(p)*.6+n2(p*2.1)*.3+n2(p*4.3)*.12;float m=smoothstep(.46,.72,q)*smoothstep(.02,.14,e)*smoothstep(.75,.35,e);c=mix(c,mix(vec3(1.),hor,.25*(1.-smoothstep(.5,.8,q))),m*mix(.85,.12,night));
if(night>.05){vec2 s=vec2(a,e)*90.;vec2 i=floor(s);float r=fract(sin(dot(i,vec2(12.9,78.2)))*43758.5);c+=night*step(.985,r)*smoothstep(.42,.0,length(fract(s)-.5))*.9;}}
float y=(e+.15)/.36;if(y<1.){y=clamp(y,.004,.996);vec2 u=vec2((a+turn)*.62,0.);vec3 k=mix(texture2D(sky,vec2(u.x,(4.-rows.x+y)/5.)).rgb,texture2D(sky,vec2(u.x,(4.-rows.y+y)/5.)).rgb,rows.z);
c=mix(c,mix(far,hor,.5),k.g);c=mix(c,mix(near,hor,.25),k.r);c+=k.b*vec3(1.,.72,.5)*.8*max(k.r,k.g);c=mix(c,fogc,smoothstep(.52,.16,y));}
gl_FragColor=vec4(c,1.);}`})),this.sky.frustumCulled=!1,this.sky.renderOrder=1,e.add(this.sky),this.world=new Uc(e),this.hero=new Ox(e),this.recolor=Bx(this.hero.root);let a=this.hero.dress.bind(this.hero);this.hero.dress=p=>{a(p),this.recolor()},this.hero.dress(this.save.skin);let o=(p,m,v)=>{let A=new ce(v,new Gi({color:p,transparent:!0,opacity:m,depthWrite:!1}));return A.renderOrder=5,e.add(A),A};this.bubble=new ce(new Wi(1,28,20),new Fe({transparent:!0,depthWrite:!1,uniforms:{o:{value:1}},vertexShader:"varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);f=1.-abs(dot(normalize(normalMatrix*normal),normalize(p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"varying float f;uniform float o;void main(){gl_FragColor=vec4(.45,1.,.97,(.08+pow(f,2.5)*.75)*o);}"})),this.bubble.scale.set(1.17,1.75,1.15),this.bubble.renderOrder=5,e.add(this.bubble),this.halos=br.map(p=>o(p,.85,Oc("halo",()=>new ys(1,.032,6,36))));let l=new Wi(.06,6,5);for(let p=0;p<48;p++){let m=new ce(l,new Gi);m.visible=!1,e.add(m),this.burst.push(m)}let c=new ir;c.setAttribute("position",new ge(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),c.setIndex([0,1,2,0,2,3]);let h=90,d=new Float32Array(h*4).map(()=>Math.random());c.setAttribute("seed",new yi(d,4)),c.instanceCount=h,this.pu={time:xn.time,dist:{value:0},col:{value:tn(0)},kind:{value:0}},this.parts=new ce(c,new Fe({transparent:!0,depthWrite:!1,uniforms:this.pu,vertexShader:"attribute vec4 seed;uniform float time,dist,kind;varying vec2 u;varying float a;void main(){u=position.xy;float up=kind>1.5?-1.:1.;vec3 c=vec3((seed.x-.5)*26.,0.,0.);c.y=mod(seed.y*9.-up*time*(.35+seed.w*.5),9.);c.x+=sin(time*.9+seed.w*20.)*1.1;c.z=-mod(seed.z*46.-dist*1.-0.,46.)+.5;float t=time*(1.5+seed.w*2.)+seed.x*9.;vec2 q=position.xy*(.045+.05*seed.w);if(kind<.5){q*=1.5;q.x*=.25+abs(sin(t));}float s=sin(t),k=cos(t);q=mat2(k,s,-s,k)*q;vec4 p=viewMatrix*vec4(c,1.);p.xy+=q;a=smoothstep(0.,1.4,c.y)*smoothstep(-41.,-30.,c.z);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 col;uniform float kind;varying vec2 u;varying float a;void main(){float r=length(u);float m=kind<.5?smoothstep(1.,.85,length(u*vec2(1.5,1.))):smoothstep(1.,.1,r);gl_FragColor=vec4(mix(col,vec3(1.),kind>1.5?.5*(1.-r):.15),m*a*.85);}"})),this.parts.frustumCulled=!1,this.parts.renderOrder=6,e.add(this.parts);let u=Zn*ci;for(let p=0;p<u;p++)this.world.prep(p),await n(.3+.6*p/u);for(let p=0;p<Zn;p++)this.world.prepGate(p);let x=["gem|0","p0|0","p1|0","p2|0","p3|0","p4|0","bar|0","arch|0","log|0","box|0","bin|0","wall|0","wall|1","car|0","car|1","car|2","car|3","train|0","train|1","train|2","train|3"];this.resize(this.save),this.cam.follow(.016,{lane:{x:0,lean:0},jump:{y:0}},!0,0,0),this.theme(0);let g=[],y=[...this.world.cache,...this.world.gates].flatMap(p=>[[p.g,ln.world],[p.d,ln.decal]]).concat(x.map(p=>[this.world.obj(p),ln.lit]));for(let[p,m]of y)if(p){let v=new ce(p,m);v.frustumCulled=!1,v.position.set(0,-900,0),e.add(v),g.push(v)}this.world.update(0),this.world.shadow(0,0,1,1,0),this.world.end(),this.gl.render(e,this.cam),g.forEach(p=>e.remove(p)),await n(1)}resize(t){let e=t.hd?1.5:1;this.gl.setPixelRatio(Math.max(.5,Math.min(devicePixelRatio,e)*Math.min(1,1920/innerWidth)*this.scale*(t.hd?1:.8))),this.gl.setSize(innerWidth,innerHeight,!1),this.parts&&(this.parts.visible=t.hd)}pace(t){if(t>200||document.hidden||(this.avg.push(t),this.avg.length<45))return;let e=this.avg.sort((n,s)=>n-s)[30];if(this.avg=[],e>21&&this.scale>.6){this.scale=Math.max(.6,this.scale*(e>34?.72:.86)),this.sick++;try{localStorage.hoppyScale=this.scale,this.sick>1&&(localStorage.hoppyLow="1")}catch{}this.resize(this.save)}}sparks(t,e,n,s){for(let r=0;r<s;r++){let a=this.burst.find(o=>!o.visible);if(!a)break;a.material.color.set(n),a.visible=!0,a.position.set(t,e,0),a.life=.44,a.vel=new Ci(Math.random()*6-3,Math.random()*5,Math.random()*3)}}theme(t){let e=t/240,n=Math.floor(e)%Zn,s=e%1,r=Yn((s-.93)/.14+0)+0,a=s>.93?(s-.93)/.14:s<.07?.5+s/.14:0,o=n,l=n,c=0;s>.93?(l=(n+1)%Zn,c=a):s<.07&&t>=240&&(o=(n+Zn-1)%Zn,c=a);let h=this.pal[o],d=this.pal[l],u=this.su;for(let[x,g]of[["top","top"],["hor","hor"],["far","far"],["near","near"],["fogc","fog"]])u[x].value.copy(h[g]).lerp(d[g],c);xn.fog.value.copy(u.fogc.value),xn.sunC.value.copy(h.sun).lerp(d.sun,c),xn.shC.value.copy(h.sh).lerp(d.sh,c),xn.lamp.value=h.lamp+(d.lamp-h.lamp)*c,u.rows.value.set(h.row,d.row,c),u.night.value=(o===5?1-c:0)+(l===5?c:0),o===5&&l===5&&(u.night.value=1),this.pu.col.value.copy(h.par).lerp(d.par,c),this.pu.kind.value=c<.5?h.k:d.k}draw(t,e,n,s,r){let a=this.time+=t,o=e.player,l=n?0:e.score.distance,c=this.hero,h=e.power.t;xn.time.value=a%1e3,this.theme(l),this.pu.dist.value=l%46e3;let d=n?.0016:.0019*Math.sin(l*.0085+.9)*Math.sin(l*.0031+1.3);xn.curve.value.set(d,n?4e-4:85e-5),this.su.turn.value=l*4e-4+d*60,this.world.update(l);for(let g of e.objects)this.world.show(g,a,!n&&(g.d>-.81||g.y>0||g.k==="train"&&g.d>-4.65||g.k==="car"&&g.d>-2.05));let u=n?0:o.lane.x,x=n?0:o.jump.y;this.world.shadow(u,.05,1.75-x*.2,1.4-x*.15,.62-x*.16),this.world.end(),c.root.position.set(u,x+.045,0),c.root.rotation.y=n?-.17:Math.PI-.26*o.lane.lean,c.animate(a,e,n,s,r),this.bubble.visible=!n&&!!(h[2]||e.power.grace),this.bubble.position.set(u,x+1.5,0),this.halos.forEach((g,y)=>{g.visible=!n&&!!h[y]&&y!==2,g.visible&&(g.position.set(u,x+.23+(y===0?1+.46*Math.sin(a*6):y===3?2.35:.06*y),0),g.rotation.x=1.57+.25*Math.sin(a*4+y),g.scale.setScalar(.84+.15*Math.sin(y+a*9)))});for(let g of this.burst)g.visible&&(g.position.addScaledVector(g.vel,t),g.vel.y-=10*t,g.life-=t,g.scale.setScalar(Math.max(0,g.life*3.2)),g.life<=0&&(g.visible=!1));this.shake*=Math.exp(-t*7),this.fast+=(+!!h[4]-this.fast)*(1-Math.exp(-t*5)),this.cam.follow(t,o,n,this.shake,this.fast),this.cam.updateMatrixWorld(),this.su.inv.value.multiplyMatrices(this.cam.matrixWorld,this.cam.projectionMatrixInverse),this.gl.render(this.scene,this.cam)}};var Gx=class{constructor(i){this.b=i,this.tick=0}enable(){if(!this.c){let i=this.c=new AudioContext;(this.mix=i.createDynamicsCompressor()).connect(i.destination),this.buf=i.createBuffer(1,i.sampleRate,i.sampleRate);let t=this.buf.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}this.c.resume()}tone(i,t,e,n,s="sine",r=0){let a=this.c,o=a.currentTime+r,l=a.createGain(),c;if(s==="air"){c=a.createBufferSource(),c.buffer=this.buf;let h=a.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(i,o),h.frequency.exponentialRampToValueAtTime(t,o+e),c.connect(h),h.connect(l)}else c=a.createOscillator(),c.type=s,c.frequency.setValueAtTime(i,o),c.frequency.exponentialRampToValueAtTime(t,o+e),c.connect(l);l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(n,o+.009),l.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(this.mix),c.start(o),c.stop(o+e+.01)}play(i){if(!this.c||!this.b.sound)return;let t=this.tone.bind(this);i==="foot"?(t(152,55,.082,.053),t(1600,440,.105,.046,"air")):i==="coin"?(t(1180,1220,.13,.066),t(1780,1810,.21,.043,"sine",.043)):i==="jump"?(t(310,910,.29,.064),t(1200,3300,.28,.045,"air")):i==="land"?(t(125,48,.16,.17),t(560,270,.18,.13,"air")):i==="slide"?t(3200,240,.55,.14,"air"):i==="crash"||i==="break"?(t(180,32,.59,.21,"triangle"),t(1900,90,.66,.32,"air")):i==="click"?t(670,430,.101,.055):[523,659,784,1046].forEach((e,n)=>t(e,e,.32,.079,"sine",n*.062))}update(i){let t=this.c;if(!t||t.currentTime<this.next)return;let e=this.tick++,n=e%16,s=[110,87.31,130.81,98][Math.floor(e/16)%4];this.next=t.currentTime+.126;let r=this.tone.bind(this);if(this.b.sound&&n%4===0&&r(i===4?710:260,480,.84,.026,"air"),!!this.b.music&&(n%4===0&&r(131,36,.22,.125),n%8===4&&r(1800,660,.19,.069,"air"),n%2&&r(8600,6800,.064,.042,"air"),[0,3,6,8,11,14].includes(n)&&r(s,s,.31,.092,"triangle"),[2,6,9,12,14].includes(n))){let a=s*[4,6,8,6,4,3,6,4][(e*3+Math.floor(e/16))%8];r(a,a,.33,.032),r(a*1.5,a*1.5,.29,.016,"sine",.126)}}},Jn=i=>document.getElementById(i),Ot=new of,Rr=new Gx(Ot),Bc=Jn("home"),pf=Jn("hud"),ff=Jn("layer"),Xe,Se,be="home",Ps=0,Ls=0,Cr="",Ir=performance.now(),Vx=0,Hx={logo:"M2 4h22l-3 5H4z M9 11h8l-5 11H6z",play:"M4 4l8 8-8 8m9-16 8 8-8 8",skin:"M8 3 2 7l3 5 2-1v10h10V11l2 1 3-5-6-4c0 5-8 5-8 0z",shop:"M4 7h16l1 14H3L4 7zm5 2V5a3 3 0 0 1 6 0v4",goals:"M6 4H3v17h18V4h-3M8 2h8v5H8zM8 14l3 3 6-6",settings:"M3 6h6m4 0h8M3 17h10m4 0h4M9 3h4v6H9zm4 11h4v6h-4z",pause:"M8 5v14m8-14v14",close:"M6 6l12 12M6 18 18 6",cup:"M7 3h10v6a5 5 0 0 1-10 0zM7 5H3q0 7 5 7m9-7h4q0 7-5 7M12 15v5m-4 1h8"},hi=i=>'<svg viewBox="0 0 24 24"><path d="'+Hx[i]+'" '+(i==="logo"?'fill="currentColor" stroke="none"':"")+"/></svg>",ui=(i,t,e="",n=!1)=>'<button data-key="'+i+'" class="'+e+'" '+(n?"disabled":"")+">"+t+"</button>",Zo="<i class=money></i>",Wx="<i class=gem></i>",zc=()=>"<div class=pill>"+Wx+Ot.gems+Zo+Ot.coins+"</div>",mf=[["meters",500,"Toplam 500 metre koş",80],["total",100,"100 altın topla",100],["items",5,"5 güçlendirme al",120],["jumps",25,"25 kez zıpla",80],["gems",10,"10 kristal bul",200],["best",8e3,"8.000 puana ulaş",250]];function gf(){Bc.innerHTML="<header><div class=brand>"+hi("logo")+' TUGRION</div><div class=btns style="margin:0">'+zc()+'<button data-key=settings aria-label="Ayarlar">'+hi("settings")+"</button></div></header><main><h1>HOPPY</h1><div class=kicker>CITY RUSH</div><button class=primary id=play data-key=start>"+hi("play")+" OYNA</button><nav>"+ui("skin",hi("skin")+"Karakterler")+ui("shop",hi("shop")+"Mağaza")+ui("goals",hi("goals")+"Görevler")+"</nav></main><footer><span>"+hi("cup")+" &nbsp; REKOR &nbsp; <b>"+Ot.best+"</b></span><span>01 &nbsp; / &nbsp; GÜNEŞ MEYDANI</span></footer>"}function Ns(i){if(Cr=i,ff.hidden=!i,!i)return;let t="<div class=row><h2>"+{settings:"Ayarlar",skin:"Karakterler",shop:"Mağaza",goals:"Görevler",pause:"Mola",end:"Koşu bitti"}[i]+"</h2>"+(i==="end"?"":'<button aria-label="Kapat" data-key=close>'+hi("close")+"</button>")+"</div>",e=(n,s)=>"<div class=row><span>"+n+"</span>"+s+"</div>";if(i==="settings"){for(let[n,s]of[["sound","Ses efektleri"],["music","Müzik"],["hd","Yüksek görüntü kalitesi"],["shake","Kamera sarsıntısı"]])t+=e(s,ui("toggle-"+n,Ot[n]?"Açık":"Kapalı",Ot[n]?"accent":""));t+="<p>A / D veya ← → ile şerit değiştir. W, ↑ veya boşluk ile zıpla. S veya ↓ ile kay ya da havadan hızla in. Esc ile duraklat.</p><p>Telefonda istediğin yöne kaydır. Altınlar güvenli rotayı gösterir. Kırmızı bariyerden atla, turkuaz tabelanın altından kay.</p>"}if(i==="skin"&&(t+=e("Hoppy • Fular ve deri seti",zc()),Er.forEach(([n,s,r,a],o)=>{let l=Ot.owned.includes(o);t+=e('<i class=swatch style="background:#'+s.toString(16).padStart(6,"0")+'"></i>'+n,ui("wear-"+o,Ot.skin===o?"Seçili":l?"Kuşan":Zo+a,"",Ot.skin===o||!l&&Ot.coins<a))}),t+="<p>Kristaller koleksiyonuna eklenir ve her biri 20 altın kazandırır.</p>"),i==="goals"&&mf.forEach(([n,s,r,a],o)=>{let l=Math.floor(Ot[n]),c=Ot.claimed.includes(o);t+=e(r+"<br><small>"+Math.min(l,s)+" / "+s+"</small>",ui("get-"+o,c?"Alındı":Zo+" +"+a,"",c||l<s))}),i==="shop"&&(t+=e("Kalıcı geliştirmeler",zc()),Pc.forEach((n,s)=>{let r=Ot.up[s],a=75*(r+1);t+=e(n+" • "+r+"/5<br><small>"+["+2 sn çekim","+2 sn yüksek atlayış","+0,35 sn darbe sonrası koruma","+2 sn çift puan","+0,6 sn turbo"][s]+"</small>",ui("buy-"+s,r===5?"Tamam":Zo+a,"",r===5||Ot.coins<a))})),i==="pause"||i==="end"){let n=Se.score;t+="<div class=big>"+Math.floor(n.points)+"</div>"+e("Mesafe","<b>"+Math.floor(n.distance)+" m</b>")+e("Kazanılan altın","<b>"+n.gold+"</b>")+e("Kristal","<b>"+n.gems+"</b>")+e("Rekor","<b>"+Ot.best+"</b>")+"<div class=btns>"+ui("home","Ana menü")+ui(i==="pause"?"resume":"start",i==="pause"?"Devam":"Tekrar oyna","primary")+"</div>"}ff.innerHTML="<article>"+t+"</article>"}function Xx(i,t){if(i==="release")return Xe.world.hide(t);Rr.play(i),t&&Xe.sparks(t.x,t.y,i==="coin"?16764472:i==="gem"?4848860:br[+i[1]],i==="coin"?5:20),(i==="crash"||i==="break")&&(Ot.shake&&(Xe.shake=.48),Xe.sparks(Se.player.lane.x,1.1,16762431,23)),i==="crash"&&(be="dead",Ps=0,pf.hidden=!0)}function kc(i){Se&&Se.objects.forEach(t=>Xe.world.hide(t)),Se=new lf(Ot,Xx),be=i,Ps=Ls=Vx=0,Bc.hidden=i!=="home",pf.hidden=!Bc.hidden,Ns(""),gf(),Ir=performance.now()}function Jo(){be==="run"&&(be="pause",Ot.commit(),Ns("pause"))}function xf(i){if(i==="pause")return Jo();if(i==="resume"||i==="close"){be==="pause"&&(be="run",Ir=performance.now()),Ns("");return}if(i==="start")return kc("run");if(i==="home")return be==="pause"&&(Ot.best=Math.max(Ot.best,Math.floor(Se.score.points)),Ot.commit()),kc("home");let[t,e]=i.split("-"),n=+e;if(!e)return Ns(i);if(t==="toggle"&&(Ot[e]=!Ot[e],Xe.resize(Ot)),t==="wear"){if(!Ot.owned.includes(n)){let s=Er[n][3];if(Ot.coins<s)return;Ot.coins-=s,Ot.owned.push(n)}Ot.skin=n,Xe.hero.dress(n),Ls=1,Cr=""}if(t==="buy"){let s=75*(Ot.up[n]+1);if(Ot.up[n]>=5||s>Ot.coins)return;Ot.coins-=s,Ot.up[n]++}if(t==="get"){let[s,r,,a]=mf[n];if(Ot[s]<r||Ot.claimed.includes(n))return;Ot.coins+=a,Ot.claimed.push(n),Ls=1,Rr.play("gem")}Ot.commit(),gf(),Ns(Cr)}document.addEventListener("click",i=>{let t=i.target.closest?.("button")?.dataset.key;if(t){try{Rr.enable(),Rr.play("click")}catch{}xf(t)}});addEventListener("keydown",i=>{if(i.repeat||!Xe)return;if(i.code==="Escape"){be==="run"?Jo():Cr&&be!=="end"&&xf("close");return}let t={KeyA:-1,ArrowLeft:-1,KeyD:1,ArrowRight:1,Space:2,KeyW:2,ArrowUp:2,KeyS:-2,ArrowDown:-2}[i.code];be==="run"&&t?(i.preventDefault(),Se.player.input(t)):i.code==="Enter"&&!Cr&&be==="home"&&Jn("play").click()});var Ii;addEventListener("pointerdown",i=>{be==="run"&&!i.target.closest?.("button")&&(Ii=i)});function _f(i){if(!Ii||be!=="run"||i.pointerId!==Ii.pointerId)return;let t=i.clientX-Ii.clientX,e=i.clientY-Ii.clientY;Math.max(Math.abs(t),Math.abs(e))>21&&(Se.player.input(Math.abs(t)>Math.abs(e)?Math.sign(t):-2*Math.sign(e)),Ii=null)}addEventListener("pointermove",_f);addEventListener("pointerup",i=>{_f(i),Ii=null});addEventListener("pointercancel",()=>Ii=null);addEventListener("blur",Jo);document.addEventListener("visibilitychange",()=>{document.hidden&&(Jo(),Ot.commit())});addEventListener("resize",()=>{Xe&&(Xe.resize(Ot),(be==="pause"||be==="end")&&Xe.draw(0,Se,!1,Ps,0))});function qx(){let i=Se.score,t=i.distance,e=Ho(t),n=Se.objects.find(a=>!a.y&&a.d>0&&a.d<Se.speed*.74&&Math.abs(a.x-Se.player.lane.x)<1.26),s=n&&!Se.power.t[4]?n.k==="arch"?"↓  Kay":["bar","box","bin","log"].includes(n.k)?"↑  Zıpla":"":"";for(let[a,o]of Object.entries({pts:Math.floor(i.points),best:Ot.best,dist:Math.floor(t)+" m",cash:i.gold,district:t%240<25?af[e]:"",hint:s})){let l=Jn(a);l.textContent!==String(o)&&(l.textContent=o),l.hidden=o===""}let r=Se.power.t.map((a,o)=>a?'<div style="border-color:#'+br[o].toString(16).padStart(6,"0")+'">'+Pc[o]+(o===2?"":" • "+Math.ceil(a)+" sn")+"</div>":"").join("");r!==df&&(Jn("effects").innerHTML=df=r)}var df="";function vf(i){let t=Math.max(0,Math.min(.1,(i-Ir)/1e3));if(Xe.pace(t*1e3),Ir=i,be==="run"){let e=t>1e-5?Math.max(1,Math.ceil(t*120-.01)):0;for(let n=0;n<e&&!Se.dead;n++)Se.step(t/e);qx(),Rr.update(Ho(Se.score.distance))}be==="dead"&&(Ps+=t)>.87&&(be="end",Ns("end")),be==="pause"||be==="end"?Xe.draw(0,Se,!1,Ps,0):(Ls=Math.max(0,Ls-t),Xe.draw(t,Se,be==="home",Ps,Ls)),requestAnimationFrame(vf)}(async()=>{try{let i=Jn("loading"),t=document.fonts;await Promise.race([Promise.all([t.load("italic 900 40px C"),t.load("700 16px B")]),new Promise(n=>setTimeout(n,2500))]);let e=new qo(Jn("screen3"),Ot);await e.load(n=>{i.innerHTML='HOPPY<i class=lb><b style="width:'+Math.round(n*100)+'%"></b></i>'}),Xe=e,Jn("pause").innerHTML=hi("pause"),kc("home"),Xe.draw(0,Se,!0,0,0),i.hidden=!0,Ir=performance.now(),requestAnimationFrame(vf)}catch(i){Jn("loading").textContent="Ekran kartı başlatılamadı • "+i.message,console.error(i)}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

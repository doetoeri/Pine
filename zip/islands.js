(()=>{var Qo=[-36,18],Xi=[-1,1].map(i=>({side:i,x:i*10,z:18,name:i<0?"서도 선착장":"동도 선착장",pier:!0})),xn=i=>i<0?"서도":"동도",Ko=384,$c=(i,t)=>1+.052*Math.sin(3*t+i*1.33)+.045*Math.cos(5*t-i*.91)+.029*Math.sin(7*t+.72*i)+.018*Math.cos(11*t+i*.56),Hf=[-1,1].map(i=>Array.from({length:Ko+1},(t,e)=>$c(i,e*Math.PI*2/Ko)));function zr(i,t,e=1){let n=$c(i,t)*e;return[78*i+61.5*n*Math.cos(t),54*n*Math.sin(t)]}function _n(i,t=.835,e=192){return Array.from({length:e+1},(n,s)=>zr(i,s*2*Math.PI/e,t))}function ai(i,t){let e=(i-(i<0?-78:78))/61.5,n=t/54,s=Math.atan2(n,e);s<0&&(s+=2*Math.PI),s*=Ko/(2*Math.PI);let r=s|0,a=Hf[+(i>=0)];return Math.sqrt(e*e+n*n)/(a[r]+(a[r+1]-a[r])*(s-r))}function Or(i,t){let e=1;for(;e<52&&ai(e*i,t)>1;)e+=.125;return e}var Ds=[-Or(-1,-10)-1,Or(1,-10)+1],Br=[-Or(-1,18)-2.1,Or(1,18)+2.1];function oi(i){let[t,e]=Ds;return .12+1.74*Math.sin(Math.PI*Math.max(0,Math.min(1,(i-t)/(e-t))))**2}function qi(i,t){return Math.max(0,Math.min(1,(8-Math.hypot((i-99)*1.02,t+26))*.24))*1.45}function Vf(i,t){return Math.abs(t- -10)<2.15&&i>=Ds[0]&&i<=Ds[1]?oi(i):Math.abs(t-18)<1.84&&Math.abs(i)>=10-1.5&&i>=Br[0]&&i<=Br[1]?.22:null}function jo(i,t){let e=Vf(i,t);return e!==null?e:ai(i,t)>.994?null:qi(i,t)}function Kc(i,t){let e=t*t*(3-2*t);return[i*(10*(1-2*e)),18+Math.sin(Math.PI*e)*8.8]}var kr=[[[-131,-9],[-114,-7],[-96,-6],[-78,0],[-56,-8],[-41,-10],[-22,-10]],[[-128,14],[-108,20],[-83,19],[-61,25],[-49,18],[-32,18],[-20,18]],[[-98,-44],[-102,-30],[-96,-6],[-108,20],[-96,42]],[[-57,-39],[-64,-22],[-56,-8],[-49,18],[-59,39]],[[-79,-43],[-79,-29],[-78,0],[-83,19],[-81,42]],[[24,-10],[42,-10],[65,-3],[82,-6],[99,-22],[122,-17],[128,-5]],[[22,18],[46,18],[65,14],[87,23],[108,16],[128,9]],[[63,-44],[60,-30],[65,-3],[65,14],[56,39]],[[90,-43],[82,-26],[82,-6],[87,23],[91,44]],[[111,-35],[99,-22],[108,16],[109,34]],[[39,-10],[46,18],[45,32]]],Gr=[[-113,-17,0],[-119,4,0],[-95,28,0],[-87,-15,0],[-99,-14,2],[-88,5,0],[-75,26,0],[-70,10,0],[-60,16,2],[-47,9,0],[-53,-20,0],[-71,-31,0],[-40,-18,0],[-36,-2,0],[40,-17,0],[45,6,0],[55,-3,2],[52,28,0],[68,-24,0],[75,-15,2],[76,5,0],[82,31,0],[94,12,0],[105,1,0],[116,19,0],[117,-9,2],[91,-13,0],[70,32,0],[92,31,0]],Qc=[[-36,12,"clock"],[-79,-18,"windmill"],[-99,6,"windmill"],[-48,29,"beacon"],[40,23,"beacon"],[117,4,"beacon"],[72,21,"windmill"],[51,-25,"pagoda"],[-84,25,"stall"],[-74,17,"stall"],[53,16,"stall"],[54,10,"stall"],[72,10,"stall"],[73,16,"stall"]];function jc(i,t,e,n=!1){n?(i.armed=!1,i.phase=1):(t>1.29&&(i.armed=!0,i.phase=0),i.armed&&t<.93&&(i.armed=!1,i.phase=0),!i.armed&&i.phase<1&&(i.phase=Math.min(1,i.phase+Math.min(e,.14)/.56)));let s=i.phase??1,r=s-1,a=.025+.975*(1+2.93*r*r*r+1.93*r*r),o=s>=1/1.21?0:.65*Math.sin(Math.PI*s*1.21)**2;return{scale:a,leap:o,active:!i.armed&&s<1}}var Ya="187";var Lh=0,Ul=1,Dh=2;var Ui=1,Nh=2,bs=3,Nn=0,Ye=1,cn=2,Fi=0,ws=1,Fl=2,Ol=3,Bl=4,Uh=5;var Oi=100,Fh=101,Oh=102,Bh=103,zh=104,kh=200,Gh=201,Hh=202,Vh=203,zl=204,kl=205,Wh=206,Xh=207,qh=208,Yh=209,Zh=210,Jh=211,$h=212,Kh=213,Qh=214,fa=0,da=1,pa=2,os=3,ma=4,ga=5,xa=6,_a=7,Za=0,jh=1,tu=2,Sn=0,Gl=1,Hl=2,Vl=3,Wl=4,Xl=5,ql=6,Yl=7;var Zl=300,Bi=301,Ts=302,Ja=303,$a=304,Ii=1e3,Cn=1001,va=1002,De=1003,eu=1004;var pr=1005;var Xe=1006,Ka=1007;var bn=1008;var Ke=1009,Jl=1010,$l=1011,Es=1012,Qa=1013,wn=1014,Tn=1015,pn=1016,ja=1017,to=1018,zi=1020,Kl=35902,Ql=35899,jl=1021,tc=1022,En=1023,qn=1026,$n=1027,ec=1028,eo=1029,Mi=1030,no=1031;var io=1033,mr=33776,gr=33777,xr=33778,_r=33779,so=35840,ro=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,uo=37488,fo=37489,vr=37490,po=37491,mo=37808,go=37809,xo=37810,_o=37811,vo=37812,yo=37813,Mo=37814,So=37815,bo=37816,wo=37817,To=37818,Eo=37819,Ao=37820,Ro=37821,Co=36492,Po=36494,Io=36495,Lo=36283,Do=36284,yr=36285,No=36286;var Ws=2300,ya=2301,ha=2302,bl=2303,wl=2400,Tl=2401,El=2402;var nu=3200;var Uo=0,iu=1,Kn="",Se="srgb",ls="srgb-linear",Xs="linear",fe="srgb";var ua=7680;var su=519,ru=512,au=513,ou=514,nc=515,lu=516,cu=517,ic=518,sc=519,hu=35044;var rc="300 es",un=2e3,cs=2001;function Wf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uu(){let i=qs("canvas");return i.style.display="block",i}var th={},hs=null;function ac(...i){let t="THREE."+i.shift();hs?hs("log",t,...i):console.log(t,...i)}function fu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=fu(i);let t="THREE."+i.shift();if(hs)hs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=fu(i);let t="THREE."+i.shift();if(hs)hs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zs(...i){let t=i.join(" ");t in th||(th[t]=!0,$t(...i))}function du(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pu={[fa]:fa,[pa]:xa,[ma]:ma,[os]:ga,[da]:da,[xa]:pa,[_a]:_a,[ga]:os},In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eh=1234567,ks=Math.PI/180,us=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function oc(i,t){return(i%t+t)%t}function qf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yf(i,t,e){return i!==t?(e-i)/(t-i):0}function Gs(i,t,e){return(1-e)*i+e*t}function Zf(i,t,e,n){return Gs(i,t,1-Math.exp(-e*n))}function Jf(i,t=1){return t-Math.abs(oc(i,t*2)-t)}function $f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Kf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Qf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function jf(i,t){return i+Math.random()*(t-i)}function td(i){return i*(.5-Math.random())}function ed(i){i!==void 0&&(eh=i);let t=eh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nd(i){return i*ks}function id(i){return i*us}function sd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function rd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ad(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),f=a((t+n)/2),h=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*f,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*f,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*f,o*c);break;case"XZX":i.set(o*f,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*f,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*f,o*c);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mu(i,t){if(t.constructor===Float32Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function gu(i,t){if(t.constructor===Float32Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Un={DEG2RAD:ks,RAD2DEG:us,generateUUID:ki,clamp:re,euclideanModulo:oc,mapLinear:qf,inverseLerp:Yf,lerp:Gs,damp:Zf,pingpong:Jf,smoothstep:$f,smootherstep:Kf,randInt:Qf,randFloat:jf,randFloatSpread:td,seededRandom:ed,degToRad:nd,radToDeg:id,isPowerOfTwo:sd,ceilPowerOfTwo:rd,floorPowerOfTwo:lc,setQuaternionFromProperEuler:ad,normalize:gu,denormalize:mu},mc=class mc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mc.prototype.isVector2=!0;var Dt=mc,Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],d=r[a+0],p=r[a+1],m=r[a+2],M=r[a+3];if(h!==M||l!==d||c!==p||f!==m){let g=l*d+c*p+f*m+h*M;g<0&&(d=-d,p=-p,m=-m,M=-M,g=-g);let u=1-o;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);u=Math.sin(u*y)/b,o=Math.sin(o*y)/b,l=l*u+d*o,c=c*u+p*o,f=f*u+m*o,h=h*u+M*o}else{l=l*u+d*o,c=c*u+p*o,f=f*u+m*o,h=h*u+M*o;let y=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=y,c*=y,f*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+f*h+l*p-c*d,t[e+1]=l*m+f*d+c*h-o*p,t[e+2]=c*m+f*p+o*d-l*h,t[e+3]=f*m-o*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),h=o(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*f*h+c*p*m,this._y=c*p*h-d*f*m,this._z=c*f*m+d*p*h,this._w=c*f*h-d*p*m;break;case"YXZ":this._x=d*f*h+c*p*m,this._y=c*p*h-d*f*m,this._z=c*f*m-d*p*h,this._w=c*f*h+d*p*m;break;case"ZXY":this._x=d*f*h-c*p*m,this._y=c*p*h+d*f*m,this._z=c*f*m+d*p*h,this._w=c*f*h-d*p*m;break;case"ZYX":this._x=d*f*h-c*p*m,this._y=c*p*h+d*f*m,this._z=c*f*m-d*p*h,this._w=c*f*h+d*p*m;break;case"YZX":this._x=d*f*h+c*p*m,this._y=c*p*h+d*f*m,this._z=c*f*m-d*p*h,this._w=c*f*h-d*p*m;break;case"XZY":this._x=d*f*h-c*p*m,this._y=c*p*h-d*f*m,this._z=c*f*m+d*p*h,this._w=c*f*h+d*p*m;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gc=class gc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gc.prototype.isVector3=!0;var $=gc,tl=new $,nh=new Ln,xc=class xc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],d=n[2],p=n[5],m=n[8],M=s[0],g=s[3],u=s[6],y=s[1],b=s[4],S=s[7],T=s[2],_=s[5],x=s[8];return r[0]=a*M+o*y+l*T,r[3]=a*g+o*b+l*_,r[6]=a*u+o*S+l*x,r[1]=c*M+f*y+h*T,r[4]=c*g+f*b+h*_,r[7]=c*u+f*S+h*x,r[2]=d*M+p*y+m*T,r[5]=d*g+p*b+m*_,r[8]=d*u+p*S+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,d=o*l-f*r,p=c*r-a*l,m=e*h+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=h*M,t[1]=(s*c-f*n)*M,t[2]=(o*n-s*a)*M,t[3]=d*M,t[4]=(f*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=p*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(t,e)),this}rotate(t){return zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-t)),this}translate(t,e){return zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xc.prototype.isMatrix3=!0;var Qt=xc,el=new Qt,ih=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function od(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?Xs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:t,whitePoint:n,transfer:Xs,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),i}var le=od();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yi,Ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yi===void 0&&(Yi=qs("canvas")),Yi.width=t.width,Yi.height=t.height;let s=Yi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Yi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ld=0,fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nl(s[a].image)):r.push(nl(s[a]))}else r=nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var cd=0,il=new $,qe=class i extends In{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Xe,a=bn,o=En,l=Ke,c=i.DEFAULT_ANISOTROPY,f=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=ki(),this.name="",this.source=new fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ii:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ii:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Zl;qe.DEFAULT_ANISOTROPY=1;var _c=class _c{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],d=l[1],p=l[5],m=l[9],M=l[2],g=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+M)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(p+1)/2,T=(u+1)/2,_=(f+d)/4,x=(h+M)/4,v=(m+g)/4;return b>S&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=_/n,r=x/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=_/s,r=v/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=v/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-M)*(h-M)+(d-f)*(d-f));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-M)/y,this.z=(d-f)/y,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_c.prototype.isVector4=!0;var ve=_c,Sa=class extends In{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ne=class extends Sa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ys=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ba=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qa=class qa{constructor(t,e,n,s,r,a,o,l,c,f,h,d,p,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,h,d,p,m,M,g)}set(t,e,n,s,r,a,o,l,c,f,h,d,p,m,M,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=h,u[14]=d,u[3]=p,u[7]=m,u[11]=M,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),a=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*f,p=a*h,m=o*f,M=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=p+m*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*f,p=l*h,m=c*f,M=c*h;e[0]=d+M*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=p*o-m,e[6]=M+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*f,p=l*h,m=c*f,M=c*h;e[0]=d-M*o,e[4]=-a*h,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*f,e[9]=M-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*f,p=a*h,m=o*f,M=o*h;e[0]=l*f,e[4]=m*c-p,e[8]=d*c+M,e[1]=l*h,e[5]=M*c+d,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,m=o*l,M=o*c;e[0]=l*f,e[4]=M-d*h,e[8]=m*h+p,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=p*h+m,e[10]=d-M*h}else if(t.order==="XZY"){let d=a*l,p=a*c,m=o*l,M=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=d*h+M,e[5]=a*f,e[9]=p*h-m,e[2]=m*h-p,e[6]=o*f,e[10]=M*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hd,t,ud)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),li.crossVectors(n,en),li.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),li.crossVectors(n,en)),li.normalize(),Hr.crossVectors(en,li),s[0]=li.x,s[4]=Hr.x,s[8]=en.x,s[1]=li.y,s[5]=Hr.y,s[9]=en.y,s[2]=li.z,s[6]=Hr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],d=n[9],p=n[13],m=n[2],M=n[6],g=n[10],u=n[14],y=n[3],b=n[7],S=n[11],T=n[15],_=s[0],x=s[4],v=s[8],C=s[12],A=s[1],I=s[5],B=s[9],L=s[13],R=s[2],N=s[6],U=s[10],z=s[14],it=s[3],J=s[7],X=s[11],et=s[15];return r[0]=a*_+o*A+l*R+c*it,r[4]=a*x+o*I+l*N+c*J,r[8]=a*v+o*B+l*U+c*X,r[12]=a*C+o*L+l*z+c*et,r[1]=f*_+h*A+d*R+p*it,r[5]=f*x+h*I+d*N+p*J,r[9]=f*v+h*B+d*U+p*X,r[13]=f*C+h*L+d*z+p*et,r[2]=m*_+M*A+g*R+u*it,r[6]=m*x+M*I+g*N+u*J,r[10]=m*v+M*B+g*U+u*X,r[14]=m*C+M*L+g*z+u*et,r[3]=y*_+b*A+S*R+T*it,r[7]=y*x+b*I+S*N+T*J,r[11]=y*v+b*B+S*U+T*X,r[15]=y*C+b*L+S*z+T*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],d=t[10],p=t[14],m=t[3],M=t[7],g=t[11],u=t[15],y=l*p-c*d,b=o*p-c*h,S=o*d-l*h,T=a*p-c*f,_=a*d-l*f,x=a*h-o*f;return e*(M*y-g*b+u*S)-n*(m*y-g*T+u*_)+s*(m*b-M*T+u*x)-r*(m*S-M*_+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],d=t[10],p=t[11],m=t[12],M=t[13],g=t[14],u=t[15],y=e*o-n*a,b=e*l-s*a,S=e*c-r*a,T=n*l-s*o,_=n*c-r*o,x=s*c-r*l,v=f*M-h*m,C=f*g-d*m,A=f*u-p*m,I=h*g-d*M,B=h*u-p*M,L=d*u-p*g,R=y*L-b*B+S*I+T*A-_*C+x*v;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/R;return t[0]=(o*L-l*B+c*I)*N,t[1]=(s*B-n*L-r*I)*N,t[2]=(M*x-g*_+u*T)*N,t[3]=(d*_-h*x-p*T)*N,t[4]=(l*A-a*L-c*C)*N,t[5]=(e*L-s*A+r*C)*N,t[6]=(g*S-m*x-u*b)*N,t[7]=(f*x-d*S+p*b)*N,t[8]=(a*B-o*A+c*v)*N,t[9]=(n*A-e*B-r*v)*N,t[10]=(m*_-M*S+u*y)*N,t[11]=(h*S-f*_-p*y)*N,t[12]=(o*C-a*I-l*v)*N,t[13]=(e*I-n*C+s*v)*N,t[14]=(M*b-m*T-g*y)*N,t[15]=(f*T-h*b+d*y)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,d=r*c,p=r*f,m=r*h,M=a*f,g=a*h,u=o*h,y=l*c,b=l*f,S=l*h,T=n.x,_=n.y,x=n.z;return s[0]=(1-(M+u))*T,s[1]=(p+S)*T,s[2]=(m-b)*T,s[3]=0,s[4]=(p-S)*_,s[5]=(1-(d+u))*_,s[6]=(g+y)*_,s[7]=0,s[8]=(m+b)*x,s[9]=(g-y)*x,s[10]=(1-(d+M))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Zi.set(s[0],s[1],s[2]).length(),o=Zi.set(s[4],s[5],s[6]).length(),l=Zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vn.copy(this);let c=1/a,f=1/o,h=1/l;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=f,vn.elements[5]*=f,vn.elements[6]*=f,vn.elements[8]*=h,vn.elements[9]*=h,vn.elements[10]*=h,e.setFromRotationMatrix(vn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=un,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===un)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===cs)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=un,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===un)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===cs)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};qa.prototype.isMatrix4=!0;var pe=qa,Zi=new $,vn=new pe,hd=new $(0,0,0),ud=new $(1,1,1),li=new $,Hr=new $,en=new $,rh=new pe,ah=new Ln,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ah.setFromEuler(this),this.setFromQuaternion(ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fd=0,oh=new $,Ji=new Ln,kn=new pe,Vr=new $,Ns=new $,dd=new $,pd=new Ln,lh=new $(1,0,0),ch=new $(0,1,0),hh=new $(0,0,1),uh={type:"added"},md={type:"removed"},$i={type:"childadded",child:null},sl={type:"childremoved",child:null},He=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new Yn,n=new Ln,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Qt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(lh,t)}rotateY(t){return this.rotateOnAxis(ch,t)}rotateZ(t){return this.rotateOnAxis(hh,t)}translateOnAxis(t,e){return oh.copy(t).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lh,t)}translateY(t){return this.translateOnAxis(ch,t)}translateZ(t){return this.translateOnAxis(hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vr.copy(t):Vr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Ns,Vr,this.up):kn.lookAt(Vr,Ns,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(kn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uh),$i.child=t,this.dispatchEvent($i),$i.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(md),sl.child=t,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uh),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};He.DEFAULT_UP=new $(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},gd={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),u=this._getHandJoint(c,M);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=oc(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=rl(a,r,t+1/3),this.g=rl(a,r,t),this.b=rl(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=xu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return le.workingToColorSpace(Ge.copy(this),t),Math.round(re(Ge.r*255,0,255))*65536+Math.round(re(Ge.g*255,0,255))*256+Math.round(re(Ge.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Se){le.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Wr);let n=Gs(ci.h,Wr.h,e),s=Gs(ci.s,Wr.s,e),r=Gs(ci.l,Wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new jt;jt.NAMES=xu;var ms=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yn=new $,Gn=new $,al=new $,Hn=new $,Ki=new $,Qi=new $,fh=new $,ol=new $,ll=new $,cl=new $,hl=new ve,ul=new ve,fl=new ve,di=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),Gn.subVectors(n,e),al.subVectors(t,e);let a=yn.dot(yn),o=yn.dot(Gn),l=yn.dot(al),c=Gn.dot(Gn),f=Gn.dot(al),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-o*f)*d,m=(a*f-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return hl.setScalar(0),ul.setScalar(0),fl.setScalar(0),hl.fromBufferAttribute(t,e),ul.fromBufferAttribute(t,n),fl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hl,r.x),a.addScaledVector(ul,r.y),a.addScaledVector(fl,r.z),a}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),Gn.subVectors(t,e),yn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),yn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ki.subVectors(s,n),Qi.subVectors(r,n),ol.subVectors(t,n);let l=Ki.dot(ol),c=Qi.dot(ol);if(l<=0&&c<=0)return e.copy(n);ll.subVectors(t,s);let f=Ki.dot(ll),h=Qi.dot(ll);if(f>=0&&h<=f)return e.copy(s);let d=l*h-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(Ki,a);cl.subVectors(t,r);let p=Ki.dot(cl),m=Qi.dot(cl);if(m>=0&&p<=m)return e.copy(r);let M=p*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Qi,o);let g=f*m-p*h;if(g<=0&&h-f>=0&&p-m>=0)return fh.subVectors(r,s),o=(h-f)/(h-f+(p-m)),e.copy(s).addScaledVector(fh,o);let u=1/(g+M+d);return a=M*u,o=d*u,e.copy(n).addScaledVector(Ki,a).addScaledVector(Qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zn=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),qr.subVectors(this.max,Us),ji.subVectors(t.a,Us),ts.subVectors(t.b,Us),es.subVectors(t.c,Us),hi.subVectors(ts,ji),ui.subVectors(es,ts),Ei.subVectors(ji,es);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ei.z,Ei.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ei.z,0,-Ei.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ei.y,Ei.x,0];return!dl(e,ji,ts,es,qr)||(e=[1,0,0,0,1,0,0,0,1],!dl(e,ji,ts,es,qr))?!1:(Yr.crossVectors(hi,ui),e=[Yr.x,Yr.y,Yr.z],dl(e,ji,ts,es,qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vn=[new $,new $,new $,new $,new $,new $,new $,new $],Mn=new $,Xr=new Zn,ji=new $,ts=new $,es=new $,hi=new $,ui=new $,Ei=new $,Us=new $,qr=new $,Yr=new $,Ai=new $;function dl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ai.fromArray(i,r);let o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=t.dot(Ai),c=e.dot(Ai),f=n.dot(Ai);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Ee=new $,Zr=new Dt,xd=0,Pn=class extends In{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gu(t,this.array)}};var Zs=class extends Pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Js=class extends Pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ae=class extends Pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},_d=new Zn,Fs=new $,pl=new $,gs=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_d.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);let e=Fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(pl)),this.expandByPoint(Fs.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vd=0,hn=new pe,ml=new He,ns=new $,nn=new Zn,Os=new Zn,Le=new $,dn=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wf(t)?Js:Zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return ml.lookAt(t),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(nn.min,Os.min),nn.expandByPoint(Le),Le.addVectors(nn.max,Os.max),nn.expandByPoint(Le)):(nn.expandByPoint(Os.min),nn.expandByPoint(Os.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Le.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(t,c),Le.add(ns)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new $,l[C]=new $;let f=new $,h=new $,d=new $,p=new Dt,m=new Dt,M=new Dt,g=new $,u=new $;function y(C,A,I){c[C]=c[A]=c[I]=1,f.fromBufferAttribute(n,C),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,I),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),M.fromBufferAttribute(r,I),h.sub(f),d.sub(f),m.sub(p),M.sub(p);let B=1/(m.x*M.y-M.x*m.y);isFinite(B)&&(g.copy(h).multiplyScalar(M.y).addScaledVector(d,-m.y).multiplyScalar(B),u.copy(d).multiplyScalar(m.x).addScaledVector(h,-M.x).multiplyScalar(B),o[C].add(g),o[A].add(g),o[I].add(g),l[C].add(u),l[A].add(u),l[I].add(u))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,A=b.length;C<A;++C){let I=b[C],B=I.start,L=I.count;for(let R=B,N=B+L;R<N;R+=3)y(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let S=new $,T=new $,_=new $,x=new $;function v(C){_.fromBufferAttribute(s,C),x.copy(_);let A=o[C];S.copy(A),S.sub(_.multiplyScalar(_.dot(A))).normalize(),T.crossVectors(x,A);let B=T.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,B)}for(let C=0,A=n.count;C<A;++C)c[C]&&v(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new $,r=new $,a=new $,o=new $,l=new $,c=new $,f=new $,h=new $;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),M=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,d=new c.constructor(l.length*f),p=0,m=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*f;for(let u=0;u<f;u++)d[m++]=c[p++]}return new Pn(d,f,h)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let d=c[f],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let d=0,p=h.length;d<p;d++)f.push(h[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gl=new $,yd=new $,Md=new Qt,sn=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gl.subVectors(n,e).cross(yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Md.getNormalMatrix(t),s=this.coplanarPoint(gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sd=0,pi=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=ws,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=kl,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new sn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wn=new $,xl=new $,Jr=new $,$r=new $,$s=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xl.copy(t).add(e).multiplyScalar(.5),Jr.copy(e).sub(t).normalize(),$r.copy(this.origin).sub(xl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Jr),o=$r.dot(this.direction),l=-$r.dot(Jr),c=$r.lengthSq(),f=Math.abs(1-a*a),h,d,p,m;if(f>0)if(h=a*l-o,d=a*o-l,m=r*f,h>=0)if(d>=-m)if(d<=m){let M=1/f;h*=M,d*=M,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(xl).addScaledVector(Jr,d),p}intersectSphere(t,e){if(t.radius<0)return null;Wn.subVectors(t.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,d=t.y-a.y,p=t.z-a.z,m=e.x-a.x,M=e.y-a.y,g=e.z-a.z,u=n.x-a.x,y=n.y-a.y,b=n.z-a.z,S=Math.abs(l),T=Math.abs(c),_=Math.abs(f),x,v,C,A,I,B,L,R,N,U,z,it;if(S>=T&&S>=_?(C=l,B=h,N=m,it=u,l>=0?(x=c,v=f,A=d,I=p,L=M,R=g,U=y,z=b):(x=f,v=c,A=p,I=d,L=g,R=M,U=b,z=y)):T>=_?(C=c,B=d,N=M,it=y,c>=0?(x=f,v=l,A=p,I=h,L=g,R=m,U=b,z=u):(x=l,v=f,A=h,I=p,L=m,R=g,U=u,z=b)):(C=f,B=p,N=g,it=b,f>=0?(x=l,v=c,A=h,I=d,L=m,R=M,U=u,z=y):(x=c,v=l,A=d,I=h,L=M,R=m,U=y,z=u)),C===0)return null;let J=x/C,X=v/C,et=1/C,ft=A-J*B,vt=I-X*B,tt=L-J*N,xt=R-X*N,bt=U-J*it,G=z-X*it,P=bt*xt-G*tt,F=ft*G-vt*bt,V=tt*vt-xt*ft;if(s){if(P<0||F<0||V<0)return null}else if((P<0||F<0||V<0)&&(P>0||F>0||V>0))return null;let H=P+F+V;if(H===0)return null;let K=et*(P*B+F*N+V*it);return(H>0?K<0:K>0)?null:this.at(K/H,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mi=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dh=new pe,Ri=new $s,Kr=new gs,ph=new $,Qr=new $,jr=new $,ta=new $,_l=new $,ea=new $,mh=new $,na=new $,we=class extends He{constructor(t=new dn,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],h=r[l];f!==0&&(_l.fromBufferAttribute(h,t),a?ea.addScaledVector(_l,f):ea.addScaledVector(_l.sub(e),f))}e.add(ea)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(Kr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Kr,ph)===null||Ri.origin.distanceToSquared(ph)>(t.far-t.near)**2))&&(dh.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(dh),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=d.length;m<M;m++){let g=d[m],u=a[g.materialIndex],y=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let S=y,T=b;S<T;S+=3){let _=o.getX(S),x=o.getX(S+1),v=o.getX(S+2);s=ia(this,u,t,n,c,f,h,_,x,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let g=m,u=M;g<u;g+=3){let y=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);s=ia(this,a,t,n,c,f,h,y,b,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=d.length;m<M;m++){let g=d[m],u=a[g.materialIndex],y=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=y,T=b;S<T;S+=3){let _=S,x=S+1,v=S+2;s=ia(this,u,t,n,c,f,h,_,x,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=m,u=M;g<u;g+=3){let y=g,b=g+1,S=g+2;s=ia(this,a,t,n,c,f,h,y,b,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function bd(i,t,e,n,s,r,a,o){let l;if(t.side===Ye?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Nn,o),l===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(na);return c<e.near||c>e.far?null:{distance:c,point:na.clone(),object:i}}function ia(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Qr),i.getVertexPosition(l,jr),i.getVertexPosition(c,ta);let f=bd(i,t,e,n,Qr,jr,ta,mh);if(f){let h=new $;di.getBarycoord(mh,Qr,jr,ta,h),s&&(f.uv=di.getInterpolatedAttribute(s,o,l,c,h,new Dt)),r&&(f.uv1=di.getInterpolatedAttribute(r,o,l,c,h,new Dt)),a&&(f.normal=di.getInterpolatedAttribute(a,o,l,c,h,new $),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new $,materialIndex:0};di.getNormal(Qr,jr,ta,d.normal),f.face=d,f.barycoord=h}return f}var wa=class extends qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=De,f=De,h,d){super(null,a,o,l,c,f,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=new gs,wd=new Dt(.5,.5),sa=new $,gi=class{constructor(t=new sn,e=new sn,n=new sn,s=new sn,r=new sn,a=new sn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=un,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],d=r[6],p=r[7],m=r[8],M=r[9],g=r[10],u=r[11],y=r[12],b=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,p-f,u-m,T-y).normalize(),s[1].setComponents(c+a,p+f,u+m,T+y).normalize(),s[2].setComponents(c+o,p+h,u+M,T+b).normalize(),s[3].setComponents(c-o,p-h,u-M,T-b).normalize(),n)s[4].setComponents(l,d,g,S).normalize(),s[5].setComponents(c-l,p-d,u-g,T-S).normalize();else if(s[4].setComponents(c-l,p-d,u-g,T-S).normalize(),e===un)s[5].setComponents(c+l,p+d,u+g,T+S).normalize();else if(e===cs)s[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){Ci.center.set(0,0,0);let e=wd.distanceTo(t.center);return Ci.radius=.7071067811865476+e,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gh=new pe,Ta=class i{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gi),n[s].setFromProjectionMatrix(gh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ks=class extends qe{constructor(t=[],e=Bi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Je=class extends qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dn=class extends qe{constructor(t,e,n=wn,s,r,a,o=De,l=De,c,f=qn,h=1){if(f!==qn&&f!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qs=class extends Dn{constructor(t,e=wn,n=Bi,s,r,a=De,o=De,l,c=qn){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},js=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xi=class i extends dn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(f,3)),this.setAttribute("uv",new Ae(h,2));function m(M,g,u,y,b,S,T,_,x,v,C){let A=S/x,I=T/v,B=S/2,L=T/2,R=_/2,N=x+1,U=v+1,z=0,it=0,J=new $;for(let X=0;X<U;X++){let et=X*I-L;for(let ft=0;ft<N;ft++){let vt=ft*A-B;J[M]=vt*y,J[g]=et*b,J[u]=R,c.push(J.x,J.y,J.z),J[M]=0,J[g]=0,J[u]=_>0?1:-1,f.push(J.x,J.y,J.z),h.push(ft/x),h.push(1-X/v),z+=1}}for(let X=0;X<v;X++)for(let et=0;et<x;et++){let ft=d+et+N*X,vt=d+et+N*(X+1),tt=d+(et+1)+N*(X+1),xt=d+(et+1)+N*X;l.push(ft,vt,xt),l.push(vt,tt,xt),it+=6}o.addGroup(p,it,C),p+=it,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var tr=class i extends dn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],d=[],p=[],m=0,M=[],g=n/2,u=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(p,2));function y(){let S=new $,T=new $,_=0,x=(e-t)/n;for(let v=0;v<=r;v++){let C=[],A=v/r,I=A*(e-t)+t;for(let B=0;B<=s;B++){let L=B/s,R=L*l+o,N=Math.sin(R),U=Math.cos(R);T.x=I*N,T.y=-A*n+g,T.z=I*U,h.push(T.x,T.y,T.z),S.set(N,x,U).normalize(),d.push(S.x,S.y,S.z),p.push(L,1-A),C.push(m++)}M.push(C)}for(let v=0;v<s;v++)for(let C=0;C<r;C++){let A=M[C][v],I=M[C+1][v],B=M[C+1][v+1],L=M[C][v+1];(t>0||C!==0)&&(f.push(A,I,L),_+=3),(e>0||C!==r-1)&&(f.push(I,B,L),_+=3)}c.addGroup(u,_,0),u+=_}function b(S){let T=m,_=new Dt,x=new $,v=0,C=S===!0?t:e,A=S===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,g*A,0),d.push(0,A,0),p.push(.5,.5),m++;let I=m;for(let B=0;B<=s;B++){let R=B/s*l+o,N=Math.cos(R),U=Math.sin(R);x.x=C*U,x.y=g*A,x.z=C*N,h.push(x.x,x.y,x.z),d.push(0,A,0),_.x=N*.5+.5,_.y=U*.5*A+.5,p.push(_.x,_.y),m++}for(let B=0;B<s;B++){let L=T+B,R=I+B;S===!0?f.push(R,R+1,L):f.push(R+1,R,L),v+=3}c.addGroup(u,v,S===!0?1:2),u+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],d=n[s+1]-f,p=(a-f)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Dt:new $);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new $,s=[],r=[],a=[],o=new $,l=new pe;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new $)}r[0]=new $,a[0]=new $;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(re(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(re(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xs=class extends an{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*f-p*h+this.aX,c=d*h+p*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ea=class extends xs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let d=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+h)+(l-o)/h;d*=f,p*=f,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var xh=new $,_h=new $,vl=new hc,yl=new hc,Ml=new hc,Aa=class extends an{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new $){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(_h.subVectors(s[0],s[1]).add(s[0]),c=_h);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(xh.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=xh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),p),M=Math.pow(h.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(f),p);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),vl.initNonuniformCatmullRom(c.x,h.x,d.x,f.x,m,M,g),yl.initNonuniformCatmullRom(c.y,h.y,d.y,f.y,m,M,g),Ml.initNonuniformCatmullRom(c.z,h.z,d.z,f.z,m,M,g)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(c.x,h.x,d.x,f.x,this.tension),yl.initCatmullRom(c.y,h.y,d.y,f.y,this.tension),Ml.initCatmullRom(c.z,h.z,d.z,f.z,this.tension));return n.set(vl.calc(l),yl.calc(l),Ml.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Td(i,t){let e=1-i;return e*e*t}function Ed(i,t){return 2*(1-i)*i*t}function Ad(i,t){return i*i*t}function Hs(i,t,e,n){return Td(i,t)+Ed(i,e)+Ad(i,n)}function Rd(i,t){let e=1-i;return e*e*e*t}function Cd(i,t){let e=1-i;return 3*e*e*i*t}function Pd(i,t){return 3*(1-i)*i*i*t}function Id(i,t){return i*i*i*t}function Vs(i,t,e,n,s){return Rd(i,t)+Cd(i,e)+Pd(i,n)+Id(i,s)}var er=class extends an{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vs(t,s.x,r.x,a.x,o.x),Vs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ra=class extends an{constructor(t=new $,e=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vs(t,s.x,r.x,a.x,o.x),Vs(t,s.y,r.y,a.y,o.y),Vs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nr=class extends an{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends an{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ir=class extends an{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Hs(t,s.x,r.x,a.x),Hs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends an{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Hs(t,s.x,r.x,a.x),Hs(t,s.y,r.y,a.y),Hs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sr=class extends an{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(vh(o,l.x,c.x,f.x,h.x),vh(o,l.y,c.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},Al=Object.freeze({__proto__:null,ArcCurve:Ea,CatmullRomCurve3:Aa,CubicBezierCurve:er,CubicBezierCurve3:Ra,EllipseCurve:xs,LineCurve:nr,LineCurve3:Ca,QuadraticBezierCurve:ir,QuadraticBezierCurve3:Pa,SplineCurve:sr}),Ia=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Al[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Li=class extends Ia{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new nr(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ir(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new er(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s),new Dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new sr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new xs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_s=class extends Li{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Li().fromJSON(s))}return this}};function Ld(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_u(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Od(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let f=o,h=l;for(let d=e;d<s;d+=e){let p=i[d],m=i[d+1];p<o&&(o=p),m<l&&(l=m),p>f&&(f=p),m>h&&(h=m)}c=Math.max(f-o,h-l),c=c!==0?32767/c:0}return rr(r,a,e,o,l,c,0),a}function _u(i,t,e,n,s){let r;if(s===Zd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=yh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=yh(a/n|0,i[a],i[a+1],r);return r&&vs(r,r.next)&&(or(r),r=r.next),r}function Di(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(vs(e,e.next)||be(e.prev,e,e.next)===0)){if(or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function rr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Hd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Nd(i,n,s,r):Dd(i)){t.push(l.i,i.i,c.i),or(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ud(Di(i),t),rr(i,t,e,n,s,r,2)):a===2&&Fd(i,t,e,n,s,r):rr(Di(i),t,e,n,s,r,1);break}}}function Dd(i){let t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=f&&m.x<=d&&m.y>=h&&m.y<=p&&Bs(s,o,r,l,a,c,m.x,m.y)&&be(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Nd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(be(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,h=r.y,d=a.y,p=Math.min(o,l,c),m=Math.min(f,h,d),M=Math.max(o,l,c),g=Math.max(f,h,d),u=Rl(p,m,t,e,n),y=Rl(M,g,t,e,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=u&&S&&S.z<=y;){if(b.x>=p&&b.x<=M&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Bs(o,f,l,h,c,d,b.x,b.y)&&be(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=p&&S.x<=M&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&Bs(o,f,l,h,c,d,S.x,S.y)&&be(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=u;){if(b.x>=p&&b.x<=M&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Bs(o,f,l,h,c,d,b.x,b.y)&&be(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=y;){if(S.x>=p&&S.x<=M&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&Bs(o,f,l,h,c,d,S.x,S.y)&&be(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Ud(i,t){let e=i;do{let n=e.prev,s=e.next.next;!vs(n,s)&&yu(n,e,e.next,s)&&ar(n,s)&&ar(s,n)&&(t.push(n.i,e.i,s.i),or(e),or(e.next),e=i=s),e=e.next}while(e!==i);return Di(e)}function Fd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xd(a,o)){let l=Mu(a,o);a=Di(a,a.next),l=Di(l,l.next),rr(a,t,e,n,s,r,0),rr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Od(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=_u(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Wd(c))}s.sort(Bd);for(let r=0;r<s.length;r++)e=zd(s[r],e);return e}function Bd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function zd(i,t){let e=kd(i,t);if(!e)return t;let n=Mu(e,i);return Di(n,n.next),Di(e,e.next)}function kd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(vs(i,e))return e;do{if(vs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&vu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);ar(e,i)&&(h<f||h===f&&(e.x>a.x||e.x===a.x&&Gd(a,e)))&&(a=e,f=h)}e=e.next}while(e!==o);return a}function Gd(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function Hd(i,t,e,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vd(s)}function Vd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Rl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Wd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Bs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&vu(i,t,e,n,s,r,a,o)}function Xd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!qd(i,t)&&(ar(i,t)&&ar(t,i)&&Yd(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||vs(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vs(i,t){return i.x===t.x&&i.y===t.y}function yu(i,t,e,n){let s=aa(be(i,t,e)),r=aa(be(i,t,n)),a=aa(be(e,n,i)),o=aa(be(e,n,t));return!!(s!==r&&a!==o||s===0&&ra(i,e,t)||r===0&&ra(i,n,t)||a===0&&ra(e,i,n)||o===0&&ra(e,t,n))}function ra(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function aa(i){return i>0?1:i<0?-1:0}function qd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ar(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function Yd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Mu(i,t){let e=Cl(i.i,i.x,i.y),n=Cl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yh(i,t,e,n){let s=Cl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Pl=class{static triangulate(t,e,n=2){return Ld(t,e,n)}},Pi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mh(t),Sh(n,t);let a=t.length;e.forEach(Mh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Sh(n,e[l]);let o=Pl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Mh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Sh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var lr=class i extends dn{constructor(t=new _s([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ae(s,3)),this.setAttribute("uv",new Ae(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Jd,b,S=!1,T,_,x,v;if(u){b=u.getSpacedPoints(f),S=!0,d=!1;let k=u.isCatmullRomCurve3?u.closed:!1;T=u.computeFrenetFrames(f,k),_=new $,x=new $,v=new $}d||(g=0,p=0,m=0,M=0);let C=o.extractPoints(c),A=C.shape,I=C.holes;if(!Pi.isClockWise(A)){A=A.reverse();for(let k=0,j=I.length;k<j;k++){let rt=I[k];Pi.isClockWise(rt)&&(I[k]=rt.reverse())}}function L(k){let rt=10000000000000001e-36,dt=k[0];for(let lt=1;lt<=k.length;lt++){let Mt=lt%k.length,gt=k[Mt],Ct=gt.x-dt.x,Z=gt.y-dt.y,ut=Ct*Ct+Z*Z,O=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(dt.x),Math.abs(dt.y)),Gt=rt*O*O;if(ut<=Gt){k.splice(Mt,1),lt--;continue}dt=gt}}L(A),I.forEach(L);let R=I.length,N=A;for(let k=0;k<R;k++){let j=I[k];A=A.concat(j)}function U(k,j,rt){return j||Kt("ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(j,rt)}let z=A.length;function it(k,j,rt){let dt,lt,Mt,gt=k.x-j.x,Ct=k.y-j.y,Z=rt.x-k.x,ut=rt.y-k.y,O=gt*gt+Ct*Ct,Gt=gt*ut-Ct*Z;if(Math.abs(Gt)>Number.EPSILON){let Ut=Math.sqrt(O),Ht=Math.sqrt(Z*Z+ut*ut),_t=j.x-Ct/Ut,Yt=j.y+gt/Ut,It=rt.x-ut/Ht,Bt=rt.y+Z/Ht,D=((It-_t)*ut-(Bt-Yt)*Z)/(gt*ut-Ct*Z);dt=_t+gt*D-k.x,lt=Yt+Ct*D-k.y;let w=dt*dt+lt*lt;if(w<=2)return new Dt(dt,lt);Mt=Math.sqrt(w/2)}else{let Ut=!1;gt>Number.EPSILON?Z>Number.EPSILON&&(Ut=!0):gt<-Number.EPSILON?Z<-Number.EPSILON&&(Ut=!0):Math.sign(Ct)===Math.sign(ut)&&(Ut=!0),Ut?(dt=-Ct,lt=gt,Mt=Math.sqrt(O)):(dt=gt,lt=Ct,Mt=Math.sqrt(O/2))}return new Dt(dt/Mt,lt/Mt)}let J=[];for(let k=0,j=N.length,rt=j-1,dt=k+1;k<j;k++,rt++,dt++)rt===j&&(rt=0),dt===j&&(dt=0),J[k]=it(N[k],N[rt],N[dt]);let X=[],et,ft=J.concat();for(let k=0,j=R;k<j;k++){let rt=I[k];et=[];for(let dt=0,lt=rt.length,Mt=lt-1,gt=dt+1;dt<lt;dt++,Mt++,gt++)Mt===lt&&(Mt=0),gt===lt&&(gt=0),et[dt]=it(rt[dt],rt[Mt],rt[gt]);X.push(et),ft=ft.concat(et)}let vt;if(g===0)vt=Pi.triangulateShape(N,I);else{let k=[],j=[];for(let rt=0;rt<g;rt++){let dt=rt/g,lt=p*Math.cos(dt*Math.PI/2),Mt=m*Math.sin(dt*Math.PI/2)+M;for(let gt=0,Ct=N.length;gt<Ct;gt++){let Z=U(N[gt],J[gt],Mt);F(Z.x,Z.y,-lt),dt===0&&k.push(Z)}for(let gt=0,Ct=R;gt<Ct;gt++){let Z=I[gt];et=X[gt];let ut=[];for(let O=0,Gt=Z.length;O<Gt;O++){let Ut=U(Z[O],et[O],Mt);F(Ut.x,Ut.y,-lt),dt===0&&ut.push(Ut)}dt===0&&j.push(ut)}}vt=Pi.triangulateShape(k,j)}let tt=vt.length,xt=m+M;for(let k=0;k<z;k++){let j=d?U(A[k],ft[k],xt):A[k];S?(x.copy(T.normals[0]).multiplyScalar(j.x),_.copy(T.binormals[0]).multiplyScalar(j.y),v.copy(b[0]).add(x).add(_),F(v.x,v.y,v.z)):F(j.x,j.y,0)}for(let k=1;k<=f;k++)for(let j=0;j<z;j++){let rt=d?U(A[j],ft[j],xt):A[j];S?(x.copy(T.normals[k]).multiplyScalar(rt.x),_.copy(T.binormals[k]).multiplyScalar(rt.y),v.copy(b[k]).add(x).add(_),F(v.x,v.y,v.z)):F(rt.x,rt.y,h/f*k)}for(let k=g-1;k>=0;k--){let j=k/g,rt=p*Math.cos(j*Math.PI/2),dt=m*Math.sin(j*Math.PI/2)+M;for(let lt=0,Mt=N.length;lt<Mt;lt++){let gt=U(N[lt],J[lt],dt);F(gt.x,gt.y,h+rt)}for(let lt=0,Mt=I.length;lt<Mt;lt++){let gt=I[lt];et=X[lt];for(let Ct=0,Z=gt.length;Ct<Z;Ct++){let ut=U(gt[Ct],et[Ct],dt);S?F(ut.x,ut.y+b[f-1].y,b[f-1].x+rt):F(ut.x,ut.y,h+rt)}}}bt(),G();function bt(){let k=s.length/3;if(d){let j=0,rt=z*j;for(let dt=0;dt<tt;dt++){let lt=vt[dt];V(lt[2]+rt,lt[1]+rt,lt[0]+rt)}j=f+g*2,rt=z*j;for(let dt=0;dt<tt;dt++){let lt=vt[dt];V(lt[0]+rt,lt[1]+rt,lt[2]+rt)}}else{for(let j=0;j<tt;j++){let rt=vt[j];V(rt[2],rt[1],rt[0])}for(let j=0;j<tt;j++){let rt=vt[j];V(rt[0]+z*f,rt[1]+z*f,rt[2]+z*f)}}n.addGroup(k,s.length/3-k,0)}function G(){let k=s.length/3,j=0;P(N,j),j+=N.length;for(let rt=0,dt=I.length;rt<dt;rt++){let lt=I[rt];P(lt,j),j+=lt.length}n.addGroup(k,s.length/3-k,1)}function P(k,j){let rt=k.length;for(;--rt>=0;){let dt=rt,lt=rt-1;lt<0&&(lt=k.length-1);for(let Mt=0,gt=f+g*2;Mt<gt;Mt++){let Ct=z*Mt,Z=z*(Mt+1),ut=j+dt+Ct,O=j+lt+Ct,Gt=j+lt+Z,Ut=j+dt+Z;H(ut,O,Gt,Ut)}}}function F(k,j,rt){l.push(k),l.push(j),l.push(rt)}function V(k,j,rt){K(k),K(j),K(rt);let dt=s.length/3,lt=y.generateTopUV(n,s,dt-3,dt-2,dt-1);q(lt[0]),q(lt[1]),q(lt[2])}function H(k,j,rt,dt){K(k),K(j),K(dt),K(j),K(rt),K(dt);let lt=s.length/3,Mt=y.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);q(Mt[0]),q(Mt[1]),q(Mt[3]),q(Mt[1]),q(Mt[2]),q(Mt[3])}function K(k){s.push(l[k*3+0]),s.push(l[k*3+1]),s.push(l[k*3+2])}function q(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $d(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Al[s.type]().fromJSON(s)),new i(n,t.options)}},Jd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new Dt(r,a),new Dt(o,l),new Dt(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],h=t[n*3+2],d=t[s*3],p=t[s*3+1],m=t[s*3+2],M=t[r*3],g=t[r*3+1],u=t[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Dt(a,1-l),new Dt(c,1-h),new Dt(d,1-m),new Dt(M,1-u)]:[new Dt(o,1-l),new Dt(f,1-h),new Dt(p,1-m),new Dt(g,1-u)]}};function $d(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var $e=class i extends dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,h=t/o,d=e/l,p=[],m=[],M=[],g=[];for(let u=0;u<f;u++){let y=u*d-a;for(let b=0;b<c;b++){let S=b*h-r;m.push(S,-y,0),M.push(0,0,1),g.push(b/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<o;y++){let b=y+c*u,S=y+c*(u+1),T=y+1+c*(u+1),_=y+1+c*u;p.push(b,S,_),p.push(S,T,_)}this.setIndex(p),this.setAttribute("position",new Ae(m,3)),this.setAttribute("normal",new Ae(M,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(bh(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(bh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ve(i){let t={};for(let e=0;e<i.length;e++){let n=Gi(i[e]);for(let s in n)t[s]=n[s]}return t}function bh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Su={clone:Gi,merge:Ve},Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=Kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},La=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ni=class extends pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cr=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Da=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends _i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tl:r=t,o=2*e-n;break;case El:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tl:a=t,l=2*n-e;break;case El:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),M=m*m,g=M*m,u=-d*g+2*d*M-d*m,y=(1+d)*g+(-1.5-2*d)*M+(-.5+d)*m+1,b=(-1-p)*g+(1.5+p)*M+.5*m,S=p*g-p*M;for(let T=0;T!==o;++T)r[T]=u*a[f+T]+y*a[c+T]+b*a[l+T]+S*a[h+T];return r}},Ua=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),h=1-f;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*f;return r}},Fa=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oa=class extends _i{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let m=(n-e)/(s-e),M=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*M+a[l+g]*m;return r}let d=o*2,p=t-1;for(let m=0;m!==o;++m){let M=a[c+m],g=a[l+m],u=p*d+m*2,y=h[u],b=h[u+1],S=t*d+m*2,T=f[S],_=f[S+1],x=ep(n,e,y,T,s);r[m]=bu(x,M,b,_,g)}return r}};function bu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ep(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=bu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=tp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=is(e,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:is(t.times,Array),values:is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oa(t.settings)&&(n.settings={inTangents:is(t.settings.inTangents,Array),outTangents:is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ws:e=this.InterpolantFactoryMethodDiscrete;break;case ya:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break;case bl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oa(this.settings)&&(wh(this.settings.inTangents,t),wh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oa(this.settings)&&(Th(this.settings.inTangents,t),Th(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Xf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,d=h-n,p=h+n;for(let m=0;m!==n;++m){let M=e[h+m];if(M!==e[d+m]||M!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Th(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=ya;var vi=class extends ln{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Ws;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="color";var za=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="number";var ka=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)Ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},hr=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends ln{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Ws;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends ln{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="vector";var Ha=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wu=new Ha,Va=class{constructor(t){this.manager=t!==void 0?t:wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Va.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends He{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fr=class extends ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sl=new pe,Eh=new $,Ah=new $,Wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Ke,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gi,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eh),Ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ah),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Sl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===cs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},la=new $,ca=new Ln,Rn=new $,dr=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ca,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Rn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(la,ca,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fi=new $,Rh=new Dt,Ch=new Dt,rn=class extends dr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return us*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Rh,Ch),e.subVectors(Ch,Rh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ks*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jn=class extends dr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Il=class extends Wa{constructor(){super(new Jn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Il}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ss=-90,rs=1,Ms=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(ss,rs,t,e);s.layers=this.layers,this.add(s);let r=new rn(ss,rs,t,e);r.layers=this.layers,this.add(r);let a=new rn(ss,rs,t,e);a.layers=this.layers,this.add(a);let o=new rn(ss,rs,t,e);o.layers=this.layers,this.add(o);let l=new rn(ss,rs,t,e);l.layers=this.layers,this.add(l);let c=new rn(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Xa=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fc="\\[\\]\\.:\\/",np=new RegExp("["+fc+"]","g"),dc="[^"+fc+"]",ip="[^"+fc.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",dc),rp=/(WCOD+)?/.source.replace("WCOD",ip),ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),lp=new RegExp("^"+sp+rp+ap+op+"$"),cp=["material","materials","bones","map"],Ll=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(np,"")}static parseTrackName(t){let e=lp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Ll;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S_=new Float32Array(1);var Ph=new pe,Ss=class{constructor(t,e,n=0,s=1/0){this.ray=new $s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ph.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ph),this}intersectObject(t,e=!0,n=[]){return Dl(t,this,n,e),n.sort(Ih),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Dl(t[s],this,n,e);return n.sort(Ih),n}};function Ih(i,t){return i.distance-t.distance}function Dl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Dl(r[a],t,e,!0)}}var vc=class vc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};vc.prototype.isMatrix2=!0;var Nl=vc;function pc(i,t,e,n){let s=hp(n);switch(e){case jl:return i*t;case ec:return i*t/s.components*s.byteLength;case eo:return i*t/s.components*s.byteLength;case Mi:return i*t*2/s.components*s.byteLength;case no:return i*t*2/s.components*s.byteLength;case tc:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case io:return i*t*4/s.components*s.byteLength;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ro:case oo:return Math.max(i,16)*Math.max(t,8)/4;case so:case ao:return Math.max(i,8)*Math.max(t,8)/2;case lo:case co:case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case vr:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Co:case Po:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lo:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yr:case No:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hp(i){switch(i){case Ke:case Jl:return{byteLength:1,components:1};case Es:case $l:case pn:return{byteLength:2,components:1};case ja:case to:return{byteLength:2,components:4};case wn:case Qa:case Tn:return{byteLength:4,components:1};case Kl:case Ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ya}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ya);function qu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fp(i){let t=new WeakMap;function e(o,l){let c=o.array,f=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let f=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,f);else{h.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<h.length;p++){let m=h[d],M=h[p];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++d,h[d]=M)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){let M=h[p];i.bufferSubData(c,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fp=`#define PI 3.141592653589793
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
} // validated`,Op=`vec3 transformedNormal = objectNormal;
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
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,im=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,sm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cm=`PhysicalMaterial material;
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
#endif`,hm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,um=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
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
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Um=`#ifdef USE_NORMALMAP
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
#endif`,Fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,t0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
}`,y0=`#define DISTANCE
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
}`,M0=`#define DISTANCE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,T0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,U0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,z0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,V0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:dp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:xp,alphatest_pars_fragment:_p,aomap_fragment:vp,aomap_pars_fragment:yp,batching_pars_vertex:Mp,batching_vertex:Sp,begin_vertex:bp,beginnormal_vertex:wp,bsdfs:Tp,iridescence_fragment:Ep,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Cp,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Ip,color_fragment:Lp,color_pars_fragment:Dp,color_pars_vertex:Np,color_vertex:Up,common:Fp,defaultnormal_vertex:Op,displacementmap_pars_vertex:Bp,displacementmap_vertex:zp,emissivemap_fragment:kp,emissivemap_pars_fragment:Gp,colorspace_fragment:Hp,colorspace_pars_fragment:Vp,envmap_fragment:Wp,envmap_common_pars_fragment:Xp,envmap_pars_fragment:qp,envmap_pars_vertex:Yp,envmap_physical_pars_fragment:sm,envmap_vertex:Zp,fog_vertex:Jp,fog_pars_vertex:$p,fog_fragment:Kp,fog_pars_fragment:Qp,gradientmap_pars_fragment:jp,lightmap_pars_fragment:tm,lights_lambert_fragment:em,lights_lambert_pars_fragment:nm,lights_pars_begin:im,lights_toon_fragment:rm,lights_toon_pars_fragment:am,lights_phong_fragment:om,lights_phong_pars_fragment:lm,lights_physical_fragment:cm,lights_physical_pars_fragment:hm,lights_fragment_begin:um,lights_fragment_maps:fm,lights_fragment_end:dm,lightprobes_pars_fragment:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:gm,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:_m,map_fragment:vm,map_pars_fragment:ym,map_particle_fragment:Mm,map_particle_pars_fragment:Sm,metalnessmap_fragment:bm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Tm,morphcolor_vertex:Em,morphnormal_vertex:Am,morphtarget_pars_vertex:Rm,morphtarget_vertex:Cm,normal_fragment_begin:Pm,normal_fragment_maps:Im,normal_pars_fragment:Lm,normal_pars_vertex:Dm,normal_vertex:Nm,normalmap_pars_fragment:Um,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:zm,opaque_fragment:km,packing:Gm,premultiplied_alpha_fragment:Hm,project_vertex:Vm,dithering_fragment:Wm,dithering_pars_fragment:Xm,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:Jm,shadowmap_vertex:$m,shadowmask_pars_fragment:Km,skinbase_vertex:Qm,skinning_pars_vertex:jm,skinning_vertex:t0,skinnormal_vertex:e0,specularmap_fragment:n0,specularmap_pars_fragment:i0,tonemapping_fragment:s0,tonemapping_pars_fragment:r0,transmission_fragment:a0,transmission_pars_fragment:o0,uv_pars_fragment:l0,uv_pars_vertex:c0,uv_vertex:h0,worldpos_vertex:u0,background_vert:f0,background_frag:d0,backgroundCube_vert:p0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:x0,depth_vert:_0,depth_frag:v0,distance_vert:y0,distance_frag:M0,equirect_vert:S0,equirect_frag:b0,linedashed_vert:w0,linedashed_frag:T0,meshbasic_vert:E0,meshbasic_frag:A0,meshlambert_vert:R0,meshlambert_frag:C0,meshmatcap_vert:P0,meshmatcap_frag:I0,meshnormal_vert:L0,meshnormal_frag:D0,meshphong_vert:N0,meshphong_frag:U0,meshphysical_vert:F0,meshphysical_frag:O0,meshtoon_vert:B0,meshtoon_frag:z0,points_vert:k0,points_frag:G0,shadow_vert:H0,shadow_frag:V0,sprite_vert:W0,sprite_frag:X0},Ot={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},On={basic:{uniforms:Ve([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Ve([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Ve([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Ve([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Ve([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new jt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Ve([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Ve([Ot.points,Ot.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Ve([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Ve([Ot.common,Ot.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Ve([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Ve([Ot.sprite,Ot.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:Ve([Ot.common,Ot.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:Ve([Ot.lights,Ot.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};On.physical={uniforms:Ve([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Fo={r:0,b:0,g:0},q0=new pe,Yu=new Qt;Yu.set(-1,0,0,0,1,0,0,0,1);function Y0(i,t,e,n,s,r){let a=new jt(0),o=s===!0?0:1,l,c,f=null,h=0,d=null;function p(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let S=y.backgroundBlurriness>0;b=t.get(b,S)}return b}function m(y){let b=!1,S=p(y);S===null?g(a,o):S&&S.isColor&&(g(S,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,b){let S=p(b);S&&S.isCubeTexture?(c===void 0&&(c=new we(new xi(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Gi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,_,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(b.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yu),c.material.toneMapped=le.getTransfer(S.colorSpace)!==fe,(f!==S||h!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=S,h=S.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new we(new $e(2,2),new on({name:"BackgroundMaterial",uniforms:Gi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=le.getTransfer(S.colorSpace)!==fe,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||h!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=S,h=S.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,b){y.getRGB(Fo,uc(i)),e.buffers.color.setClear(Fo.r,Fo.g,Fo.b,b,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:m,addToRenderList:M,dispose:u}}function Z0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,B,L,R,N){let U=!1,z=h(I,R,L,B);r!==z&&(r=z,c(r.object)),U=p(I,R,L,N),U&&m(I,R,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,S(I,B,L,R),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function f(I){return i.deleteVertexArray(I)}function h(I,B,L,R){let N=R.wireframe===!0,U=n[B.id];U===void 0&&(U={},n[B.id]=U);let z=I.isInstancedMesh===!0?I.id:0,it=U[z];it===void 0&&(it={},U[z]=it);let J=it[L.id];J===void 0&&(J={},it[L.id]=J);let X=J[N];return X===void 0&&(X=d(l()),J[N]=X),X}function d(I){let B=[],L=[],R=[];for(let N=0;N<e;N++)B[N]=0,L[N]=0,R[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:R,object:I,attributes:{},index:null}}function p(I,B,L,R){let N=r.attributes,U=B.attributes,z=0,it=L.getAttributes();for(let J in it)if(it[J].location>=0){let et=N[J],ft=U[J];if(ft===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(ft=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(ft=I.instanceColor)),et===void 0||et.attribute!==ft||ft&&et.data!==ft.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function m(I,B,L,R){let N={},U=B.attributes,z=0,it=L.getAttributes();for(let J in it)if(it[J].location>=0){let et=U[J];et===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(et=I.instanceColor));let ft={};ft.attribute=et,et&&et.data&&(ft.data=et.data),N[J]=ft,z++}r.attributes=N,r.attributesNum=z,r.index=R}function M(){let I=r.newAttributes;for(let B=0,L=I.length;B<L;B++)I[B]=0}function g(I){u(I,0)}function u(I,B){let L=r.newAttributes,R=r.enabledAttributes,N=r.attributeDivisors;L[I]=1,R[I]===0&&(i.enableVertexAttribArray(I),R[I]=1),N[I]!==B&&(i.vertexAttribDivisor(I,B),N[I]=B)}function y(){let I=r.newAttributes,B=r.enabledAttributes;for(let L=0,R=B.length;L<R;L++)B[L]!==I[L]&&(i.disableVertexAttribArray(L),B[L]=0)}function b(I,B,L,R,N,U,z){z===!0?i.vertexAttribIPointer(I,B,L,N,U):i.vertexAttribPointer(I,B,L,R,N,U)}function S(I,B,L,R){M();let N=R.attributes,U=L.getAttributes(),z=B.defaultAttributeValues;for(let it in U){let J=U[it];if(J.location>=0){let X=N[it];if(X===void 0&&(it==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),it==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let et=X.normalized,ft=X.itemSize,vt=t.get(X);if(vt===void 0)continue;let tt=vt.buffer,xt=vt.type,bt=vt.bytesPerElement,G=xt===i.INT||xt===i.UNSIGNED_INT||X.gpuType===Qa;if(X.isInterleavedBufferAttribute){let P=X.data,F=P.isInterleavedBuffer===!0?P.stride:P.itemSize,V=X.offset;if(P.isInstancedInterleavedBuffer||P.isInstancedBufferAttribute){for(let H=0;H<J.locationSize;H++)u(J.location+H,P.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let H=0;H<J.locationSize;H++)g(J.location+H);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let H=0;H<J.locationSize;H++)b(J.location+H,ft/J.locationSize,xt,et,F*bt,(V+ft/J.locationSize*H)*bt,G)}else{if(X.isInstancedBufferAttribute){for(let P=0;P<J.locationSize;P++)u(J.location+P,X.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let P=0;P<J.locationSize;P++)g(J.location+P);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let P=0;P<J.locationSize;P++)b(J.location+P,ft/J.locationSize,xt,et,ft*bt,ft/J.locationSize*P*bt,G)}}else if(z!==void 0){let et=z[it];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(J.location,et);break;case 3:i.vertexAttrib3fv(J.location,et);break;case 4:i.vertexAttrib4fv(J.location,et);break;default:i.vertexAttrib1fv(J.location,et)}}}}y()}function T(){C();for(let I in n){let B=n[I];for(let L in B){let R=B[L];for(let N in R){let U=R[N];for(let z in U)f(U[z].object),delete U[z];delete R[N]}}delete n[I]}}function _(I){if(n[I.id]===void 0)return;let B=n[I.id];for(let L in B){let R=B[L];for(let N in R){let U=R[N];for(let z in U)f(U[z].object),delete U[z];delete R[N]}}delete n[I.id]}function x(I){for(let B in n){let L=n[B];for(let R in L){let N=L[R];if(N[I.id]===void 0)continue;let U=N[I.id];for(let z in U)f(U[z].object),delete U[z];delete N[I.id]}}}function v(I){for(let B in n){let L=n[B],R=I.isInstancedMesh===!0?I.id:0,N=L[R];if(N!==void 0){for(let U in N){let z=N[U];for(let it in z)f(z[it].object),delete z[it];delete N[U]}delete L[R],Object.keys(L).length===0&&delete n[B]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:g,disableUnusedAttributes:y}}function J0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let p=0;p<f;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==En&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let v=x===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ke&&x!==Tn&&!v&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&($t("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:S,maxSamples:T,samples:_}}function K0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new sn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=f(h,d,0)},this.setState=function(h,d,p){let m=h.clippingPlanes,M=h.clipIntersection,g=h.clipShadows,u=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let y=r?0:n,b=y*4,S=u.clippingState||null;l.value=S,S=f(m,d,b,p);for(let T=0;T!==b;++T)S[T]=e[T];u.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,d,p,m){let M=h!==null?h.length:0,g=null;if(M!==0){if(g=l.value,m!==!0||g===null){let u=p+M*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<u)&&(g=new Float32Array(u));for(let b=0,S=p;b!==M;++b,S+=4)a.copy(h[b]).applyMatrix4(y,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var br=class extends Ne{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ks(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xi(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Fi});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===bn&&(e.minFilter=Xe),new Ms(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Tu=256,Q0=3,j0=20,Zu=256,Ju=16,tg=3,eg=new $,ng=new jt,Bo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ms(1,10,null),this._boxMesh=new we(new xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=eg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(ng));let g=new Ms(n,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=M,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tu,lc(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===Ts?this._setSize(t.image.length===0?Tu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Eu(t,!1,!1),n=Math.log2(t)-Q0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Bi||t.mapping===Ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Au()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ig(),this._integrationMaterial=sg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ju);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-tg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Zu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Eu(i,t,e){return new br(i,{minFilter:bn,generateMipmaps:t,type:pn,colorSpace:ls,depthBuffer:e})}function wr(i,t,e){return new on({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:Ye,blending:Fi,depthTest:!1,depthWrite:!1})}function ig(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zu}u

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
	`)}function sg(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ju}},`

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
	`)}function rg(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j0}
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
	`)}function Au(){return wr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ru(){return wr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ag(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ja||p===$a)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let M=new br(m.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Ja||p===$a,M=p===Bi||p===Ts;if(m||M){let g=e.get(d),u=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new Bo(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return m&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new Bo(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,p){return p===Ja?d.mapping=Bi:p===$a&&(d.mapping=Ts),d}function l(d){let p=0,m=6;for(let M=0;M<m;M++)d[M]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(d){let p=d.target;p.removeEventListener("dispose",f);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function og(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zs("WebGLRenderer: "+n+" extension not supported."),s}}}function lg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function f(m){let M=m.attributes;for(let g in M)t.update(M[g],i.ARRAY_BUFFER)}function h(m){let M=m.index,g=m.attributes.position,u=0;if(g===void 0)return;let y=M!==null?M.array.length:g.array.length/3-1,b=g.count>=65535?Js:Zs,S=new b(Math.ceil(y/3)*6,1),T=S.array;if(M!==null){let x=M.array;u=M.version;for(let v=0,C=0;v<y;v+=3){let A=x[v+0],I=x[v+1],B=x[v+2];T[C++]=A,T[C++]=I,T[C++]=I,T[C++]=B,T[C++]=B,T[C++]=A}}else{u=g.version;for(let x=0,v=0;x<y;x+=3){let C=x+0,A=x+1,I=x+2;T[v++]=C,T[v++]=A,T[v++]=A,T[v++]=I,T[v++]=I,T[v++]=C}}S.version=u;let _=r.get(m);_&&t.remove(_),r.set(m,S)}function d(m){let M=r.get(m);if(M){let g=m.index;g!==null&&M.version<g.version&&h(m)}else h(m);return r.get(m)}function p(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:f,getWireframeAttribute:d,dispose:p}}function cg(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),e.update(d,n,1)}function c(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*a,p),e.update(d,n,p))}function f(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let M=0;for(let g=0;g<p;g++)M+=d[g];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function hg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ug(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,d=n.get(o);if(d===void 0||d.count!==h){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;p===!0&&(b=1),m===!0&&(b=2),M===!0&&(b=3);let S=o.attributes.position.count*b,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let _=new Float32Array(S*T*4*h),x=new Ys(_,S,T,h);x.type=Tn,x.needsUpdate=!0;let v=b*4;for(let A=0;A<h;A++){let I=g[A],B=u[A],L=y[A],R=S*T*4*A;for(let N=0;N<I.count;N++){let U=N*v;p===!0&&(s.fromBufferAttribute(I,N),_[R+U+0]=s.x,_[R+U+1]=s.y,_[R+U+2]=s.z,_[R+U+3]=0),m===!0&&(s.fromBufferAttribute(B,N),_[R+U+4]=s.x,_[R+U+5]=s.y,_[R+U+6]=s.z,_[R+U+7]=0),M===!0&&(s.fromBufferAttribute(L,N),_[R+U+8]=s.x,_[R+U+9]=s.y,_[R+U+10]=s.z,_[R+U+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new Dt(S,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function fg(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return d}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var dg={[Gl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Vl]:"CINEON_TONE_MAPPING",[Wl]:"ACES_FILMIC_TONE_MAPPING",[ql]:"AGX_TONE_MAPPING",[Yl]:"NEUTRAL_TONE_MAPPING",[Xl]:"CUSTOM_TONE_MAPPING"};function pg(i,t,e,n,s,r){let a=new Ne(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new dn;f.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let h=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new we(f,h),p=new Jn(-1,1,1,-1,0,1),m=null,M=null,g=!1,u,y=null,b=[],S=!1;this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let x=0;x<b.length;x++){let v=b[x];v.setSize&&v.setSize(T,_)}},this.setEffects=function(T){b=T,S=b.length>0&&b[0].isRenderPass===!0;let _=a.width,x=a.height;b.length>0&&o===null&&(o=new Ne(_,x,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new Ne(_,x,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&b.some(C=>C.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new Dn(_,x),r===!0&&(c.format=$n,c.type=zi)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let C=0;C<b.length;C++){let A=b[C];A.setSize&&A.setSize(_,x),v&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,_){if(g||T.toneMapping===Sn&&b.length===0)return!1;if(y=_,_!==null){let x=_.width,v=_.height;(a.width!==x||a.height!==v)&&this.setSize(x,v)}return S===!1&&T.setRenderTarget(a),u=T.toneMapping,T.toneMapping=Sn,!0},this.hasRenderPass=function(){return S},this.end=function(T,_){T.toneMapping=u,g=!0;let x=a,v=o;for(let C=0;C<b.length;C++){let A=b[C];A.enabled!==!1&&(A.render(T,v,x,_),A.needsSwap!==!1&&(x=v,v=v===o?l:o))}if(m!==T.outputColorSpace||M!==T.toneMapping){m=T.outputColorSpace,M=T.toneMapping,h.defines={},le.getTransfer(m)===fe&&(h.defines.SRGB_TRANSFER="");let C=dg[M];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(y),T.render(d,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}var $u=new qe,Ku=new Dn(1,1),Qu=new Qs(1),ju=new Ys,tf=new ba,ef=new Ks,Cu=[],Pu=[],Iu=new Float32Array(16),Lu=new Float32Array(9),Du=new Float32Array(4);function Rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ko(i,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Du.set(n),i.uniformMatrix2fv(this.addr,!1,Du),Ce(e,n)}}function yg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),Ce(e,n)}}function Mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Iu.set(n),i.uniformMatrix4fv(this.addr,!1,Iu),Ce(e,n)}}function Sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Go(i){return i.version===0&&(i.compareFunction=sc,i.needsUpdate=!0),i}function Pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Go(Ku):r=$u,e.setTexture2D(t||r,s)}function Ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tf,s)}function Lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Go(Qu):r=ef,e.setTextureCube(t||r,s)}function Dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ju,s)}function Ng(i){switch(i){case 5126:return mg;case 35664:return gg;case 35665:return xg;case 35666:return _g;case 35674:return vg;case 35675:return yg;case 35676:return Mg;case 5124:case 35670:return Sg;case 35667:case 35671:return bg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return Ag;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Dg}}function Ug(i,t){i.uniform1fv(this.addr,t)}function Fg(i,t){let e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Og(i,t){let e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function Bg(i,t){let e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function zg(i,t){let e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kg(i,t){let e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gg(i,t){let e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hg(i,t){i.uniform1iv(this.addr,t)}function Vg(i,t){i.uniform2iv(this.addr,t)}function Wg(i,t){i.uniform3iv(this.addr,t)}function Xg(i,t){i.uniform4iv(this.addr,t)}function qg(i,t){i.uniform1uiv(this.addr,t)}function Yg(i,t){i.uniform2uiv(this.addr,t)}function Zg(i,t){i.uniform3uiv(this.addr,t)}function Jg(i,t){i.uniform4uiv(this.addr,t)}function $g(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Go(Ku):a=$u;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Kg(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||tf,r[a])}function Qg(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Go(Qu):a=ef;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function jg(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ju,r[a])}function tx(i){switch(i){case 5126:return Ug;case 35664:return Fg;case 35665:return Og;case 35666:return Bg;case 35674:return zg;case 35675:return kg;case 35676:return Gg;case 5124:case 35670:return Hg;case 35667:case 35671:return Vg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return Zg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return jg}}var Sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ng(e.type)}},bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tx(e.type)}},wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},yc=/(\w+)(\])?(\[|\.)?/g;function Nu(i,t){i.seq.push(t),i.map[t.id]=t}function ex(i,t,e){let n=i.name,s=n.length;for(yc.lastIndex=0;;){let r=yc.exec(n),a=yc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nu(e,c===void 0?new Sc(o,i,t):new bc(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new wc(o),Nu(e,h)),e=h}}}var As=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ex(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var nx=37297,ix=0;function sx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Fu=new Qt;function rx(i){le._getMatrix(Fu,le.workingColorSpace,i);let t=`mat3( ${Fu.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Xs:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ou(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sx(i.getShaderSource(t),o)}else return r}function ax(i,t){let e=rx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ox={[Gl]:"Linear",[Hl]:"Reinhard",[Vl]:"Cineon",[Wl]:"ACESFilmic",[ql]:"AgX",[Yl]:"Neutral",[Xl]:"Custom"};function lx(i,t){let e=ox[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oo=new $;function cx(){le.getLuminanceCoefficients(Oo);let i=Oo.x.toFixed(4),t=Oo.y.toFixed(4),e=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function ux(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Sr(i){return i!==""}function Bu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(i){return i.replace(dx,px)}function px(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tc(e)}var mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(i){return i.replace(mx,gx)}function gx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var xx={[Ui]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function _x(i){return xx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vx={[Ts]:"ENVMAP_MODE_REFRACTION"};function yx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mx={[Za]:"ENVMAP_BLENDING_MULTIPLY",[jh]:"ENVMAP_BLENDING_MIX",[tu]:"ENVMAP_BLENDING_ADD"};function Sx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mx[i.combine]||"ENVMAP_BLENDING_NONE"}function bx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_x(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=yx(e),h=Sx(e),d=hx(e),p=ux(r),m=s.createProgram(),M,g,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Sr).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Sr).join(`
`),g.length>0&&(g+=`
`)):(M=[Gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),g=[Gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Sn?lx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,ax("linearToOutputTexel",e.outputColorSpace),cx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),a=Tc(a),a=Bu(a,e),a=zu(a,e),o=Tc(o),o=Bu(o,e),o=zu(o,e),a=ku(a),o=ku(o),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=u+M+a,b=u+g+o,S=Uu(s,s.VERTEX_SHADER,y),T=Uu(s,s.FRAGMENT_SHADER,b);s.attachShader(m,S),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(T)||"",R=I.trim(),N=B.trim(),U=L.trim(),z=!0,it=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,T);else{let J=Ou(s,S,"vertex"),X=Ou(s,T,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+J+`
`+X)}else R!==""?$t("WebGLProgram: Program Info Log:",R):(N===""||U==="")&&(it=!1);it&&(A.diagnostics={runnable:z,programLog:R,vertexShader:{log:N,prefix:M},fragmentShader:{log:U,prefix:g}})}s.deleteShader(S),s.deleteShader(T),x=new As(s,m),v=fx(s,m)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let v;this.getAttributes=function(){return v===void 0&&_(this),v};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,nx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ix++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}var wx=0,Ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ac(t),e.set(t,n)),n}},Ac=class{constructor(t){this.id=wx++,this.code=t,this.usedTimes=0}};function Tx(i){return i===Mi||i===vr||i===yr}function Ex(i,t,e,n,s,r){let a=new ds,o=new Ec,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,v,C,A,I,B){let L=A.fog,R=I.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||N,U),it=d[x.type],J=n.precision;x.precision!==null&&(J=n.getMaxPrecision(x.precision),J!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let X=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,et=X!==void 0?X.length:0,ft=0;R.morphAttributes.position!==void 0&&(ft=1),R.morphAttributes.normal!==void 0&&(ft=2),R.morphAttributes.color!==void 0&&(ft=3);let vt,tt,xt,bt;if(it){let Ft=On[it];vt=Ft.vertexShader,tt=Ft.fragmentShader}else{vt=x.vertexShader,tt=x.fragmentShader;let Ft=o.getVertexShaderStage(x),de=o.getFragmentShaderStage(x);o.update(x,Ft,de),xt=Ft.id,bt=de.id}let G=i.getRenderTarget(),P=i.state.buffers.depth.getReversed(),F=I.isInstancedMesh===!0,V=I.isBatchedMesh===!0,H=!!x.map,K=!!x.matcap,q=!!z,k=q&&z.isPMREMTexture===!0,j=!!x.aoMap,rt=!!x.lightMap,dt=!!x.bumpMap&&x.wireframe===!1,lt=!!x.normalMap,Mt=!!x.displacementMap,gt=!!x.emissiveMap,Ct=!!x.metalnessMap,Z=!!x.roughnessMap,ut=x.anisotropy>0,O=x.clearcoat>0,Gt=x.diffuseRoughness>0,Ut=x.dispersion>0,Ht=x.retroreflectivity>0,_t=x.iridescence>0,Yt=x.sheen>0,It=x.transmission>0,Bt=ut&&!!x.anisotropyMap,D=O&&!!x.clearcoatMap,w=O&&!!x.clearcoatNormalMap,Q=O&&!!x.clearcoatRoughnessMap,yt=Gt&&!!x.diffuseRoughnessMap,pt=_t&&!!x.iridescenceMap,wt=_t&&!!x.iridescenceThicknessMap,Et=Yt&&!!x.sheenColorMap,nt=Yt&&!!x.sheenRoughnessMap,at=!!x.specularMap,St=!!x.specularColorMap,W=!!x.specularIntensityMap,mt=It&&!!x.transmissionMap,ht=It&&!!x.thicknessMap,Rt=!!x.gradientMap,At=!!x.alphaMap,Pt=x.alphaTest>0,Zt=!!x.alphaHash,se=!!x.extensions,Tt=Sn;x.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let Jt=k?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ie={shaderID:it,shaderType:x.type,shaderName:x.name,vertexShader:vt,fragmentShader:tt,defines:x.defines,customVertexShaderID:xt,customFragmentShaderID:bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:V,batchingColor:V&&I._colorsTexture!==null,instancing:F,instancingColor:F&&I.instanceColor!==null,instancingMorph:F&&I.morphTexture!==null,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:H,matcap:K,envMap:q,envMapMode:q&&z.mapping,envMapPMREM:k,envMapMaxLod:k?Jt.length-1:null,envMapSize:k?Jt[0].width:null,aoMap:j,lightMap:rt,bumpMap:dt,normalMap:lt,displacementMap:Mt,emissiveMap:gt,normalMapObjectSpace:lt&&x.normalMapType===iu,normalMapTangentSpace:lt&&x.normalMapType===Uo,packedNormalMap:lt&&x.normalMapType===Uo&&Tx(x.normalMap.format),metalnessMap:Ct,roughnessMap:Z,anisotropy:ut,anisotropyMap:Bt,clearcoat:O,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:Q,diffuseRoughness:Gt,diffuseRoughnessMap:yt,dispersion:Ut,retroreflection:Ht,iridescence:_t,iridescenceMap:pt,iridescenceThicknessMap:wt,sheen:Yt,sheenColorMap:Et,sheenRoughnessMap:nt,specularMap:at,specularColorMap:St,specularIntensityMap:W,transmission:It,transmissionMap:mt,thicknessMap:ht,gradientMap:Rt,opaque:x.transparent===!1&&x.blending===ws&&x.alphaToCoverage===!1,alphaMap:At,alphaTest:Pt,alphaHash:Zt,combine:x.combine,mapUv:H&&p(x.map.channel),aoMapUv:j&&p(x.aoMap.channel),lightMapUv:rt&&p(x.lightMap.channel),bumpMapUv:dt&&p(x.bumpMap.channel),normalMapUv:lt&&p(x.normalMap.channel),displacementMapUv:Mt&&p(x.displacementMap.channel),emissiveMapUv:gt&&p(x.emissiveMap.channel),metalnessMapUv:Ct&&p(x.metalnessMap.channel),roughnessMapUv:Z&&p(x.roughnessMap.channel),anisotropyMapUv:Bt&&p(x.anisotropyMap.channel),clearcoatMapUv:D&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(x.sheenRoughnessMap.channel),specularMapUv:at&&p(x.specularMap.channel),specularColorMapUv:St&&p(x.specularColorMap.channel),specularIntensityMapUv:W&&p(x.specularIntensityMap.channel),transmissionMapUv:mt&&p(x.transmissionMap.channel),thicknessMapUv:ht&&p(x.thicknessMap.channel),alphaMapUv:At&&p(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(lt||ut),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(H||At),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:P,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ft,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:B.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:H&&x.map.isVideoTexture===!0&&le.getTransfer(x.map.colorSpace)===fe,decodeVideoTextureEmissive:gt&&x.emissiveMap.isVideoTexture===!0&&le.getTransfer(x.emissiveMap.colorSpace)===fe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===cn,flipSided:x.side===Ye,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:se&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&x.extensions.multiDraw===!0||V)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function M(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)v.push(C),v.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(v,x),u(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function g(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function u(x,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let v=d[x.type],C;if(v){let A=On[v];C=Su.clone(A.uniforms)}else C=x.uniforms;return C}function b(x,v){let C=f.get(v);return C!==void 0?++C.usedTimes:(C=new bx(i,v,x,s),c.push(C),f.set(v,C)),C}function S(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function _(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:_}}function Ax(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,M,g,u){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:g,group:u},i[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=m,y.materialVariant=a(d),y.groupOrder=M,y.renderOrder=d.renderOrder,y.z=g,y.group=u),t++,y}function l(d,p,m,M,g,u,y){y.reversedDepth===!0&&(g=-g);let b=o(d,p,m,M,g,u);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(d,p,m,M,g,u){let y=o(d,p,m,M,g,u);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function f(d,p){e.length>1&&e.sort(d||Rx),n.length>1&&n.sort(p||Hu),s.length>1&&s.sort(p||Hu)}function h(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function Cx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Vu,i.set(n,[a])):s>=r.length?(a=new Vu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Px(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new jt};break;case"SpotLight":e={position:new $,direction:new $,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function Ix(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lx=0;function Dx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nx(i){let t=new Px,e=Ix(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new $);let s=new $,r=new pe,a=new pe;function o(c){let f=0,h=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let p=0,m=0,M=0,g=0,u=0,y=0,b=0,S=0,T=0,_=0,x=0,v=0,C=0,A=0;c.sort(Dx);for(let B=0,L=c.length;B<L;B++){let R=c[B],N=R.color,U=R.intensity,z=R.distance,it=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Mi?it=R.shadow.map.texture:it=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=N.r*U,h+=N.g*U,d+=N.b*U;else if(R.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(R.sh.coefficients[J],U);A++}else if(R.isSunLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,et=e.get(R);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=et,n.sunShadowMap[m]=it;let ft=X.getViewportCount();for(let vt=0;vt<ft;vt++)n.sunShadowMatrix[M+vt]=X.getMatrix(vt),n.sunShadowCascade[M+vt]=X._cascadeData[vt];M+=ft,m++}n.sun[p]=J,p++}else if(R.isDirectionalLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,et=e.get(R);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=it,n.directionalShadowMatrix[g]=R.shadow.matrix,T++}n.directional[g]=J,g++}else if(R.isSpotLight){let J=t.get(R);J.position.setFromMatrixPosition(R.matrixWorld),J.color.copy(N).multiplyScalar(U),J.distance=z,J.coneCos=Math.cos(R.angle),J.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),J.decay=R.decay,n.spot[y]=J;let X=R.shadow;if(R.map&&(n.spotLightMap[v]=R.map,v++,X.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[y]=X.matrix,R.castShadow){let et=e.get(R);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,n.spotShadow[y]=et,n.spotShadowMap[y]=it,x++}y++}else if(R.isRectAreaLight){let J=t.get(R);J.color.copy(N).multiplyScalar(U),J.halfWidth.set(R.width*.5,0,0),J.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=J,b++}else if(R.isPointLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity),J.distance=R.distance,J.decay=R.decay,R.castShadow){let X=R.shadow,et=e.get(R);et.shadowIntensity=X.intensity,et.shadowBias=X.bias,et.shadowNormalBias=X.normalBias,et.shadowRadius=X.radius,et.shadowMapSize=X.mapSize,et.shadowCameraNear=X.camera.near,et.shadowCameraFar=X.camera.far,n.pointShadow[u]=et,n.pointShadowMap[u]=it,n.pointShadowMatrix[u]=R.shadow.matrix,_++}n.point[u]=J,u++}else if(R.isHemisphereLight){let J=t.get(R);J.skyColor.copy(R.color).multiplyScalar(U),J.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[S]=J,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=d;let I=n.hash;(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==u||I.spotLength!==y||I.rectAreaLength!==b||I.hemiLength!==S||I.numSunShadows!==m||I.numDirectionalShadows!==T||I.numPointShadows!==_||I.numSpotShadows!==x||I.numSpotMaps!==v||I.numLightProbes!==A)&&(n.sun.length=p,n.directional.length=g,n.spot.length=y,n.rectArea.length=b,n.point.length=u,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-C,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,I.sunLength=p,I.directionalLength=g,I.pointLength=u,I.spotLength=y,I.rectAreaLength=b,I.hemiLength=S,I.numSunShadows=m,I.numDirectionalShadows=T,I.numPointShadows=_,I.numSpotShadows=x,I.numSpotMaps=v,I.numLightProbes=A,n.version=Lx++)}function l(c,f){let h=0,d=0,p=0,m=0,M=0,g=0,u=f.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let S=c[y];if(S.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(u),h++}else if(S.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),d++}else if(S.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(u),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),m++}else if(S.isRectAreaLight){let T=n.rectArea[M];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(u),a.identity(),r.copy(S.matrixWorld),r.premultiply(u),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(u),p++}else if(S.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(u),g++}}}return{setup:o,setupView:l,state:n}}function Wu(i){let t=new Nx(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ux(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wu(i),t.set(s,[o])):r>=a.length?(o=new Wu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ox=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Bx=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],zx=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Xu=new pe,Mr=new $,Mc=new $;function kx(i,t,e){let n=new gi,s=new Dt,r=new Dt,a=new ve,o=new cr,l=new Da,c={},f=e.maxTextureSize,h={[Nn]:Ye,[Ye]:Nn,[cn]:cn},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Fx,fragmentShader:Ox}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new dn;m.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new we(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ui;let u=this.type;this.render=function(_,x,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===Nh&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ui);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Fi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=u!==this.type;L&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(N=>N.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,N=_.length;R<N;R++){let U=_[R],z=U.shadow;if(z===void 0){$t("WebGLShadowMap:",U,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let it=z.getFrameExtents();s.multiply(it),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/it.x),s.x=r.x*it.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/it.y),s.y=r.y*it.y,z.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=J,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===bs){if(U.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ne(s.x,s.y,{format:Mi,type:pn,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),z.map.texture.name=U.name+".shadowMap",z.map.depthTexture=new Dn(s.x,s.y,Tn),z.map.depthTexture.name=U.name+".shadowMapDepth",z.map.depthTexture.format=qn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=De,z.map.depthTexture.magFilter=De}else U.isPointLight?(z.map=new br(s.x),z.map.depthTexture=new Qs(s.x,wn)):(z.map=new Ne(s.x,s.y),z.map.depthTexture=new Dn(s.x,s.y,wn)),z.map.depthTexture.name=U.name+".shadowMap",z.map.depthTexture.format=qn,this.type===Ui?(z.map.depthTexture.compareFunction=J?ic:nc,z.map.depthTexture.minFilter=Xe,z.map.depthTexture.magFilter=Xe):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=De,z.map.depthTexture.magFilter=De);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let X=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();U.isPointLight!==!0&&z.updateMatrices(U,v);let et=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let ft=0;ft<X;ft++){let vt=z.getCamera(ft);if(U.isPointLight){let tt=z.camera,xt=z.matrix,bt=U.distance||tt.far;bt!==tt.far&&(tt.far=bt,tt.updateProjectionMatrix()),Mr.setFromMatrixPosition(U.matrixWorld),tt.position.copy(Mr),Mc.copy(tt.position),Mc.add(Bx[ft]),tt.up.copy(zx[ft]),tt.lookAt(Mc),tt.updateMatrixWorld(),xt.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Xu.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Xu,tt.coordinateSystem,tt.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(z.map),i.clear());let tt=z.getViewport(ft);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),B.viewport(a)}n=z.getFrustum(ft),S(x,v,vt,U,et,this.type)}z.isPointLightShadow!==!0&&this.type===bs&&y(z,v),z.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(C,A,I)};function y(_,x){let v=t.update(M);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new Ne(s.x,s.y,{format:Mi,type:pn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(x,null,v,d,M,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(x,null,v,p,M,null)}function b(_,x,v,C){let A=null,I=v.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)A=I;else if(A=v.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=A.uuid,L=x.uuid,R=c[B];R===void 0&&(R={},c[B]=R);let N=R[L];N===void 0&&(N=A.clone(),R[L]=N,x.addEventListener("dispose",T)),A=N}if(A.visible=x.visible,A.wireframe=x.wireframe,C===bs?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:h[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=i.properties.get(A);B.light=v}return A}function S(_,x,v,C,A,I){if(_.visible===!1)return;if(_.layers.test(A)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&I===bs)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,_.matrixWorld);let R=t.update(_),N=_.material;if(Array.isArray(N)){let U=R.groups;for(let z=0,it=U.length;z<it;z++){let J=U[z],X=N[J.materialIndex];if(X&&X.visible){let et=b(_,X,C,I);_.onBeforeShadow(i,_,x,v,R,et,J),i.renderBufferDirect(v,null,R,et,_,J),_.onAfterShadow(i,_,x,v,R,et,J)}}}else if(N.visible){let U=b(_,N,C,I);_.onBeforeShadow(i,_,x,v,R,U,null),i.renderBufferDirect(v,null,R,U,_,null),_.onAfterShadow(i,_,x,v,R,U,null)}}let L=_.children;for(let R=0,N=L.length;R<N;R++)S(L[R],x,v,C,A,I)}function T(_){_.target.removeEventListener("dispose",T);for(let v in c){let C=c[v],A=_.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Gx(i,t){function e(){let W=!1,mt=new ve,ht=null,Rt=new ve(0,0,0,0);return{setMask:function(At){ht!==At&&!W&&(i.colorMask(At,At,At,At),ht=At)},setLocked:function(At){W=At},setClear:function(At,Pt,Zt,se,Tt){Tt===!0&&(At*=se,Pt*=se,Zt*=se),mt.set(At,Pt,Zt,se),Rt.equals(mt)===!1&&(i.clearColor(At,Pt,Zt,se),Rt.copy(mt))},reset:function(){W=!1,ht=null,Rt.set(-1,0,0,0)}}}function n(){let W=!1,mt=!1,ht=null,Rt=null,At=null;return{setReversed:function(Pt){if(mt!==Pt){let Zt=t.get("EXT_clip_control");Pt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),mt=Pt;let se=At;At=null,this.setClear(se)}},getReversed:function(){return mt},setTest:function(Pt){Pt?P(i.DEPTH_TEST):F(i.DEPTH_TEST)},setMask:function(Pt){ht!==Pt&&!W&&(i.depthMask(Pt),ht=Pt)},setFunc:function(Pt){if(mt&&(Pt=pu[Pt]),Rt!==Pt){switch(Pt){case fa:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Pt}},setLocked:function(Pt){W=Pt},setClear:function(Pt){At!==Pt&&(At=Pt,mt&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){W=!1,ht=null,Rt=null,At=null,mt=!1}}}function s(){let W=!1,mt=null,ht=null,Rt=null,At=null,Pt=null,Zt=null,se=null,Tt=null;return{setTest:function(Jt){W||(Jt?P(i.STENCIL_TEST):F(i.STENCIL_TEST))},setMask:function(Jt){mt!==Jt&&!W&&(i.stencilMask(Jt),mt=Jt)},setFunc:function(Jt,ie,Ft){(ht!==Jt||Rt!==ie||At!==Ft)&&(i.stencilFunc(Jt,ie,Ft),ht=Jt,Rt=ie,At=Ft)},setOp:function(Jt,ie,Ft){(Pt!==Jt||Zt!==ie||se!==Ft)&&(i.stencilOp(Jt,ie,Ft),Pt=Jt,Zt=ie,se=Ft)},setLocked:function(Jt){W=Jt},setClear:function(Jt){Tt!==Jt&&(i.clearStencil(Jt),Tt=Jt)},reset:function(){W=!1,mt=null,ht=null,Rt=null,At=null,Pt=null,Zt=null,se=null,Tt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},h={},d={},p=new WeakMap,m=[],M=null,g=!1,u=null,y=null,b=null,S=null,T=null,_=null,x=null,v=new jt(0,0,0),C=0,A=!1,I=null,B=null,L=null,R=null,N=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,it=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(J)[1]),z=it>=1):J.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),z=it>=2);let X=null,et={},ft=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),tt=new ve().fromArray(ft),xt=new ve().fromArray(vt);function bt(W,mt,ht,Rt){let At=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(W,Pt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ht;Zt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(mt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Pt}let G={};G[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),P(i.DEPTH_TEST),a.setFunc(os),dt(!1),lt(Ul),P(i.CULL_FACE),j(Fi);function P(W){f[W]!==!0&&(i.enable(W),f[W]=!0)}function F(W){f[W]!==!1&&(i.disable(W),f[W]=!1)}function V(W,mt){return d[W]!==mt?(i.bindFramebuffer(W,mt),d[W]=mt,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function H(W,mt){let ht=m,Rt=!1;if(W){ht=p.get(mt),ht===void 0&&(ht=[],p.set(mt,ht));let At=W.textures;if(ht.length!==At.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,Zt=At.length;Pt<Zt;Pt++)ht[Pt]=i.COLOR_ATTACHMENT0+Pt;ht.length=At.length,Rt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(ht)}function K(W){return M!==W?(i.useProgram(W),M=W,!0):!1}let q={[Oi]:i.FUNC_ADD,[Fh]:i.FUNC_SUBTRACT,[Oh]:i.FUNC_REVERSE_SUBTRACT};q[Bh]=i.MIN,q[zh]=i.MAX;let k={[kh]:i.ZERO,[Gh]:i.ONE,[Hh]:i.SRC_COLOR,[zl]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[qh]:i.DST_COLOR,[Wh]:i.DST_ALPHA,[Vh]:i.ONE_MINUS_SRC_COLOR,[kl]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[Xh]:i.ONE_MINUS_DST_ALPHA,[Jh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function j(W,mt,ht,Rt,At,Pt,Zt,se,Tt,Jt){if(W===Fi){g===!0&&(F(i.BLEND),g=!1);return}if(g===!1&&(P(i.BLEND),g=!0),W!==Uh){if(W!==u||Jt!==A){if((y!==Oi||T!==Oi)&&(i.blendEquation(i.FUNC_ADD),y=Oi,T=Oi),Jt)switch(W){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fl:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",W);break}else switch(W){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",W);break}b=null,S=null,_=null,x=null,v.set(0,0,0),C=0,u=W,A=Jt}return}At=At||mt,Pt=Pt||ht,Zt=Zt||Rt,(mt!==y||At!==T)&&(i.blendEquationSeparate(q[mt],q[At]),y=mt,T=At),(ht!==b||Rt!==S||Pt!==_||Zt!==x)&&(i.blendFuncSeparate(k[ht],k[Rt],k[Pt],k[Zt]),b=ht,S=Rt,_=Pt,x=Zt),(se.equals(v)===!1||Tt!==C)&&(i.blendColor(se.r,se.g,se.b,Tt),v.copy(se),C=Tt),u=W,A=!1}function rt(W,mt){W.side===cn?F(i.CULL_FACE):P(i.CULL_FACE);let ht=W.side===Ye;mt&&(ht=!ht),dt(ht),W.blending===ws&&W.transparent===!1?j(Fi):j(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let Rt=W.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),gt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):F(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(W){I!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),I=W)}function lt(W){W!==Lh?(P(i.CULL_FACE),W!==B&&(W===Ul?i.cullFace(i.BACK):W===Dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):F(i.CULL_FACE),B=W}function Mt(W){W!==L&&(z&&i.lineWidth(W),L=W)}function gt(W,mt,ht){W?(P(i.POLYGON_OFFSET_FILL),(R!==mt||N!==ht)&&(R=mt,N=ht,a.getReversed()&&(mt=-mt,ht=-ht),i.polygonOffset(mt,ht))):F(i.POLYGON_OFFSET_FILL)}function Ct(W){W?P(i.SCISSOR_TEST):F(i.SCISSOR_TEST)}function Z(W){W===void 0&&(W=i.TEXTURE0+U-1),X!==W&&(i.activeTexture(W),X=W)}function ut(W,mt,ht){ht===void 0&&(X===null?ht=i.TEXTURE0+U-1:ht=X);let Rt=et[ht];Rt===void 0&&(Rt={type:void 0,texture:void 0},et[ht]=Rt),(Rt.type!==W||Rt.texture!==mt)&&(X!==ht&&(i.activeTexture(ht),X=ht),i.bindTexture(W,mt||G[W]),Rt.type=W,Rt.texture=mt)}function O(){let W=et[X];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Gt(){try{i.compressedTexImage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function Ut(){try{i.compressedTexImage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function Ht(){try{i.texSubImage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function _t(){try{i.texSubImage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function Bt(){try{i.texStorage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function D(){try{i.texStorage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function w(){try{i.texImage2D(...arguments)}catch(W){Kt("WebGLState:",W)}}function Q(){try{i.texImage3D(...arguments)}catch(W){Kt("WebGLState:",W)}}function yt(W){return h[W]!==void 0?h[W]:i.getParameter(W)}function pt(W,mt){h[W]!==mt&&(i.pixelStorei(W,mt),h[W]=mt)}function wt(W){tt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),tt.copy(W))}function Et(W){xt.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),xt.copy(W))}function nt(W,mt){let ht=c.get(mt);ht===void 0&&(ht=new WeakMap,c.set(mt,ht));let Rt=ht.get(W);Rt===void 0&&(Rt=i.getUniformBlockIndex(mt,W.name),i.uniformBlockBinding(mt,Rt,Rt),ht.set(W,Rt))}function at(W,mt,ht){let At=c.get(mt).get(W);l[At]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,ht),l[At]=ht)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},X=null,et={},d={},l={},p=new WeakMap,m=[],M=null,g=!1,u=null,y=null,b=null,S=null,T=null,_=null,x=null,v=new jt(0,0,0),C=0,A=!1,I=null,B=null,L=null,R=null,N=null,tt.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:P,disable:F,bindFramebuffer:V,drawBuffers:H,useProgram:K,setBlending:j,setMaterial:rt,setFlipSided:dt,setCullFace:lt,setLineWidth:Mt,setPolygonOffset:gt,setScissorTest:Ct,activeTexture:Z,bindTexture:ut,unbindTexture:O,compressedTexImage2D:Gt,compressedTexImage3D:Ut,texImage2D:w,texImage3D:Q,pixelStorei:pt,getParameter:yt,updateUBOMapping:nt,uniformBlockBinding:at,texStorage2D:Bt,texStorage3D:D,texSubImage2D:Ht,texSubImage3D:_t,compressedTexSubImage2D:Yt,compressedTexSubImage3D:It,scissor:wt,viewport:Et,reset:St}}function Hx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,f=new WeakMap,h=new Set,d,p=new WeakMap,m=new Set,M=new FinalizationRegistry(D=>m.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(D,w){return g?new OffscreenCanvas(D,w):qs("canvas")}function y(D,w,Q){let yt=1,pt=Bt(D);if((pt.width>Q||pt.height>Q)&&(yt=Q/Math.max(pt.width,pt.height)),yt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let wt=Math.floor(yt*pt.width),Et=Math.floor(yt*pt.height);d===void 0&&(d=u(wt,Et));let nt=w?u(wt,Et):d;return nt.width=wt,nt.height=Et,nt.getContext("2d").drawImage(D,0,0,wt,Et),$t("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+wt+"x"+Et+")."),nt}else return"data"in D&&$t("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),D;return D}function b(D){return D.generateMipmaps}function S(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(D,w,Q,yt,pt,wt=!1){if(D!==null){if(i[D]!==void 0)return i[D];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Et;yt&&(Et=t.get("EXT_texture_norm16"),Et||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=w;if(w===i.RED&&(Q===i.FLOAT&&(nt=i.R32F),Q===i.HALF_FLOAT&&(nt=i.R16F),Q===i.UNSIGNED_BYTE&&(nt=i.R8),Q===i.UNSIGNED_SHORT&&Et&&(nt=Et.R16_EXT),Q===i.SHORT&&Et&&(nt=Et.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(nt=i.R8UI),Q===i.UNSIGNED_SHORT&&(nt=i.R16UI),Q===i.UNSIGNED_INT&&(nt=i.R32UI),Q===i.BYTE&&(nt=i.R8I),Q===i.SHORT&&(nt=i.R16I),Q===i.INT&&(nt=i.R32I)),w===i.RG&&(Q===i.FLOAT&&(nt=i.RG32F),Q===i.HALF_FLOAT&&(nt=i.RG16F),Q===i.UNSIGNED_BYTE&&(nt=i.RG8),Q===i.UNSIGNED_SHORT&&Et&&(nt=Et.RG16_EXT),Q===i.SHORT&&Et&&(nt=Et.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(nt=i.RG8UI),Q===i.UNSIGNED_SHORT&&(nt=i.RG16UI),Q===i.UNSIGNED_INT&&(nt=i.RG32UI),Q===i.BYTE&&(nt=i.RG8I),Q===i.SHORT&&(nt=i.RG16I),Q===i.INT&&(nt=i.RG32I)),w===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),Q===i.UNSIGNED_INT&&(nt=i.RGB32UI),Q===i.BYTE&&(nt=i.RGB8I),Q===i.SHORT&&(nt=i.RGB16I),Q===i.INT&&(nt=i.RGB32I)),w===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),Q===i.UNSIGNED_INT&&(nt=i.RGBA32UI),Q===i.BYTE&&(nt=i.RGBA8I),Q===i.SHORT&&(nt=i.RGBA16I),Q===i.INT&&(nt=i.RGBA32I)),w===i.RGB&&(Q===i.UNSIGNED_SHORT&&Et&&(nt=Et.RGB16_EXT),Q===i.SHORT&&Et&&(nt=Et.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),w===i.RGBA){let at=wt?Xs:le.getTransfer(pt);Q===i.FLOAT&&(nt=i.RGBA32F),Q===i.HALF_FLOAT&&(nt=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(nt=at===fe?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&Et&&(nt=Et.RGBA16_EXT),Q===i.SHORT&&Et&&(nt=Et.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(D,w){let Q;return D?w===null||w===wn||w===zi?Q=i.DEPTH24_STENCIL8:w===Tn?Q=i.DEPTH32F_STENCIL8:w===Es&&(Q=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===wn||w===zi?Q=i.DEPTH_COMPONENT24:w===Tn?Q=i.DEPTH_COMPONENT32F:w===Es&&(Q=i.DEPTH_COMPONENT16),Q}function v(D,w){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==De&&D.minFilter!==Xe?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function C(D){let w=new WeakRef(D);n.get(D).__ref=w,m.add(w),M.register(D,w,w)}function A(D){let w=n.get(D).__ref;w!==void 0&&(m.delete(w),M.unregister(w))}function I(D){L(D.target)}function B(D){R(D.target)}function L(D){D.removeEventListener("dispose",I),A(D),U(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&h.delete(D)}function R(D){D.removeEventListener("dispose",B),A(D),it(D)}function N(){for(let D of m){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?R(w):L(w))}m.clear(),h.clear()}function U(D){let w=n.get(D);if(w.__webglInit===void 0)return;let Q=D.source,yt=p.get(Q);if(yt){let pt=yt[w.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&z(D),Object.keys(yt).length===0&&p.delete(Q)}n.remove(D)}function z(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let Q=D.source,yt=p.get(Q);delete yt[w.__cacheKey],a.memory.textures--}function it(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Q=D.depthTexture;if(Q&&Q.renderTarget===D&&L(Q),D.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(w.__webglFramebuffer[pt]))for(let wt=0;wt<w.__webglFramebuffer[pt].length;wt++)i.deleteFramebuffer(w.__webglFramebuffer[pt][wt]);else i.deleteFramebuffer(w.__webglFramebuffer[pt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[pt])}else{if(Array.isArray(w.__webglFramebuffer))for(let pt=0;pt<w.__webglFramebuffer.length;pt++)i.deleteFramebuffer(w.__webglFramebuffer[pt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let pt=0;pt<w.__webglColorRenderbuffer.length;pt++)w.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[pt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let yt=D.textures;for(let pt=0,wt=yt.length;pt<wt;pt++){let Et=n.get(yt[pt]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(yt[pt])}n.remove(D)}let J=0;function X(){J=0}function et(){return J}function ft(D){J=D}function vt(){let D=J;return D>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,D}function tt(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function xt(D,w){let Q=n.get(D);if(D.isVideoTexture&&Yt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Q.__version!==D.version){let yt=D.image;if(yt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(Q,D,w);return}}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+w)}function bt(D,w){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){rt(Q,D,w);return}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+w)}function G(D,w){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){rt(Q,D,w);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+w)}function P(D,w){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){dt(Q,D,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+w)}let F={[Ii]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},V={[De]:i.NEAREST,[eu]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[Xe]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[bn]:i.LINEAR_MIPMAP_LINEAR},H={[ru]:i.NEVER,[sc]:i.ALWAYS,[au]:i.LESS,[nc]:i.LEQUAL,[ou]:i.EQUAL,[ic]:i.GEQUAL,[lu]:i.GREATER,[cu]:i.NOTEQUAL};function K(D,w){if(w.type===Tn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Xe||w.magFilter===Ka||w.magFilter===pr||w.magFilter===bn||w.minFilter===Xe||w.minFilter===Ka||w.minFilter===pr||w.minFilter===bn)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,F[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,F[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,F[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,V[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,V[w.minFilter]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,H[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===De||w.minFilter!==pr&&w.minFilter!==bn||w.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function q(D,w){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",I),C(w));let yt=w.source,pt=p.get(yt);pt===void 0&&(pt={},p.set(yt,pt));let wt=tt(w);if(wt!==D.__cacheKey){pt[wt]===void 0&&(pt[wt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),pt[wt].usedTimes++;let Et=pt[D.__cacheKey];Et!==void 0&&(pt[D.__cacheKey].usedTimes--,Et.usedTimes===0&&z(w)),D.__cacheKey=wt,D.__webglTexture=pt[wt].texture}return Q}function k(D,w,Q){return Math.floor(Math.floor(D/Q)/w)}function j(D,w,Q,yt){let wt=D.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Q,yt,w.data);else{wt.sort((W,mt)=>W.start-mt.start);let Et=0;for(let W=1;W<wt.length;W++){let mt=wt[Et],ht=wt[W],Rt=mt.start+mt.count,At=k(ht.start,w.width,4),Pt=k(mt.start,w.width,4);ht.start<=Rt+1&&At===Pt&&k(ht.start+ht.count-1,w.width,4)===At?mt.count=Math.max(mt.count,ht.start+ht.count-mt.start):(++Et,wt[Et]=ht)}wt.length=Et+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let W=0,mt=wt.length;W<mt;W++){let ht=wt[W],Rt=Math.floor(ht.start/4),At=Math.ceil(ht.count/4),Pt=Rt%w.width,Zt=Math.floor(Rt/w.width),se=At,Tt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Zt,se,Tt,Q,yt,w.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function rt(D,w,Q){let yt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(yt=i.TEXTURE_3D);let pt=q(D,w),wt=w.source;e.bindTexture(yt,D.__webglTexture,i.TEXTURE0+Q);let Et=n.get(wt);if(wt.version!==Et.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Tt=le.getPrimaries(le.workingColorSpace),Jt=w.colorSpace===Kn?null:le.getPrimaries(w.colorSpace),ie=w.colorSpace===Kn||Tt===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let at=y(w.image,!1,s.maxTextureSize);at=It(w,at);let St=r.convert(w.format,w.colorSpace),W=r.convert(w.type),mt=_(w.internalFormat,St,W,w.normalized,w.colorSpace,w.isVideoTexture);K(yt,w);let ht,Rt=w.mipmaps,At=w.isVideoTexture!==!0,Pt=Et.__version===void 0||pt===!0,Zt=wt.dataReady,se=v(w,at);if(w.isDepthTexture)mt=x(w.format===$n,w.type),Pt&&(At?e.texStorage2D(i.TEXTURE_2D,1,mt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,mt,at.width,at.height,0,St,W,null));else if(w.isDataTexture)if(Rt.length>0){At&&Pt&&e.texStorage2D(i.TEXTURE_2D,se,mt,Rt[0].width,Rt[0].height);for(let Tt=0,Jt=Rt.length;Tt<Jt;Tt++)ht=Rt[Tt],At?Zt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,ht.width,ht.height,St,W,ht.data):e.texImage2D(i.TEXTURE_2D,Tt,mt,ht.width,ht.height,0,St,W,ht.data);w.generateMipmaps=!1}else At?(Pt&&e.texStorage2D(i.TEXTURE_2D,se,mt,at.width,at.height),Zt&&j(w,at,St,W)):e.texImage2D(i.TEXTURE_2D,0,mt,at.width,at.height,0,St,W,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){At&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,mt,Rt[0].width,Rt[0].height,at.depth);for(let Tt=0,Jt=Rt.length;Tt<Jt;Tt++)if(ht=Rt[Tt],w.format!==En)if(St!==null)if(At){if(Zt)if(w.layerUpdates.size>0){let ie=pc(ht.width,ht.height,w.format,w.type);for(let Ft of w.layerUpdates){let de=ht.data.subarray(Ft*ie/ht.data.BYTES_PER_ELEMENT,(Ft+1)*ie/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,Ft,ht.width,ht.height,1,St,de)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,ht.width,ht.height,at.depth,St,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Tt,mt,ht.width,ht.height,at.depth,0,ht.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,ht.width,ht.height,at.depth,St,W,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Tt,mt,ht.width,ht.height,at.depth,0,St,W,ht.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{At&&Pt&&e.texStorage2D(i.TEXTURE_2D,se,mt,Rt[0].width,Rt[0].height);for(let Tt=0,Jt=Rt.length;Tt<Jt;Tt++)ht=Rt[Tt],w.format!==En?St!==null?At?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Tt,0,0,ht.width,ht.height,St,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,Tt,mt,ht.width,ht.height,0,ht.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Zt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,ht.width,ht.height,St,W,ht.data):e.texImage2D(i.TEXTURE_2D,Tt,mt,ht.width,ht.height,0,St,W,ht.data)}else if(w.isDataArrayTexture)if(At){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,mt,at.width,at.height,at.depth),Zt)if(w.layerUpdates.size>0){let Tt=pc(at.width,at.height,w.format,w.type);for(let Jt of w.layerUpdates){let ie=at.data.subarray(Jt*Tt/at.data.BYTES_PER_ELEMENT,(Jt+1)*Tt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,at.width,at.height,1,St,W,ie)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,W,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,at.width,at.height,at.depth,0,St,W,at.data);else if(w.isData3DTexture)At?(Pt&&e.texStorage3D(i.TEXTURE_3D,se,mt,at.width,at.height,at.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,W,at.data)):e.texImage3D(i.TEXTURE_3D,0,mt,at.width,at.height,at.depth,0,St,W,at.data);else if(w.isFramebufferTexture){if(Pt)if(At)e.texStorage2D(i.TEXTURE_2D,se,mt,at.width,at.height);else{let Tt=at.width,Jt=at.height;for(let ie=0;ie<se;ie++)e.texImage2D(i.TEXTURE_2D,ie,mt,Tt,Jt,0,St,W,null),Tt>>=1,Jt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let Tt=i.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),at.parentNode!==Tt){Tt.appendChild(at),h.add(w),Tt.onpaint=Jt=>{let ie=Jt.changedElements;for(let Ft of h)ie.includes(Ft.image)&&(Ft.needsUpdate=!0)},Tt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let ie=i.RGBA,Ft=i.RGBA,de=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ie,Ft,de,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(At&&Pt){let Tt=Bt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,se,mt,Tt.width,Tt.height)}for(let Tt=0,Jt=Rt.length;Tt<Jt;Tt++)ht=Rt[Tt],At?Zt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,St,W,ht):e.texImage2D(i.TEXTURE_2D,Tt,mt,St,W,ht);w.generateMipmaps=!1}else if(At){if(Pt){let Tt=Bt(at);e.texStorage2D(i.TEXTURE_2D,se,mt,Tt.width,Tt.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,W,at)}else e.texImage2D(i.TEXTURE_2D,0,mt,St,W,at);b(w)&&w.mipmapsAutoUpdate===!0&&S(yt),Et.__version=wt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function dt(D,w,Q){if(w.image.length!==6)return;let yt=q(D,w),pt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Q);let wt=n.get(pt);if(pt.version!==wt.__version||yt===!0){e.activeTexture(i.TEXTURE0+Q);let Et=le.getPrimaries(le.workingColorSpace),nt=w.colorSpace===Kn?null:le.getPrimaries(w.colorSpace),at=w.colorSpace===Kn||Et===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let St=w.isCompressedTexture||w.image[0].isCompressedTexture,W=w.image[0]&&w.image[0].isDataTexture,mt=[];for(let Ft=0;Ft<6;Ft++)!St&&!W?mt[Ft]=y(w.image[Ft],!0,s.maxCubemapSize):mt[Ft]=W?w.image[Ft].image:w.image[Ft],mt[Ft]=It(w,mt[Ft]);let ht=mt[0],Rt=r.convert(w.format,w.colorSpace),At=r.convert(w.type),Pt=_(w.internalFormat,Rt,At,w.normalized,w.colorSpace),Zt=w.isVideoTexture!==!0,se=wt.__version===void 0||yt===!0,Tt=pt.dataReady,Jt=v(w,ht);K(i.TEXTURE_CUBE_MAP,w);let ie;if(w.isDepthTexture){if(Pt=x(w.format===$n,w.type),se)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,ht.width,ht.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,ht.width,ht.height,0,Rt,At,null)}else if(St){Zt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Pt,ht.width,ht.height);for(let Ft=0;Ft<6;Ft++){ie=mt[Ft].mipmaps;for(let de=0;de<ie.length;de++){let Pe=ie[de];w.format!==En?Rt!==null?Zt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,de,0,0,Pe.width,Pe.height,Rt,Pe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,de,Pt,Pe.width,Pe.height,0,Pe.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,de,0,0,Pe.width,Pe.height,Rt,At,Pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,de,Pt,Pe.width,Pe.height,0,Rt,At,Pe.data)}}}else{if(ie=w.mipmaps,Zt&&se){ie.length>0&&Jt++;let Ft=Bt(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Pt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(W){Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,mt[Ft].width,mt[Ft].height,Rt,At,mt[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,mt[Ft].width,mt[Ft].height,0,Rt,At,mt[Ft].data);for(let de=0;de<ie.length;de++){let si=ie[de].image[Ft].image;Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,de+1,0,0,si.width,si.height,Rt,At,si.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,de+1,Pt,si.width,si.height,0,Rt,At,si.data)}}else{Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,Rt,At,mt[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,Rt,At,mt[Ft]);for(let de=0;de<ie.length;de++){let Pe=ie[de];Zt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,de+1,0,0,Rt,At,Pe.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,de+1,Pt,Rt,At,Pe.image[Ft])}}}b(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),wt.__version=pt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function lt(D,w,Q,yt,pt,wt){let Et=r.convert(Q.format,Q.colorSpace),nt=r.convert(Q.type),at=_(Q.internalFormat,Et,nt,Q.normalized,Q.colorSpace),St=n.get(w),W=n.get(Q);if(W.__renderTarget=w,!St.__hasExternalTextures){let mt=Math.max(1,w.width>>wt),ht=Math.max(1,w.height>>wt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,wt,at,mt,ht,w.depth,0,Et,nt,null):e.texImage2D(pt,wt,at,mt,ht,0,Et,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),_t(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,pt,W.__webglTexture,0,Ht(w)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,pt,W.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(D,w,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let yt=w.depthTexture,pt=yt&&yt.isDepthTexture?yt.type:null,wt=x(w.stencilBuffer,pt),Et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(w),wt,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(w),wt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,wt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,D)}else{let yt=w.textures;for(let pt=0;pt<yt.length;pt++){let wt=yt[pt],Et=r.convert(wt.format,wt.colorSpace),nt=r.convert(wt.type),at=_(wt.internalFormat,Et,nt,wt.normalized,wt.colorSpace);_t(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(w),at,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(w),at,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,at,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(D,w,Q){let yt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(w.depthTexture);pt.__renderTarget=w;let wt=yt?w.depthTexture.image[0]:w.depthTexture.image;(!pt.__webglTexture||wt.width!==w.width||wt.height!==w.height)&&(wt.width=w.width,wt.height=w.height,w.depthTexture.needsUpdate=!0),yt?P(w.depthTexture,0):xt(w.depthTexture,0);let Et=pt.__webglTexture,nt=Ht(w),at=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,St=w.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===qn)_t(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,at,Et,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,St,at,Et,0);else if(w.depthTexture.format===$n)_t(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,at,Et,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,St,at,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(D){let w=n.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let yt=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),yt){let pt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,yt.removeEventListener("dispose",pt)};yt.addEventListener("dispose",pt),w.__depthDisposeCallback=pt}w.__boundDepthTexture=yt}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(Q)for(let yt=0;yt<6;yt++)gt(w.__webglFramebuffer[yt],D,yt);else D.texture.mipmaps.length>0?gt(w.__webglFramebuffer[0],D,0):gt(w.__webglFramebuffer,D,0);else if(Q){w.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[yt]),w.__webglDepthbuffer[yt]===void 0)w.__webglDepthbuffer[yt]=i.createRenderbuffer(),Mt(w.__webglDepthbuffer[yt],D,!1);else{let pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=w.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,wt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Mt(w.__webglDepthbuffer,D,!1);else{let pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(D,w,Q){let yt=n.get(D);w!==void 0&&lt(yt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Ct(D)}function ut(D){let w=D.texture,Q=n.get(D),yt=n.get(w);D.addEventListener("dispose",B),C(D);let pt=D.textures,wt=D.isWebGLCubeRenderTarget===!0,Et=pt.length>1;if(Et||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=w.version,a.memory.textures++),wt){Q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(w.mipmaps.length>0){Q.__webglFramebuffer[nt]=[];for(let at=0;at<w.mipmaps.length;at++)Q.__webglFramebuffer[nt][at]=i.createFramebuffer()}else Q.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let nt=0;nt<w.mipmaps.length;nt++)Q.__webglFramebuffer[nt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Et)for(let nt=0,at=pt.length;nt<at;nt++){let St=n.get(pt[nt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&_t(D)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let nt=0;nt<pt.length;nt++){let at=pt[nt];Q.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[nt]);let St=r.convert(at.format,at.colorSpace),W=r.convert(at.type),mt=_(at.internalFormat,St,W,at.normalized,at.colorSpace,D.isXRRenderTarget===!0),ht=Ht(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,mt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(Q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),K(i.TEXTURE_CUBE_MAP,w);for(let nt=0;nt<6;nt++)if(w.mipmaps.length>0)for(let at=0;at<w.mipmaps.length;at++)lt(Q.__webglFramebuffer[nt][at],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,at);else lt(Q.__webglFramebuffer[nt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);b(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let nt=0,at=pt.length;nt<at;nt++){let St=pt[nt],W=n.get(St),mt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(mt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,W.__webglTexture),K(mt,St),lt(Q.__webglFramebuffer,D,St,i.COLOR_ATTACHMENT0+nt,mt,0),b(St)&&S(mt)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(nt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,yt.__webglTexture),K(nt,w),w.mipmaps.length>0)for(let at=0;at<w.mipmaps.length;at++)lt(Q.__webglFramebuffer[at],D,w,i.COLOR_ATTACHMENT0,nt,at);else lt(Q.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,nt,0);b(w)?S(nt):w.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Ct(D)}function O(D){let w=D.textures;for(let Q=0,yt=w.length;Q<yt;Q++){let pt=w[Q];if(b(pt)&&pt.mipmapsAutoUpdate===!0){let wt=T(D),Et=n.get(pt).__webglTexture;e.bindTexture(wt,Et),S(wt),e.unbindTexture()}}}let Gt=[];function Ut(D){if(D.samples>0){if(_t(D)===!1){let w=D.textures,Q=D.width,yt=D.height,pt=i.COLOR_BUFFER_BIT,wt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(D),nt=w.length>1;if(nt)for(let St=0;St<w.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let St=0;St<w.length;St++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let W=n.get(w[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,Q,yt,0,0,Q,yt,pt,i.NEAREST),l===!0&&(Gt.length=0,Gt.push(i.COLOR_ATTACHMENT0+St),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Gt.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let St=0;St<w.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let W=n.get(w[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,W,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ht(D){return Math.min(s.maxSamples,D.samples)}function _t(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Yt(D){let w=a.render.frame;f.get(D)!==w&&(f.set(D,w),D.update())}function It(D,w){let Q=D.colorSpace,yt=D.format,pt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==ls&&Q!==Kn&&(le.getTransfer(Q)===fe?(yt!==En||pt!==Ke)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",Q)),w}function Bt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=vt,this.resetTextureUnits=X,this.getTextureUnits=et,this.setTextureUnits=ft,this.setTexture2D=xt,this.setTexture2DArray=bt,this.setTexture3D=G,this.setTextureCube=P,this.rebindTextures=Z,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=_t,this.dispose=N}function Vx(i,t){function e(n,s=Kn){let r,a=le.getTransfer(s);if(n===Ke)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===to)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===$l)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===jl)return i.ALPHA;if(n===tc)return i.RGB;if(n===En)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===ec)return i.RED;if(n===eo)return i.RED_INTEGER;if(n===Mi)return i.RG;if(n===no)return i.RG_INTEGER;if(n===io)return i.RGBA_INTEGER;if(n===mr||n===gr||n===xr||n===_r)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===ro||n===ao||n===oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lo||n===co||n===ho||n===uo||n===fo||n===vr||n===po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lo||n===co)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ho)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uo)return r.COMPRESSED_R11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vr)return r.COMPRESSED_RG11_EAC;if(n===po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mo||n===go||n===xo||n===_o||n===vo||n===yo||n===Mo||n===So||n===bo||n===wo||n===To||n===Eo||n===Ao||n===Ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===go)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===So)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ao)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Co||n===Po||n===Io)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Co)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lo||n===Do||n===yr||n===No)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new js(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:Wx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cc=class extends In{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,d=null,p=null,m=null,M=typeof XRWebGLBinding<"u",g=new Rc,u={},y=e.getContextAttributes(),b=null,S=null,T=[],_=[],x=new Dt,v=null,C=null,A=new rn;A.viewport=new ve;let I=new rn;I.viewport=new ve;let B=[A,I],L=new Xa,R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let xt=T[tt];return xt===void 0&&(xt=new ps,T[tt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(tt){let xt=T[tt];return xt===void 0&&(xt=new ps,T[tt]=xt),xt.getGripSpace()},this.getHand=function(tt){let xt=T[tt];return xt===void 0&&(xt=new ps,T[tt]=xt),xt.getHandSpace()};function U(tt){let xt=_.indexOf(tt.inputSource);if(xt===-1)return;let bt=T[xt];bt!==void 0&&(bt.update(tt.inputSource,tt.frame,c||a),bt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",it);for(let tt=0;tt<T.length;tt++){let xt=_[tt];xt!==null&&(_[tt]=null,T[tt].disconnect(xt))}R=null,N=null,g.reset();for(let tt in u)delete u[tt];if(t.setRenderTarget(b),p=null,d=null,h=null,s=null,S=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(x.width,x.height,!1),C!==null){let tt=C.camera;tt.fov=C.fov,tt.zoom=C.zoom,tt.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",it),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,G=null,P=null;y.depth&&(P=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=y.stencil?$n:qn,G=y.stencil?zi:wn);let F={colorFormat:e.RGBA8,depthFormat:P,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(F),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Ne(d.textureWidth,d.textureHeight,{format:En,type:Ke,depthTexture:new Dn(d.textureWidth,d.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ne(p.framebufferWidth,p.framebufferHeight,{format:En,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(tt){for(let xt=0;xt<tt.removed.length;xt++){let bt=tt.removed[xt],G=_.indexOf(bt);G>=0&&(_[G]=null,T[G].disconnect(bt))}for(let xt=0;xt<tt.added.length;xt++){let bt=tt.added[xt],G=_.indexOf(bt);if(G===-1){for(let F=0;F<T.length;F++)if(F>=_.length){_.push(bt),G=F;break}else if(_[F]===null){_[F]=bt,G=F;break}if(G===-1)break}let P=T[G];P&&P.connect(bt)}}function J(tt,xt){xt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(xt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let xt=tt.near,bt=tt.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),L.near=I.near=A.near=xt,L.far=I.far=A.far=bt,(R!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),R=L.near,N=L.far),L.layers.mask=tt.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let G=tt.parent,P=L.cameras;J(L,G);for(let F=0;F<P.length;F++)J(P[F],G);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&tt.isPerspectiveCamera&&(C={camera:tt,fov:tt.fov,zoom:tt.zoom}),X(tt,L,G)};function X(tt,xt,bt){bt===null?tt.matrix.copy(xt.matrixWorld):(tt.matrix.copy(bt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(xt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(xt.projectionMatrix),tt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=us*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(tt){return u[tt]};let et=null;function ft(tt,xt){if(f=xt.getViewerPose(c||a),m=xt,f!==null){let bt=f.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let G=!1;bt.length!==L.cameras.length&&(L.cameras.length=0,G=!0);for(let H=0;H<bt.length;H++){let K=bt[H],q=null;if(p!==null)q=p.getViewport(K);else{let j=h.getViewSubImage(d,K);q=j.viewport,H===0&&(t.setRenderTargetTextures(S,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(S))}let k=B[H];k===void 0&&(k=new rn,k.layers.enable(H),k.viewport=new ve,B[H]=k),k.matrix.fromArray(K.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(K.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(q.x,q.y,q.width,q.height),H===0&&(L.matrix.copy(k.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),G===!0&&L.cameras.push(k)}let P=s.enabledFeatures;if(P&&P.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();let H=h.getDepthInformation(bt[0]);H&&H.isValid&&H.texture&&g.init(H,s.renderState)}if(P&&P.includes("camera-access")&&M){t.state.unbindTexture(),h=n.getBinding();for(let H=0;H<bt.length;H++){let K=bt[H].camera;if(K){let q=u[K];q||(q=new js,u[K]=q);let k=h.getCameraImage(K);q.sourceTexture=k}}}}for(let bt=0;bt<T.length;bt++){let G=_[bt],P=T[bt];G!==null&&P!==void 0&&P.update(G,xt,c||a)}et&&et(tt,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),m=null}let vt=new qu;vt.setAnimationLoop(ft),this.setAnimationLoop=function(tt){et=tt},this.dispose=function(){}}},qx=new pe,nf=new Qt;nf.set(-1,0,0,0,1,0,0,0,1);function Yx(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,uc(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,y,b,S){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(g,u):u.isMeshLambertMaterial?(r(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(g,u),h(g,u)):u.isMeshPhongMaterial?(r(g,u),f(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(g,u),d(g,u),u.isMeshPhysicalMaterial&&p(g,u,S)):u.isMeshMatcapMaterial?(r(g,u),m(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),M(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(a(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,y,b):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Ye&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Ye&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let y=t.get(u),b=y.envMap,S=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nf),g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function a(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,y,b){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*y,g.scale.value=b*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function f(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function h(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function p(g,u,y){g.ior.value=u.ior,u.diffuseRoughness>0&&(g.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ye&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.retroreflectivity>0&&(g.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,u){u.matcap&&(g.matcap.value=u.matcap)}function M(g,u){let y=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zx(i,t,e,n){let s={},r={};function a(y,b){let S=b.program;n.uniformBlockBinding(y,S,s[y.id])}function o(y,b){let S=s[y.id];S===void 0&&(m(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",g));let T=b.program;n.updateUBOMapping(y,T);let _=t.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let b=i.createBuffer(),S=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],S=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let _=0,x=S.length;_<x;_++){let v=S[_];if(Array.isArray(v))for(let C=0,A=v.length;C<A;C++)f(v[C],_,C,T);else f(v,_,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,b,S,T){if(d(y,b,S,T)===!0){let _=y.__offset,x=y.value;if(Array.isArray(x)){let v=0;for(let C=0;C<x.length;C++){let A=x[C],I=M(A,!0);h(A,y.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function h(y,b,S){typeof y=="number"||typeof y=="boolean"?b[S]=y:y.isMatrix3?(b[S]=y.elements[0],b[S+1]=y.elements[1],b[S+2]=y.elements[2],b[S+3]=0,b[S+4]=y.elements[3],b[S+5]=y.elements[4],b[S+6]=y.elements[5],b[S+7]=0,b[S+8]=y.elements[6],b[S+9]=y.elements[7],b[S+10]=y.elements[8],b[S+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-S),S):y.toArray(b,S)}function d(y,b,S,T){let _=y.value,x=b+"_"+S;if(Array.isArray(_)){T[x]===void 0&&(T[x]=[]);let v=T[x],C=!1;for(let A=0;A<_.length;A++)p(_[A],v,A)===!0&&(C=!0);return C}return p(_,T,x)}function p(y,b,S){if(b[S]===void 0)return typeof y=="number"||typeof y=="boolean"?b[S]=y:ArrayBuffer.isView(y)?b[S]=y.slice():b[S]=y.clone(),!0;{let T=b[S];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return b[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let b=y.uniforms,S=0,T=16;for(let x=0,v=b.length;x<v;x++){let C=Array.isArray(b[x])?b[x]:[b[x]];for(let A=0,I=C.length;A<I;A++){let B=C[A],L=Array.isArray(B.value)?B.value:[B.value],R=Array.isArray(b[x])||Array.isArray(B.value),N=S;for(let z=0,it=L.length;z<it;z++){let J=L[z],X=M(J,R),et=S%T,ft=et%X.boundary,vt=et+ft;S+=ft,vt!==0&&T-vt<X.storage&&(S+=T-vt),z===0&&(N=S),S+=X.storage}let U=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new U((S-N)/Float32Array.BYTES_PER_ELEMENT),B.__offset=N}}let _=S%T;return _>0&&(S+=T-_),y.__size=S,y.__cache={},this}function M(y,b){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(y){let b=y.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function u(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:u}}var Jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function $x(){return Fn===null&&(Fn=new wa(Jx,16,16,Mi,pn),Fn.name="DFG_LUT",Fn.minFilter=Xe,Fn.magFilter=Xe,Fn.wrapS=Cn,Fn.wrapT=Cn,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var zo=class{constructor(t={}){let{canvas:e=uu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Ke}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let M=p,g=new Set([io,no,eo]),u=new Set([Ke,wn,Es,zi,ja,to]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,_=null,x=[],v=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,B=null,L=null,R=null,N=null;this._outputColorSpace=Se;let U=0,z=0,it=null,J=-1,X=null,et=new ve,ft=new ve,vt=null,tt=new jt(0),xt=0,bt=e.width,G=e.height,P=1,F=null,V=null,H=new ve(0,0,bt,G),K=new ve(0,0,bt,G),q=!1,k=new gi,j=new Ta,rt=!1,dt=!1,lt=new pe,Mt=new $,gt=new ve,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function ut(){return it===null?P:1}let O=n;function Gt(E,Y){return e.getContext(E,Y)}let Ut,Ht,_t,Yt,It,Bt,D,w,Q,yt,pt,wt,Et,nt,at,St,W,mt,ht,Rt,At,Pt,Zt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ya}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),O===null){let Y="webgl2";if(O=Gt(Y,E),O===null)throw Gt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(E){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Kt("WebGLRenderer: "+E.message),E}function se(){Ut=new og(O),Ut.init(),At=new Vx(O,Ut),Ht=new $0(O,Ut,t,At),_t=new Gx(O,Ut),Ht.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),L=O.createFramebuffer(),R=O.createFramebuffer(),N=O.createFramebuffer(),Yt=new hg(O),It=new Ax,Bt=new Hx(O,Ut,_t,It,Ht,At,Yt),D=new ag(A),w=new fp(O),Pt=new Z0(O,w),Q=new lg(O,w,Yt,Pt),yt=new fg(O,Q,w,Pt,Yt),mt=new ug(O,Ht,Bt),at=new K0(It),pt=new Ex(A,D,Ut,Ht,Pt,at),wt=new Yx(A,It),Et=new Cx,nt=new Ux(Ut),W=new Y0(A,D,_t,yt,m,l),St=new kx(A,yt,Ht),Zt=new Zx(O,Yt,Ht,_t),ht=new J0(O,Ut,Yt),Rt=new cg(O,Ut,Yt),Yt.programs=pt.programs,A.capabilities=Ht,A.extensions=Ut,A.properties=It,A.renderLists=Et,A.shadowMap=St,A.state=_t,A.info=Yt}M!==Ke&&(C=new pg(M,e.width,e.height,o,s,r));let Tt=new Cc(A,O);this.xr=Tt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Ut.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ut.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(E){E!==void 0&&(P=E,this.setSize(bt,G,!1))},this.getSize=function(E){return E.set(bt,G)},this.setSize=function(E,Y,ct=!0){if(Tt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=E,G=Y,e.width=Math.floor(E*P),e.height=Math.floor(Y*P),ct===!0&&(e.style.width=E+"px",e.style.height=Y+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(bt*P,G*P).floor()},this.setDrawingBufferSize=function(E,Y,ct){bt=E,G=Y,P=ct,e.width=Math.floor(E*ct),e.height=Math.floor(Y*ct),this.setViewport(0,0,E,Y)},this.setEffects=function(E){if(M===Ke){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Y=0;Y<E.length;Y++)if(E[Y].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(et)},this.getViewport=function(E){return E.copy(H)},this.setViewport=function(E,Y,ct,st){E.isVector4?H.set(E.x,E.y,E.z,E.w):H.set(E,Y,ct,st),_t.viewport(et.copy(H).multiplyScalar(ut()).round())},this.getScissor=function(E){return E.copy(K)},this.setScissor=function(E,Y,ct,st){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,Y,ct,st),_t.scissor(ft.copy(K).multiplyScalar(ut()).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(E){_t.setScissorTest(q=E)},this.setOpaqueSort=function(E){F=E},this.setTransparentSort=function(E){V=E},this.getClearColor=function(E){return E.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,ct=!0){let st=0;if(E){let ot=!1;if(it!==null){let Nt=it.texture.format;ot=g.has(Nt)}if(ot){let Nt=it.texture.type,Vt=u.has(Nt),Lt=W.getClearColor(),zt=W.getClearAlpha(),qt=Lt.r,te=Lt.g,ae=Lt.b;Vt?(y[0]=qt,y[1]=te,y[2]=ae,y[3]=zt,O.clearBufferuiv(O.COLOR,0,y)):(b[0]=qt,b[1]=te,b[2]=ae,b[3]=zt,O.clearBufferiv(O.COLOR,0,b))}else st|=O.COLOR_BUFFER_BIT}Y&&(st|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(st|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&O.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),W.dispose(),Et.dispose(),nt.dispose(),Bt.dispose(),It.dispose(),D.dispose(),yt.dispose(),Q.dispose(),Pt.dispose(),Zt.dispose(),pt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",kc),Tt.removeEventListener("sessionend",Gc),bi.stop()};function Jt(E){E.preventDefault(),ac("WebGLRenderer: Context Lost."),I=!0}function ie(){ac("WebGLRenderer: Context Restored."),I=!1;let E=Yt.autoReset,Y=St.enabled,ct=St.autoUpdate,st=St.needsUpdate,ot=St.type;se(),Yt.autoReset=E,St.enabled=Y,St.autoUpdate=ct,St.needsUpdate=st,St.type=ot}function Ft(E){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function de(E){let Y=E.target;Y.removeEventListener("dispose",de),Pe(Y)}function Pe(E){si(E),It.remove(E)}function si(E){let Y=It.get(E).programs;Y!==void 0&&(Y.forEach(function(ct){pt.releaseProgram(ct)}),E.isShaderMaterial&&pt.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,ct,st,ot,Nt){Y===null&&(Y=Ct);let Vt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Lt=zf(E,Y,ct,st,ot);_t.setMaterial(st,Vt);let zt=ct.index,qt=1;if(st.wireframe===!0){if(zt=Q.getWireframeAttribute(ct),zt===void 0)return;qt=2}let te=ct.drawRange,ae=ct.attributes.position,Wt=te.start*qt,oe=(te.start+te.count)*qt;Nt!==null&&(Wt=Math.max(Wt,Nt.start*qt),oe=Math.min(oe,(Nt.start+Nt.count)*qt)),zt!==null?(Wt=Math.max(Wt,0),oe=Math.min(oe,zt.count)):ae!=null&&(Wt=Math.max(Wt,0),oe=Math.min(oe,ae.count));let Te=oe-Wt;if(Te<0||Te===1/0)return;Pt.setup(ot,st,Lt,ct,zt);let xe,ge=ht;if(zt!==null&&(xe=w.get(zt),ge=Rt,ge.setIndex(xe)),ot.isMesh)st.wireframe===!0?(_t.setLineWidth(st.wireframeLinewidth*ut()),ge.setMode(O.LINES)):ge.setMode(O.TRIANGLES);else if(ot.isLine){let Be=st.linewidth;Be===void 0&&(Be=1),_t.setLineWidth(Be*ut()),ot.isLineSegments?ge.setMode(O.LINES):ot.isLineLoop?ge.setMode(O.LINE_LOOP):ge.setMode(O.LINE_STRIP)}else ot.isPoints?ge.setMode(O.POINTS):ot.isSprite&&ge.setMode(O.TRIANGLES);if(ot.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))ge.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let Be=ot._multiDrawStarts,Xt=ot._multiDrawCounts,We=ot._multiDrawCount,ue=zt?w.get(zt).bytesPerElement:1,wi=It.get(st).currentProgram.getUniforms();for(let ze=0;ze<We;ze++)wi.setValue(O,"_gl_DrawID",ze),ge.render(Be[ze]/ue,Xt[ze])}else if(ot.isInstancedMesh)ge.renderInstances(Wt,Te,ot.count);else if(ct.isInstancedBufferGeometry){let Be=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Xt=Math.min(ct.instanceCount,Be);ge.renderInstances(Wt,Te,Xt)}else ge.render(Wt,Te)};function zc(E,Y,ct,st){B!==null&&E.isNodeMaterial&&B.setObject(st,E),rt===!0&&at.setState(E,ct,!1),E.transparent===!0&&E.side===cn&&E.forceSinglePass===!1?(E.side=Ye,E.needsUpdate=!0,Ls(E,Y,st),E.side=Nn,E.needsUpdate=!0,Ls(E,Y,st),E.side=cn):Ls(E,Y,st)}this.compile=function(E,Y,ct=null){ct===null&&(ct=E),B!==null&&B.renderStart(E,Y,ct),_=nt.get(ct),_.init(Y),v.push(_),ct.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Y.layers)&&(_.pushLight(ot),ot.castShadow&&_.pushShadow(ot))}),E!==ct&&E.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Y.layers)&&(_.pushLight(ot),ot.castShadow&&_.pushShadow(ot))}),_.setupLights(),B!==null&&B.updateLights(_.state.lightsArray),dt=this.localClippingEnabled,rt=at.init(this.clippingPlanes,dt),rt===!0&&at.setGlobalState(this.clippingPlanes,Y),B!==null&&St.render(_.state.shadowsArray,ct,Y);let st=new Set;return E.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Nt=ot.material;if(Nt)if(Array.isArray(Nt))for(let Vt=0;Vt<Nt.length;Vt++){let Lt=Nt[Vt];zc(Lt,ct,Y,ot),st.add(Lt)}else zc(Nt,ct,Y,ot),st.add(Nt)}),_=v.pop(),B!==null&&B.renderEnd(),st},this.compileAsync=function(E,Y,ct=null){let st=this.compile(E,Y,ct);return new Promise(ot=>{function Nt(){if(st.forEach(function(Vt){let zt=It.get(Vt).currentProgram;(zt===void 0||zt.isReady())&&st.delete(Vt)}),st.size===0){ot(E);return}setTimeout(Nt,10)}Ut.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Jo=null;function Of(E){Jo&&Jo(E)}function kc(){bi.stop()}function Gc(){bi.start()}let bi=new qu;bi.setAnimationLoop(Of),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(E){Jo=E,Tt.setAnimationLoop(E),E===null?bi.stop():bi.start()},Tt.addEventListener("sessionstart",kc),Tt.addEventListener("sessionend",Gc),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;B!==null&&B.renderStart(E,Y);let ct=Tt.enabled===!0&&Tt.isPresenting===!0,st=C!==null&&(it===null||ct)&&C.begin(A,it);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(Y),Y=Tt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,Y,it),_=nt.get(E,v.length),_.init(Y),_.state.textureUnits=Bt.getTextureUnits(),v.push(_),lt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?j.setFromArrayCamera(Y):k.setFromProjectionMatrix(lt,un,Y.reversedDepth),dt=this.localClippingEnabled,rt=at.init(this.clippingPlanes,dt),T=Et.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let Vt=A.xr.getDepthSensingMesh();Vt!==null&&$o(Vt,Y,-1/0,A.sortObjects)}$o(E,Y,0,A.sortObjects),T.finish(),B!==null&&B.updateLights(_.state.lightsArray),A.sortObjects===!0&&T.sort(F,V),Z=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Z&&W.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),rt===!0&&at.beginShadows();let ot=_.state.shadowsArray;if(St.render(ot,E,Y),rt===!0&&at.endShadows(),(st&&C.hasRenderPass())===!1){let Vt=T.opaque,Lt=T.transmissive;if(_.setupLights(),Y.isArrayCamera){let zt=Y.cameras;if(Lt.length>0)for(let qt=0,te=zt.length;qt<te;qt++){let ae=zt[qt];Vc(Vt,Lt,E,ae)}Z&&W.render(E);for(let qt=0,te=zt.length;qt<te;qt++){let ae=zt[qt];Hc(T,E,ae,ae.viewport)}}else Lt.length>0&&Vc(Vt,Lt,E,Y),Z&&W.render(E),Hc(T,E,Y)}it!==null&&z===0&&(Bt.updateMultisampleRenderTarget(it),Bt.updateRenderTargetMipmap(it)),st&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,Y),Pt.resetDefaultState(),J=-1,X=null,v.pop(),v.length>0?(_=v[v.length-1],Bt.setTextureUnits(_.state.textureUnits),rt===!0&&at.setGlobalState(A.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,B!==null&&B.renderEnd()};function $o(E,Y,ct,st){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)ct=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){let Vt=Y.isArrayCamera?j:k;if(!E.frustumCulled||E.intersectsFrustum(Vt)){st&&gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(lt);let Lt=yt.update(E),zt=E.material;zt.visible&&T.push(E,Lt,zt,ct,gt.z,null,Y)}}else if(E.isMesh||E.isLine||E.isPoints){let Vt=Y.isArrayCamera?j:k;if(!E.frustumCulled||E.intersectsFrustum(Vt)){let Lt=yt.update(E),zt=E.material;if(st&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),gt.copy(E.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),gt.copy(Lt.boundingSphere.center)),gt.applyMatrix4(E.matrixWorld).applyMatrix4(lt)),Array.isArray(zt)){let qt=Lt.groups;for(let te=0,ae=qt.length;te<ae;te++){let Wt=qt[te],oe=zt[Wt.materialIndex];oe&&oe.visible&&T.push(E,Lt,oe,ct,gt.z,Wt,Y)}}else zt.visible&&T.push(E,Lt,zt,ct,gt.z,null,Y)}}}let Nt=E.children;for(let Vt=0,Lt=Nt.length;Vt<Lt;Vt++)$o(Nt[Vt],Y,ct,st)}function Hc(E,Y,ct,st){let{opaque:ot,transmissive:Nt,transparent:Vt}=E;_.setupLightsView(ct),rt===!0&&at.setGlobalState(A.clippingPlanes,ct),st&&_t.viewport(et.copy(st)),ot.length>0&&Ur(ot,Y,ct),Nt.length>0&&Ur(Nt,Y,ct),Vt.length>0&&Ur(Vt,Y,ct),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Vc(E,Y,ct,st){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[st.id]===void 0){let Wt=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[st.id]=new Ne(1,1,{generateMipmaps:!0,type:Wt?pn:Ke,minFilter:bn,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let Nt=_.state.transmissionRenderTarget[st.id],Vt=st.viewport||et;Nt.setSize(Vt.z*A.transmissionResolutionScale,Vt.w*A.transmissionResolutionScale);let Lt=A.getRenderTarget(),zt=A.getActiveCubeFace(),qt=A.getActiveMipmapLevel();A.setRenderTarget(Nt),A.getClearColor(tt),xt=A.getClearAlpha(),xt<1&&A.setClearColor(16777215,.5),A.clear(),Z&&W.render(ct);let te=A.toneMapping;A.toneMapping=Sn;let ae=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),_.setupLightsView(st),rt===!0&&at.setGlobalState(A.clippingPlanes,st),Ur(E,ct,st),Bt.updateMultisampleRenderTarget(Nt),Bt.updateRenderTargetMipmap(Nt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let oe=0,Te=Y.length;oe<Te;oe++){let xe=Y[oe],{object:ge,geometry:Be,material:Xt,group:We}=xe;if(Xt.side===cn&&ge.layers.test(st.layers)){let ue=Xt.side;Xt.side=Ye,Xt.needsUpdate=!0,Wc(ge,ct,st,Be,Xt,We),Xt.side=ue,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(Bt.updateMultisampleRenderTarget(Nt),Bt.updateRenderTargetMipmap(Nt))}A.setRenderTarget(Lt,zt,qt),A.setClearColor(tt,xt),ae!==void 0&&(st.viewport=ae),A.toneMapping=te}function Ur(E,Y,ct){let st=Y.isScene===!0?Y.overrideMaterial:null;for(let ot=0,Nt=E.length;ot<Nt;ot++){let Vt=E[ot],{object:Lt,geometry:zt,group:qt}=Vt,te=Vt.material;te.allowOverride===!0&&st!==null&&(te=st),Lt.layers.test(ct.layers)&&Wc(Lt,Y,ct,zt,te,qt)}}function Wc(E,Y,ct,st,ot,Nt){B!==null&&ot.isNodeMaterial&&B.setObject(E,ot),E.onBeforeRender(A,Y,ct,st,ot,Nt),E.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ot.onBeforeRender(A,Y,ct,st,E,Nt),ot.transparent===!0&&ot.side===cn&&ot.forceSinglePass===!1?(ot.side=Ye,ot.needsUpdate=!0,A.renderBufferDirect(ct,Y,st,ot,E,Nt),ot.side=Nn,ot.needsUpdate=!0,A.renderBufferDirect(ct,Y,st,ot,E,Nt),ot.side=cn):A.renderBufferDirect(ct,Y,st,ot,E,Nt),E.onAfterRender(A,Y,ct,st,ot,Nt)}function Xc(E){let Y=0;for(let ct of E)ct.texture!==null&&Y++;return Y}function Ls(E,Y,ct){Y.isScene!==!0&&(Y=Ct);let st=It.get(E),ot=_.state.lights,Nt=_.state.shadowsArray,Vt=ot.state.version,Lt=pt.getParameters(E,ot.state,Nt,Y,ct,_.state.lightProbeGridArray),zt=pt.getProgramCacheKey(Lt),qt=st.programs;st.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Y.environment:null,st.fog=Y.fog;let te=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;st.envMap=D.get(E.envMap||st.environment,te),st.envMapRotation=st.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",de),qt=new Map,st.programs=qt,st.programVariants=new Map);let ae=qt.get(zt);if(ae!==void 0){if(st.currentProgram===ae&&st.lightsStateVersion===Vt)return Yc(E,Lt),ae}else Lt.uniforms=pt.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,ct,Lt),E.onBeforeCompile(Lt,A),ae=pt.acquireProgram(Lt,zt),qt.set(zt,ae),st.uniforms=Lt.uniforms;let Wt=st.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Wt.clippingPlanes=at.uniform),Yc(E,Lt),st.needsLights=Gf(E),st.lightsStateVersion=Vt,st.needsLights&&(Wt.ambientLightColor.value=ot.state.ambient,Wt.lightProbe.value=ot.state.probe,Wt.sunLights.value=ot.state.sun,Wt.sunLightShadows.value=ot.state.sunShadow,Wt.directionalLights.value=ot.state.directional,Wt.directionalLightShadows.value=ot.state.directionalShadow,Wt.spotLights.value=ot.state.spot,Wt.spotLightShadows.value=ot.state.spotShadow,Wt.rectAreaLights.value=ot.state.rectArea,Wt.ltc_1.value=ot.state.rectAreaLTC1,Wt.ltc_2.value=ot.state.rectAreaLTC2,Wt.pointLights.value=ot.state.point,Wt.pointLightShadows.value=ot.state.pointShadow,Wt.hemisphereLights.value=ot.state.hemi,Wt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Wt.sunShadowCascade.value=ot.state.sunShadowCascade,Wt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Wt.spotLightMatrix.value=ot.state.spotLightMatrix,Wt.spotLightMap.value=ot.state.spotLightMap,Wt.pointShadowMatrix.value=ot.state.pointShadowMatrix),st.numLightProbeGrids=Xc(_.state.lightProbeGridArray),st.currentProgram=ae,st.uniformsList=null,ae}function Bf(E,Y,ct,st,ot){let Nt=It.get(E),Vt=Nt.currentProgram.id+","+st+","+ot,Lt=Nt.programVariants.get(Vt);return Lt===void 0?(Lt=Ls(E,Y,ct),Nt.programVariants.set(Vt,Lt)):(Nt.currentProgram=Lt,Nt.uniformsList=null,Nt.outputColorSpace=st,Nt.toneMapping=ot),Lt}function qc(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=As.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function Yc(E,Y){let ct=It.get(E);ct.outputColorSpace=Y.outputColorSpace,ct.batching=Y.batching,ct.batchingColor=Y.batchingColor,ct.instancing=Y.instancing,ct.instancingColor=Y.instancingColor,ct.instancingMorph=Y.instancingMorph,ct.skinning=Y.skinning,ct.morphTargets=Y.morphTargets,ct.morphNormals=Y.morphNormals,ct.morphColors=Y.morphColors,ct.morphTargetsCount=Y.morphTargetsCount,ct.numClippingPlanes=Y.numClippingPlanes,ct.numIntersection=Y.numClipIntersection,ct.vertexAlphas=Y.vertexAlphas,ct.vertexTangents=Y.vertexTangents,ct.toneMapping=Y.toneMapping}function zf(E,Y,ct,st,ot){Y.isScene!==!0&&(Y=Ct),Bt.resetTextureUnits();let Nt=Y.fog,Vt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?Y.environment:null,Lt=it===null?A.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:le.workingColorSpace,zt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,qt=D.get(st.envMap||Vt,zt),te=st.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ae=!!ct.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Wt=!!ct.morphAttributes.position,oe=!!ct.morphAttributes.normal,Te=!!ct.morphAttributes.color,xe=Sn;st.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(xe=A.toneMapping);let ge=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Be=ge!==void 0?ge.length:0,Xt=It.get(st),We=_.state.lights;if(rt===!0&&(dt===!0||E!==X)){let Me=E===X&&st.id===J;at.setState(st,E,Me)}let ue=!1,wi=!1;st.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==We.state.version||ot.isBatchedMesh&&Xt.batching===!1||!ot.isBatchedMesh&&Xt.batching===!0||ot.isBatchedMesh&&Xt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Xt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Xt.instancing===!1||!ot.isInstancedMesh&&Xt.instancing===!0||ot.isSkinnedMesh&&Xt.skinning===!1||!ot.isSkinnedMesh&&Xt.skinning===!0||ot.isInstancedMesh&&Xt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Xt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Xt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Xt.instancingMorph===!1&&ot.morphTexture!==null||Xt.envMap!==qt||st.fog===!0&&Xt.fog!==Nt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==at.numPlanes||Xt.numIntersection!==at.numIntersection)||Xt.vertexAlphas!==te||Xt.vertexTangents!==ae||Xt.morphTargets!==Wt||Xt.morphNormals!==oe||Xt.morphColors!==Te||Xt.morphTargetsCount!==Be||Xt.numLightProbeGrids!==Xc(_.state.lightProbeGridArray)?ue=!0:(Xt.outputColorSpace!==Lt||Xt.toneMapping!==xe)&&(wi=!0):(ue=!0,Xt.__version=st.version);let ze=Xt.currentProgram;(ue===!0||wi===!0)&&(ze=wi===!0?Bf(st,Y,ot,Lt,xe):Ls(st,Y,ot),B&&st.isNodeMaterial&&B.onUpdateProgram(st,ze,Xt));let Fr=!1,ri=!1,Ti=!1,he=ze.getUniforms(),Ue=Xt.uniforms;if(_t.useProgram(ze.program)&&(Fr=!0,ri=!0,Ti=!0),st.id!==J&&(J=st.id,ri=!0),Fr||X!==E){_t.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),he.setValue(O,"projectionMatrix",E.projectionMatrix),he.setValue(O,"viewMatrix",E.matrixWorldInverse);let Ie=he.map.cameraPosition;Ie!==void 0&&Ie.setValue(O,Mt.setFromMatrixPosition(E.matrixWorld)),Ht.logarithmicDepthBuffer&&he.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&he.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,ri=!0,Ti=!0)}if(Xt.needsLights&&(We.state.sunShadowMap.length>0&&he.setValue(O,"sunShadowMap",We.state.sunShadowMap,Bt),We.state.directionalShadowMap.length>0&&he.setValue(O,"directionalShadowMap",We.state.directionalShadowMap,Bt),We.state.spotShadowMap.length>0&&he.setValue(O,"spotShadowMap",We.state.spotShadowMap,Bt),We.state.pointShadowMap.length>0&&he.setValue(O,"pointShadowMap",We.state.pointShadowMap,Bt)),ot.isSkinnedMesh){he.setOptional(O,ot,"bindMatrix"),he.setOptional(O,ot,"bindMatrixInverse");let Me=ot.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),he.setValue(O,"boneTexture",Me.boneTexture,Bt))}ot.isBatchedMesh&&(he.setOptional(O,ot,"batchingTexture"),he.setValue(O,"batchingTexture",ot._matricesTexture,Bt),he.setOptional(O,ot,"batchingIdTexture"),he.setValue(O,"batchingIdTexture",ot._indirectTexture,Bt),he.setOptional(O,ot,"batchingColorTexture"),ot._colorsTexture!==null&&he.setValue(O,"batchingColorTexture",ot._colorsTexture,Bt));let gn=ct.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&mt.update(ot,ct,ze),(ri||Xt.receiveShadow!==ot.receiveShadow)&&(Xt.receiveShadow=ot.receiveShadow,he.setValue(O,"receiveShadow",ot.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&Y.environment!==null&&(Ue.envMapIntensity.value=Y.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=$x()),ri){if(he.setValue(O,"toneMappingExposure",A.toneMappingExposure),Xt.needsLights&&kf(Ue,Ti),Nt&&st.fog===!0&&wt.refreshFogUniforms(Ue,Nt),wt.refreshMaterialUniforms(Ue,st,P,G,_.state.transmissionRenderTarget[E.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Me=S,Ie=0;for(let zn of _.state.lightProbeGridArray)zn.texture!==null&&(Me.textures[Ie]=zn.texture,Me.min[Ie]=zn.boundingBox.min,Me.max[Ie]=zn.boundingBox.max,Me.resolution[Ie]=zn.resolution,Ie++);for(let zn in Me)Me[zn].length=Ie;Ue.probesSH.value=Me.textures,Ue.probesMin.value=Me.min,Ue.probesMax.value=Me.max,Ue.probesResolution.value=Me.resolution}As.upload(O,qc(Xt),Ue,Bt)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(As.upload(O,qc(Xt),Ue,Bt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&he.setValue(O,"center",ot.center),he.setValue(O,"modelViewMatrix",ot.modelViewMatrix),he.setValue(O,"normalMatrix",ot.normalMatrix),he.setValue(O,"modelMatrix",ot.matrixWorld),st.uniformsGroups!==void 0){let Me=st.uniformsGroups;for(let Ie=0,zn=Me.length;Ie<zn;Ie++){let Jc=Me[Ie];Zt.update(Jc,ze),Zt.bind(Jc,ze)}}return ze}function kf(E,Y){E.ambientLightColor.needsUpdate=Y,E.lightProbe.needsUpdate=Y,E.sunLights.needsUpdate=Y,E.sunLightShadows.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function Gf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(E,Y,ct){let st=It.get(E);st.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),It.get(E.texture).__webglTexture=Y,It.get(E.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ct,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let ct=It.get(E);ct.__webglFramebuffer=Y,ct.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(E,Y=0,ct=0){it=E,U=Y,z=ct;let st=null,ot=!1,Nt=!1;if(E){let Lt=It.get(E);if(Lt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(O.FRAMEBUFFER,Lt.__webglFramebuffer),et.copy(E.viewport),ft.copy(E.scissor),vt=E.scissorTest,_t.viewport(et),_t.scissor(ft),_t.setScissorTest(vt),J=-1;return}else if(Lt.__webglFramebuffer===void 0)Bt.setupRenderTarget(E);else if(Lt.__hasExternalTextures)Bt.rebindTextures(E,It.get(E.texture).__webglTexture,It.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let te=E.depthTexture;if(Lt.__boundDepthTexture!==te){if(te!==null&&It.has(te)&&(E.width!==te.image.width||E.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(E)}}let zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Nt=!0);let qt=It.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[Y])?st=qt[Y][ct]:st=qt[Y],ot=!0):E.samples>0&&Bt.useMultisampledRTT(E)===!1?st=It.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?st=qt[ct]:st=qt,et.copy(E.viewport),ft.copy(E.scissor),vt=E.scissorTest}else et.copy(H).multiplyScalar(P).floor(),ft.copy(K).multiplyScalar(P).floor(),vt=q;if(ct!==0&&(st=L),_t.bindFramebuffer(O.FRAMEBUFFER,st)&&_t.drawBuffers(E,st),_t.viewport(et),_t.scissor(ft),_t.setScissorTest(vt),ot){let Lt=It.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Lt.__webglTexture,ct)}else if(Nt){let Lt=Y;for(let zt=0;zt<E.textures.length;zt++){let qt=It.get(E.textures[zt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+zt,qt.__webglTexture,ct,Lt)}}else if(E!==null&&ct!==0){let Lt=It.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Lt.__webglTexture,ct)}J=-1};function Zc(E){let Y=It.get(E);return(Y.__readFormat!==E.format||Y.__readType!==E.type)&&(Y.__readFormat=E.format,Y.__readType=E.type,Y.__formatReadable=Ht.textureFormatReadable(E.format),Y.__typeReadable=Ht.textureTypeReadable(E.type)),Y}this.readRenderTargetPixels=function(E,Y,ct,st,ot,Nt,Vt,Lt=0){if(!(E&&E.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=It.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Vt!==void 0&&(zt=zt[Vt],Array.isArray(zt)&&(zt=zt[0])),zt){_t.bindFramebuffer(O.FRAMEBUFFER,zt);try{let qt=E.textures[Lt],te=qt.format,ae=qt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Lt);let Wt=Zc(qt);if(Wt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-st&&ct>=0&&ct<=E.height-ot&&O.readPixels(Y,ct,st,ot,At.convert(te),At.convert(ae),Nt)}finally{let qt=it!==null?It.get(it).__webglFramebuffer:null;_t.bindFramebuffer(O.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(E,Y,ct,st,ot,Nt,Vt,Lt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=It.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Vt!==void 0&&(zt=zt[Vt],Array.isArray(zt)&&(zt=zt[0])),zt)if(Y>=0&&Y<=E.width-st&&ct>=0&&ct<=E.height-ot){_t.bindFramebuffer(O.FRAMEBUFFER,zt);let qt=E.textures[Lt],te=qt.format,ae=qt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Lt);let Wt=Zc(qt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.bufferData(O.PIXEL_PACK_BUFFER,Nt.byteLength,O.STREAM_READ),O.readPixels(Y,ct,st,ot,At.convert(te),At.convert(ae),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Te=it!==null?It.get(it).__webglFramebuffer:null;_t.bindFramebuffer(O.FRAMEBUFFER,Te);let xe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await du(O,xe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,oe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Nt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(oe),O.deleteSync(xe),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,ct=0){let st=Math.pow(2,-ct),ot=Math.floor(E.image.width*st),Nt=Math.floor(E.image.height*st),Vt=Y!==null?Y.x:0,Lt=Y!==null?Y.y:0;Bt.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,ct,0,0,Vt,Lt,ot,Nt),_t.unbindTexture()},this.copyTextureToTexture=function(E,Y,ct=null,st=null,ot=0,Nt=0){let Vt,Lt,zt,qt,te,ae,Wt,oe,Te,xe=E.isCompressedTexture?E.mipmaps[Nt]:E.image;if(ct!==null)Vt=ct.max.x-ct.min.x,Lt=ct.max.y-ct.min.y,zt=ct.isBox3?ct.max.z-ct.min.z:1,qt=ct.min.x,te=ct.min.y,ae=ct.isBox3?ct.min.z:0;else{let he=Math.pow(2,-ot);Vt=Math.floor(xe.width*he),Lt=Math.floor(xe.height*he),E.isDataArrayTexture?zt=xe.depth:E.isData3DTexture?zt=Math.floor(xe.depth*he):zt=1,qt=0,te=0,ae=0}st!==null?(Wt=st.x,oe=st.y,Te=st.z):(Wt=0,oe=0,Te=0);let ge=At.convert(Y.format),Be=At.convert(Y.type),Xt;Y.isData3DTexture?(Bt.setTexture3D(Y,0),Xt=O.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Bt.setTexture2DArray(Y,0),Xt=O.TEXTURE_2D_ARRAY):(Bt.setTexture2D(Y,0),Xt=O.TEXTURE_2D),_t.activeTexture(O.TEXTURE0),_t.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Y.flipY),_t.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),_t.pixelStorei(O.UNPACK_ALIGNMENT,Y.unpackAlignment);let We=_t.getParameter(O.UNPACK_ROW_LENGTH),ue=_t.getParameter(O.UNPACK_IMAGE_HEIGHT),wi=_t.getParameter(O.UNPACK_SKIP_PIXELS),ze=_t.getParameter(O.UNPACK_SKIP_ROWS),Fr=_t.getParameter(O.UNPACK_SKIP_IMAGES);_t.pixelStorei(O.UNPACK_ROW_LENGTH,xe.width),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xe.height),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,qt),_t.pixelStorei(O.UNPACK_SKIP_ROWS,te),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,ae);let ri=E.isDataArrayTexture||E.isData3DTexture,Ti=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let he=It.get(E),Ue=It.get(Y),gn=It.get(he.__renderTarget),Me=It.get(Ue.__renderTarget);_t.bindFramebuffer(O.READ_FRAMEBUFFER,gn.__webglFramebuffer),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ie=0;Ie<zt;Ie++)ri&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(E).__webglTexture,ot,ae+Ie),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(Y).__webglTexture,Nt,Te+Ie)),O.blitFramebuffer(qt,te,qt+Vt,te+Lt,Wt,oe,Wt+Vt,oe+Lt,O.DEPTH_BUFFER_BIT,O.NEAREST);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ot!==0||E.isRenderTargetTexture||It.has(E)){let he=It.get(E),Ue=It.get(Y);_t.bindFramebuffer(O.READ_FRAMEBUFFER,R),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,N);for(let gn=0;gn<zt;gn++)ri?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,he.__webglTexture,ot,ae+gn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,he.__webglTexture,ot),Ti?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.__webglTexture,Nt,Te+gn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ue.__webglTexture,Nt),ot!==0?O.blitFramebuffer(qt,te,qt+Vt,te+Lt,Wt,oe,Wt+Vt,oe+Lt,O.COLOR_BUFFER_BIT,O.NEAREST):Ti?O.copyTexSubImage3D(Xt,Nt,Wt,oe,Te+gn,qt,te,Vt,Lt):O.copyTexSubImage2D(Xt,Nt,Wt,oe,qt,te,Vt,Lt);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ti?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Xt,Nt,Wt,oe,Te,Vt,Lt,zt,ge,Be,xe.data):Y.isCompressedArrayTexture?O.compressedTexSubImage3D(Xt,Nt,Wt,oe,Te,Vt,Lt,zt,ge,xe.data):O.texSubImage3D(Xt,Nt,Wt,oe,Te,Vt,Lt,zt,ge,Be,xe):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Nt,Wt,oe,Vt,Lt,ge,Be,xe.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Nt,Wt,oe,xe.width,xe.height,ge,xe.data):O.texSubImage2D(O.TEXTURE_2D,Nt,Wt,oe,Vt,Lt,ge,Be,xe);_t.pixelStorei(O.UNPACK_ROW_LENGTH,We),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ue),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,wi),_t.pixelStorei(O.UNPACK_SKIP_ROWS,ze),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,Fr),Nt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&O.generateMipmap(Xt),_t.unbindTexture()},this.initRenderTarget=function(E){It.get(E).__webglFramebuffer===void 0&&Bt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Bt.setTextureCube(E,0):E.isData3DTexture?Bt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Bt.setTexture2DArray(E,0):Bt.setTexture2D(E,0),_t.unbindTexture()},this.resetState=function(){U=0,z=0,it=null,_t.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var rf=Math.PI/20,Tr=Math.cos(rf),Er=Math.sin(rf),Ho=Math.SQRT1_2,Pc=i=>Math.max(0,Math.min(255,i)),Ic=i=>255*(i<.0031308?12.92*i:1.055*i**(1/2.4)-.055);function sf(i,t,e){let n=1e6,s=1e6,r=-1e6,a=-1e6,o=[];for(let M of i)M.updateWorldMatrix(!0,!0),M.traverse(g=>{if(!g.isMesh||g.material.transparent)return;let{attributes:u,index:y}=g.geometry,b=null;if(!u.color){let x=g.material.map?.image;if(!x?.getContext)return;b=x.getContext("2d").getImageData(0,0,x.width,x.height)}let S=u.position.array,T=g.matrixWorld.elements,_=new Float32Array(S.length);for(let x=0;x<S.length;x+=3){let v=S[x],C=S[x+1],A=S[x+2],I=T[0]*v+T[4]*C+T[8]*A+T[12]-t.x,B=T[1]*v+T[5]*C+T[9]*A+T[13]-t.y,L=T[2]*v+T[6]*C+T[10]*A+T[14]-t.z,R=_[x]=(I*Tr-L*Er)*e,N=_[x+1]=(I*Er+L*Tr-B)*Ho*e;_[x+2]=(I*Er+L*Tr+B)*Ho,n=Math.min(n,R),r=Math.max(r,R),s=Math.min(s,N),a=Math.max(a,N)}o.push({dst:_,a:u,tex:b,index:y?.array})});n=Math.floor(n)-1,s=Math.floor(s)-1;let l=document.createElement("canvas"),c=l.width=Math.ceil(r-n)+2,f=l.height=Math.ceil(a-s)+2,h=l.getContext("2d"),d=h.createImageData(c,f),p=d.data,m=new Float32Array(c*f).fill(-1/0);for(let{dst:M,a:g,tex:u,index:y}of o){let b=g.color?.array,S=g.uv?.array,T=y?y.length:M.length/3;for(let _=0;_<T;_+=3){let x=(y?y[_]:_)*3,v=(y?y[_+1]:_+1)*3,C=(y?y[_+2]:_+2)*3,A=M[x]-n-.5,I=M[x+1]-s-.5,B=M[x+2],L=M[v]-M[x],R=M[v+1]-M[x+1],N=M[v+2]-B,U=M[C]-M[x],z=M[C+1]-M[x+1],it=M[C+2]-B,J=L*z-R*U;if(Math.abs(J)<1e-5)continue;let X=Math.ceil(A+Math.min(0,L,U)),et=Math.floor(A+Math.max(0,L,U)),ft=Math.ceil(I+Math.min(0,R,z)),vt=Math.floor(I+Math.max(0,R,z));if(X>et||ft>vt)continue;let tt=(R*it-N*z)*e,xt=(N*U-L*it)*e,bt=Math.sign(J)*(-.53*tt-.42*xt+.728*J)/Math.sqrt(tt*tt+xt*xt+J*J),G=.63+.46*Math.max(0,bt),P=0,F=0,V=0;b&&(P=Ic(b[x])*G+9,F=Ic(b[x+1])*G+5,V=Ic(b[x+2])*G*.954+5);for(let H=ft;H<=vt;H++)for(let K=X;K<=et;K++){let q=((K-A)*z-(H-I)*U)/J;if(q<-1e-5||q>1.00001)continue;let k=((H-I)*L-(K-A)*R)/J;if(k<-1e-5||q+k>1.00001)continue;let j=H*c+K,rt=B+q*N+k*it;if(rt<=m[j])continue;if(m[j]=rt,u){let lt=x/3*2,Mt=v/3*2,gt=C/3*2,Ct=Math.round((u.width-1)*(S[lt]*(1-q-k)+S[Mt]*q+S[gt]*k)),ut=(Math.round((u.height-1)*(1-S[lt+1]*(1-q-k)-S[Mt+1]*q-S[gt+1]*k))*u.width+Ct)*4;P=u.data[ut],F=u.data[ut+1],V=u.data[ut+2]}let dt=((Math.imul(j,2654435761)>>>28)-7.5)*.84;p[j*4]=Pc(P+dt),p[j*4+1]=Pc(F+dt),p[j*4+2]=Pc(V+dt),p[j*4+3]=255}}}return h.putImageData(d,0,0),{cn:l,x:n/e,y:s/e,w:c/e,h:f/e}}function af(i,t){let e=i.getContext("2d",{alpha:!1}),n=()=>{let d=Math.min(1.5,devicePixelRatio,Math.sqrt(155e4/(innerWidth*innerHeight)));i.width=Math.round(innerWidth*d),i.height=Math.round(innerHeight*d)};n(),addEventListener("resize",n);let s=document.createElement("div");s.style.cssText="position:absolute;inset:0;pointer-events:none;backdrop-filter:blur(.75vh);-webkit-backdrop-filter:blur(.75vh);mask-image:linear-gradient(black,transparent 35%,transparent 65%,black);-webkit-mask-image:linear-gradient(black,transparent 35%,transparent 65%,black)",i.after(s);let r=[],a=new $,o,l;function c(d,p){t.hinges.forEach(g=>g.reset(1));function m(g,u,y,b){let S=sf([g],g.position,u);if(y==="ferry"){g.frames=[S];for(let j=1;j<24;j++){g.rotation.y=j*Math.PI/12;g.frames.push(sf([g],g.position,u))}g.rotation.y=0}r.push({p:g,pic:S,kind:y,hinge:b})}for(let g of d)m(g.p,g.w>2.4?36:28,"prop",t.hinges.find(u=>u.group===g.p));let M=t.hinges.filter(g=>!d.some(u=>u.p===g.group));o=sf([t.low,...M.filter(g=>g.z===0).map(g=>g.group)],a,20);for(let g of M.filter(u=>u.z!==0))m(g.group,34,"flags",g);for(let g of[p.hero,...p.residents,...p.visitors])m(g.p,48,"bunny");for(let item of p.flags)m(item,30,"buoy");m(p.ferry,39,"ferry"),l=p.sky,m(p.balloon,28,"balloon");p.register=(node,pic)=>{let item={p:node,pic:pic||sf([node],node.position,48),kind:"winter"};r.push(item);return item.pic}}let f=new $;function h(d,p){let m=i.width,M=i.height,g=t.camera,u=m/(g.right-g.left),y=(N,U,z)=>(f.set(N,U,z).project(g),[(1+f.x)*m/2,(1-f.y)*M/2]),b=document.body.dataset.state==="map";s.hidden=b;let[S,T]=y(0,0,0),[_,x]=y(1,0,0),[v,C]=y(0,0,1);e.setTransform(1,0,0,1,0,0),e.fillStyle="#faedd3",e.fillRect(0,0,m,M),e.save(),e.setTransform(_-S,x-T,v-S,C-T,S,T);let A=t.turn,I=(1-A)*Math.PI;e.fillStyle="#87513233",e.fillRect(-164*A+1,-84,165*(A+1),173),e.fillStyle="#202856",e.fillRect(-164*A-.46,-85.47,164*A+165,172.23),e.fillStyle="#fff8e1",e.fillRect(-164*A-.3,-85.4,164*A+164.65,171.42);let B=t.ground,L=B.width*.5;e.drawImage(B,L,0,L,B.height,0,-85,164,170),A<1?(e.save(),e.transform(Math.cos(I),Math.sin(I)*.93,0,1,0,0),A<.5?(e.fillStyle="#2748cd",e.fillRect(-164,-85,164,170),e.scale(-1,1),e.fillStyle="#fff2cc",e.font="34px Archivo",e.fillText("ISSUE8",17,9,127)):e.drawImage(B,0,0,L,B.height,-164,-85,164,170),e.restore()):e.drawImage(B,0,0,L,B.height,-164,-85,164,170),A>.92&&(e.globalAlpha=Math.min(1,(A-.92)/.08),e.transform(Tr,-Er,Er/Ho,Tr/Ho,0,0),e.drawImage(o.cn,o.x,o.y,o.w,o.h)),e.restore();let R=[];for(let N of r){let{p:U,kind:z,pic:it,hinge:J}=N;if(z==="ferry")it=U.frames[(Math.round(U.rotation.y*12/Math.PI)%24+24)%24];if(!U.visible||z==="balloon"&&!l.visible)continue;let[X,et]=y(U.position.x,U.position.y,U.position.z),ft=z==="winter"?U.scale.y:J?Math.max(.005,J.p)*U.scale.y:1;if(ft<.01||X+(it.x+it.w)*u<0||X+it.x*u>m||et+it.y*ft*u>M||et+(it.y+it.h)*u*ft<0)continue;let vt=z==="bunny"?U.children[2].position.y*u:z==="winter"?(U.userData.bob||0)*u:0,tt=et-vt;if(z!=="flags"&&z!=="balloon"){let xt=u*it.w*(z==="winter"?ft:1);e.fillStyle="#5b301f38",e.beginPath(),e.ellipse(X+xt*.13,et,xt*.505,xt*.234,-.12,0,2*Math.PI),e.fill(),z==="prop"&&(e.fillStyle="#5b301f2b",e.beginPath(),e.ellipse(X+xt*.29,et-xt*.21*ft,xt*.602,xt*.308,-.42,0,2*Math.PI),e.fill())}R.push({x:X,y:tt,pic:it,k:ft,kw:z==="winter"?ft:1,order:z==="balloon"?1/0:z==="ferry"?et-4*u:et})}R.sort((N,U)=>N.order-U.order);for(let{x:N,y:U,pic:z,k:it,kw:kw}of R)e.drawImage(z.cn,N+z.x*u*kw,U+z.y*u*it,z.w*u*kw,z.h*u*it);t.scene.updateMatrixWorld(!0)}return{prepare:c,draw:h}}function mn(i=1){let t=i>>>0||2654435769;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ps(i){let t=i.replace("#",""),e=parseInt(t.length===3?t.split("").map(n=>n+n).join(""):t,16);return[e>>16&255,e>>8&255,e&255]}function Wo(i,t,e){return"#"+(Array.isArray(i)?i:[i,t,e]).map(s=>Math.max(0,Math.min(255,Math.round(s))).toString(16).padStart(2,"0")).join("")}function jn(i,t,e){let n=Ps(i),s=Ps(t);return Wo(n.map((r,a)=>r+(s[a]-r)*e))}function Fe(i,t){return t<0?jn(i,"#2b1a0e",Math.min(1,-t)):jn(i,"#fff7e8",Math.min(1,t))}function Cs(i,t){let[e,n,s]=Ps(i);return`rgba(${e},${n},${s},${t})`}function Qn(i,t){if(typeof OffscreenCanvas<"u"&&typeof document>"u")return new OffscreenCanvas(i,t);let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Vi(i,t,e){let n=new Float32Array(t*t);for(let a=0;a<n.length;a++)n[a]=e();let s=new Float32Array(i*i),r=t/i;for(let a=0;a<i;a++){let o=a*r,l=Math.floor(o),c=o-l,f=c*c*(3-2*c),h=l%t*t,d=(l+1)%t*t;for(let p=0;p<i;p++){let m=p*r,M=Math.floor(m),g=m-M,u=g*g*(3-2*g),y=M%t,b=(M+1)%t,S=n[h+y]+(n[h+b]-n[h+y])*u,T=n[d+y]+(n[d+b]-n[d+y])*u;s[a*i+p]=S+(T-S)*f}}return s}function Kx(i,t=64){let e=Array.from({length:t},()=>i()*2-1);return n=>{let s=Math.floor(n),r=n-s,a=r*r*(3-2*r),o=e[(s%t+t)%t],l=e[((s+1)%t+t)%t];return o+(l-o)*a}}function ff({size:i=512,color:t="#f3ead9",seed:e=7,fibres:n=1,mottle:s=.07,grain:r=.045,tooth:a=.07,inclusions:o=1,direction:l=.35}={}){let c=mn(e),f=Qn(i,i),h=f.getContext("2d");h.fillStyle=t,h.fillRect(0,0,i,i);let d=Vi(i,6,c),p=Vi(i,24,c),m=Vi(i,Math.max(8,Math.round(i/5)),c),M=h.getImageData(0,0,i,i),g=M.data;for(let T=0,_=0;T<d.length;T++,_+=4){let x=1+s*((d[T]-.5)*1.4+(p[T]-.5)*.6)+a*(m[T]-.5)*2+r*(c()-.5)*2;g[_]*=x,g[_+1]*=x,g[_+2]*=x*.995}h.putImageData(M,0,0);let u=Math.round(i*i/260*n),y=Cs(jn(t,"#ffffff",.7),.24),b=Cs(Fe(t,-.45),.14);h.lineCap="round";for(let T=0;T<u;T++){let _=c()*i,x=c()*i,v=c()<l?.15*(c()-.5):c()*Math.PI,C=3+c()*c()*30,A=(c()-.5)*C*.5,I=Math.cos(v)*C,B=Math.sin(v)*C;h.strokeStyle=c()<.72?y:b,h.lineWidth=.6+c()*1;for(let L of[-i,0,i])for(let R of[-i,0,i])_+L+C<0||_+L-C>i||x+R+C<0||x+R-C>i||(h.beginPath(),h.moveTo(_+L,x+R),h.quadraticCurveTo(_+L+I*.5-B/C*A,x+R+B*.5+I/C*A,_+L+I,x+R+B),h.stroke())}let S=Math.round(i*i/9e3*o);for(let T=0;T<S;T++)h.fillStyle=c()<.6?Cs(Fe(t,-.6),.25+c()*.3):Cs("#ffffff",.35),h.beginPath(),h.ellipse(c()*i,c()*i,.4+c()*.9,.3+c()*.6,c()*3,0,Math.PI*2),h.fill();return f}function df(i,t=2){let e=i.width,n=i.height,s=i.getContext("2d").getImageData(0,0,e,n).data,r=new Float32Array(e*n);for(let h=0,d=0;h<r.length;h++,d+=4)r[h]=(s[d]*.299+s[d+1]*.587+s[d+2]*.114)/255;let a=Qn(e,n),o=a.getContext("2d"),l=o.createImageData(e,n),c=l.data,f=(h,d)=>r[(d+n)%n*e+(h+e)%e];for(let h=0;h<n;h++)for(let d=0;d<e;d++){let p=f(d+1,h-1)+2*f(d+1,h)+f(d+1,h+1)-(f(d-1,h-1)+2*f(d-1,h)+f(d-1,h+1)),m=f(d-1,h+1)+2*f(d,h+1)+f(d+1,h+1)-(f(d-1,h-1)+2*f(d,h-1)+f(d+1,h-1)),M=-p*t,g=m*t,u=1,y=Math.hypot(M,g,u);M/=y,g/=y,u/=y;let b=(h*e+d)*4;c[b]=(M*.5+.5)*255,c[b+1]=(g*.5+.5)*255,c[b+2]=(u*.5+.5)*255,c[b+3]=255}return o.putImageData(l,0,0),a}function Qx(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let[r,a]of i)r<t&&(t=r),r>n&&(n=r),a<e&&(e=a),a>s&&(s=a);return{x0:t,y0:e,x1:n,y1:s,w:n-t,h:s-e}}function Ar(i,t){i.beginPath(),i.moveTo(t[0][0],t[0][1]);for(let e=1;e<t.length;e++)i.lineTo(t[e][0],t[e][1]);i.closePath()}var Lc=null;function jx(i=256,t=17){if(Lc)return Lc;let e=mn(t),n=Qn(i,i),s=n.getContext("2d"),r=Vi(i,Math.round(i/5),e),a=Vi(i,Math.round(i/18),e),o=s.createImageData(i,i),l=o.data;for(let c=0,f=0;c<r.length;c++,f+=4){let h=128+((r[c]-.5)*.7+(a[c]-.5)*.5+(e()-.5)*.25)*150;l[f]=l[f+1]=l[f+2]=h,l[f+3]=255}s.putImageData(o,0,0),s.lineCap="round";for(let c=0;c<i*i/300;c++){let f=e()*i,h=e()*i,d=e()*Math.PI,p=3+e()*12;s.strokeStyle=e()<.6?"rgba(255,255,255,0.35)":"rgba(0,0,0,0.25)",s.lineWidth=.8+e()*.8,s.beginPath(),s.moveTo(f,h),s.lineTo(f+Math.cos(d)*p,h+Math.sin(d)*p),s.stroke()}return Lc=n}var of=[];function Rr(i,t,e){let n=of[i];n?(n.width!==t||n.height!==e)&&(n.width=t,n.height=e):n=of[i]=Qn(t,e);let s=n.getContext("2d",{willReadFrequently:!0});return s.setTransform(1,0,0,1,0,0),s.globalCompositeOperation="source-over",s.globalAlpha=1,s.shadowColor="rgba(0,0,0,0)",s.shadowBlur=0,s.shadowOffsetX=0,s.shadowOffsetY=0,s.clearRect(0,0,t,e),n}var Dc=null;function pf(){if(Dc)return Dc;let i=256,t=mn(91),e=Vi(i,9,t),n=Vi(i,24,t),s=Qn(i,i),r=s.getContext("2d"),a=r.createImageData(i,i),o=a.data;for(let l=0,c=0;l<e.length;l++,c+=4){let f=e[l]*.6+n[l]*.4-.5,h=Math.min(1,Math.abs(f)*2.4);o[c]=o[c+1]=o[c+2]=f>0?30:255,o[c+3]=Math.round(h*40)}r.putImageData(a,0,0),r.lineCap="round";for(let l=0;l<520;l++){let c=t()*i,f=t()*i,h=t()*Math.PI,d=3+t()*10;r.strokeStyle=t()<.55?"rgba(255,250,238,0.2)":"rgba(40,22,6,0.14)",r.lineWidth=.7+t()*.8,r.beginPath(),r.moveTo(c,f),r.lineTo(c+Math.cos(h)*d,f+Math.sin(h)*d),r.stroke()}return Dc=s}function lf(i,t,e,n,s,r){let a=Math.hypot(s.light[0],s.light[1])||1,o=s.light[0]/a,l=-s.light[1]/a,c=s.depth;if(s.felt>0){let h=t.getContext("2d"),d=h.createPattern(pf(),"repeat");d.setTransform&&d.setTransform(new DOMMatrix().translateSelf(Math.floor(r()*256),Math.floor(r()*256))),h.save(),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-atop",h.globalAlpha=Math.min(1,s.felt),h.fillStyle=d,h.fillRect(0,0,e,n),h.restore()}let f=(h,d,p)=>{let m=Rr(1,e,n),M=m.getContext("2d");return M.drawImage(t,0,0),M.globalCompositeOperation="destination-out",M.drawImage(t,h,d),M.globalCompositeOperation="source-in",M.fillStyle=p,M.fillRect(0,0,e,n),m};if(i.save(),i.setTransform(1,0,0,1,0,0),s.shadow>0&&(i.shadowColor=s.shadowColor,i.shadowBlur=c*1.6*s.shadow,i.shadowOffsetX=-o*c*1.1*s.shadow,i.shadowOffsetY=-l*c*1.1*s.shadow),i.globalAlpha=s.alpha,i.drawImage(t,0,0),i.shadowColor="rgba(0,0,0,0)",i.shadowBlur=0,i.shadowOffsetX=0,i.shadowOffsetY=0,s.shade>0){let h=c*1.8*s.shade;i.globalAlpha=s.alpha*.16,i.drawImage(f(o*h,l*h,s.shadeColor),0,0),i.globalAlpha=s.alpha*.2,i.drawImage(f(o*h*.45,l*h*.45,s.shadeColor),0,0)}if(s.rim>0){let h=c*1.15*s.rim,d=Rr(1,e,n),p=d.getContext("2d");p.drawImage(t,0,0),p.globalCompositeOperation="destination-in";for(let g=0;g<4;g++)p.drawImage(t,Math.cos(g*Math.PI/2+Math.PI/4)*h,Math.sin(g*Math.PI/2+Math.PI/4)*h);let m=Rr(2,e,n),M=m.getContext("2d");M.drawImage(t,0,0),M.globalCompositeOperation="destination-out",M.drawImage(d,0,0),M.globalCompositeOperation="source-in",M.fillStyle=s.rimColor,M.fillRect(0,0,e,n),i.globalAlpha=s.alpha*.85,i.drawImage(m,0,0)}if(s.lip>0){let h=c*.9*s.lip;i.globalAlpha=s.alpha*.5,i.drawImage(f(-o*h,-l*h,s.lipColor),0,0)}i.restore()}function t_(i){let t=new Path2D;return i.forEach(([e,n],s)=>s?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t}var Vo=null,cf=new Map;function e_(i){let t=cf.get(i);if(t)return t;t=new Uint8Array(65536);for(let e=0;e<256;e++)for(let n=0;n<256;n++)t[e<<8|n]=Math.round(255*(i*mf(n/255,e/255)+(1-i)*(n/255)));return cf.set(i,t),t}function mf(i,t){if(t<=.5)return i-(1-2*t)*i*(1-i);let e=i<=.25?((16*i-12)*i+4)*i:Math.sqrt(i);return i+(2*t-1)*(e-i)}function n_(i,t,e,n){let s=jx(),r=s.width;if(!Vo){let p=s.getContext("2d").getImageData(0,0,r,r).data;Vo=new Uint8Array(r*r);for(let m=0;m<r*r;m++)Vo[m]=p[m*4]}let a=Vo,o=e_(n),l=Math.round(n*255),c=(r&r-1)===0,f=r-1,h=i.getImageData(0,0,t,e),d=h.data;for(let p=0,m=0;p<e;p++){let M=(c?p&f:p%r)*r;for(let g=0;g<t;g++,m+=4){let u=d[m+3],y=a[M+(c?g&f:g%r)];if(u===255){let _=y<<8;d[m]=o[_|d[m]],d[m+1]=o[_|d[m+1]],d[m+2]=o[_|d[m+2]];continue}if(u===0){d[m]=d[m+1]=d[m+2]=y,d[m+3]=l;continue}let b=u/255,S=n+b*(1-n),T=y/255;for(let _=0;_<3;_++){let x=d[m+_]/255,v=(1-b)*T+b*mf(x,T);d[m+_]=Math.round(255*(n*v+b*x*(1-n))/S)}d[m+3]=Math.round(255*S)}}i.putImageData(h,0,0)}var hf=null;var i_="Georgia, 'Times New Roman', 'Geeza Pro', 'SF Arabic', 'Amiri', 'Cairo', serif";function s_(i){return/(?=\p{Letter})[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc\u{1ee00}-\u{1eeff}]/u.test(String(i??""))}function uf(i){let t=String(i).match(/[\p{Letter}\u200e\u200f]/u)?.[0];return t==="‏"||s_(t)?"rtl":"ltr"}function Nc(i,{pxPerUnit:t=64,scale:e=1,sheet:n=null,seed:s=1,paint:r=null,maxPx:a=2048,bleed:o=null,tooth:l=.45,effects:c=1,holes:f=null}={}){let h=performance.now(),d=Qx(i),p=Math.min(t*e,a*e/Math.max(d.w,d.h)),m=Math.max(2,Math.ceil(d.w*p)),M=Math.max(2,Math.ceil(d.h*p)),g=Qn(m,M),u=g.getContext("2d",{willReadFrequently:!0}),y=mn(s);u.setTransform(p,0,0,-p,-d.x0*p,d.y1*p);let b=e/p,S=Math.min(d.w,d.h),T=(N=1)=>Math.max(1.2*e,Math.min(16*e,.1*p*N)),_={g:u,r:y,box:d,px:b,ppu:p,pts:i,U:S,clip(){u.save(),Ar(u,i),u.clip()},unclip(){u.restore()},fill(N){u.fillStyle=N,u.fillRect(d.x0-1,d.y0-1,d.w+2,d.h+2)},gradient(N,U,z=0){let it=(d.x0+d.x1)/2,J=(d.y0+d.y1)/2,X=Math.max(d.w,d.h)/2,et=u.createLinearGradient(it-Math.sin(z)*X,J-Math.cos(z)*X,it+Math.sin(z)*X,J+Math.cos(z)*X);et.addColorStop(0,N),et.addColorStop(1,U),u.fillStyle=et,u.fillRect(d.x0-1,d.y0-1,d.w+2,d.h+2)},innerShade(N,{dx:U=.02,dy:z=-.03,blurPx:it=10,alpha:J=.5}={}){u.save(),u.shadowColor=Cs(N,J),u.shadowBlur=it*e,u.shadowOffsetX=-U*S*p,u.shadowOffsetY=z*S*p,u.beginPath(),u.rect(d.x0-d.w,d.y0-d.h,d.w*3,d.h*3);for(let X=i.length-1;X>=0;X--)(X===i.length-1?u.moveTo:u.lineTo).call(u,i[X][0],i[X][1]);u.closePath(),u.fillStyle="#000",u.fill("evenodd"),u.restore()},marks(N,{color:U="#000",alpha:z=.5,size:it=.06,units:J=!1,density:X=1,angle:et=0,region:ft=d,width:vt=1.2,light:tt="rgba(255,248,232,0.55)",lit:xt=.7,dark:bt=null}={}){let G=Math.max(J?it:it*S,2*b),P=new Path2D,F=new Path2D,V=new Path2D,H=new Path2D,K=new Path2D,q=(lt,Mt,gt,Ct,Z=0,ut=Math.PI*2,O=!1)=>{lt.moveTo(Mt+Math.cos(Z)*Ct,gt+Math.sin(Z)*Ct),lt.arc(Mt,gt,Ct,Z,ut,O)},{x0:k,y0:j,x1:rt,y1:dt}=ft;if(["hatch","tick","wave","scallop","brick","scale","panel","rivet","stripe","window"].includes(N)){let lt=G*1.6/X,Mt=0;for(let gt=j+lt*.5;gt<dt+lt;gt+=lt,Mt++){let Ct=N==="panel"||N==="window"?0:Mt%2*lt*.5;if(N==="hatch")F.moveTo(k-1,gt),F.lineTo(rt+1,gt+Math.tan(et)*(rt-k+2));else if(N==="stripe")P.rect(k-1,gt,rt-k+2,lt*.38);else for(let Z=k-lt+Ct;Z<rt+lt;Z+=lt){let ut=(y()-.5)*lt*.3,O=(y()-.5)*lt*.25;N==="tick"?(F.moveTo(Z+ut,gt+O),F.lineTo(Z+ut+G*.15,gt+O+G)):N==="wave"?q(F,Z+ut,gt,G*.6,Math.PI*.15,Math.PI*.85):N==="scallop"?q(F,Z,gt,lt*.52,Math.PI,0,!0):N==="scale"?(q(P,Z,gt,lt*.56,Math.PI,0,!0),q(H,Z,gt+lt*.08,lt*.42,Math.PI*.85,Math.PI*.15,!0)):N==="panel"?(F.rect(Z,gt,lt*.96,lt*.9),H.moveTo(Z+vt*b*1.5,gt+lt*.9-vt*b*1.5),H.lineTo(Z+vt*b*1.5,gt+vt*b*1.5),H.lineTo(Z+lt*.96,gt+vt*b*1.5)):N==="rivet"?(q(P,Z,gt,G*.16),q(V,Z-G*.05,gt+G*.05,G*.065)):N==="window"?(y()<xt?P:K).rect(Z+lt*.25,gt+lt*.15,lt*.5,lt*.62):F.rect(Z,gt,lt*.92,lt*.42)}}}else{let lt=Math.round((rt-k)*(dt-j)/(G*G)*.55*X);for(let Mt=0;Mt<lt;Mt++){let gt=k+y()*(rt-k),Ct=j+y()*(dt-j),Z=et+(y()-.5)*1.6,ut=G*(.6+y()*.7);N==="leaf"?(P.moveTo(gt+Math.cos(Z)*ut*.5,Ct+Math.sin(Z)*ut*.5),P.ellipse(gt,Ct,ut*.5,ut*.2,Z,0,Math.PI*2)):N==="dab"?(P.moveTo(gt+Math.cos(Z)*ut*.35,Ct+Math.sin(Z)*ut*.35),P.ellipse(gt,Ct,ut*.35,ut*.28,Z,0,Math.PI*2)):q(P,gt,Ct,ut*.12)}}u.save(),u.globalAlpha=z,u.lineCap="round",u.lineWidth=vt*b,u.fillStyle=U,u.fill(P),u.strokeStyle=U,u.stroke(F),N==="window"&&(u.fillStyle=bt||Fe(U,-.6),u.fill(K)),u.fillStyle=tt,u.fill(V),u.strokeStyle=tt,u.lineWidth=vt*(N==="scale"?1.5:1)*b,u.stroke(H),u.restore()},draw(N){u.save(),N(u,_),u.restore()},text(N,U,z,{size:it=.18*S,font:J=i_,weight:X=600,italic:et=!1,color:ft="#3a291c",align:vt="center",baseline:tt="middle",dir:xt="auto",maxWidth:bt=null,layer:G=!1,...P}={}){let F=String(N??"");if(!F||!(it>0))return;let V=H=>{H.save(),H.translate(U,z),H.scale(1/p,-1/p),H.font=(et?"italic ":"")+(X?X+" ":"")+it*p+"px "+J,H.fillStyle=ft,H.textAlign=vt,H.textBaseline=tt,H.direction=xt==="auto"?uf(F):xt,bt==null?H.fillText(F,0,0):H.fillText(F,0,0,bt*p),H.restore()};G?_.layer(V,ft,{depth:.35,lip:.35,shade:.4,...P}):V(u)},layer(N,U="#000",{shadow:z=1,lip:it=1,shade:J=1,rim:X=0,felt:et=0,depth:ft=1,alpha:vt=1,light:tt=[-.55,.83],shadowColor:xt=null,lipColor:bt=null,shadeColor:G=null,rimColor:P=null}={}){let F=Rr(0,m,M),V=F.getContext("2d",{willReadFrequently:!0});if(V.setTransform(p,0,0,-p,-d.x0*p,d.y1*p),V.fillStyle=U,V.strokeStyle=U,V.lineCap="round",V.lineJoin="round",typeof N=="function"?N(V,_):V.fill(N instanceof Path2D?N:t_(N)),!c){u.save(),u.setTransform(1,0,0,1,0,0),u.globalAlpha=vt,u.drawImage(F,0,0),u.restore();return}lf(u,F,m,M,{shadow:z,lip:it,shade:J,rim:X,felt:et,depth:T(ft),alpha:vt,light:tt,shadowColor:xt||"rgba(58,30,10,0.42)",lipColor:bt||"#fff3d8",shadeColor:G||"#2e1608",rimColor:P||"#f5e4c0"},y)},parts(N,U={}){let z=Rr(0,m,M),it=z.getContext("2d",{willReadFrequently:!0});it.setTransform(p,0,0,-p,-d.x0*p,d.y1*p),it.lineCap="round",it.lineJoin="round";let J="layer",X={shadow:1,lip:1,shade:1,rim:0,felt:0,alpha:1,light:[-.55,.83],shadowColor:"rgba(58,30,10,0.42)",lipColor:"#fff3d8",shadeColor:"#2e1608",rimColor:"#f5e4c0",...U};X.depth=T(U.depth??1);let et=vt=>{vt==="layer"&&c?lf(u,z,m,M,X,y):(u.save(),u.setTransform(1,0,0,1,0,0),u.drawImage(z,0,0),u.restore()),it.save(),it.setTransform(1,0,0,1,0,0),it.clearRect(0,0,m,M),it.restore()},ft=new Proxy(it,{get(vt,tt){if(tt==="fill"||tt==="fillRect")return(...bt)=>{vt[tt](...bt),et(J)};if(tt==="fillText"||tt==="strokeText")return(bt,G,P,...F)=>{let V=vt.getTransform();vt.save();try{V.a*V.d-V.b*V.c<0&&(vt.translate(G,P),vt.scale(1,-1),G=P=0),vt.direction==="inherit"&&(vt.direction=uf(bt)),vt[tt](bt,G,P,...F)}finally{vt.restore()}et("print")};if(tt==="stroke"||tt==="strokeRect"||tt==="drawImage")return(...bt)=>{vt[tt](...bt),et("print")};let xt=vt[tt];return typeof xt=="function"?xt.bind(vt):xt},set(vt,tt,xt){return vt[tt]=xt,!0}});N(ft,(vt,tt)=>(J=tt==="print"?"print":"layer",vt))},felt(N=.6){u.save(),u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-atop",u.globalAlpha=Math.min(1,N);let U=u.createPattern(pf(),"repeat");U.setTransform&&U.setTransform(new DOMMatrix().translateSelf(Math.floor(y()*256),Math.floor(y()*256))),u.fillStyle=U,u.fillRect(0,0,m,M),u.restore()},glow(N){if(!_.glowCanvas){_.glowCanvas=Qn(m,M);let z=_.glowCanvas.getContext("2d");z.fillStyle="#000",z.fillRect(0,0,m,M)}let U=_.glowCanvas.getContext("2d");U.save(),U.setTransform(p,0,0,-p,-d.x0*p,d.y1*p),U.fillStyle=U.strokeStyle="#fff",N(U,_),U.restore()},rim({width:N=.016*d.h,color:U="auto",dark:z="auto",darkWidth:it=null,light:J=[-.55,.83],wobble:X=.25,alpha:et=1,skip:ft=null}={}){if(U==="auto"||z==="auto"){let V=Qn(4,4),H=V.getContext("2d",{willReadFrequently:!0});H.drawImage(g,0,0,4,4);let K=H.getImageData(0,0,4,4).data,q=0,k=0,j=0,rt=0;for(let lt=0;lt<K.length;lt+=4){let Mt=K[lt+3]/255;q+=K[lt]*Mt,k+=K[lt+1]*Mt,j+=K[lt+2]*Mt,rt+=Mt}let dt=Wo(rt>0?[q/rt,k/rt,j/rt]:[200,190,170]);U==="auto"&&(U=jn(dt,"#fff3d6",.78)),z==="auto"&&(z=jn(Fe(dt,-.55),"#4a2812",.5))}let vt=Math.hypot(J[0],J[1])||1,tt=J[0]/vt,xt=J[1]/vt,bt=Kx(y,61);u.save(),u.globalAlpha=et,u.fillStyle=U;let G=new Path2D,P=0,F=[[i,1,ft],...(f||[]).map(V=>[V,-1,null])];for(let[V,H,K]of F){let q=0;for(let j=0;j<V.length;j++){let[rt,dt]=V[j],[lt,Mt]=V[(j+1)%V.length];q+=rt*Mt-lt*dt}let k=(q>=0?1:-1)*H;for(let j=0;j<V.length;j++){let[rt,dt]=V[j],[lt,Mt]=V[(j+1)%V.length],gt=Math.hypot(lt-rt,Mt-dt);if(gt<1e-9)continue;if(K&&K(rt,dt,lt,Mt)){P+=gt;continue}let Ct=k*(Mt-dt)/gt,Z=-k*(lt-rt)/gt,ut=Math.max(0,Ct*tt+Z*xt),O=Math.max(1,Math.ceil(gt/(N*.45)));for(let Gt=0;Gt<O;Gt++){let Ut=Gt/O,Ht=N*(.08+1.3*ut)*(1+X*bt(P/N*.35));if(Ht>b*.6){let _t=rt+(lt-rt)*Ut,Yt=dt+(Mt-dt)*Ut;G.moveTo(_t+Ht,Yt),G.arc(_t,Yt,Ht,0,Math.PI*2)}P+=gt/O}}}u.fill(G),u.strokeStyle=z,u.globalAlpha=et*.9,u.lineJoin="round",u.lineWidth=2*(it??Math.max(N*.42,1.3*b));for(let[V,,H]of F){if(H){u.beginPath();let K=!1;for(let q=0;q<V.length;q++){let[k,j]=V[q],[rt,dt]=V[(q+1)%V.length];if(H(k,j,rt,dt)){K=!1;continue}K||(u.moveTo(k,j),K=!0),u.lineTo(rt,dt)}u.lineCap="round"}else Ar(u,V);u.stroke()}u.restore()},outline(N,{widthPx:U=1.4,misregPx:z=[.8,-.6],alpha:it=.35}={}){u.save(),u.translate(z[0]*b,-z[1]*b),Ar(u,i),u.strokeStyle=Cs(N,it),u.lineWidth=U*2*b,u.lineJoin="round",u.stroke(),u.restore()},paper(N=n,U=1){if(!N)return;u.save(),u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="multiply",u.globalAlpha=U;let z=u.createPattern(N,"repeat");e!==1&&z.setTransform&&z.setTransform(new DOMMatrix().scale(e)),u.fillStyle=z,u.fillRect(0,0,m,M),u.restore()}};if(_.clip(),r?r(_):_.fill("#efe6d2"),_.unclip(),_.paper(n,1),l>0&&n_(u,m,M,Math.min(1,l)),u.save(),u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="destination-in",u.setTransform(p,0,0,-p,-d.x0*p,d.y1*p),Ar(u,i),u.fillStyle="#000",u.fill(),f&&f.length){u.globalCompositeOperation="destination-out";for(let N of f)Ar(u,N),u.fill()}u.restore();let x=Qn(8,8),v=x.getContext("2d",{willReadFrequently:!0});v.drawImage(g,0,0,8,8);let C=v.getImageData(0,0,8,8).data,A=0,I=0,B=0,L=0;for(let N=0;N<C.length;N+=4){let U=C[N+3]/255;A+=C[N]*U,I+=C[N+1]*U,B+=C[N+2]*U,L+=U}let R=L>0?Wo([A/L,I/L,B/L]):"#cbb89a";return o&&(u.save(),u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="destination-over",u.fillStyle=o,u.fillRect(0,0,m,M),u.restore()),hf&&hf(performance.now()-h,m,M),{canvas:g,box:d,pxPerUnit:p,mean:R,glow:_.glowCanvas||null}}function qo(i,t,e){let n=t-i;if(Math.abs(n)<1e-9)return e>=t?1:0;let s=Math.max(0,Math.min(1,(e-i)/n));return s*s*s*(s*(s*6-15)+10)}var Xo=class{constructor({p:t=0,size:e=.4,jitter:n=0,quiverJitter:s=n}={}){let r=Math.min(1,Math.max(0,(e-.12)/.58)),a=(1.14+(.88-1.14)*r)*(1+n*.03),o=1+r;Object.assign(this,{fs:a,p:t,v:0,target:t,locked:t>=1,atRest:!0,kUp:62*a*a,cUp:5*a*(1-.5*r),wL:2*Math.PI*4.5*(1+s*.03),zL:.04/Math.sqrt(o),dragL:3.5/Math.sqrt(o),fricL:2.2*a*(1+.8*r),kDn:10*a*a,cDn:4.5*a,gDn:5*a*a,antic:1.2*a,rest:.25,minBounce:.5*a})}reset(t=0){return Object.assign(this,{p:t,v:0,target:t,locked:t>=1,atRest:!0}),this}set(t){t!==this.target&&(t===0&&this.atRest&&this.p>=1&&(this.v=this.antic),this.target=t,this.atRest=!1,t===0&&(this.locked=!1))}step(t){let e=Math.max(1,Math.ceil(t*240)),n=t/e;for(let s=0;s<e&&!this.atRest;s++){let r;this.target===1?(!this.locked&&this.p>=1&&(this.locked=!0),r=this.locked?-this.wL*this.wL*(this.p-1)-(2*this.zL*this.wL+this.dragL*Math.abs(this.v)+this.fricL/(Math.abs(this.v)+.05))*this.v:this.kUp*(1-this.p)-this.cUp*this.v):(r=-this.kDn*this.p-this.cDn*this.v-this.gDn,this.v>0&&(r-=this.cUp*this.v*Math.min(1,this.p)),this.p>1&&(r-=this.wL*this.wL*(this.p-1)+2*this.zL*this.wL*this.v)),this.v+=r*n,this.p+=this.v*n,this.p<=0&&this.target===0&&(this.p=0,this.v=this.v<-this.minBounce?-this.v*this.rest:0,this.v===0&&(this.atRest=!0)),this.target===1&&Math.abs(this.p-1)<.002&&Math.abs(this.v)<.024&&(this.p=1,this.v=0,this.atRest=!0)}return this.p}};var Cr=class{constructor({step:t=.75,radius:e=0}={}){this.items=[],this.blocks=[],this.solids=[],this.step=t,this.radius=e,this._side=0,this._free=0}add(t){return this.items.push(t),t}block(t){this.blocks.push(t)}solid(t,e,n,{base:s=-1/0,top:r=1/0}={}){this.solids.push({x:t,z:e,r:n,base:s,top:r})}wall(t,e,n,s,{r=.3,base:a=-1/0,top:o=1/0,name:l="wall"}={}){this.solids.push({seg:[t,e,n,s],r,base:a,top:o,name:l})}_dist(t,e,n){if(!t.seg)return Math.hypot(e-t.x,n-t.z);let[s,r,a,o]=t.seg,l=a-s,c=o-r,f=Math.max(0,Math.min(1,((e-s)*l+(n-r)*c)/(l*l+c*c||1)));return Math.hypot(e-s-l*f,n-r-c*f)}why(t,e,n=0,s=!0){let r=this._top(t,e);if(!r)return"a block (water, a cliff)";for(let a of this.solids)if(this._dist(a,t,e)<a.r&&r.y>=a.base-this.step&&r.y<=a.top)return a.seg?`${a.name} [${a.seg.map(o=>+o.toFixed(1))}]`:`a solid at [${a.x.toFixed(1)}, ${a.z.toFixed(1)}] r ${a.r.toFixed(2)}`;if(Math.abs(r.y-n)>this.step)return`a step of ${(r.y-n).toFixed(2)} (limit ${this.step})${r.y>=10?": a wall":""}`;if(s&&this.radius>0)for(let a=0;a<8;a++){let o=this.why(t+Math.cos(a*Math.PI/4)*this.radius,e+Math.sin(a*Math.PI/4)*this.radius,r.y,!1);if(o)return`a foot on ${o}`}return null}_height(t,e,n){if(!t.isObject3D)return t.heightAt(e,n);let s=t.userData.walk,r=s.frame||t,a=t.position.constructor;r.updateWorldMatrix(!0,!1);let o=r.worldToLocal(new a(e,0,n)),l=s.heightAt(o.x,o.z);return l==null?null:r.localToWorld(new a(o.x,l,o.z)).y}_top(t,e){let n=null;for(let s of this.items){let r=this._height(s,t,e);r!=null&&(!n||r>n.y)&&(n={y:r,on:s})}return n||(this.blocks.some(s=>s(t,e))?null:{y:0,on:null})}surface(t,e){let n=this._top(t,e);if(!n)return null;for(let s of this.solids)if(this._dist(s,t,e)<s.r&&n.y>=s.base-this.step&&n.y<=s.top)return null;return n}_feet(t,e,n){let s=this.radius;if(!(s>0))return!0;for(let r=0;r<8;r++){let a=this.surface(t+Math.cos(r*Math.PI/4)*s,e+Math.sin(r*Math.PI/4)*s);if(!a||Math.abs(a.y-n)>this.step)return!1}return!0}move(t,e,n){let s=(c,f)=>{if(!c&&!f)return!1;let h=t.x+c,d=t.z+f,p=this.surface(h,d);return p&&Math.abs(p.y-t.y)<=this.step&&this._feet(h,d,p.y)?(t.x=h,t.y=p.y,t.z=d,!0):!1};if(s(e,n))return++this._free>8&&(this._side=0),!0;this._free=0;let r=Math.hypot(e,n),a=e/(r||1),o=n/(r||1),l=this._side?[this._side,-this._side]:[1,-1];for(let c of[.35,.7,1.05,1.4,1.75])for(let f of l){let h=Math.cos(c),d=Math.sin(c)*f,p=r*Math.max(.35,h);if(s((a*h-o*d)*p,(o*h+a*d)*p))return this._side=f,!0}return s(e,0)||s(0,n)}route(t,e,{speed:n=7,dt:s=1/60,maxTime:r=60,near:a=.25}={}){let o=[[t.x,t.y,t.z]],l=d=>({reached:f,of:e.length,trace:o,y:t.y,on:this.surface(t.x,t.z)?.on??null,...d}),c=(d,p)=>{let m=d-t.x,M=p-t.z,g=Math.hypot(m,M)||1,u=Math.min(g,Math.max(.3,n*s*4))/g;return l({stuck:[t.x,t.y,t.z],waypoint:f,blockedBy:this.why(t.x+m*u,t.z+M*u,t.y)||"sliding along a blocker without getting closer"})},f=0,h=0;for(let[d,p]of e){let m=1/0,M=0;for(;h<r;){let g=d-t.x,u=p-t.z,y=Math.hypot(g,u);if(y<a){f++;break}if(y<m-.02)m=y,M=0;else if((M+=s)>1)return c(d,p);let b=Math.min(y,n*s)/y;if(h+=s,!this.move(t,g*b,u*b))return c(d,p);o.length<4e3&&o.push([t.x,t.y,t.z])}if(h>=r)return l({stuck:[t.x,t.y,t.z],waypoint:f})}return l({})}};function xf(i,{color:t="#f6efe2",seed:e=7,size:n=512,unitsPerTile:s=6,normalStrength:r=2.5,fibres:a=1,mottle:o=.05}={}){let l=ff({size:n,color:t,seed:e,fibres:a,mottle:o}),c=i.capabilities.getMaxAnisotropy(),f=new Je(l);f.colorSpace=Se,f.wrapS=f.wrapT=Ii,f.anisotropy=c,f.repeat.set(1/s,1/s);let h=new Je(df(l,r));return h.wrapS=h.wrapT=Ii,h.anisotropy=c,h.repeat.set(1/s,1/s),{sheet:l,map:f,normalMap:h,unitsPerTile:s}}var Is={wrap:{value:.3},leak:{value:new jt("#a0602c")},trans:{value:.3},transTint:{value:new jt("#ffb070")}},r_=`
varying vec3 vViewPosition;
uniform float uPaperWrap; uniform vec3 uPaperLeak; uniform float uPaperTrans; uniform vec3 uPaperTransTint;
float gPaperShadow = 1.0; float gPaperShadowT = 1.0;
struct LambertMaterial { vec3 diffuseColor; float specularStrength; };
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  float nl = dot( geometryNormal, directLight.direction );
  float front = saturate( ( nl + uPaperWrap ) / ( 1.0 + uPaperWrap ) );
  vec3 irradiance = front * directLight.color * mix( uPaperLeak, vec3( 1.0 ), gPaperShadow );
  float back = saturate( ( - nl + 0.1 ) / 1.1 );
  irradiance += back * uPaperTrans * uPaperTransTint * directLight.color * gPaperShadowT;
  reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  gPaperShadow = 1.0; gPaperShadowT = 1.0;
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct RE_Direct_Lambert
#define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
`,Pr=null;function a_(){if(Pr!==null)return Pr;let i=ne.lights_fragment_begin,e=i.indexOf("directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]");if(e<0)return console.warn("papercraft: lights chunk changed; paper shadows fall back to plain multiply"),Pr=i,i;let n=i.indexOf(";",e)+1,s=i.slice(e+21,n);return Pr=i.slice(0,e)+"gPaperShadow = "+s+`
#ifdef PAPERCRAFT_PCSS
gPaperShadowT = orLitT;
#else
gPaperShadowT = gPaperShadow;
#endif
`+i.slice(n),Pr}function Ir({color:i="#ffffff",map:t=null,normalMap:e=null,normalScale:n=.4,side:s=Nn,emissive:r=null,emissiveIntensity:a=1,vertexColors:o=!1,alphaTest:l=0}={}){let c=new Ni({color:i,map:t,normalMap:e,side:s,vertexColors:o,...l>0?{alphaTest:l}:{}});return e&&c.normalScale.set(n,n),r&&(c.emissive.set(r),c.emissiveIntensity=a),c.onBeforeCompile=f=>{f.uniforms.uPaperWrap=Is.wrap,f.uniforms.uPaperLeak=Is.leak,f.uniforms.uPaperTrans=Is.trans,f.uniforms.uPaperTransTint=Is.transTint,f.fragmentShader=f.fragmentShader.replace("#include <lights_lambert_pars_fragment>",r_).replace("#include <lights_fragment_begin>",a_())},c.customProgramCacheKey=()=>l>0?"papercraft-paper-cutout":"papercraft-paper",c}function o_(i,t="#f4e6c8"){let[e,n,s]=Ps(i);return(.2126*e+.7152*n+.0722*s)/255<.42?jn(Fe(i,-.5),t,.06):jn(Fe(i,-.45),t,.1)}var gf=1;function _f(i,{paint:t=null,paper:e,thickness:n=.08,edgeWidth:s=.06,edgeColor:r="auto",ink:a="#3a291c",keyline:o=!1,contact:l={amount:.12,height:.4},pxPerUnit:c=64,backRes:f=.5,seed:h=1,back:d="kraft",tone:p=.04,geomPts:m=null,materials:M=null,folds:g=["bottom"],rimLight:u=[-.55,.83],glowColor:y="#ffc45a",glow:b=2.2,effects:S=1,holes:T=null}={}){let _=new _s((m||i).map(([X,et])=>new Dt(X,et)));T&&T.length&&(_.holes=T.map(X=>new Li(X.map(([et,ft])=>new Dt(et,ft)))));let x=new lr(_,{depth:n,bevelEnabled:!1,curveSegments:1});x.translate(0,0,-n/2);let v=()=>{let X=x.groups.find(ft=>ft.materialIndex===0),et=x.groups.find(ft=>ft.materialIndex===1);x.clearGroups(),x.addGroup(X.start,X.count/2,2),x.addGroup(X.start+X.count/2,X.count/2,0),x.addGroup(et.start,et.count,1)};if(M){M.length>2&&v();let X=new we(x,M);return X.castShadow=X.receiveShadow=!0,X.userData.card={thickness:n,outline:m||i},X}if(!e||!e.sheet||!e.map)throw new Error("papercraft makeCard: pass { paper } from paperTextures(renderer, ...) (or prebuilt { materials })");let C=mn(h*7919+13),A=X=>{l&&l.amount>0&&X.draw(et=>{let ft=et.createLinearGradient(0,X.box.y0,0,X.box.y0+l.height),[vt,tt,xt]=l.color?Ps(l.color):[60,34,14];ft.addColorStop(0,`rgba(${vt},${tt},${xt},${l.amount})`),ft.addColorStop(1,`rgba(${vt},${tt},${xt},0)`),et.fillStyle=ft,et.fillRect(X.box.x0-1,X.box.y0-1,X.box.w+2,l.height+1)}),o&&X.outline(a),s>0&&X.rim({width:s,color:r,skip:l_(g,X.box),light:u})},I=r==="auto"?"#d9c8a8":r,B=Nc(i,{pxPerUnit:c,scale:gf,sheet:e.sheet,seed:h,bleed:I,effects:S,holes:T,paint:X=>{t?t(X):X.fill("#efe6d2"),A(X)}}),L=B.mean,R=1+(C()*2-1)*p,N=new jt().setRGB(R*(1+(R-1)*.35),R,R*(1-(R-1)*.5)),U=(X,et)=>{let ft=new Je(X.canvas);ft.colorSpace=Se,ft.anisotropy=e.map.anisotropy;let{x0:vt,y0:tt,w:xt,h:bt}=B.box;ft.repeat.set((et?-1:1)/xt,1/bt),ft.offset.set(et?B.box.x1/xt:-vt/xt,-tt/bt);let G=Ir({map:ft,normalMap:e.normalMap,normalScale:.7});if(G.color.copy(N),X.glow&&!et){let P=new Je(X.glow);P.colorSpace=Se,P.repeat.copy(ft.repeat),P.offset.copy(ft.offset),G.emissiveMap=P,G.emissive.set(y),G.emissiveIntensity=b}return G},z=Ir({color:o_(L),map:e.map,normalMap:e.normalMap,normalScale:.25}),it=[U(B,!1),z];if(d==="mirror")it.push(U({...B,glow:null},!0)),v();else if(d){let X=typeof d=="function"?d:ft=>{ft.fill(jn(L,"#e8d3ac",.45)),ft.innerShade("#5a3a20",{alpha:.25,blurPx:10}),A(ft)},et=Nc(i.map(([ft,vt])=>[-ft,vt]),{pxPerUnit:c*f,scale:gf,sheet:e.sheet,seed:h+1,paint:X,bleed:I,effects:0,holes:T&&T.map(ft=>ft.map(([vt,tt])=>[-vt,tt]))});it.push(U(et,!0)),v()}let J=new we(x,it);return J.castShadow=!0,J.receiveShadow=!0,J.userData.card={thickness:n,box:B.box,color:L,outline:m||i},J.userData.setGlow=X=>{it[0].emissiveMap&&(it[0].emissiveIntensity=X)},J}function l_(i,t){if(!i||Array.isArray(i)&&!i.length)return null;if(typeof i=="function")return i;let e=1e-4*Math.max(t.w,t.h),n=(s,r)=>Math.abs(s-r)<e;return(s,r,a,o)=>i.some(l=>l==="bottom"&&n(r,t.y0)&&n(o,t.y0)||l==="top"&&n(r,t.y1)&&n(o,t.y1)||l==="left"&&n(s,t.x0)&&n(a,t.x0)||l==="right"&&n(s,t.x1)&&n(a,t.x1))}function vf(i,{at:t=new $,yaw:e=0,open:n=1,size:s=.4,flat:r=-Math.PI/2+.01,rest:a=0,delay:o=0,spring:l=null}={}){let c=new fn,f=new fn;f.position.copy(t),f.rotation.y=e,f.add(c),c.add(i);let h=l||new Xo({p:n,size:s}),d={group:f,pivot:c,spring:h,delay:o,wait:0,pending:!1,open:n,onStart:null,sway:0,set(p,m=d.delay){d.open=p,d.wait=m,d.pending=!0},reset(p=0){h.reset?h.reset(p):Object.assign(h,{x:p,v:0,target:p}),d.pending=!1,d.wait=0,d.open=p,d.update(0)},update(p){d.pending&&(d.wait-=p,d.wait<=0&&(d.pending=!1,h.set?h.set(d.open):h.target=d.open,d.onStart&&d.onStart(d)));let m=h.step(p);return c.rotation.x=r+(a-r)*m-d.sway*Math.min(1,Math.max(0,m)),i.userData.follow&&i.userData.follow(m),m},get p(){return h.p??h.x}};return c.rotation.x=r+(a-r)*n,d}function yf(i,{key:t="#ffdcb2",keyIntensity:e=3,keyDir:n=[-.8,.95,.55],fill:s="#f2dcc2",fillIntensity:r=.95,fillDir:a=[.45,.5,1],sky:o="#fff0da",ground:l="#b39a78",skyIntensity:c=.42,target:f=new $,shadowExtent:h=30,mapSize:d=2048,distance:p=60}={}){let m=new ys(t,e);m.position.copy(f).addScaledVector(new $(...n).normalize(),p),m.target.position.copy(f),m.castShadow=!0;let M=m.shadow;M.mapSize.set(d,d),M.camera.left=-h,M.camera.right=h,M.camera.top=h,M.camera.bottom=-h,M.camera.near=p*.4,M.camera.far=p*1.6,M.bias=-4e-4,M.normalBias=.02;let g=new ys(s,r);g.position.copy(f).addScaledVector(new $(...a).normalize(),p),g.target.position.copy(f);let u=new fr(o,l,c);return i.add(m,m.target,g,g.target,u),{key:m,fill:g,sky:u}}var Jy=new $,$y=new $;var Mf=`
#include <packing>
uniform sampler2D tColor; uniform sampler2D tDepth;
uniform vec2 uRes; uniform float uNear; uniform float uFar;
uniform vec4 uDof;  // focusY (0..1 from bottom), focus view depth, band, ramp
uniform vec4 uDof2; // max blur px, near gain, far gain, depth weight
uniform float uKD;  // relative depth error -> frame-height fraction: 1 / (fovY * cot(pitch))
varying vec2 vUv;
float rawDepth( vec2 uv ) { return textureLod( tDepth, uv, 0.0 ).r; }
float viewDepth( vec2 uv ) { return -perspectiveDepthToViewZ( rawDepth( uv ), uNear, uFar ); }
float coc( vec2 uv ) {
  float z = viewDepth( uv );
  float c = mix( uv.y - uDof.x, ( z - uDof.y ) / uDof.y * uKD, uDof2.w );
  float a = clamp( ( abs( c ) - uDof.z * 0.5 ) / uDof.w, 0.0, 1.0 );
  a = a * a * ( 3.0 - 2.0 * a ) * 0.35 + a * 0.65;
  return min( a * ( c < 0.0 ? uDof2.y : uDof2.z ), 1.0 ) * uDof2.x;
}
float ign( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
// white-noise hash (no diagonal structure: interleaved gradient noise needs TAA to vanish, without it the blur shows
// a fine diagonal hatch that the references do not have)
float hash12( vec2 p ) { vec3 p3 = fract( vec3( p.xyx ) * 0.1031 ); p3 += dot( p3, p3.yzx + 33.33 ); return fract( ( p3.x + p3.y ) * p3.z ); }
`,Ky=Mf+`
uniform float uBoost;
void main() {
  vec2 texel = 1.0 / uRes;
  vec3 base = textureLod( tColor, vUv, 0.0 ).rgb;
  float c = coc( vUv );
  if ( c < 0.6 ) { gl_FragColor = vec4( base, 1.0 ); return; }
  float phi = hash12( gl_FragCoord.xy ) * 6.2831853;
  vec3 acc = base; float wsum = 1.0;
  for ( int i = 0; i < TAPS; i ++ ) {
    float tr = pow( ( float( i ) + 0.5 ) / float( TAPS ), 0.75 );   // centre-dense radii ...
    float t = float( i ) * 2.39996323 + phi;
    vec2 o = vec2( cos( t ), sin( t ) ) * tr * c;
    vec2 uv = vUv + o * texel;
    float d = length( o );
    float w = smoothstep( d - 1.0, d + 1.0, coc( uv ) ) * pow( tr, 0.6667 ); // ... re-weighted to the area; tap must reach us
    vec3 s = min( textureLod( tColor, uv, 0.0 ).rgb, vec3( 24.0 ) );
    w *= 1.0 + uBoost * min( dot( s, vec3( 0.2126, 0.7152, 0.0722 ) ), 6.0 );
    acc += s * w; wsum += w;
  }
  gl_FragColor = vec4( acc / wsum, 1.0 );
}
`,Qy=Mf+`
uniform sampler2D tSharp;
uniform mat4 uInvProj; uniform mat4 uCamWorld; uniform vec3 uFocusW; uniform vec3 uRight; uniform float uFallR;
uniform vec4 uGrade;   // exposure, contrast, saturation, shadow lift
uniform vec3 uTint; uniform vec3 uShadowTint; uniform float uGreen;
uniform vec4 uFall;    // falloff, tint, edge line strength, edge line px
uniform vec3 uEdgeCol;
uniform vec4 uAo;      // strength, world radius, bias, -
uniform vec3 uAoTint; uniform vec2 uProjXY;
uniform vec3 uHaze; uniform vec3 uHazeP;
uniform vec4 uLens;    // vignette, grain, grain px, chroma px
uniform vec3 uVignetteColor; uniform float uTime; uniform float uSharpen;
vec3 aces( vec3 x ) { return clamp( ( x * ( 2.51 * x + 0.03 ) ) / ( x * ( 2.43 * x + 0.59 ) + 0.14 ), 0.0, 1.0 ); }
vec3 toSRGB( vec3 c ) { c = max( c, 0.0 ); return mix( c * 12.92, 1.055 * pow( c, vec3( 1.0 / 2.4 ) ) - 0.055, step( 0.0031308, c ) ); }
float luma( vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
vec3 viewAt( vec2 uv ) { vec4 v = uInvProj * vec4( uv * 2.0 - 1.0, rawDepth( uv ) * 2.0 - 1.0, 1.0 ); return v.xyz / v.w; }
float contactAO( vec2 uv, vec2 texel ) {
  vec3 P = viewAt( uv );
  if ( -P.z > uFar * 0.9 ) return 1.0;
  vec3 pr = viewAt( uv + vec2( texel.x, 0.0 ) ), pl = viewAt( uv - vec2( texel.x, 0.0 ) );
  vec3 pu = viewAt( uv + vec2( 0.0, texel.y ) ), pd = viewAt( uv - vec2( 0.0, texel.y ) );
  vec3 dx = abs( pr.z - P.z ) < abs( P.z - pl.z ) ? pr - P : P - pl;   // smaller-difference neighbours: no smear
  vec3 dy = abs( pu.z - P.z ) < abs( P.z - pd.z ) ? pu - P : P - pd;   // across silhouettes
  vec3 N = normalize( cross( dx, dy ) );
  float R = uAo.y;
  vec2 rUv = R * uProjXY / ( 2.0 * max( -P.z, 1e-3 ) );
  float phi = ign( gl_FragCoord.xy * 1.37 ) * 6.2831853, occ = 0.0;
  for ( int i = 0; i < 10; i ++ ) {
    float r = sqrt( ( float( i ) + 0.5 ) / 10.0 ), t = float( i ) * 2.39996323 + phi;
    vec3 v = viewAt( uv + vec2( cos( t ), sin( t ) ) * r * rUv ) - P;
    float dv = dot( v, v );
    float fall = clamp( 1.0 - dv / ( R * R ), 0.0, 1.0 );
    occ += min( max( dot( v, N ) - uAo.z, 0.0 ) / ( dv + 1e-4 ) * R, 1.6 ) * fall;
  }
  return clamp( 1.0 - uAo.x * occ / 10.0, 0.0, 1.0 );
}
vec3 worldAt( vec2 uv, float depth ) {
  vec4 v = uInvProj * vec4( uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0 );
  return ( uCamWorld * vec4( v.xyz / v.w, 1.0 ) ).xyz;
}
void main() {
  vec2 texel = 1.0 / uRes;
  vec2 d = vUv - 0.5;
  float c = coc( vUv );
  // the DOF pass output, with a tiny lateral chromatic aberration toward the frame edges
  vec2 ca = d * dot( d, d ) * 4.0 * uLens.w * texel;
  vec3 col = vec3( texture2D( tColor, vUv + ca ).r, texture2D( tColor, vUv ).g, texture2D( tColor, vUv - ca ).b );
  // inside the blur: average away the gather's residual sampling noise (the references' blur is creamy)
  if ( c > 2.0 ) {
    float rr = min( c * 0.18, 3.0 ); vec3 sm = col;
    for ( int k = 0; k < 6; k ++ ) { float a = float( k ) * 1.0471976 + 0.5; sm += texture2D( tColor, vUv + vec2( cos( a ), sin( a ) ) * rr * texel ).rgb; }
    col = mix( col, sm / 7.0, smoothstep( 2.0, 5.0, c ) );
  }
  // in focus: a light unsharp mask (the bite of a macro lens)
  if ( c < 0.6 && uSharpen > 0.0 ) {
    vec3 n = texture2D( tSharp, vUv + vec2( texel.x, 0.0 ) ).rgb + texture2D( tSharp, vUv - vec2( texel.x, 0.0 ) ).rgb
           + texture2D( tSharp, vUv + vec2( 0.0, texel.y ) ).rgb + texture2D( tSharp, vUv - vec2( 0.0, texel.y ) ).rgb;
    col += clamp( ( col - n * 0.25 ) * uSharpen, -0.25, 0.25 ) * ( 1.0 - c / 0.6 );
  }
  float depth = rawDepth( vUv );
  vec3 wp = worldAt( vUv, depth );
  // contact occlusion in the world's shadow tint (faded out inside the blur, where a sharp AO edge would give it away)
  if ( uAo.x > 0.0 ) col *= mix( uAoTint, vec3( 1.0 ), mix( contactAO( vUv, texel ), 1.0, smoothstep( 2.0, 8.0, c ) ) );
  // light falloff across the frame (world space, so every material gets it): brighter / warmer toward the key side
  float t = clamp( dot( wp - uFocusW, uRight ) / uFallR, -1.0, 1.0 );
  col *= ( 1.0 - uFall.x * t ) * vec3( 1.0 - uFall.y * 0.5 * t, 1.0, 1.0 + uFall.y * t );
  // silhouette depth line: this pixel is in front of something much further away nearby -> slightly darker
  if ( uFall.z > 0.0 ) {
    float z = viewDepth( vUv ), r = uFall.w;
    float zf = max( max( viewDepth( vUv + vec2( r, 0.0 ) * texel ), viewDepth( vUv - vec2( r, 0.0 ) * texel ) ),
                    max( viewDepth( vUv + vec2( 0.0, r ) * texel ), viewDepth( vUv - vec2( 0.0, r ) * texel ) ) );
    float zs = 0.0035 * z;
    float line = smoothstep( zs, zs * 2.6, zf - z ) * uFall.z * ( 1.0 - smoothstep( 1.5, 4.0, c ) );
    col = mix( col, col * uEdgeCol, clamp( line, 0.0, 1.0 ) );
  }
  // grade: exposure x white balance -> ACES -> saturation -> sRGB -> contrast about 0.42
  col = aces( col * uGrade.x * uTint );
  float l = luma( col );
  col = max( mix( vec3( l ), col, uGrade.z ), 0.0 );
  col = toSRGB( col );
  col = ( col - 0.42 ) * uGrade.y + 0.42;
  // tame saturated yellow-green toward a muted paper green (hue-masked); under a warm key grey teals fall in the mask
  // too: greenDesat <= 0.1 for teal-led worlds, lower it when the brief's greens are fresh (look.md sections 7, 9)
  float gm = smoothstep( 0.1, 0.3, col.g - col.b ) * smoothstep( -0.2, -0.05, col.g - col.r ) * uGreen;
  col = mix( col, mix( vec3( luma( col ) ), col, 0.45 ) * vec3( 0.97, 1.0, 1.03 ), clamp( gm, 0.0, 1.0 ) );
  // lift the deepest tones toward shadowTint (the world's shadow hue: umber on a warm ground, navy at night), never black
  col += uShadowTint * uGrade.w * ( 1.0 - smoothstep( 0.0, 0.45, l ) );
  // haze toward an exact display colour with ground distance from the focus point, counted only away from the camera
  // and sideways (the near foreground of a wide shot must never pale)
  vec2 rel = wp.xz - uFocusW.xz; vec2 rg = normalize( uRight.xz ); vec2 fg = vec2( -rg.y, rg.x );
  float hd = length( vec2( dot( rel, rg ) * 0.75, max( 0.0, -dot( rel, fg ) ) ) );
  float h = depth >= 0.99999 ? 1.0 : smoothstep( uHazeP.x, uHazeP.y, hd );
  col = mix( col, uHaze, h * uHazeP.z );
  // mild warm vignette
  float vg = smoothstep( 0.2, 0.85, length( d * vec2( 1.0, 0.85 ) ) * 1.15 );
  col = mix( col, uVignetteColor, vg * uLens.x );
  // print grain: small, luma-shaped, deterministic per frame (fibre on the surfaces carries the paper, not this)
  vec2 gp = floor( gl_FragCoord.xy / uLens.z );
  float nz = hash12( gp + floor( uTime * 60.0 ) * 17.0 ) - 0.5;
  col += nz * uLens.y * ( 0.35 + 1.3 * sqrt( max( l, 0.0 ) ) * ( 1.0 - 0.6 * l ) ) * ( 1.0 - smoothstep( 1.0, 4.0, c ) ); // none inside the blur: the shipped frames' blur is silky (grain there reads as a screen filter)
  gl_FragColor = vec4( clamp( col, 0.0, 1.0 ), 1.0 );
}
`;function Sf(i){let t={antialias:!1,powerPreference:"high-performance",alpha:!1,depth:!0},e;try{e=i.getContext("webgl2",t)}catch{}let n=e?new zo({canvas:i,context:e,...t}):{capabilities:{getMaxAnisotropy:()=>1},shadowMap:{}},s=e?.getExtension("WEBGL_debug_renderer_info"),r=!!(s&&/swiftshader|llvmpipe|software/i.test(e.getParameter(s.UNMASKED_RENDERER_WEBGL)));n.shadowMap.enabled=!0,n.shadowMap.type=Ui,n.shadowMap.autoUpdate=!1;let a=new ms,o=new Jn(-1,1,1,-1,1,550);a.background=new jt("#f8efdb");let l=xf(n,{color:"#fffdf7",size:512,unitsPerTile:4,mottle:.088,fibres:1.45});l.map.anisotropy=r?1:Math.min(2,l.map.anisotropy);let c={target:new $(0,0,0),keyDir:[-.72,1,.48],key:"#ffe6c6",keyIntensity:2.33,fill:"#fff0df",fillIntensity:.83,fillDir:[.45,.63,1],sky:"#fffbfa",ground:"#d9bda9",skyIntensity:1.08,shadowExtent:172,distance:360,mapSize:r?1536:matchMedia("(pointer:coarse)").matches?2048:3072,leak:"#8e5c49"},f=yf(a,c);f.key.shadow.radius=2.35,f.key.shadow.normalBias=.012,f.key.shadow.bias=-22e-5,Is.leak.value.set(c.leak);let h=new Cr({radius:.31,step:.4}),d=[],p=mn(518);function m(I,B,L,R,{yaw:N=0,base:U=0,delay:z,flat:it=-1.54,fold:J=!0}={}){let X=Math.min(1,R/8),et=vf(I,{at:new $(B,U+.018,L),yaw:N,open:0,size:X,flat:it,rest:0});return et.order=z??(70-L)*.0071+p()*.2,et.x=B,et.z=L,et.size=X,J&&(I.userData.follow=ft=>{I.scale.z=Math.max(.012,Math.min(1,Math.abs(ft)))}),d.push(et),a.add(et.group),et}let M={dist:242},g=Un.degToRad,u=(I,B,L,R)=>{let N=g(L),U=g(R);I.position.set(B.x+Math.sin(N)*Math.cos(U)*M.dist,B.y+Math.sin(U)*M.dist,B.z+Math.cos(N)*Math.cos(U)*M.dist),I.lookAt(B),I.updateMatrixWorld()};function y(I,B,L,R,N=0,U=0){let z=R*innerHeight/innerWidth;o.left=(-.5-N)*R,o.right=(.5-N)*R,o.bottom=(-.5+U)*z,o.top=(.5+U)*z,o.updateProjectionMatrix(),u(o,I,B,L)}if(!e){let I={cpu:!0,lite:!1,scene:a,paper:l,lights:f,walk:h,hinges:d,popup:m,frame:y,camera:o};return Object.assign(I,af(i,I))}let b=new Ne(2,2,{samples:r?0:4,colorSpace:Se}),S=new Ne(2,2),T=new Ne(2,2);for(let I of[b,T,S])I.texture.generateMipmaps=!0,I.texture.minFilter=bn;let _=new ms,x=new Jn(-1,1,1,-1,0,1),v=new on({uniforms:{axis:{value:0},src:{value:b.texture},px:{value:new Dt},blur:{value:1}},vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   varying vec2 st;uniform sampler2D src; uniform vec2 px; uniform float blur;uniform float axis;
   void main(){
     vec2 d=st-.5;
     // Two separable passes. Radius is measured relative to screen height.
     float coc=smoothstep(.126,.515,abs(d.y))*blur;
     vec3 c=texture2D(src,st).rgb;
     if(coc>.016){
       vec2 off=(axis<.5 ? vec2(px.x/px.y,0.) : vec2(0.,1.))*coc*.00335;
       float level=max(0.,log2(max(1.,coc*.00465/px.y)));
       vec3 total=textureLod(src,st,level).rgb*.19648255;
       total+=.29690696*(textureLod(src,st+1.411765*off,level).rgb+textureLod(src,st-1.411765*off,level).rgb);
       total+=.0944704*(textureLod(src,st+3.294118*off,level).rgb+textureLod(src,st-3.294118*off,level).rgb);
       total+=.01038136*(textureLod(src,st+5.17647*off,level).rgb+textureLod(src,st-5.17647*off,level).rgb);
       c=total;
     }
     if(axis<.5){gl_FragColor=vec4(c,1.);return;}
     c*=1.-.18*dot(d,d);c=(c-.34)*1.045+.34;
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
     float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
     gl_FragColor.rgb+=(noise-.5)*.025;
   }`});_.add(new we(new $e(2,2),v));function C(){let I=Math.min(devicePixelRatio,2,Math.sqrt((matchMedia("(pointer:coarse)").matches?10e5:20e5)/(innerWidth*innerHeight))),B=Math.round(innerWidth*I),L=Math.round(innerHeight*I);n.setSize(B,L,!1),b.setSize(B,L),T.setSize(B,L);let R=Math.min(1,Math.sqrt(125e3/(B*L)));S.setSize(Math.round(B*R),Math.round(L*R)),v.uniforms.px.value.set(1/B,1/L)}C(),addEventListener("resize",C);function A(I,B,L=!1){let R=r&&L?S:b;v.uniforms.src.value=R.texture,v.uniforms.blur.value=B,I&&(n.shadowMap.needsUpdate=!0),n.setRenderTarget(R),n.render(a,o),v.uniforms.axis.value=0,n.setRenderTarget(T),n.render(_,x),v.uniforms.axis.value=1,v.uniforms.src.value=T.texture,n.setRenderTarget(null),n.render(_,x)}return{lite:r,renderer:n,scene:a,paper:l,lights:f,walk:h,hinges:d,popup:m,frame:y,draw:A,camera:o}}var me={red:"#fb5836",blue:"#2748cd",ink:"#192048",cream:"#fff3cf",green:"#156753",pink:"#f581b3",yellow:"#ffb729",wood:"#aa6040",dark:"#573535",teal:"#37a69a",white:"#fffdf3"},Qe=[me.red,me.green,me.yellow,me.blue,me.pink],Oe=mn(819),Ze=i=>i[Math.floor(Oe()*i.length)],ce=Math.PI;function ee(i,t=0,e=0,n=0){let s=new fn;return i?.add(s),s.position.set(t,e,n),s}function bf(i){let t=Ir({vertexColors:!0,map:i.paper.map,side:cn}),e=new mi,n=[e,e],s=new xi;function r(m,M,g,u,y,b){let S=new we(M,e);return S.position.set(u,y,b),S.userData.dye=g,m.add(S),S}let a=(m,M,g,u,y,b,S,T)=>{let _=r(m,s,M,g,u,y);return _.scale.set(b,S,T),_};function o(m,M,g,u=0,y=0,b=0,S=.055){let T=_f(g,{thickness:S,materials:n});return T.userData.dye=M,T.userData.cardstock=!0,T.position.set(u,y,b),m.add(T),T}function l(m,M,g,u,y,b,S=.05,T=24){let _=c(m,M,g,u,y,b,b,S,T);return _.rotation.x=ce/2,_}function c(m,M,g,u,y,b,S,T,_=12,x=ce*2,v=0){return r(m,new tr(S,b,T,_,1,!1,v,x),M,g,u,y)}function f(m,M,g,u,y,b=y){let S=new $(...g),T=new $(...u),_=S.distanceTo(T);S.lerp(T,.5);let x=a(m,M,...S.toArray(),y,_,b);return x.quaternion.setFromUnitVectors(new $(0,1,0),new $(u[0]-g[0],u[1]-g[1],u[2]-g[2]).normalize()),x}function h(m,M,g,u,y,b,S,T=.06){let _=[[-b/2,0],[b/2,0]];for(let x=0;x<=14;x++)_.push([b*.5*Math.cos(x*ce/14),S-b*.5+b*.5*Math.sin(x*ce/14)]);return o(m,M,_,g,u,y,T)}function d(m,M=!0){let g=[],u=[],y=[],b=[],S=new $,T=new $,_=new pe,x=new Qt,v=new jt,C=[];m.updateWorldMatrix(!0,!0);let A=m.matrixWorld.clone().invert();m.traverse(I=>{if(!I.userData.dye)return;_.multiplyMatrices(A,I.matrixWorld),x.getNormalMatrix(_);let B=I.geometry,L=B.attributes,R=B.index,N=R?R.count:L.position.count;v.set(I.userData.dye);let U=I.userData.cardstock?B.groups[1].start:1/0;for(let z=0;z<N;z++){let it=R?R.getX(z):z;S.fromBufferAttribute(L.position,it).applyMatrix4(_),T.fromBufferAttribute(L.normal,it).applyNormalMatrix(x),g.push(S.x,S.y,S.z),u.push(T.x,T.y,T.z);let J=z>=U?.66:1;b.push(v.r*J,v.g*J,v.b*J),I.scale.x>100?y.push(S.x*.24,S.z*.24):y.push(S.x+S.z*.56,S.y+S.z*.71)}C.push(I)});for(let I of C)I.removeFromParent();if(g.length){let I=new dn;for(let[L,R,N]of[["position",g,3],["normal",u,3],["color",b,3],["uv",y,2]])I.setAttribute(L,new Ae(R,N));let B=new we(I,t);B.receiveShadow=!0,B.castShadow=M,m.add(B)}return m}function p(m,M,g,u,y,b,S,T,_,x=0){let v=document.createElement("canvas");v.width=Math.ceil(152*T),v.height=Math.ceil(152*_);let C=v.getContext("2d"),A=v.width,I=v.height;C.fillStyle=u,C.fillRect(0,0,A,I),C.textAlign="center",C.textBaseline="middle",C.fillStyle=g,C.font=Math.round(I*.78)+"px Archivo, sans-serif",C.fillText(M,A/2,I*.545,A*.91),C.globalCompositeOperation="multiply",C.drawImage(i.paper.sheet,0,0,A,I);let B=new Je(v);B.colorSpace=Se,B.anisotropy=4;let L=new we(new $e(T,_),Ir({map:B}));return m.add(L),L.position.set(y,b,S),L.rotation.z=x,L.receiveShadow=!0,a(m,u,y,b,S-.045,T+.035,_+.025,.065).rotation.z=x,L}return{box:a,panel:o,disc:l,drum:c,bar:f,arch:h,bake:d,label:p,mesh:r}}function Ef(i,t,e){let{box:n,bar:s,drum:r,panel:a,bake:o}=t,l=mn(804),c=ee(i.scene),f=ee(i.scene),h=ee(i.scene);i.low=h;let d=i.ground=document.createElement("canvas"),p=12;d.width=328*p,d.height=170*p;let m=d.getContext("2d",{willReadFrequently:!0});m.scale(p,p),m.translate(328/2,170/2);function M(_,x=!1){m.beginPath();for(let v=0;v<_.length;v++)m[v?"lineTo":"moveTo"](..._[v]);x&&m.closePath()}function g(_,x,v,C=[]){M(_),m.lineWidth=v,m.lineCap=m.lineJoin="round",m.setLineDash(C),m.strokeStyle=x,m.stroke(),m.setLineDash([])}function u(_,x,v,C,A=v){m.beginPath(),m.ellipse(_,x,v,A,0,0,2*ce),m.fillStyle=C,m.fill()}let y=m.createLinearGradient(0,-85,0,85);y.addColorStop(0,"#419fc3"),y.addColorStop(.55,"#5bbfcf"),y.addColorStop(1,"#329bbd"),m.fillStyle=y,m.fillRect(-164,-85,328,170);for(let _=0;_<1800;_++){let x=l()*328-164,v=l()*170-85;u(x,v,.4+l()*4.4,_%2?"#f7fff418":"#0d4a9210",.2+l()*1.7)}for(let _ of[-1,1]){for(let[v,C]of[[1.148,"#86dfd955"],[1.108,"#7fdfda88"],[1.079,"#8ae6db"],[1.04,"#b7f5dc"],[1.018,"#fffee0"],[1.005,"#dba075"],[.995,"#f8d18d"],[.972,"#ffe3a8"],[.903,"#f7d293"],[.891,"#91bcc8"],[.882,_<0?"#d1e5e7":"#c6dee3"]])M(_n(_,v),!0),m.fillStyle=C,m.fill();for(let[v,C,A,I]of[[1.13,"#dcffff9c",.14,[1.8,1,5,3]],[1.056,"#fffef2a0",.32,[4.2,.6,1.4,5]],[.96,"#fff4cc",.17,[1.5,1,3,3]]])g(_n(_,v),C,A,I);m.save();for(let v=0;v<3e3;v++){let C=_*78+l()*135-67,A=l()*124-62;ai(C,A)>.82||u(C,A,l()*3+.2,v%3?"#ffffff48":_<0?"#9ac6db39":"#95b7d82b",.6+l()*2)}for(let[v,C,A,I,B,L]of _<0?[[-82,-21,.32,24,13,"#ae8db9"],[-67,31,-.23,17,9,"#ffbe43"],[-109,1,-.31,18,9,"#f57564"],[-53,0,.43,15,7,"#ffca3c"],[-94,-22,.1,12,7,"#ffca3c"],[-81,7,-.1,12,5,"#f399b2"]]:[[73,-25,-.21,16,10,"#6fb662"],[92,0,.32,15,9,"#f0898a"],[51,24,.25,14,9,"#eb955b"],[112,-4,-.18,15,7,"#64ad76"],[78,20,.13,18,9,"#ffc64c"]]){m.save(),m.translate(v,C),m.rotate(A);for(let R=-B/2;R<B/2;R+=.9){g([[-I/2,R],[I/2,R]],"#799951",.84),g([[-I/2,R-.1],[I/2,R-.1]],L,.68);for(let N=-I/2;N<I/2;N+=.43)u(N,R+l()*.36-.25,.133,"#fff7b889")}m.restore()}for(let v=0;v<11200;v++){let C=_*78+l()*134-67,A=l()*118-59;ai(C,A)>.88||g([[C,A],[C+l()*.24,A-l()*.29]],v%3?"#ffffffaa":"#93b4ca77",.096)}for(let[v,C]of[...Gr,...e.map(A=>[A.x,A.z])])v*_<0||(u(v,C,5.8,"#87ab6598",4.9),u(v,C+.4,5.2,"#efdb9f",4.3),u(v,C,4.3,"#f9e9bd",3.4));m.restore(),m.save(),M(_n(_,.965),!0),m.clip();let x=[...kr.filter(v=>v[0][0]*_>0),_n(_)];for(let[v,C]of[["#9cb4c0",3.68],["#fdf4c6",3.32],["#e7bc84",2.96],["#f5d59e",2.73]])for(let A of x)g(A,v,C);for(let v of x)g(v,"#fff2cc82",.21,[.54,.94]);g(_n(_),"#c39360",.123,[.35,1.54]),m.restore()}for(let _=0;_<9200;_++){let x=l()*328-164,v=l()*170-85,C=ai(x,v);if(C>1.03){let A=.4+l()*1.55;_%5?g([[x,v],[x+A,v+.04]],_%2?"#f4fffb92":"#348fa745",.083+l()*.129):g([[x,v],[x+.48,v+.2],[x+.96,v],[x+1.44,v+.2],[x+1.92,v]],"#ecfffac4",.155)}else C>.9&&u(x,v,.065+l()*.132,_%4?"#d2794768":"#fff4d3")}for(let[_,x,v]of[[-36,17,"#e4f3f9"],[64,14,"#e4f3f9"],[42,18,"#e4f3f9"]]){for(let[C,A]of[[5.3,"#7d9daf"],[5.16,"#ebf9fc"],[4.89,v],[4.51,"#fffbcc"],[4.32,v]])u(_,x,C,A);for(let C=0;C<48;C++){let A=C*ce/24;u(_+Math.sin(A)*4.7,x+Math.cos(A)*4.7,.111,"#fffdeb")}for(let C=0;C<32;C++){let A=C*ce/16;m.save(),m.translate(_+1.36*Math.sin(2*A),x+1.91*Math.cos(A)),m.rotate(Math.atan2(-1.91*Math.sin(A),2.72*Math.cos(2*A))),m.fillStyle=Qe[C%5],m.fillRect(-.28,-.29,.56,.58),m.restore()}}m.save(),m.globalCompositeOperation="multiply",m.globalAlpha=.84;for(let _=-164;_<164;_+=16)for(let x=-85;x<85;x+=16)m.drawImage(i.paper.sheet,_,x,16,16);m.restore(),g([[0,-85],[0,85]],"#103f6728",.23),g([[.17,-85],[.17,85]],"#fffcdd6a",.09);for(let _ of[-1,1]){let x=_<0?c:f;n(x,me.ink,_*82.4,-1.19,0,165,.38,172.8);for(let A=0;A<6;A++)n(x,A%2?"#fff3ce":"#d8b584",_*82.18,-.92+A*.16,0,164.34+l()*.47,.165,171.4+l()*.39);let v=new Je(d);v.repeat.x=.5,v.offset.x=_<0?0:.5,v.colorSpace=Se;let C=new we(new $e(164,170),new Ni({map:v}));C.rotation.x=-ce/2,C.position.set(_*82,.002,0),C.receiveShadow=!0,x.add(C),o(x)}let[b,S]=Ds,T=88;for(let _=0;_<T;_++){let x=b+(S-b)*(_+.5)/T,v=oi(x);n(h,_%4?"#c87b49":"#efa660",x,v-.074,-10,(S-b)/T-.012,.15,4.53).rotation.z=Math.atan((oi(x+.2)-oi(x-.2))/.4)}for(let _ of[-1,1]){let x=-10+_*2.18;for(let v=0;v<=32;v++){let C=b+(S-b)*v/32,A=oi(C),I=v===8||v===24;n(h,me.red,C,(A+1)/2,x,.19,A+1.12,.18),n(h,me.cream,C,A+1.08,x,.25,.12,.24),v%4===0&&n(h,me.wood,C,A/2,x,.38,A+.4,.38),I&&(n(h,me.red,C,A+3.34,x,.56,6.78,.57),n(h,me.cream,C,A+6.79,x,.74,.31,.72),r(h,me.yellow,C,A+7.21,x,.42,.03,.61,8),a(h,_<0?me.blue:me.red,[[0,0],[1.85,.55],[0,1.07]],C,A+6.61,x));let B=L=>oi(b+(S-b)*L/32)+1.47+4.58*(1-Math.abs(L%16-8)/8)**2;if(v<32){let L=C+(S-b)/32;s(h,me.red,[C,A+.89,x],[L,oi(L)+.89,x],.153),s(h,me.cream,[C,B(v),x],[L,B(v+1),x],.101),I||s(h,me.cream,[C,A+.94,x],[C,B(v),x],.055)}}}for(let _ of[-1,1]){let x=Br[+(_>0)],v=Math.abs(x)-10+1.5;for(let A=0;A<Math.ceil(v/.46);A++)n(h,A%3?"#ae6944":"#d59659",x-_*(A+.5)*.46,.118,18,.443,.201,3.72);for(let A=0;A<v-.5;A+=2)for(let I of[-1,1])r(h,me.wood,x-_*A,.41,18+1.84*I,.163,.163,.97,8),r(h,me.cream,x-_*A,.813,18+1.84*I,.18,.18,.13,8);let C=_*(10+2.2);n(h,me.wood,C,1.64,18-1.61,.143,3.04,.143),n(h,_<0?me.red:me.blue,C,2.82,18-1.6,2.06,.969,.11),n(h,me.cream,C,2.82,18-1.5,1.3,.155,.06);for(let A of[-1,1])s(h,me.cream,[C-.65*_,2.82,18-1.5],[C-.28*_,2.82+.29*A,18-1.5],.136)}for(let _=0;_<11;_++)r(h,_%2?"#93c478":"#8fb563",99,.067+_*.132,-26,8-_*.36,8-_*.36,.133,40);o(h),i.walk.block((_,x)=>jo(_,x)===null),i.walk.add({heightAt(_,x){return i.walk.blocks.some(v=>v(_,x))?null:jo(_,x)}});for(let _ of[-1,1])i.walk.wall(b,-10+2.08*_,S,-10+2.08*_,{r:.174});return _=>{i.turn=_,c.rotation.z=-(1-_)*(ce-.03),c.position.y=(1-_)*.17,h.scale.y=Math.max(.001,_),h.visible=_>.01}}function Af(i,t,e){let{box:n,bar:s,disc:r,drum:a,panel:o,bake:l,arch:c,label:f}=t,{ink:h,red:d,cream:p,green:m,blue:M,pink:g,white:u,wood:y,dark:b,yellow:S,teal:T}=me,_=[],x=[];function v(G,P,F,V,H=1,K=1.24,q=!1){if(n(G,b,P,F,V,H+.18,K+.17,.09),n(G,p,P,F,V+.05,H+.12,K+.12,.09),n(G,Ze(["#4c6773","#28485f","#ed9e47"]),P,F,V+.101,H-.05,K-.04,.035),n(G,p,P,F,V+.14,.06,K,.05),n(G,p,P,F+.08,V+.14,H,.055,.05),n(G,u,P,F-K/2-.06,V+.11,H+.28,.1,.31),q)for(let k of[-1,1]){let j=P+k*H*.77;n(G,m,j,F,V+.06,H*.35,K,.1);for(let rt=-2;rt<=2;rt++)n(G,"#399376",j,F+rt*K*.16,V+.125,H*.3,.042,.03)}}function C(G,P,F,V){c(G,p,P,0,F,1.37,2.06,.18),c(G,b,P,0,F+.107,1.17,1.93),c(G,V,P,.03,F+.145,1.05,1.81),r(G,p,P,1.35,F+.2,.29),r(G,h,P,1.35,F+.24,.22),n(G,p,P,1.34,F+.28,.47,.05,.052),r(G,S,P+.34,.77,F+.25,.078,.1,8);for(let H=0;H<2;H++)n(G,H?"#d8a879":p,P,.055+H*.084,F+.25,1.66-H*.19,.102,.8-H*.3)}function A(G,P,F,V,H,K,q=9){let k=ee(G,P-H/2,F,V);for(let j=0;j<q;j++){let rt=j%2?p:K,dt=(j+.5)*H/q;n(k,rt,dt,-.148,.385,H/q,.072,.869).rotation.x=.37,n(k,rt,dt,-.404,.767,H/q,.22,.074),r(k,rt,dt,-.493,.769,H/q*.5,.075,12)}}function I(G,P,F,V,H,K,q,k=!0){let j=F*.5;n(G,K,0,V/2,0,P,V,F),n(G,Fe(K,-.25),0,.19,0,P+.074,.35,F+.074);for(let Mt of[-1,1]){o(G,K,[[-P*.5,0],[0,H],[P*.5,0]],0,V-.018,Mt*j,.12),n(G,p,Mt*(P*.5-.1),V/2,j,.18,V,.15);let gt=ee(G,P*.5*Mt,0,0);gt.rotation.y=Mt*ce/2;for(let Ct of[-1,1])v(gt,Ct*F*.245,V*.53,0,.6,.94)}let rt=Math.atan2(H,P*.5),dt=Math.hypot(H,P*.5)+.47;for(let Mt of[-1,1]){let gt=ee(G,0,V+H,0);gt.rotation.z=-Mt*rt,n(gt,p,Mt*dt/2,0,0,dt,.175,F+.73),n(gt,Fe(q,-.23),Mt*dt/2,.112,0,dt+.02,.111,F+.79);let Ct=k?6:3;for(let Z=0;Z<Ct;Z++){let ut=(Z+.5)*dt/Ct*Mt;if(n(gt,Fe(q,(Oe()-.55)*.13),ut,.224,0,dt/Ct+.028,.119,F+.78).rotation.z=-Mt*.095,k)for(let O=0;O<8;O++){let Gt=(O-3.5)*(F+.78)/8;n(gt,Fe(q,(Oe()-.65)*.23),ut,.298,Gt,dt/Ct-.028,.045,(F+.78)/8-.015).rotation.z=-Mt*.109}}}n(G,Fe(q,-.1),0,V+H+.271,0,.33,.19,F+.92);let lt=P*-.28;n(G,y,lt,V+H,-.63,.52,1.61,.57),n(G,p,lt,V+H+.76,-.63,.67,.21,.71),n(G,b,lt,V+H+.89,-.63,.48,.052,.53)}function B(G,P,F,V=d){a(G,y,P,.24,F,.21,.31,.48,8),a(G,"#d78052",P,.47,F,.34,.34,.14,8);for(let H=-1;H<2;H++){let K=P+H*.21,q=.88+.2*Oe();s(G,m,[P,.43,F],[K,q,F],.05),r(G,V,K,q,F,.162,.09,8),r(G,S,K,q,F+.06,.075)}}function L(){let G=ee(),P=2.68,F=6.78;n(G,"#f1c477",0,F/2,0,P,F,P);for(let V=0;V<4;V++){let H=ee(G);H.rotation.y=V*ce/2;let K=P*.5;c(H,"#9a5038",0,0,K,1.47,2.45),c(H,h,0,0,K+.067,1.22,2.32);for(let q of[-1,1]){n(H,p,q*1.18,F/2,K,.21,F,.158),c(H,m,q*.34,2.85,K+.045,.39,.99);for(let k=0;k<4;k++)n(H,T,q*.34,2.89+k*.17,K+.1,.36,.049,.045)}r(H,y,0,5.34,K+.04,1.09,.2,32),r(H,h,0,5.34,K+.19,1.016,.16,32),r(H,p,0,5.34,K+.297,.906,.119,32);for(let q=0;q<12;q++){let k=q*ce/6;n(H,h,Math.sin(k)*.758,5.34+Math.cos(k)*.758,K+.38,.058,q%3?.102:.177,.036).rotation.z=-k}for(let[q,k]of[[1.01,.605],[-.91,.485]])s(H,h,[0,5.34,K+.425],[Math.sin(q)*k,5.34+Math.cos(q)*k,K+.425],.09,.04);r(H,d,0,5.34,K+.46,.108)}for(let[V,H,K]of[[.22,y,2.89],[2.62,d,2.9],[4.11,p,3.04],[6.63,p,3.02],[6.91,h,3.54]])n(G,H,0,V,0,K,.185,K),n(G,y,0,V-.128,0,K-.07,.09,K-.07);for(let V=0;V<4;V++)a(G,V%2?"#3557a9":"#29498e",0,7.25+V*.59,0,2.5-V*.509,1.89-V*.509,.69,4).rotation.y=ce/4;return n(G,p,0,9.77,0,.72,.64,.72),a(G,d,0,10.41,0,.82,.03,.76,4).rotation.y=ce/4,a(G,S,0,10.98,0,.13,.13,.81,8),o(G,d,[[0,0],[1.65,.045],[1.35,.43],[1.66,.91],[0,.83]],0,10.5,0),f(G,"8",p,d,.49,10.95,.096,.72,.77),G}function R(G){I(G,4.9,3.69,3.36,2.13,"#ffda92","#cf4c32"),C(G,-.86,1.89,m),v(G,1.05,1.12,1.91,1.77,1.36);for(let P=0;P<9;P++)n(G,Ze(Qe),.365+P*.173,.774,2.108,.14,.39+Oe()*.3,.11);A(G,.12,2.35,1.91,4.64,m,11),f(G,"Picks.",h,S,0,3.07,2.055,3.39,.86,.067);for(let P of[-1,1]){n(G,y,.5*P,4.145,2,.99,.78,.11).rotation.z=P*.24,n(G,p,.5*P,4.24,2.09,.95,.714,.08).rotation.z=P*.24;for(let F=0;F<3;F++)n(G,"#ba8a56",.5*P,4.11+F*.14,2.14,.65,.039,.03).rotation.z=P*.24}B(G,-2.08,2.19),B(G,2.19,2.13,g)}function N(G){n(G,"#72bea7",0,1.33,0,4.46,2.66,3.12);for(let P=-1;P<=1;P++){let F=P*1.486;o(G,"#fee6ae",[[-.744,0],[.744,0],[.744,1.03]],F,2.646,0,3.1),n(G,g,F,3.25,0,2,.2,3.63).rotation.z=.61,n(G,p,F+.79,3.24,0,.088,1.23,3.49)}C(G,.96,1.58,"#b53448"),v(G,-.91,1.16,1.58,1.85,1.44),f(G,"Gallery.",h,g,0,2.65,1.83,4.08,.94,-.064),B(G,-1.93,1.89,S);for(let P=-1;P<=1;P++){let F=ee(G,-.75+P*.42,2.25,-.71);F.rotation.z=-P*.26+.15;let V=[M,S,d][P+1],H=3.1-Math.abs(P)*.6;a(F,V,0,H/2,0,.3,.3,H,6),a(F,p,0,H+.36,0,.302,.077,.73,6),a(F,V,0,H+.84,0,.095,0,.27,6)}for(let P of[-1,1])s(G,y,[2.25+.38*P,0,2.13],[2.25,1.67,2.07],.1);n(G,p,2.25,1.07,2.16,1.02,.89,.08),r(G,d,2.46,1.25,2.22,.163),o(G,m,[[0,0],[.32,.51],[.92,0]],1.79,.69,2.23)}function U(G){I(G,3.97,3.35,2.8,1.86,"#d9553b","#1d796b"),C(G,0,1.72,h);for(let P of[-1,1])v(G,P*1.32,1.21,1.71,.75,1.14);f(G,"Dear 1–8,",u,m,0,2.51,1.9,3.58,.78,.068),n(G,p,0,3.57,1.79,1.43,.88,.097);for(let P of[-1,1])s(G,d,[.67*P,3.94,1.86],[0,3.47,1.86],.055);r(G,d,0,3.44,1.9,.128),a(G,d,-1.91,.72,2.29,.31,.31,1.4),a(G,"#ba382a",-1.91,1.47,2.29,.385,.29,.23),n(G,h,-1.91,1.18,2.598,.405,.1,.036),n(G,p,-1.91,.84,2.64,.34,.255,.035),B(G,1.94,1.96)}function z(G){for(let P of[-1,1])for(let F of[-1,1])n(G,y,P*1.79,1.3,F*1.28,.148,2.6,.148);for(let P of[-1,1])for(let F=0;F<11;F++){let V=F%2?p:"#f97738";n(G,V,(F-5)*.409,3.16,P*.903,.412,.122,2.218).rotation.x=P*.597,n(G,V,(F-5)*.409,2.39,P*1.796,.412,.37,.12),r(G,V,(F-5)*.409,2.205,P*1.796,.201,.118,12)}f(G,"Balance.",u,M,0,2.65,1.93,3.57,.757,.06),n(G,y,0,.51,1,3.93,.996,1.15);for(let P=-5;P<=5;P++)n(G,P%2?"#e9ad61":"#da964b",P*.35,.5,1.58,.321,.94,.059);for(let P=-1;P<2;P++){n(G,p,P*1.24,1.06,1,1.22,.21,1.09);for(let F=-1;F<2;F++)for(let V of[.72,1.14])a(G,[d,"#7eab43",S][P+1],1.24*P+F*.385,1.24,V,.196,.147,.305,7)}for(let P of[-1,1])n(G,y,P*1.91,3.75,0,.062,1.86,.06),o(G,P===1?M:d,[[0,0],[.85,.35],[0,.62]],P*1.91,4.01,0)}function it(G){n(G,"#436e83",0,1.54,0,4.38,3.08,3.2),n(G,"#254961",0,.32,0,4.44,.52,3.26),n(G,"#fbc999",0,2.76,0,4.59,.85,3.32),n(G,h,0,3.234,0,4.81,.235,3.5),o(G,h,[[-1.45,0],[-.86,.96],[.86,.96],[1.45,0]],0,3.31,0,3.025),n(G,u,0,3.81,1.54,.96,.412,.11),a(G,d,-1.65,3.51,.33,.37,.37,.33);for(let[P,F,V]of[[h,1.66,1.176],[p,1.8,1.055],[h,1.97,.976],["#5297a5",2.14,.826],[h,2.24,.638]])r(G,P,-.607,1.56,F,V,.23,24);r(G,u,-.836,1.81,2.378,.209),r(G,u,-.45,1.34,2.39,.095),C(G,1.285,1.63,d),f(G,"Before.",u,m,.83,2.98,1.84,2.83,.676,-.076)}function J(G){a(G,p,0,1.38,0,2.09,1.87,2.76,16),a(G,"#ac7559",0,.187,0,2.19,2.19,.365,16);for(let F=0;F<12;F++){let V=ee(G);V.rotation.y=F*ce/6,F===0?C(V,0,2,d):(c(V,h,0,.83,1.946,.56,1.27,.14),c(V,"#f5ac39",0,.95,2.037,.38,1.02))}a(G,h,0,2.72,0,2.32,2.32,.196,20),a(G,d,0,2.91,0,2.16,2.16,.185,20);for(let F=0;F<5;F++){let V=H=>Math.sqrt(Math.max(0,1-(H/5)**2))*2.06;a(G,F%2?"#3855aa":"#4868bc",0,3.205+.404*F,0,V(F),V(F+1),.416,16)}let P=ee(G,0,4,.23);P.rotation.z=-.842,P.rotation.x=.568,a(P,S,0,1.66,0,.33,.573,3.56),a(P,h,0,3.426,0,.662,.662,.44),a(P,T,0,3.656,0,.532,.532,.05);for(let F of[1.8,3.065])a(P,p,0,F,0,.55,.57,.172);f(G,"Last words.",u,h,0,2.78,2.38,4.24,.76,.054)}function X(G,P,F,V,H,K,q=0,k=0){let j=Math.cos(q),rt=Math.sin(q);i.walk.block((lt,Mt)=>Math.abs((lt-P)*j-(Mt-F)*rt)<V/2&&Math.abs((Mt-F)*j+(lt-P)*rt)<H/2);let dt=i.popup(l(G),P,F,K,{yaw:q,base:k});x.push({p:dt.group,x:P,z:F,w:V,d:H,h:K})}X(L(),-36,12,2.974,2.98,10.6);let et={books:R,art:N,market:z,post:U,photo:it,observatory:J};for(let G of e){let P=ee();et[G.id](P),X(P,G.x,G.z,G.w,G.d,G.h,G.yaw,qi(G.x,G.z))}let ft=["#f9dea4","#d17855","#b6d3ce","#f5d7b4","#f1aa73","#68979c","#efc277","#7ba997"],vt=["CAFE","SHOES","CORNER","FILM","PRINT","BAKE","RADIO","HOTEL","JAZZ","POSTER","TEA","ART","PRESS","STUDIO"],tt=0;function xt(G,P,F,V=4.2,H=0){let K=ee(),q=F*1.57+1.41,k=3.89,j=Ze(ft),rt=Ze([M,d,"#bb533c",m,"#577493",h]),dt=k*.5;n(K,j,0,q/2,0,V,q,k);for(let lt=0;lt<4;lt++){let Mt=ee(K);Mt.rotation.y=lt*ce*.5;let gt=lt%2?k:V,Ct=lt%2?V*.5:dt;n(Mt,p,0,q-.16,Ct,gt+.11,.23,.26),n(Mt,p,0,2.59,Ct,gt+.12,.15,.265);for(let Z=0;Z<F-1;Z++){let ut=3.42+Z*1.57;for(let O of[-1,0,1]){let Gt=O*gt*.311;n(Mt,p,Gt,ut,Ct+.02,gt*.219,1.034,.084),n(Mt,(Z+lt+O)%5===0?"#f5b85a":"#39566a",Gt,ut,Ct+.078,gt*.178,.858,.054),F<6&&n(Mt,p,Gt,ut,Ct+.113,.055,.865,.04)}(F>4||Z%2===1)&&n(Mt,F>5?rt:p,0,ut-.569,Ct,gt+.02,.096,.232)}if(lt!==0)for(let Z of[-1,1])n(Mt,h,Z*gt*.227,1.29,Ct+.012,gt*.357,1.65,.068)}if(C(K,-V*.265,dt+.02,rt),v(K,V*.173,1.12,dt+.033,V*.422,1.36),A(K,.03,2.18,dt,V*.98,rt,9),f(K,vt[tt++%vt.length],u,rt,0,2.61,dt+.21,V*.845,.627),n(K,rt,0,q+.067,0,V+.27,.219,k+.27),n(K,p,0,q+.209,0,V+.11,.109,k+.11),F>4)n(K,rt,0,q+.726,0,V*.64,1.01,k*.57),n(K,p,0,q+1.27,0,V*.69,.112,k*.63),s(K,h,[0,q+1.31,0],[0,q+3.72,0],.075),r(K,d,0,q+3.72,0,.18);else if(tt%2===1){let lt=ee(K,.69,q+.15,-.32);for(let Mt of[-1,1])n(lt,h,Mt*.412,.55,0,.13,1.13,.153);a(lt,y,0,1.39,0,.67,.73,1.12,10),a(lt,rt,0,2.213,0,.899,.06,.528,10);for(let Mt of[1.13,1.67])a(lt,p,0,Mt,0,.749,.749,.087,10)}else n(K,"#9bb2b1",-.57,q+.464,-.4,1.39,.45,.74);X(K,G,P,V+.17,k+.17,q+.88,H)}function bt(G,P,F){let V=ee(),H=Ze([m,"#397599","#e15a32","#b64243","#b77738"]);I(V,3.84,3.31,2.77,1.98,Ze([p,"#f6bd8d","#efce97","#e7b968"]),H,!1),C(V,-.72,1.69,H),v(V,.882,1.28,1.704,.884,1.14,!0),r(V,p,0,3.47,1.752,.438),r(V,h,0,3.47,1.795,.323),B(V,1.61,1.978),X(V,G,P,3.96,3.63,5,F)}Gr.forEach(([G,P,F],V)=>{F?xt(G,P,F,4.2):bt(G,P,(V%5-2)*.093)});for(let[G,P,F]of Qc){if(F==="clock")continue;let V=Ze(Qe);if(F==="beacon"){let K=ee();for(let q=0;q<6;q++)a(K,q%2?d:p,0,q*1.45+.75,0,2.05-q*.175,1.875-q*.175,1.47,12);a(K,h,0,8.7,0,1.44,1.71,.29,12),a(K,S,0,9.64,0,1,1,1.59,10);for(let q=0;q<8;q++)n(K,h,1.02*Math.cos(q*ce/4),9.64,1.02*Math.sin(q*ce/4),.115,1.71,.12);a(K,d,0,10.98,0,1.59,.08,1.31,12),s(K,h,[0,11.55,0],[0,12.89,0],.08),o(K,M,[[0,0],[1.81,.37],[0,.79]],0,12.1,0);for(let q=0;q<3;q++)r(K,p,0,3.57+q*1.65,1.66-q*.21,.36),r(K,h,0,3.57+q*1.65,1.7-q*.21,.28);C(K,0,2.05,h),X(K,G,P,4.27,4.27,12);continue}if(F==="windmill"){let K=ee();a(K,p,0,3.04,0,2.52,1.63,6.08,12),a(K,G>0?m:"#a44131",0,7.16,0,2.32,.08,2.35,12),C(K,0,2.46,m);let q=ee(K,0,5.68,2.95);q.rotation.z=.48;for(let k=0;k<4;k++){let j=ee(q);j.rotation.z=k*ce/2,n(j,y,0,2.52,0,.137,5.04,.174),o(j,"#fff6de",[[0,1.43],[.78,1.64],[1.19,4.94],[0,4.94]],0,0,0,.087);for(let rt=1;rt<7;rt++)n(j,y,.52,1.19+rt*.594,.059,.987,.061,.08)}r(q,d,0,0,.16,.446),r(q,S,0,0,.23,.19),X(K,G,P,5.32,5.33,11);continue}if(F==="pagoda"){let K=ee();for(let q=0;q<3;q++){let k=3.4-q*.68;a(K,p,0,q*2.41+1.2,0,k*.87,k*.87,2.4,8);for(let j=-1;j<=1;j++)c(K,M,j*.91,q*2.41+.41,k*.87,.62,1.32);a(K,T,0,q*2.41+2.48,0,k+.65,k-.59,.93,8),a(K,m,0,q*2.41+2,0,k+.69,k+.66,.142,8)}a(K,S,0,8.56,0,1.91,.04,1.94,8),X(K,G,P,6.41,6.41,9.4);continue}let H=ee();for(let K of[-1,1])n(H,y,K*1.16,1.12,0,.12,2.24,.13);n(H,y,0,.446,.25,2.65,.893,1.04);for(let K=-3;K<=3;K++){let q=K%2?V:p;n(H,q,K*.391,2.24,.1,.393,.091,1.84).rotation.x=.17,r(H,q,K*.391,2.032,.982,.196,.074,9),a(H,Ze([d,S,m]),K*.348,1.08,.36,.166,.19,.34,7)}X(H,G,P,2.7,1.59,2.5,.07)}return x}function Rf(i,t,e,n){let{box:s,bar:r,panel:a,disc:o,drum:l,bake:c,arch:f}=t,{red:h,cream:d,green:p,blue:m,pink:M,white:g,wood:u,dark:y,yellow:b,teal:S,ink:T}=me,_=[],x=n.slice();function v(P,F,V,H,K,q,k=0,j=0){let rt=i.popup(c(P),F,V,q,{base:qi(F,V),yaw:k});n.push({p:rt.group,x:F,z:V,w:H,d:K,h:q}),j&&i.walk.solid(F,V,j)}let C=[[-40.8,20.8],[-31.2,20.9],[-41.5,13.3],[-31.1,11.3],[60,18],[68,18],[40,14],[44,21]];for(let[P,F]of C){let V=ee();s(V,T,0,1.31,0,.102,2.6,.105),l(V,T,0,.29,0,.19,.127,.55,8),l(V,T,0,2.37,0,.143,.35,.225,6),l(V,"#ffe787",0,2.73,0,.279,.335,.56,6),l(V,T,0,3.11,0,.465,.06,.299,6),v(V,P,F,.76,.76,3.26,0,.16)}for(let[P,F]of[[-36,12],[64,11],[42,23]])for(let V of[-1,1]){let H=ee(),K=q=>[V*(.94+4.14*q),4.26-4.34*q*(1-q),0];s(H,u,5.08*V,2.174,0,.126,4.41,.126);for(let q=0;q<9;q++)r(H,y,K(q/9),K((q+1)/9),.05),a(H,Qe[q%5],[[-.207,0],[.207,0],[0,-.49]],...K((q+.5)/9),.05);i.popup(c(H),P,F,4,{flat:0,fold:!1,delay:1.03}),H.userData.follow=q=>H.scale.y=Math.max(.001,q)}function A(P,F,V,H){let K=ee(),q=ee(K);if(q.scale.setScalar(V),l(q,u,0,1.13,0,.169,.103,2.26,7),H===0){let k=Ze(["#216f5c","#277c60","#4b966c"]);for(let j=0;j<3;j++)l(q,j===2?"#f4fcff":j===1?"#398665":k,0,1.66+j*.839,0,1.16-j*.174,.013,1.94,7)}else if(H===1){let k=Ze(["#e89632","#ea926e","#8ab341","#75af4f","#f894a5","#edabb4","#81a43b"]);for(let j=0;j<3;j++){let rt=ee(q);rt.rotation.y=j*ce/3;let dt=Array.from({length:11},(lt,Mt)=>[1.26*Math.sin(Mt*ce*2/11),2.56+1.4*Math.cos(Mt*ce*2/11)]);a(rt,Fe(k,(j-1)*.1),dt,0,0,0,.075),r(rt,Fe(k,-.3),[0,.82,.05],[0,2.99,.05],.07,.039);for(let lt of[-1,1])r(rt,Fe(k,-.21),[0,1.84,.052],[lt*.62,2.27,.052],.05)}for(let j=0;j<5;j++)o(q,j%2?d:b,Oe()*1.61-.8,1.94+Oe()*1.35,.098,.107,.054,6)}else{for(let k=0;k<6;k++)l(q,k%2?"#b26027":"#975326",k*.059,1.46+k*.409,0,.21,.147,.42,8);for(let k=0;k<8;k++){let j=ee(q,.31,3.87,0);j.rotation.y=ce*k/4;let rt=ee(j);rt.rotation.x=ce/2,a(rt,k%2?"#0b8461":"#379752",[[0,0],[1.45,-.44],[2.42,0],[1.45,.44]],0,0,0,.07);let dt=ee(j,2.3,0,0);dt.rotation.z=-1.04,a(dt,p,[[0,-.11],[.81,0],[0,.11]],0,0,0,.07).rotation.x=ce/2,r(j,"#8fb840",[0,.069,0],[2.38,.069,0],.07,.05)}for(let k=0;k<3;k++)l(q,u,.056+k*.26,3.52,.23,.21,.18,.409,6)}v(K,P,F,V*2.07,1.15,V*4.17,Oe()*.52,.28*V)}let I=[...e.people,...Xi,{x:-36,z:18},{x:42,z:18}];function B(P,F,V){return!(Math.abs(P)<46&&(Math.abs(F-18)<3.35||Math.abs(F- -10)<3.46)||I.some(H=>Math.hypot(P-H.x,F-H.z)<V+2.1)||n.some(H=>Math.abs(H.x-P)<V+H.w*.51&&Math.abs(H.z-F)<V+H.d*.62))}let L=kr.flatMap(P=>P.slice(1).map(([F,V],H)=>[F,V,P[H][0]-F,P[H][1]-V])),R=(P,F,V)=>L.some(([H,K,q,k])=>{let j=Math.min(1,Math.max(0,((P-H)*q+(F-K)*k)/(q*q+k*k)));return Math.hypot(P-H-q*j,F-K-k*j)<V});for(let[P,F,V]of[[-42,9,1],[-30,9,0],[-45,20,1],[-43,15,1],[-33,6,1],[47,21,2],[58,7,2],[36,14,2]])B(P,F,1.1)&&A(P,F,1.09,V);for(let P of[-1,1]){let F=0;for(let V=0;V<1e3&&F<90;V++){let H=P*78+N(53),K=N(48);if(ai(H,K)>.75||!B(H,K,2.25)||R(H,K,2.56))continue;let k=P>0?K>3&&Oe()<.6?2:Oe()<.6?0:1:K>0||Oe()>.33?1:0;A(H,K,.83+Oe()*.69,k),F++}for(let V=0;V<48;V++){let[H,K]=zr(P,ce*2*(V+.5)/48,V%3?.928:.736);if(!B(H,K,1.69)||R(H,K,2.29))continue;if(V%3===0){A(H,K,1.24,P>0?2:1);continue}let q=ee();if(P>0&&V%4!==0||P<0&&V%7===0){s(q,u,0,1.18,0,.093,2.36,.09);let k=Ze(Qe);for(let j=0;j<10;j++)l(q,j%2?d:k,0,2.43,0,1.79,.035,.654,1,ce/5,ce/5*j);s(q,k,.81,.035,1.09,1.24,.057,2.38),s(q,d,.81,.076,1.72,1.251,.04,.29),v(q,H,K,3.4,2.2,2.84,V*.6,.12)}else{for(let k=0;k<3;k++)l(q,k===0?"#92858c":k===1?"#878098":"#c5ab98",k*.79-.8,.32,N(.43),.83,.54,.79+Oe()*.82,6).rotation.z=N(.28);v(q,H,K,3,1.1,1.6,V,.61)}}}function N(P){return(Oe()*2-1)*P}for(let P=0;P<87;P++){let[F,V]=zr(P%2?-1:1,ce*2*P/87,.766);if(!B(F,V,1.44)||R(F,V,1.95))continue;let H=ee();if(P%5){for(let K=0;K<8;K++){let q=N(1.29),k=N(.64),j=.35+Oe()*.63;s(H,p,q,j/2,k,.046,j,.064),o(H,Ze([b,g,M,h]),q,j,k,.19,.085,7),o(H,d,q,j,k+.045,.06,.04,6)}v(H,F,V,2.4,1,1.15)}else{for(let K of[-1,1])s(H,T,K*.64,.28,0,.124,.56,.21);s(H,u,0,.56,0,1.94,.18,.62),s(H,"#b76738",0,.89,-.32,1.94,.43,.09),v(H,F,V,1.83,.65,1.16,0,.54)}}for(let[P,F,V]of[[-26,-43,.23],[-5,42,.3],[14,62,-.72],[-137,35,1],[-143,-29,-.4],[138,39,.96],[106,-63,.4],[8,-36,.52],[-54,61,-.7],[-7,4,.35]]){let H=ee();a(H,d,[[-3,1.19],[-1.9,.1],[2,.1],[3,1.19]],0,0,0,1.22),s(H,u,0,3.63,0,.15,5.44,.17),a(H,Ze(Qe),[[.12,1.44],[.12,6.12],[2.66,1.44]],0,0,0),a(H,g,[[-.16,1.44],[-.16,5.48],[-2.6,1.44]],0,0,0),v(H,P,F,4,1.9,6.18,V)}let U=ee(i.scene);a(U,m,[[-3.5,1.06],[-2.29,.019],[2.29,.019],[3.5,1.06]],0,0,0,2.92),s(U,h,0,.85,0,6.46,.215,3.07),s(U,d,0,1.17,0,6.98,.278,3.18),s(U,d,-1.88,2.05,0,2.05,1.69,2.53);for(let P of[-1,1])for(let F=0;F<3;F++)s(U,T,-2.5+.64*F,2.23,P*1.27,.534,.722,.068);s(U,h,-1.88,3.06,0,2.31,.27,2.69),l(U,T,-2.27,3.69,-.6,.36,.34,1,10),l(U,b,-2.27,3.84,-.6,.38,.38,.24,10);for(let P of[-1,1]){for(let F=0;F<=4;F++)s(U,u,-.64+F*.94,1.68,1.45*P,.074,.74,.074);s(U,h,1.25,2,1.45*P,3.89,.1,.14);for(let F=0;F<3;F++)o(U,h,-2.14+2.12*F,.98,1.55*P,.386,.11),o(U,d,-2.14+2.12*F,.98,1.566*P,.23,.126)}s(U,u,-.96,3.76,0,.083,2.25,.086),a(U,h,[[0,0],[1.49,.431],[0,.826]],-.96,4.082,0),c(U,!1),U.position.set(-6.3,0,18);let z=ee(i.scene),it=ee(z,-6,19,-24);for(let P=0;P<12;P++){let F=P*ce/6,V=P%2?d:h;for(let[H,K,q,k]of[[-1.08,.97,.53,1.284],[-.185,.82,1.284,1.56],[.541,.636,1.56,1.37],[1.12,.542,1.37,.862],[1.496,.247,.862,.03]])l(it,V,0,H,0,q,k,K,2,ce/6,F)}l(it,u,0,-2.426,0,.335,.458,.563,8),l(it,b,0,-2.211,0,.465,.465,.155,8);for(let P of[-1,1])r(it,y,[P*.346,-2.176,0],[P*.56,-1.412,0],.038);it.scale.setScalar(3.42),c(it,!1),c(z,!1),_.push(P=>{it.position.y=19+Math.sin(P*.95)*.3,it.rotation.z=.069*Math.sin(P*.71)});function J(P,F){let V=ee(i.scene),H=ee(V),K=[];for(let q of[-1,1]){let k=ee(V,q*.188,.177,0);s(k,T,0,0,.078,.276,.291,.447),c(k,!1),K.push(k)}l(H,P,0,.68,0,.464,.325,.845,10),l(H,d,0,.456,-.419,.172,.15,.257,8);for(let q of[-1,1]){l(H,P,q*.427,.725,0,.134,.148,.464,8).rotation.z=q*.25,l(H,d,q*.463,.501,.047,.136,.136,.19,8);let k=ee(H,q*.231,1.646,-.051);k.rotation.z=-q*(.175+F*.06),f(k,g,0,0,0,.33,.894,.164),f(k,"#ffa99a",0,.105,.097,.162,.643,.041)}l(H,F?p:h,0,1.012,0,.49,.485,.21,12),a(H,F?p:h,[[0,0],[.615,-.34],[.696,-.04],[0,.124]],.239,.996,-.173),l(H,g,0,1.48,0,.589,.572,.55,12),l(H,g,0,1.809,0,.576,.367,.17,12),l(H,g,0,1.145,0,.38,.594,.146,12);for(let q of[-1,1])o(H,T,.228*q,1.56,.556,.075,.06,10),o(H,M,.376*q,1.423,.47,.087,.044);return o(H,y,0,1.444,.616,.05,.043),s(H,u,0,.682,-.426,.556,.508,.177),s(H,b,0,.839,-.528,.595,.208,.094),F&&(l(H,P,0,1.857,0,.707,.705,.089),l(H,P,0,1.949,0,.51,.326,.186)),c(H,!1),{p:V,body:H,feet:K}}let X=J(Winter.coats[0],0),et=e.people.map((P,F)=>{let V=J([b,M,h][F],F+1);return V.p.position.set(P.x,0,P.z),V.p.scale.setScalar(.74),i.walk.solid(P.x,P.z,.349),_.push(H=>{V.body.position.y=.06+.046*Math.sin(3*H+F),V.p.rotation.y=Math.sin(H*.89+F*4)*.4}),V}),ft=document.createElement("canvas");ft.width=ft.height=96;let vt=ft.getContext("2d"),tt=vt.createRadialGradient(48,48,4,48,48,47);tt.addColorStop(0,"#62361eb5"),tt.addColorStop(1,"#613e2900"),vt.fillStyle=tt,vt.fillRect(0,0,96,96);let xt=[_n(-1),_n(1)],bt=[],G=new mi({map:new Je(ft),transparent:!0,depthWrite:!1});for(let P of[X,...et,...bt]){let F=new we(new $e(1.93,1.27),G);P.p.add(F),F.rotation.x=-ce/2,F.position.set(.217,.036,-.079)}return{createFriend:J,hero:X,sky:z,balloon:it,ferry:U,visitors:bt,residents:et,update(P,F){z.visible=F,U.visible=F,et.forEach(V=>V.p.visible=F);for(let V of _)V(P)}}}function Cf(i){let t=new Map,e=(g,u)=>Math.floor(g/4)+256*Math.floor(u/4);for(let g of i.solids){let[u,y,b,S]=g.seg||[g.x,g.z,g.x,g.z];for(let T=Math.floor((Math.min(u,b)-g.r)/4);T<=Math.floor((Math.max(u,b)+g.r)/4);T++)for(let _=Math.floor((Math.min(y,S)-g.r)/4);_<=Math.floor((Math.max(y,S)+g.r)/4);_++){let x=T+_*256;t.has(x)||t.set(x,[]),t.get(x).push(g)}}i.surface=function(g,u){let y=this._top(g,u);if(!y)return null;let b=t.get(e(g,u));if(b){for(let S of b)if(this._dist(S,g,u)<S.r&&y.y>=S.base-this.step&&y.y<=S.top)return null}return y};let n=625,s=281,r=n*s,a=.5,o=g=>[(g%n-312)*a,(Math.floor(g/n)-140)*a],l=(g,u)=>Math.round(g/a)+312+(Math.round(u/a)+140)*n,c=new Uint8Array(r),f=(g,u)=>{let y=i.surface(g,u);if(!y)return!1;for(let b=0;b<8;b++){let S=i.surface(g+.32*Math.cos(b*Math.PI/4),u+.32*Math.sin(b*Math.PI/4));if(!S||Math.abs(S.y-y.y)>i.step)return!1}return!0};function h(g){return g<0||g>=r?!1:(c[g]===0&&(c[g]=f(...o(g))?1:2),c[g]===1)}let d=(g,u)=>{let y=Math.ceil(Math.hypot(u[0]-g[0],u[1]-g[1])*12);for(let b=1;b<=y;b++)if(!f(g[0]+(u[0]-g[0])*b/y,g[1]+(u[1]-g[1])*b/y))return!1;return!0},p=(g,u)=>{let y=l(g,u);if(h(y))return y;let b=2.5,S=-1;for(let T=Math.max(0,y-5*n);T<Math.min(r,y+5*n);T++)if(h(T)){let[_,x]=o(T),v=Math.hypot(g-_,u-x);v<b&&(S=T,b=v)}return S};function m(g,u){let y=p(...g),b=p(...u);if(y<0||b<0)return[];let S=new Int32Array(r).fill(-1),T=new Float32Array(r).fill(1/0),_=[],x=(I,B)=>{let L=Math.abs(I%n-b%n),R=Math.abs(Math.floor(I/n)-Math.floor(b/n)),N=B+1.22*(Math.max(L,R)+.414214*Math.min(L,R)),U=_.length;for(;U>0&&_[U-1>>1].value>N;)_[U]=_[U-1>>1],U=U-1>>1;_[U]={i:I,value:N,g:B}};function v(){let I=_[0],B=_.pop();if(_.length){let L=0;for(;2*L+1<_.length;){let R=2*L+1;if(R+1<_.length&&_[R+1].value<_[R].value&&R++,B.value<=_[R].value)break;_[L]=_[R],L=R}_[L]=B}return I}for(T[y]=0,S[y]=y,x(y,0);_.length;){let{i:I,g:B}=v();if(I===b)break;if(!(B>T[I]+1e-4))for(let L of[1,-1,n,-n,n+1,n-1,1-n,-1-n]){let R=I+L,N=Math.abs(L)>1&&Math.abs(L)!==n,U=T[I]+(N?1.414214:1);U>=T[R]-1e-4||!h(R)||N&&(!h(I+Math.sign(L)*n)||!h(I+L-Math.sign(L)*n))||(S[R]=I,T[R]=U,x(R,U))}}if(S[b]===-1)return[];let C=[o(b)],A=[];for(let I=b;I!==y;)I=S[I],C.push(o(I));C.reverse();for(let I=0;I<C.length;){let B=C.length-1;for(;B>I&&!d(g,C[B]);)B--;g=C[B],A.push(g),I=B+1}return A}function M(g,u){if(g[0]*u[0]<0){let y=g,b=[];for(let S of[[26*Math.sign(g[0]),-10],[-26*Math.sign(g[0]),-10],u]){let T=m(y,S);if(!T.length)return[];b.push(...T),y=T.at(-1)}return b}return m(g,u)}return{find:M,valid:f}}var kt=i=>document.getElementById(i),h_={book:"M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20",arrow:"M3 12H21M14 5L21 12L14 19",x:"M5 5L19 19M19 5L5 19",map:"M2 5L9 2L15 5L22 2V19L15 22L9 19L2 22ZM9 2V19M15 5V22",help:"M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M9 9A3 3 0 1 1 13 11.8Q12 12.5 12 14M12 17V17.25",rotate:"M4 5V11H10M4 11A8 8 0 1 1 6 18",audio:"M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19",silent:"M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15",mail:"M2 5H22V19H2ZM2 5L12 13L22 5",check:"M4 13L9 18L20 6"},Si=i=>'<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+h_[i]+'"/></svg></i>';function If(){document.querySelectorAll("[data-i]").forEach(i=>i.outerHTML=Si(i.dataset.i))}var Pf;function Bn(i){kt("notice").textContent=i,kt("notice").hidden=!1,clearTimeout(Pf),Pf=setTimeout(()=>kt("notice").hidden=!0,2800)}function Lf(i,t,e,n,s,r,a){let o=i.places,l=L=>t.found.includes(L.id),c=()=>t.found.length,f=kt("veil"),h=kt("content"),d=L=>o[L].number||String(L+1).padStart(2,"0"),p=L=>String(L).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),m=null,M=null,g=!1;function u(){kt("count").textContent=c()+" / "+o.length,kt("stamps").innerHTML=o.map((L,R)=>'<b style="transform:rotate('+(R%2?6:-6)+"deg);background:"+(l(L)?L.color:"")+'"></b>').join(""),kt('startText').textContent=Winter.online()?'마을로 돌아가기':'겨울 마을 입장'}u();let y=(L,R,N="#2748cd",U=!1)=>'<div class="band" style="--tone:'+N+";--fg:"+(U?"#192048":"#fff")+'"><h2 id="head">'+p(L)+"</h2>"+p(R)+"</div>",b=L=>'<div class="folio">'+p(L)+"</div>";function S(L,R=!1){f.hidden&&(M=document.activeElement,s(!0)),m=null,f.hidden=!1,h.innerHTML=L,kt("page").className=R?"wide":"",kt("page").scrollTop=0,kt("close").focus({preventScroll:!0}),r.flap({size:.32})}function T(){if(!f.hidden){if(m){let L=m;m=null,L();return}if(g){g=!1,B();return}f.hidden=!0,s(!1),h.replaceChildren(),r.flap({up:!1,size:.22}),M?.isConnected&&M.focus({preventScroll:!0})}}kt("close").onclick=T,f.onclick=L=>{L.target===f&&T()},document.addEventListener("keydown",L=>{if(!kt("reader").open&&!f.hidden&&L.key==="Tab"){let R=[...kt("page").querySelectorAll("button:not(:disabled)")],N=R[0],U=R.at(-1);L.shiftKey&&document.activeElement===N?(U.focus(),L.preventDefault()):!L.shiftKey&&document.activeElement===U&&(N.focus(),L.preventDefault())}});function _(){S(y("Field guide.","두 섬 여행 안내")+ '<h3>함께 만드는 겨울</h3><p>어디서든 F 또는 굴리기를 누르면 눈을 밀기 시작합니다. 다시 누르면 멈춥니다. 방향키나 조이스틱으로 방향을 바꾸세요. 친구의 눈덩이 근처에서 시작하면 더 빠르게 커집니다. G는 눈 던지기, H는 인사입니다. 친구가 가까우면 그쪽으로 던집니다. 옆으로 움직여 피하세요.</p><p>문집은 인증 후 기기에 있는 겨울판 HTML을 선택해 읽습니다. 파일은 다른 사람에게 전송되지 않습니다.</p>'+'<h3>지도를 펴고 목적지를 고르세요.</h3><p>WASD · 방향키 · 조이스틱으로 이동합니다. 땅이나 표지판을 누르면 자동으로 걸어요. 건물 앞에서는 E로 읽고 주민 곁에서는 대화할 수 있어요.</p><p>M 지도　·　J 수집함　·　Esc 뒤로<br>상단 배속 버튼 또는 − / ＋로 속도를 바꿔요. 지도에서 다리를 건너거나 해안길을 한 바퀴 걸을 수 있어요.</p><h3>배를 몰고 표지 조각 찾기</h3><p>지도에서 배를 누르면 선착장으로 가서 승선해요. 방향키나 조이스틱으로 원하는 방향을 향해 움직여요. 해도 속 빨간 점 8개를 모아 보세요. 선착장 가까이에서 E를 누르면 내려요. 자동 항해를 누르거나 Esc로 출발지에 귀항할 수 있어요.</p><p>글자는 가＋로 키우고, 그림과 사진은 누른 뒤 두 손가락이나 ＋로 확대하세요. 책갈피와 진행 기록은 이 브라우저에만 남습니다.</p><p class="meta">학급 문집 편집 전용 · 재배포 금지</p><button id="lic" class="alt">제작 정보 · 라이선스</button>'+b("IN MOTION")),kt("lic").onclick=()=>{S(y("Credits.","ISSUE8 — PAPER ISLANDS")+'<p>3D 제작 도구 · Shikhar의 Papercraft / Three.js</p><p>글꼴 · Archivo Black, IBM Plex Mono, Noto Sans CJK KR</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere;font:12px/1.6 Plex,monospace">'+p(kt("licenses").textContent)+"</pre>"),m=_}}function x(L=!1){return'<div class="eight">'+Array.from({length:32},(R,N)=>{let U=N/16*Math.PI,z=74+60*Math.sin(2*U),it=91+89*Math.cos(U),J=L?"button":"span";return"<"+J+' aria-label="색종이 '+(N+1)+'" style="left:'+z+"px;top:"+it+"px;transform:rotate("+Math.atan2(-89*Math.sin(U),120*Math.cos(2*U))+"rad);background:"+Qe[t.colors[N]]+'"></'+J+">"}).join("")+"</div>"}function C(L,R=false){if(!Winter.hasBook())return Winter.openBook(()=>C(L,R));if(!l(L)){t.found.push(L.id);u();e();if(c()===o.length)g=true}
 LibraryGame.open(L.id,()=>{if(g){g=false;B()}else if(R)I()})}
function A(L){let R=o.find(N=>N.id===L.place);S(y(L.name,"마을 주민","#156753")+'<p class="note">'+p(L.speech)+'</p><button class="primary" id="lead">'+p(R.name)+"까지 함께 가기 "+Si("arrow")+"</button>"+b("PAPER ISLANDS")),kt("lead").onclick=()=>{T(),n(R)}}function I(){let ordered=o.slice().sort((A,B)=>Number(A.number)-Number(B.number));S(y("Contents.","수집한 페이지　"+c()+" / "+o.length)+ordered.map((L,R)=>'<button class="row" data-id="'+L.id+'"><b style="--tone:'+L.color+'">'+p(L.number)+"</b><span>"+p(L.theme)+"<small>"+p(L.name)+" · "+p(L.folio)+"쪽</small></span>"+(l(L)?"다시 읽기":"찾아가기")+Si(l(L)?"book":"arrow")+"</button>").join("")+'<button type="button" class="mag-chapter" id="shelf-print">문집 목차 · 책갈피</button><button id="collage" class="mag-chapter">표지 꾸미기　·　항해 조각 '+LibraryGame.log.sea.length+' / 8</button>'+(c()===o.length?'<button class="primary" id="replay">엔딩 다시 보기</button>':"")+b("CLASS 1–8")),h.querySelectorAll(".row").forEach((L,R)=>L.onclick=()=>{let item=ordered[R];l(item)?C(item,!0):(T(),n(item))}),kt("shelf-print").onclick=()=>LibraryGame.open(),kt("collage").onclick=()=>{S(y("Make an 8.","바다에서 모은 표지 조각　"+LibraryGame.log.sea.length+" / 8")+'<div class="slots">'+Array.from({length:8},(_,j)=>'<b style="background:'+(LibraryGame.log.sea.includes(j)?Qe[j%5]:"#ded9cd")+'">'+(j+1)+'</b>').join("")+'</div>'+(LibraryGame.log.sea.length===8?'<button class="mag-chapter" id="gift">8조각 완성 · 바다색 표지 적용</button>':'')+'<p>색종이를 눌러 색을 바꿔 보세요. 엔딩에도 반영됩니다.</p>'+x(true)+'<button class="primary" id="fromCollage">수집함으로</button>');h.querySelectorAll(".eight button").forEach((q,i)=>q.onclick=()=>{t.colors[i]=(t.colors[i]+1)%5;q.style.background=Qe[t.colors[i]];e()});kt("fromCollage").onclick=I;if(kt("gift"))kt("gift").onclick=()=>{t.colors=t.colors.map((_,j)=>[3,1,3,1,2,3,1,4][j%8]);e();h.querySelectorAll(".eight button").forEach((q,i)=>q.style.background=Qe[t.colors[i]]);Bn("바다색을 적용했어요.")};m=I},kt("replay")&&(kt("replay").onclick=B)}function B(){t.ended=!0,e(),S('<div class="ending">'+y("In motion.","여섯 코너를 모두 모았습니다","#fb5836")+x()+"<h3>"+i.ending.map(p).join("<br>")+'</h3><p class="meta">'+p(i.credit)+'</p><button id="more" class="primary">섬에 더 머물기</button></div>'),kt("more").onclick=T;for(let L=0;L<44;L++){let R=document.createElement("div");R.className="spark",R.style.cssText="left:"+(-15+Math.random()*110)+"%;animation-delay:"+Math.random()*1.65+"s;background:"+Qe[L%5],document.body.append(R),setTimeout(()=>R.remove(),5200)}}return{help:_,openPage:C,talk:A,shelf:I,close:T,tally:u,end:B}}var ei=(i,t,e)=>Math.max(t,Math.min(e,i)),Dr=(i,t,e)=>i+(t-i)*e,u_=i=>(i=ei(i,0,1),i*i*(3-2*i));function Nr(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Df(...i){let t=2166136261;for(let e of i){let n=String(e);for(let s=0;s<n.length;s++)t^=n.charCodeAt(s),t=Math.imul(t,16777619)}return t>>>0}var tn=class{constructor(t,e,n,s){let r=2*Math.PI*ei(e,20,s*.45)/s,a=Math.cos(r),o=Math.sin(r)/(2*n),l=1+o,c,f,h;t==="lp"?(c=(1-a)/2,f=1-a,h=c):t==="hp"?(c=(1+a)/2,f=-(1+a),h=c):(c=o,f=0,h=-o),this.b0=c/l,this.b1=f/l,this.b2=h/l,this.a1=-2*a/l,this.a2=(1-o)/l,this.x1=this.x2=this.y1=this.y2=0}run(t){let e=this.b0*t+this.b1*this.x1+this.b2*this.x2-this.a1*this.y1-this.a2*this.y2;return this.x2=this.x1,this.x1=t,this.y2=this.y1,this.y1=e,e}};function Uf(i){let t=i|0||625341585;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t|0)/2147483648)}function An(i,t,e,n,s,r){let a=Math.floor(n*t),o=i.length;if(a<0||a+4>=o)return;let l=Math.exp(-1/Math.max(1,r*t)),c=Math.min(o,a+Math.ceil(r*t*5.5)+4),f=s;for(let h=a,d=0;h<c;h++,d++)i[h]+=e()*f*(d===0?.15:d===1?.5:d===2?.85:1),f*=l}function Ff(i,t,{attack:e,tailFrom:n,peakWithin:s=.0055}){let r=i.length,a=Math.max(1,Math.round(e*t));for(let u=0;u<a&&u<r;u++){let y=u/a;i[u]*=y*y*(3-2*y)}let o=Math.floor(n*r),l=Math.max(1,r-o);for(let u=o;u<r;u++){let y=1-(u-o)/l;i[u]*=y*y*(3-2*y)}let c=Math.min(r,Math.round(s*t)),f=1e-9;for(let u=0;u<c;u++)f=Math.max(f,Math.abs(i[u]));let h=f*.42,d=f*Math.min(.17,.97-.42),p=0,m=0;for(let u=0;u<r;u++){let y=i[u],b=Math.abs(y);u>=c&&b>h&&(y=Math.sign(y)*(h+d*Math.tanh((b-h)/d)),i[u]=y),p=Math.max(p,Math.abs(y)),m+=y*y}let M=p/Math.sqrt(m/r+1e-12),g=1/f*ei(Math.pow(M/8,.85),.8,1.25);for(let u=0;u<r;u++)i[u]*=g;return i}var Uc={gain:.13,downGainDb:-9,downBright:.9,sizeGainMin:.85,durMin:.096,durMax:.23,durCurve:1.4,durPitch:.3,durJitter:.035,pitchMin:.5,pitchMax:.82,pitchRandSt:4.3,pitchSizeSt:.4,pitchMinStepSt:.7,brightSmall:.95,brightLarge:.72,brightFrom:.25,brightTo:.75,bedHz:2500,bedQ:.4,bedGain:.45,bedGainDown:.4,resHz:[1350,2750,4900],resQ:[1.5,1.8,2],resGain:[.3,.15,.05],grainDirect:.7,tiltSmall:4200,tiltLarge:1700,tiltSmallDown:3400,tiltLargeDown:1700,airTilt:.45,airLp:.35,lpHz:2600,hpHz:520,downHp:.78,decayNepers:2.2,decayFast:8,decayFastMix:.42,lumpMin:.2,lumpEvery:.022,gateEvery:35e-5,bedSmooth:.35,grainsMin:16,grainsMax:38,microMin:50,microMax:130,grainAmp:.1,microAmp:.025,grainThin:3.2,stopShare:.3,tick:.04,onsetGrains:5,stopTick:.15,downTick:1.15,downGrains:.5,patGain:2.4,thump:.5,thumpHz:430,thumpQ:1.6,thumpDown:.4,airHz:1100,airQ:.75,airLpHz:2400,airGain:.55,airGainDown:.3,airSmall:.7,airRise:.016,airRiseDown:.03,lowHz:190,lowQ:1.1,lowGain:2.2,lowFrom:.4,lowTau:.014,lowDown:.1,downSwell:.022,downSwellFrom:.3,downStop:.5,attackUp:.0022,attackDown:.0048},f_={warm:{...Uc,pitchMin:.45,pitchMax:.74,bedHz:1750,hpHz:390,lpHz:1620,airLpHz:1500,tiltSmall:2150,tiltLarge:1280,tiltSmallDown:1850,tiltLargeDown:1200,grainAmp:.074,microAmp:.018,tick:.024,attackUp:.0032,attackDown:.0056},crisp:{...Uc},soft:{...Uc,gain:.1,pitchMin:.42,pitchMax:.68,bedHz:1480,hpHz:360,lpHz:1380,airLpHz:1320,tiltSmall:1800,tiltLarge:1100,tiltSmallDown:1600,tiltLargeDown:1020,grainAmp:.052,microAmp:.014,tick:.018,attackUp:.0042,attackDown:.0065}},Fc=f_.warm;function d_({size:i=.5,up:t=!0,seed:e=1,lastSt:n=null},s=Fc){let r=Nr(e^20973),a=12*Math.log2(s.pitchMin),o=12*Math.log2(s.pitchMax),l=(a+o)/2,c=(o-a)/2,f=ei(l+s.pitchSizeSt*(1-2*i)+(r()*2-1)*Math.min(s.pitchRandSt,c),a,o);if(n!==null&&Math.abs(f-n)<s.pitchMinStepSt){let m=f>=n?1:-1,M=n+m*s.pitchMinStepSt*1.5;(M>o||M<a)&&(M=n-m*s.pitchMinStepSt*1.5),f=ei(M,a,o)}let h=Math.pow(2,f/12),d=Dr(s.durMin,s.durMax,Math.pow(i,s.durCurve))*Math.pow(h,-s.durPitch)*(1+(r()*2-1)*s.durJitter),p=s.gain*Dr(s.sizeGainMin,1,i)*(t?1:Math.pow(10,s.downGainDb/20));return{st:f,pitch:h,dur:d,level:p,synthSeed:r()*4294967296>>>0}}function p_({size:i=.5,up:t=!0,pitch:e=.7,dur:n=.15,seed:s=1,air:r=0,sr:a=48e3},o=Fc){let l=ei(i,0,1),c=n,f=Math.ceil((c+.012)*a),h=Nr(s),d=[0,1,2].map(()=>1+(h()*2-1)*.06),p=[0,1,2].map(()=>1+(h()*2-1)*.18),m=u_((l-o.brightFrom)/(o.brightTo-o.brightFrom)),M=o.brightSmall*Math.pow(o.brightLarge/o.brightSmall,m)*(t?1:o.downBright),g=(t?o.tiltSmall*Math.pow(o.tiltLarge/o.tiltSmall,m):o.tiltSmallDown*Math.pow(o.tiltLargeDown/o.tiltSmallDown,m))*Math.pow(e,.5)*(1-o.airTilt*r),u=e*M,y=1/Math.sqrt(u),b=Uf(h()*4294967296|0),S=new Float32Array(f),T=new Float32Array(f),_=new Float32Array(f),x=new Float32Array(f),v=c/o.decayNepers*(t?1:1.1),C=c/o.decayFast,A=o.decayFastMix,I=nt=>(1-A)*Math.exp(-nt/v)+A*Math.exp(-nt/C),B=Math.max(4,Math.round(c/o.lumpEvery*(.8+h()*.4))),L=Math.ceil(f/B),R=Math.max(2,Math.round(o.gateEvery*a/u)),N=1-Math.exp(-2.2/R),U=t?0:Math.exp(-1/(o.downSwell*a)),z=t?.7+h()*.3:.5+h()*.3,it=o.lumpMin+h()*(1-o.lumpMin),J=1,X=1,et=0,ft=t?0:1-o.downSwellFrom;for(let nt=0;nt<f;nt++){if(nt>0&&nt%L===0&&(z=it,it=o.lumpMin+h()*(1-o.lumpMin)),--et<=0){et=R;let St=b(),W=St*St;X=o.bedSmooth+(1-o.bedSmooth)*5*W*W}J+=N*(X-J);let at=nt%L/L;S[nt]=b()*I(nt/a)*(z+(it-z)*at*at*(3-2*at))*J*(1-ft),ft*=U}let vt=t?o.onsetGrains:o.onsetGrains-1;for(let nt=0;nt<vt;nt++){let at=(t?8e-4:.0014)+h()*(t?.0034:.0036);An(T,a,b,at,o.tick*(nt===0?1:.5+h()*.45)*(t?1:o.downTick),(t?5e-4+h()*8e-4:.001+h()*.001)*y)}let tt=t?1:o.downGrains,xt=1-Math.exp(-o.grainThin),bt=()=>-Math.log(1-h()*xt)/o.grainThin*c*.84,G=c*(t?.38+h()*.24:o.downStop+h()*.16),P=Math.round(Dr(o.grainsMin,o.grainsMax,l)*tt);for(;P>0;){let nt=h()<o.stopShare?Math.max(.003,G+(h()+h()-1)*c*.11):.003+bt(),at=Math.min(P,1+Math.floor(h()*h()*7)),St=.0012+h()*.006,W=h(),mt=o.grainAmp*(.14+W*W*W)*I(nt),ht=nt;for(let Rt=0;Rt<at;Rt++)An(T,a,b,ht,mt*(.45+.55*h()),(15e-5+h()*8e-4)*y),ht+=-Math.log(1-h()*.95)*St/2.2;P-=at}let F=Math.round(Dr(o.microMin,o.microMax,l)*tt);for(let nt=0;nt<F;nt++){let at=.001+bt()*1.1;An(T,a,b,at,o.microAmp*(.2+h())*I(at),(1e-4+h()*3e-4)*y)}if(t){let nt=3+Math.floor(h()*3);for(let at=0;at<nt;at++)An(T,a,b,G+h()*.003,o.tick*o.stopTick*(.6+h()*.4),(3e-4+h()*6e-4)*y)}else{let nt=2+Math.floor(h()*2);for(let at=0;at<nt;at++)An(S,a,b,G+h()*.004,o.grainAmp*o.patGain*(.5+h()*.5)*I(G),.0012+h()*.0014)}let V=2+Math.floor(h()*4);for(let nt=0;nt<V;nt++){let at=G+.007+h()*Math.max(0,.88*c-G-.007);An(T,a,b,at,o.grainAmp*(.25+h()*.5)*I(at),(2e-4+h()*5e-4)*y)}if(l>.3){let nt=(l-.3)/.7,at=1+Math.floor(h()*2);for(let St=0;St<at;St++)An(_,a,b,.001+h()*.004,o.thump*Math.pow(nt,1.4)*(t?1:o.thumpDown),.0035)}let H=new tn("bp",o.bedHz*u,o.bedQ,a),K=t?o.bedGain:o.bedGainDown,q=o.resHz.map((nt,at)=>new tn("bp",nt*u*d[at],o.resQ[at],a)),k=o.resGain.map((nt,at)=>nt*p[at]),j=1-Math.exp(-2*Math.PI*Math.min(g,a*.45)/a),rt=new tn("lp",o.lpHz*(1-o.airLp*r),.6,a),dt=new tn("lp",o.lpHz*(1-o.airLp*r),.6,a),lt=new tn("hp",o.hpHz*Math.sqrt(u)*(t?1:o.downHp),.7,a),Mt=new tn("bp",o.thumpHz*e/(.8+.4*l),o.thumpQ,a),gt=0;for(let nt=0;nt<f;nt++){let at=K*H.run(S[nt])+o.grainDirect*T[nt];for(let St=0;St<3;St++)at+=k[St]*q[St].run(T[nt]);gt+=j*(at-gt),x[nt]=lt.run(dt.run(rt.run(gt)))+Mt.run(_[nt])}let Ct=2*Math.sin(Math.PI*o.airHz*Math.sqrt(e)*(t?1:o.downBright)/a),Z=1/o.airQ,ut=(t?o.airRise:o.airRiseDown)*(.8+.4*h())*(.7+.6*l),O=Math.exp(-1/(ut*a)),Gt=(t?o.airGain:o.airGainDown)*Dr(o.airSmall,1,m)*Math.E*(1-O),Ut=1-Math.exp(-2*Math.PI*o.airLpHz*Math.sqrt(e)/a),Ht=o.lowGain*Math.pow(ei((l-o.lowFrom)/(1-o.lowFrom),0,1),.8)*(t?1:o.lowDown),_t=2*Math.sin(Math.PI*(o.lowHz*Math.sqrt(e)/(.8+.4*l))/a),Yt=1/o.lowQ,It=Math.exp(-1/(o.lowTau*a)),Bt=1,D=0,w=0,Q=0,yt=0,pt=0,wt=0,Et=Ht;for(let nt=0;nt<f;nt++){let at=b();D=D*O+Bt,Bt*=O,w+=Ct*Q,Q+=Ct*(at-w-Z*Q),yt+=Ut*(Q-yt);let St=yt*D*Gt;Ht>0&&(pt+=_t*wt,wt+=_t*(at*Et-pt-Yt*wt),Et*=It,St+=wt),x[nt]+=St}return Ff(x,a,{attack:t?o.attackUp:o.attackDown,tailFrom:.82})}var Nf={grass:{bedHz:1100,bedQ:.6,bedGain:.8,resHz:[700,1300],resQ:[1,1.1],grain:.15,scuffs:3,lpHz:1700,knock:0,gain:.9},path:{bedHz:1400,bedQ:.6,bedGain:.6,resHz:[900,1700],resQ:[1.1,1.2],grain:.22,scuffs:2,lpHz:2100,knock:0,gain:1},wood:{bedHz:800,bedQ:.7,bedGain:.55,resHz:[420,950],resQ:[1.8,1.5],grain:.2,scuffs:2,lpHz:1600,knock:.5,gain:1},water:{bedHz:900,bedQ:.6,bedGain:1,resHz:[650,1300],resQ:[1,1.1],grain:.1,scuffs:3,lpHz:1700,knock:0,gain:.6}};function m_({surface:i="grass",foot:t=0,seed:e=1,sr:n=48e3}={}){let s=Nf[i]||Nf.grass,r=Nr(e),a=(r()*2-1)*1.6+(t?.5:-.5),o=Math.pow(2,a/12),l=.07*(.92+r()*.16)*Math.pow(o,-.3),c=Math.ceil((l+.01)*n),f=Uf(r()*4294967296|0),h=new Float32Array(c),d=new Float32Array(c),p=new Float32Array(c),m=new Float32Array(c),M=Math.exp(-1/(l/4.6*n));for(let _=0,x=1;_<c;_++)h[_]=f()*x,x*=M;An(d,n,f,6e-4+r()*8e-4,1,(5e-4+r()*6e-4)/o),An(d,n,f,.0018+r()*.0016,.5+r()*.3,(4e-4+r()*6e-4)/o);for(let _=0;_<s.scuffs;_++){let x=.003+r()*l*.6;An(d,n,f,x,(.12+.3*r())*Math.exp(-x/l*3),(2e-4+r()*6e-4)/o)}s.knock>0&&An(p,n,f,8e-4,s.knock,.003);let g=new tn("bp",s.bedHz*o,s.bedQ,n),u=s.resHz.map((_,x)=>new tn("bp",_*o*(.92+r()*.16),s.resQ[x],n)),y=new tn("lp",s.lpHz*o,.62,n),b=new tn("lp",s.lpHz*o,.62,n),S=new tn("hp",300,.7,n),T=new tn("bp",560*o,2.6,n);for(let _=0;_<c;_++){let x=s.bedGain*g.run(h[_])+s.grain*(u[0].run(d[_])+u[1].run(d[_]))+.25*s.grain*d[_];m[_]=S.run(b.run(y.run(x)))+5*T.run(p[_])}return Ff(m,n,{attack:.0016,tailFrom:.7}),{buf:m,level:.02*s.gain*(.85+r()*.3)}}function g_(i,t=7){let e=i.sampleRate,n=Math.ceil(.05*e),s=i.createBuffer(2,n,e),r=Nr(t),a=[[.0013,.26,0],[.0049,.13,-.6],[.0071,.12,.6],[.0117,.08,-.8],[.0143,.075,.8],[.0196,.05,-.4],[.0233,.045,.5]];for(let o=0;o<2;o++){let l=s.getChannelData(o);l[0]=1;let c=0,f=1-Math.exp(-2*Math.PI*3200/e);for(let h=Math.round(.003*e);h<n;h++){c+=f*(r()*2-1-c);let d=h/e-.003;l[h]+=c*.03*Math.exp(-d/.009)*Math.min(1,d/.002)}for(let[h,d,p]of a){let m=Math.round(h*e),M=d*Math.min(1,o?1+p:1-p);l[m-1]+=M*.25,l[m]+=M*.5,l[m+1]+=M*.25}for(let h=n-Math.round(.004*e);h<n;h++)l[h]*=(n-h)/(.004*e)}return s}function x_(i,t){let e=i.createGain(),n=i.createConvolver();n.normalize=!1,n.buffer=g_(i);let s=i.createGain();s.gain.value=.5;let r=i.createWaveShaper(),a=new Float32Array(4097),o=.6;for(let c=0;c<a.length;c++){let f=(c/2048-1)*2,h=Math.abs(f);a[c]=Math.sign(f)*(h<=o?h:o+(1-o)*Math.tanh((h-o)/(1-o)))*.5}r.curve=a;let l=i.createGain();return l.gain.value=.855*2,e.connect(n),n.connect(s),s.connect(r),r.connect(l),l.connect(t),{bus:e,master:l}}var Yo=class{constructor({spacing:t=.55,spacingJitter:e=.2,maxVoices:n=8,falloff:s=9,volume:r=1,groupWindow:a=.5,flap:o=Fc}={}){Object.assign(this,{spacing:t,spacingJitter:e,maxVoices:n,falloff:s,volume:r,groupWindow:a,flapVoicing:o}),this.ctx=null,this.next=0,this.lastSt=null,this.voices=[],this.count=0,this.muted=!1,this.keys=new Map}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;try{this.ctx=new t({sampleRate:48e3,latencyHint:"interactive"})}catch{this.ctx=new t}this.chain=x_(this.ctx,this.ctx.destination),this.chain.master.gain.value=.855*2*this.volume}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}setMuted(t){this.muted=t,this.ctx&&this.chain.master.gain.setTargetAtTime(t?0:.855*2*this.volume,this.ctx.currentTime,.015)}_play(t,e,n,s){let r=this.ctx,a=r.currentTime;if(this.voices=this.voices.filter(h=>h.end>a),this.voices.length>=this.maxVoices)return!1;let o=r.createBuffer(1,t.length,r.sampleRate);o.getChannelData(0).set(t);let l=r.createBufferSource();l.buffer=o;let c=r.createGain();c.gain.value=e;let f=r.createStereoPanner();return f.pan.value=ei(n,-1,1)*.5,l.connect(c),c.connect(f),f.connect(this.chain.bus),l.start(s),this.voices.push({end:s+o.duration}),!0}flap({size:t=.5,up:e=!0,pan:n=0,distance:s=0,seed:r=null,key:a=null}={}){if(!this.ctx||this.muted||this.ctx.state!=="running")return!1;let o=this.ctx.currentTime+.004;if(a!==null){let m=`${a}|${e}`,M=this.keys.get(m);if(M!==void 0&&o-M<this.groupWindow)return!1;this.keys.set(m,o),this.keys.size>512&&this.keys.clear()}if(o<this.next-.08)return!1;let l=1/(1+(s/this.falloff)**4);if(l<.03||(this.voices=this.voices.filter(m=>m.end>this.ctx.currentTime),this.voices.length>=this.maxVoices))return!1;let c=r??Df("flap",this.count++),f=d_({size:t,up:e,seed:c,lastSt:this.lastSt},this.flapVoicing);this.lastSt=f.st;let h=p_({size:t,up:e,pitch:f.pitch,dur:f.dur,seed:f.synthSeed,air:ei(s/(this.falloff*2),0,1),sr:this.ctx.sampleRate},this.flapVoicing),d=Math.max(o,this.next),p=Nr(f.synthSeed^2748)();return this.next=d+this.spacing+(p*2-1)*this.spacingJitter,this._play(h,f.level*l,n,d)}step({surface:t="grass",foot:e=0,pan:n=0,seed:s=null}={}){if(!this.ctx||this.muted||this.ctx.state!=="running")return!1;let{buf:r,level:a}=m_({surface:t,foot:e,seed:s??Df("step",this.count++),sr:this.ctx.sampleRate});return this._play(r,a,n+(e?.07:-.07),this.ctx.currentTime+.004)}};var ii=JSON.parse(kt("data").textContent),ni=ii.places,Wi=matchMedia("(prefers-reduced-motion: reduce)").matches,ye={found:[],vote:null,ended:!1,sound:!1,colors:Array.from({length:32},(i,t)=>t%5),world:"isles",pos:[...Qo]},Zo=!1;try{let i=JSON.parse(localStorage.getItem(ii.key)||"null");i&&(Array.isArray(i.found)&&(ye.found=ni.filter(t=>i.found.includes(t.id)).map(t=>t.id)),[0,1].includes(i.vote)&&(ye.vote=i.vote),i.colors?.length===32&&i.colors.every(t=>[0,1,2,3,4].includes(t))&&(ye.colors=i.colors),i.world==="isles"&&Array.isArray(i.pos)&&i.pos.length===2&&i.pos.every(Number.isFinite)&&(ye.pos=i.pos),ye.ended=!!i.ended,ye.sound=!!i.sound)}catch{Zo=!0}function Bc(){try{localStorage.setItem(ii.key,JSON.stringify(ye))}catch{Zo||Bn("저장이 제한되어 이 창에서만 진행할 수 있어요."),Zo=!0}}function __(i){console.error(i),document.body.dataset.state="loading",kt("load").textContent="3D 화면을 열지 못했습니다. WebGL 2를 지원하는 최신 브라우저에서 하드웨어 가속을 켜고 다시 열어 주세요."}v_().catch(__);async function v_(){If(),await Promise.all(["Archivo","Plex","Hangul"].map(Z=>document.fonts.load("20px "+Z,Z==="Hangul"?"마을":"A")));let i=kt("world"),t=Sf(i),e=bf(t),n=Ef(t,e,ni),s=Af(t,e,ni),r=Rf(t,e,ii,s);let a=Cf(t.walk),o=r.hero.p,l=[],c=new Yo({volume:.55}),f=o.position;a.valid(...ye.pos)||(ye.pos=[...Qo]),f.set(ye.pos[0],t.walk.surface(...ye.pos)?.y||0,ye.pos[1]);let h=f.clone(),d=new Set,p={x:0,y:0,id:null},m="loading",M=!1,g=0,u=null,y=0,b=0,S=0,T=0,_=!0,x=!0,v=null,C=[],A=null,I=0,B=0,L=.34,R=!1,N=0,U=Lf(ii,ye,Bc,F,Z=>{M=Z,k(),x=!0},c,l),z=Z=>{m=Z,document.body.dataset.state=Z,kt("mapBar").hidden=Z!=="map",x=!0,u=null,kt("labels").replaceChildren(),kt("action").hidden=!0},it=()=>innerWidth<730||innerHeight<540,J=()=>{c.setMuted(!ye.sound),kt("sound").innerHTML=Si(ye.sound?"audio":"silent"),kt("sound").setAttribute("aria-label",ye.sound?"소리 끄기":"소리 켜기")};J();function X(){if(ye.sound)try{c.unlock()}catch{ye.sound=!1,J()}}document.addEventListener("pointerdown",X,!0),document.addEventListener("keydown",X,!0),kt("sound").onclick=()=>{ye.sound=!ye.sound,X(),J(),c.flap(),Bc()},kt("help").onclick=U.help,kt("collection").onclick=U.shelf;function et(Z){let ut=document.createElement("canvas");ut.width=592,ut.height=390;let O=ut.getContext("2d"),Gt=i.width,Ut=i.height,Ht=Math.min(Gt/1.518,Ut)*.943;O.drawImage(i,(Gt-Ht*1.518)/2,(Ut-Ht)/2,Ht*1.518,Ht,0,0,592,390),l[Z]=ut.toDataURL("image/jpeg",.81)}function ft(){P(),k(),z("opening"),y=0,b=0,_=!0,T=0,kt("start").disabled=!0,kt("again").disabled=!0,kt("startText").textContent="책 펼치는 중",s.forEach(Z=>Z.p.scale.y=1);for(let Z of t.hinges)Z.reset(0),Z.set(1,.91+Z.order),Z.group.visible=!1;o.visible=!1,r.sky.visible=!1,n(0),c.flap({size:.9})}kt("again").onclick=ft,kt("home").onclick=()=>{m==="opening"||v||ft()};function vt(){if(m==="title")Winter.enter()}function launchWinter(){m==="title"&&(c.flap({size:.81}),z("play"),b=Wi?1:0,h.copy(f),x=!0,H(),ye.found.length===ni.length&&!ye.ended&&U.end(),Zo&&Bn("이 브라우저에서는 진행 상황이 유지되지 않을 수 있어요."))}kt("start").onclick=vt;function tt(){if(v||!["play","map"].includes(m))return;k(),P(),_=!0,z(m==="play"?"map":"play"),b=1,H();let Z=f.x<0?-1:1;kt("ferry").textContent="배 직접 운전",kt("bridge").textContent="다리 건너 "+xn(-Z)+" 가기",kt("stroll").textContent=xn(Z)+" 한 바퀴"}kt("map").onclick=tt,kt("backMap").onclick=tt;const journal=LibraryGame.log;
LibraryGame.connect({pause(on){M=on||!kt('veil').hidden;k();x=true}});
const floats=[[-2,29],[16,46],[59,65],[-36,52],[-88,67],[-4,-1],[26,-58],[-23,-52]],chart=kt('seaMap'),pen=chart.getContext('2d');
const flags=floats.map(([px,pz],idx)=>{
 const flag=ee(t.scene);e.drum(flag,'#fb5836',0,.4,0,.75,.45,.8,10);e.drum(flag,'#fff4cf',0,.8,0,.46,.46,.3,10);e.box(flag,'#192048',0,1.7,0,.1,2,.1);e.panel(flag,Qe[idx%5],[[0,0],[1.5,.45],[0,1]],0,1.55,0);e.bake(flag,false);flag.position.set(px,0,pz);flag.visible=false;return flag
});
r.flags=flags;t.prepare?.(s,r);
const snow=Winter.install({scene:t.scene,root:r,kit:e,make:ee,pos:f,vec:$,
 cpu:t.cpu,cam:t.camera,notice:Bn,quiet:Wi,world:i,pan:h,
 heading:()=>L,setHeading:value=>{L=value;o.rotation.y=value},dirty:()=>{x=true},
 mode:()=>M?'read':v?'boat':m==='play'?'play':m==='map'?'map':'cover',
 steer:()=>{let xx=p.x+q('KeyD')+q('ArrowRight')-q('KeyA')-q('ArrowLeft'),
 zz=p.y+q('KeyS')+q('ArrowDown')-q('KeyW')-q('ArrowUp'),mag=Math.max(1,Math.hypot(xx,zz));
 return [(xx*.987688+zz*.156434)/mag,(zz*.987688-xx*.156434)/mag]},
 cancel:()=>P(),clear:()=>k(),play:()=>{if(m==='title')launchWinter()},
 route:(px,pz)=>F({x:px,z:pz}),ground:(px,pz)=>t.walk.surface(px,pz)?.y,
 });
let lastSea=-1;
function drawChart(){
 if(!v)return;
 const p=pen;p.setTransform(2,0,0,2,166,84);p.fillStyle='#93d5d8';p.fillRect(-83,-42,166,84);
 p.save();p.scale(.5,.5);
 for(let side of [-1,1]){
 p.fillStyle=side<0?'#28785e':'#316096';p.beginPath();_n(side,1,90).forEach(([xx,zz])=>p.lineTo(xx,zz));p.fill();
 p.fillStyle='#fff9dd';p.font='bold 20px Hangul';p.fillText(xn(side),side*78-18,8);
 }
 p.fillStyle='#ffe6a3';p.fillRect(Ds[0],-12,Ds[1]-Ds[0],5);
 for(let side of [-1,1]){p.fillStyle='#192048';p.fillRect(side*10-4,14,8,8)}
 floats.forEach(([a,b],i)=>{if(journal.sea.includes(i))return;p.fillStyle='#ec4b35';p.strokeStyle='#fff';p.lineWidth=2;p.beginPath();p.arc(a,b,6,0,Math.PI*2);p.fill();p.stroke()});
 p.translate(v.px,v.pz);p.rotate(-v.angle);p.beginPath();p.moveTo(12,0);p.lineTo(-8,-7);p.lineTo(-5,0);p.lineTo(-8,7);p.closePath();p.fillStyle='white';p.strokeStyle='#192048';p.lineWidth=3;p.fill();p.stroke();p.restore();
 let side=v.px<0?-1:1,near=Math.hypot(v.px-side*6.2,v.pz-18)<4.2;
 let label=near?xn(side)+' 내리기':v.auto?'직접 운전':'자동 입항';
 if(kt('action').textContent!==label)kt('action').textContent=label;
 kt('action').hidden=false;
 if(lastSea!==journal.sea.length){lastSea=journal.sea.length;kt('seaScore').textContent='표지 조각　'+lastSea+' / 8'}
}
function land(side){
 v=null;kt('hint').innerHTML=walkHint;k();P();document.body.classList.remove('pilot');flags.forEach(q=>q.visible=false);r.ferry.rotation.y=0;
 f.set(side*10,.22,18);h.copy(f);o.rotation.y=0;R=true;j();x=_=true;kt('action').hidden=true;c.flap();Bn(xn(side)+'에 도착했어요.')
}
function decide(){
 if(!v)return;
 let sign=v.px<0?-1:1;if(Math.hypot(v.px-sign*6.2,v.pz-18)<4.2)return land(sign);
 if(v.auto)v.auto=null;else autoPort(sign)
}
function seaEdge(x,z,dx,dz){
 for(let j=1;j<20;j++)if(!clearSea(x+j*dx/10,z+j*dz/10))return false;
 return true
}
function autoPort(side,strict=false){
 if(!v)return;k();
 let queue=[[v.px,v.pz]],last=[-1],seen=new Set(),end=-1;
 for(let idx=0;idx<queue.length;idx++){
 let [xx,zz]=queue[idx];if(Math.hypot(xx-side*6.2,zz-18)<2.9){end=idx;break}
 for(let [dx,dz] of [[0,1],[0,-1],[1,0],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]]){
 let a=xx+2*dx,b=zz+2*dz,tag=Math.round(a)+','+Math.round(b);
 if(!seen.has(tag)&&clearSea(a,b,strict?0:.42)&&clearSea(xx+dx,zz+dz)&&(!strict||seaEdge(xx,zz,dx,dz))){seen.add(tag);queue.push([a,b]);last.push(idx)}
 }}
 if(end<0){if(!strict)return autoPort(side,true);Bn('배를 바다 쪽으로 조금 옮겨 보세요.');return}
 let path=[];for(let idx=end;idx>0;idx=last[idx])path.push(queue[idx]);
 path.reverse();let pt=[v.px,v.pz];for(let dst of path){if(!strict&&!seaEdge(pt[0],pt[1],(dst[0]-pt[0])/2,(dst[1]-pt[1])/2)){return autoPort(side,true)}pt=dst}
 v.auto={side,path};x=true
}
function clearSea(xx,zz,extra=0){
 if(Math.abs(xx)>160||Math.abs(zz)>75||ai(xx,zz)<1.066+extra/48||Math.abs(zz+10)<4.5+extra&&Math.abs(xx)<33||Math.abs(zz-18)<3.7+extra&&Math.abs(xx)>6.45-extra&&Math.abs(xx)<42)return false;
 return ![[-26,-43],[-5,42],[14,62],[-137,35],[-143,-29],[138,39],[106,-63],[8,-36],[-54,61],[-7,4]].some(([a,b])=>(xx-a)**2+(zz-b)**2<(5.6+extra)**2)
}
function xt(side){
 k();P();v={px:side*6.2,pz:18,angle:side<0?0:Math.PI,side,auto:null};x=_=true;document.body.classList.add('pilot');
 kt('autoSea').textContent=xn(-side)+' 자동 항해';kt('autoSea').onclick=()=>autoPort(-side);
 kt('hint').innerHTML='<kbd>WASD</kbd> 운전　·　<kbd>E</kbd> 입항 / 하선　·　<kbd>Esc</kbd> 출발지 귀항';
 flags.forEach((q,i)=>q.visible=!journal.sea.includes(i));drawChart();c.flap();
 Bn('방향키나 조이스틱으로 조종하세요. 빨간 부표에 표지 조각이 있어요.')
}
function bt(dt){
 let dx=p.x+q('KeyD')+q('ArrowRight')-q('KeyA')-q('ArrowLeft'),dz=p.y+q('KeyS')+q('ArrowDown')-q('KeyW')-q('ArrowUp');
 if(Math.hypot(dx,dz)>.07)v.auto=null;
 let a=.15708,xx=Math.cos(a)*dx+Math.sin(a)*dz,zz=-Math.sin(a)*dx+Math.cos(a)*dz;
 if(v.auto){
 let path=v.auto.path;
 while(path.length&&Math.hypot(path[0][0]-v.px,path[0][1]-v.pz)<.0001)path.shift();
 if(!path.length)return land(v.auto.side);
 xx=path[0][0]-v.px;zz=path[0][1]-v.pz
 }
 let len=Math.hypot(xx,zz),step=dt*journal.speed*(v.auto?17:12);
 if(len>.04||v.auto&&len>.00001){
 let fac=(v.auto?Math.min(len,step):Math.min(1,len)*step)/len,tx=v.px+xx*fac,tz=v.pz+zz*fac;
 if(clearSea(tx,tz)){v.px=tx;v.pz=tz}
 else if(clearSea(tx,v.pz)&&!v.auto)v.px=tx;
 else if(clearSea(v.px,tz)&&!v.auto)v.pz=tz;
 else if(v.auto){v.auto=null;Bn("방향키로 배를 조금 움직인 뒤 다시 입항하세요.")}
 let delta=Math.atan2(-zz,xx)-v.angle;v.angle+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-12*dt))
 }
 let {px,pz,angle}=v,up=.065*Math.sin(3*S);
 r.ferry.position.set(px,up,pz);r.ferry.rotation.y=angle;
 f.set(px+Math.cos(angle),1.31+up,pz-Math.sin(angle));o.rotation.y=angle+Math.PI/2;
 h.lerp(f,1-Math.exp(-10*dt));x=true;
 floats.forEach(([xx,zz],i)=>{let flag=flags[i];if(!flag.visible)return;flag.position.y=.1*Math.sin(S*3+i);
 if(Math.hypot(xx-px,zz-pz)<4.2){flag.visible=false;journal.sea.push(i);LibraryGame.save();c.flap();Bn(journal.sea.length===8?'8조각 완성! 수집함에서 표지를 꾸며 보세요.':'표지 조각을 찾았어요.　'+journal.sea.length+' / 8')}})
}
const walkHint=kt('hint').innerHTML;
window.addEventListener('keydown',ev=>{
 if(M||m!=='play'||ev.altKey||ev.metaKey||ev.ctrlKey)return;
 if(['Equal','NumpadAdd','Minus','NumpadSubtract'].includes(ev.code)){ev.preventDefault();if(!ev.repeat)LibraryGame.speed(['Minus','NumpadSubtract'].includes(ev.code)?-1:1)}
 if(!v)return;
 const key=ev.code;
 if(/^(Arrow(Up|Down|Left|Right)|Key[WASD])$/.test(key)){d.add(key);ev.preventDefault()}
 if(['KeyE','Escape','Space'].includes(key)){ev.preventDefault();ev.stopImmediatePropagation();if(!ev.repeat)key==='Escape'?autoPort(v.side):decide()}
},true);
kt("ferry").onclick=()=>F(Xi[+(f.x>=0)]),kt("bridge").onclick=()=>F({bridge:!0,x:(f.x<0?1:-1)*32,z:-10,name:"바다다리"}),kt("stroll").onclick=()=>{let Z=f.x<0?-1:1,ut=_n(Z).slice(0,-1),O=0,Gt=1/0;ut.forEach(([_t,Yt],It)=>{let Bt=Math.hypot(f.x-_t,f.z-Yt);Bt<Gt&&(Gt=Bt,O=It)});let[Ut,Ht]=ut[O];F({x:Ut,z:Ht,tour:ut.slice(O+1).concat(ut.slice(0,O+1)),name:xn(Z)+" 해안길"})};function G(){if(v)return decide();u&&(P(),u.pier?xt(u.side):u.id?U.openPage(u):U.talk(u))}kt("action").onclick=G;function P(){C=[],A=null,I=0,kt("route").hidden=!0}function F(Z){if(m==="map"&&tt(),m!=="play"||v)return;P();let ut=Z.door||[Z.x,Z.z];if(C=a.find([f.x,f.z],ut),!C.length){Bn("그곳까지 걸어갈 길을 찾지 못했어요.");return}A=Z,I=0,x=!0,Z.name&&(kt("route").hidden=!1,kt("route").textContent=Z.name+" 가는 중 · 멈추기",kt("route").style.pointerEvents="auto",kt("route").onclick=P)}let V=new $;function H(){kt("labels").replaceChildren();for(let[Z,ut]of[...ni,...ii.people].entries()){let O=document.createElement("button"),Gt=!!ut.id;O.className=Gt?"pin":"pin npc",O.setAttribute("aria-label",ut.name+(Gt?" 찾아가기":" 말 걸기")),O.style.setProperty("--tone",ut.color||"#192048"),O.onclick=()=>{Gt&&u===ut&&m==="play"||!Gt&&u===ut?G():F(ut)},O.dataset.to=ut.id||"resident"+(Z-ni.length),O.hidden=!0,kt("labels").append(O),ut.el=O}}function K(){let Z=m==="map",ut=innerWidth<=innerHeight,O=1/0;u=null;let Gt=[],Ut=v?"바닷길":Math.abs(f.x)<25&&Math.abs(f.z- -10)<2.32?"바다다리":xn(f.x);if(kt("where").textContent!==Ut&&(kt("where").textContent=Ut),v){for(let _t of kt("labels").children)_t.hidden=!0;u=null;drawChart();return}let Ht=new $(f.x,f.y+1.5,f.z).project(t.camera);Z||Gt.push([innerWidth*(1+Ht.x)*.5,innerHeight*(1-Ht.y)*.5,Math.min(46,innerWidth*.079),Math.min(66,innerWidth*.129)]);for(let _t of[...ni,...ii.people,...Xi]){let[Yt,It]=_t.door||[_t.x,_t.z],Bt=Math.hypot(f.x-Yt,f.z-It);Bt<(_t.pier?2.53:_t.id?1.99:1.54)&&Bt<O&&(u=_t,O=Bt)}for(let[_t,Yt]of[...ni,...ii.people].entries()){let It=Yt.el,Bt=!!Yt.id,D=Z?Yt.id==="observatory"?3.55:2.13:Bt?Yt.h+.17:2.37;V.set(Yt.x,D,Yt.z).project(t.camera);let w=innerWidth*(V.x+1)/2,Q=innerHeight*(1-V.y)/2;if(Z&&Bt&&(innerWidth<890||innerHeight<550)){let nt=[0,2,1,1,2,0][_t];w=innerWidth*(Yt.x<0?.292:.708),Q=innerWidth<=innerHeight?innerHeight*.53+nt*Math.min(innerHeight*.062,55):innerHeight*(.36+.16*nt)}let yt=Bt?ut?39:49:24,pt=Z?Bt:b>.84&&w>yt&&w<innerWidth-yt&&Q>112&&Q<innerHeight-85&&!Gt.some(([nt,at,St,W])=>Math.abs(nt-w)<St+yt&&Math.abs(at-Q)<W+17);if(pt&&Gt.push([w,Q,yt,24]),!pt){It.hidden=!0;continue}It.hidden=!1,It.classList.toggle("near",!Z&&u===Yt),It.style.left=Math.max(44,Math.min(innerWidth-44,w))+"px",It.style.top=(Z?Math.max(95,Q):Q)+"px";let wt=ye.found.includes(Yt.id),Et=Bt?"<b>"+(wt?"✓":(Yt.number||String(_t+1).padStart(2,"0")))+"</b>"+Yt.name:"···";It._label!==Et&&(It.innerHTML=Et,It._label=Et)}if(kt("action").hidden=!u||Z||!!A,u&&!Z){let _t=(u.pier?"배 직접 운전":u.id?u.name+" 읽기":u.name+" 대화")+(matchMedia("(pointer:coarse)").matches?"":"  [E]");kt("action").textContent!==_t&&(kt("action").textContent=_t)}}let q=Z=>d.has(Z)?1:0;function k(){d.clear(),p.id=null,p.x=p.y=0,kt("knob").style.transform="none",j()}function j(){R&&(ye.pos=[f.x,f.z],Bc(),R=!1)}addEventListener("blur",k),addEventListener("pagehide",j),addEventListener("keydown",Z=>{if(Z.ctrlKey||Z.metaKey||Z.altKey||v)return;if(document.querySelector("#gate[open]"))return;let ut=Z.code;if(ut==="Escape"){M?U.close():m==="map"?tt():P();return}if(!M&&!(["KeyM","KeyJ","KeyE","Enter","Space"].includes(ut)&&Z.repeat)){if(ut==="KeyM"){tt();return}if(!((ut==="Enter"||ut==="Space")&&document.activeElement?.tagName==="BUTTON")){if(m==="title"&&(ut==="Enter"||ut==="Space")){Z.preventDefault(),vt();return}if(m==="play"){if(ut==="KeyJ"&&U.shelf(),["KeyE","Space","Enter"].includes(ut)){Z.preventDefault(),G();return}["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowDown","ArrowRight","ArrowUp"].includes(ut)&&(Z.preventDefault(),P(),d.add(ut))}}}}),addEventListener("keyup",Z=>{d.delete(Z.code),d.size||j()});let rt=kt("stick");function dt(Z){if(p.id!==Z.pointerId)return;let ut=rt.getBoundingClientRect(),O=Z.clientX-ut.left-ut.width/2,Gt=Z.clientY-ut.top-ut.height/2,Ut=Math.max(ut.width*.319,Math.hypot(O,Gt));p.x=O/Ut,p.y=Gt/Ut,kt("knob").style.transform="translate("+p.x*ut.width*.31+"px,"+p.y*ut.width*.31+"px)"}rt.onpointerdown=Z=>{(P(),p.id=Z.pointerId,rt.setPointerCapture(p.id),dt(Z))},rt.onpointermove=dt,rt.onlostpointercapture=k,rt.onpointercancel=k,rt.onpointerup=k,i.onpointerdown=Z=>{if(m!=="play"||M||v||Z.button!==0)return;let ut=new Ss;if(ut.setFromCamera({x:Z.clientX/innerWidth*2-1,y:1-Z.clientY/innerHeight*2},t.camera),ut.intersectObject(r.ferry,!0).length){F(Xi[+(f.x>=0)]);return}for(let[Gt,Ut]of ii.people.entries())if(ut.intersectObject(r.residents[Gt].p,!0).length){F(Ut);return}for(let[Gt,Ut]of ni.entries())if(ut.intersectObject(s[Gt+1].p,!0).length){F(Ut);return}let O=ut.ray.intersectPlane(new sn(new $(0,1,0),0),new $);O&&Math.abs(O.x)<154&&Math.abs(O.z)<68&&F({x:O.x,z:O.z})};function lt(Z){if(v){bt(Z);return}if(snow.locked()){h.lerp(f,1-Math.exp(-7.9*Z));return}r.ferry.position.set((f.x<0?-1:1)*10*.62,.057*Math.sin(S*2.92),18);let ut=p.x+q("KeyD")+q("ArrowRight")-q("KeyA")-q("ArrowLeft"),O=p.y+q("KeyS")+q("ArrowDown")-q("KeyW")-q("ArrowUp"),Gt=Math.cos(.15708),Ut=Math.sin(.15708),Ht=Gt*ut+Ut*O,_t=-Ut*ut+Gt*O;if(A){for(I+=Z*journal.speed;C.length&&Math.hypot(C[0][0]-f.x,C[0][1]-f.z)<(A.lap?.029:.119);)C.shift();let w=Math.hypot(f.x-A.x,f.z-A.z);if(!C.length&&A.tour&&(A.lap=!0,C=A.tour,A.tour=null,I=0,kt("route").textContent=A.name+" 산책 중 · 멈추기"),!C.length||!A.id&&!A.lap&&!A.tour&&A.name&&w<1.04){let Q=A;P(),j(),Q.lap?(Bn("섬 한 바퀴를 완주했어요!"),c.flap()):Q.pier&&w<2.54?xt(Q.side):Q.bridge?Bn(xn(f.x)+"에 도착했어요."):Q.id&&Math.hypot(f.x-Q.door[0],f.z-Q.door[1])<2?U.openPage(Q):!Q.id&&Q.name&&w<1.72?U.talk(Q):Q.name&&Bn("입구로 조금 더 다가가 주세요.");return}if(I>(A.lap?160:48)){P(),Bn("다른 방향에서 다시 시도해 보세요.");return}Ht=C[0][0]-f.x,_t=C[0][1]-f.z}let Yt=Math.hypot(Ht,_t),It=A?Math.min(Yt,Z*journal.speed*(A.lap?5.28:A.name?20:5.28*1.45)):Z*journal.speed*5.28*Math.min(1,Yt),Bt=!1;if(Yt>.015&&It>1e-5&&(Bt=t.walk.move(f,Ht/Yt*It,_t/Yt*It),Bt)){R=!0,g+=It,B+=It;let w=Math.atan2(Ht,_t);L+=Math.atan2(Math.sin(w-L),Math.cos(w-L))*(1-Math.exp(-19*Z)),B>.754&&(B=0,c.step({foot:Math.round(g/.754)%2}))}Bt||j();let D=Bt?Math.sin(g*4.22):0;r.hero.feet[0].position.z=.19*D,r.hero.feet[1].position.z=-.19*D,r.hero.body.position.y=.083*Math.abs(D),r.hero.body.rotation.z=D*.055,o.rotation.y=L,h.lerp(f,1-Math.exp(-7.9*Z)),(Bt||h.distanceTo(f)>.01)&&(x=!0)}function Mt(Z,ut,O,Gt){let Ut=V.set(Z.x,0,Z.z).project(t.camera),Ht=t.camera.right-t.camera.left,_t=Math.abs(Ut.x)-Z.w/Ht*.29,Yt=Math.abs(Ut.y)-Z.d*innerWidth/(Ht*innerHeight)*.34,It=Math.max(_t,Yt);if(ut<.93||Gt){Z.armed=!Wi&&It>1.19,Z.phase=1,Z.fold=1,Z.p.visible=m!=="opening"||y>.955,Z.p.position.y=Z.base,Z.p.scale.y=1;return}let{scale:Bt,leap:D,active:w}=jc(Z,It,O,Wi);w&&(x=!0);let Q=Z.z-f.z,yt=Z.x-f.x,wt=Q>.13&&Q<Z.h*1.05+Z.d*.52&&Math.abs(yt-Q*.158)<Z.w*.52+.47?.054:1;Z.fold=Wi?wt:Un.lerp(Z.fold??1,wt,1-Math.exp(-19*O)),Math.abs(wt-Z.fold)>.005?x=!0:Z.fold=wt;let Et=Bt*Z.fold;Math.abs(Z.p.scale.y-Et)>.006&&!t.lite&&(_=!0),Z.p.scale.y=Et,Z.p.position.y=Z.base+D,Z.p.visible=!Z.armed}for(let Z of s)Z.base=Z.p.position.y;function gt(Z){let ut=innerWidth/innerHeight,O=ut<=1,Gt=m==="title"||m==="opening",Ut=m==="map",Ht=Ut||Gt?0:qo(0,1,b),_t=m==="opening"?qo(1.2,2.95,y):1,Yt=v?Math.max(31,32*ut):Math.max(19.7,22.35*ut),It=Un.lerp(Math.max(365,196*ut),O?151:Math.max(216,102*ut),_t),Bt=Ut?Math.max(337,184*ut):Un.lerp(It,Yt,Ht),D=new $(Ut?0:O?-2:-23,1.71,Ut?0:1.5).lerp(new $(h.x,h.y+1.29,h.z-1.7),Ht);t.frame(D,Ut?0:t.cpu?9:Un.lerp(O?12:15,9,Ht),Ut?63:t.cpu?45:Un.lerp(O?45:38,45,Ht),Bt,Ut||O?0:.148*(1-Ht),Ut?O?-.157:0:.023*(1-Ht));for(let w of s)Mt(w,Ht,Z,Ut);r.sky.visible=Gt}function Ct(Z){let ut=T?Math.max(0,(Z-T)/1e3):.016,O=Math.min(A?.52:.18,ut);if(T=Z,requestAnimationFrame(Ct),M||document.hidden)return;snow.tick(O);if(S+=O,m==="opening"){let Ht=Wi?3.52:Math.min(.34,ut);y+=Ht;let _t=qo(.13,1.03,y);n(_t);for(let Yt of t.hinges)Yt.update(Ht),Yt.group.visible=y>.955;if(o.visible=y>1.44,r.update(S,y>1.77),y>=2.96){for(let Yt of t.hinges)Yt.reset(1);z("title"),kt("start").disabled=!1,kt("again").disabled=!1,U.tally()}_=x=!0}else if(m==="play"){b<1&&(b=Math.min(1,b+O/.93),x=!0);for(let Ht=O;Ht>0&&!M;Ht-=1/60)lt(Math.min(Ht,1/60));if(M)return;r.update(S,!0)}else if(m==="map"&&!x)return;if(!x&&(N>0||t.lite)&&!Ct.refine||!x&&Z-(Ct.last||0)<50||!x&&Wi&&!Ct.refine)return;m==="title"&&r.update(S,!0);let Gt=!!v||m==="opening"||!!(m==="play"&&(snow.locked()||d.size||p.id!==null||A||b<1||h.distanceTo(f)>.04));if(t.lite&&Gt&&Z-(Ct.last||0)<(snow.locked()?32:85))return;let Ut=Ct.last?Math.min(.18,(Z-Ct.last)/1e3):O;Ct.refine=Gt,Ct.last=Z,x=!1,gt(Ut),m==="opening"&&(r.sky.visible=y>1.77),(m==="play"||m==="map")&&K(),snow.project(),t.draw(_&&(!t.lite||!Gt||!Ct.drawn),m==="map"?.08:m==="play"?.84:1.15,Gt),Ct.drawn=!0,_=!1,ut>.145?N++:ut<.045&&N>0&&m==="play"&&N--,void 0}addEventListener("resize",()=>{x=!0}),i.addEventListener("webglcontextlost",Z=>{Z.preventDefault(),j(),Bn("그래픽 연결을 복구하는 중입니다.")}),i.addEventListener("webglcontextrestored",()=>{x=_=!0}),ft(),requestAnimationFrame(Ct)}})();

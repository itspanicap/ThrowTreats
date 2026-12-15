(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Da="187",Pc=0,ho=1,Fc=2,qi=1,Uc=2,Ji=3,ei=0,Lt=1,un=2,Bi=0,Si=1,Or=2,po=3,Ao=4,Lc=5,Mi=100,Nc=101,Qc=102,Oc=103,Gc=104,Hc=200,kc=201,Vc=202,zc=203,wl=204,Bl=205,Wc=206,Yc=207,Xc=208,Jc=209,Kc=210,Zc=211,qc=212,jc=213,$c=214,Gr=0,Hr=1,kr=2,es=3,Vr=4,zr=5,Wr=6,Yr=7,Pa=0,ef=1,tf=2,Cn=0,Sl=1,Cl=2,bl=3,Tl=4,yl=5,Il=6,Rl=7,go="attached",nf="detached",Dl=300,Ti=301,ts=302,ar=303,or=304,Xr=1e3,Sn=1001,Jr=1002,Et=1003,sf=1004,hs=1005,Ft=1006,lr=1007,Gn=1008,Ht=1009,Pl=1010,Fl=1011,ns=1012,Fa=1013,pn=1014,Kt=1015,An=1016,Ua=1017,La=1018,yi=1020,Ul=35902,Ll=35899,Nl=1021,Ql=1022,rn=1023,Vn=1026,Hn=1027,Na=1028,Qa=1029,ti=1030,Oa=1031,Ga=1033,Os=33776,Gs=33777,Hs=33778,ks=33779,Kr=35840,Zr=35841,qr=35842,jr=35843,$r=36196,ea=37492,ta=37496,na=37488,ia=37489,Xs=37490,sa=37491,ra=37808,aa=37809,oa=37810,la=37811,ca=37812,fa=37813,ua=37814,ha=37815,da=37816,pa=37817,Aa=37818,ga=37819,ma=37820,_a=37821,xa=36492,va=36494,Ma=36495,Ea=36283,wa=36284,Js=36285,Ba=36286,rf=3200,Sa=0,af=1,Qn="",Jt="srgb",Ks="srgb-linear",Zs="linear",je="srgb",cr=7680,of=519,lf=512,cf=513,ff=514,Ol=515,uf=516,hf=517,Gl=518,Hl=519,df=35044,mo="300 es",an=2e3,is=2001;function pf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Af(){const i=qs("canvas");return i.style.display="block",i}const _o={};function xo(...i){const e="THREE."+i.shift();console.log(e,...i)}function kl(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Te(...i){i=kl(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=kl(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vs(...i){const e=i.join(" ");e in _o||(_o[e]=!0,Te(...i))}function gf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const mf={[Gr]:Gr,[kr]:Wr,[Vr]:Vr,[es]:zr,[Hr]:Hr,[Wr]:kr,[Yr]:Yr,[zr]:es};class ii{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vo=1234567;const ji=Math.PI/180,ss=180/Math.PI;function si(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(St[i&255]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]+"-"+St[e&255]+St[e>>8&255]+"-"+St[e>>16&15|64]+St[e>>24&255]+"-"+St[t&63|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[n&255]+St[n>>8&255]+St[n>>16&255]+St[n>>24&255]).toLowerCase()}function Ve(i,e,t){return Math.max(e,Math.min(t,i))}function Ha(i,e){return(i%e+e)%e}function _f(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xf(i,e,t){return i!==e?(t-i)/(e-i):0}function $i(i,e,t){return(1-t)*i+t*e}function vf(i,e,t,n){return $i(i,e,1-Math.exp(-t*n))}function Mf(i,e=1){return e-Math.abs(Ha(i,e*2)-e)}function Ef(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function wf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Bf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Sf(i,e){return i+Math.random()*(e-i)}function Cf(i){return i*(.5-Math.random())}function bf(i){i!==void 0&&(vo=i);let e=vo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tf(i){return i*ji}function yf(i){return i*ss}function If(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Rf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Df(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),f=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),A=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*f,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*f,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*f,o*l);break;case"XZX":i.set(o*f,c*m,c*A,o*l);break;case"YXY":i.set(c*A,o*f,c*m,o*l);break;case"ZYZ":i.set(c*m,c*A,o*f,o*l);break;default:Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ka(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zl(i,e){if(e.constructor===Float32Array)return i;const t=ka(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wl(i,e){if(e.constructor===Float32Array)return i;const t=ka(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const tr={DEG2RAD:ji,RAD2DEG:ss,generateUUID:si,clamp:Ve,euclideanModulo:Ha,mapLinear:_f,inverseLerp:xf,lerp:$i,damp:vf,pingpong:Mf,smoothstep:Ef,smootherstep:wf,randInt:Bf,randFloat:Sf,randFloatSpread:Cf,seededRandom:bf,degToRad:Tf,radToDeg:yf,isPowerOfTwo:If,ceilPowerOfTwo:Rf,floorPowerOfTwo:Vl,setQuaternionFromProperEuler:Df,normalize:Wl,denormalize:zl},qa=class qa{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qa.prototype.isVector2=!0;let Ye=qa;class Pi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],h=n[s+3],d=r[a+0],A=r[a+1],m=r[a+2],v=r[a+3];if(h!==v||c!==d||l!==A||f!==m){let p=c*d+l*A+f*m+h*v;p<0&&(d=-d,A=-A,m=-m,v=-v,p=-p);let u=1-o;if(p<.9995){const M=Math.acos(p),S=Math.sin(M);u=Math.sin(u*M)/S,o=Math.sin(o*M)/S,c=c*u+d*o,l=l*u+A*o,f=f*u+m*o,h=h*u+v*o}else{c=c*u+d*o,l=l*u+A*o,f=f*u+m*o,h=h*u+v*o;const M=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=M,l*=M,f*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],h=r[a],d=r[a+1],A=r[a+2],m=r[a+3];return e[t]=o*m+f*h+c*A-l*d,e[t+1]=c*m+f*d+l*h-o*A,e[t+2]=l*m+f*A+o*d-c*h,e[t+3]=f*m-o*h-c*d-l*A,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),h=o(r/2),d=c(n/2),A=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*f*h+l*A*m,this._y=l*A*h-d*f*m,this._z=l*f*m+d*A*h,this._w=l*f*h-d*A*m;break;case"YXZ":this._x=d*f*h+l*A*m,this._y=l*A*h-d*f*m,this._z=l*f*m-d*A*h,this._w=l*f*h+d*A*m;break;case"ZXY":this._x=d*f*h-l*A*m,this._y=l*A*h+d*f*m,this._z=l*f*m+d*A*h,this._w=l*f*h-d*A*m;break;case"ZYX":this._x=d*f*h-l*A*m,this._y=l*A*h+d*f*m,this._z=l*f*m-d*A*h,this._w=l*f*h+d*A*m;break;case"YZX":this._x=d*f*h+l*A*m,this._y=l*A*h+d*f*m,this._z=l*f*m-d*A*h,this._w=l*f*h-d*A*m;break;case"XZY":this._x=d*f*h-l*A*m,this._y=l*A*h-d*f*m,this._z=l*f*m+d*A*h,this._w=l*f*h+d*A*m;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],h=t[10],d=n+o+h;if(d>0){const A=.5/Math.sqrt(d+1);this._w=.25/A,this._x=(f-c)*A,this._y=(r-l)*A,this._z=(a-s)*A}else if(n>o&&n>h){const A=2*Math.sqrt(1+n-o-h);this._w=(f-c)/A,this._x=.25*A,this._y=(s+a)/A,this._z=(r+l)/A}else if(o>h){const A=2*Math.sqrt(1+o-n-h);this._w=(r-l)/A,this._x=(s+a)/A,this._y=.25*A,this._z=(c+f)/A}else{const A=2*Math.sqrt(1+h-n-o);this._w=(a-s)/A,this._x=(r+l)/A,this._y=(c+f)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ja=class ja{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),f=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*f,this.y=n+c*f+o*l-r*h,this.z=s+c*h+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fr.copy(this).projectOnVector(e),this.sub(fr)}reflect(e){return this.sub(fr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ja.prototype.isVector3=!0;let k=ja;const fr=new k,Mo=new Pi,$a=class $a{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],h=n[7],d=n[2],A=n[5],m=n[8],v=s[0],p=s[3],u=s[6],M=s[1],S=s[4],E=s[7],b=s[2],C=s[5],g=s[8];return r[0]=a*v+o*M+c*b,r[3]=a*p+o*S+c*C,r[6]=a*u+o*E+c*g,r[1]=l*v+f*M+h*b,r[4]=l*p+f*S+h*C,r[7]=l*u+f*E+h*g,r[2]=d*v+A*M+m*b,r[5]=d*p+A*S+m*C,r[8]=d*u+A*E+m*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],h=f*a-o*l,d=o*c-f*r,A=l*r-a*c,m=t*h+n*d+s*A;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=h*v,e[1]=(s*l-f*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(f*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=A*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ur.makeScale(e,t)),this}rotate(e){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ur.makeRotation(-e)),this}translate(e,t){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ur.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$a.prototype.isMatrix3=!0;let Re=$a;const ur=new Re,Eo=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wo=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pf(){const i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===je&&(s.r=bn(s.r),s.g=bn(s.g),s.b=bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===je&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:e,whitePoint:n,transfer:Zs,toXYZ:Eo,fromXYZ:wo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:je,toXYZ:Eo,fromXYZ:wo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}const ze=Pf();function bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ci(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ai;class Ff{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ai===void 0&&(ai=qs("canvas")),ai.width=e.width,ai.height=e.height;const s=ai.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ai}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bn(t[n]/255)*255):t[n]=bn(t[n]);return{data:t,width:e.width,height:e.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uf=0;class Va{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hr(s[a].image)):r.push(hr(s[a]))}else r=hr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function hr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ff.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}let Lf=0;const dr=new k;class Rt extends ii{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,n=Sn,s=Sn,r=Ft,a=Gn,o=rn,c=Ht,l=Rt.DEFAULT_ANISOTROPY,f=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=si(),this.name="",this.source=new Va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dr).x}get height(){return this.source.getSize(dr).y}get depth(){return this.source.getSize(dr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Te(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Te(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xr:e.x=e.x-Math.floor(e.x);break;case Sn:e.x=e.x<0?0:1;break;case Jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xr:e.y=e.y-Math.floor(e.y);break;case Sn:e.y=e.y<0?0:1;break;case Jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=Dl;Rt.DEFAULT_ANISOTROPY=1;const eo=class eo{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],f=c[4],h=c[8],d=c[1],A=c[5],m=c[9],v=c[2],p=c[6],u=c[10];if(Math.abs(f-d)<.01&&Math.abs(h-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+v)<.1&&Math.abs(m+p)<.1&&Math.abs(l+A+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,E=(A+1)/2,b=(u+1)/2,C=(f+d)/4,g=(h+v)/4,w=(m+p)/4;return S>E&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=C/n,r=g/n):E>b?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=C/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=w/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-m)*(p-m)+(h-v)*(h-v)+(d-f)*(d-f));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(h-v)/M,this.z=(d-f)/M,this.w=Math.acos((l+A+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eo.prototype.isVector4=!0;let $e=eo;class Nf extends ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Va(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends Nf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Yl extends Rt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qf extends Rt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const er=class er{constructor(e,t,n,s,r,a,o,c,l,f,h,d,A,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,f,h,d,A,m,v,p)}set(e,t,n,s,r,a,o,c,l,f,h,d,A,m,v,p){const u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=f,u[10]=h,u[14]=d,u[3]=A,u[7]=m,u[11]=v,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new er().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/oi.setFromMatrixColumn(e,0).length(),r=1/oi.setFromMatrixColumn(e,1).length(),a=1/oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*f,A=a*h,m=o*f,v=o*h;t[0]=c*f,t[4]=-c*h,t[8]=l,t[1]=A+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+A*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*f,A=c*h,m=l*f,v=l*h;t[0]=d+v*o,t[4]=m*o-A,t[8]=a*l,t[1]=a*h,t[5]=a*f,t[9]=-o,t[2]=A*o-m,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*f,A=c*h,m=l*f,v=l*h;t[0]=d-v*o,t[4]=-a*h,t[8]=m+A*o,t[1]=A+m*o,t[5]=a*f,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*f,A=a*h,m=o*f,v=o*h;t[0]=c*f,t[4]=m*l-A,t[8]=d*l+v,t[1]=c*h,t[5]=v*l+d,t[9]=A*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,A=a*l,m=o*c,v=o*l;t[0]=c*f,t[4]=v-d*h,t[8]=m*h+A,t[1]=h,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=A*h+m,t[10]=d-v*h}else if(e.order==="XZY"){const d=a*c,A=a*l,m=o*c,v=o*l;t[0]=c*f,t[4]=-h,t[8]=l*f,t[1]=d*h+v,t[5]=a*f,t[9]=A*h-m,t[2]=m*h-A,t[6]=o*f,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Of,e,Gf)}lookAt(e,t,n){const s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),Rn.crossVectors(n,Qt),Rn.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),Rn.crossVectors(n,Qt)),Rn.normalize(),ds.crossVectors(Qt,Rn),s[0]=Rn.x,s[4]=ds.x,s[8]=Qt.x,s[1]=Rn.y,s[5]=ds.y,s[9]=Qt.y,s[2]=Rn.z,s[6]=ds.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],h=n[5],d=n[9],A=n[13],m=n[2],v=n[6],p=n[10],u=n[14],M=n[3],S=n[7],E=n[11],b=n[15],C=s[0],g=s[4],w=s[8],U=s[12],R=s[1],P=s[5],Q=s[9],W=s[13],I=s[2],G=s[6],Z=s[10],O=s[14],te=s[3],z=s[7],j=s[11],$=s[15];return r[0]=a*C+o*R+c*I+l*te,r[4]=a*g+o*P+c*G+l*z,r[8]=a*w+o*Q+c*Z+l*j,r[12]=a*U+o*W+c*O+l*$,r[1]=f*C+h*R+d*I+A*te,r[5]=f*g+h*P+d*G+A*z,r[9]=f*w+h*Q+d*Z+A*j,r[13]=f*U+h*W+d*O+A*$,r[2]=m*C+v*R+p*I+u*te,r[6]=m*g+v*P+p*G+u*z,r[10]=m*w+v*Q+p*Z+u*j,r[14]=m*U+v*W+p*O+u*$,r[3]=M*C+S*R+E*I+b*te,r[7]=M*g+S*P+E*G+b*z,r[11]=M*w+S*Q+E*Z+b*j,r[15]=M*U+S*W+E*O+b*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],h=e[6],d=e[10],A=e[14],m=e[3],v=e[7],p=e[11],u=e[15],M=c*A-l*d,S=o*A-l*h,E=o*d-c*h,b=a*A-l*f,C=a*d-c*f,g=a*h-o*f;return t*(v*M-p*S+u*E)-n*(m*M-p*b+u*C)+s*(m*S-v*b+u*g)-r*(m*E-v*C+p*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return t*(a*f-o*l)-n*(r*f-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],h=e[9],d=e[10],A=e[11],m=e[12],v=e[13],p=e[14],u=e[15],M=t*o-n*a,S=t*c-s*a,E=t*l-r*a,b=n*c-s*o,C=n*l-r*o,g=s*l-r*c,w=f*v-h*m,U=f*p-d*m,R=f*u-A*m,P=h*p-d*v,Q=h*u-A*v,W=d*u-A*p,I=M*W-S*Q+E*P+b*R-C*U+g*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/I;return e[0]=(o*W-c*Q+l*P)*G,e[1]=(s*Q-n*W-r*P)*G,e[2]=(v*g-p*C+u*b)*G,e[3]=(d*C-h*g-A*b)*G,e[4]=(c*R-a*W-l*U)*G,e[5]=(t*W-s*R+r*U)*G,e[6]=(p*E-m*g-u*S)*G,e[7]=(f*g-d*E+A*S)*G,e[8]=(a*Q-o*R+l*w)*G,e[9]=(n*R-t*Q-r*w)*G,e[10]=(m*C-v*E+u*M)*G,e[11]=(h*E-f*C-A*M)*G,e[12]=(o*U-a*P-c*w)*G,e[13]=(t*P-n*U+s*w)*G,e[14]=(v*S-m*b-p*M)*G,e[15]=(f*b-h*S+d*M)*G,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,h=o+o,d=r*l,A=r*f,m=r*h,v=a*f,p=a*h,u=o*h,M=c*l,S=c*f,E=c*h,b=n.x,C=n.y,g=n.z;return s[0]=(1-(v+u))*b,s[1]=(A+E)*b,s[2]=(m-S)*b,s[3]=0,s[4]=(A-E)*C,s[5]=(1-(d+u))*C,s[6]=(p+M)*C,s[7]=0,s[8]=(m+S)*g,s[9]=(p-M)*g,s[10]=(1-(d+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=oi.set(s[0],s[1],s[2]).length();const o=oi.set(s[4],s[5],s[6]).length(),c=oi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$t.copy(this);const l=1/a,f=1/o,h=1/c;return $t.elements[0]*=l,$t.elements[1]*=l,$t.elements[2]*=l,$t.elements[4]*=f,$t.elements[5]*=f,$t.elements[6]*=f,$t.elements[8]*=h,$t.elements[9]*=h,$t.elements[10]*=h,t.setFromRotationMatrix($t),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=an,c=!1){const l=this.elements,f=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),A=(n+s)/(n-s);let m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===an)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===is)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=A,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=an,c=!1){const l=this.elements,f=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),A=-(n+s)/(n-s);let m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===an)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===is)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=A,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};er.prototype.isMatrix4=!0;let We=er;const oi=new k,$t=new We,Of=new k(0,0,0),Gf=new k(1,1,1),Rn=new k,ds=new k,Qt=new k,Bo=new We,So=new Pi;class zn{constructor(e=0,t=0,n=0,s=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],h=s[2],d=s[6],A=s[10];switch(t){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,A),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,A),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,A),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,A),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,A));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,A),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return So.setFromEuler(this),this.setFromQuaternion(So,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class Xl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hf=0;const Co=new k,li=new Pi,_n=new We,ps=new k,Ni=new k,kf=new k,Vf=new Pi,bo=new k(1,0,0),To=new k(0,1,0),yo=new k(0,0,1),Io={type:"added"},zf={type:"removed"},ci={type:"childadded",child:null},pr={type:"childremoved",child:null};class dt extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dt.DEFAULT_UP.clone();const e=new k,t=new zn,n=new Pi,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new Re}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.multiply(li),this}rotateOnWorldAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.premultiply(li),this}rotateX(e){return this.rotateOnAxis(bo,e)}rotateY(e){return this.rotateOnAxis(To,e)}rotateZ(e){return this.rotateOnAxis(yo,e)}translateOnAxis(e,t){return Co.copy(e).applyQuaternion(this.quaternion),this.position.add(Co.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bo,e)}translateY(e){return this.translateOnAxis(To,e)}translateZ(e){return this.translateOnAxis(yo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ps.copy(e):ps.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(Ni,ps,this.up):_n.lookAt(ps,Ni,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),li.setFromRotationMatrix(_n),this.quaternion.premultiply(li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Io),ci.child=e,this.dispatchEvent(ci),ci.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zf),pr.child=e,this.dispatchEvent(pr),pr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Io),ci.child=e,this.dispatchEvent(ci),ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,e,kf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,Vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),h=a(e.shapes),d=a(e.skeletons),A=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),A.length>0&&(n.animations=A),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}dt.DEFAULT_UP=new k(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ei extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wf={type:"move"};class Ar{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),u=this._getHandJoint(l,v);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=f.position.distanceTo(h.position),A=.02,m=.005;l.inputState.pinching&&d>A+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=A-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ei;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Jl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},As={h:0,s:0,l:0};function gr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ze.workingColorSpace){if(e=Ha(e,1),t=Ve(t,0,1),n=Ve(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gr(a,r,e+1/3),this.g=gr(a,r,e),this.b=gr(a,r,e-1/3)}return ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&Te("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Te("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Te("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){const n=Jl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Te("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return ze.workingToColorSpace(Ct.copy(this),e),Math.round(Ve(Ct.r*255,0,255))*65536+Math.round(Ve(Ct.g*255,0,255))*256+Math.round(Ve(Ct.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ze.workingColorSpace){ze.workingToColorSpace(Ct.copy(this),t);const n=Ct.r,s=Ct.g,r=Ct.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const f=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=f<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=ze.workingColorSpace){return ze.workingToColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=Jt){ze.workingToColorSpace(Ct.copy(this),e);const t=Ct.r,n=Ct.g,s=Ct.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(As);const n=$i(Dn.h,As.h,t),s=$i(Dn.s,As.s,t),r=$i(Dn.l,As.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new Oe;Oe.NAMES=Jl;class Yf extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const en=new k,xn=new k,mr=new k,vn=new k,fi=new k,ui=new k,Ro=new k,_r=new k,xr=new k,vr=new k,Mr=new $e,Er=new $e,wr=new $e;class sn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),en.subVectors(e,t),s.cross(en);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){en.subVectors(s,t),xn.subVectors(n,t),mr.subVectors(e,t);const a=en.dot(en),o=en.dot(xn),c=en.dot(mr),l=xn.dot(xn),f=xn.dot(mr),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,A=(l*c-o*f)*d,m=(a*f-o*c)*d;return r.set(1-A-m,m,A)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vn.x),c.addScaledVector(a,vn.y),c.addScaledVector(o,vn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Mr.setScalar(0),Er.setScalar(0),wr.setScalar(0),Mr.fromBufferAttribute(e,t),Er.fromBufferAttribute(e,n),wr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mr,r.x),a.addScaledVector(Er,r.y),a.addScaledVector(wr,r.z),a}static isFrontFacing(e,t,n,s){return en.subVectors(n,t),xn.subVectors(e,t),en.cross(xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),en.cross(xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return sn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;fi.subVectors(s,n),ui.subVectors(r,n),_r.subVectors(e,n);const c=fi.dot(_r),l=ui.dot(_r);if(c<=0&&l<=0)return t.copy(n);xr.subVectors(e,s);const f=fi.dot(xr),h=ui.dot(xr);if(f>=0&&h<=f)return t.copy(s);const d=c*h-f*l;if(d<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),t.copy(n).addScaledVector(fi,a);vr.subVectors(e,r);const A=fi.dot(vr),m=ui.dot(vr);if(m>=0&&A<=m)return t.copy(r);const v=A*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(ui,o);const p=f*m-A*h;if(p<=0&&h-f>=0&&A-m>=0)return Ro.subVectors(r,s),o=(h-f)/(h-f+(A-m)),t.copy(s).addScaledVector(Ro,o);const u=1/(p+v+d);return a=v*u,o=d*u,t.copy(n).addScaledVector(fi,a).addScaledVector(ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Yn{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,tn):tn.fromBufferAttribute(r,a),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gs.copy(n.boundingBox)),gs.applyMatrix4(e.matrixWorld),this.union(gs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qi),ms.subVectors(this.max,Qi),hi.subVectors(e.a,Qi),di.subVectors(e.b,Qi),pi.subVectors(e.c,Qi),Pn.subVectors(di,hi),Fn.subVectors(pi,di),Zn.subVectors(hi,pi);let t=[0,-Pn.z,Pn.y,0,-Fn.z,Fn.y,0,-Zn.z,Zn.y,Pn.z,0,-Pn.x,Fn.z,0,-Fn.x,Zn.z,0,-Zn.x,-Pn.y,Pn.x,0,-Fn.y,Fn.x,0,-Zn.y,Zn.x,0];return!Br(t,hi,di,pi,ms)||(t=[1,0,0,0,1,0,0,0,1],!Br(t,hi,di,pi,ms))?!1:(_s.crossVectors(Pn,Fn),t=[_s.x,_s.y,_s.z],Br(t,hi,di,pi,ms))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Mn=[new k,new k,new k,new k,new k,new k,new k,new k],tn=new k,gs=new Yn,hi=new k,di=new k,pi=new k,Pn=new k,Fn=new k,Zn=new k,Qi=new k,ms=new k,_s=new k,qn=new k;function Br(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qn.fromArray(i,r);const o=s.x*Math.abs(qn.x)+s.y*Math.abs(qn.y)+s.z*Math.abs(qn.z),c=e.dot(qn),l=t.dot(qn),f=n.dot(qn);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}const ft=new k,xs=new Ye;let Xf=0;class dn extends ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=df,this.updateRanges=[],this.gpuType=Kt,this.version=0,this._normalizationScale=e!==void 0?ka(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xs.fromBufferAttribute(this,t),xs.applyMatrix3(e),this.setXY(t,xs.x,xs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wl(e,this.array)}}class za extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Kl extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Zt extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Jf=new Yn,Oi=new k,Sr=new k;class ri{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Jf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oi.subVectors(e,this.center);const t=Oi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Oi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oi.copy(e.center).add(Sr)),this.expandByPoint(Oi.copy(e.center).sub(Sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Kf=0;const Yt=new We,Cr=new dt,Ai=new k,Ot=new Yn,Gi=new Yn,xt=new k;class Tn extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pf(e)?Kl:za)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Re().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yt.makeRotationFromQuaternion(e),this.applyMatrix4(Yt),this}rotateX(e){return Yt.makeRotationX(e),this.applyMatrix4(Yt),this}rotateY(e){return Yt.makeRotationY(e),this.applyMatrix4(Yt),this}rotateZ(e){return Yt.makeRotationZ(e),this.applyMatrix4(Yt),this}translate(e,t,n){return Yt.makeTranslation(e,t,n),this.applyMatrix4(Yt),this}scale(e,t,n){return Yt.makeScale(e,t,n),this.applyMatrix4(Yt),this}lookAt(e){return Cr.lookAt(e),Cr.updateMatrix(),this.applyMatrix4(Cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Ot.setFromBufferAttribute(r),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Gi.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Ot.min,Gi.min),Ot.expandByPoint(xt),xt.addVectors(Ot.max,Gi.max),Ot.expandByPoint(xt)):(Ot.expandByPoint(Gi.min),Ot.expandByPoint(Gi.max))}Ot.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)xt.fromBufferAttribute(o,l),c&&(Ai.fromBufferAttribute(e,l),xt.add(Ai)),s=Math.max(s,n.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new k,c[U]=new k;const f=new k,h=new k,d=new k,A=new Ye,m=new Ye,v=new Ye,p=new k,u=new k;function M(U,R,P){l[U]=l[R]=l[P]=1,f.fromBufferAttribute(n,U),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,P),A.fromBufferAttribute(r,U),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,P),h.sub(f),d.sub(f),m.sub(A),v.sub(A);const Q=1/(m.x*v.y-v.x*m.y);isFinite(Q)&&(p.copy(h).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(Q),u.copy(d).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(Q),o[U].add(p),o[R].add(p),o[P].add(p),c[U].add(u),c[R].add(u),c[P].add(u))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,R=S.length;U<R;++U){const P=S[U],Q=P.start,W=P.count;for(let I=Q,G=Q+W;I<G;I+=3)M(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const E=new k,b=new k,C=new k,g=new k;function w(U){C.fromBufferAttribute(s,U),g.copy(C);const R=o[U];E.copy(R),E.sub(C.multiplyScalar(C.dot(R))).normalize(),b.crossVectors(g,R);const Q=b.dot(c[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,Q)}for(let U=0,R=n.count;U<R;++U)l[U]&&w(U);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,A=n.count;d<A;d++)n.setXYZ(d,0,0,0);const s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,f=new k,h=new k;if(e)for(let d=0,A=e.count;d<A;d+=3){const m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(f),c.add(f),l.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,A=t.count;d<A;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,c){const l=o.array,f=o.itemSize,h=o.normalized,d=new l.constructor(c.length*f);let A=0,m=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?A=c[v]*o.data.stride+o.offset:A=c[v]*f;for(let u=0;u<f;u++)d[m++]=l[A++]}return new dn(d,f,h)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tn,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let f=0,h=l.length;f<h;f++){const d=l[f],A=e(d,n);c.push(A)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let h=0,d=l.length;h<d;h++){const A=l[h];f.push(A.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(t))}const r=e.morphAttributes;for(const l in r){const f=[],h=r[l];for(let d=0,A=h.length;d<A;d++)f.push(h[d].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,f=a.length;l<f;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const br=new k,Zf=new k,qf=new Re;class Nn{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=br.subVectors(n,t).cross(Zf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(br),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qf.getNormalMatrix(e),s=this.coplanarPoint(br).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let jf=0;class os extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=si(),this.name="",this.type="Material",this.blending=Si,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=Bl,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Te(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Te(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const En=new k,Tr=new k,vs=new k,Ms=new k;class Zl{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Tr.copy(e).add(t).multiplyScalar(.5),vs.copy(t).sub(e).normalize(),Ms.copy(this.origin).sub(Tr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(vs),o=Ms.dot(this.direction),c=-Ms.dot(vs),l=Ms.lengthSq(),f=Math.abs(1-a*a);let h,d,A,m;if(f>0)if(h=a*c-o,d=a*o-c,m=r*f,h>=0)if(d>=-m)if(d<=m){const v=1/f;h*=v,d*=v,A=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),A=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),A=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),A=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),A=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),A=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),A=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Tr).addScaledVector(vs,d),A}intersectSphere(e,t){if(e.radius<0)return null;En.subVectors(e.center,this.origin);const n=En.dot(this.direction),s=En.dot(En)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,h=e.x-a.x,d=e.y-a.y,A=e.z-a.z,m=t.x-a.x,v=t.y-a.y,p=t.z-a.z,u=n.x-a.x,M=n.y-a.y,S=n.z-a.z,E=Math.abs(c),b=Math.abs(l),C=Math.abs(f);let g,w,U,R,P,Q,W,I,G,Z,O,te;if(E>=b&&E>=C?(U=c,Q=h,G=m,te=u,c>=0?(g=l,w=f,R=d,P=A,W=v,I=p,Z=M,O=S):(g=f,w=l,R=A,P=d,W=p,I=v,Z=S,O=M)):b>=C?(U=l,Q=d,G=v,te=M,l>=0?(g=f,w=c,R=A,P=h,W=p,I=m,Z=S,O=u):(g=c,w=f,R=h,P=A,W=m,I=p,Z=u,O=S)):(U=f,Q=A,G=p,te=S,f>=0?(g=c,w=l,R=h,P=d,W=m,I=v,Z=u,O=M):(g=l,w=c,R=d,P=h,W=v,I=m,Z=M,O=u)),U===0)return null;const z=g/U,j=w/U,$=1/U,Ee=R-z*Q,De=P-j*Q,J=W-z*G,pe=I-j*G,_e=Z-z*te,Ce=O-j*te,Ae=_e*pe-Ce*J,Fe=Ee*Ce-De*_e,lt=J*De-pe*Ee;if(s){if(Ae<0||Fe<0||lt<0)return null}else if((Ae<0||Fe<0||lt<0)&&(Ae>0||Fe>0||lt>0))return null;const ye=Ae+Fe+lt;if(ye===0)return null;const Ze=$*(Ae*Q+Fe*G+lt*te);return(ye>0?Ze<0:Ze>0)?null:this.at(Ze/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ql extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Do=new We,jn=new Zl,Es=new ri,Po=new k,ws=new k,Bs=new k,Ss=new k,yr=new k,Cs=new k,Fo=new k,bs=new k;class Nt extends dt{constructor(e=new Tn,t=new ql){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Cs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=o[c],h=r[c];f!==0&&(yr.fromBufferAttribute(h,e),a?Cs.addScaledVector(yr,f):Cs.addScaledVector(yr.sub(t),f))}t.add(Cs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(r),jn.copy(e.ray).recast(e.near),!(Es.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Es,Po)===null||jn.origin.distanceToSquared(Po)>(e.far-e.near)**2))&&(Do.copy(r).invert(),jn.copy(e.ray).applyMatrix4(Do),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,jn)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,A=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const p=d[m],u=a[p.materialIndex],M=Math.max(p.start,A.start),S=Math.min(o.count,Math.min(p.start+p.count,A.start+A.count));for(let E=M,b=S;E<b;E+=3){const C=o.getX(E),g=o.getX(E+1),w=o.getX(E+2);s=Ts(this,u,e,n,l,f,h,C,g,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,A.start),v=Math.min(o.count,A.start+A.count);for(let p=m,u=v;p<u;p+=3){const M=o.getX(p),S=o.getX(p+1),E=o.getX(p+2);s=Ts(this,a,e,n,l,f,h,M,S,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const p=d[m],u=a[p.materialIndex],M=Math.max(p.start,A.start),S=Math.min(c.count,Math.min(p.start+p.count,A.start+A.count));for(let E=M,b=S;E<b;E+=3){const C=E,g=E+1,w=E+2;s=Ts(this,u,e,n,l,f,h,C,g,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,A.start),v=Math.min(c.count,A.start+A.count);for(let p=m,u=v;p<u;p+=3){const M=p,S=p+1,E=p+2;s=Ts(this,a,e,n,l,f,h,M,S,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function $f(i,e,t,n,s,r,a,o){let c;if(e.side===Lt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ei,o),c===null)return null;bs.copy(o),bs.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(bs);return l<t.near||l>t.far?null:{distance:l,point:bs.clone(),object:i}}function Ts(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ws),i.getVertexPosition(c,Bs),i.getVertexPosition(l,Ss);const f=$f(i,e,t,n,ws,Bs,Ss,Fo);if(f){const h=new k;sn.getBarycoord(Fo,ws,Bs,Ss,h),s&&(f.uv=sn.getInterpolatedAttribute(s,o,c,l,h,new Ye)),r&&(f.uv1=sn.getInterpolatedAttribute(r,o,c,l,h,new Ye)),a&&(f.normal=sn.getInterpolatedAttribute(a,o,c,l,h,new k),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new k,materialIndex:0};sn.getNormal(ws,Bs,Ss,d.normal),f.face=d,f.barycoord=h}return f}const Hi=new $e,Uo=new $e,Lo=new $e,eu=new $e,No=new We,ys=new k,Ir=new ri,Qo=new We,Rr=new Zl;class tu extends Nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=go,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ys),this.boundingBox.expandByPoint(ys)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ys),this.boundingSphere.expandByPoint(ys)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(s),e.ray.intersectsSphere(Ir)!==!1&&(Qo.copy(s).invert(),Rr.copy(e.ray).applyMatrix4(Qo),!(this.boundingBox!==null&&Rr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rr)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new $e,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===go?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Te("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Uo.fromBufferAttribute(s.attributes.skinIndex,e),Lo.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Hi.copy(t),t.set(0,0,0,0)):(Hi.set(t.x,t.y,t.z,1),t.set(0,0,0)),Hi.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Lo.getComponent(r);if(a!==0){const o=Uo.getComponent(r);No.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(eu.copy(Hi).applyMatrix4(No),a)}}return t.isVector4&&(t.w=Hi.w),t.applyMatrix4(this.bindMatrixInverse)}}class jl extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Wa extends Rt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Et,f=Et,h,d){super(null,a,o,c,l,f,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Oo=new We,nu=new We;class Ya{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Te("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:nu;Oo.multiplyMatrices(o,t[r]),Oo.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ya(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Wa(t,e,e,rn,Kt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Te("Skeleton: No bone found with UUID:",r),a=new jl),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Go extends dn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const gi=new We,Ho=new We,Is=[],ko=new Yn,iu=new We,ki=new Nt,Vi=new ri;class $l extends Nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Go(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,iu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gi),ko.copy(e.boundingBox).applyMatrix4(gi),this.boundingBox.union(ko)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gi),Vi.copy(e.boundingSphere).applyMatrix4(gi),this.boundingSphere.union(Vi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ki.geometry=this.geometry,ki.material=this.material,ki.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vi.copy(this.boundingSphere),Vi.applyMatrix4(n),e.ray.intersectsSphere(Vi)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gi),Ho.multiplyMatrices(n,gi),ki.matrixWorld=Ho,ki.raycast(e,Is);for(let a=0,o=Is.length;a<o;a++){const c=Is[a];c.instanceId=r,c.object=this,t.push(c)}Is.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(s*this.count),s,this.count,Na,Kt));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $n=new ri,su=new Ye(.5,.5),Rs=new k;class rs{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=an,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],h=r[5],d=r[6],A=r[7],m=r[8],v=r[9],p=r[10],u=r[11],M=r[12],S=r[13],E=r[14],b=r[15];if(s[0].setComponents(l-a,A-f,u-m,b-M).normalize(),s[1].setComponents(l+a,A+f,u+m,b+M).normalize(),s[2].setComponents(l+o,A+h,u+v,b+S).normalize(),s[3].setComponents(l-o,A-h,u-v,b-S).normalize(),n)s[4].setComponents(c,d,p,E).normalize(),s[5].setComponents(l-c,A-d,u-p,b-E).normalize();else if(s[4].setComponents(l-c,A-d,u-p,b-E).normalize(),t===an)s[5].setComponents(l+c,A+d,u+p,b+E).normalize();else if(t===is)s[5].setComponents(c,d,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(e){$n.center.set(0,0,0);const t=su.distanceTo(e.center);return $n.radius=.7071067811865476+t,$n.applyMatrix4(e.matrixWorld),this.intersectsSphere($n)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Rs.x=s.normal.x>0?e.max.x:e.min.x,Rs.y=s.normal.y>0?e.max.y:e.min.y,Rs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Vo=new We;class Xa{constructor(){this.coordinateSystem=an,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Vo.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(Vo,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Xa().copy(this)}}class ec extends Rt{constructor(e=[],t=Ti,n,s,r,a,o,c,l,f){super(e,t,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ii extends Rt{constructor(e,t,n=pn,s,r,a,o=Et,c=Et,l,f=Vn,h=1){if(f!==Vn&&f!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Va(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class tc extends Ii{constructor(e,t=pn,n=Ti,s,r,a=Et,o=Et,c,l=Vn){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class nc extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ls extends Tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],f=[],h=[];let d=0,A=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(h,2));function m(v,p,u,M,S,E,b,C,g,w,U){const R=E/g,P=b/w,Q=E/2,W=b/2,I=C/2,G=g+1,Z=w+1;let O=0,te=0;const z=new k;for(let j=0;j<Z;j++){const $=j*P-W;for(let Ee=0;Ee<G;Ee++){const De=Ee*R-Q;z[v]=De*M,z[p]=$*S,z[u]=I,l.push(z.x,z.y,z.z),z[v]=0,z[p]=0,z[u]=C>0?1:-1,f.push(z.x,z.y,z.z),h.push(Ee/g),h.push(1-j/w),O+=1}}for(let j=0;j<w;j++)for(let $=0;$<g;$++){const Ee=d+$+G*j,De=d+$+G*(j+1),J=d+($+1)+G*(j+1),pe=d+($+1)+G*j;c.push(Ee,De,pe),c.push(De,J,pe),te+=6}o.addGroup(A,te,U),A+=te,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Fi extends Tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,h=e/o,d=t/c,A=[],m=[],v=[],p=[];for(let u=0;u<f;u++){const M=u*d-a;for(let S=0;S<l;S++){const E=S*h-r;m.push(E,-M,0),v.push(0,0,1),p.push(S/o),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let M=0;M<o;M++){const S=M+l*u,E=M+l*(u+1),b=M+1+l*(u+1),C=M+1+l*u;A.push(S,E,C),A.push(E,b,C)}this.setIndex(A),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ri(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(zo(s))s.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zo(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function It(i){const e={};for(let t=0;t<i.length;t++){const n=Ri(i[t]);for(const s in n)e[s]=n[s]}return e}function zo(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ru(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ic(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}const au={clone:Ri,merge:It};var ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wn extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ou,this.fragmentShader=lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ri(e.uniforms),this.uniformsGroups=ru(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new We().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class cu extends Wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fu extends os{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Pa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class uu extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hu extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class sc extends dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class du extends sc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Dr=new We,Wo=new k,Yo=new k;class pu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Ht,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Wo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wo),Yo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Dr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Dr,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===is||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Dr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ds=new k,Ps=new Pi,ln=new k;class rc extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ds,Ps,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ds,Ps,ln.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ds,Ps,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ds,Ps,ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Un=new k,Xo=new Ye,Jo=new Ye;class nn extends rc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ji*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(ji*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,Xo,Jo),t.subVectors(Jo,Xo)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ji*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ac extends rc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Au extends pu{constructor(){super(new ac(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class oc extends sc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new Au}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const mi=-90,_i=1;class Ca extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(mi,_i,e,t);s.layers=this.layers,this.add(s);const r=new nn(mi,_i,e,t);r.layers=this.layers,this.add(r);const a=new nn(mi,_i,e,t);a.layers=this.layers,this.add(a);const o=new nn(mi,_i,e,t);o.layers=this.layers,this.add(o);const c=new nn(mi,_i,e,t);c.layers=this.layers,this.add(c);const l=new nn(mi,_i,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===an)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(h,d,A),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class gu extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Ko(i,e,t,n){const s=mu(n);switch(t){case Nl:return i*e;case Na:return i*e/s.components*s.byteLength;case Qa:return i*e/s.components*s.byteLength;case ti:return i*e*2/s.components*s.byteLength;case Oa:return i*e*2/s.components*s.byteLength;case Ql:return i*e*3/s.components*s.byteLength;case rn:return i*e*4/s.components*s.byteLength;case Ga:return i*e*4/s.components*s.byteLength;case Os:case Gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hs:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zr:case jr:return Math.max(i,16)*Math.max(e,8)/4;case Kr:case qr:return Math.max(i,8)*Math.max(e,8)/2;case $r:case ea:case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case Xs:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ua:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xa:case va:case Ma:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ea:case wa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Js:case Ba:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mu(i){switch(i){case Ht:case Pl:return{byteLength:1,components:1};case ns:case Fl:case An:return{byteLength:2,components:1};case Ua:case La:return{byteLength:2,components:4};case pn:case Fa:case Kt:return{byteLength:4,components:1};case Ul:case Ll:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Da}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Da);function lc(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _u(i){const e=new WeakMap;function t(o,c){const l=o.array,f=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,f),o.onUploadCallback();let A;if(l instanceof Float32Array)A=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)A=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?A=i.HALF_FLOAT:A=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)A=i.SHORT;else if(l instanceof Uint32Array)A=i.UNSIGNED_INT;else if(l instanceof Int32Array)A=i.INT;else if(l instanceof Int8Array)A=i.BYTE;else if(l instanceof Uint8Array)A=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)A=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:A,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const f=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,f);else{h.sort((A,m)=>A.start-m.start);let d=0;for(let A=1;A<h.length;A++){const m=h[d],v=h[A];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,h[d]=v)}h.length=d+1;for(let A=0,m=h.length;A<m;A++){const v=h[A];i.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vu=`#ifdef USE_ALPHAHASH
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
#endif`,Mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Su=`#ifdef USE_AOMAP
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
#endif`,Cu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bu=`#ifdef USE_BATCHING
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
#endif`,Tu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ru=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Du=`#ifdef USE_IRIDESCENCE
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
#endif`,Pu=`#ifdef USE_BUMPMAP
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
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ku=`#define PI 3.141592653589793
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
} // validated`,Vu=`vec3 transformedNormal = objectNormal;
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
#endif`,zu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ju="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ku=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zu=`#ifdef USE_ENVMAP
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
#endif`,qu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ju=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eh=`#ifdef USE_ENVMAP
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
#endif`,th=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ih=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rh=`#ifdef USE_GRADIENTMAP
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
}`,ah=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,oh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ch=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fh=`#ifdef USE_ENVMAP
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
#endif`,uh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ph=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ah=`PhysicalMaterial material;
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
#endif`,gh=`uniform sampler2D dfgLUT;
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
}`,mh=`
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
#endif`,_h=`#if defined( RE_IndirectDiffuse )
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
#endif`,xh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ch=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Th=`#if defined( USE_POINTS_UV )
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
#endif`,yh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ih=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dh=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ph=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fh=`#ifdef USE_MORPHTARGETS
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
#endif`,Uh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hh=`#ifdef USE_NORMALMAP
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
#endif`,kh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$h=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ed=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,td=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,id=`float getShadowMask() {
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
}`,sd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rd=`#ifdef USE_SKINNING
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
#endif`,ad=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,od=`#ifdef USE_SKINNING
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
#endif`,ld=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ud=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hd=`#ifdef USE_TRANSMISSION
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
#endif`,dd=`#ifdef USE_TRANSMISSION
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
#endif`,pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ad=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,md=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _d=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xd=`uniform sampler2D t2D;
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
}`,vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Md=`uniform float backgroundBlurriness;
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
}`,Ed=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bd=`#include <common>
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
}`,Sd=`#if DEPTH_PACKING == 3200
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
}`,Cd=`#define DISTANCE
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
}`,bd=`#define DISTANCE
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
}`,Td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Id=`uniform float scale;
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
}`,Rd=`uniform vec3 diffuse;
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
}`,Dd=`#include <common>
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
}`,Pd=`uniform vec3 diffuse;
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
}`,Fd=`#define LAMBERT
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
}`,Ud=`#define LAMBERT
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
}`,Ld=`#define MATCAP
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
}`,Nd=`#define MATCAP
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
}`,Qd=`#define NORMAL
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
}`,Od=`#define NORMAL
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
}`,Gd=`#define PHONG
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
}`,Hd=`#define PHONG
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
}`,kd=`#define STANDARD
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
}`,Vd=`#define STANDARD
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
}`,zd=`#define TOON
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
}`,Wd=`#define TOON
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
}`,Yd=`uniform float size;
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
}`,Xd=`uniform vec3 diffuse;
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
}`,Jd=`#include <common>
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
}`,Kd=`uniform vec3 color;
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
}`,Zd=`uniform float rotation;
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
}`,qd=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:xu,alphahash_pars_fragment:vu,alphamap_fragment:Mu,alphamap_pars_fragment:Eu,alphatest_fragment:wu,alphatest_pars_fragment:Bu,aomap_fragment:Su,aomap_pars_fragment:Cu,batching_pars_vertex:bu,batching_vertex:Tu,begin_vertex:yu,beginnormal_vertex:Iu,bsdfs:Ru,iridescence_fragment:Du,bumpmap_pars_fragment:Pu,clipping_planes_fragment:Fu,clipping_planes_pars_fragment:Uu,clipping_planes_pars_vertex:Lu,clipping_planes_vertex:Nu,color_fragment:Qu,color_pars_fragment:Ou,color_pars_vertex:Gu,color_vertex:Hu,common:ku,defaultnormal_vertex:Vu,displacementmap_pars_vertex:zu,displacementmap_vertex:Wu,emissivemap_fragment:Yu,emissivemap_pars_fragment:Xu,colorspace_fragment:Ju,colorspace_pars_fragment:Ku,envmap_fragment:Zu,envmap_common_pars_fragment:qu,envmap_pars_fragment:ju,envmap_pars_vertex:$u,envmap_physical_pars_fragment:fh,envmap_vertex:eh,fog_vertex:th,fog_pars_vertex:nh,fog_fragment:ih,fog_pars_fragment:sh,gradientmap_pars_fragment:rh,lightmap_pars_fragment:ah,lights_lambert_fragment:oh,lights_lambert_pars_fragment:lh,lights_pars_begin:ch,lights_toon_fragment:uh,lights_toon_pars_fragment:hh,lights_phong_fragment:dh,lights_phong_pars_fragment:ph,lights_physical_fragment:Ah,lights_physical_pars_fragment:gh,lights_fragment_begin:mh,lights_fragment_maps:_h,lights_fragment_end:xh,lightprobes_pars_fragment:vh,logdepthbuf_fragment:Mh,logdepthbuf_pars_fragment:Eh,logdepthbuf_pars_vertex:wh,logdepthbuf_vertex:Bh,map_fragment:Sh,map_pars_fragment:Ch,map_particle_fragment:bh,map_particle_pars_fragment:Th,metalnessmap_fragment:yh,metalnessmap_pars_fragment:Ih,morphinstance_vertex:Rh,morphcolor_vertex:Dh,morphnormal_vertex:Ph,morphtarget_pars_vertex:Fh,morphtarget_vertex:Uh,normal_fragment_begin:Lh,normal_fragment_maps:Nh,normal_pars_fragment:Qh,normal_pars_vertex:Oh,normal_vertex:Gh,normalmap_pars_fragment:Hh,clearcoat_normal_fragment_begin:kh,clearcoat_normal_fragment_maps:Vh,clearcoat_pars_fragment:zh,iridescence_pars_fragment:Wh,opaque_fragment:Yh,packing:Xh,premultiplied_alpha_fragment:Jh,project_vertex:Kh,dithering_fragment:Zh,dithering_pars_fragment:qh,roughnessmap_fragment:jh,roughnessmap_pars_fragment:$h,shadowmap_pars_fragment:ed,shadowmap_pars_vertex:td,shadowmap_vertex:nd,shadowmask_pars_fragment:id,skinbase_vertex:sd,skinning_pars_vertex:rd,skinning_vertex:ad,skinnormal_vertex:od,specularmap_fragment:ld,specularmap_pars_fragment:cd,tonemapping_fragment:fd,tonemapping_pars_fragment:ud,transmission_fragment:hd,transmission_pars_fragment:dd,uv_pars_fragment:pd,uv_pars_vertex:Ad,uv_vertex:gd,worldpos_vertex:md,background_vert:_d,background_frag:xd,backgroundCube_vert:vd,backgroundCube_frag:Md,cube_vert:Ed,cube_frag:wd,depth_vert:Bd,depth_frag:Sd,distance_vert:Cd,distance_frag:bd,equirect_vert:Td,equirect_frag:yd,linedashed_vert:Id,linedashed_frag:Rd,meshbasic_vert:Dd,meshbasic_frag:Pd,meshlambert_vert:Fd,meshlambert_frag:Ud,meshmatcap_vert:Ld,meshmatcap_frag:Nd,meshnormal_vert:Qd,meshnormal_frag:Od,meshphong_vert:Gd,meshphong_frag:Hd,meshphysical_vert:kd,meshphysical_frag:Vd,meshtoon_vert:zd,meshtoon_frag:Wd,points_vert:Yd,points_frag:Xd,shadow_vert:Jd,shadow_frag:Kd,sprite_vert:Zd,sprite_frag:qd},de={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},fn={basic:{uniforms:It([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:It([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:It([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:It([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:It([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:It([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:It([de.points,de.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:It([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:It([de.common,de.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:It([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:It([de.sprite,de.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:It([de.common,de.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:It([de.lights,de.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};fn.physical={uniforms:It([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const Fs={r:0,b:0,g:0},jd=new We,cc=new Re;cc.set(-1,0,0,0,1,0,0,0,1);function $d(i,e,t,n,s,r){const a=new Oe(0);let o=s===!0?0:1,c,l,f=null,h=0,d=null;function A(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){const E=M.backgroundBlurriness>0;S=e.get(S,E)}return S}function m(M){let S=!1;const E=A(M);E===null?p(a,o):E&&E.isColor&&(p(E,1),S=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,S){const E=A(S);E&&E.isCubeTexture?(l===void 0&&(l=new Nt(new ls(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Ri(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,C,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jd.makeRotationFromEuler(S.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cc),l.material.toneMapped=ze.getTransfer(E.colorSpace)!==je,(f!==E||h!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=E,h=E.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Nt(new Fi(2,2),new Wn({name:"BackgroundMaterial",uniforms:Ri(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ze.getTransfer(E.colorSpace)!==je,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||h!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=E,h=E.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,S){M.getRGB(Fs,ic(i)),t.buffers.color.setClear(Fs.r,Fs.g,Fs.b,S,r)}function u(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:m,addToRenderList:v,dispose:u}}function ep(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(P,Q,W,I,G){let Z=!1;const O=h(P,I,W,Q);r!==O&&(r=O,l(r.object)),Z=A(P,I,W,G),Z&&m(P,I,W,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,E(P,Q,W,I),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function f(P){return i.deleteVertexArray(P)}function h(P,Q,W,I){const G=I.wireframe===!0;let Z=n[Q.id];Z===void 0&&(Z={},n[Q.id]=Z);const O=P.isInstancedMesh===!0?P.id:0;let te=Z[O];te===void 0&&(te={},Z[O]=te);let z=te[W.id];z===void 0&&(z={},te[W.id]=z);let j=z[G];return j===void 0&&(j=d(c()),z[G]=j),j}function d(P){const Q=[],W=[],I=[];for(let G=0;G<t;G++)Q[G]=0,W[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:W,attributeDivisors:I,object:P,attributes:{},index:null}}function A(P,Q,W,I){const G=r.attributes,Z=Q.attributes;let O=0;const te=W.getAttributes();for(const z in te)if(te[z].location>=0){const $=G[z];let Ee=Z[z];if(Ee===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(Ee=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(Ee=P.instanceColor)),$===void 0||$.attribute!==Ee||Ee&&$.data!==Ee.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function m(P,Q,W,I){const G={},Z=Q.attributes;let O=0;const te=W.getAttributes();for(const z in te)if(te[z].location>=0){let $=Z[z];$===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&($=P.instanceColor));const Ee={};Ee.attribute=$,$&&$.data&&(Ee.data=$.data),G[z]=Ee,O++}r.attributes=G,r.attributesNum=O,r.index=I}function v(){const P=r.newAttributes;for(let Q=0,W=P.length;Q<W;Q++)P[Q]=0}function p(P){u(P,0)}function u(P,Q){const W=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;W[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),G[P]!==Q&&(i.vertexAttribDivisor(P,Q),G[P]=Q)}function M(){const P=r.newAttributes,Q=r.enabledAttributes;for(let W=0,I=Q.length;W<I;W++)Q[W]!==P[W]&&(i.disableVertexAttribArray(W),Q[W]=0)}function S(P,Q,W,I,G,Z,O){O===!0?i.vertexAttribIPointer(P,Q,W,G,Z):i.vertexAttribPointer(P,Q,W,I,G,Z)}function E(P,Q,W,I){v();const G=I.attributes,Z=W.getAttributes(),O=Q.defaultAttributeValues;for(const te in Z){const z=Z[te];if(z.location>=0){let j=G[te];if(j===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){const $=j.normalized,Ee=j.itemSize,De=e.get(j);if(De===void 0)continue;const J=De.buffer,pe=De.type,_e=De.bytesPerElement,Ce=pe===i.INT||pe===i.UNSIGNED_INT||j.gpuType===Fa;if(j.isInterleavedBufferAttribute){const Ae=j.data,Fe=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,lt=j.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let ye=0;ye<z.locationSize;ye++)u(z.location+ye,Ae.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let ye=0;ye<z.locationSize;ye++)p(z.location+ye);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ye=0;ye<z.locationSize;ye++)S(z.location+ye,Ee/z.locationSize,pe,$,Fe*_e,(lt+Ee/z.locationSize*ye)*_e,Ce)}else{if(j.isInstancedBufferAttribute){for(let Ae=0;Ae<z.locationSize;Ae++)u(z.location+Ae,j.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ae=0;Ae<z.locationSize;Ae++)p(z.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ae=0;Ae<z.locationSize;Ae++)S(z.location+Ae,Ee/z.locationSize,pe,$,Ee*_e,Ee/z.locationSize*Ae*_e,Ce)}}else if(O!==void 0){const $=O[te];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(z.location,$);break;case 3:i.vertexAttrib3fv(z.location,$);break;case 4:i.vertexAttrib4fv(z.location,$);break;default:i.vertexAttrib1fv(z.location,$)}}}}M()}function b(){U();for(const P in n){const Q=n[P];for(const W in Q){const I=Q[W];for(const G in I){const Z=I[G];for(const O in Z)f(Z[O].object),delete Z[O];delete I[G]}}delete n[P]}}function C(P){if(n[P.id]===void 0)return;const Q=n[P.id];for(const W in Q){const I=Q[W];for(const G in I){const Z=I[G];for(const O in Z)f(Z[O].object),delete Z[O];delete I[G]}}delete n[P.id]}function g(P){for(const Q in n){const W=n[Q];for(const I in W){const G=W[I];if(G[P.id]===void 0)continue;const Z=G[P.id];for(const O in Z)f(Z[O].object),delete Z[O];delete G[P.id]}}}function w(P){for(const Q in n){const W=n[Q],I=P.isInstancedMesh===!0?P.id:0,G=W[I];if(G!==void 0){for(const Z in G){const O=G[Z];for(const te in O)f(O[te].object),delete O[te];delete G[Z]}delete W[I],Object.keys(W).length===0&&delete n[Q]}}}function U(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:C,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function tp(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),t.update(l,n,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let d=0;for(let A=0;A<f;A++)d+=l[A];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function np(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==rn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const w=g===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Ht&&g!==Kt&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(Te("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const A=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:A,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:E,maxSamples:b,samples:C}}function ip(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Nn,o=new Re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const A=h.length!==0||d||n!==0||s;return s=d,n=h.length,A},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=f(h,d,0)},this.setState=function(h,d,A){const m=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,u=i.get(h);if(!s||m===null||m.length===0||r&&!p)r?f(null):l();else{const M=r?0:n,S=M*4;let E=u.clippingState||null;c.value=E,E=f(m,d,S,A);for(let b=0;b!==S;++b)E[b]=t[b];u.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,d,A,m){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=c.value,m!==!0||p===null){const u=A+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<u)&&(p=new Float32Array(u));for(let S=0,E=A;S!==v;++S,E+=4)a.copy(h[S]).applyMatrix4(M,o),a.normal.toArray(p,E),p[E+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}class Ja extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ec(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:Ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:Bi});r.uniforms.tEquirect.value=t;const a=new Nt(s,r),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=Ft),new Ca(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Zo=256,sp=3,rp=20,fc=256,uc=16,ap=3,op=new k,lp=new Oe;class js{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ca(1,10,null),this._boxMesh=new Nt(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=op}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,d=c.autoClearColor,A=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(lp));const p=new Ca(n,s,f);return p.position.copy(o),p.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=A,c.autoClearStencil=m,e.background=v,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$o(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zo,Vl(e))}_fromTexture(e,t){e.mapping===Ti||e.mapping===ts?this._setSize(e.image.length===0?Zo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=qo(e,!1,!1),n=Math.log2(e)-sp;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ti||e.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=$o()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cp(),this._integrationMaterial=fp());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/uc);for(let a=0;a<=n;a++){const o=js.lodToRoughness(a,n);if(a>n-ap)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(fc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=up());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function qo(i,e,t){return new Ja(i,{minFilter:Gn,generateMipmaps:e,type:An,colorSpace:Ks,depthBuffer:t})}function cs(i,e,t){return new Wn({name:i,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:Lt,blending:Bi,depthTest:!1,depthWrite:!1})}function cp(){return cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fc}u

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
	`)}function fp(){return cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uc}},`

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
	`)}function up(){return cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rp}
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
	`)}function jo(){return cs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $o(){return cs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hp(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,A=!1){return d==null?null:A?a(d):r(d)}function r(d){if(d&&d.isTexture){const A=d.mapping;if(A===ar||A===or)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const v=new Ja(m.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const A=d.mapping,m=A===ar||A===or,v=A===Ti||A===ts;if(m||v){let p=t.get(d);const u=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new js(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return m&&M&&M.height>0||v&&M&&c(M)?(n===null&&(n=new js(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function o(d,A){return A===ar?d.mapping=Ti:A===or&&(d.mapping=ts),d}function c(d){let A=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&A++;return A===m}function l(d){const A=d.target;A.removeEventListener("dispose",l);const m=e.get(A);m!==void 0&&(e.delete(A),m.dispose())}function f(d){const A=d.target;A.removeEventListener("dispose",f);const m=t.get(A);m!==void 0&&(t.delete(A),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function dp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Vs("WebGLRenderer: "+n+" extension not supported."),s}}}function pp(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function f(m){const v=m.attributes;for(const p in v)e.update(v[p],i.ARRAY_BUFFER)}function h(m){const v=m.index,p=m.attributes.position;let u=0;if(p===void 0)return;const M=v!==null?v.array.length:p.array.length/3-1,S=p.count>=65535?Kl:za,E=new S(Math.ceil(M/3)*6,1),b=E.array;if(v!==null){const g=v.array;u=v.version;for(let w=0,U=0;w<M;w+=3){const R=g[w+0],P=g[w+1],Q=g[w+2];b[U++]=R,b[U++]=P,b[U++]=P,b[U++]=Q,b[U++]=Q,b[U++]=R}}else{u=p.version;for(let g=0,w=0;g<M;g+=3){const U=g+0,R=g+1,P=g+2;b[w++]=U,b[w++]=R,b[w++]=R,b[w++]=P,b[w++]=P,b[w++]=U}}E.version=u;const C=r.get(m);C&&e.remove(C),r.set(m,E)}function d(m){const v=r.get(m);if(v){const p=m.index;p!==null&&v.version<p.version&&h(m)}else h(m);return r.get(m)}function A(){for(const m in s){const v=s[m].deref();v!==void 0&&c(v)}}return{get:l,update:f,getWireframeAttribute:d,dispose:A}}function Ap(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,A){A!==0&&(i.drawElementsInstanced(n,d,r,h*a,A),t.update(d,n,A))}function f(h,d,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,A);let v=0;for(let p=0;p<A;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function gp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function mp(i,e,t){const n=new WeakMap,s=new $e;function r(a,o,c){const l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let R=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var A=R;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let E=0;m===!0&&(E=1),v===!0&&(E=2),p===!0&&(E=3);let b=o.attributes.position.count*E,C=1;b>e.maxTextureSize&&(C=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const g=new Float32Array(b*C*4*h),w=new Yl(g,b,C,h);w.type=Kt,w.needsUpdate=!0;const U=E*4;for(let P=0;P<h;P++){const Q=u[P],W=M[P],I=S[P],G=b*C*4*P;for(let Z=0;Z<Q.count;Z++){const O=Z*U;m===!0&&(s.fromBufferAttribute(Q,Z),g[G+O+0]=s.x,g[G+O+1]=s.y,g[G+O+2]=s.z,g[G+O+3]=0),v===!0&&(s.fromBufferAttribute(W,Z),g[G+O+4]=s.x,g[G+O+5]=s.y,g[G+O+6]=s.z,g[G+O+7]=0),p===!0&&(s.fromBufferAttribute(I,Z),g[G+O+8]=s.x,g[G+O+9]=s.y,g[G+O+10]=s.z,g[G+O+11]=I.itemSize===4?s.w:1)}}d={count:h,texture:w,size:new Ye(b,C)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let p=0;p<l.length;p++)m+=l[p];const v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _p(i,e,t,n,s){let r=new WeakMap;function a(l){const f=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){const A=l.skeleton;r.get(A)!==f&&(A.update(),r.set(A,f))}return d}function o(){r=new WeakMap}function c(l){const f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}const xp={[Sl]:"LINEAR_TONE_MAPPING",[Cl]:"REINHARD_TONE_MAPPING",[bl]:"CINEON_TONE_MAPPING",[Tl]:"ACES_FILMIC_TONE_MAPPING",[Il]:"AGX_TONE_MAPPING",[Rl]:"NEUTRAL_TONE_MAPPING",[yl]:"CUSTOM_TONE_MAPPING"};function vp(i,e,t,n,s,r){const a=new hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const f=new Tn;f.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Zt([0,2,0,0,2,0],2));const h=new cu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Nt(f,h),A=new ac(-1,1,1,-1,0,1);let m=null,v=null,p=!1,u,M=null,S=[],E=!1;this.setSize=function(b,C){a.setSize(b,C),o!==null&&o.setSize(b,C),c!==null&&c.setSize(b,C);for(let g=0;g<S.length;g++){const w=S[g];w.setSize&&w.setSize(b,C)}},this.setEffects=function(b){S=b,E=S.length>0&&S[0].isRenderPass===!0;const C=a.width,g=a.height;S.length>0&&o===null&&(o=new hn(C,g,{type:An,depthBuffer:!1,stencilBuffer:!1}),c=new hn(C,g,{type:An,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&S.some(U=>U.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Ii(C,g),r===!0&&(l.format=Hn,l.type=yi)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let U=0;U<S.length;U++){const R=S[U];R.setSize&&R.setSize(C,g),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(b,C){if(p||b.toneMapping===Cn&&S.length===0)return!1;if(M=C,C!==null){const g=C.width,w=C.height;(a.width!==g||a.height!==w)&&this.setSize(g,w)}return E===!1&&b.setRenderTarget(a),u=b.toneMapping,b.toneMapping=Cn,!0},this.hasRenderPass=function(){return E},this.end=function(b,C){b.toneMapping=u,p=!0;let g=a,w=o;for(let U=0;U<S.length;U++){const R=S[U];R.enabled!==!1&&(R.render(b,w,g,C),R.needsSwap!==!1&&(g=w,w=w===o?c:o))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,h.defines={},ze.getTransfer(m)===je&&(h.defines.SRGB_TRANSFER="");const U=xp[v];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,b.setRenderTarget(M),b.render(d,A),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}const hc=new Rt,dc=new Ii(1,1),pc=new tc(1),Ac=new Yl,gc=new Qf,mc=new ec,el=[],tl=[],nl=new Float32Array(16),il=new Float32Array(9),sl=new Float32Array(4);function Ui(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=el[s];if(r===void 0&&(r=new Float32Array(s),el[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nr(i,e){let t=tl[e];t===void 0&&(t=new Int32Array(e),tl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ep(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function wp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function Bp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function Sp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(pt(t,n))return;sl.set(n),i.uniformMatrix2fv(this.addr,!1,sl),At(t,n)}}function Cp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(pt(t,n))return;il.set(n),i.uniformMatrix3fv(this.addr,!1,il),At(t,n)}}function bp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(pt(t,n))return;nl.set(n),i.uniformMatrix4fv(this.addr,!1,nl),At(t,n)}}function Tp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function Ip(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function Rp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function Dp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function Fp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function Up(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function ir(i){return i.version===0&&(i.compareFunction=Hl,i.needsUpdate=!0),i}function Lp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ir(dc):r=hc,t.setTexture2D(e||r,s)}function Np(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gc,s)}function Qp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ir(pc):r=mc,t.setTextureCube(e||r,s)}function Op(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ac,s)}function Gp(i){switch(i){case 5126:return Mp;case 35664:return Ep;case 35665:return wp;case 35666:return Bp;case 35674:return Sp;case 35675:return Cp;case 35676:return bp;case 5124:case 35670:return Tp;case 35667:case 35671:return yp;case 35668:case 35672:return Ip;case 35669:case 35673:return Rp;case 5125:return Dp;case 36294:return Pp;case 36295:return Fp;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Lp;case 35679:case 36299:case 36307:return Np;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return Op}}function Hp(i,e){i.uniform1fv(this.addr,e)}function kp(i,e){const t=Ui(e,this.size,2);i.uniform2fv(this.addr,t)}function Vp(i,e){const t=Ui(e,this.size,3);i.uniform3fv(this.addr,t)}function zp(i,e){const t=Ui(e,this.size,4);i.uniform4fv(this.addr,t)}function Wp(i,e){const t=Ui(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yp(i,e){const t=Ui(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xp(i,e){const t=Ui(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jp(i,e){i.uniform1iv(this.addr,e)}function Kp(i,e){i.uniform2iv(this.addr,e)}function Zp(i,e){i.uniform3iv(this.addr,e)}function qp(i,e){i.uniform4iv(this.addr,e)}function jp(i,e){i.uniform1uiv(this.addr,e)}function $p(i,e){i.uniform2uiv(this.addr,e)}function eA(i,e){i.uniform3uiv(this.addr,e)}function tA(i,e){i.uniform4uiv(this.addr,e)}function nA(i,e,t){const n=this.cache,s=e.length,r=nr(t,s);pt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ir(dc):a=hc;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function iA(i,e,t){const n=this.cache,s=e.length,r=nr(t,s);pt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gc,r[a])}function sA(i,e,t){const n=this.cache,s=e.length,r=nr(t,s);pt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ir(pc):a=mc;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function rA(i,e,t){const n=this.cache,s=e.length,r=nr(t,s);pt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ac,r[a])}function aA(i){switch(i){case 5126:return Hp;case 35664:return kp;case 35665:return Vp;case 35666:return zp;case 35674:return Wp;case 35675:return Yp;case 35676:return Xp;case 5124:case 35670:return Jp;case 35667:case 35671:return Kp;case 35668:case 35672:return Zp;case 35669:case 35673:return qp;case 5125:return jp;case 36294:return $p;case 36295:return eA;case 36296:return tA;case 35678:case 36198:case 36298:case 36306:case 35682:return nA;case 35679:case 36299:case 36307:return iA;case 35680:case 36300:case 36308:case 36293:return sA;case 36289:case 36303:case 36311:case 36292:return rA}}class oA{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gp(t.type)}}class lA{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aA(t.type)}}class cA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Pr=/(\w+)(\])?(\[|\.)?/g;function rl(i,e){i.seq.push(e),i.map[e.id]=e}function fA(i,e,t){const n=i.name,s=n.length;for(Pr.lastIndex=0;;){const r=Pr.exec(n),a=Pr.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){rl(t,l===void 0?new oA(o,i,e):new lA(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new cA(o),rl(t,h)),t=h}}}class zs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);fA(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function al(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const uA=37297;let hA=0;function dA(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ol=new Re;function pA(i){ze._getMatrix(ol,ze.workingColorSpace,i);const e=`mat3( ${ol.elements.map(t=>t.toFixed(4))} )`;switch(ze.getTransfer(i)){case Zs:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ll(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+dA(i.getShaderSource(e),o)}else return r}function AA(i,e){const t=pA(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const gA={[Sl]:"Linear",[Cl]:"Reinhard",[bl]:"Cineon",[Tl]:"ACESFilmic",[Il]:"AgX",[Rl]:"Neutral",[yl]:"Custom"};function mA(i,e){const t=gA[e];return t===void 0?(Te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Us=new k;function _A(){ze.getLuminanceCoefficients(Us);const i=Us.x.toFixed(4),e=Us.y.toFixed(4),t=Us.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ki).join(`
`)}function vA(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function MA(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ki(i){return i!==""}function cl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const EA=/^[ \t]*#include +<([\w\d./]+)>/gm;function ba(i){return i.replace(EA,wA)}function wA(i,e){const t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ba(t)}const BA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ul(i){return i.replace(BA,SA)}function SA(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hl(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const CA={[qi]:"SHADOWMAP_TYPE_PCF",[Ji]:"SHADOWMAP_TYPE_VSM"};function bA(i){return CA[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const TA={[ts]:"ENVMAP_MODE_REFRACTION"};function yA(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":TA[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const IA={[Pa]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[tf]:"ENVMAP_BLENDING_ADD"};function RA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":IA[i.combine]||"ENVMAP_BLENDING_NONE"}function DA(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=bA(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=yA(t),h=RA(t),d=xA(t),A=vA(r),m=s.createProgram();let v,p,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Ki).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Ki).join(`
`),p.length>0&&(p+=`
`)):(v=[hl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ki).join(`
`),p=[hl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Cn?mA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,AA("linearToOutputTexel",t.outputColorSpace),_A(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ki).join(`
`)),a=ba(a),a=cl(a,t),a=fl(a,t),o=ba(o),o=cl(o,t),o=fl(o,t),a=ul(a),o=ul(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===mo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=u+v+a,S=u+p+o,E=al(s,s.VERTEX_SHADER,M),b=al(s,s.FRAGMENT_SHADER,S);s.attachShader(m,E),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function C(R){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(m)||"",Q=s.getShaderInfoLog(E)||"",W=s.getShaderInfoLog(b)||"",I=P.trim(),G=Q.trim(),Z=W.trim();let O=!0,te=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,b);else{const z=ll(s,E,"vertex"),j=ll(s,b,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+z+`
`+j)}else I!==""?Te("WebGLProgram: Program Info Log:",I):(G===""||Z==="")&&(te=!1);te&&(R.diagnostics={runnable:O,programLog:I,vertexShader:{log:G,prefix:v},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(E),s.deleteShader(b),g=new zs(s,m),w=MA(s,m)}let g;this.getUniforms=function(){return g===void 0&&C(this),g};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,uA)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=b,this}let PA=0;class FA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new UA(e),t.set(e,n)),n}}class UA{constructor(e){this.id=PA++,this.code=e,this.usedTimes=0}}function LA(i){return i===ti||i===Xs||i===Js}function NA(i,e,t,n,s,r){const a=new Xl,o=new FA,c=new Set,l=[],f=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,w,U,R,P,Q){const W=R.fog,I=P.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=e.get(g.envMap||G,Z),te=d[g.type];let z=n.precision;g.precision!==null&&(z=n.getMaxPrecision(g.precision),z!==g.precision&&Te("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));const j=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=j!==void 0?j.length:0;let Ee=0;I.morphAttributes.position!==void 0&&(Ee=1),I.morphAttributes.normal!==void 0&&(Ee=2),I.morphAttributes.color!==void 0&&(Ee=3);let De,J,pe,_e;if(te){const he=fn[te];De=he.vertexShader,J=he.fragmentShader}else{De=g.vertexShader,J=g.fragmentShader;const he=o.getVertexShaderStage(g),qe=o.getFragmentShaderStage(g);o.update(g,he,qe),pe=he.id,_e=qe.id}const Ce=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Fe=P.isInstancedMesh===!0,lt=P.isBatchedMesh===!0,ye=!!g.map,Ze=!!g.matcap,et=!!O,Ge=et&&O.isPMREMTexture===!0,vt=!!g.aoMap,ut=!!g.lightMap,Dt=!!g.bumpMap&&g.wireframe===!1,at=!!g.normalMap,on=!!g.displacementMap,gt=!!g.emissiveMap,kt=!!g.metalnessMap,Vt=!!g.roughnessMap,zt=g.anisotropy>0,D=g.clearcoat>0,Wt=g.diffuseRoughness>0,st=g.dispersion>0,rt=g.retroreflectivity>0,ue=g.iridescence>0,ht=g.sheen>0,be=g.transmission>0,Ie=zt&&!!g.anisotropyMap,B=D&&!!g.clearcoatMap,_=D&&!!g.clearcoatNormalMap,L=D&&!!g.clearcoatRoughnessMap,ee=Wt&&!!g.diffuseRoughnessMap,q=ue&&!!g.iridescenceMap,se=ue&&!!g.iridescenceThicknessMap,ce=ht&&!!g.sheenColorMap,Y=ht&&!!g.sheenRoughnessMap,X=!!g.specularMap,ae=!!g.specularColorMap,T=!!g.specularIntensityMap,K=be&&!!g.transmissionMap,V=be&&!!g.thicknessMap,oe=!!g.gradientMap,ie=!!g.alphaMap,re=g.alphaTest>0,Be=!!g.alphaHash,Ne=!!g.extensions;let ne=Cn;g.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ne=i.toneMapping);const Se=Ge?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Le={shaderID:te,shaderType:g.type,shaderName:g.name,vertexShader:De,fragmentShader:J,defines:g.defines,customVertexShaderID:pe,customFragmentShaderID:_e,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:lt,batchingColor:lt&&P._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&P.instanceColor!==null,instancingMorph:Fe&&P.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ye,matcap:Ze,envMap:et,envMapMode:et&&O.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Se.length-1:null,envMapSize:Ge?Se[0].width:null,aoMap:vt,lightMap:ut,bumpMap:Dt,normalMap:at,displacementMap:on,emissiveMap:gt,normalMapObjectSpace:at&&g.normalMapType===af,normalMapTangentSpace:at&&g.normalMapType===Sa,packedNormalMap:at&&g.normalMapType===Sa&&LA(g.normalMap.format),metalnessMap:kt,roughnessMap:Vt,anisotropy:zt,anisotropyMap:Ie,clearcoat:D,clearcoatMap:B,clearcoatNormalMap:_,clearcoatRoughnessMap:L,diffuseRoughness:Wt,diffuseRoughnessMap:ee,dispersion:st,retroreflection:rt,iridescence:ue,iridescenceMap:q,iridescenceThicknessMap:se,sheen:ht,sheenColorMap:ce,sheenRoughnessMap:Y,specularMap:X,specularColorMap:ae,specularIntensityMap:T,transmission:be,transmissionMap:K,thicknessMap:V,gradientMap:oe,opaque:g.transparent===!1&&g.blending===Si&&g.alphaToCoverage===!1,alphaMap:ie,alphaTest:re,alphaHash:Be,combine:g.combine,mapUv:ye&&A(g.map.channel),aoMapUv:vt&&A(g.aoMap.channel),lightMapUv:ut&&A(g.lightMap.channel),bumpMapUv:Dt&&A(g.bumpMap.channel),normalMapUv:at&&A(g.normalMap.channel),displacementMapUv:on&&A(g.displacementMap.channel),emissiveMapUv:gt&&A(g.emissiveMap.channel),metalnessMapUv:kt&&A(g.metalnessMap.channel),roughnessMapUv:Vt&&A(g.roughnessMap.channel),anisotropyMapUv:Ie&&A(g.anisotropyMap.channel),clearcoatMapUv:B&&A(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&A(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&A(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&A(g.diffuseRoughnessMap.channel),iridescenceMapUv:q&&A(g.iridescenceMap.channel),iridescenceThicknessMapUv:se&&A(g.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&A(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&A(g.sheenRoughnessMap.channel),specularMapUv:X&&A(g.specularMap.channel),specularColorMapUv:ae&&A(g.specularColorMap.channel),specularIntensityMapUv:T&&A(g.specularIntensityMap.channel),transmissionMapUv:K&&A(g.transmissionMap.channel),thicknessMapUv:V&&A(g.thicknessMap.channel),alphaMapUv:ie&&A(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(at||zt),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(ye||ie),fog:!!W,useFog:g.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&at===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ae,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:Ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:Q.filter(he=>he.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:ye&&g.map.isVideoTexture===!0&&ze.getTransfer(g.map.colorSpace)===je,decodeVideoTextureEmissive:gt&&g.emissiveMap.isVideoTexture===!0&&ze.getTransfer(g.emissiveMap.colorSpace)===je,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===un,flipSided:g.side===Lt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ne&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&g.extensions.multiDraw===!0||lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function v(g){const w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(const U in g.defines)w.push(U),w.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(p(w,g),u(w,g),w.push(i.outputColorSpace)),w.push(g.customProgramCacheKey),w.join()}function p(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbes),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function u(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){const w=d[g.type];let U;if(w){const R=fn[w];U=au.clone(R.uniforms)}else U=g.uniforms;return U}function S(g,w){let U=f.get(w);return U!==void 0?++U.usedTimes:(U=new DA(i,w,g,s),l.push(U),f.set(w,U)),U}function E(g){if(--g.usedTimes===0){const w=l.indexOf(g);l[w]=l[l.length-1],l.pop(),f.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function C(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:M,acquireProgram:S,releaseProgram:E,releaseShaderCache:b,programs:l,dispose:C}}function QA(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function OA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let A=0;return d.isInstancedMesh&&(A+=2),d.isSkinnedMesh&&(A+=1),A}function o(d,A,m,v,p,u){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:A,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:u},i[e]=M):(M.id=d.id,M.object=d,M.geometry=A,M.material=m,M.materialVariant=a(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=p,M.group=u),e++,M}function c(d,A,m,v,p,u,M){M.reversedDepth===!0&&(p=-p);const S=o(d,A,m,v,p,u);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function l(d,A,m,v,p,u){const M=o(d,A,m,v,p,u);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function f(d,A){t.length>1&&t.sort(d||OA),n.length>1&&n.sort(A||dl),s.length>1&&s.sort(A||dl)}function h(){for(let d=e,A=i.length;d<A;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:f}}function GA(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new pl,i.set(n,[a])):s>=r.length?(a=new pl,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function HA(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Oe};break;case"SpotLight":t={position:new k,direction:new k,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function kA(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let VA=0;function zA(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function WA(i){const e=new HA,t=kA(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,r=new We,a=new We;function o(l){let f=0,h=0,d=0;for(let Q=0;Q<9;Q++)n.probe[Q].set(0,0,0);let A=0,m=0,v=0,p=0,u=0,M=0,S=0,E=0,b=0,C=0,g=0,w=0,U=0,R=0;l.sort(zA);for(let Q=0,W=l.length;Q<W;Q++){const I=l[Q],G=I.color,Z=I.intensity,O=I.distance;let te=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ti?te=I.shadow.map.texture:te=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=G.r*Z,h+=G.g*Z,d+=G.b*Z;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],Z);R++}else if(I.isSunLight){const z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,$=t.get(I);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[m]=$,n.sunShadowMap[m]=te;const Ee=j.getViewportCount();for(let De=0;De<Ee;De++)n.sunShadowMatrix[v+De]=j.getMatrix(De),n.sunShadowCascade[v+De]=j._cascadeData[De];v+=Ee,m++}n.sun[A]=z,A++}else if(I.isDirectionalLight){const z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,$=t.get(I);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=te,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=z,p++}else if(I.isSpotLight){const z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(G).multiplyScalar(Z),z.distance=O,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[M]=z;const j=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,j.updateMatrices(I),I.castShadow&&U++),n.spotLightMatrix[M]=j.matrix,I.castShadow){const $=t.get(I);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=te,g++}M++}else if(I.isRectAreaLight){const z=e.get(I);z.color.copy(G).multiplyScalar(Z),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=z,S++}else if(I.isPointLight){const z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){const j=I.shadow,$=t.get(I);$.shadowIntensity=j.intensity,$.shadowBias=j.bias,$.shadowNormalBias=j.normalBias,$.shadowRadius=j.radius,$.shadowMapSize=j.mapSize,$.shadowCameraNear=j.camera.near,$.shadowCameraFar=j.camera.far,n.pointShadow[u]=$,n.pointShadowMap[u]=te,n.pointShadowMatrix[u]=I.shadow.matrix,C++}n.point[u]=z,u++}else if(I.isHemisphereLight){const z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(Z),z.groundColor.copy(I.groundColor).multiplyScalar(Z),n.hemi[E]=z,E++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=d;const P=n.hash;(P.sunLength!==A||P.directionalLength!==p||P.pointLength!==u||P.spotLength!==M||P.rectAreaLength!==S||P.hemiLength!==E||P.numSunShadows!==m||P.numDirectionalShadows!==b||P.numPointShadows!==C||P.numSpotShadows!==g||P.numSpotMaps!==w||P.numLightProbes!==R)&&(n.sun.length=A,n.directional.length=p,n.spot.length=M,n.rectArea.length=S,n.point.length=u,n.hemi.length=E,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-U,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=R,P.sunLength=A,P.directionalLength=p,P.pointLength=u,P.spotLength=M,P.rectAreaLength=S,P.hemiLength=E,P.numSunShadows=m,P.numDirectionalShadows=b,P.numPointShadows=C,P.numSpotShadows=g,P.numSpotMaps=w,P.numLightProbes=R,n.version=VA++)}function c(l,f){let h=0,d=0,A=0,m=0,v=0,p=0;const u=f.matrixWorldInverse;for(let M=0,S=l.length;M<S;M++){const E=l[M];if(E.isSunLight){const b=n.sun[h];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(u),h++}else if(E.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),d++}else if(E.isSpotLight){const b=n.spot[m];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(u),b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),m++}else if(E.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(u),a.identity(),r.copy(E.matrixWorld),r.premultiply(u),a.extractRotation(r),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){const b=n.point[A];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(u),A++}else if(E.isHemisphereLight){const b=n.hemi[p];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(u),p++}}}return{setup:o,setupView:c,state:n}}function Al(i){const e=new WA(i),t=[],n=[],s=[];function r(h){f.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function YA(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Al(i),e.set(s,[o])):r>=a.length?(o=new Al(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const XA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JA=`uniform sampler2D shadow_pass;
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
}`,KA=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],ZA=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],gl=new We,zi=new k,Fr=new k;function qA(i,e,t){let n=new rs;const s=new Ye,r=new Ye,a=new $e,o=new uu,c=new hu,l={},f=t.maxTextureSize,h={[ei]:Lt,[Lt]:ei,[un]:un},d=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:XA,fragmentShader:JA}),A=d.clone();A.defines.HORIZONTAL_PASS=1;const m=new Tn;m.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Nt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qi;let u=this.type;this.render=function(C,g,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;this.type===Uc&&(Te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qi);const U=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(Bi),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const W=u!==this.type;W&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=C.length;I<G;I++){const Z=C[I],O=Z.shadow;if(O===void 0){Te("WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const te=O.getFrameExtents();s.multiply(te),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/te.x),s.x=r.x*te.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/te.y),s.y=r.y*te.y,O.mapSize.y=r.y));const z=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=z,O.map===null||W===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ji){if(Z.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new hn(s.x,s.y,{format:ti,type:An,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),O.map.texture.name=Z.name+".shadowMap",O.map.depthTexture=new Ii(s.x,s.y,Kt),O.map.depthTexture.name=Z.name+".shadowMapDepth",O.map.depthTexture.format=Vn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Et,O.map.depthTexture.magFilter=Et}else Z.isPointLight?(O.map=new Ja(s.x),O.map.depthTexture=new tc(s.x,pn)):(O.map=new hn(s.x,s.y),O.map.depthTexture=new Ii(s.x,s.y,pn)),O.map.depthTexture.name=Z.name+".shadowMap",O.map.depthTexture.format=Vn,this.type===qi?(O.map.depthTexture.compareFunction=z?Gl:Ol,O.map.depthTexture.minFilter=Ft,O.map.depthTexture.magFilter=Ft):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Et,O.map.depthTexture.magFilter=Et);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);const j=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();Z.isPointLight!==!0&&O.updateMatrices(Z,w);const $=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let Ee=0;Ee<j;Ee++){const De=O.getCamera(Ee);if(Z.isPointLight){const J=O.camera,pe=O.matrix,_e=Z.distance||J.far;_e!==J.far&&(J.far=_e,J.updateProjectionMatrix()),zi.setFromMatrixPosition(Z.matrixWorld),J.position.copy(zi),Fr.copy(J.position),Fr.add(KA[Ee]),J.up.copy(ZA[Ee]),J.lookAt(Fr),J.updateMatrixWorld(),pe.makeTranslation(-zi.x,-zi.y,-zi.z),gl.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),O._frustum.setFromProjectionMatrix(gl,J.coordinateSystem,J.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(O.map),i.clear());const J=O.getViewport(Ee);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),Q.viewport(a)}n=O.getFrustum(Ee),E(g,w,De,Z,$,this.type)}O.isPointLightShadow!==!0&&this.type===Ji&&M(O,w),O.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(U,R,P)};function M(C,g){const w=e.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,A.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,A.needsUpdate=!0),C.mapPass===null?C.mapPass=new hn(s.x,s.y,{format:ti,type:An}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(g,null,w,d,v,null),A.uniforms.shadow_pass.value=C.mapPass.texture,A.uniforms.resolution.value.set(C.map.width,C.map.height),A.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(g,null,w,A,v,null)}function S(C,g,w,U){let R=null;const P=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)R=P;else if(R=w.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const Q=R.uuid,W=g.uuid;let I=l[Q];I===void 0&&(I={},l[Q]=I);let G=I[W];G===void 0&&(G=R.clone(),I[W]=G,g.addEventListener("dispose",b)),R=G}if(R.visible=g.visible,R.wireframe=g.wireframe,U===Ji?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:h[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const Q=i.properties.get(R);Q.light=w}return R}function E(C,g,w,U,R,P){if(C.visible===!1)return;if(C.layers.test(R)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&P===Ji)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);const I=e.update(C),G=C.material;if(Array.isArray(G)){const Z=I.groups;for(let O=0,te=Z.length;O<te;O++){const z=Z[O],j=G[z.materialIndex];if(j&&j.visible){const $=S(C,j,U,P);C.onBeforeShadow(i,C,g,w,I,$,z),i.renderBufferDirect(w,null,I,$,C,z),C.onAfterShadow(i,C,g,w,I,$,z)}}}else if(G.visible){const Z=S(C,G,U,P);C.onBeforeShadow(i,C,g,w,I,Z,null),i.renderBufferDirect(w,null,I,Z,C,null),C.onAfterShadow(i,C,g,w,I,Z,null)}}const W=C.children;for(let I=0,G=W.length;I<G;I++)E(W[I],g,w,U,R,P)}function b(C){C.target.removeEventListener("dispose",b);for(const w in l){const U=l[w],R=C.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function jA(i,e){function t(){let T=!1;const K=new $e;let V=null;const oe=new $e(0,0,0,0);return{setMask:function(ie){V!==ie&&!T&&(i.colorMask(ie,ie,ie,ie),V=ie)},setLocked:function(ie){T=ie},setClear:function(ie,re,Be,Ne,ne){ne===!0&&(ie*=Ne,re*=Ne,Be*=Ne),K.set(ie,re,Be,Ne),oe.equals(K)===!1&&(i.clearColor(ie,re,Be,Ne),oe.copy(K))},reset:function(){T=!1,V=null,oe.set(-1,0,0,0)}}}function n(){let T=!1,K=!1,V=null,oe=null,ie=null;return{setReversed:function(re){if(K!==re){const Be=e.get("EXT_clip_control");re?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),K=re;const Ne=ie;ie=null,this.setClear(Ne)}},getReversed:function(){return K},setTest:function(re){re?Ae(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(re){V!==re&&!T&&(i.depthMask(re),V=re)},setFunc:function(re){if(K&&(re=mf[re]),oe!==re){switch(re){case Gr:i.depthFunc(i.NEVER);break;case Hr:i.depthFunc(i.ALWAYS);break;case kr:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case Vr:i.depthFunc(i.EQUAL);break;case zr:i.depthFunc(i.GEQUAL);break;case Wr:i.depthFunc(i.GREATER);break;case Yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=re}},setLocked:function(re){T=re},setClear:function(re){ie!==re&&(ie=re,K&&(re=1-re),i.clearDepth(re))},reset:function(){T=!1,V=null,oe=null,ie=null,K=!1}}}function s(){let T=!1,K=null,V=null,oe=null,ie=null,re=null,Be=null,Ne=null,ne=null;return{setTest:function(Se){T||(Se?Ae(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(Se){K!==Se&&!T&&(i.stencilMask(Se),K=Se)},setFunc:function(Se,Le,he){(V!==Se||oe!==Le||ie!==he)&&(i.stencilFunc(Se,Le,he),V=Se,oe=Le,ie=he)},setOp:function(Se,Le,he){(re!==Se||Be!==Le||Ne!==he)&&(i.stencilOp(Se,Le,he),re=Se,Be=Le,Ne=he)},setLocked:function(Se){T=Se},setClear:function(Se){ne!==Se&&(i.clearStencil(Se),ne=Se)},reset:function(){T=!1,K=null,V=null,oe=null,ie=null,re=null,Be=null,Ne=null,ne=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let f={},h={},d={},A=new WeakMap,m=[],v=null,p=!1,u=null,M=null,S=null,E=null,b=null,C=null,g=null,w=new Oe(0,0,0),U=0,R=!1,P=null,Q=null,W=null,I=null,G=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,te=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=te>=1):z.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=te>=2);let j=null,$={};const Ee=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),J=new $e().fromArray(Ee),pe=new $e().fromArray(De);function _e(T,K,V,oe){const ie=new Uint8Array(4),re=i.createTexture();i.bindTexture(T,re),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<V;Be++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(K+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return re}const Ce={};Ce[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(i.DEPTH_TEST),a.setFunc(es),Dt(!1),at(ho),Ae(i.CULL_FACE),vt(Bi);function Ae(T){f[T]!==!0&&(i.enable(T),f[T]=!0)}function Fe(T){f[T]!==!1&&(i.disable(T),f[T]=!1)}function lt(T,K){return d[T]!==K?(i.bindFramebuffer(T,K),d[T]=K,T===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=K),T===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=K),!0):!1}function ye(T,K){let V=m,oe=!1;if(T){V=A.get(K),V===void 0&&(V=[],A.set(K,V));const ie=T.textures;if(V.length!==ie.length||V[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Be=ie.length;re<Be;re++)V[re]=i.COLOR_ATTACHMENT0+re;V.length=ie.length,oe=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,oe=!0);oe&&i.drawBuffers(V)}function Ze(T){return v!==T?(i.useProgram(T),v=T,!0):!1}const et={[Mi]:i.FUNC_ADD,[Nc]:i.FUNC_SUBTRACT,[Qc]:i.FUNC_REVERSE_SUBTRACT};et[Oc]=i.MIN,et[Gc]=i.MAX;const Ge={[Hc]:i.ZERO,[kc]:i.ONE,[Vc]:i.SRC_COLOR,[wl]:i.SRC_ALPHA,[Kc]:i.SRC_ALPHA_SATURATE,[Xc]:i.DST_COLOR,[Wc]:i.DST_ALPHA,[zc]:i.ONE_MINUS_SRC_COLOR,[Bl]:i.ONE_MINUS_SRC_ALPHA,[Jc]:i.ONE_MINUS_DST_COLOR,[Yc]:i.ONE_MINUS_DST_ALPHA,[Zc]:i.CONSTANT_COLOR,[qc]:i.ONE_MINUS_CONSTANT_COLOR,[jc]:i.CONSTANT_ALPHA,[$c]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(T,K,V,oe,ie,re,Be,Ne,ne,Se){if(T===Bi){p===!0&&(Fe(i.BLEND),p=!1);return}if(p===!1&&(Ae(i.BLEND),p=!0),T!==Lc){if(T!==u||Se!==R){if((M!==Mi||b!==Mi)&&(i.blendEquation(i.FUNC_ADD),M=Mi,b=Mi),Se)switch(T){case Si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Or:i.blendFunc(i.ONE,i.ONE);break;case po:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ao:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",T);break}else switch(T){case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case po:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ao:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",T);break}S=null,E=null,C=null,g=null,w.set(0,0,0),U=0,u=T,R=Se}return}ie=ie||K,re=re||V,Be=Be||oe,(K!==M||ie!==b)&&(i.blendEquationSeparate(et[K],et[ie]),M=K,b=ie),(V!==S||oe!==E||re!==C||Be!==g)&&(i.blendFuncSeparate(Ge[V],Ge[oe],Ge[re],Ge[Be]),S=V,E=oe,C=re,g=Be),(Ne.equals(w)===!1||ne!==U)&&(i.blendColor(Ne.r,Ne.g,Ne.b,ne),w.copy(Ne),U=ne),u=T,R=!1}function ut(T,K){T.side===un?Fe(i.CULL_FACE):Ae(i.CULL_FACE);let V=T.side===Lt;K&&(V=!V),Dt(V),T.blending===Si&&T.transparent===!1?vt(Bi):vt(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);const oe=T.stencilWrite;o.setTest(oe),oe&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),gt(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(T){P!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),P=T)}function at(T){T!==Pc?(Ae(i.CULL_FACE),T!==Q&&(T===ho?i.cullFace(i.BACK):T===Fc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),Q=T}function on(T){T!==W&&(O&&i.lineWidth(T),W=T)}function gt(T,K,V){T?(Ae(i.POLYGON_OFFSET_FILL),(I!==K||G!==V)&&(I=K,G=V,a.getReversed()&&(K=-K,V=-V),i.polygonOffset(K,V))):Fe(i.POLYGON_OFFSET_FILL)}function kt(T){T?Ae(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function Vt(T){T===void 0&&(T=i.TEXTURE0+Z-1),j!==T&&(i.activeTexture(T),j=T)}function zt(T,K,V){V===void 0&&(j===null?V=i.TEXTURE0+Z-1:V=j);let oe=$[V];oe===void 0&&(oe={type:void 0,texture:void 0},$[V]=oe),(oe.type!==T||oe.texture!==K)&&(j!==V&&(i.activeTexture(V),j=V),i.bindTexture(T,K||Ce[T]),oe.type=T,oe.texture=K)}function D(){const T=$[j];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Wt(){try{i.compressedTexImage2D(...arguments)}catch(T){Ke("WebGLState:",T)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(T){Ke("WebGLState:",T)}}function rt(){try{i.texSubImage2D(...arguments)}catch(T){Ke("WebGLState:",T)}}function ue(){try{i.texSubImage3D(...arguments)}catch(T){Ke("WebGLState:",T)}}function ht(){try{i.compressedTexSubImage2D(...arguments)}catch(T){Ke("WebGLState:",T)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(T){Ke("WebGLState:",T)}}function Ie(){try{i.texStorage2D(...arguments)}catch(T){Ke("WebGLState:",T)}}function B(){try{i.texStorage3D(...arguments)}catch(T){Ke("WebGLState:",T)}}function _(){try{i.texImage2D(...arguments)}catch(T){Ke("WebGLState:",T)}}function L(){try{i.texImage3D(...arguments)}catch(T){Ke("WebGLState:",T)}}function ee(T){return h[T]!==void 0?h[T]:i.getParameter(T)}function q(T,K){h[T]!==K&&(i.pixelStorei(T,K),h[T]=K)}function se(T){J.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),J.copy(T))}function ce(T){pe.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),pe.copy(T))}function Y(T,K){let V=l.get(K);V===void 0&&(V=new WeakMap,l.set(K,V));let oe=V.get(T);oe===void 0&&(oe=i.getUniformBlockIndex(K,T.name),i.uniformBlockBinding(K,oe,oe),V.set(T,oe))}function X(T,K,V){const ie=l.get(K).get(T);c[ie]!==V&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,V),c[ie]=V)}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},j=null,$={},d={},c={},A=new WeakMap,m=[],v=null,p=!1,u=null,M=null,S=null,E=null,b=null,C=null,g=null,w=new Oe(0,0,0),U=0,R=!1,P=null,Q=null,W=null,I=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ae,disable:Fe,bindFramebuffer:lt,drawBuffers:ye,useProgram:Ze,setBlending:vt,setMaterial:ut,setFlipSided:Dt,setCullFace:at,setLineWidth:on,setPolygonOffset:gt,setScissorTest:kt,activeTexture:Vt,bindTexture:zt,unbindTexture:D,compressedTexImage2D:Wt,compressedTexImage3D:st,texImage2D:_,texImage3D:L,pixelStorei:q,getParameter:ee,updateUBOMapping:Y,uniformBlockBinding:X,texStorage2D:Ie,texStorage3D:B,texSubImage2D:rt,texSubImage3D:ue,compressedTexSubImage2D:ht,compressedTexSubImage3D:be,scissor:se,viewport:ce,reset:ae}}function $A(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,f=new WeakMap,h=new Set;let d;const A=new WeakMap,m=new Set,v=new FinalizationRegistry(B=>m.delete(B));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(B,_){return p?new OffscreenCanvas(B,_):qs("canvas")}function M(B,_,L){let ee=1;const q=Ie(B);if((q.width>L||q.height>L)&&(ee=L/Math.max(q.width,q.height)),ee<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const se=Math.floor(ee*q.width),ce=Math.floor(ee*q.height);d===void 0&&(d=u(se,ce));const Y=_?u(se,ce):d;return Y.width=se,Y.height=ce,Y.getContext("2d").drawImage(B,0,0,se,ce),Te("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+se+"x"+ce+")."),Y}else return"data"in B&&Te("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),B;return B}function S(B){return B.generateMipmaps}function E(B){i.generateMipmap(B)}function b(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(B,_,L,ee,q,se=!1){if(B!==null){if(i[B]!==void 0)return i[B];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ce;ee&&(ce=e.get("EXT_texture_norm16"),ce||Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=_;if(_===i.RED&&(L===i.FLOAT&&(Y=i.R32F),L===i.HALF_FLOAT&&(Y=i.R16F),L===i.UNSIGNED_BYTE&&(Y=i.R8),L===i.UNSIGNED_SHORT&&ce&&(Y=ce.R16_EXT),L===i.SHORT&&ce&&(Y=ce.R16_SNORM_EXT)),_===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.R8UI),L===i.UNSIGNED_SHORT&&(Y=i.R16UI),L===i.UNSIGNED_INT&&(Y=i.R32UI),L===i.BYTE&&(Y=i.R8I),L===i.SHORT&&(Y=i.R16I),L===i.INT&&(Y=i.R32I)),_===i.RG&&(L===i.FLOAT&&(Y=i.RG32F),L===i.HALF_FLOAT&&(Y=i.RG16F),L===i.UNSIGNED_BYTE&&(Y=i.RG8),L===i.UNSIGNED_SHORT&&ce&&(Y=ce.RG16_EXT),L===i.SHORT&&ce&&(Y=ce.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.RG8UI),L===i.UNSIGNED_SHORT&&(Y=i.RG16UI),L===i.UNSIGNED_INT&&(Y=i.RG32UI),L===i.BYTE&&(Y=i.RG8I),L===i.SHORT&&(Y=i.RG16I),L===i.INT&&(Y=i.RG32I)),_===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),L===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),L===i.UNSIGNED_INT&&(Y=i.RGB32UI),L===i.BYTE&&(Y=i.RGB8I),L===i.SHORT&&(Y=i.RGB16I),L===i.INT&&(Y=i.RGB32I)),_===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),L===i.UNSIGNED_INT&&(Y=i.RGBA32UI),L===i.BYTE&&(Y=i.RGBA8I),L===i.SHORT&&(Y=i.RGBA16I),L===i.INT&&(Y=i.RGBA32I)),_===i.RGB&&(L===i.UNSIGNED_SHORT&&ce&&(Y=ce.RGB16_EXT),L===i.SHORT&&ce&&(Y=ce.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),_===i.RGBA){const X=se?Zs:ze.getTransfer(q);L===i.FLOAT&&(Y=i.RGBA32F),L===i.HALF_FLOAT&&(Y=i.RGBA16F),L===i.UNSIGNED_BYTE&&(Y=X===je?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&ce&&(Y=ce.RGBA16_EXT),L===i.SHORT&&ce&&(Y=ce.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function g(B,_){let L;return B?_===null||_===pn||_===yi?L=i.DEPTH24_STENCIL8:_===Kt?L=i.DEPTH32F_STENCIL8:_===ns&&(L=i.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===pn||_===yi?L=i.DEPTH_COMPONENT24:_===Kt?L=i.DEPTH_COMPONENT32F:_===ns&&(L=i.DEPTH_COMPONENT16),L}function w(B,_){return S(B)===!0||B.isFramebufferTexture&&B.minFilter!==Et&&B.minFilter!==Ft?Math.log2(Math.max(_.width,_.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?_.mipmaps.length:1}function U(B){const _=new WeakRef(B);n.get(B).__ref=_,m.add(_),v.register(B,_,_)}function R(B){const _=n.get(B).__ref;_!==void 0&&(m.delete(_),v.unregister(_))}function P(B){W(B.target)}function Q(B){I(B.target)}function W(B){B.removeEventListener("dispose",P),R(B),Z(B),B.isVideoTexture&&f.delete(B),B.isHTMLTexture&&h.delete(B)}function I(B){B.removeEventListener("dispose",Q),R(B),te(B)}function G(){for(const B of m){const _=B.deref();_!==void 0&&(_.isRenderTarget===!0?I(_):W(_))}m.clear(),h.clear()}function Z(B){const _=n.get(B);if(_.__webglInit===void 0)return;const L=B.source,ee=A.get(L);if(ee){const q=ee[_.__cacheKey];q.usedTimes--,q.usedTimes===0&&O(B),Object.keys(ee).length===0&&A.delete(L)}n.remove(B)}function O(B){const _=n.get(B);i.deleteTexture(_.__webglTexture);const L=B.source,ee=A.get(L);delete ee[_.__cacheKey],a.memory.textures--}function te(B){const _=n.get(B);_.__depthDisposeCallback&&_.__depthDisposeCallback();const L=B.depthTexture;if(L&&L.renderTarget===B&&W(L),B.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let se=0;se<_.__webglFramebuffer[q].length;se++)i.deleteFramebuffer(_.__webglFramebuffer[q][se]);else i.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)i.deleteFramebuffer(_.__webglFramebuffer[q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const ee=B.textures;for(let q=0,se=ee.length;q<se;q++){const ce=n.get(ee[q]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(ee[q])}n.remove(B)}let z=0;function j(){z=0}function $(){return z}function Ee(B){z=B}function De(){const B=z;return B>=s.maxTextures&&Te("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,B}function J(B){const _=[];return _.push(B.wrapS),_.push(B.wrapT),_.push(B.wrapR||0),_.push(B.magFilter),_.push(B.minFilter),_.push(B.anisotropy),_.push(B.internalFormat),_.push(B.format),_.push(B.type),_.push(B.generateMipmaps),_.push(B.mipmapsAutoUpdate),_.push(B.premultiplyAlpha),_.push(B.flipY),_.push(B.unpackAlignment),_.push(B.colorSpace),_.join()}function pe(B,_){const L=n.get(B);if(B.isVideoTexture&&ht(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&L.__version!==B.version){const ee=B.image;if(ee===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(L,B,_);return}}else B.isExternalTexture&&(L.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+_)}function _e(B,_){const L=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&L.__version!==B.version){ut(L,B,_);return}else B.isExternalTexture&&(L.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+_)}function Ce(B,_){const L=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&L.__version!==B.version){ut(L,B,_);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+_)}function Ae(B,_){const L=n.get(B);if(B.version>0&&L.__version!==B.version){Dt(L,B,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+_)}const Fe={[Xr]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[Jr]:i.MIRRORED_REPEAT},lt={[Et]:i.NEAREST,[sf]:i.NEAREST_MIPMAP_NEAREST,[hs]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[lr]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},ye={[lf]:i.NEVER,[Hl]:i.ALWAYS,[cf]:i.LESS,[Ol]:i.LEQUAL,[ff]:i.EQUAL,[Gl]:i.GEQUAL,[uf]:i.GREATER,[hf]:i.NOTEQUAL};function Ze(B,_){if(_.type===Kt&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ft||_.magFilter===lr||_.magFilter===hs||_.magFilter===Gn||_.minFilter===Ft||_.minFilter===lr||_.minFilter===hs||_.minFilter===Gn)&&Te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,Fe[_.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Fe[_.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Fe[_.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,lt[_.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,lt[_.minFilter]),_.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,ye[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Et||_.minFilter!==hs&&_.minFilter!==Gn||_.type===Kt&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function et(B,_){let L=!1;B.__webglInit===void 0&&(B.__webglInit=!0,_.addEventListener("dispose",P),U(_));const ee=_.source;let q=A.get(ee);q===void 0&&(q={},A.set(ee,q));const se=J(_);if(se!==B.__cacheKey){q[se]===void 0&&(q[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),q[se].usedTimes++;const ce=q[B.__cacheKey];ce!==void 0&&(q[B.__cacheKey].usedTimes--,ce.usedTimes===0&&O(_)),B.__cacheKey=se,B.__webglTexture=q[se].texture}return L}function Ge(B,_,L){return Math.floor(Math.floor(B/L)/_)}function vt(B,_,L,ee){const se=B.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,L,ee,_.data);else{se.sort((T,K)=>T.start-K.start);let ce=0;for(let T=1;T<se.length;T++){const K=se[ce],V=se[T],oe=K.start+K.count,ie=Ge(V.start,_.width,4),re=Ge(K.start,_.width,4);V.start<=oe+1&&ie===re&&Ge(V.start+V.count-1,_.width,4)===ie?K.count=Math.max(K.count,V.start+V.count-K.start):(++ce,se[ce]=V)}se.length=ce+1;const Y=t.getParameter(i.UNPACK_ROW_LENGTH),X=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let T=0,K=se.length;T<K;T++){const V=se[T],oe=Math.floor(V.start/4),ie=Math.ceil(V.count/4),re=oe%_.width,Be=Math.floor(oe/_.width),Ne=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,re,Be,Ne,ne,L,ee,_.data)}B.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function ut(B,_,L){let ee=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ee=i.TEXTURE_3D);const q=et(B,_),se=_.source;t.bindTexture(ee,B.__webglTexture,i.TEXTURE0+L);const ce=n.get(se);if(se.version!==ce.__version||q===!0){if(t.activeTexture(i.TEXTURE0+L),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const ne=ze.getPrimaries(ze.workingColorSpace),Se=_.colorSpace===Qn?null:ze.getPrimaries(_.colorSpace),Le=_.colorSpace===Qn||ne===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let X=M(_.image,!1,s.maxTextureSize);X=be(_,X);const ae=r.convert(_.format,_.colorSpace),T=r.convert(_.type);let K=C(_.internalFormat,ae,T,_.normalized,_.colorSpace,_.isVideoTexture);Ze(ee,_);let V;const oe=_.mipmaps,ie=_.isVideoTexture!==!0,re=ce.__version===void 0||q===!0,Be=se.dataReady,Ne=w(_,X);if(_.isDepthTexture)K=g(_.format===Hn,_.type),re&&(ie?t.texStorage2D(i.TEXTURE_2D,1,K,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,K,X.width,X.height,0,ae,T,null));else if(_.isDataTexture)if(oe.length>0){ie&&re&&t.texStorage2D(i.TEXTURE_2D,Ne,K,oe[0].width,oe[0].height);for(let ne=0,Se=oe.length;ne<Se;ne++)V=oe[ne],ie?Be&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,V.width,V.height,ae,T,V.data):t.texImage2D(i.TEXTURE_2D,ne,K,V.width,V.height,0,ae,T,V.data);_.generateMipmaps=!1}else ie?(re&&t.texStorage2D(i.TEXTURE_2D,Ne,K,X.width,X.height),Be&&vt(_,X,ae,T)):t.texImage2D(i.TEXTURE_2D,0,K,X.width,X.height,0,ae,T,X.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ie&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,K,oe[0].width,oe[0].height,X.depth);for(let ne=0,Se=oe.length;ne<Se;ne++)if(V=oe[ne],_.format!==rn)if(ae!==null)if(ie){if(Be)if(_.layerUpdates.size>0){const Le=Ko(V.width,V.height,_.format,_.type);for(const he of _.layerUpdates){const qe=V.data.subarray(he*Le/V.data.BYTES_PER_ELEMENT,(he+1)*Le/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,he,V.width,V.height,1,ae,qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,V.width,V.height,X.depth,ae,V.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,K,V.width,V.height,X.depth,0,V.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,V.width,V.height,X.depth,ae,T,V.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,K,V.width,V.height,X.depth,0,ae,T,V.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ie&&re&&t.texStorage2D(i.TEXTURE_2D,Ne,K,oe[0].width,oe[0].height);for(let ne=0,Se=oe.length;ne<Se;ne++)V=oe[ne],_.format!==rn?ae!==null?ie?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,V.width,V.height,ae,V.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,K,V.width,V.height,0,V.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?Be&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,V.width,V.height,ae,T,V.data):t.texImage2D(i.TEXTURE_2D,ne,K,V.width,V.height,0,ae,T,V.data)}else if(_.isDataArrayTexture)if(ie){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,K,X.width,X.height,X.depth),Be)if(_.layerUpdates.size>0){const ne=Ko(X.width,X.height,_.format,_.type);for(const Se of _.layerUpdates){const Le=X.data.subarray(Se*ne/X.data.BYTES_PER_ELEMENT,(Se+1)*ne/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Se,X.width,X.height,1,ae,T,Le)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ae,T,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,K,X.width,X.height,X.depth,0,ae,T,X.data);else if(_.isData3DTexture)ie?(re&&t.texStorage3D(i.TEXTURE_3D,Ne,K,X.width,X.height,X.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ae,T,X.data)):t.texImage3D(i.TEXTURE_3D,0,K,X.width,X.height,X.depth,0,ae,T,X.data);else if(_.isFramebufferTexture){if(re)if(ie)t.texStorage2D(i.TEXTURE_2D,Ne,K,X.width,X.height);else{let ne=X.width,Se=X.height;for(let Le=0;Le<Ne;Le++)t.texImage2D(i.TEXTURE_2D,Le,K,ne,Se,0,ae,T,null),ne>>=1,Se>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){const ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),X.parentNode!==ne){ne.appendChild(X),h.add(_),ne.onpaint=Se=>{const Le=Se.changedElements;for(const he of h)Le.includes(he.image)&&(he.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,X);else{const Le=i.RGBA,he=i.RGBA,qe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Le,he,qe,X)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ie&&re){const ne=Ie(oe[0]);t.texStorage2D(i.TEXTURE_2D,Ne,K,ne.width,ne.height)}for(let ne=0,Se=oe.length;ne<Se;ne++)V=oe[ne],ie?Be&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ae,T,V):t.texImage2D(i.TEXTURE_2D,ne,K,ae,T,V);_.generateMipmaps=!1}else if(ie){if(re){const ne=Ie(X);t.texStorage2D(i.TEXTURE_2D,Ne,K,ne.width,ne.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,T,X)}else t.texImage2D(i.TEXTURE_2D,0,K,ae,T,X);S(_)&&_.mipmapsAutoUpdate===!0&&E(ee),ce.__version=se.version,_.onUpdate&&_.onUpdate(_)}B.__version=_.version}function Dt(B,_,L){if(_.image.length!==6)return;const ee=et(B,_),q=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+L);const se=n.get(q);if(q.version!==se.__version||ee===!0){t.activeTexture(i.TEXTURE0+L);const ce=ze.getPrimaries(ze.workingColorSpace),Y=_.colorSpace===Qn?null:ze.getPrimaries(_.colorSpace),X=_.colorSpace===Qn||ce===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const ae=_.isCompressedTexture||_.image[0].isCompressedTexture,T=_.image[0]&&_.image[0].isDataTexture,K=[];for(let he=0;he<6;he++)!ae&&!T?K[he]=M(_.image[he],!0,s.maxCubemapSize):K[he]=T?_.image[he].image:_.image[he],K[he]=be(_,K[he]);const V=K[0],oe=r.convert(_.format,_.colorSpace),ie=r.convert(_.type);let re=C(_.internalFormat,oe,ie,_.normalized,_.colorSpace);const Be=_.isVideoTexture!==!0,Ne=se.__version===void 0||ee===!0,ne=q.dataReady;let Se=w(_,V);Ze(i.TEXTURE_CUBE_MAP,_);let Le;if(_.isDepthTexture){if(re=g(_.format===Hn,_.type),Ne)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,re,V.width,V.height);else for(let he=0;he<6;he++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,re,V.width,V.height,0,oe,ie,null)}else if(ae){Be&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,re,V.width,V.height);for(let he=0;he<6;he++){Le=K[he].mipmaps;for(let qe=0;qe<Le.length;qe++){const mt=Le[qe];_.format!==rn?oe!==null?Be?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,0,0,mt.width,mt.height,oe,mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,re,mt.width,mt.height,0,mt.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,0,0,mt.width,mt.height,oe,ie,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe,re,mt.width,mt.height,0,oe,ie,mt.data)}}}else{if(Le=_.mipmaps,Be&&Ne){Le.length>0&&Se++;const he=Ie(K[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,re,he.width,he.height)}for(let he=0;he<6;he++)if(T){Be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,K[he].width,K[he].height,oe,ie,K[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,re,K[he].width,K[he].height,0,oe,ie,K[he].data);for(let qe=0;qe<Le.length;qe++){const yn=Le[qe].image[he].image;Be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,0,0,yn.width,yn.height,oe,ie,yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,re,yn.width,yn.height,0,oe,ie,yn.data)}}else{Be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,oe,ie,K[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,re,oe,ie,K[he]);for(let qe=0;qe<Le.length;qe++){const mt=Le[qe];Be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,0,0,oe,ie,mt.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,qe+1,re,oe,ie,mt.image[he])}}}S(_)&&_.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),se.__version=q.version,_.onUpdate&&_.onUpdate(_)}B.__version=_.version}function at(B,_,L,ee,q,se){const ce=r.convert(L.format,L.colorSpace),Y=r.convert(L.type),X=C(L.internalFormat,ce,Y,L.normalized,L.colorSpace),ae=n.get(_),T=n.get(L);if(T.__renderTarget=_,!ae.__hasExternalTextures){const K=Math.max(1,_.width>>se),V=Math.max(1,_.height>>se);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,se,X,K,V,_.depth,0,ce,Y,null):t.texImage2D(q,se,X,K,V,0,ce,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),ue(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,q,T.__webglTexture,0,rt(_)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,q,T.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function on(B,_,L){if(i.bindRenderbuffer(i.RENDERBUFFER,B),_.depthBuffer){const ee=_.depthTexture,q=ee&&ee.isDepthTexture?ee.type:null,se=g(_.stencilBuffer,q),ce=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(_),se,_.width,_.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(_),se,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,se,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,B)}else{const ee=_.textures;for(let q=0;q<ee.length;q++){const se=ee[q],ce=r.convert(se.format,se.colorSpace),Y=r.convert(se.type),X=C(se.internalFormat,ce,Y,se.normalized,se.colorSpace);ue(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(_),X,_.width,_.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(_),X,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,X,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(B,_,L){const ee=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const q=n.get(_.depthTexture);q.__renderTarget=_;const se=ee?_.depthTexture.image[0]:_.depthTexture.image;(!q.__webglTexture||se.width!==_.width||se.height!==_.height)&&(se.width=_.width,se.height=_.height,_.depthTexture.needsUpdate=!0),ee?Ae(_.depthTexture,0):pe(_.depthTexture,0);const ce=q.__webglTexture,Y=rt(_),X=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,ae=_.depthTexture.format===Hn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Vn)ue(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,X,ce,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ae,X,ce,0);else if(_.depthTexture.format===Hn)ue(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,X,ce,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ae,X,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(B){const _=n.get(B),L=B.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==B.depthTexture){const ee=B.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ee){const q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ee.removeEventListener("dispose",q)};ee.addEventListener("dispose",q),_.__depthDisposeCallback=q}_.__boundDepthTexture=ee}if(B.depthTexture&&!_.__autoAllocateDepthBuffer)if(L)for(let ee=0;ee<6;ee++)gt(_.__webglFramebuffer[ee],B,ee);else B.texture.mipmaps.length>0?gt(_.__webglFramebuffer[0],B,0):gt(_.__webglFramebuffer,B,0);else if(L){_.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ee]),_.__webglDepthbuffer[ee]===void 0)_.__webglDepthbuffer[ee]=i.createRenderbuffer(),on(_.__webglDepthbuffer[ee],B,!1);else{const q=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=_.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,se)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),on(_.__webglDepthbuffer,B,!1);else{const q=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(B,_,L){const ee=n.get(B);_!==void 0&&at(ee.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&kt(B)}function zt(B){const _=B.texture,L=n.get(B),ee=n.get(_);B.addEventListener("dispose",Q),U(B);const q=B.textures,se=B.isWebGLCubeRenderTarget===!0,ce=q.length>1;if(ce||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=_.version,a.memory.textures++),se){L.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(_.mipmaps.length>0){L.__webglFramebuffer[Y]=[];for(let X=0;X<_.mipmaps.length;X++)L.__webglFramebuffer[Y][X]=i.createFramebuffer()}else L.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(_.mipmaps.length>0){L.__webglFramebuffer=[];for(let Y=0;Y<_.mipmaps.length;Y++)L.__webglFramebuffer[Y]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(ce)for(let Y=0,X=q.length;Y<X;Y++){const ae=n.get(q[Y]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&ue(B)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let Y=0;Y<q.length;Y++){const X=q[Y];L.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[Y]);const ae=r.convert(X.format,X.colorSpace),T=r.convert(X.type),K=C(X.internalFormat,ae,T,X.normalized,X.colorSpace,B.isXRRenderTarget===!0),V=rt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,V,K,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,L.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),on(L.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,_);for(let Y=0;Y<6;Y++)if(_.mipmaps.length>0)for(let X=0;X<_.mipmaps.length;X++)at(L.__webglFramebuffer[Y][X],B,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,X);else at(L.__webglFramebuffer[Y],B,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);S(_)?E(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Y=0,X=q.length;Y<X;Y++){const ae=q[Y],T=n.get(ae);let K=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(K=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,T.__webglTexture),Ze(K,ae),at(L.__webglFramebuffer,B,ae,i.COLOR_ATTACHMENT0+Y,K,0),S(ae)&&E(K)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Y=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ee.__webglTexture),Ze(Y,_),_.mipmaps.length>0)for(let X=0;X<_.mipmaps.length;X++)at(L.__webglFramebuffer[X],B,_,i.COLOR_ATTACHMENT0,Y,X);else at(L.__webglFramebuffer,B,_,i.COLOR_ATTACHMENT0,Y,0);S(_)?E(Y):_.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&kt(B)}function D(B){const _=B.textures;for(let L=0,ee=_.length;L<ee;L++){const q=_[L];if(S(q)&&q.mipmapsAutoUpdate===!0){const se=b(B),ce=n.get(q).__webglTexture;t.bindTexture(se,ce),E(se),t.unbindTexture()}}}const Wt=[];function st(B){if(B.samples>0){if(ue(B)===!1){const _=B.textures,L=B.width,ee=B.height;let q=i.COLOR_BUFFER_BIT;const se=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(B),Y=_.length>1;if(Y)for(let ae=0;ae<_.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ae=0;ae<_.length;ae++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ae]);const T=n.get(_[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0)}i.blitFramebuffer(0,0,L,ee,0,0,L,ee,q,i.NEAREST),c===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+ae),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Wt.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ae=0;ae<_.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ae]);const T=n.get(_[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,T,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&c){const _=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function rt(B){return Math.min(s.maxSamples,B.samples)}function ue(B){const _=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ht(B){const _=a.render.frame;f.get(B)!==_&&(f.set(B,_),B.update())}function be(B,_){const L=B.colorSpace,ee=B.format,q=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||L!==Ks&&L!==Qn&&(ze.getTransfer(L)===je?(ee!==rn||q!==Ht)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",L)),_}function Ie(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=j,this.getTextureUnits=$,this.setTextureUnits=Ee,this.setTexture2D=pe,this.setTexture2DArray=_e,this.setTexture3D=Ce,this.setTextureCube=Ae,this.rebindTextures=Vt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=ue,this.dispose=G}function eg(i,e){function t(n,s=Qn){let r;const a=ze.getTransfer(s);if(n===Ht)return i.UNSIGNED_BYTE;if(n===Ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===La)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ll)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pl)return i.BYTE;if(n===Fl)return i.SHORT;if(n===ns)return i.UNSIGNED_SHORT;if(n===Fa)return i.INT;if(n===pn)return i.UNSIGNED_INT;if(n===Kt)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===Nl)return i.ALPHA;if(n===Ql)return i.RGB;if(n===rn)return i.RGBA;if(n===Vn)return i.DEPTH_COMPONENT;if(n===Hn)return i.DEPTH_STENCIL;if(n===Na)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===ti)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===Ga)return i.RGBA_INTEGER;if(n===Os||n===Gs||n===Hs||n===ks)if(a===je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Os)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Os)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===Zr||n===qr||n===jr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$r||n===ea||n===ta||n===na||n===ia||n===Xs||n===sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$r||n===ea)return a===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ta)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===na)return r.COMPRESSED_R11_EAC;if(n===ia)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xs)return r.COMPRESSED_RG11_EAC;if(n===sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ra||n===aa||n===oa||n===la||n===ca||n===fa||n===ua||n===ha||n===da||n===pa||n===Aa||n===ga||n===ma||n===_a)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===aa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ha)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===da)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Aa)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ma)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_a)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===va||n===Ma)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xa)return a===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ea||n===wa||n===Js||n===Ba)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ea)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Js)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ng=`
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

}`;class ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new nc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Wn({vertexShader:tg,fragmentShader:ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sg extends ii{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,h=null,d=null,A=null,m=null;const v=typeof XRWebGLBinding<"u",p=new ig,u={},M=t.getContextAttributes();let S=null,E=null;const b=[],C=[],g=new Ye;let w=null,U=null;const R=new nn;R.viewport=new $e;const P=new nn;P.viewport=new $e;const Q=[R,P],W=new gu;let I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pe=b[J];return pe===void 0&&(pe=new Ar,b[J]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(J){let pe=b[J];return pe===void 0&&(pe=new Ar,b[J]=pe),pe.getGripSpace()},this.getHand=function(J){let pe=b[J];return pe===void 0&&(pe=new Ar,b[J]=pe),pe.getHandSpace()};function Z(J){const pe=C.indexOf(J.inputSource);if(pe===-1)return;const _e=b[pe];_e!==void 0&&(_e.update(J.inputSource,J.frame,l||a),_e.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",te);for(let J=0;J<b.length;J++){const pe=C[J];pe!==null&&(C[J]=null,b[J].disconnect(pe))}I=null,G=null,p.reset();for(const J in u)delete u[J];if(e.setRenderTarget(S),A=null,d=null,h=null,s=null,E=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),U!==null){const J=U.camera;J.fov=U.fov,J.zoom=U.zoom,J.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:A},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",te),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ce=null,Ae=null;M.depth&&(Ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?Hn:Vn,Ce=M.stencil?yi:pn);const Fe={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new hn(d.textureWidth,d.textureHeight,{format:rn,type:Ht,depthTexture:new Ii(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};A=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:A}),e.setPixelRatio(1),e.setSize(A.framebufferWidth,A.framebufferHeight,!1),E=new hn(A.framebufferWidth,A.framebufferHeight,{format:rn,type:Ht,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function te(J){for(let pe=0;pe<J.removed.length;pe++){const _e=J.removed[pe],Ce=C.indexOf(_e);Ce>=0&&(C[Ce]=null,b[Ce].disconnect(_e))}for(let pe=0;pe<J.added.length;pe++){const _e=J.added[pe];let Ce=C.indexOf(_e);if(Ce===-1){for(let Fe=0;Fe<b.length;Fe++)if(Fe>=C.length){C.push(_e),Ce=Fe;break}else if(C[Fe]===null){C[Fe]=_e,Ce=Fe;break}if(Ce===-1)break}const Ae=b[Ce];Ae&&Ae.connect(_e)}}function z(J,pe){pe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pe=J.near,_e=J.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(_e=p.depthFar)),W.near=P.near=R.near=pe,W.far=P.far=R.far=_e,(I!==W.near||G!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),I=W.near,G=W.far),W.layers.mask=J.layers.mask|6,R.layers.mask=W.layers.mask&-5,P.layers.mask=W.layers.mask&-3;const Ce=J.parent,Ae=W.cameras;z(W,Ce);for(let Fe=0;Fe<Ae.length;Fe++)z(Ae[Fe],Ce);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&J.isPerspectiveCamera&&(U={camera:J,fov:J.fov,zoom:J.zoom}),j(J,W,Ce)};function j(J,pe,_e){_e===null?J.matrix.copy(pe.matrixWorld):(J.matrix.copy(_e.matrixWorld),J.matrix.invert(),J.matrix.multiply(pe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pe.projectionMatrix),J.projectionMatrixInverse.copy(pe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ss*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&A===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(J){return u[J]};let $=null;function Ee(J,pe){if(f=pe.getViewerPose(l||a),m=pe,f!==null){const _e=f.views;A!==null&&(e.setRenderTargetFramebuffer(E,A.framebuffer),e.setRenderTarget(E));let Ce=!1;_e.length!==W.cameras.length&&(W.cameras.length=0,Ce=!0);for(let ye=0;ye<_e.length;ye++){const Ze=_e[ye];let et=null;if(A!==null)et=A.getViewport(Ze);else{const vt=h.getViewSubImage(d,Ze);et=vt.viewport,ye===0&&(e.setRenderTargetTextures(E,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(E))}let Ge=Q[ye];Ge===void 0&&(Ge=new nn,Ge.layers.enable(ye),Ge.viewport=new $e,Q[ye]=Ge),Ge.matrix.fromArray(Ze.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Ze.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(et.x,et.y,et.width,et.height),ye===0&&(W.matrix.copy(Ge.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ce===!0&&W.cameras.push(Ge)}const Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const ye=h.getDepthInformation(_e[0]);ye&&ye.isValid&&ye.texture&&p.init(ye,s.renderState)}if(Ae&&Ae.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let ye=0;ye<_e.length;ye++){const Ze=_e[ye].camera;if(Ze){let et=u[Ze];et||(et=new nc,u[Ze]=et);const Ge=h.getCameraImage(Ze);et.sourceTexture=Ge}}}}for(let _e=0;_e<b.length;_e++){const Ce=C[_e],Ae=b[_e];Ce!==null&&Ae!==void 0&&Ae.update(Ce,pe,l||a)}$&&$(J,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),m=null}const De=new lc;De.setAnimationLoop(Ee),this.setAnimationLoop=function(J){$=J},this.dispose=function(){}}}const rg=new We,_c=new Re;_c.set(-1,0,0,0,1,0,0,0,1);function ag(i,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,ic(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,M,S,E){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(p,u):u.isMeshLambertMaterial?(r(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(p,u),h(p,u)):u.isMeshPhongMaterial?(r(p,u),f(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(p,u),d(p,u),u.isMeshPhysicalMaterial&&A(p,u,E)):u.isMeshMatcapMaterial?(r(p,u),m(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),v(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?c(p,u,M,S):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Lt&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Lt&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const M=e.get(u),S=M.envMap,E=M.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(rg.makeRotationFromEuler(E)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(_c),p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,M,S){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*M,p.scale.value=S*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function f(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function h(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function A(p,u,M){p.ior.value=u.ior,u.diffuseRoughness>0&&(p.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Lt&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.retroreflectivity>0&&(p.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,u){u.matcap&&(p.matcap.value=u.matcap)}function v(p,u){const M=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function og(i,e,t,n){let s={},r={};function a(M,S){const E=S.program;n.uniformBlockBinding(M,E,s[M.id])}function o(M,S){let E=s[M.id];E===void 0&&(m(M),E=c(M),s[M.id]=E,M.addEventListener("dispose",p));const b=S.program;n.updateUBOMapping(M,b);const C=e.render.frame;r[M.id]!==C&&(l(M),r[M.id]=C)}function c(M){const S=i.createBuffer(),E=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(M){const S=s[M.id],E=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let C=0,g=E.length;C<g;C++){const w=E[C];if(Array.isArray(w))for(let U=0,R=w.length;U<R;U++)f(w[U],C,U,b);else f(w,C,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,S,E,b){if(d(M,S,E,b)===!0){const C=M.__offset,g=M.value;if(Array.isArray(g)){let w=0;for(let U=0;U<g.length;U++){const R=g[U],P=v(R,!0);h(R,M.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,M.__data)}}function h(M,S,E){typeof M=="number"||typeof M=="boolean"?S[E]=M:M.isMatrix3?(S[E]=M.elements[0],S[E+1]=M.elements[1],S[E+2]=M.elements[2],S[E+3]=0,S[E+4]=M.elements[3],S[E+5]=M.elements[4],S[E+6]=M.elements[5],S[E+7]=0,S[E+8]=M.elements[6],S[E+9]=M.elements[7],S[E+10]=M.elements[8],S[E+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-E),E):M.toArray(S,E)}function d(M,S,E,b){const C=M.value,g=S+"_"+E;if(Array.isArray(C)){b[g]===void 0&&(b[g]=[]);const w=b[g];let U=!1;for(let R=0;R<C.length;R++)A(C[R],w,R)===!0&&(U=!0);return U}return A(C,b,g)}function A(M,S,E){if(S[E]===void 0)return typeof M=="number"||typeof M=="boolean"?S[E]=M:ArrayBuffer.isView(M)?S[E]=M.slice():S[E]=M.clone(),!0;{const b=S[E];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return S[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function m(M){const S=M.uniforms;let E=0;const b=16;for(let g=0,w=S.length;g<w;g++){const U=Array.isArray(S[g])?S[g]:[S[g]];for(let R=0,P=U.length;R<P;R++){const Q=U[R],W=Array.isArray(Q.value)?Q.value:[Q.value],I=Array.isArray(S[g])||Array.isArray(Q.value);let G=E;for(let O=0,te=W.length;O<te;O++){const z=W[O],j=v(z,I),$=E%b,Ee=$%j.boundary,De=$+Ee;E+=Ee,De!==0&&b-De<j.storage&&(E+=b-De),O===0&&(G=E),E+=j.storage}const Z=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new Z((E-G)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=G}}const C=E%b;return C>0&&(E+=b-C),M.__size=E,M.__cache={},this}function v(M,S){const E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Te("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(M){const S=M.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function u(){for(const M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:u}}const lg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let cn=null;function cg(){return cn===null&&(cn=new Wa(lg,16,16,ti,An),cn.name="DFG_LUT",cn.minFilter=Ft,cn.magFilter=Ft,cn.wrapS=Sn,cn.wrapT=Sn,cn.generateMipmaps=!1,cn.needsUpdate=!0),cn}class fg{constructor(e={}){const{canvas:t=Af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:A=Ht}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=A,p=new Set([Ga,Oa,Qa]),u=new Set([Ht,pn,ns,yi,Ua,La]),M=new Uint32Array(4),S=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let b=null,C=null;const g=[],w=[];let U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let P=!1,Q=null,W=null,I=null,G=null;this._outputColorSpace=Jt;let Z=0,O=0,te=null,z=-1,j=null;const $=new $e,Ee=new $e;let De=null;const J=new Oe(0);let pe=0,_e=t.width,Ce=t.height,Ae=1,Fe=null,lt=null;const ye=new $e(0,0,_e,Ce),Ze=new $e(0,0,_e,Ce);let et=!1;const Ge=new rs,vt=new Xa;let ut=!1,Dt=!1;const at=new We,on=new k,gt=new $e,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function zt(){return te===null?Ae:1}let D=n;function Wt(x,y){return t.getContext(x,y)}let st,rt,ue,ht,be,Ie,B,_,L,ee,q,se,ce,Y,X,ae,T,K,V,oe,ie,re,Be;try{const x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Da}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",he,!1),D===null){const y="webgl2";if(D=Wt(y,x),D===null)throw Wt(y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(x){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ke("WebGLRenderer: "+x.message),x}function Ne(){st=new dp(D),st.init(),ie=new eg(D,st),rt=new np(D,st,e,ie),ue=new jA(D,st),rt.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),W=D.createFramebuffer(),I=D.createFramebuffer(),G=D.createFramebuffer(),ht=new gp(D),be=new QA,Ie=new $A(D,st,ue,be,rt,ie,ht),B=new hp(R),_=new _u(D),re=new ep(D,_),L=new pp(D,_,ht,re),ee=new _p(D,L,_,re,ht),K=new mp(D,rt,Ie),X=new ip(be),q=new NA(R,B,st,rt,re,X),se=new ag(R,be),ce=new GA,Y=new YA(st),T=new $d(R,B,ue,ee,m,c),ae=new qA(R,ee,rt),Be=new og(D,ht,rt,ue),V=new tp(D,st,ht),oe=new Ap(D,st,ht),ht.programs=q.programs,R.capabilities=rt,R.extensions=st,R.properties=be,R.renderLists=ce,R.shadowMap=ae,R.state=ue,R.info=ht}v!==Ht&&(U=new vp(v,t.width,t.height,o,s,r));const ne=new sg(R,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const x=st.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=st.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(x){x!==void 0&&(Ae=x,this.setSize(_e,Ce,!1))},this.getSize=function(x){return x.set(_e,Ce)},this.setSize=function(x,y,H=!0){if(ne.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=x,Ce=y,t.width=Math.floor(x*Ae),t.height=Math.floor(y*Ae),H===!0&&(t.style.width=x+"px",t.style.height=y+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,x,y)},this.getDrawingBufferSize=function(x){return x.set(_e*Ae,Ce*Ae).floor()},this.setDrawingBufferSize=function(x,y,H){_e=x,Ce=y,Ae=H,t.width=Math.floor(x*H),t.height=Math.floor(y*H),this.setViewport(0,0,x,y)},this.setEffects=function(x){if(v===Ht){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let y=0;y<x.length;y++)if(x[y].isOutputPass===!0){Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy($)},this.getViewport=function(x){return x.copy(ye)},this.setViewport=function(x,y,H,F){x.isVector4?ye.set(x.x,x.y,x.z,x.w):ye.set(x,y,H,F),ue.viewport($.copy(ye).multiplyScalar(zt()).round())},this.getScissor=function(x){return x.copy(Ze)},this.setScissor=function(x,y,H,F){x.isVector4?Ze.set(x.x,x.y,x.z,x.w):Ze.set(x,y,H,F),ue.scissor(Ee.copy(Ze).multiplyScalar(zt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(x){ue.setScissorTest(et=x)},this.setOpaqueSort=function(x){Fe=x},this.setTransparentSort=function(x){lt=x},this.getClearColor=function(x){return x.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(x=!0,y=!0,H=!0){let F=0;if(x){let N=!1;if(te!==null){const fe=te.texture.format;N=p.has(fe)}if(N){const fe=te.texture.type,me=u.has(fe),le=T.getClearColor(),ge=T.getClearAlpha(),we=le.r,Pe=le.g,He=le.b;me?(M[0]=we,M[1]=Pe,M[2]=He,M[3]=ge,D.clearBufferuiv(D.COLOR,0,M)):(S[0]=we,S[1]=Pe,S[2]=He,S[3]=ge,D.clearBufferiv(D.COLOR,0,S))}else F|=D.COLOR_BUFFER_BIT}y&&(F|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(F|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&D.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),Q=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",he,!1),T.dispose(),ce.dispose(),Y.dispose(),Ie.dispose(),be.dispose(),B.dispose(),ee.dispose(),L.dispose(),re.dispose(),Be.dispose(),q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",no),ne.removeEventListener("sessionend",io),Xn.stop()};function Se(x){x.preventDefault(),xo("WebGLRenderer: Context Lost."),P=!0}function Le(){xo("WebGLRenderer: Context Restored."),P=!1;const x=ht.autoReset,y=ae.enabled,H=ae.autoUpdate,F=ae.needsUpdate,N=ae.type;Ne(),ht.autoReset=x,ae.enabled=y,ae.autoUpdate=H,ae.needsUpdate=F,ae.type=N}function he(x){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function qe(x){const y=x.target;y.removeEventListener("dispose",qe),mt(y)}function mt(x){yn(x),be.remove(x)}function yn(x){const y=be.get(x).programs;y!==void 0&&(y.forEach(function(H){q.releaseProgram(H)}),x.isShaderMaterial&&q.releaseShaderCache(x))}this.renderBufferDirect=function(x,y,H,F,N,fe){y===null&&(y=kt);const me=N.isMesh&&N.matrixWorld.determinantAffine()<0,le=Ic(x,y,H,F,N);ue.setMaterial(F,me);let ge=H.index,we=1;if(F.wireframe===!0){if(ge=L.getWireframeAttribute(H),ge===void 0)return;we=2}const Pe=H.drawRange,He=H.attributes.position;let xe=Pe.start*we,ke=(Pe.start+Pe.count)*we;fe!==null&&(xe=Math.max(xe,fe.start*we),ke=Math.min(ke,(fe.start+fe.count)*we)),ge!==null?(xe=Math.max(xe,0),ke=Math.min(ke,ge.count)):He!=null&&(xe=Math.max(xe,0),ke=Math.min(ke,He.count));const ct=ke-xe;if(ct<0||ct===1/0)return;re.setup(N,F,le,H,ge);let nt,tt=V;if(ge!==null&&(nt=_.get(ge),tt=oe,tt.setIndex(nt)),N.isMesh)F.wireframe===!0?(ue.setLineWidth(F.wireframeLinewidth*zt()),tt.setMode(D.LINES)):tt.setMode(D.TRIANGLES);else if(N.isLine){let wt=F.linewidth;wt===void 0&&(wt=1),ue.setLineWidth(wt*zt()),N.isLineSegments?tt.setMode(D.LINES):N.isLineLoop?tt.setMode(D.LINE_LOOP):tt.setMode(D.LINE_STRIP)}else N.isPoints?tt.setMode(D.POINTS):N.isSprite&&tt.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(st.get("WEBGL_multi_draw"))tt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const wt=N._multiDrawStarts,ve=N._multiDrawCounts,yt=N._multiDrawCount,Je=ge?_.get(ge).bytesPerElement:1,Jn=be.get(F).currentProgram.getUniforms();for(let Bt=0;Bt<yt;Bt++)Jn.setValue(D,"_gl_DrawID",Bt),tt.render(wt[Bt]/Je,ve[Bt])}else if(N.isInstancedMesh)tt.renderInstances(xe,ct,N.count);else if(H.isInstancedBufferGeometry){const wt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ve=Math.min(H.instanceCount,wt);tt.renderInstances(xe,ct,ve)}else tt.render(xe,ct)};function to(x,y,H,F){Q!==null&&x.isNodeMaterial&&Q.setObject(F,x),ut===!0&&X.setState(x,H,!1),x.transparent===!0&&x.side===un&&x.forceSinglePass===!1?(x.side=Lt,x.needsUpdate=!0,Li(x,y,F),x.side=ei,x.needsUpdate=!0,Li(x,y,F),x.side=un):Li(x,y,F)}this.compile=function(x,y,H=null){H===null&&(H=x),Q!==null&&Q.renderStart(x,y,H),C=Y.get(H),C.init(y),w.push(C),H.traverseVisible(function(N){N.isLight&&N.layers.test(y.layers)&&(C.pushLight(N),N.castShadow&&C.pushShadow(N))}),x!==H&&x.traverseVisible(function(N){N.isLight&&N.layers.test(y.layers)&&(C.pushLight(N),N.castShadow&&C.pushShadow(N))}),C.setupLights(),Q!==null&&Q.updateLights(C.state.lightsArray),Dt=this.localClippingEnabled,ut=X.init(this.clippingPlanes,Dt),ut===!0&&X.setGlobalState(this.clippingPlanes,y),Q!==null&&ae.render(C.state.shadowsArray,H,y);const F=new Set;return x.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const fe=N.material;if(fe)if(Array.isArray(fe))for(let me=0;me<fe.length;me++){const le=fe[me];to(le,H,y,N),F.add(le)}else to(fe,H,y,N),F.add(fe)}),C=w.pop(),Q!==null&&Q.renderEnd(),F},this.compileAsync=function(x,y,H=null){const F=this.compile(x,y,H);return new Promise(N=>{function fe(){if(F.forEach(function(me){const ge=be.get(me).currentProgram;(ge===void 0||ge.isReady())&&F.delete(me)}),F.size===0){N(x);return}setTimeout(fe,10)}st.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let sr=null;function Tc(x){sr&&sr(x)}function no(){Xn.stop()}function io(){Xn.start()}const Xn=new lc;Xn.setAnimationLoop(Tc),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(x){sr=x,ne.setAnimationLoop(x),x===null?Xn.stop():Xn.start()},ne.addEventListener("sessionstart",no),ne.addEventListener("sessionend",io),this.render=function(x,y){if(y!==void 0&&y.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;Q!==null&&Q.renderStart(x,y);const H=ne.enabled===!0&&ne.isPresenting===!0,F=U!==null&&(te===null||H)&&U.begin(R,te);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(y),y=ne.getCamera()),x.isScene===!0&&x.onBeforeRender(R,x,y,te),C=Y.get(x,w.length),C.init(y),C.state.textureUnits=Ie.getTextureUnits(),w.push(C),at.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera?vt.setFromArrayCamera(y):Ge.setFromProjectionMatrix(at,an,y.reversedDepth),Dt=this.localClippingEnabled,ut=X.init(this.clippingPlanes,Dt),b=ce.get(x,g.length),b.init(),g.push(b),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const me=R.xr.getDepthSensingMesh();me!==null&&rr(me,y,-1/0,R.sortObjects)}rr(x,y,0,R.sortObjects),b.finish(),Q!==null&&Q.updateLights(C.state.lightsArray),R.sortObjects===!0&&b.sort(Fe,lt),Vt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Vt&&T.addToRenderList(b,x),this.info.autoReset===!0&&this.info.reset(),ut===!0&&X.beginShadows();const N=C.state.shadowsArray;if(ae.render(N,x,y),ut===!0&&X.endShadows(),(F&&U.hasRenderPass())===!1){const me=b.opaque,le=b.transmissive;if(C.setupLights(),y.isArrayCamera){const ge=y.cameras;if(le.length>0)for(let we=0,Pe=ge.length;we<Pe;we++){const He=ge[we];ro(me,le,x,He)}Vt&&T.render(x);for(let we=0,Pe=ge.length;we<Pe;we++){const He=ge[we];so(b,x,He,He.viewport)}}else le.length>0&&ro(me,le,x,y),Vt&&T.render(x),so(b,x,y)}te!==null&&O===0&&(Ie.updateMultisampleRenderTarget(te),Ie.updateRenderTargetMipmap(te)),F&&U.end(R),x.isScene===!0&&x.onAfterRender(R,x,y),re.resetDefaultState(),z=-1,j=null,w.pop(),w.length>0?(C=w[w.length-1],Ie.setTextureUnits(C.state.textureUnits),ut===!0&&X.setGlobalState(R.clippingPlanes,C.state.camera)):C=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,Q!==null&&Q.renderEnd()};function rr(x,y,H,F){if(x.visible===!1)return;if(x.layers.test(y.layers)){if(x.isGroup)H=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(y);else if(x.isLight)C.pushLight(x),x.castShadow&&C.pushShadow(x);else if(x.isSprite){const me=y.isArrayCamera?vt:Ge;if(!x.frustumCulled||x.intersectsFrustum(me)){F&&gt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(at);const le=ee.update(x),ge=x.material;ge.visible&&b.push(x,le,ge,H,gt.z,null,y)}}else if(x.isMesh||x.isLine||x.isPoints){const me=y.isArrayCamera?vt:Ge;if(!x.frustumCulled||x.intersectsFrustum(me)){const le=ee.update(x),ge=x.material;if(F&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),gt.copy(x.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),gt.copy(le.boundingSphere.center)),gt.applyMatrix4(x.matrixWorld).applyMatrix4(at)),Array.isArray(ge)){const we=le.groups;for(let Pe=0,He=we.length;Pe<He;Pe++){const xe=we[Pe],ke=ge[xe.materialIndex];ke&&ke.visible&&b.push(x,le,ke,H,gt.z,xe,y)}}else ge.visible&&b.push(x,le,ge,H,gt.z,null,y)}}}const fe=x.children;for(let me=0,le=fe.length;me<le;me++)rr(fe[me],y,H,F)}function so(x,y,H,F){const{opaque:N,transmissive:fe,transparent:me}=x;C.setupLightsView(H),ut===!0&&X.setGlobalState(R.clippingPlanes,H),F&&ue.viewport($.copy(F)),N.length>0&&fs(N,y,H),fe.length>0&&fs(fe,y,H),me.length>0&&fs(me,y,H),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function ro(x,y,H,F){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[F.id]===void 0){const xe=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[F.id]=new hn(1,1,{generateMipmaps:!0,type:xe?An:Ht,minFilter:Gn,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ze.workingColorSpace})}const fe=C.state.transmissionRenderTarget[F.id],me=F.viewport||$;fe.setSize(me.z*R.transmissionResolutionScale,me.w*R.transmissionResolutionScale);const le=R.getRenderTarget(),ge=R.getActiveCubeFace(),we=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor(J),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),Vt&&T.render(H);const Pe=R.toneMapping;R.toneMapping=Cn;const He=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),C.setupLightsView(F),ut===!0&&X.setGlobalState(R.clippingPlanes,F),fs(x,H,F),Ie.updateMultisampleRenderTarget(fe),Ie.updateRenderTargetMipmap(fe),st.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let ke=0,ct=y.length;ke<ct;ke++){const nt=y[ke],{object:tt,geometry:wt,material:ve,group:yt}=nt;if(ve.side===un&&tt.layers.test(F.layers)){const Je=ve.side;ve.side=Lt,ve.needsUpdate=!0,ao(tt,H,F,wt,ve,yt),ve.side=Je,ve.needsUpdate=!0,xe=!0}}xe===!0&&(Ie.updateMultisampleRenderTarget(fe),Ie.updateRenderTargetMipmap(fe))}R.setRenderTarget(le,ge,we),R.setClearColor(J,pe),He!==void 0&&(F.viewport=He),R.toneMapping=Pe}function fs(x,y,H){const F=y.isScene===!0?y.overrideMaterial:null;for(let N=0,fe=x.length;N<fe;N++){const me=x[N],{object:le,geometry:ge,group:we}=me;let Pe=me.material;Pe.allowOverride===!0&&F!==null&&(Pe=F),le.layers.test(H.layers)&&ao(le,y,H,ge,Pe,we)}}function ao(x,y,H,F,N,fe){Q!==null&&N.isNodeMaterial&&Q.setObject(x,N),x.onBeforeRender(R,y,H,F,N,fe),x.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),N.onBeforeRender(R,y,H,F,x,fe),N.transparent===!0&&N.side===un&&N.forceSinglePass===!1?(N.side=Lt,N.needsUpdate=!0,R.renderBufferDirect(H,y,F,N,x,fe),N.side=ei,N.needsUpdate=!0,R.renderBufferDirect(H,y,F,N,x,fe),N.side=un):R.renderBufferDirect(H,y,F,N,x,fe),x.onAfterRender(R,y,H,F,N,fe)}function oo(x){let y=0;for(const H of x)H.texture!==null&&y++;return y}function Li(x,y,H){y.isScene!==!0&&(y=kt);const F=be.get(x),N=C.state.lights,fe=C.state.shadowsArray,me=N.state.version,le=q.getParameters(x,N.state,fe,y,H,C.state.lightProbeGridArray),ge=q.getProgramCacheKey(le);let we=F.programs;F.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?y.environment:null,F.fog=y.fog;const Pe=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;F.envMap=B.get(x.envMap||F.environment,Pe),F.envMapRotation=F.environment!==null&&x.envMap===null?y.environmentRotation:x.envMapRotation,we===void 0&&(x.addEventListener("dispose",qe),we=new Map,F.programs=we,F.programVariants=new Map);let He=we.get(ge);if(He!==void 0){if(F.currentProgram===He&&F.lightsStateVersion===me)return co(x,le),He}else le.uniforms=q.getUniforms(x),Q!==null&&x.isNodeMaterial&&Q.build(x,H,le),x.onBeforeCompile(le,R),He=q.acquireProgram(le,ge),we.set(ge,He),F.uniforms=le.uniforms;const xe=F.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(xe.clippingPlanes=X.uniform),co(x,le),F.needsLights=Dc(x),F.lightsStateVersion=me,F.needsLights&&(xe.ambientLightColor.value=N.state.ambient,xe.lightProbe.value=N.state.probe,xe.sunLights.value=N.state.sun,xe.sunLightShadows.value=N.state.sunShadow,xe.directionalLights.value=N.state.directional,xe.directionalLightShadows.value=N.state.directionalShadow,xe.spotLights.value=N.state.spot,xe.spotLightShadows.value=N.state.spotShadow,xe.rectAreaLights.value=N.state.rectArea,xe.ltc_1.value=N.state.rectAreaLTC1,xe.ltc_2.value=N.state.rectAreaLTC2,xe.pointLights.value=N.state.point,xe.pointLightShadows.value=N.state.pointShadow,xe.hemisphereLights.value=N.state.hemi,xe.sunShadowMatrix.value=N.state.sunShadowMatrix,xe.sunShadowCascade.value=N.state.sunShadowCascade,xe.directionalShadowMatrix.value=N.state.directionalShadowMatrix,xe.spotLightMatrix.value=N.state.spotLightMatrix,xe.spotLightMap.value=N.state.spotLightMap,xe.pointShadowMatrix.value=N.state.pointShadowMatrix),F.numLightProbeGrids=oo(C.state.lightProbeGridArray),F.currentProgram=He,F.uniformsList=null,He}function yc(x,y,H,F,N){const fe=be.get(x),me=fe.currentProgram.id+","+F+","+N;let le=fe.programVariants.get(me);return le===void 0?(le=Li(x,y,H),fe.programVariants.set(me,le)):(fe.currentProgram=le,fe.uniformsList=null,fe.outputColorSpace=F,fe.toneMapping=N),le}function lo(x){if(x.uniformsList===null){const y=x.currentProgram.getUniforms();x.uniformsList=zs.seqWithValue(y.seq,x.uniforms)}return x.uniformsList}function co(x,y){const H=be.get(x);H.outputColorSpace=y.outputColorSpace,H.batching=y.batching,H.batchingColor=y.batchingColor,H.instancing=y.instancing,H.instancingColor=y.instancingColor,H.instancingMorph=y.instancingMorph,H.skinning=y.skinning,H.morphTargets=y.morphTargets,H.morphNormals=y.morphNormals,H.morphColors=y.morphColors,H.morphTargetsCount=y.morphTargetsCount,H.numClippingPlanes=y.numClippingPlanes,H.numIntersection=y.numClipIntersection,H.vertexAlphas=y.vertexAlphas,H.vertexTangents=y.vertexTangents,H.toneMapping=y.toneMapping}function Ic(x,y,H,F,N){y.isScene!==!0&&(y=kt),Ie.resetTextureUnits();const fe=y.fog,me=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?y.environment:null,le=te===null?R.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ze.workingColorSpace,ge=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,we=B.get(F.envMap||me,ge),Pe=F.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,He=!!H.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),xe=!!H.morphAttributes.position,ke=!!H.morphAttributes.normal,ct=!!H.morphAttributes.color;let nt=Cn;F.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(nt=R.toneMapping);const tt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,wt=tt!==void 0?tt.length:0,ve=be.get(F),yt=C.state.lights;if(ut===!0&&(Dt===!0||x!==j)){const ot=x===j&&F.id===z;X.setState(F,x,ot)}let Je=!1,Jn=!1;F.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==yt.state.version||N.isBatchedMesh&&ve.batching===!1||!N.isBatchedMesh&&ve.batching===!0||N.isBatchedMesh&&ve.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&ve.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&ve.instancing===!1||!N.isInstancedMesh&&ve.instancing===!0||N.isSkinnedMesh&&ve.skinning===!1||!N.isSkinnedMesh&&ve.skinning===!0||N.isInstancedMesh&&ve.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&ve.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&ve.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&ve.instancingMorph===!1&&N.morphTexture!==null||ve.envMap!==we||F.fog===!0&&ve.fog!==fe||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==X.numPlanes||ve.numIntersection!==X.numIntersection)||ve.vertexAlphas!==Pe||ve.vertexTangents!==He||ve.morphTargets!==xe||ve.morphNormals!==ke||ve.morphColors!==ct||ve.morphTargetsCount!==wt||ve.numLightProbeGrids!==oo(C.state.lightProbeGridArray)?Je=!0:(ve.outputColorSpace!==le||ve.toneMapping!==nt)&&(Jn=!0):(Je=!0,ve.__version=F.version);let Bt=ve.currentProgram;(Je===!0||Jn===!0)&&(Bt=Jn===!0?yc(F,y,N,le,nt):Li(F,y,N),Q&&F.isNodeMaterial&&Q.onUpdateProgram(F,Bt,ve));let us=!1,In=!1,Kn=!1;const Xe=Bt.getUniforms(),Mt=ve.uniforms;if(ue.useProgram(Bt.program)&&(us=!0,In=!0,Kn=!0),F.id!==z&&(z=F.id,In=!0),us||j!==x){ue.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Xe.setValue(D,"projectionMatrix",x.projectionMatrix),Xe.setValue(D,"viewMatrix",x.matrixWorldInverse);const _t=Xe.map.cameraPosition;_t!==void 0&&_t.setValue(D,on.setFromMatrixPosition(x.matrixWorld)),rt.logarithmicDepthBuffer&&Xe.setValue(D,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Xe.setValue(D,"isOrthographic",x.isOrthographicCamera===!0),j!==x&&(j=x,In=!0,Kn=!0)}if(ve.needsLights&&(yt.state.sunShadowMap.length>0&&Xe.setValue(D,"sunShadowMap",yt.state.sunShadowMap,Ie),yt.state.directionalShadowMap.length>0&&Xe.setValue(D,"directionalShadowMap",yt.state.directionalShadowMap,Ie),yt.state.spotShadowMap.length>0&&Xe.setValue(D,"spotShadowMap",yt.state.spotShadowMap,Ie),yt.state.pointShadowMap.length>0&&Xe.setValue(D,"pointShadowMap",yt.state.pointShadowMap,Ie)),N.isSkinnedMesh){Xe.setOptional(D,N,"bindMatrix"),Xe.setOptional(D,N,"bindMatrixInverse");const ot=N.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),Xe.setValue(D,"boneTexture",ot.boneTexture,Ie))}N.isBatchedMesh&&(Xe.setOptional(D,N,"batchingTexture"),Xe.setValue(D,"batchingTexture",N._matricesTexture,Ie),Xe.setOptional(D,N,"batchingIdTexture"),Xe.setValue(D,"batchingIdTexture",N._indirectTexture,Ie),Xe.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&Xe.setValue(D,"batchingColorTexture",N._colorsTexture,Ie));const jt=H.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&K.update(N,H,Bt),(In||ve.receiveShadow!==N.receiveShadow)&&(ve.receiveShadow=N.receiveShadow,Xe.setValue(D,"receiveShadow",N.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&y.environment!==null&&(Mt.envMapIntensity.value=y.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=cg()),In){if(Xe.setValue(D,"toneMappingExposure",R.toneMappingExposure),ve.needsLights&&Rc(Mt,Kn),fe&&F.fog===!0&&se.refreshFogUniforms(Mt,fe),se.refreshMaterialUniforms(Mt,F,Ae,Ce,C.state.transmissionRenderTarget[x.id]),ve.needsLights&&ve.numLightProbeGrids>0){const ot=E;let _t=0;for(const mn of C.state.lightProbeGridArray)mn.texture!==null&&(ot.textures[_t]=mn.texture,ot.min[_t]=mn.boundingBox.min,ot.max[_t]=mn.boundingBox.max,ot.resolution[_t]=mn.resolution,_t++);for(const mn in ot)ot[mn].length=_t;Mt.probesSH.value=ot.textures,Mt.probesMin.value=ot.min,Mt.probesMax.value=ot.max,Mt.probesResolution.value=ot.resolution}zs.upload(D,lo(ve),Mt,Ie)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(zs.upload(D,lo(ve),Mt,Ie),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Xe.setValue(D,"center",N.center),Xe.setValue(D,"modelViewMatrix",N.modelViewMatrix),Xe.setValue(D,"normalMatrix",N.normalMatrix),Xe.setValue(D,"modelMatrix",N.matrixWorld),F.uniformsGroups!==void 0){const ot=F.uniformsGroups;for(let _t=0,mn=ot.length;_t<mn;_t++){const uo=ot[_t];Be.update(uo,Bt),Be.bind(uo,Bt)}}return Bt}function Rc(x,y){x.ambientLightColor.needsUpdate=y,x.lightProbe.needsUpdate=y,x.sunLights.needsUpdate=y,x.sunLightShadows.needsUpdate=y,x.directionalLights.needsUpdate=y,x.directionalLightShadows.needsUpdate=y,x.pointLights.needsUpdate=y,x.pointLightShadows.needsUpdate=y,x.spotLights.needsUpdate=y,x.spotLightShadows.needsUpdate=y,x.rectAreaLights.needsUpdate=y,x.hemisphereLights.needsUpdate=y}function Dc(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(x,y,H){const F=be.get(x);F.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),be.get(x.texture).__webglTexture=y,be.get(x.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:H,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,y){const H=be.get(x);H.__webglFramebuffer=y,H.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(x,y=0,H=0){te=x,Z=y,O=H;let F=null,N=!1,fe=!1;if(x){const le=be.get(x);if(le.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(D.FRAMEBUFFER,le.__webglFramebuffer),$.copy(x.viewport),Ee.copy(x.scissor),De=x.scissorTest,ue.viewport($),ue.scissor(Ee),ue.setScissorTest(De),z=-1;return}else if(le.__webglFramebuffer===void 0)Ie.setupRenderTarget(x);else if(le.__hasExternalTextures)Ie.rebindTextures(x,be.get(x.texture).__webglTexture,be.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Pe=x.depthTexture;if(le.__boundDepthTexture!==Pe){if(Pe!==null&&be.has(Pe)&&(x.width!==Pe.image.width||x.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(x)}}const ge=x.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(fe=!0);const we=be.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(we[y])?F=we[y][H]:F=we[y],N=!0):x.samples>0&&Ie.useMultisampledRTT(x)===!1?F=be.get(x).__webglMultisampledFramebuffer:Array.isArray(we)?F=we[H]:F=we,$.copy(x.viewport),Ee.copy(x.scissor),De=x.scissorTest}else $.copy(ye).multiplyScalar(Ae).floor(),Ee.copy(Ze).multiplyScalar(Ae).floor(),De=et;if(H!==0&&(F=W),ue.bindFramebuffer(D.FRAMEBUFFER,F)&&ue.drawBuffers(x,F),ue.viewport($),ue.scissor(Ee),ue.setScissorTest(De),N){const le=be.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+y,le.__webglTexture,H)}else if(fe){const le=y;for(let ge=0;ge<x.textures.length;ge++){const we=be.get(x.textures[ge]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ge,we.__webglTexture,H,le)}}else if(x!==null&&H!==0){const le=be.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,le.__webglTexture,H)}z=-1};function fo(x){const y=be.get(x);return(y.__readFormat!==x.format||y.__readType!==x.type)&&(y.__readFormat=x.format,y.__readType=x.type,y.__formatReadable=rt.textureFormatReadable(x.format),y.__typeReadable=rt.textureTypeReadable(x.type)),y}this.readRenderTargetPixels=function(x,y,H,F,N,fe,me,le=0){if(!(x&&x.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=be.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&me!==void 0&&(ge=ge[me],Array.isArray(ge)&&(ge=ge[0])),ge){ue.bindFramebuffer(D.FRAMEBUFFER,ge);try{const we=x.textures[le],Pe=we.format,He=we.type;x.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+le);const xe=fo(we);if(xe.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=x.width-F&&H>=0&&H<=x.height-N&&D.readPixels(y,H,F,N,ie.convert(Pe),ie.convert(He),fe)}finally{const we=te!==null?be.get(te).__webglFramebuffer:null;ue.bindFramebuffer(D.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(x,y,H,F,N,fe,me,le=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=be.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&me!==void 0&&(ge=ge[me],Array.isArray(ge)&&(ge=ge[0])),ge)if(y>=0&&y<=x.width-F&&H>=0&&H<=x.height-N){ue.bindFramebuffer(D.FRAMEBUFFER,ge);const we=x.textures[le],Pe=we.format,He=we.type;x.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+le);const xe=fo(we);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ke),D.bufferData(D.PIXEL_PACK_BUFFER,fe.byteLength,D.STREAM_READ),D.readPixels(y,H,F,N,ie.convert(Pe),ie.convert(He),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);const ct=te!==null?be.get(te).__webglFramebuffer:null;ue.bindFramebuffer(D.FRAMEBUFFER,ct);const nt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await gf(D,nt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ke),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,fe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ke),D.deleteSync(nt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,y=null,H=0){const F=Math.pow(2,-H),N=Math.floor(x.image.width*F),fe=Math.floor(x.image.height*F),me=y!==null?y.x:0,le=y!==null?y.y:0;Ie.setTexture2D(x,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,me,le,N,fe),ue.unbindTexture()},this.copyTextureToTexture=function(x,y,H=null,F=null,N=0,fe=0){let me,le,ge,we,Pe,He,xe,ke,ct;const nt=x.isCompressedTexture?x.mipmaps[fe]:x.image;if(H!==null)me=H.max.x-H.min.x,le=H.max.y-H.min.y,ge=H.isBox3?H.max.z-H.min.z:1,we=H.min.x,Pe=H.min.y,He=H.isBox3?H.min.z:0;else{const Xe=Math.pow(2,-N);me=Math.floor(nt.width*Xe),le=Math.floor(nt.height*Xe),x.isDataArrayTexture?ge=nt.depth:x.isData3DTexture?ge=Math.floor(nt.depth*Xe):ge=1,we=0,Pe=0,He=0}F!==null?(xe=F.x,ke=F.y,ct=F.z):(xe=0,ke=0,ct=0);const tt=ie.convert(y.format),wt=ie.convert(y.type);let ve;y.isData3DTexture?(Ie.setTexture3D(y,0),ve=D.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(Ie.setTexture2DArray(y,0),ve=D.TEXTURE_2D_ARRAY):(Ie.setTexture2D(y,0),ve=D.TEXTURE_2D),ue.activeTexture(D.TEXTURE0),ue.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,y.flipY),ue.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),ue.pixelStorei(D.UNPACK_ALIGNMENT,y.unpackAlignment);const yt=ue.getParameter(D.UNPACK_ROW_LENGTH),Je=ue.getParameter(D.UNPACK_IMAGE_HEIGHT),Jn=ue.getParameter(D.UNPACK_SKIP_PIXELS),Bt=ue.getParameter(D.UNPACK_SKIP_ROWS),us=ue.getParameter(D.UNPACK_SKIP_IMAGES);ue.pixelStorei(D.UNPACK_ROW_LENGTH,nt.width),ue.pixelStorei(D.UNPACK_IMAGE_HEIGHT,nt.height),ue.pixelStorei(D.UNPACK_SKIP_PIXELS,we),ue.pixelStorei(D.UNPACK_SKIP_ROWS,Pe),ue.pixelStorei(D.UNPACK_SKIP_IMAGES,He);const In=x.isDataArrayTexture||x.isData3DTexture,Kn=y.isDataArrayTexture||y.isData3DTexture;if(x.isDepthTexture){const Xe=be.get(x),Mt=be.get(y),jt=be.get(Xe.__renderTarget),ot=be.get(Mt.__renderTarget);ue.bindFramebuffer(D.READ_FRAMEBUFFER,jt.__webglFramebuffer),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let _t=0;_t<ge;_t++)In&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.get(x).__webglTexture,N,He+_t),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.get(y).__webglTexture,fe,ct+_t)),D.blitFramebuffer(we,Pe,we+me,Pe+le,xe,ke,xe+me,ke+le,D.DEPTH_BUFFER_BIT,D.NEAREST);ue.bindFramebuffer(D.READ_FRAMEBUFFER,null),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(N!==0||x.isRenderTargetTexture||be.has(x)){const Xe=be.get(x),Mt=be.get(y);ue.bindFramebuffer(D.READ_FRAMEBUFFER,I),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let jt=0;jt<ge;jt++)In?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xe.__webglTexture,N,He+jt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xe.__webglTexture,N),Kn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.__webglTexture,fe,ct+jt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mt.__webglTexture,fe),N!==0?D.blitFramebuffer(we,Pe,we+me,Pe+le,xe,ke,xe+me,ke+le,D.COLOR_BUFFER_BIT,D.NEAREST):Kn?D.copyTexSubImage3D(ve,fe,xe,ke,ct+jt,we,Pe,me,le):D.copyTexSubImage2D(ve,fe,xe,ke,we,Pe,me,le);ue.bindFramebuffer(D.READ_FRAMEBUFFER,null),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Kn?x.isDataTexture||x.isData3DTexture?D.texSubImage3D(ve,fe,xe,ke,ct,me,le,ge,tt,wt,nt.data):y.isCompressedArrayTexture?D.compressedTexSubImage3D(ve,fe,xe,ke,ct,me,le,ge,tt,nt.data):D.texSubImage3D(ve,fe,xe,ke,ct,me,le,ge,tt,wt,nt):x.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,fe,xe,ke,me,le,tt,wt,nt.data):x.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,fe,xe,ke,nt.width,nt.height,tt,nt.data):D.texSubImage2D(D.TEXTURE_2D,fe,xe,ke,me,le,tt,wt,nt);ue.pixelStorei(D.UNPACK_ROW_LENGTH,yt),ue.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Je),ue.pixelStorei(D.UNPACK_SKIP_PIXELS,Jn),ue.pixelStorei(D.UNPACK_SKIP_ROWS,Bt),ue.pixelStorei(D.UNPACK_SKIP_IMAGES,us),fe===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0&&D.generateMipmap(ve),ue.unbindTexture()},this.initRenderTarget=function(x){be.get(x).__webglFramebuffer===void 0&&Ie.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Ie.setTextureCube(x,0):x.isData3DTexture?Ie.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Ie.setTexture2DArray(x,0):Ie.setTexture2D(x,0),ue.unbindTexture()},this.resetState=function(){Z=0,O=0,te=null,ue.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=ze._getUnpackColorSpace()}}const Gt=Math.PI*2,{sin:Me,cos:Ue,pow:ug,abs:xc}=Math,On=(...i)=>new k(...i),Pt=(i,e,t)=>tr.smoothstep(t,i,e),vc={value:0};let ml=1729;const it=()=>(ml=Math.imul(ml,1664525)+1013904223>>>0)/4294967296,Zi=new Oe,Di=(i,e)=>Zi.set(i).multiplyScalar(e).clone(),Ls=(i,e)=>Math.sign(i)*ug(xc(i),e);class Ut{positions=[];colors=[];indices=[];point(e,t,n,s){return this.positions.push(e,t,n),Zi.set(s),this.colors.push(Zi.r,Zi.g,Zi.b),this.positions.length/3-1}surface(e,t,n,s=!0){const r=this.positions.length/3;for(let a=0;a<e;a++)for(let o=0;o<t;o++){const c=this.point(...n(a,Gt*o/t,o)),l=o===t-1?c-t+1:c+1;a&&this.indices.push(c-t,c,l,l,l-t,c-t)}if(s){const a=r+(e-1)*t;for(let o=1;o<t-1;o++)this.indices.push(r,r+o,r+o+1,a,a+o+1,a+o)}return this}profile(e,t,n,s=1){return this.surface(e.length,t,(r,a)=>{const[o,c,l=c,f=0,h=0,d=n]=e[r];return[f+c*Ls(Ue(a),s),o,h+l*Ls(Me(a),s),d]})}sweep(e,t,n,s=[1,0,0],r=1){let a=On(...s),o,c;return this.surface(e.length,t,(l,f,h)=>{const[d,A,m,v,p=v,u=n]=e[l];return h||(c=On(...e[Math.min(l+1,e.length-1)]).sub(On(...e[Math.max(0,l-1)])).normalize(),xc(c.dot(a))>.999&&(a=On(0,1,0)),o=a.clone().cross(c).normalize(),a=c.clone().cross(o)),[...On(d,A,m).addScaledVector(a,v*Ls(Ue(f),r)).addScaledVector(o,p*Ls(Me(f),r)).toArray(),u]})}organic(e,t,n,s,r,a,o,c=10,l=7,f=.1,h=0){const d=it()*Gt;return this.surface(l,c,(A,m)=>{const v=A/(l-1),p=(v-.5)*2.86,u=Ue(p)*(1+f*(.6*Me(3*m+d+v)+.35*Ue(m*5-2*v)+it()*.26));return[e+s*u*Ue(m)+h*Me(p),t+r*(Me(p)+f*u*.31*Ue(m*4+d)),n+a*u*Me(m),Di(o,.62+.54*v)]})}leaf(e,t,n,s,r,a,o,c){const l=Ue(s),f=Me(s),h=(M,S,E,b)=>this.point(e+l*r*M-f*o*E,t+a*S,n+f*r*M+l*o*E,Di(c,b)),d=h(0,0,0,.43),A=h(.46,.58,1,.92),m=h(.46,.58,-1,1.08),v=h(1,1,0,1.44),p=h(.49,.82,0,1.24),u=h(.49,.48,0,.67);return this.indices.push(d,A,p,p,A,v,d,p,m,m,p,v,d,u,A,u,v,A,d,m,u,m,v,u),this}geometry(){const e=new Tn;return e.setAttribute("position",new Zt(this.positions,3)),e.setAttribute("color",new Zt(this.colors,3)),e.setIndex(this.indices),e.computeVertexNormals(),e}mesh(e,t=!0){const n=new Nt(this.geometry(),e);return n.castShadow=t,n.receiveShadow=!0,n}}function ni({color:i=16777215,rim:e=.12,gloss:t=.04,vertex:n="",fragment:s="",declarations:r="",uniforms:a={}}={}){const o=new fu({vertexColors:i===16777215,color:i});return o.customProgramCacheKey=()=>[e,t,n,s,r].join("|"),o.onBeforeCompile=c=>{Object.assign(c.uniforms,{time:vc},a);const l=`uniform float time; varying vec3 pos;
`;c.vertexShader=l+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      pos=position;
      ${n}`),c.fragmentShader=l+r+`
`+c.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eye=normalize(vViewPosition);
      float edge=pow(1.-max(0.,dot(normal,eye)), 2.4);
      float shine=pow(max(0.,dot(normal,normalize(eye+vec3(-.49,.8,.4)))),24.);
      outgoingLight+=${e.toFixed(4)}*edge*(diffuseColor.rgb+.28)*vec3(1.,.86,.69)
                    +${t.toFixed(4)}*shine*vec3(1.,.95,.8);
      ${s}
      #include <opaque_fragment>`)},o}const Mc=ni({rim:.22,gloss:.105}),Ta=ni({rim:.085,gloss:.015}),Ur=ni({rim:.13,gloss:.02,vertex:`
  transformed.x+=.058*sin(time*1.52+pos.z*1.67+pos.x)*smoothstep(.3,3.,pos.y);
`}),Ec=new Fi(2,2).rotateX(-Math.PI/2),Ws=new Map;function kn(i,e,t,n,s,r,a=.45,o=2822206,c=!1){const l=[o,a,c].join();Ws.has(l)||Ws.set(l,new Wn({uniforms:{tint:{value:new Oe(o)},alpha:{value:a}},vertexShader:`varying vec2 p;void main(){p=uv*2.-1.;vec4 loc=vec4(position,1.);
      #ifdef USE_INSTANCING
        loc=instanceMatrix*loc;
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*loc;}`,fragmentShader:`varying vec2 p;uniform vec3 tint;uniform float alpha;
      void main(){float f=max(1.-dot(p,p),0.);gl_FragColor=vec4(tint,alpha*f*f);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:c?Or:Si}));const f=new Nt(Ec,Ws.get(l));return f.position.set(e,t,n),f.scale.set(s,1,r),i.add(f),f}function hg(i,e){const t=[];for(const n of Ws.values()){const s=i.children.filter(a=>a!==e&&a.material===n);if(s.length<2)continue;const r=new $l(Ec,n,s.length);r.frustumCulled=!1,i.remove(...s),i.add(r),t.push({batch:r,list:s})}return()=>{for(const{batch:n,list:s}of t){n.count=0;for(const r of s)r.visible&&(r.updateMatrix(),n.setMatrixAt(n.count++,r.matrix));n.instanceMatrix.needsUpdate=!0}}}function $s(i,e){return i=(i-6.12)/3.67,e=(e+.12)/4.38,Math.hypot(i,e)+.047*Me(e*5+i*3)+.036*Ue(i*7-e*3)}function dg(i,e){return Math.max(-i-4.42+.79*Ue(e*1.24)+.32*Me(e*2.14),Math.abs(e+.16)-5.44+.46*Me(i*1.73)+.29*Ue(i*2.38),i-7.43)+.09*Me(e*4+i*4)+.037*Ue(i*9-e*5)}const pg=(i,e)=>1-tr.smoothstep($s(i,e),.47,.83);function Ag(){const i=ni({color:16711422,rim:0,gloss:0,declarations:`
    float hash(vec2 p) {
      vec3 p3=fract(vec3(p.xyx)*.1031);
      p3+=dot(p3,p3.yzx+33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                 mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
  `,fragment:`
    vec2 p=pos.xz;
    float x=p.x,z=p.y;
    vec2 uv=p/1.42+vec2(.48,.5);
    vec2 tile=floor(uv);
    vec2 q=abs(fract(uv)-.5);
    float seam=1.-smoothstep(.487,.503,max(q.x,q.y));
    float check=mod(tile.x+tile.y,2.);
    vec3 pavement=mix(vec3(.094,.091,.13),vec3(.147,.142,.196),check);
    pavement*=.93+.07*hash(tile);
    pavement*=.77+.23*seam;
    float l=max(max(-x-4.42+.79*cos(z*1.24)+.32*sin(z*2.14),abs(z+.16)-5.44+.46*sin(x*1.73)+.29*cos(x*2.38)),x-7.43)
            +.09*sin(z*4.+x*4.)+.037*cos(x*9.-z*5.);
    float grassNoise=noise(p*2.1)*.34+noise(p*.64)*.46+.06*hash(floor(p*16.))+.07;
    vec3 lawn=mix(vec3(.13,.55,.079),vec3(.418,.786,.081),smoothstep(.17,.89,grassNoise));
    lawn=mix(lawn,vec3(.69,.93,.169),.62*(1.-smoothstep(.02,.12,l)));
    pavement*=.75+.25*smoothstep(-.015,.24,abs(l));
    pavement=mix(pavement,vec3(.043,.226,.096),smoothstep(-.082,-.055,l));
    pavement=mix(pavement,lawn,smoothstep(-.014,.012,l));
    vec2 v=(p-vec2(6.12,-.12))/vec2(3.67,4.38);
    float r=length(v)+.047*sin(v.y*5.+v.x*3.)+.036*cos(v.x*7.-v.y*3.);
    pavement*=.62+.38*smoothstep(1.06,1.18,r);
    pavement=mix(pavement,vec3(.56,.392,.305),1.-smoothstep(1.083,1.09,r));
    pavement=mix(pavement,vec3(.98,.809,.567),1.-smoothstep(1.06,1.075,r));
    pavement=mix(pavement,vec3(.8,.574,.359),1.-smoothstep(1.006,1.035,r));
    vec3 light=outgoingLight;
    outgoingLight=light*pavement;
    if(r<1.01){
      float t=time*.55;
      vec2 w=p*vec2(1.47,2.75);
      float a=noise(w+vec2(t,.44*t)), b=noise(w*1.24-vec2(.46*t,t));
      float caustic=abs(a+b-1.);
      float foam=r+.014*sin(w.x*4.+t*2.)+.017*sin(w.y*3.-t)+.02*(a-b);
      vec3 blue=mix(vec3(.006,.29,.705),vec3(.005,.738,.896),smoothstep(.13,.86,r+.064*a));
      blue=mix(blue,vec3(.179,.949,.856),smoothstep(.77,.99,foam));
      blue+=.049*(a+b-.85)+vec3(.028,.083,.062)*(1.-smoothstep(.016,.062,caustic));
      float white=smoothstep(.953,.966,foam)+.56*(1.-smoothstep(.004,.012,abs(foam-.878)))*smoothstep(.32,.69,b);
      white+=.47*smoothstep(1.52,1.66,a+b)+.76*smoothstep(.855,.922,noise(p*vec2(2.3,12.)+t));
      blue=mix(blue,vec3(.87,1.,.99),min(white,1.));
      outgoingLight=mix(outgoingLight,blue*(.49+.56*light),1.-smoothstep(.995,1.006,r));
    }
    outgoingLight*=.98+.04*hash(floor(120.*p));
  `}),e=new Nt(new Fi(160,160).rotateX(-Gt/4),i);return e.receiveShadow=!0,e}const gg="data:application/octet-stream;base64,SQkK4ccfXgIn4c8hCQIo4uMbkQJH4Qge6gKk4YAdYwE44bceigSs4V8fWwAb4nAf6gYg4TIhZQTi4X8hZQat4V0iigCK4YkjTQNE4uUkggOC4nYbUQS94cocVASa4owcQwC14vcdT/9B4vYhY/+N4hUgAf/p4j0hwQdP458hPf614cEidwXa4sojXP+S4okjdwYT4jokSwGE4jIl+QFa43wawQMy4sAcyQU74g8evgY+4mMk5wQ65NAmrP9M5KMnHwHr4ksbTgFA4zcbrwWA4zYcHgee44geVf534+MjQgfc5OwlO/7A45kl0QVN4wAmFQRw5NwZHwI95JEamwCV4/wbkP+X5P8b2P7u5E4dEv6a4xQfTAie5dofPf0z5HgkWQd65WUZbgN65IMaGAaD5Z0au//n5JocLQhm5JMdaAge5Pwhcwiw5HsheP355IsjSwid5b4lhP3T5GAn2P6+5UcnMQVF5cQpt//k5DworgLQ5NAZBAUq5t0ZkwAl5QYbLAf35Nkg+wg+5tokHf0T5hElsQcQ5eolhAZv5oUo6fzC5RYp4P2s5XsqagGy5WUrJ/+F5mAa0waP5iEdxQhT5sgdmf2c5QYfEAm85hQk8/xY548nhQWJ5TIoxQNA5oksmv1F5hstXQCD5vMt4P715k4Z/gGq5koZWgRv5wcbDf9z5sUbDghu5hQcS/5m5xgfPP0+51Ej0giQ564i4/zT5zYkWgi257YnE/xx55UqnvuS5oIqAQPc5ngsW/yH52ounQGZ5zAudPzI57cZtQXA6EgaQAA+5w4fTAkA524gZAn65twhRQma6PMm8vvN5mAotAQ36JssCPsV57QsVgJf5wYvZABD574usP3c6EMx6f5q6F0ZZAOT6MEaBAdi6M4b8gdP6NscBv7v6D8fCQqX6AshXQql6NcjuPyJ6PUmFQZI6RUtnfrJ6FkudPvn6AYxtgBs6bsZRgId6dkZKwUw6PYdEwl16ZQdG/7j6AAgXf3/6Oki9Ql16N0k1Qf56FYoNwUE6d8qkPpC6KIqIAQX6S0xxv1B6oQaTAFM6p0byP+c6ZgbQwdK6ZobDf9m6T4dmgiD6qceWf516YsgiArS6eIhgAo+6hQj+gkq6hEjWv226f4kYweV6cEm3fuG6UIqkQQn6m4sQfoa6kct9QN96N4tAAPg6Skw3wKZ6bswf/xF6cgwzQHQ6DUxxP9V6mgaxQTR6hYdLv+L6vgdBwk66mAfQgoH65whUwoT6jAk/ggt6p8lagbz6lEmPPwj6ognXgWG6kIpwQT86VwqVvrV6psaWgOa60kcwwDX6s0cTgdY63IeFglo6x0ib/5O6ywjcwl169Ejzv2z6sUkBwdg654omwRK68Uo5PqJ60AtQfqq6/Uv4vqR6q8vhAOv6oAwgPte62I0dQIJ6zwzgfwB6yZJh//86qJJdgP46qZK7fy56l5LxP+e6qpQ0QCq6htNDwP76h1OEAa16jhO1P3y6gZPyPvY6gRR1QRZ64lUmQXz6p1TKQPg6vlSI/7M68kbigKr69ob5gSY6mMbQwYm7AkeYAY77Ogebwiq67Afwgkf7JEeHwD861oiEP+C69kjdQjN6/kjUgYh668ljwVw6y0sRgSj69oqM/pR7HI0fgMk6wo1agGG6/JGQQN+6/pG1/5066xIlPuB6yBIrAVK64hKqwaK63xLsvl962pQgPl765ZR6QcO7LNV+/k16xhTuvuH68xVrvwD7OhXbAPs64xXjf1i7BtZ/f8764xVnAFx7CAdMASy7Age/wER7HohogmF7JsisQUG7GckRwXd6ykmrgRL7CUmD/1p7P4oDgT57Hoopvte7eopA/t67SgukPq87DgvkvoV7MMuLwSX7M41YfzG6wU2uf2J7PZDEgAP7J5FHf0E7EhF0wJA7OJFPgY17D9G9/oY7MpH8AdW7MtJ7ffJ619MAAlh7MBNGveV7HlPBAsi7EJSpgn267VT+PgK7LpVkgci7EdXGAbk7JkevAOr7FgfqQX+7IogmQeq7FogvgjK7AAhWAUI7cEgkwJL7I4i1wjO7IMimwC57Iciugfo7CMjkAN27MsjE/+t7TImDv+47LUlqAMa7Z0nWwOX7WgqfgM+7dsriPrt7MQxYAT47fkwiPpm7fE5YP8t7cJCqgI77eBDsvpG7QJFzQjH7IVHBPhz7FFJ1AlX7XBKsPWp7JpMDgs67Y9Od/Wc7GBS8/ZZ7MxUOgkQ7ZdXqvgq7VtaO/257KpZdAMV7RgkiAAR7dQjJALX7S0mDwEs7QYlfwLR7YknbQIO7T8myf0R7XosCATC7cI1cPui7lA5TPy17Wc5cQK27dRBIv8J7mRBaAMQ7atD1wUz7chEafma7WZHWQsq7qFGzvVb7W1KBAzH7XBRx/T+7ONSXgsr7bZVD/cu7TVXsAkh7s5Zf/gq7cJZNga17ZFbyP+e7Vpb+AKy7msqtAK17jcsZAPu7TouKwTQ7c8wkARS7mg01PrN7jQ7nAHy7fs5yP3o7oM7Iv+H7Ro60wBO7dFCB/3T7ntAav2Q7oVB4/qe7l1BmgaI7rZCsPj77S9FJ/eE7pxIcfTx7mpKOw7U7dhMFQ0P7lhQbw3x7TVVPwxN7u5XXvYP7RJZifoX7k5bhwZG7ppbSvv77gldCP0X7qwmHwDH7lUoxv3h7ucosgFH7sgog/xp78MqSvzs7mwwmfqv7yc0gfpe7q40uARj7f80JwSG7iI5uANR79M6Cv0578FCgApy75BDBvaW7iJFkAuF7zFNIQ+L7oJRtvNq7mVTfg1q76xTEPMJ7jdVRPWN77lWzg247ohYnQvq7WhZOAlF7x1amPa971NcjPj27i9dxQMo74tdqf+27qMnK//H7wApDP/J7tYnfADI7yopXAAz8OAp+P1Z8PcqD/0O7zotNvvG8FAvQQTb78MuFfs/7y0xvwTX70A4/AT77904LvvR7kQ6GQM68C881f0Q8ME8Yf+y72E8ZACk7z0/hP9E7xhAIAXP705A7fnN7ihC1Qjv70pFLvQX7zBHeQ1e8K1GA/Pw7hJKhvNg8HFL1/Hq7j9NMfN8751RBA8k8IRXm/Me7wJbzQmF77Nc0we78BVe+/mE8IheHfx58KIpKAAf8JwqwAEt8JUsCQPg8HMsf/wO8Rgzhfof8GE2RwV58E06wPsN8MI7qwJX8MU8swGV8Aw9EP6L8KY9Jf5P8LY9+QAy8FE+rgHC7yM/DgKv8Gk+TARH8Ig+Af4k8FVBaffj8ItI7vFI8DRQ0fHW8IRVLPI48IJYmg3G8E1bFQwc8HRelQMa8fUp8f4Z8fgpcQAZ8eAqvAEc8cwquP2t8SMu1Ptz8G40UgVY8H45uwRC8b07uwMU8Rc81Pzc8LQ9KwM/8Uc+h/tP8JY/WgfR8IZAOQpq8Xo/L/i98ZRB+fRt8OVDNg258IdDa/RY8D9INQ+98H5PSBC38ChUzA+c8cRZdfMR8NxZNfVj8cFcdfZo8I9c/Qmw8MtdPQiY8btfE/7p8E5fdQCn8e0C5v+N8cICigQ28TkExQBe8YADFgaI8YAEL/4e8fQEfwUg8WgGov8j8TYHcgU38RAImACQ8e4IWwWa8X4IUf6M8SEIzwe+8acptP7C8cgrD/0q8cUsHQPM8XctwAMq8tkwA/um8RMx6wT78gY7Zvv28GU8GAPz8aw8K/w38ipADPb18DFGCg/r8cRFDPJX8sRKafCq8hVOA/Cx8bhS3PAt8vZXtw/x8NNe8QVG8uoB3f8P8pgCKQig8cQDOggc8hEDmf0B8mcE1wkX8hEFd/xT8pIGlAqu8S0HSv1/8ZgGcQh98pYHw/uq8lMInQoe8rgJsAZz8n4J7Ajh8ekJc/+D8osJ0/zd8fcJygHf8f0f3/8S8vofQf428lIgggLe8TohQQBd8tkjXAIy8qUhFf7F8nklp/1d8rYligBe8n0nFgNx8jEmLf/Q8TApTgA+8jkohP7T8R0q3gFe8s0ryQPJ8WIrqQJK8u4qI/1m8pwtBvzF8aU3vAVD8mA3UfrH8ts63QRz8Vw4jvqr8aY7Jvyv8vY8N/tB8Qc9cwMu8qQ97PrK8nQ+Bfg68YdBGAwa8R9LaxB08zdT2hHJ8vtSMPCH8lpXdPFa805aYvK+8T9aBg7S8jJcQvSi8n9dyAs+8lVfxQdl8kxg3wN58ncBpAGM8nEB/wWM85QBJ/0h8/sC1vuj8tkCDgot894E+Poy85sJJQrK8qYKnASW8pYLcAAH8wIMsf4W82ANGwAy8ysNmgES8/oQ8v/v8rgQGQGg8m4aRgAG8p4fNgHC8p8aB/8U84kfEPzT8mEhdfwY8zAktASF8vIk1wLm8uUojfzw8tssAwX68sYs+ft38gMvtgQw84swAPuS8uUxWwUH9I01PAYB9Ps2FQY088Y74wQ582A8RPuE8mc8qARN8k49nAXo8aE+qAi+8tRB7A338+8/kfR88uhDg/Jt8s5EnQ9m8sFH+vDv85FKhe8j8tVPVhGg8lVV8xBt8+NcQA0y8kpe/gk98s5emvh+8ihgSvxF8zQBBP8C9JAA3gDx89AAtgff8qoBcAgy9CgBcAmp8zkCyAo689EDiws584EFzwtx9BsG3vne8+0GUQw+8zYHx/pV8wQIngvr85MJBwtA87YKIgeG8zUJP/vu8loL+AKb86ELJASJ8+wLbP2e80gN6QLo8zwQTwSc8xIOaf4Z80oRjgKm84wUhv4p89QU7/8Z87QUDAG28n4bzQFO8+4UdAKM888apwMq84Mbjf3I8x4brfzJ8igg5ANk8w0lCPx88/UgZfu38wQn2ga78l0nvgRV8zMqSQZf84kpl/sH9Dgt5Poa84UuRQUT9KYwZQZn82MxugUb88wzxQUp9GY6RAVd87I7a/tE9KY88vk29LE+8vW+86tCX/KP8nNI/xBj8yBL7hG6899VOPDD8jddbPW987lgfAbj8sBgugDz84wAVQWI9OcBtPvR9O0BVQsA9IIDDwxJ9LcDZ/rq9NkISwyf9B0JYPpK9NYKAwk69FQLMQYP9J8MHP0L9F0MGASg87gR5QOl9GUUFf3e8xQVvQOP9DYccPtF87scpwPK8zIgeAUB9HIjWQaM9Iom7AdT9PYklPoW9A4pe/qZ9CkunAfI83AvBfuY9Bgxffr49Co6Avu+9Ik77fox9FU8ZwZ284Y+wArx9H4+IAyJ85xAeg2P9KJBFw8U9AZGgPAq9WZJlBLn86JPWxLy9BxR4e5k9eVYdvBP8xZbug609FFeBvUQ9PBfYQlv9JBhaAMF9F1hoP4c9WEAFP9L9SIA9ANZ9ecA5vzw9NICOAz+9N4CgfrR9HYHuPk49YYKdApb9HENIQQX9UoMBPyQ9HUOBf2b9DQRSAWc9C8RIv3A9BUV3ARh9JAarQRF9TcabfvR9LEfIPrU9BgfQwbY9M4qWQgP9ZMqZfkQ9dovGvq99Gk1QvoG9VU9b/fG81g9uggG9mVAwvIk9GpDAxAX9uZDbfAZ9GhGVhFb9U9Nru5I9bVUfhJA9JRXMhHQ9DZaQhBp9etbbg+M9SZefw2t9RZhGfmB85hgNPti9rQCNPr59KEE7AxR9iMFUfnY9ZsJHfpo9rsL6gbg9MILzAVE9dkNGAUG9hkPCPz99QgUGvxn9XQZeQX+9bIjDPnb9cUk8gj/9Gsk3/mZ9dIm8/jJ9ZEoQwlm9g4qRvi/9UgtEPkt9l0yovm/9F8zrAZq9ow1awe69d42SvqH9Rs5zAWD9to4pfq/9A87gwXy9LA7GgZ59mM7GPrH9V1EVxFP9TNcffL89sdfaPU69JpfZ/dL9nVi+/++9goAfwBj9VwAuAcG9ksB6Qqj9tQGRA0P9V8H5wxo9tMHVvkc9kMMZ/uy9bgMaQU09tAPMAYW9nARUAbe9v0Y4fpH9eAc8AWl9iEcJPoa9fgj+Acb9psuBQkq98UvZPiB9bAzH/pB9Sg2kQYC99Y5nfpt9rU6Xwaj9mhBBhCh9tlBXPFK9R5JFO8m+I5IN+6P9dFMFhMS9mhRPRNh9iBfzgzA9LdfoQrI9bNhIfvo9TViCf5j91gA0v3I9gAAcAVc9o8BVvt89jED2QxN9/UEUQ149jII/Qyx9m4JTAzT9fIJowto9icLcAm39zoM+fr29nUMHwYj9ywUnPsn9gwV5AXI9s0c2gYp9l4faAcM9oQfWPlS99wqQQp099ss1PcR9mQxcgj49s84hAZw92Y6Kfpb+Mo7zPd49tw8sAp09709vgzZ9mU+Z/R79v9Fbe/l9dVGTxKM9wtM/O0E9XdUQO/W9hpXgRLR9thZYRHh999blRD69phe5/ML9ihhxwh+9zwA/AeG9rMAqQnj+D0Buvvw+EECefrW9uoB3AvT+FAMYgZe98wQvgZh94wPk/v39t0YNwa+95AaS/qh95QiLfg/97MmxffZ97kuJgqT+EsyGfjj9hwzoAhj+G46DQjO+Ck7bfiK9xE97PUp9iM/ww2K+Lo+QfOu+VFEHu/n9wNQ1O2p91tUZxPt9npTXe45+GVWle6+9npXXe9W93lbD/Ef991dow7A9w1e7vKw+KRfTg1w949gSQvU+Bpi7vgh9j1iKwR8+QgAagVN94MDqPkE+r0Du/ly+WUHNQ179zsJpPmE+GkKNgvg99ILCwdS91MN9wWp+FIOXPvD+OMQd/v69zoVZwaq92Mamwbx9+YgLgku+Ckfkvgc9/AjsAmf+AclSPdl90onVAr39+E4CPpa9u45Awbv+ck/0fHh+A9HTROm96JJfhO499pMyxPX9xpZnO/09+xgtfZ/+I5h8gn29hxi0wZJ+AsFNvkM+XkHLvni+HoJSgyu+HYQ3wbu9ysS2Aab+DcUafvB+FEYvPqi+BYYcQaQ+OEbtPlv+IIcZQdw+bohm/cD+aAn4PZj+K4yrwmT9zw2h/nC+Lk47geo+R46qvhB+BQ7oghk96c72gg1+dg8PAwA+g490/R2+OlAVBDJ+LZCG/DV91BEExKI+atNc+0H+QRZcBJk+WZiOQhZ+J1iPPtv+fdi5QUS+OBifP33+AgABQCQ+mYA4Qeb+Z4AVAkb+YcBZws8+qcBZPuQ+fML//pH+T0NCwbs+asQovvp+bUbVgfh+d4bmvlT+owgLgr2+GgjkApL+aAnNAuY+KgqEvcg+TQuMvey+fwu5Qpj+Y8z/Peq+rA3C/g8+EE/3Q6c+XBU2BPa+o9XX+5g+TFbQvBi+U5d9w99+RddivGg+mgA0f6l+bIADP1E+1ICHfuv+iwCyAtt+SUEIw1i+qYEnvlX+kEFHQ3B+bsIswwb+rMIqfn9+R4Lbgn++bcL0QbS+mYMtAXQ+Z4NffsV+soPiQbk+QISuwbu+VAUjvuS+S8VYAaD+ZYZpgYB+sUdggjr+vgeIvh++vYjOQul+jQlh/Zo+VErLAtn+r843wg++s84gfjM+4A5xffO+Rk6wggt+7g6l/f6+G9CeREB+0pEyBKF+YNHI+6u+qJKa+0/+jZNXBSw+FZR/hPS+h9XcRNV+x5i/Ql4+iAAIAId+z0BKgri+eQCngxW+/MGswxk+30Gzfl6+9oIUfpF+64NLPxe+80WsPsE+loY2Po3+0Qf0Akd+qYoePZh+uwyfffV++w1Vven+hU+YQ4u/GBBPvBE+oRJEBRe/HRUd+0A+fBT3+02+h1fcw7z+v9gHQwb++FhPfcW+11jbfzb+Wtj0v9M+UhjBQP4+54AugCr+wIBp/1c+00EoQxh+6MIOQzR+hQKMAsT+6ELOwZI+90Lu/vF+lENjQUM+ycRZwY9+wwVzgVX+v0WLQbq+g4ZTQbP+qoaLfrJ+y0d+/gt/AEnC/Y0+/Itg/aV+g0yrAqV/Boy1/bq+kk7PQqT/KI7Lgs4+8Q7fvaC+y9AghCP/P1B1BFD+xFHthNY/FJGDO7f/MRPqBSC++xQMO2D+x1cSxGv+8JdovH6+25ehA9n+/te1vIP/n1fpg5P+iNgc/TK+3oAXAX++/4AfQj/+y8C9wqO/CIDg/sw/JED3gsM/FMEgvpV/IYJtgq0+8kK/gh7/AsLoQU6/CoMrvzb+3EPlQWS/IUNS/3F+0YUW/wA/BQXZQX8+3oYg/tF/LUauQao/cka2/pv+8QbfgfK/KogzArx/esg7vZQ/AQjawvB+68ivPYT/CUo8QtJ+14rsgtz/AArC/az/b863vYc/KY+dPIq/PdbOvC8+whjT/rZ/BoBZgDF/PwBFf1Y/T8FovuB/PIG8gvZ/CkH9fq2/AQJYvuS/JYK6Qcu/UsLpAMB/MgLHgXl/MoLZP38+1cNugTj/EANmQOg/AgQLf1U/WQU9/20/HISHQV7/DkV5gQw/SwXXQR8/A8ZsQWV/N0ZGvuJ/YUcd/nZ/f8eyfdS/RwjY/Y6/D84pQn2/FY4Yvfb/cs43Alk/U9MCe2c/hJRAe11+9dSVxQu/TBXqhOO/PdZlhLv+yhaRO8l/X5gRg3i/PdgJPVW/g5i+fbY+xxjKwfc+7RjqAE0/VgBGAab/eEBCADx/IoDBwu0/T0Ek/xF/aAJAwn2/dcJ2ANx/eUMMgJh/HAMWwRm/TkN3P4p/ecPbQSL/PUQWgWl/RYRf/6e/CcXcPyF/fIYUPwH/KgcOwjR/p4cmggV/bgk1wur/Z02+fZ9/CQ6zAkQ/tQ74PXC/WVEFhNL/aRIdO1O/ClKYhTA/aZXHu6f/c1brRFi/btiwPg9/mBjogbv/SAD9P0I/kUCKAHt/S4CRwZf/joD4AZJ/SUC4whK/Q8DOApC/mAEmwiH/t0Epv7u/b8G1Qlg/c0E2Aox/noGKv2A/pgHNf4h/lUIWQhG/TAInQo9/ukInwbC/YYIqfyc/fUJNgad/XsLy/7b/VcLegCv/TkLOgK0/QYNoQAD/uwPtwI2/sARXQIe/u4Qmf/B/XERuwMq/vgUTQEI/roUuf+Y/dEWv/2r/XgVLgM0/qgWHP+F/s4Ydf3O/TQZ8QQ8/xQacPxJABgovfXi/qQovPVW/CUtwAuC/tAxlPZY/8U49QkZAB85Hvcj/Os8PQ0e/p9ADhFu/WJUTxT4/ZZfMvNr/2ti+AnS/bZjZATH/L5jkf6X/pgDawGP/uIEmwfE/vEEtgTQ/poGsACx/kgHMQac/qsI+gA1/pAJzP5X/v0QKAFe/kcWpABE/icXngK4/qUYYQPl/g8YYf8A/0oajAXq/mYbl/qM/U4exwmB/0sg3ArV/hIicAvU/t4k/PWU/tU4K/dJ/W9H/xM7/91ab+/u/vQXZQGV/7cYOwF6/28ZzQOD/xkZbv5W/iMqKgx4/iEtBPZs/W8xUwvs/2w2eQp1Ac86svYQAKE7fguI/SE9B/R4/nI9Iw6BAOxGwu2iAGpW8hN1/mNhBQzZ/uBjfwI0APYYfAEyAIUZ6P0tAPgY8v8tAIoZqAN+ALgalvvu/U0bHQfMACUezAnT/molEwzcAcUq1/V9/x8vxwvcAbUxlfZKAJE2w/bKAOY5D/d6/xU6IgpHAiQ9APTg/vI/G/Hd/i1EpO7zAS5TLe2K/h9erfGpAppgLQ1gAmZjcwYp/5djAfw9Adtj4f7NAEsYygDVAJIYBP/WAPEYKgNbAUcZC/3BAJkaDgYiAVccXQgQAYMfdvfC/gE7vQqf/ko/CxDR/uVBx+9yAPBCgRLbAdxJN+2FAblN+OzpAupUNBQPA/JXahMNAnJb6RHr/3pdlBCHAR5iHffLAS1jF/qUAeBipAg6AVkFOQBLAXQE8QWHAegE3gdPATgGHP9EAesGyAVBAaMHy/9/AZcISwNyARIXZwBSAkMaSvt2ATEcxfnpANYdZfi5AcUimgvLALIiWfZjAWwoMwxhAhU6+QlLAIY+VvLIAtlCUu/A/hVMrRTGAAFWpO1qAOJg1fQbAhUCGAFiAdQD/AD7AbQDAAnVAVIEn/3/AQ4HlQlfAtUF/vvFAUAHSf2hATEHRAiNAUUIqwaWAYcJgwAOAmcJ6QYSAkEKwwJSAj0NAwDkAR4QZAKpAbIQ/wDTAaMT8QHcAdUUYwAmAt4UGf/eAXEVxAFTAv8WvP2SAV0XEP9mAasXQALkAp4dr/iDAi4h4/bFAj8mAwz+AocyzPa7AcI45AnLA789Rg7fAQdAoRBoAhxBUPCVA59FQu65AftFqhMJBMxLLu10AKFRsRQHAu9YlO5dAQ1dzfCTAxhhZfX4Ac5jTgPsAjoB6QDPAkwB8wOvAu8Bnv4MAiQCagU4AsUCGP6mAQEDeAbqAjcDFvyoAocDZArCAgQHAAsYA9MGAvtrAvsIRgnrAt8Iu/vkAf4I0v3DAvQK7AOBAjwKVQWaAgIMfQKrAtwLSv5IAscLuv9FAtoL8gCDAj4NZwIFA4UN3/2BArMP0AP3AcoQcP8YAq8RZwNvAvQQV/6XAi0VtAMZAqAWEgOLAg4YcARZAusXI/3WAagZIwUDAzoZtPvVAqwbegeGA8se5gmAAmcgywpuBK0lRPb9AoIm8vVRAo4rCgzmAWUxXwumAt02C/fqA+M2XvcABOE4uve1AdM71fXzAIs86gwZBOdBuhEvAr5CVhKkAnNHABSyAJtJcxTgAXBMrBTiA6RW8+3bADdZCRMgA8hc9hC6Akdf0A5yA95h5AraAoUBhgf2ApACGAqhAvAE3ApgA0sEB/u7A1AIq/oYAy0KgQidA58Jegp+AxQLYQVMA9YMvAOzAl8RgwSSA/EQ8vyoA1MU0vzEArkU1f27A08WZfzOAkobVPq1A/Eij/bsBDsqQPajAyo2KwpQBLA5xvc1A2A71greBMA7ifYyA8g/WPGdBDlC2u/YBKNE8hI8AsFRnRSGA1xaTe9xA7tct/CaA3deK/L/AcJfYPOmA6Zjsv3WA6sA1AWRAxIBBP9+BNcA8/2wA+4BQQpeBMUC+/qcA/sD4wtnBHIEjAxeBFcEO/paBIEG+/kkAzQILQtLBMcKBAnXBJcLRAatA9QLl/xHBNwNfvybAxQQWwXDAzASkQW6A68VCgW6BOwWmvtpA3oYWAWVBGcZ3frhAvwZ7QW5A8kawgYcBFkccfkIBSkeDQnnBIceUvhLBJQuffYFBQc9lPS2Ark+eA+cBcxAwhDHBdZDPe8mBTlI6xMvBGJLeBTLA2JPmRRYBDpQJ+0DA4VUbu2MBHRfWPNqBRZh2Qs7BUJicQlRBHYAZAFdBPIA7AjfA8wBgfwWBZcB8grbA/sGNQxyBEAIRgwtBZkHovmFBDIJvwsqBY8JUfoeBbMLa/ufA7gLwARcBG0MEgVKBUgO4PvgBGwQSwb0BMMT/fsfBVEV8wXwBb8ZqAZiBY0gPwqZBDkkeQsMBJYo7Qt/AyQurQt/Bcoyb/cjBLo4ZgmXBA46bAnnA7s6Qvf+BE47RwrJAxVIpe3FBalY2u7oBe5awBE7BD5i3Pe5BQ9jWwYpBY1jGgOwBdoA4PyaBQsCBPuFBcsD2vlEBdUH2wz+BXkMBwaDBEMNIAVKBqsR0QYHBZcSTgbZBXkaKfpQBcwcEwi2BTIfI/hnBsghj/c9BlQnnfbABYMpiwvoA18xJAuJBZM27/duBl06kfiBBptGZO6BBo9U4e3DBNRZfhLsBAlfvA4/Be9iXfofBhcASQAVBnAAqAjRBO4CMgxvBnAFSPk6BSUKJAt1BncLzvpnBk4N+AUNBv0MZPtsBgoUgvsxBR0YIwaAByAYwfrmBW4bRAe1BTkyiAqSBw0x8vdwBxY9XvW/BGo/0/GaBjpNfe3FBQ1Sbe2xBTFSRBTTBqJX+hLIBUJbHfB+BlxftPP9BvBhVfiNB/ViNP3kBlcCavovBoAEMA0FB1gKUwubBscL9wZHBisLVQkQB2MRfvttBm8VWQZgBowX9PoeB7AaFfq1B4UeQwgvBYkiAQs3Blkk7PaRB2klTvfLB6YoLfdzB3Uq5AqtBqsuJ/cnBlM4n/gkBnM4rwioBm85EPmyBb48hgynBvE94PN7Bik/MA/zB9w/VPLJBi1J3e1AB0ZOFxRLBpNVpBM4BmZdARAeBuhcRvHZByFhrwoIBZtjIQDdBQsAewQ4ByUAMAfaBl0BKAsZBlACKAxHB4UDr/lqBt4HWPkSCFAMYQaYBnEOePvGB3ER5wbOBwMUdPunCLMrwPdYBrEu6woFCZMx5vhjCBs00wj1BsI5Ogh2B7Y71Pd9BwRDrxGtB+VBtvA8CO9EYe+rBq1GSxMBB89fMA1JB/thBgkOB3EAkv3fBwQDywzkBiQICQ1DBz8JqPn9BwgM3/ojB9gPwQbfB7YOZ/u+BywVbgYOCAgamQaBCG4cFAfIBy4fkPgQB/sgwQmnB2UjQwoHCCYiFfi5BtYlFwuyCL0vsAkJB0cyDgr8Bqo4JAjjCEo6dvpsBwA7vAiZBvo6LPjYCB4/bPN4B9s/hw9ICXRMeRO/B2dS0RMFCCxWlu5MCE1eeQ6yBgJhLPaEB11iHvpnB+tiCwVPCkUAlAc5CZwAcAnTCQMBRvyEB0oBn/uBCd4ByQtYCXICV/pbCZ8EX/nPBtQGSA3ACIMHJfm2CfYIsfkCB34JTQw7CDoNDgYDCX0OlPv8CBcVPgbnB7MXcAbmCEUah/qhCSAfS/nsCEMjfgksCcUjePgjCCE2WPlgCZM2APqVCMI4Vfr1CCM5dQZCB1U6RwiKCQ07afohCrU7H/ogCKw7Qgm+CA89kwu9B/M9aw0nCoRGeO+vCFlRDe7HCVtUwO4KCNdYPRIGCNVbnhDTCB9dU/JSClVgTPd8CbRh8fmHCQMAAQWrCYECYgwxCcUFTg1gCR8LkAlhCdMLCvtKCkkMl/sXCZ0Qngb+CRYRGfwICUoUqfv0CGgnIwqcCSMupvjBCcE1NwftCYc++gzVCUZA3w4XCW1DWfDNCFFFRRI8BwFK1xO2CaNJpO4eCtBXzO9nCDhZue9/CsBc2w7nCPJhowfXCTFiGv0ZChpingRqCOViTwGVCQUAugCyCu0CWfrkCVIEKQ0OCpoIwAxxCcEL4gbDCWEM6wWACXgNvwVdCngOLfw6CukQIAZeCkoUS/wgCngZxwVOCtcb+QXDCXEffwdWCqgfh/lFCnAkvQhjCqQmAAn0CQsofPjBCdYreQlPCtsy//lnCpE54fqXCQg7tgbeCkk8yPnMCgU96/flCao94vXICVk+3PScCcFBIRCCCrxGGxKXCnNLvu4OCaFMG+4cCUJV/hLfCRla+RDACZBa6PDbCGNfyPSHCkZftPWtCUsASP45CksBxwpLC5ME6/kaCmEHJA1XCicHaPlrCs4JwQuGC40JrvrPCrQKJAruCmIN2ARVCh0VmQVZCj8aMPtkCvMgiAc0Cg8kLvnSC9ckt/rPCgYpvgjCCpIrUvn3CUcxcghdCns0GvoLC5A2WAbxCQQ5+gVECro63wWDCsc67fonCq87FAclDC0+Ifc5DNQ/1fSYCapDRhE8C91Hme9cCnJRFBN1C3NRF+8BC+1WyhHQCllctPLQCYBfLwzYCiphjQePChliBgBpC1wAfAaZC/MAnf1rCxoBvQlnCyACVPvAC+AB3grxCroCMwy8C5kDQwzMC8EHGvqTC9EIDAxNC0ELvQcWC7sLzwVwC+IOIP3oCn0SkwWCC3IUQP3MC3waggScC1IdRAXcC4kaV/zNC0kg/QW8C9MfjfqaCxQj0wY9C/AsAggXC9ovN/qvCwAxnQa6CpQzEAeQCzwyg/r3CgQ9mAljC34/HQ2UCpJBIfLbCWBIyhKYC/tUCBIuDFdWUfCIC81dHA20Cl1g3wkFDfFe8wmDDC8BZP68C3IA0gBZDGkDCvu3C1sFnwy+C7IHbQyHCyMMbPwUC3AMBQXdC1wN1QODC5EQFAXuC8UNl/1RDGwUbP6hCw0VeQRdDAYiSPtyDCYnZ/uCC0Ulmge8C1MowAedC1ooEfr3Cxgu8fpRDEky9gX6CwE1XPqvCoA2PfrWDIY73QQBDL46LfvpC1k8Rga+DGRC8PLZCw5CKA8cCwJEyBC4Cy9MhBK/CnNL3xKwC0tUke8YDTxYlPEfC9ldVPRODexdYfabC5lglfmCCzphuPsvDN5g+wWHDCYCWfxHDPIEevoUDQMHGPvqDL4IZ/teDDAKygmZDJcLY/02DAUM8QO+DEEMYP5hDH0NCAOPDEAOx/5XDAgS/wOCDPAU/gKPDEUbhQN7DHMffvtrDBYkyAXBDFUr3PuTDPYutQWpDKAti/seDUcvYfvmDG4x4PqgCwM1XwbYCu85hgUsDYI7o/vhC+Q7AfvwDBM9qPq7Cxk+3QqNC6ZE3PDRDAhITREdDX5JR/DRC9JMNu89DdpXLxDjC2xh0v6+Da4BnQTeDJQB5wgXDS8BsQCbDb0B6QZxDMMCNQswDVEEhPsDDW4EfQvPDHYHpgtuDbQIKApoDPQITgsqDWMKQgfaDAULkATeDBoMcgLfDHcN0v/VDKUNkwESDTARcAHBDPUQIwPoDMAUKQHXDMEU9v+3DAMVXAJFDQkb9f75DNIb2AK+DLMaov1xDWcfFv3sDCsgbAQ7DdkghfwIDRskagTJDBQlbvwiDc8oSgV4DBgopAZvDUwq/vxKDIkrwgZADcMu5wRJDTotB/yRDXEwAwUKDqY4gQWbDn84mvofDdg64ATFDCI8JgXVDOJAZQ2fDe5DlfIODVhRxxE3DYhUOREXDI1ZHhDfDG1anvICDRtcDPTIDEheUAtDDXxfVvlpDT9gX/yGDAxhVwOkDaAB3QDqDPwAOwXGDT4CuP7pDdgCsgjHDSwDMv3wDRoFjvzuDfYECwqiDfMGowr1DYwHhfyrDYkJaAgaDoIJDQa7DcsJo/1XDb4LEwBIDbwLPgFmDawbbwEYDpofBwB6Da4bMwD5Ddgfsf7xDQMgwQF9DWcgXQPXDXEhIv6yDT0jQAJXDXElC/6lDTslLwCpDaUmaP+FDYAlswI2Ddom0QTdDa0pwAL6DSEq2v1RDQ8siwT6DY8rJAP0DYkt9APwDaMsiPwXDu4ujfvyDl8ymfroDpQ3kwV6Dbk3VfpfDps7KPyvDYY84ftwDQU9egXwDaE+1fj7DGA/gQvbDiZBjgsODv5BWfTBDRhDcA6PDmhGKPKqDfREnA+yDVFPPvAfD+RPSvG9DYtTmvDEDApbsA4QDQVdpwweDaNfPAiWDXBg8AF/DucCIgKDDvQD6AezDtgDfACbDS0D8QmADm8EXP50DtsGiQiwDpsGev5xDhMIH/6xDgwIJQYQDkIIGAl8DvYIev9UDlkJLgMgDiUhHgD2DaAoZQEEDsIoO/+YDrYptf+GDg4qBQGYDkErOALeDk0rXf3eDtgsZvzxDvIvFvt3Dv87zwMGD+08Sv3uDqQ97/wjDdM9aQh/D7dBWvapDRtHNPG7DrlKLPHnDdpKIhHIDdNOXxH+DiZUBxCMDr1Wog9CDp9b5Ay7D/JbFPfjDVVe4vdHDnRfFQZnDtJf1P6SDjAD6gXiDvIEmAHdDqkHywDgDiUF/gXhDuYGBgWgDigqbP5GD/EpdwA+D9wpx/5NDwwr5wFoD+8ttgOeDr0tswMbDtI1vgVWDxc8K/1rDsg80gNXD/k96QKpDtQ9iQSCDhc+X/vdDgNAs/c1D2xCdQx6DytFl/OJD6tL8Q/cDnFWLvL6DoBZ2fMbD2FbjPW9DhVdlgpfD2deLPv9D3JeKgI0EFYqyAHzD/0s0PsoD+swxAQYDhwzYgXKD2M48vqDDug6ZQSiD2k8QgLTD8U82f7ODw091gCqD6c9J/98D2o98QFVD34+s/z4D38+uv8XDy4/1QcRD+g/dwkbEehFIPXbDqpGaQ9LEGBIFfNqD55QHxBaENFRgvIYEJxUyfLZEKpWXPQ7EIldVfuUD65eQQS3EF8ot/9eEAYpc/7oD1IprP8dEFMqEv0VEHAsCAOKEdwt+gM7EsExoAQeEKU43gTBELY5+AMvEMQ5uvudD807AwNdEaU6WwJsED88pv+VEJA/oP6uEJtAnPriDw5JLg+LEDFPGg81ENRSLg80DwRZ9Q2MEMFYLvWrEOdZT/amD+ZcV/i5DzpdlAgHEJld0wYNEFZesv5AEb8nfQBDEHsp8AA5EdMo0gGVEQUpcfxmEuAxoPoQEfw44PvbEFw7C/6ZESA7VQBYEC48JgEgEAE/jQLYEOtCgApUEONDdPWAEF5GkA1UEtRH/vXyEKZI7g24EANL/fIjEY5NPPPSEMZVwQ05ENtZIQzXEUJZ8QmoEGBbuglTEXRcM/xLEVgok/0SEQkr1wIJERYrwfuQElUrsvoFEZUtGPt+Eo4uk/rXEcM09Pr9EHU4cgQAEkk5AwM6Etg59f3/EIRAqgUpEthCQgfwEGhBKghOEpxCgvsaEWhCQfgiEvpEjfddEF9EmwxTEnhLuAz3EMxLhA59EbBSvw0zEZlXXAyBEYZamviREZpbCwc3EdlbH/oEEv1bH/86EQRdMQMTEmZbUwUTEl4mpP/0EbcmKQGMEjImaP75ETwodgKYEhcpf/sREjwsuwP2E0AsNgQgEqw0fQQGE4c0fPugEas53PxdEtM50AGFEhQ6a/8QEn9BxP4bEpBB7QKaErVE7/gJEtNHKgwREu9KqvSaEXVO5A2AEg9QDPXfEfBTtvT7EeFXz/a3EphZAwcMEwkfgAMvE9YgSgX/EsAguAc0E34gXQgYE/of2AH1EkUhRQPwEm0jRAIxE2gjLwA2E7MjuQObEu0kMQGNEvolQAKbEqQnEgNUEuspUgMAFJ0qTvrwEiM2iAPgE4E0IvxxEhtFoQnXEk1HYwqLEwhHQ/l3E4pL/Pb6EolP3AuvEmZROAypEiBWvwqZEs5VpvbyEsNXzgjhEuVXy/iwEs1Z7/pzE2VZ9/6qEuda5AJ+Ez0dfAKsEwUdsAR8E0IeKwHBEzceQgZeEz0fxwWKEy4fSAiZE4whOAmiE2QfXQBgE0EiWwVAE1sirgcfFLoj3wdAE0ckLP/VE3cjtwU4E3klgwMGFMcjYf4oFNYmmgTvEzMm1fxzE1wp+AN1E3Ap4/oiFKksLvqnEnUvkvqzFDk04vzoFgAxOgHFEqJCjwKrE25EuP9kEzREpwRpE1BE9PxWEy5Ftvp5E9BFYQedE2ZJ/vdtE5pJPAq2E8tOUPd2E+VSN/fxEulSjgvOE6RVOwiYEwVWEfnZEjxa9fyhEyFYvwVBE6RZ9wNEFFUcCgERFO4bxwJ0FG0d0f/EFLEe8/4wFLcfnwkFFD4iDv8SFOIiIAl6FXIjX/3hE0klmwRcFYMmDvxiFNMoeQTgFNIo4vqFFBwv+wMkFO0ymQMTF2AxwP6lEtw5ggBAFLpGxvxhFIVGvAIqFAJH7wWhFGFHO/8nFABJ/QdEFAtJHfpPFK5LlQiBE9VLqwouFB5QKgltFP5MPPkDFCRRJvgeFD5SBQnRE3xXuvtZFOJWlv4yFJRXYAHPFPYafgPAFKkbpQVYFRYdCv9WFQweGQl1FIgeAAmxFH8hMAq1FNwjwQjsFGcl3AVfFa0pqwR/FRQrJvpqFcQvfwNoFNYv2fpUFAE1egIFFhIy6gEvFh0yX/3lFMpIVQO7FOpJHgbmFDBKQPxPFTdMHwMdFRJNSQU+FTRNWP3/FA9RxPuZFF9T4Ab8FLpQJwZiFGRTBPpDFe5R4P79FHBURABxFHNWpwOeFEJV3gSFFGFVV/zuFQoaYgO5FYQaTwGZFaoaUQVjFbwb9f+zFFMdSwdtFp8e0/0YFpMhjgqAFSwiuP14FVojwQkpFqIkGwjRFLEkdgYzFjYlFQdNFZAmgQVlFuYm0vsOF4MszAP6FRYtZ/o8FfxKJf9cFUtQWQIzFV9SFAORFugZ3QTDFgAbnP89Fh0bvAZBFg8dTwjOFRkfIQrVFXkgkgq2FnQnmgXgFl0refphE1suOgR2FzQtCfvlFZcw6PtLFnswigIYFzcxXQBbF2sZbQP2FsoZawFzFyYbbQf3Fo4cWv59F8cdBwmlF3Qf5QlEF5ggWQrIFskjWAmRF34mEfyNFk0p1fqBFnouEvv3FuEwYv1CGIMan/9VGK4bkv5bGOAc5/2UF20fUv1YF0Ej3fwUF7Il/gbuFisqhgT0FysqOPspGCgsQfvVF+0Z/QV5F50hPAoPGY0fIv3nFvUi/AlTGNIjoQiZF6wkBAgIGL4neQWNGBMoJ/xpGHMq3gPRGLQtxQGJGLEuKP3RGOsubv4zGWUuyP9PGcEt0gB1GGAZ4AESGesZaQDFGVUbuAetGB0cSwjTGP4eRQlaGcUgTgkRGV4iGwn+GR0kQgjVGC8kz/zSGXslIP1jGY8nTQUCGccogQQdGc4rM/yfGJIsuAK3GJ4tXfxMGmkZMQJAGTkZSQO0GFwZxAR7Gi0bH//oGIwaBwfvGa4d6AgQGq0cE/5SGXMlcAcAGukniwRsGXQox/yWGTssDv3QGRItff7JGlQaQQDKGusaFAcxGvkeX/1BG38l0ga2Gh8ojgMHGjIoZv17GWYqAQNsGuQpd/5fGokqMwETGlIsmf+GGnwZTgSyGnkcQAhjG60cdP7jGywf5P0iG2sg+gi1GvcgP/0xG0QjYQh4GtEkef0bG4glFP7TGm4pp/8aHCsaXAKSGu4ZwQW+Gz8aLAHNG6AdVAgYHNUdXf4iHPkhUAiKG50mDf8xHDMmzwR5G9UnSgLNG34nKwHmG/8ZIAQjHLcavgUcHMMbEAdYHB0fVwgiHKQh4v0RHfQiRweXHEkk3gbCHBIl1QUgHT0bowEWHWobcQURHeIaZAMJHZUcyQZGHN4bh/97HU0cmwAgHe4dJP8AHYgg4gciHUAgqv4YHRMitv7KHPojEf98HRkkJQB0HSUlIQTvG/omWABkHWklewK/HY0cowVnHcQdDwcVHvYgyv+5HXsh/wbmHVsixf8SHgUkfAG/HcQblwIKHjwcGgSkHr8dKQR7Hl8dRwKIHoAeLgG7HU0fEwf0HX8e7/9UHv8hxQVAHjQjAQGpHfEjswV2HncelwXZHvceXwLpHsQfOQSrHmIhKQFvHu4f+wXnHnEhpwPkHr8hbgKaHl8ixQRFHoYjlwRzHoYjEQMAAAMABQAAAAUACAAGAAAAAQABAAAACAALAAEACAADAAQAAgADAAIADgAFAAMADgAFAA4AGwAFABsAHAAAAAQAAwAGAAQAAAAHAAUAHAAIAAUABwAJAAgABwARAAYACgABAAoABgAVAAgACQAVAAsACAAYAAoAAQALABgAAQAdAAsAFQALAB0ADAANAA4AAgAOAA0AGwAPACAABAAEACAAAgAGABAADwAEAAYADwAGABIAEAAGABEAEgATAAkABwASABEAFAAJABcAFQAJABMAFwAKABYAEQAYABYACgAVABcAHQALABkAGAALAAwAGQACACAAGgACABoADQAaACEADQANACEAGwAbACEAIgAPABAAKgAiABwAGwAcACIALQAtAAcAHAAQABIAIwAjABIAFAATAAcALQARABYAFAAkABcAEwAXACYAHQAkACYAFwAYAB4AFgAMAB0AJwAZAAwAHwAnAB0AJgAgACkAKAAgACgAGgAaAD0AIQAxACEAPQAgACoAKQAxACIAIQAPACoAIAAQACMAKgAqACMAKwA0AC0AIgA1ABMALQA1ACQAEwAlABYAHgAmACQALwAYAB8AHgAZAB8AGABOACcAJgAoAD0AGgAqACsAKQAxAD8AIgAzACIAPwA0ACIAMwAjACwAKwAuACwAIwAtADQAQAAjADYALgAUADYAIwBAADUALQA1ADcAJAAWACUAFAA3AC8AJABDACYALwAlAB4AOQAMADwAHwAnADwADABOADwAJwAoADAAPQA+ACkAMgApAD4AKAApACsAMgBLAEAANAA1AEAANwAUACUANgAlADgANgBCAC8ANwAvAEIAQwA6ACYAQwBOACYAOgAlADkARQA7ADkAHgAeAB8AOwAfADwARgA7AB8ARgAwACgAUgBTAD0AMAAoAD4AUgA9AEgAMQA/ADEASAArAFYAMgAzAD8AVQBWACsALABJADMAVQBKAFYALAA0ADMASQBKACwALgBJAEsANAA2AEwALgBYADcAQAA2AEEATABCADcAWAA2ADgAQQBFAEQAJQAlAEQAOABnAE4AOgBHAEUAOQA7AEcAOQBOAF0APABPAEUARwA8AF0ARgBQADsARgBQAEcAOwBSAFMAMABTAEgAPQAyAFQAPgAyAFYAVABVAD8ASAAuAFcASgBjAEAASwBkAEAAYwBlAEAAZABlAFgAQABDAEIATQA4AEQAQQBNADoAQwBdAE4AZwBeAEQARQBPAF4ARQBGAF0AaQBGAGkAUABRAE8ARwBRAEcAUABTAGEASAB6AEsASQBjAEsAegAuAFkAVwBMAFkALgBYAFoAQgBMAEEAWwBEAFsAQQA6AE0AZwBEAFwAWwCBAF0AZwBeAFwARABpAF8AUABrAF4ATwBrAGAAXgBPAFEAawBQAGoAUQBQAF8AagBSAG0AUwBtAGEAUwA+AGIAUgA+AFQAYgBhAG4ASABvAEgAbgBVAEgAbwBWAHAAVABJAFUAbwBJAG8AhwBKAHAAVgBXAHAASgBxAGQAYwBMAHMAWQBMAGYAcwB+AEIAWgBbAGYATABNAEIAfgBNAH4AdACBAJIAXQBeAGgAXACSAGkAXQBoAF4AYABRAGwAawCWAGwAUQBRAGoAlgB4AG0AUgBhAG0AeQBiAHgAUgBUAIYAYgBwAIYAVAB6AEkAhwB8AHAAVwBjAHoAcQByAGQAcQBZAHwAVwByAGUAZAB9AFgAZQB9AGUAcgBzAHwAWQB0AH8ATQB/AGcATQBmAFsAgAB/AI8AZwCAAFsAXACPAIEAZwBcAGgAgAB1AGgAdgBgAHYAaACSAF8AaQCUAHYAYABrAJQAYABfAHcAagBfAJUAdwBsAIIAawBtAHgAeQB5AG4AYQBuAIUAbwB7AIYAcAB8AHsAcACJAHIAcQCKAHIAiQCKAH0AcgBYAJwAWgBYAH0AnABaAJwAfgBmAI4AcwCNAHQAfgChAI4AZgCAAKEAZgCTAF8AkgBrAIIAlACVAF8AkwBqAHcAlgB4AJcAeQBiAIMAeAB5AMEAbgCGAIQAYgBiAIQAgwBuAMEAhQCFAIcAbwCHAHEAegCaAHEAhwB8AIgAewCaAIkAcQCIAHwAjACLAH0AigBzAIwAfACcAH0AiwCOAIwAcwCcAI0AfgB0AI0AnQCdAJ8AdAB0AJ8AfwCPAH8AnwCAAJAAoQBoAJAAgACPAJEAgQB1AJAAaACRAJIAgQB1AHYArwCRAK4AkgCTAJIArgCvAHYAlAB3AJUAzQCiAHgAgwB4AKIAlwB5AJcAwQDBAKQAhQCYAIQAhgCFAKQAhwB7AJgAhgCkAJkAhwB7AIgAmACaAIcAmQCbAIkAmgCbAIoAiQCNAJwAqQCOAJ4AjACdAI0AqQChAKsAjgCgAI8AnwDKAI8AoADKAJEAjwB1AK8ArQCTAK4AsACVALAAzQCVAJMAsACUAOsAsQCCAOsAlADrAIIAbACEAKMAgwCDAKMAvwCDAL8AogCXAKIAwACXAMAAwQCYAKMAhAClAJkApACaAJkApQCaAKUAxADEAJsAmgCMAKYAiACbAKcAiwCKAJsAiwCoAKYAjACcAKcAxwCcAIsApwDHAKkAnACMAJ4AqADJAJ0AqQCdAMkAnwDJAKoAnwCeAI4AqwCqAKAAnwChAMsAqwDKAKAAqgCQAMsAoQCQAKwAywB1AKwAkADKAOkAkQCsAHUArQDpAK4AkQCvAJQAsQDMALAArgAMAesAbAC1ALQAsgC1ALIAswC3ALUAswC3ALMA0gC5ALQAtQC4ALcA0gC5ALoAtAC2ALkAtQC3ALYAtQC7ALcAuAC+ALoAuQC+ALkAtgC2ALcAuwDVALsAuADXALoAvgC9ALYAuwC+ALYA3ADcALYAvQC7ALwAvQDAAKIAvwDCAMEAwADCAKQAwQDFAKMAmACIAMUAmACkAMIAwwCkAMMApQDFAIgApgDDAMQApQDFAKYAxgDfAJsAxAAAAacA3wDfAKcAmwCoAMYApgDHAKcAAAHIAOEAqQDIAKkAxwCeAOMAqADhAMkAqQDhAOIAyQCqAMkA4gDpAAoBrgAKAcwArgCvALEA6gB3ADsBlgDNADsBdwDPAO4AzgCyAM8AzgCzAM4A0QDQAM8AsgCzALIAzgC0ANAAsgDRANIAswC6ANMAtAC0ANMA0AC4ANIA8wC6ANQA0wDVALgA8wDXANQAugDVALwAuwD3ANQA1wDWAPcA1wC+ANgA1wC8ANUAFgG8ABYB+ADWANcA2AC+ANwA2AC9ALwA3ADaANgA3AC8APgA+QDZANwAvADZALwA+QDbANoA3ADeAL8AowC/AN4A3QC/AN0AwADdAMIAwADeAKMAxQD9AMQAwwDGAAEBxQD9AN8AxADGAAQBAQHhAMgA4ADIAAIB4AACAccAAAEEAcYAqAACAcgAxwDjAB8BqACoAB8BBAEGAeIA4QAGAQcB4gDlAOMAngDkAOIABwGrAOUAngDkAKoA4gDmAOUAqwDLAOYAqwDkAMoAqgAgAcoA5ACsAAkBywCsAOcACQHpAMoAIAGsAOgA5wCtAOgArACtAK8AIQFUAcwACgHrAOoAsQBsAJYADAGwACMBzQAMAZYAOwHPAO0A7ADvAO4AJgHPAOwA7gDOAO4A7wDQAO0AzwDRAM4A7wDQAPAA7QDRAO8A8QDyABAB0ADQABAB8ADRAPEA0gDTAPIA0AARAdIA8QARAfMA0gDTAPQA8gDTANQA9AD1APMAEwH1ANUA8wD2ANUA9QD3ABUB1ADUABUB9AAWAdUA9gD3ANYAFwH4ABYBLgFIAdYA2ABIAdgA2gDcANkA2wAZAdkA+QDbANkAGQH6AN0A3gD6AMIA3QD6APsAwgD7APwAwgDDAMIA/ADFAAEB3gDeAP8A+gD6AP4A+wD8AP0AwwDeAAEB/wD/AAMB+gD6AAMB/gD7AP4A/AD8AAIB/QD/ABsBAwEDAeAA/gD+AOAAAgH+AAIB/AACAQAB/QAAAd8A/QABARsB/wDgAAMB4QAEARoBAQEaARsBAQEaAQQBBQEbAQYBAwEbAR0BBgEFAQQBHwEDAQYB4QBPAR8B4wDlAE8B4wDkAAcBCAEJAeYAywDkAAgBIAE1AekAIAE2AekANQGtAAsB6AA2AQoB6QALAa0ANwEhATcBrQDqACEBrwCwAMwAIwEMATkB6wDNACMBOwHsADwBJAHsAA0B7gDuAA0BJgHwAA4BPAHwADwB7QDtADwB7ADvACYBDwHwACcBDgHvAA8B8QAQAScB8ADxAA8BKAHxACgBEQEqAfMAEQH0ABIB8gAqARMB8wD1ABMBRAEVARQB9AAsAfUARQH1ACwB9gD3AC0BFQEsARYB9gAWASwBRgEXAS0B9wBIARcB1gD4AC4B+QAwARkB+QBhAfkALgEwAfkAYQEYAUgB2gDaANsAGAFMARoBBQEaAUwBHAEaARwBGwEbARwBHQFNAQUBHwEeAR0BHAEdAQcBBgEeAQcBHQHmAE8B5QAHAR4BMwEHATMBCAE0ASABCAHoAAsB5wBTAVQBCgEhAeoAIgHrACIB6gDMAFUBIwHrADkBIgHsACQBDQEmAQ0BJQEQAUEBJwEQASkBQQHyABIBEAEQARIBKQERASgBKgETASoBRAH0ABQBEgH1AEQBRQEVASsBFAFcASwBRQEVAV4BKwEVAS0BXgEsAVwBRgFGAS4BFgFHAS0BFwFIAS8BFwEwAWEBSQFKAUgBGAExARgB2wAZATIB2wDbADIBMQEyARkBMAEwAUkBMgFMAQUBZgFmAQUBTQFoARwBTAEcAWgBTgFOAR4BHAFNAR8BTwEeAU4BMwFQAU8B5gAIATMBNAFsAeYACQHnAGwBCQEgATQBNQELAVEB5wBvATYBNQE3AVIBCwFUAVUBzABVAXIBIwEjATgBOwFyATgBIwE5AQwBOgEMATsBOgE8AT0BJAEkASUBDQElAT8BJgFAAT4BDgEOAT4BPAE/AXkBJgEnAUABDgEmAXkBDwF5AVcBDwFBAUABJwEPAVcBWQEPAVkBKAESAUIBKQEoAXsBKgEqAXsBQwF9AUIBEgEqAUMBRAEUAX8BEgESAX8BfQEUAVsBfwErAVsBFAErAV4BWwFbAV4BXQEtAUcBXgFGAWABLgEXAS8BRwFgAWEBLgEvAWIBRwFhAYIBSQFIAUoBLwEYAUsBSgEyAUkBZAFLARgBZQExAWUBGAFkATEBMgFlATEBZAFmAWgBTAFuAWwB5wBRAW4B5wBvAQoBNgGiAQoBbwGiAVMBCgFwAVQBUwEhASIBcQFwAVUBVAE5AVYBIgFzAVYBOQFzATkBOgE7AXUBOgE7ATgBdQGTASUBdgEkAT0BdgEkAXYBJQE+AT0BPAElAXcBPwFYAUABQQFBASkBWAF7ASgBWQFDAVoBRAFaAUUBRAFFAVoBgAFcAUUBgAFGAVwBXwFfAWABRgFeAUcBgQFHAWIBsgFjAWIBLwFKAWMBLwFJAYIBgwFoAWYBZwFmAWoBZwFmAU0BagFoAWcBaQFoAYcBTgFpAYcBaAFqAU0BTwFQAWsBTwFPAWsBagGHATMBTgGHAYgBMwE0ATMBiAFsAVAB5gA1ATQBiAFtATUBiAFtAW8BNQELAYoBUQFSAYoBCwGLAVMBogGLAXABUwFxATcBIQFwAaMBVQGMAXEBIgEiAVYBjAGjAXIBVQGNATgBcgFzAToBdAE6AXUBdAGOAXUBOAGOATgBjQElAZMBdwE+AXgBPQF3AagBPwFAAXgBPgE/AagBeQFAAZYBeAFYAZYBQAFXAawBWQEpAXoBWAGsAXsBWQEpAXwBegF8ASkBQgFCAX0BfAF7Aa4BQwF/AX4BfQFbAZgBfwFcAYABsAGwAV8BXAFeAYEBXQGaAWABXwFHAbIBgQFgAYIBYQGCAWABmwGCAbQBgwGEAWMBSgFLAYUBSgFKAYUBhAFJAYMBZAFLAWUBhQFkAZwBZQHUAWQBgwFpAWcBhgFnAWoBhgFpAYYBhwGJAWsBUAFsAYkBUAFuAYkBbAFRAYoBbgFSATcB+QFxAfkBNwGkAXIBowGlAYwBVgGlAVYBcwGNAXIBpAF0AY8BcwF1AY4BdAGQAY8BdAGQAXQBkQGRAXQBjgGSAZABkQGVAZABkgF2AZUBkgF2AZIBkwGTAZIBlAE9AZUBdgF3AZMBlAGUAagBdwF4AZUBPQGoAakBeQGpAVcBeQH/AawBVwF6Aa0BWAHOAXsBrAHOAa4BewF9AZcBfAF9AX4BlwEAAkMBrgEAAloBQwFaAQACrwGYAX4BfwGvAYABWgFdAZgBWwGBAZkBXQFgAZoBmwFjAbMBYgGbAbQBggGDAbUB1AFlAbcBhQHUAZwBZAGGAWoBnQGdAZ4BhgFqAWsBoAFqAaABnQGeAYcBhgGeAZ8BhwGIAYcBnwGJAaABawHGAYgBnwGhAYkBbgHGAW0BiAFuAcgBoQFvAW0ByQGKAcgBbgHJAaIBbwH2AYsBogGLAfYBcAGjAXAB9gGMAfkBcQH6AYwBpQHLAY4BjQHLAY0BpAGlAXMBjwHLAfwBjgGmAZEBjgGmAY4B/AGVAacBkAGmAZIBkQGSAaYBlAF4AaoBpwF4AacBlQGWAaoBeAFYAasBlgFXAakB/wGtAasBWAF6AXwBrQEwAnwBlwEyAq8BAAKvAbABgAFdAdIBmAHSAV0BmQGwAdMBXwFfAdMBmgGyAbEBgQEFApsBmgGyAWIBswG1AYMBtAG3AbYBhQGcAbcBZQHUAbUBCALXAbsB1gG8AbgBugG6AbgBuQG6AbkBuwG9AboBuwG9AbsB1wG+AbwBugG+AboBvQHdAb0B1wHdAdcB2QG/Ab4BvQG+AdwBvAG/Ab0B3QG/AcABvgHDAb8B3QHCAdwBvgHCAb4BwAHBAcABvwHBAb8BwwHiAcIBwAHiAcAB5AHkAcABwQGeAcQB7wGeAZ0BxAHxAZ4B7wGdAaABxAGeAfEBnwHEAaABxQHzAZ8B8QGJAcUBoAHGAZ8B8wHHAcYB8wGhAcUBiQFtAcYBxwHJAW0BxwGiAckBYQL5AfcBUgH2AfgBowH5AYwBygH4AaQBowHMAfoBpQEpAssBpAGPAcwBpQH8AcsBKQKQAf0BzAGPAZABzAGmAfwBKgKnAf0BkAGUAaYBKgIrApQBKgKoAZQBKwIrAqkBqAGWAc0BqgGrAc0BlgEsAqwB/wEuAq0BfAHOAawBLwJ8Ac8BLgJ8ATACzwHOAWcCrgHQAZcBfgF+AdEB0AGYAdEBfgGYAdIB0QEyArABrwGwATMC0wGBAQMCmQHTAQUCmgEGArEBsgGzAQYCsgFqAgYCswGbAQcCtAE2ArMBYwG0ATUCtQE2AmMBhAEIArUBNQI3AoUBtgGcAdQBCQIJArcBnAHYAdUBuAG4AdUBuQG5AdUBCgK5AQoCCwILAtYBuQHWAQsCOwLWAbsBuQHXAdYBDgK8AdgBuAHXAQ4C2QG8AdoB2AHcAdoBvAHbAd0B2QHcAd4B2gHfAd0B2wHDAd0B3wHcAeMB3gHCAeMB3AHDAd8B4QHDAeABwQHDAeEB4AHiAeMBwgESAuIB5AHkAcEBEQIRAsEB4AETAuIBEgLoAeYB5QHoAeUBGQLoARkC5wHqAeYB6AHpAegB5wHrAeoB6AHsAegB6QHsAesB6AHsAekBHgLvAe4B7AHwAe4B7wHxAe8B7AHxAewB7QHEAfQB8AHEAfAB7wHxAe0B8gHzAfEB8gHFAfQBxAHyAccB8wGhAfQBxQGhAfUB9AHyASICxwH1AaEByAHJAccBIgIkAskBIgKKASMCyAEkAmECyQElAqIBYQJSAfcBigGMAfoBygEnAqQB+AEnAikCpAEqAvwBKQL9AfsBzAH9AacB/gGnAaoB/gGIAqkBKwKIAv8BqQGtAS4CqwEsAi8CrAFnAs4BLwIwApcB0AFnAgACrgFoAgACZwIBArABMgIzArABAQLSAZkBaQKZAQMCaQKxAQMCgQEEAgMCsQEFAjQCmwE0AgcCmwE1ArQBBwI2AoQBuAK4AoQBhQG4AoUBNwJsArYBtwEJAmwCtwFrAgkC1AE4AtUBDALVATgCCgLYAQ0CDALYAQwC1QE7Ag4C1gEOAj4C2QEPAg0C2gHaAQ0C2AHZAT8C2wHZAT4CPwLeAUIC2gHaAUICDwLbAT8CQwLfAdsBQwLeAeMBRgLfARAC4QHgAUUCEQJFAuAB4QETAuMB4gERAkcC5AFHAhIC5AEUAhMCEgIUAhICFQISAkcCFQIXAk0CUAIYAlACUQIaAk8CGAIaAhgCGQIZAhgCUQLmAVQCGgLlARoCGQLmARoC5QHmARsCVAJRAucBGQLnAVECVgJRAnwCVgLqARwC5gHmARwCGwIdAucBVgLpAecBHQLrARwC6gFXAhwC6wHsAe4B6wEeAukBHQIeAu0B7AFaAh4CHQLtAR4CWgIfAusB8AHwAesB7gHyAe0BWgL0AR8C8AHyAVoCWwIhAh8C9AEgAvIBWwL0AfUBIQIgAiIC8gH1ASMCIQIiAiACXgL1AcgBIwJgAiICXgJgAiQCIgKKAaoCIwIlAvYBogEmAvYBJQL3AYUCzQL5AYUC9wHKAYUC+QHKAfoBYwJjAswBKAJjAvoBzAH7ASgCzAErAioCrALNAWUC/gHNAf4BqgGKAv8BiAKKAiwC/wGrAS0CzQEuAmYCqwGuAi8CLAKMAi4CzwGMAs8BMAIvArACZwIyAgACaAIyAmgCjgLSAY8C0QECAo8C0gECAtIBaQIzArMC0wHTAZECBQIGAgQCsQE0AgUCkQLWAmoCswHWArMBNgI1ApMCCAIIAmsC1AG2AZUCNwK2AWwClQI4AjkCCgI5Am0CCgIKAm0CCwJtAjoCCwILAjoCOwI6AjwCOwI8Aj0COwI9Ag4COwI9Aj4CDgJwAj4CPQINAg8CcQJAAg8CQgJBAkMCPwLeAUYCQgJEAhAC3wFEAt8BQwLhAXQCRQLhARACdALjAUkCRgIRAkgCRwIRAnUCSAJ1AhECRQJJAuMBEwJHAkoCFQJ3AkcCSAJKAkcCdwJ2AkkCTAJMAkkCEwIUAkwCEwIXAhQCFQIXAhYCFAIVAk0CFwJNAhUCSgJNAkoCSwIWAkwCFAJ4Ak0CSwJPAkwCFgJOAkwCTwJQAhYCFwJSAlACTQJ6Ak0CeAJPAhYCUAJSAk0CegIYAk8CUAJQAlICUQJTAlICegIaAk4CTwJRAlICUwJUAk4CGgJ8AlECUwIbAlUCVAJ8An0CVgIcAlgCGwJ+AlYCfQJ+Ah0CVgJXAlgCHAJZAh0CfgJaAh0CWQJcAlcCHwLrAR8CVwJZAlsCWgIhAlwCHwIhAl0CXAJdAiECgwJeAiACWwKDAiECIwJeAl8CYAIjAqoCgwJhAiQCYAL3AaoCigFiAvYBJgL2AWIC+AFiAicC+AGHAikCJwIoAvsBZAKHAioCKQKHAqwCKgJkAv0B/gH9AWQC+wErAqwCiAL+AWUCqwItAmUCzQGrAWYCLQLuAjAC0AHQATEC7gJnAo0CaALQAdEBMQIyAo4CAQJpAhIDAgK0ApEC0wGSAmoC1gLzAjUCBwKTAjUC8wK4AtYCNgJrAggCkwKVArgCNwIJApQCbAJrApQCCQIMApYCOAI5AjgClgI8Am8CPQKaAm4CDQIMAg0CbgKZAj0CbwJxApoCDQKZAnACPQI+AnACugIPAkACcQK6Aj8CPgJBAj8CugJAAkICmwLcAkMCQQJCAkYCmwLcAnICQwKbAkYCcwJyAkQCQwJ0AhACRAJ2AkYCSQJIAnUCvgJ1AkUCdAK+AncCSAKdAkoCdwJMAp8CdgKhAp8CTAKdAksCSgKgAngCSwJ5AqECTAJ4AqACogJOAnkCTAJ4AqICegJOAlUCeQJUAlUCTgJ6AqICowJ6AqMCUwKjAqYCUwJTAqYCfAIbAnsCVQIbAqUCewJ9AnwCpgJYAqUCGwKlAlgCxQJXAoACWAJYAoACxQJZAn4CfwJcAoACVwJcAoECgAKnAlsCWQJcAl0CgQKnAoICWwJeAlsCggKCAl8CXgKDAqoChAJgAl8CywJhAmACywLLAiUCYQLpAmICJgJjAoUCygFjAoYChQInAmIC0ALRAicC0AKGAmMCKALRAocCJwL+AasCZAKJAooCiAKLAiwCigKuAiwCiwJmAi4CjAKwAi8CrgLuAowCMAKNAmcCsAKwAhADjQLRAbECMQLwAo4CaALxAgECjgICAhIDjwIBArICMwKzAjMCsgIDApACaQIDAgQCkAKzArQC0wHUAgQCBgKSAgYCagK2AgcCNALzAgcCtgK3AtYCuAKUApUCbAKWApcCOQI5ApcCbQKXAtkCbQJtAtkCOgKWAgwCmALZAjwCOgIMAm4CmALaAm8CPAK6AnACmQLcAkECugL9AkQCcgJzAkYCngJ0AkQCnAKcAkQC/QKeAkYCdgLfAncCvgJ3At8CnQKeAnYCnwKdAr8CSwK/AqACSwJVAqQCeQJ7AqQCVQLjAqMCwgKjAuMCpgKmAuUCfgJ9AqYCfgLlAn8CfgLlAsQCfwLGAoACgQKBAqgCxgKnAlkCfwJdAqgCgQKDAqkCXQJdAqkCqAKEAqkCgwKCAggDXwKqAugChAJfAggDywLLAukCJQLpAiYCJQLNAqoC9wHOAmIC6QLOAksDYgJiAksD0AIoAmQChgKJAogCDAOJAioDigJmAq0CLQKvAu0CZgKvAmYCjAKwAq4C0wIQA7AC0wJoAo0C8AKPArEC0QEBAvECsgKyAhMDswIUA7QCswKQAgQC1AK1ApECtAK1AjQCkQK2AjQCtQLUAgYCkgJrApMCFwP0ArcCuAL1ArgClQKUAtcClQJrAjgDlAIZAzwC2QIZA9oCPAKYAm4C+AJuApoC+AL4ApoCuQK7ApoCcQK6ApkC+QK7AnECQAKbArsCQAJzAt0CmwL7AnIC3ALdAnMCvAJzAp4CvAKeAt4CvAL+AnQCnAK+AnUCvQK9AnUCdAK9AnQC/gK/Ap0C3wKfAsACngKhAsACnwLgAqACvwKgAuAC4QJ5AsACoQJ5AsECwAICA6AC4QKgAgIDogKkAsECeQICA6MCogLCAqMCAgN7AqUCpAIFA6QCpQLjAgQDpgLFAsMCpQKAAsYCxQJ/AsQCxwLHAqcCfwLmAoICpwKpAskCqAKCAuYCCAPKAqkChALKAoQC6ALMAukCywKFAs8CzQKFAuoCzwLqAoUChgLQAusC0QKGAmQC0gJlA4cC0QJlA6wChwIMA6wCZQMMA4gCrAJlAi0CDgMOAy0CrQKLAooCKgPsAosCKgNmAu0CrQIPA68CjAIPA4wC7gIxArEC7gLwAvECjgKPAhIDLwMxAxIDaQJpApACMQMTAxQDswLWAtUCkgIXA5MC8wK4AvUC9AI4A2sCUwNTA2sCFwP1ApUC1wL2ApYCmAKWAtgClwLYAvcClwL3AtkClwIYAxkD2QJvAtoCHAOZAm8CHAOZAhwD+QK7ArkCmgK7AjoDuQL6AroC+QK6AvoC2wLbAtwCugKbAt0CuwLbAvsC3AJyAvsC/AL9AnIC/AKcAv0C/gK+AgAD3wIAA74CvQLAAt4CngJAA78C3wLgAr8CQAOkAgEDwQIgA8ICAgMgA+MCwgLkAuICpALjAiADAwOkAgUD5AIEA+MCAwPDAgUDpQIEA+UCpgIEA8QC5QLFAsYCwwKoAsgCxgLHAgYDpwKoAskCyALmAqcCBgPJAqkCygImA8sCCAMmA8wCywKqAs0C6ALMAs4C6QIJA84CzALOAgkDSwPSAuoChgLrAtACSwPrAmUD0QLSAmQCqwJlAg4DKQNlAikDqwINAyoDiQKLAuwCrgLTAq4C7AIuA7IC8QJQA5ACMgOQAtQCMgO0AhUDtQIzA7YCtQKSAjQD1AIWAzQDkgLVAhYDkgLyAvMCtgJRA9UC1gI2A/MC8gK3AlED1gI2AxcD8wI4A9cClAL2AtgClgL3AhgD2QL4AvYCmAI6A7sCVAPdArwCPQPeAj0DvALeAv8CPQP+Av0CPgMAA70CPwNAA98CAAPAAh8D3gIeA+EC4ALBAh8DwAJYA+ECHgPBAgEDHwNYAwID4QKkAuICAQNEAwMDIANGA+QCBQPDAiIDBQNFA8QCBANHA8QCRQPGAiIDwwIiA8YCIwPEAkcDSQNJA8cCxALGAsgCIwMGA8cCSQPJAgcDyAIkA+YCBgPnAgcDyQLKAucCyQIkAwgD5gLKAugCYQPoAs0CYQPPAmEDzQIKA+oC0gJlA+sCZAOrAikDCwMMAw0DiQKDA+wCKgNqAxAD0wLvAg8D7gKNAhADTgNOA/ACjQKxAhED7gJPA/ACTgOxAi0DEQOPAi0DsQIwAy8DEgMuAxMDsgIxAzADEgMUAxUDtAI0AzID1AIzA7UCFQMzA/ICtgJuA7cC9AJuA/QC9QLYAnED9wIaA/YC+AIbAxoD+AK5AhsD+ALdAlUDuwL7AtsCPAP8AvsCVgM+A/0C/AI+A5ID/gIdAwADPwP/At4CHwNAAx4D4AJDAwIDWAMgAwIDQwMhA+IC5AJdAwMDRAMhA+QCRgMEAwMDRQMiA0YDBQPIAn4DIwN+A8gCBwMkA2ADCAPKAiUD5wJgAyYDCAMmA2IDzAJKA2EDzwLqAkoDzwJLAycD6wInA2QD6wKrAgsDKAOrAigD0gKtAisDDgPsAoMDaAOlA9MC7AJqA9MCpQOvAg8DaQNpAw8DLANNAxADagNOAxADTQMRA+8C7gJPA/EC8AIvAy0DjwIxA5ACUAMTA2wDFAPyAjMDNQNSAxcDNgNTAxcDUgNuAzcDtwJwA24D9QLXAnAD9QLEA9cCOAP2AnED2AJxAzkD9wI5AxgD9wJzAxkDGAMZA3QD2gJ0AxwD2gJ0A/kCHAOvA/kCdAM6AxsDuQKNA/kCrwM7AzoDVAP5Ao0D+gJVA1QDuwI8A9sC+gI9A1UD3QKQA/sCPANWA/sCkAM+A/wCVgOSAz8DvQL+ApIDvQIdA0ADAAMfA0ED/wJXA0ADdwMeA0ADVwMfA0IDQQMfAwEDQgNXA1gDHgMBA1kDQgMBA1oDWQNbAyADQwMBA+ICIQNbA0QDIAMhA1wDWgNFAwMDXQMhA0YDXANGAyIDXgNHA0UDfANIAyIDIwNJA0cDfAMjA34DXwNJA30DBgMHA+cCfwNhAyUDygImA2ADYgNiAwkDzAJiA0sDCQMoAwoD0gIOA2cDKQMqAw0DgwMrA60CTAOtAu0CTANpA+0CrwKnAywDDwPvAqcDDwNPA6oD8QIvA74DLQMuA/ECqgMvAzADvgMwAzEDUAMyA4YDUAMyAzQDiAMVA4cDMwPVAjQDFgM2A/ICNQNRA7cCNwPDA3AD1wLEA8MD1wJvA8QDOANvAzgDUwMaA4oD9gJzA3QDGQNVAz0DkQORAz0D/wKRA/8CdgN3A0ADHQNBA3YD/wKZA0MDWANbA0MDmQMBAyEDWgOaA0QDWwNdA0QDmgObA0UDXQN7A0UDmwNeAyIDSAMjA18DSAN9A0kDfAOfAwYDfQMHA38DfgOfAyQDBgMlA38D5wKAA2ADJANhA4EDJQOgA2IDYANKA6EDYQPqAmMDSgOjA0sDYgMKA2MD6gKjAycDSwNjAwoDKANlA2YDDAPXA2YDZQMNAwwDZgNnAw4DKwNmA7oDDQODAw0DugNMA+0CaQOlA+wCaAPvAqgDpwPvAhEDqAO8A08DTgMtA2sDEQOqA08DqQOEAy4DqgMuA6sDEwMyA4gDhgOHA78DMwO/AzUDMwPlAzQD1QLlA9UCUQNSA20DUwNvA1MDbQOKA3ED9gKtAzkDcQM5A3IDGANyA3MDGAMaAxsDdQM7AxsDOgNUA44DOwOPA/oCjQM8A/oCjwM+A1YDyQOTAz8DkgMdAz8DkwNBA5UDdgNCA3gDQQOVA0EDeANXA3cDlgOXA1cDlgOXA1gDVwNZA5gDQgOXA5kDWANaA5gDWQNaA7UDmAPPA1sDmQNaA9EDtQOaA1sDzwNcA9EDWgPRA1wDegN5A10DmgNdA3kDmwNGA5wDXAN8A0UDewNfA54DSAOdA30DfAOAAyQDnwMlA7gDfwOgA2AD1QOBA2EDggOCA2EDoQOhA0oDYwOgA6MDYgOjA2QDJwPXA2UDZAPZAykDZwMpA9kDCwOmA2oDpQOmA00DagO8A04DTQMRA2sDqAO8A6kDTwMtA98DawO+A98DLQMeBIQDqgOEA6sDLgNQA4UDMANsAxMDqwNsAxUDFANSAzYDwAM2AzUDwAOsA20DUgNuA3ADwgPDA8IDcAOKA4kDcQOJA60DcQN1A4oDGgNzA64DdAOuA4wDdAOLA3UDGwN0A4wDrwOLAxsDOwNUA7EDjgNVA7EDVANWA5ADyQPJA5IDPgOUAx0DkwOUA8wDdwOUA3cDHQPNA5cDlgNCA5gDeAPQA5oDzwM1BJsDeQN6A1wDnAO2A3sDmwNeA5wDRgNIA54DXgNfA7cDngN+A7cDXwN+A9QDtwN+A38D1AO4A9QDfwOAA9UDYAO4AyUDgQOiA6EDYwOkA2MDKANkA6MD1wMoAwsDpAO6A2YDaQSDA9oDaAO7A0wDaQOlA2gD2gNNA9wDvAMwA4UDvgOFA1ADIQSGAyEEUAPgAxUDbAMBBIYDiAOHAxUD4APjA4gDNAO/A4cD4gPjAzQD5QPBA+UDUQPBA1EDNwPAA6wDUgMCBDcDbgOtA+YDOQPmA3IDOQOKA3UDxgOKA8YDiQNyA64DcwONA68DxwPHA48DjQOwAzwDjwORA7EDVQPIAzwDsAM8A8gDkAN2A7IDkQPJA5ADyAN2A8sDsgPtA8oDkwOTA5ID7QN2A5UDywOUA5MDygN3A8wDlgPNA5YDzAN4A7MDlQOYA7MDeAOYA/IDswPOA5cDzQPOA5kDlwOYA7QD8gPPA5kDzgO1A7QDmAPQA/UDmgN5A5oD9QP1A/cDeQPRA3oD0gP3AzUEeQOcA9IDegP7A5wDXgOdA3wDewP7A14DngP8A30DnQP9A30D/AP9A58DfQP9A4ADnwO4A4EDuQOBA4IDuQPVAxkEoAM5BKMDoAOkA6IDYwMLA9kDpAPXA2kEZgNnAysDAAQrA0wDAAS6A9oDgwPbA6UD2gO7A2kDLAPdAywDpwPcA00DpgPeA6oDqQMeBKoD3gOFA70DvgMgBOADbAOGAwEEIQThA4gD4wM1A78DwAMCBMEDNwMCBG4DwgMlBG8DbQNvBMIDwwPEAyYEwwMlBMQDbwPFA4kDxgOJA8UDrQPFA+YDrQPmA+cDcgPnA64DcgN1A4sDxgOMA64D6AOMA+gD6gOvA4wD6gPrA4sDOwOvA+oDxwOOA+sDOwOOA7ED6wOwA48DxwORA7IDsQPJA+wD7QPtA5IDyQOVA7MDywMLBJQDygOUAy4EzAPMAy4EDQTMAw0E8APwA80DzAPzA88DzgO1A/QDtAO1AxUE9APRAxUEtQP6A50DewM3BPwDnQO3A9MDngO3A/4D0wPUA/4DtwP9A2UEgANlBNUDgAPWA9QDuAM5BNcDowPXA9gDaQRnAwAEjwSmA6UD2wPdA6cDqAM8BN0DqAM9BLwD3AOpA7wDPQTfAxwEawO+A70D3wNrBIQDHgRrBKsDhAMgBGwDqwPhAwEEiAPgA+IDhwMiBMADvwMiBL8D5AMjBOUDwQOsAyUEbQNABMEDAgQmBG8EwwPGAwMExQPGA4sDBATnA+gDrgPpAwQEiwPrA+kDiwPHA+oDBgQGBLADxwMHBLEDsgOwAwYEyAOyAwgEBwTsA8kDyAPLAwgEsgPvAwgEywPKAwkE7gMLBMoD7gMJBMoD7QMuBJQDCwSzA+8DywOzA/ED7wOzAw8E8QPNA/ADMQTyAw8EswMxBBEEzQMRBM4DzQMSBM4DEQTyA7QDMwTzA84DEgT0AzMEtAPPA/MDFATQA88DFAQUBPUD0APRA/YDFQQWBNED0gObAzUEfgS2A5sDfgT4A3sDtgP5A5wD+wP4A/oDewM3BJ0D+gNlBP0D/ANlBIsE1QMZBNUDiwS5A9YDuAO5A4IDGgShA6IDggMbBKADGQQbBDkEoAOkA9kD/wOPBDoEZwO7AwAETAMsA6UEuwPbAzsEpgODBNwDpgODBD0E3ANrAxwEqAMfBKsDawQhBD4EhQM/BOADIAS/A+ID5ANuBCYExANuBMQDJQTFAwME5gMDBCcE5gPmAycE5wPGAwQEAwQnBEYE5wPoA+cDRgToA0YERwRHBCkE6gPoA0cE6gMFBOkD6wMpBEsE6gPqA0sEBgSxAwcE6wMFBOsDBwRPBMgDBgRPBOwDyAMJBO0DKwQrBO0D7AMMBAgE7wMKBAsE7gMKBC4ECwQMBO8D8QMNBC4EDgQOBDAEDQQwBPADDQTwAzAEMQQPBPIDEAQQBPIDXQRdBPIDMwQTBPMDEgTzAxMEFAT0AzQEMwR9BPYD0QP1A5oE9wMWBH0E0QOaBDUE9wOcAxcE0gP4A7YDfgT5AxcEnAMYBPkD+wMYBPsDngPTAxgEngM3BJwE/APWA2YE1AMaBDgEuQOCA6IDGgT/A6IDpAOzBNcDOQSzBNgD1wPZA2cDOgRpBJAEugOQBLQEugO0BNoDugNqBNsD2gOlBLUEuwPdA6UELAM7BIMEpgPeA6kD0QS9Ax0E3wOFAz4EvQOrAx8EIATjA6cE4QNsBOMD5QMjBGwE5QOTBMADIgQkBCMEwQMkBMEDQASsA8ADkwRtBCUErAOUBCYEbgQoBAMEBAQDBCgEJwREBEYEJwQEBEIEKARCBAQE6QNCBOkDKgQqBOkDBQRHBEsEKQRKBAYESwRRBAcECARKBE8EBgRPBCsE7ANRBAgEDARSBAkEKwRVBAoELAQsBAoE7gMsBO4DUgRSBO4DCQRTBAwELwQKBC0ELgTxAy8EDAQtBA4ELgRXBA4ELQQPBDIE8QMvBPEDMgQwBA4EVwQwBFoEMQRaBBEEMQQPBBAEMgRaBF4EEQReBBIEEQQTBBIEXgQzBDQEXQQTBGEEFAQVBDQE9AMVBPYDNARhBHwEFAT1AxQEfAQ1BJoENgQ2BH4ENQT6A/gDgATTA4EEGATTA2QEgQT+A2QE0wOJBGUE/AOKBGQE/gOKBP4D1APUA2YEigSLBBsEGQS5AzgE1gOiA4IEGgT/A9kDOgTYA44EaQTPBAAEpAQABLsDpASoAxwEPATRBKkDPQT1BB4E3gPhA6cEAQS8BOADPwTiA+ADvARsBKcE4wOsA5MEbQSqBAIEwgNvBKoEwgNBBG4EJQSUBG8EJgRDBCcEKARDBEQEJwRDBCgEQgRFBEYERAREBHAERQRFBEcERgRFBEgERwRCBCoESQRIBEsERwQqBEwESQRIBEoESwQFBEwEKgQHBFEEBQQFBFEETARRBE0ETAROBE8ESgRNBFEEdgROBFAEKwROBCsETwQsBFIEUARQBFIEKwRTBFEEDAR2BFEEUwR2BFMEVARUBFUELARTBFYEVARTBC8EVgRUBC0EVQRUBFYELQRVBC0ECgQvBFkEVgRWBFcELQQyBFkELwRWBFkEdwRWBHcEVwRaBDAEVwRXBFgEWgRbBFkEXAQyBFwEWQQyBBAEXARYBF4EWgRYBFsEXgRdBF8EEAQQBF8EXARbBFwEeAR4BFwEXwRbBHkEXgRfBF0EewR5BBMEXgRgBF0ENAR6BBMEeQQTBHoEYQT2A2IENAR8BJoE9QMXBBYE0gP4A34EfwQ3BPoDgASJBPwDnASeBGUEiQSeBIsEZQQ4BGYE1gMaBIIEOASiA2gEggQ5BBsEZwT/A2gEogOiBLMEOQSzBI4E2AOPBAAEzwS0BGoE2gO2BDsE2wPdAzwEkQQoBdEEPQTfAx0EHAQeBPUEawQ+BNIEvQMgBB8EKwWEBD4EIQSEBCEEAQRtBEEEJQSqBEAEAgRwBEMEQgRDBHAERARxBEgERQRCBEkEcARwBHIERQRFBHIEcQRJBHMEcARwBHMEcgRMBE0ESQRJBE0EcwRyBHMEdARyBHQEcQRxBEoESARxBHQESgRNBHUEcwRzBHUEdAR0BE4ESgR1BFAEdAR0BFAETgRNBHYEdQR1BCwEUARUBHUEdgR1BFQELAR3BFgEVwRbBHcEWQR3BFsEWAR4BHkEWwRfBHsEeAR4BHsEhQR4BIUEeQRgBHsEXQR6BHkEhQR6BIcEYQQ0BGIEYASHBHwEYQRiBPYDfQSxBDYEmgSABPgDfwQYBMwE+QOMBBsEiwQ4BKAEZgSMBGcEGwSgBDgEggQ5BGcEogSPBCMFOgQkBWkEjgS7A7UEpAS2BNsDagTdA5EEpQTzBIMEOwQoBT0EgwQcBLcEPAS9A6YEHQSSBB8EawSnBPcEAQS8BOQD4gNsBCME0wQkBNMEIwRtBL8EQQSqBL4EQASrBKoEbwSUBKsEbwSIBHsEYAR7BIgEhgR7BIYEhQSGBIcEegSFBIYEegRgBGIEiAR8BLAEmgR9BBYEyQQ2BJsEfgQWBBcEygSbBH8EfgT5A7IEFwQYBIEEzAScBDcEgASKBGYEnwShBGgE/wONBKEE/wP/AzoEjQRpBCQFkASQBGgFtAQdBLgEHATSBKYEvQMrBR8EkgSEBPYEPgQrBT8EIAT3BIQEAQS8BD8EuwRLBacEbASTBCIE5AOXBIYEiASVBIYElwSIBJYElwSGBJUEhwSVBJgEhwRiBJYEiASZBJYEYgSHBLAEfASYBLAEhwR9BJkEYgR9BMkEmQQXBLIEygR/BMsEgARkBGMEgQTNBIkEnASKBJ0EZAQeBZ4EiQQfBYsEngQfBYwEiwSCBGgEoASNBDoEIwWPBM8EowTwBLYEagQ8BLcEkQTzBCgFgwQpBdEEKAUpBd4D0QT1BN4DKQW5BJIEawS7BD8EKwVsBNMESwWTBOQDqARABL0EJASpBG4EQQRBBL8EqQSXBK0ErASXBKwElQSuBJUErAStBJYErwSWBK0ElwSYBJUErgSWBJkErwQXBbAEmASwBBkFmgSxBJoEGQXKBMkEFgSxBJsENgT5A8wE6wScBIAEywRkBJ0EYwQeBYkEzQRmBKAEnwTuBGcEjATOBLMEogSjBCMFjwSkBLUERAW0BPAEagS2BPMEOwS3BBwEuARrBPUEuQRLBfcEpwS9BNMEJAS9BPgE0wS+BL0EQASpBPkEbgSUBG4E+QTBBNUE/wTABNUEwQTABMEExATEBMEEwgTbBMQEwgTFBMMEwATFBMAExATGBMUExATGBMQE3ATcBMQE2wTdBMUExgSsBOgExwStBOgErATHBOkErASsBOkErgStBK8E6ASuBBcFmASvBJkEyASbBBsFfwT5A+sEsgQbBcsEfwSBBB0FzARjBB0FgQTsBM0EnASdBB0FYwSKBJ8EnQSfBKAE7QSMBKEF7gSgBGgEIAVnBO4EzgSiBGcEzgTOBEIFswRCBY4EswTPBKQERAW0BGgF8AS1BPEERAUlBbYE8AQlBSYFtgSlBNAEtQQ+BPYE0gT3BEgFhAQtBeQDvAQtBagE5ANtBJMELgX5BKsElAQvBf8E/QT+BNQE1QTVBNQE/QTVBP0E/wTXBP4E1QTBBP8E1gTXBNUEwATBBNYEwgTDBNcEwATYBMIE1gTaBNkE1wTaBNcEwwTbBMIE2ATFBNoEwwQGBdoExQTcBNsEBAXbBNgEBAXdBAYFxQTeBMYE3ATeBNwEBAXdBMYE3wTfBMYECAUIBcYE3gQLBQYF3QTfBAgFBwUMBQsF3QTdBN8EDAUQBeAE4gTjBOIE4QTjBOEEEQXlBBAF4gTkBOUE4gTkBOIE4wTmBOQE4wTjBBEFEwUUBeYE4wTHBOUE5ATHBOQE5gToBOUExwTHBOYE6QTpBOYEFAXoBBYF5wTpBBQFFQWvBBYF6ATpBBUFrgQXBa4EFQU9BcgEmQQXBWEFsASZBMkEPQViBRkFsATJBMoE6gQaBRsFmwScBMsE7ASGBc0E7ASHBZ4EHgWHBR8FngShBYwEHwXtBKAEIAVoBCIFIAWhBCIFaAQkBe8EkARoBZAE7wS1BNAE8QSRBPIEpQQnBSgF8wS4BPQEtwRtBfUEKQUdBG4FuAQdBKYEbgW6BCsFkgRIBfYEhARIBfcESQVKBfcESwWTBKgELgW+BJAFvQRMBb4EqgRMBaoEqwT6BPsE1ATUBPsE/QT+BPwE1ATUBPwE+gT/BC8FMAXWBP8EMAXWBDAFAQUABf4E1wQxBdYEAQXXBNkEAAUxBdgE1gQxBQIF2ATZBAUFAwXaBAUF2QRWBdgEAgUGBQUF2gTYBFYFBAUEBTQF3gQGBQoFBQUIBd4ENAULBQoFBgXfBAkFDAUJBd8EBwXgBAoFCwUOBQoF4ATgBAsFDAXgBAwFDQUNBQwFCQXiBOAEDQXiBA0F4QThBA0FDwUSBeAEEAUSBQ4F4AQPBREF4QQRBQ8FOAXlBBIFEAURBTgFEwXlBDsFEgUTBRQF4wToBOcE5QTlBOcEOwUUBRMFFQWvBBgFFgXIBBgFrwQVBV8FFwViBbAEYQVjBT0FyQQaBbEEnAWbBLEEGgXqBMoEsgTMBD4F6wQdBT4FzASfBGYFnQShBUAF7gQiBSEFIAWhBEEFIgWNBEEFoQSNBCMFiwWOBEIFJAXPBEQFuAXQBEUF8QSlBPIE0ARGBbYEJgVGBfMEtgS3BI0FkQRsBSgFJwX1BEcFuQTSBG8FpgT2BCoF0gS7BCsFpgW7BCwFvAQtBbwELAVwBUoFSwW/BG0ELgX6BE0F+wROBfwEdQX8BE4F+gRNBf0E+wT9BE0FLwX+BAAFdQX+BHUF/AQwBS8FUAUBBTAFUgXZBDIFAAVSBTEFAQXZBAMFMgUxBVIFdwUxBXcFAgUFBTMFAwUCBXcFVgVWBTUFBAU1BTQFBAUKBVkFBQUHBQgFNgU2BQgFNAV9BQkFBwUHBTYFfQU3BQkFfQUOBVkFCgU3BQ0FCQUNBTcFDwUPBTcFWwUSBTkFDgVbBTgFDwU4BVsFXAUSBToFOQU7BToFEgVdBRMFOAU4BVwFXQU6BTsFPAU8BTsF5wQWBTwF5wRdBRUFEwVeBTwFFgVdBV8FFQVeBRYFGAVhBRcFXwVjBckE6gSxBBkFnAWyBOsEZQUbBcsFywSFBcsEywWFBewEywQeBc0EhgWJBc4E7gSKBc4EiQWNBIsFQQVCBc4EjAUjBaMEQwVCBdQFJAXUBe8EJAWjBM8EuAXwBGkFJQWNBfIEkQRsBSkFKAX0BLgEbgVsBW0FKQVtBUcF9QRvBboFpgRHBbsFuQRvBdIEKgW5BLoEkgS6BKYFKwVKBUkF9wT4BEsF0wSQBfgEvQSoBZAFvgS/BC4FcgWpBJIF+QSrBN4FTAXeBasE+QROBXMF+gT6BHMFTQVNBXQFLwV1BU8FTgUvBXQFUAUABVEFdQVQBasFMAVSBTAFqwVUBVEFMgVRBQAFMgVVBVQFMgVVBTIFAwVSBVMFdwUDBTMFVQV3BXgFVgV6BTUFVgV4BXoFVgUzBQUFWQVXBTQFNQU2BVcFWAVXBTYFNAV9BTYFWAV+BTcFfQUOBVoFWQWYBTcFfgWYBVsFNwU5BVoFDgVbBYAFXAVgBV4FGAVhBV8FsgVgBRgFyAQ9BWAFyAScBRkFYgWcBWQFGgXqBLIEZQUbBRoFywUdBRwFPgU/BR0FnQSdBGYFPwWfBO0EZgWHBaEFHwUgBYgF7QSJBe4EQAUjBUMFiwVDBaMEZwWjBLgFZwVpBfAEaAXxBEUFRAXyBGoF0ARGBScF8wS3BNgFjQVrBWwFJwW7BUcFbQWmBLoFbgUqBfYEjgVJBb0FSAW7BI8FLAUtBSwF2wUtBdsFpwVLBfgEcAVxBS4FqAS/BJEFqQS/BHIFkQVMBagFvgSRBZIFqQTeBfkEkgVzBd8FTQVOBU8FcwV2BVAFdAWrBVAFdgVUBZUFUQWrBVMFUgVTBZYFdwUzBXkFVQV3BZYFeAV5BTMFewV6Ba0FNQUzBXwFewUzBVkFfAVXBTUFrQV9BVgFfgV8BVkFWgWABVsFmAV/BVoFgQU5BYEFWgVcBYAFmgU6BYEFOQWCBV0FmgWaBV0FXAWBBTwFXgU6BTwFgQWyBV0FggWyBV8FXQWDBWEFsgViBWEFgwWbBWAFPQW0BWIFgwVjBZsFPQW0BZwFYgVjBeoEZQXrBJ0FZQWEBcsFGgXrBJ4FnQU+BZ4F6wQcBcwFPgUDBuwEhQUDBoYF7AQdBT8FHAWgBR4FhgWgBYcFHgWhBbUFQAUgBSEFiAUhBSIFogWKBYwFzgRDBQkGiwVEBUUFuAUmBSUFRgWNBaQF8gRrBScFRgVIBmwFawX0BNgFtwTZBW0FbAVvBSoFpQW5BNoFugRIBY4F9gRIBb0FjgWmBY8FuwSPBdsFLAVKBdwFSQWnBagELQUQBvgEkAVPBakFcwVzBakF3wXfBaoFTQVNBaoFdAWqBXYFdAWTBXUFlAVPBXUFkwVRBZQFdQXiBasFdgWVBZQFUQXCBVMFqwVUBawFlQVVBawFVAV5BawFVQXCBZYFUwWWBXoFeAXFBVcFrQXEBVgFVwXEBVcFxQWXBX4FWAVaBbAFfAWXBZgFfgV/BbAFWgWABZgFrwWZBZoFgAVgBcgFXgXKBRoFZAWEBRoFygU+BcwFngWgBYYFAwY/BZ8FHAXqBaEFhwXQBWYF7QSIBdAF7QRABbUFBQYFBokFQAWJBQUG0gUGBokF0gUGBooFiQXtBYoFBgaLBaMFQQUJBqMFiwVCBYwF1AW4BdUFZwVoBe8E1gXWBWkFaAVFBdAEagXvBUYFJQXyBWsFRgXYBaQFjQVuBbkF9AS6BW8FpQXaBbkEuwW8BboE2gW8BaYFugRJBdwFvQXcBUoFvgW+BUoFcAWoBKcFcQUuBXEFcgWoBb8FkAXABagFTAXeBcAFTAWTBfUFTwX1BakFTwWqBeEFdgV2BeEF4gWUBZUFwQUaBpYFwgX3BZYFGgZ7BeQFeQWWBR0GegWtBXoFHQbFBa0FwwV7BXwFrgWuBXwFsAXEBZcFWAWvBZgFlwV/BeYFsAX6BYAFrwWBBeYFfwWABfoFmQWBBbEF5gWZBYIFmgXHBYIFmQVeBbEFgQXIBbEFXgXHBbIFggWzBcgFYAWbBbMFYAWdBZsFYwVlBZ0FYwWEBcoFAAaeBf8FnQWFBcsFAwYcBZ8FzAVmBdAFPwXqBYcFoAXqBbUFoQUhBaIFiAUiBdEFogUiBdMF0QVBBdMFIgWjBdMFQQUqBooF7QWKBSoGjAVnBdUFtwXUBS8G7wTvBC8G1gXVBbgF1wVpBdYFCwZFBfAFuAXyBKQFagXZBbsFbQVuBboFuQW+BXAF+ARxBacF8wX4BBAGvgWQBb8FEAbdBXIFcQURBr8FqAXfBeAFqgUWBvUFkwXBBRYGlAWTBZQFFgbjBcEFlQWrBeIF9gX2BcIFqwV5BeQFrAUdBpYF9wV7BfgF5AX4BXsFrgXDBa0FHQaxBcYF5gUhBrIFxwUhBoMFsgXJBZsFnQWcBcoFZAUABssFhAUBBgMGywU/Bc4FnwXQBc4FPwXPBeoFoAW1BeoFBQa2BdAFiAWIBesFtgWIBaIF6wUoBtEF0wUIBowFKgbuBQkGQwUIBi0GjAVDBWcF7gUtBtQFjAVnBbcF7gUlBWkF7wVqBfAFRQW5BdgF9ATZBWwFSAalBSoFDgaOBQ4GKgWmBbwFMwYzBo8FpgWPBTQG2wWnBdsFDwbzBacFDwZyBd0F9AX0BZEFcgVQBsAF3gVQBt4FkgVzBqkF9QVRBt8FqQUUBuEFqgWVBawF4wX4Ba4F+QWuBbAF+QXEBeUFlwWwBeYF+QXlBa8FlwUeBvoFrwXGBfsF5gXnBZkF+gXoBcYFsQWZBecF/AXIBegFsQX8BccFmQXIBbMF6AUhBscF/AX9BYMFIQabBckFswX9BbQFgwWcBbQF/gX+BcoFnAWdBf8FyQUBBssFAAbMBQIGngXNBcwFnwXPBaAFAwbQBekFzgWiBSYG6wXsBdIFBQaiBdEFJga4BfAF1wVqBfEF8AVqBaQF8QXvBfIFRgVIBmsF8gVtBtgFuQUxBroFpQUNBtoFuwUNBm4G2gWOBb0FSwa+BTUG3AXzBd0FcQXABREGqAVNBhIGkQWRBfQFTQZQBpIFEgYSBpIFkQU4BuAF3wXgBRQGqgXiBeEFFwYXBvYF4gVTBsIF9gUZBuMFrAWsBRsGGQY6BhoGwgXkBRsGrAX4BRsG5AXDBTsGxQUeBq8F5QXmBfsF+QX7BcYF6AWzBckFIgb9Bf4FtAUiBskF/wWeBQIG/wXNBQIGzAWfBc4FzQXPBQMGQQbPBQQG6gUEBgUG6gXQBbYF6QUGBtIF7AUoBiYG0QVDBikGBgbTBQcGKAajBQcG0wUJBgcGowW3BWgG7gUtBi4G1AXUBS4GLwbVBQoGtwUKBtUF1wUvBgsG1gULBu8FaQXwBfEFRgbyBe8FRwbYBTAGpAUMBtkFSAa6BTEGuQVtBrkFMQYNBrsF2QW8BdoFbgaOBUsGDgYzBjQGjwVwBksGvQW9BdwFcAbcBTUGcAZxBr4FEAbzBZIG3QVzBlEGqQVRBjgG3wU4BhMG4AUTBhQG4AUWBhUG9QUYBhYGwQU5BvYFFwYYBsEF4wXjBRkGGAY6BsIFUwb3BRoGdgZUBvcFdgYbBvgFHAYdBvcFVAb5BRwG+AXDBR0GeAY7BsQFxQU7BlUGxAXlBcQFVQb7BR8G+QVXBvoFHgY+BvoFVwY+BucF+gXoBUAG+wU+BiAG5wUgBvwF5wWzBUAG6AUhBvwFIAYiBkAGswX/BQIGIwZdBgAGygUABl0GJAYkBgEGAAbNBSUGAgZBBgEGJAYDBgEGQQYlBs0FzgVCBukFtgW2BesFQgYEBuwFBQYmBigGJwYpBu0FBgbtBSkGKgYJBisGBwaHBmUGCAYqBocGCAYsBgkG7gUJBiwGKwZlBi0GCAYKBmkGtwULBmoG7wVHBu8FjAakBTAG8QXyBUcGsQaxBkgG8gVJBjAG2AXZBY4GDQalBTIGMQalBQ4GMgYzBrwFbgZLBkoGDgYzBm8GNAY0Bg8G2wVxBjUGvgXzBQ8GkgY2BnEGEAa/BTYGEAYRBjcGvwVNBvQF3QXABTcGEQZPBhIGTQYVBnMG9QUUBnQG4QUWBhgGFQZ0BhcG4QUaBjoGdgYdBlQGeAYcBvkFPAblBVUGVgb5BT0GPAZWBh4G5QVWBlcGHgb5BR8GPQb7BT8GHwZABj8G+wVbBiEGIAZbBv0FIQb9BVsG/gUjBiIG/wXKBf4FXQYCBl4GIwYCBiUGXgYkBl8GQQbOBWEGJQbpBWEGzgViBs8FQQZiBgQGzwUEBoMG7AVjBiYGhAZDBgYG7AUmBicGhAaHBioGKQbuBWcGLAa3BWkGaAYuBkQGLwZEBkUGCwYvBkQGCwZFBmoGCwbXBfAFsAbwBUYGsAbvBWoGjAZrBrEGRwZtBkkG2AWxBgwGSAbTBgwGsQZtBmwGSQaOBtkFDAY0Bm8GTAY0BkwGDwY2BnIGcQa/BTcGNgZOBjcGwAVOBsAFUAZPBlAGEgaXBnQGFAYYBpgGFQYZBlIGGAY5BlMG9gUbBncGGQZ2BjoGUwYbBhwGdwZ4BnoGwwU7BsMFegaeBlUGOwYfBlgGPQZZBj4GVwY/BlgGHwZZBiAGPgZABloGPwZ8BiAGWQZABn0GWgZbBiAGfAYiBn0GQAYjBn0GIgb+BVsGXAb+BVwGXQYkBl0GfgZeBiUGfwZhBn8GJQZgBkEGXwZiBkEGgQZhBukFQgZiBoMGBAYmBmMG6wWDBqwG7AWsBkMG7AUnBigGywaFBikGQwYoBmQGywaFBoYGKQYHBmQGKAbwBikGhgYHBogGZAaHBikG8AYrBogGBwaJBi0GZQYsBmcGZgYtBokGrgbuBWgGZwYtBq4GLgbXBbAGCgYwBvUGRgbxBTAGRgaMBtEGRwYwBkkGjQb4BmwGbQYyBo8GMQaOBm4GDQYOBkoGMgZuBpAGMwbWBpEGNQZxBtYGNQZMBpIGDwbdBbUGTQa1Bt0FkgZPBk0GkwaUBk4GUAZzBrgGUQZRBpUGOAaVBhMGOAYTBpcGFAYXBnQGmgaYBhgGUgY5BhcGmgYZBnUGUgaaBlMGOQZ1BhkGdwY8BnkGHAZ5BjwGPQaeBp8GVQaeBjsGegZWBp8GvQZWBlUGnwZWBr0GewZ7BlcGVgZXBnsGWQY/BloGoAahBnwGWQZ9BiMGXganBl4GfwZ+Bl8GJAaBBkEGYAZCBoIGYQaBBqkGYgaDBmIGqQaqBkIG6wXrBWMGqgasBoUGQwYsBogGKwaHBokGZQZoBooGZwYuBq4G9Ab0BkQGLgYKBosGaQavBkUGRAawBosGCgZqBkUG0AZqBtEGjAawBkYG9QbRBmsGRwZJBmwGjQaOBgwG0wYxBo8GbQayBpAGbgaQBm8GMwZLBnAGSgY1BpEGcAa0BpIGTAZyBtYGcQbYBjYGNwaTBk0GtQbZBjcGTgaUBlAGTwaWBrgGcwa4BpUGUQYVBpYGcwaVBpcGEwaWBhUGmAZ0BpcGmQaZBpoGdAZTBpoGmwa6BlMGmwa6BnYGUwZ3BpwGdQa7BnYGuga7BlQGdgYcBpwGdwZUBrsGnQYcBnkGnAZ4BlQGnQY9BrwGeQagBrwGWAa8Bj0GWAa+Br8Gewa/BlkGewY/BqAGWAa/BqEGWQZaBqIGoAahBsIGfAbCBlsGfAZbBsIGowaiBloGpQZ9BqUGWgZbBqMGXAZcBqMGpAZeBqcGfQZ9BqcGpQakBl0GXAamBn4GXQamBl0GpAaoBn4GpgZ/BoAGpwaoBl8GfgbFBl8GqAaABn8GxwbFBmAGXwZhBscGfwbFBsYGYAZgBsYGgQaCBscGYQaqBsgGggZCBqoGggarBoMGqQatBqoGYwarBqwGgwaEBq0GYwbKBq0GhAbvBoUGrAYnBssGhAbLBsoGhAaGBoUG8AaIBs0GZAYsBvIGiAYhB4kGhwYsBmYG8gYhB84GiQbOBq4GiQZEBvQGrwZpBosGaAavBtAGRQbQBtEGagb2BrEGawaxBtIG0wbSBo4G0waPBvgGbQYkB44G0gbUBo8GMgayBm4GjgbUBjIGswZKBrMGMgZvBpAGJgeRBicHcAZvBiYHTAaSBrYGtQbYBjcG2QaTBtoGTwbZBk4G+gb6Bk4GlAYsB5QGTwaYBtsGlgaWBtsGtwaaBpkG/wZSBrkGmAaaBv8GmwZ1BrkGUga5BnUG3AZ1BpwG3AYEB98GeAZ4Bp0GBAd6BngG3wbfBp4GegafBgYH4QafBp4GBgfhBr0Gnwa+BnsGvQbhBr4GvQbABrwGoAa/Br4G4wblBqEGvwbBBqAGogblBsIGoQbnBqYGpAbDBqcGgAaABscGxAaCBsgGxwbGBqkGgQbGBhoHqQatBsgGqgbJBqwGqwbJBu8GrAZkBlEHywaFBh4H8AbwBswGhwbyBs0GiAbMBiEHhwZmBmcG8wZmBvMG8gZoBosGigb0BlYHrwbPBosGsAb1BiMHsAYjB88GsAaNBn0HMAYwBn0H9Qb2BtIGsQZcB/gGjwYkB7IGjgZKBtUGswZKBnAG1QbVBnAGJwdfB0wGJgfWBigHkQbXBtYGcga0BmAHKQdyBjYG1wYpB5IGtAYpB7YGkgZhB5MGtQYsB/oGlAYsB08G2gYuB5UGuAaWBrcGuAa4BrcG/Qa4Bv0GLgcuB/wGlQaVBvwGlwaXBvwGmQaZBvwG/waYBrkG2wabBv8GAQcAB7kG3AYBB7oGmwbdBtwGnAYCB7oGAQcCB7sGugbdBpwG3ga7BgIHnQYCBwQHnQZ5Bt4GnAa8Bt4GeQbgBt4GvAaeBt8GBQcGB54GBQfgBrwGwAbgBsAG4gYHB74G4QYHB+MGvgbiBsAG5AYLB78G4wbBBsAGoAbABsEG5AYLB+UGvwblBuYGwgaiBhEHwQbmBucGwgajBsIG5walBhEHogbnBqQGowanBugGpQYTB6YG5wbDBugGpwYTB6gGpgbpBqgGEwfpBhgHqAYYB8UGqAYYB+kGRwcYB8YGxQbHBuoGxAYYBxoHxgbHBsgG6gbqBsgG7AbrBqkGGgfrBqsGqQbtBuwGyAbtBsgGrQbtBq0G7gbJBqsG6wbKBu4GrQbLBlEHygaTB4UG7wZQBx4HhQZRB2QGzQbwBiAHzAbyBvEGzQbzBmcGigbOBlQHewd7B64GzgZ7B/QGrgZWByIHrwYiB9AGrwaLBs8GWAdbB9EG0AbRBlsH9gb2BmsG0QZsBvcGjQZ/B9IG9gZsBvgG9waAByQH0gZeB48G1AayBiQHJQeQBrIG+QaQBvkGJgeRBigHJwdgB7QGXwe0BkwGXwcqB9cGNgYqBzYG2AZhB7UGtgbYBtkGKwfaBpMGYQcrB9kG+gZiB/oGLAcuB/0GLQf+Bi4H+wb8Bi4H/gbbBi8Htwa3Bi8H/QYxBy8H2wZmB/8G/AYxB9sGuQYxB7kGAAcBB/8GZgcAB9wG3QY0BwIHAQcDBwQHAgc2B98GAwcDB98GBAc4B94G4AYFB98GNgc6BwcHBgcGBwcH4QbiBggHOQcIBwkHOQc5BwkHOgc6B+MGBwc6BwkH4wYIB+IG5AYIBwoHCQcLB+MGCQcJBwoHCwcIBw0HCgfkBg0HCAfBBg0H5AYKBw4HCwcNBwwHCgcKBwwHDgcLBw4H5gYLB+YG5QYRBw8HwQbBBg8HDQcNBz0HDAcOB+cG5gY9BzsHDAcMBzsHDgcPBz0HDQcQB+cGDgcOBzsHEAfoBhIHpQYSBxEHpQYQBxMH5wYTBxAHQAfoBhQHEgfDBhQH6AbDBhYHFAcVBxMHQAcVB+kGEweABhYHwwZHB+kGFQeABsQGFgdDBxYHGQdHBxcHGAfEBhkHFgcZB8QG6gYXBxoHGAdKBxoHFwfsBhwH6gYZB+oGHAdKB+sGGgcbB+sGSgccB+wG7QYdB+sGGwcdB8kG6wamB8kGHQemB+8GyQbvBqYHkwdRB80GHwceByAH8AbyBlMH8QbzBlMH8gbOBiEHVAfzBooGVQd7B1YH9AaLBpkHigYiB1kH0AZZB1sH0AZ9ByMH9Qb3Bn0HjQb4Bn4H9waAB9IGfwdeB1wHjwazBl4H1AYlB/kGsgadB7MG1QaDB2AHXwfWBtcGKAcqB4UH1wbYBisHKgf6BocHKwdiB4cH+gaGBywH2gYtB/0GLwctB/sGLgcwB/wG/gYwB2YH/AYABzIHMQdmBzMHAQfdBjIHAAfdBjUHMgc0BwEHMwc0B2wHAwcDBwIHNAfeBjUH3QY1B94GOAc2BwMHbAc3BwUHNgfiBjgH4AY6B24HOQc3BwYHBQduBwYHNwduBzoHBgc4B+IGOQcSBw8HEQc+Bw8HEgc9BzwHOwc+BzwHDwcPBzwHPQc7B0AHEAc7Bz8HQAc/BzsHPAcUB0EHEgcSB0EHPgc/B0IHQAdBBxQHFgdBB0QHbwdBB0MHRAdCBxUHQAdDB0EHFgdEB0YHQgdGBxUHQgdDB0UHRAdGB0cHFQdEB0UHcAdxB0MHGQdDB3EHRQdEB3AHRgdGB0gHRwdFB3EHcAdIBxcHRwdGB3AHSAcZB0kHcQdKBxcHSAdIB0sHSgdJBxkHTQccB00HGQdMBxsHSgdMB0oHSwccB04HTQftBk4HHAcbB0wHHQfuBk4H7QbuBncHTgd3B+4GTwfKBk8H7gbYB08HygbKBlEH2AeTB1AHhQbNBvEGHwcgB6gHzAaoB3gHzAZTB1IH8QbMBpUHIQfMBngHlQchB5UHVAfzBpgHUwdVB5gH8waxB1YHeweKBpkHVQdYB3wHiwaLBnwHmQdWB1cHIgdXB5oHIgciB5oHWQd9B1oHIwf2BlsHswf3Bn4HfQezB38H9gb4BlwHfgddB1wHXgezBp0HXgeCB/kGJQfNByYH+QZfByYHzQegB7YGKQeGB9oGYQdjBy0HLwdjB/sGLQeIB/4G+waIB/sGYweIBzAH/gZlBy8HMQcvB2UHYweIB2QHMAcxB2cHZQdkB2YHMAcyB2cHMQdkBzMHZgcyB2kHZwdkB2gHMwcyBzUHaQczB2gHNAc1B2oHaQdrB2wHaAdsBzQHaAc4B2oHNQdqBzgHbQdrB24HNwdrBzcHNgdrBzYHbAdtBzkHbgdtBzgHOQdvBzwHPgc8B28HPwdvBz4HQQdvB0IHPwdvB0QHQgdxB3MHcAdxB3IHcwdzB0gHcAeNB3EHSQdyB3EHjQdzB0sHSAd0B0sHcwd1B0kHTQeNB0kHdQd1B00Hdgd0B0wHSwdMB3QHkgd2B00HTgeSBx0HTAelBx0HkgelB6YHHQceB6gHIAd5B1IHUwd6B1MHmAd5B1MHegeVB5cHVAd7B1QHlwd7B5cHsAd7B7AHsQexB1cHVgfPBiMHWAckB4EHJQeCByUHgQeeB50H1Qb5BoIHzQcnB54H1QYoB54HJwfNB4MHXwefB54HKAfXBp8HKAegB2AHgwfQB4QH1waEB58H1waFB9AH1wagBykHYAeFByoHoQdhB7YG0QehByoHKwdiBywHuge6BywHhgeIB2MHZQdlB4kHiAeIB4kHiweIB4sHZAdnB2kHZQdlB2kHiQeLB2gHZAdpB4oHiQeKB4wHiQeJB4wHiweMB2sHiwdrB2gHiwdtB2kHagdpB20HigeMB4oHaweKB24HaweKB20HbgePB3IHjQePB44HcgdzB3IHjgd1B48HjQdzB5AHdAeOB5AHcwd0B5AHkQd0B5EHkgekB3YHTgekB04HdwelB5IHkQdRBx8H2AdQB8IHHgfCB6gHHgcfB/EGxAdSB8QH8QbFB3gHqAdSB3kHlAd4B8UHqQetB3gHqQetB5UHeAetB5YHlQeWB5cHlQeuB3oHmAdVB5kHmAeaB/oHWQcjB5sHWAdYB5sH3wf6B1sHWQf6B7MHWwdaB5sHIwd9B7QHWge0B30HfgfKB38HswecB38HygdcB10HfgecB4AHfwe1B4AHnAe1ByQHgAddB14Htge1B4EHJAe1B8wHgQe3B7YHXge3B14HnQfmB4MHzQeFB6EH0AfRB7YGoAeGB2EH0QehBysHhweiB4cHYgeiB2IHuge+B7wHjwePB7wHvQe9B44Hjwe9B9UHjgd1B74HjwfVB6MHjgejB5AHjgd2B74HdQekB74Hdge/B5AHoweRB5AHvwdPB9gHTAgfB8QHpwfCB8MHqAfEB1IHlAfDB8UHqAeqB5QHeQerB60HqQd6B6wHeQd5B6wHqgeqB6wHqwerB6wHrQesB3oHrgevB6wHrgesB68HrQetB68HlgeWB68H3QfdB5cHlgf0B7AHlwfJB64HmAeXB90H9AeYB5kHyQewB/YHsQffB3wHWAebB7IH3wfgB7MH+gdaB7QHmwd+B+MHtAe1B5wHywflB4IHgQflB80Hgge4B50HngefB84HngefB88HzgfoB6AH5gfmB6AHgwfQB6EHuQfSB4YH0QehB4cH0wfTB4cHoge6B4YH0ge8B7sHvQe9B7sH1Qe+B6QH7Ae/B6MH6wfAB5EHvwd3B+4HpAfAB6UHkQfuB3cHTwelB8EHpgeTB6YHwQfBB1AHkwcMCFAHwQenB/AHHwfxB1AHDAhQB/EHwgenB8QH2QfDB8YHxQeUB6oH2geqB8cH2gfcB6kHxQfHB6oHqwfHB6sH3AfcB6sHqQfdB68HyAfIB68Hrgf2B7AH9Af4B8kHmQd8B/gHmQexB/YH3gexB94HVwfeB5oHVwffB/gHfAfeB/oHmgeyB5sHtAfgB+IHswfiB8oHswf8B5wHygd+B+QH4wddB+QHfgfLB5wH/Ae2B+QHXQfLB8wHtQfMB+UHgQedB7gHtwf+B80H5QfOB7gHngeEB88HnwfoB9EHoAe5BwEI0AfSB9EHAAi5B6EH0wfUB9UHuwfVB9QH1gfXB+oHvge+B+oHvAfVB9YHowfsB9cHvgfWB+sHowekB+4H7Ae/B+sHCgjAB78HCghPB+8H7gdPB0wI7wenBw0I8AcNCKcH2QfCB/EHwwfEBw4I2QeUBw4IxAfaBw4IlAfcB8UHxgfbB8cH3AfIB64HyQfIBxEI3Qf4B98H+QfgB/oHFAiyB7QH4QfjBxUItAf8B8oH4gcWCMsH/Af9B8wHywcYCLYHtwflB8wH/Qe3B7gHGAj+B+YHzQfPB4QH/wfnB+gH5gfQB/8HhAcBCP8H0AcACNEH6AcBCLkH6QcDCNIHAAjpB7kH0wfpB9MHAggCCNMHogcCCKIHAwgDCKIHugcDCLoH0gfUB7sHBQjUBwUIBgi8B+oHBQi8BwUIuwcGCNYH1AcGCAgI1gfrB9YHCAgICCcI6wfrBycICgjuB+0H7Ae3CKUHwAelB7cIwQfDB/EH8gfyB8YHwwfaB/MHDggQCPMH2gfHBxAI2gfHB9sHEAjbB9wHDwgPCNwHxgfIB8kH9wcSCN0HEQgSCPQH3QfIB/cHEQj1B/YH9Af4B/cHyQcrCPYH9Qf2BysI3gf4B/kHEwgrCPoH3geyB/kH3wf5B7IH4QcUCPoHKwgUCOIH4AcVCOEHtAf7B+IHFAj7B/wH4gcVCOMH5AfkB7YHFwj9B8sHFggXCLYHGAgyCBgIuAcZCLgHzgcZCM4Hzwf+B+cH5gcZCM8H/wfnBwAI6AcECAMIAAgGCAUIJAgGCCQIJQjqBwcIBQjqB9cHBwglCAgIBgglCCYICAjsBwkI1wftBwkI7AdJCAoIJwjuB+8H7QcLCMAHCgi3CMAHCwgfB/AH2AcpCPEHDAgpCAwIbAjZByoIDQgOCCoI2QfyB/EHKQjbB24IEAgPCMYH8gduCNsHDwgSCBEITwgSCFEI9Af1B/QHUQj3B/gHEwgsCBQIKwguCOEHFQgWCPwH+wcXCBUI5Af7By8IFggwCBYILwgwCP0HFghZCP0HMAhZCOUH/QdZCDEI5QcZCDIIuAcxCP4H5QcxCOcH/gf/BzQIGQg0CP8HNQgaCAAI5wc1CP8HAQg1COkHXAgaCAQIAAg1CAEI6QdcCOkHAggCCAMINwg3CAMIBAg9CB4IHQggCB8IGwggCBsIHAhACCAIHAghCB8IIAgdCEEIHAgjCCAIQAghCCAIIwghCCIIHwgkCCIIIQgkCCEIJQhFCCEIIwgHCCIIBQgHCEMIIggFCCIIJAglCCEIRQgmCCUIRQjXBwkISAjXB0gIBwgmCCcICAgmCEkIJwhKCO0HKAgJCO0HSgjtB0sIKAjvB0sI7QfYB4kITAjwBw0I2AcOCE0IKghNCA4I8weKCPIHKQgPCPIHighSCBEI9wdPCBEIUAhRCBIITwhSCFAIEQgTCFMI9wdRCFQI9Qf3B1MIUghUCCsI9Qf5B+EHLQgTCPkHLQgtCOEHVQhWCBQILAjhBy4IVQhWCPsHFAh2CPsHVggVCBcILghXCC4IFwgXCFgIeQgYCFgIFwhYCBgIMgg0CDIIGQgzCOcHMQgzCBoI5wdeCAQIGghcCAIINggCCDcINgg2CDcIXgg3CAQIXgg4CGAIOQgbCDgIOQg8CDkIOwgfCDoIGwgbCDoIOAgbCDkIPAg8CDsIPQg8CBwIGwgcCDwIHQgdCDwIPQgeCD0IYwgfCD8IOgg+CB4IYwg+CB0IHghkCD8IHwhBCEAIHAgdCD4IQQgiCGQIHwhlCEEIPggiCEYIZAgjCEAIRAhCCEAIQQhECEAIQghCCEEIZQhDCEYIIggjCEQIZwhFCCMIZwgHCEYIQwhICEYIBwhHCEUIZwhHCCYIRQhJCCYIRwhICAkISghJCGkICwhJCAsICgjvB0wISwhrCMEHtwiICMEHawjYBw0IiQhsCAwIwQdsCMEHiAiMCE0I8wdOCA8IighOCG4IDwi7CG4ITggQCG0I8wdPCFAIUQhQCHAIUQgtCFMIEwhSCFMIbwhRCHEIVAhzCCwIKwhUCHMIKwgtCFUIdAhzCFYILAh2CC8I+wd2CHcILwhZCDAILwgvCHcIWQh5CFcIFwh3CHoIWQhaCDEIWQhaCFkIeggyCFsIWAg0CFsIMghaCDMIMQhaCF0IMwhbCDQINQhbCDUIewh7CFwINghdCBoIMwh7CDUIXAhdCF4IGgh9CDYIXgg5CH4IfwhgCH4IOQhfCGAIOAg6CF8IOAg5CH8IOwg7CH8IoAhhCF8IOghiCGEIPwg6CD8IYQigCD0IOwigCIIIPQg9CIIIYwg/CGQIYgiDCD4IYwiDCGUIPghlCIQIQghECEIIpghECKYIZwhICGYIRghnCKYIhQhnCIUIqAhnCKgIRwhpCEkIRwhoCEgISghqCGgISggoCGoISgiGCAsIaQhMCIkISwgNCLkIiQiKCCkIbAhvCFAIUghvCHIIUAhQCHIIcAhwCHEIUQhvCFMILQgtCHQIbwhwCI0IcQiOCHEIjQhxCHMIVAhvCHQIjwhzCHEIjgh1CFYIcwh4CFUILghVCHgIdAh1CHYIVgguCFcIeAh1CHcIdghXCHkIeAh5CFgIlghbCJYIWAiUCFoIegiWCFsImwiUCJoIWgibCFsIewibCHsIfAiaCF0IWgiZCF0Imgg2CHwIewh8CDYIfQh9CF4ImQiZCF4IXQidCF8InwhgCF8InQhgCJ0Ifgh+CJ4IfwhhCIAInwhfCGEInwhhCGIIgAiBCIIIoAiCCIEIswhjCIIIswi0CGMIswijCGIIZAi0CIMIYwhkCEYIowikCGUIgwhmCKMIRgikCIQIZQimCEIIhAhoCGYISAhHCIYIaQioCIYIRwgoCIcIaghLCIcIKAi3CAsIzgiJCKsISwirCIkIxggqCLkIDQi6CIoIbAiLCE4IigiPCHIIbwhyCI0IcAiPCKwIcghyCKwIjQisCJAIjQiNCJAIjgh4CI8IdAisCI8IkgiOCHUIcwiQCJEIjgiOCJEIdQiPCHgIkgiRCJUIdQh4CJMIkgiVCHcIdQh4CHkIkwiVCHoIdwh5CJYIkwiUCHoIlQiuCJoIlQiTCJsIlwiVCJoIlAiTCJYImwiXCJsImAiYCJkIrgiuCJkImgiYCJsIfAiYCHwIfQiYCH0ImQh+CJ0InAieCH4InAieCLEIfwixCKAIfwiyCKAIsQigCLIIgQihCIAIYghiCKMIoQiiCIMItAiiCKQIgwikCKUIhAimCIQIpQimCKcIhQinCKYIpQinCKgIhQhqCKkIaAhqCMUIqQiHCMUIagjOCAsIhghLCKsIhwhrCLcIqgjGCIkIuQi6CGwIiAhNCLkIKgiLCIoIuggQCG4IuwiSCK0IrAisCK0IkAiSCJcIrQiQCJUIkQitCJUIkAiTCJcIkgitCK4IlQiXCK4IrQiXCJgIrgivCJ4InAidCL0InAivCLEIngifCLAInQi/CLAInwi/CJ8IgAihCL8IgAiyCMAIgQjACLMIgQihCKMIZgjUCKQIogikCMMIpQikCNQIwwhoCMwIZgjNCKgIpwjNCLUIqAiGCKgItQiHCLYIxQirCLYIhwjOCKoItwi4CKsIxghrCKoIiAiICKoIughNCMcIuQjHCE0IjAjzB20IjAi9CLwInAicCLwIrwidCLAIvQjRCLEIrwjRCL4IsQi+CLIIsQjBCLMIwAjBCLQIswjCCLQIwQhmCMsIoQjCCKIItAjSCKIIwghmCMwIywjSCNQIogilCMMI1ginCKUIzQhoCKkIxAjFCMQIqQjXCIYItQjOCIYI1wirCLgItgiMCG0Ixwi6CE4IiwhtCBAIuwi8CL0I3wjwCK8IvAjRCK8I8Ai9CLAIyAjJCMgIsAiwCL8IyQjiCLIIvgjiCMAIsgihCMoIvwjLCMoIoQjBCMAI4wjVCMMI1AhoCMQIzAjVCNYIwwjWCM0IpQjNCNcItQjPCMQIxQjPCMUItgjOCNkIqgjPCLYI0Ai4CNAItgiqCNkI7AjsCLoIqgjGCO0IuAjGCLkI7QjHCNsIuQhOCLoI2gjfCO8IvAjvCPAIvAi9CMgI4AjfCL0I4AjRCPIIvgjiCL4I8gjJCL8IygjKCMsI0wjSCMIIwQjMCNMIywjMCOcI0wjSCOUI1AjUCOUI1QjECOcIzAj1CM0I1gjNCPUI1wjnCMQI2AjPCNgIxAjOCNcI6gjZCM4I6gjtCNAIuAjaCLoI7AjtCLkI2wjeCE4I2gjHCNwI2wjcCMcIbQjcCG0I3QjdCG0IuwjdCLsI3gjeCLsITgjhCOII8gjzCMAI4gjBCOMI5AjkCNIIwQjSCOQI5QjmCNUI5QjVCPUI1gjVCOYI9QjYCOgI5wjXCPUI6Qj3COgI2AjXCOkI6gjPCPcI2AjPCOsI9wjqCAAJ2QjQCOsIzwgACewI2QjtCOsI0AjuCO8I3wgECfAI7wjfCOAI7gjwCA8J0QjyCNEIDwngCMgI8QjICMkI8QjKCPEIyQjKCPQI8QjiCOEI8wjTCPQIygjTCPwI9AjzCOMIwAgICeMI8wjjCAgJ5AjTCAkJ/AjnCAkJ0wj2COoI6Qj2CAAJ6gj4CPcI6wgACdoI7AjtCPgI6wgDCd0I3gjtCNsI+Aj4CNsI+Qj5CN0IAwnbCNwI+Qj5CNwI3QjuCAQJ7wjwCAQJDwngCPoI7gjgCPEI+ggPCfsI8gjhCPII+wj7CAUJ4QgFCfMI4QgICeUI5AgKCeUICAnnCAsJCQnmCOUICgnoCAsJ5wjmCP0I9QjoCP8ICwnpCPUI/Qj3CP8I6AjpCP0I9gj+CAAJ9gj4CP8I9wj/CPgIAQkCCQAJ/ggBCfkIAwkCCdoIAAkBCfgI+QgCCd4I2ggCCQMJ3gj6CBAJ7gjuCBgJBAkGCfEI9Aj8CAYJ9AgRCfMIBQn8CAcJBgkICfMIEQn8CAkJBwkKCf0I5gj/CAwJCwkBCQwJ/wgMCQEJFAkUCQEJDQkXCQIJFgkWCQIJ/ggNCQEJAwkNCQMJAgkQCQ4J7ggOCRgJ7ggECRgJDwkYCRkJDwkPCRkJ+wgkCfoI8Qj6CCQJEAkZCRoJ+wgGCSQJ8QgFCfsIGgkaCREJBQkHCRIJBgkICREJGwkJCRwJBwkTCQoJCAkLCRwJCQkLCQwJHAn2CP0IFQkVCf4I9ggtCRQJDQktCQ0JFwkNCQIJFwkGCRIJJAkICRsJEwkqCRwJDAkKCRMJHQkdCR4JCgkeCf0ICgkUCSoJDAkfCf0IHgkVCf0IHwkWCf4IFQkgCQ4JEAkiCQ4JIAkiCRgJDgkhCRgJIgkZCRgJIQklCRAJJAklCSAJEAkhCRoJGQkhCSMJGgkjCREJGgkSCSYJJAkkCSYJJQkwCREJIwkwCRsJEQkHCSYJEgkHCSgJJgkcCSgJBwknCRMJGwkpCSgJHAkTCScJHQkqCSkJHAkUCSsJKgktCSsJFAksCRUJHwktCRcJLgkuCRcJFgkuCRYJLAksCRYJFQk1CSIJIAk2CSIJNQk2CSEJIgkgCSUJNQkvCSEJNgkvCSMJIQk7CSUJJgkwCSMJLwk6CRsJMAk7CSYJKAk6CScJGwkyCScJOgkxCSgJKQkxCSkJMwkyCR0JJwkqCTMJKQkrCTMJKgk+CR4JHQk+CR8JHgkrCS0JNAk0CS0JLgksCR8JPgklCTgJNQk1CTgJNgk3CS8JNgklCTsJOQk4CSUJOQk/CS8JNwk/CTAJLwk/CToJMAk/CUMJOgkxCTsJKAkyCToJQwlDCTwJMgkyCTwJHQkzCSsJPQlGCT4JPAlGCUcJPgk+CR0JPAk0CT0JKwk0CS4JSAlICS4JLAlICSwJRwlHCSwJPgk3CTYJOAk4CUAJNwk5CUAJOAk3CUEJPwlACUEJNwk/CUEJQwkxCTkJOwk5CUIJQAlACUUJQQkxCUIJOQlCCUUJQAlFCUQJQQlECUYJQQlBCTwJQwlBCUYJPAkzCUIJMQk9CUIJMwlCCT0JRQlFCUgJRAlECUgJRglFCT0JNAlFCTQJSAlICUcJRgk=";function mg(i){const e=new Ut,t=16064315,n=16774891;e.sweep([[0,.209,0,.439,.421,11996981],[0,.347,-.014,.409,.382,t],[.017,.469,-.03,.335,.326,t],[.083,.582,-.042,.266,.258,t],[.197,.654,-.046,.206,.197,t],[.34,.659,-.044,.154,.16,t],[.459,.603,-.035,.118,.126,14881584],[.536,.481,.004,.072,.073,13109546],[.552,.381,.035,.024,.026,t]],22,t,[0,0,1]);const s=[[.124,.399],[.138,.455],[.173,.49],[.25,.496],[.31,.47],[.327,.427],[.32,.378]];e.surface(s.length,88,(o,c)=>{const[l,f]=s[o],h=f+.005*Ue(22*c);return[h*Ue(c),l+.011*Me(3*c)+.007*Me(22*c),.95*h*Me(c),Di(n,.9+.1*Ue(22*c))]}),e.leaf(-.18,.195,.44,2.94,.196,.114,.066,35923),e.leaf(-.18,.205,.438,2.03,.143,.17,.061,3784018);for(const[o,c,l]of[[-.207,.193,.457],[-.133,.207,.475],[-.181,.258,.465]])e.organic(o,c,l,.05,.05,.05,16722241,8,6,.02);const r=e.mesh(Ta);r.position.y=.281,r.rotation.z=-.073,i.add(r);const a=new Ei;return a.position.set(.526,.467,.006),r.add(a),a.add(new Ut().organic(.024,-.145,.05,.146,.148,.146,n,15,10,.093).mesh(Ta)),a}function _g(){const i=Uint8Array.from(atob(gg.split(",")[1]),u=>u.charCodeAt(0)).buffer,e=new Uint16Array(i,0,1)[0],t=Float32Array.from(new Int16Array(i,2,3*e),u=>u/12e3),n=new Tn;n.setAttribute("position",new dn(t,3)),n.setIndex(new dn(new Uint16Array(i,2+e*6),1)),n.computeVertexNormals();const s=new tu(n,ni({color:16760329,rim:.48,gloss:.23,fragment:`
    outgoingLight.g*=.75+.25*smoothstep(.25,1.,outgoingLight.r);
    outgoingLight+=vec3(.15,.026,.003)+edge*vec3(.14,.11,.014);
  `}));s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1;const r=[];function a(u,M,S,E,b){const C=new jl;return C.name=u,C.position.set(S,E,b),M.add(C),r.push(C),C}const o=a("Hips",s,0,.68,0),c=a("Chest",o,0,.27,0),l=a("Head",c,0,.446,0),f=[-1,1].map(u=>{const M=u<0?".R":".L",S=a("UpperArm"+M,c,u*.293,.218,0),E=a("Elbow"+M,S,u*.155,-.239,-.018),b=a("Thigh"+M,o,u*.158,-.016,0),C=a("Knee"+M,b,0,-.295,.026),g=a("Foot"+M,C,u*.014,-.219,-.035);return{s:u,arm:S,elbow:E,thigh:b,knee:C,foot:g}}),h=[],d=[];for(let u=0;u<t.length;u+=3){const M=Math.abs(t[u]),S=t[u+1],E=t[u]<0?3:8,b=Pt(.246,.411,M)*Pt(.48,.61,S)*(1-Pt(1.2,1.36,S)),C=1-Pt(.58,.807,S),g=Pt(1.204,1.37,S),w=Pt(.72,1.1,S),U=1-Pt(.836,1.02,S),R=1-Pt(.26,.48,S),P=1-Pt(.103,.236,S),Q=(1-b)*(1-C),W=[[0,Q*(1-w)],[1,Q*w*(1-g)],[2,Q*g],[E,b*(1-U)],[E+1,b*U],[E+2,C*(1-b)*(1-R)],[E+3,C*(1-b)*R*(1-P)],[E+4,C*(1-b)*R*P]].sort((I,G)=>G[1]-I[1]);for(const[I,G]of W.slice(0,4))h.push(I),d.push(G)}n.setAttribute("skinIndex",new za(h,4)),n.setAttribute("skinWeight",new Zt(d,4)),s.normalizeSkinWeights(),s.bind(new Ya(r));const A=mg(l);let m=0,v=0;function p(u,M,S,E,b){m+=M*(S*10.7+b*2),v=tr.damp(v,+E,14,M);const C=Me(u*2.85),g=Me(m),w=Me(m*2-.65);o.position.y=.68+.015*C+.044*w*S*(1-b)+b*.044*Me(u*4),o.rotation.y=.118*g*S,c.rotation.set(.025+.088*S-.11*v+.31*b,-.24*g*S*(1-v),.038*g*S+.023*C),l.rotation.set(-.082+.026*Me(u*2.85+.6)-.17*b,.096*Me(u*1.33)+.094*g*S,.046*Me(u*1.74)),A.rotation.z=.16*Me(u*2.85)+.4*S*Me(m-.7),A.rotation.x=.18*S*w;for(const{s:U,arm:R,elbow:P,thigh:Q,knee:W,foot:I}of f){const G=g*U*S,Z=Math.max(0,U*Ue(m))*S;Q.rotation.x=-.64*G-.39*Z-.22*b,W.rotation.x=.08+.79*Z+.47*b,I.rotation.x=-.072-.24*Z+.19*G,R.rotation.set((.56*G-.045)*(1-v)-1.01*v-.3*b,-U*v*.17,U*(.036*C-.16*v+b*(.72+.37*g)*(1-v))),P.rotation.x=-.11-.24*Math.max(0,-G)-.63*v}return{wave:g*S,lift:o.position.y-.68,step:m}}return{body:s,animate:p}}const wc=[[-5.36,-.62,1.11],[-3.86,-6.47,.88],[5.07,-6.78,1.02],[-6.9,5.45,1.09],[7.76,5.93,1.18],[.44,7.85,.92],[-9.41,-5,1.23],[11.4,-1.53,1],[.44,-11.3,.92],[-11.78,1.08,.89],[9.76,-8.54,.85],[-5.29,11.4,.98],[6.85,11.72,.98]];function xg(i){const e=new Ut,t=new Ut,n=[],s=new Map,r=(l,f)=>{const h=Math.floor(l/5)+","+Math.floor(f/5);return s.has(h)||s.set(h,new Ut),s.get(h)};function a(l,f,h,d,A,m=7){for(let v=0;v<m;v++){const p=Gt*(v+it()*.4)/m;l.leaf(f,h,d,p,(.35+it()*.72)*A,(.26+it()*.74)*A,.2*A,[2991168,9427744,5752628,11987247][v%4])}}function o(l,f,h,d,A,m){for(let v=0;v<6;v++)l.leaf(f,h,d,v*Gt/6+.3,A,.38*A,.319*A,m);l.organic(f,h+A*.28,d,A*.39,A*.32,A*.39,16756234,7,4,.04)}function c(l,f,h,d){const A=new Ut,m=A,v=12280124;kn(i,l,.007,f,1.96*h,1.41*h,.37),kn(i,l,.01,f,.79*h,.62*h,.51);const p=S=>m.sweep(S.map(([E,b,C,g])=>[l+E*h,b*h,f+C*h,g*h]),9,v);p([[0,-.06,0,.48],[0,.16,0,.34],[-.05,.53,0,.26],[0,.95,-.04,.208],[.135,1.93,0,.15]]);for(let S=0;S<4;S++){const E=S*1.57+.3;p([[.63*Ue(E),-.06,.63*Me(E),.088],[.34*Ue(E),.099,.34*Me(E),.159],[0,.42,0,.193]]),p([[0,.82+S*.09,0,.171],[.42*Ue(E),1.24+S*.09,.42*Me(E),.115],[.77*Ue(E),1.85,.77*Me(E),.087]]),a(A,l+Ue(E)*.7*h,0,f+Me(E)*.7*h,.55*h)}const u=d%4===1;for(let S=0;S<6;S++){const E=S*Gt/5+.12,b=S===5?2.57:1.99+.18*Me(E*2),C=S===5?1.11:.76+it()*.26,g=S===5?0:Ue(E)*.72,w=S===5?0:Me(E)*.72,U=u?[16748852,16740904,16755490,16741686,16292643,16760114][S]:[7786522,4897578,4042546,7981603,2798421,10346780][S];A.organic(l+h*g,b*h,f+h*w,h*C,h*C*.91,h*C,U,11,7,.125,.105*h);for(let R=0;R<6;R++){const P=it()*Gt,Q=.23+it()*1.05,W=l+h*(g+Ue(P)*Ue(Q)*C),I=h*(b+Me(Q)*C*.86),G=f+h*(w+Me(P)*Ue(Q)*C);A.leaf(W,I,G,P,.21*h,.17*h,.114*h,Di(U,1.53)),R%4===0&&A.organic(W,I,G,.13*h,.145*h,.13*h,u?16728628:16731190,7,5,.036)}}const M=A.mesh(Ur);M.geometry.translate(-l,0,-f),M.position.set(l,0,f),i.add(M),n.push(M)}wc.forEach(([l,f,h],d)=>c(l,f,h,d));for(let l=0;l<820;l++){const f=it()*28-14,h=it()*26-13,d=$s(f,h);if(dg(f,h)<.09||d<1.11)continue;const A=r(f,h),m=.124+it()**2*.36;a(A,f,0,h,m,4),l%4===0&&o(A,f,m*.52,h,.11+it()*.11,[16776170,16737404,16768293][l/4%3])}for(let l=0;l<32;l++){const f=l*Gt/32+.028*Me(l*16);let h=1;for(let m=0;m<4;m++)h+=1.136-$s(6.12+3.67*h*Ue(f),-.12+4.38*h*Me(f));const d=6.12+3.67*h*Ue(f),A=-.12+4.38*h*Me(f);if(!(Me(f*4+.6)<.1)){for(let m=0;m<3;m++){const v=.164+it()*.234;t.organic(d+it()*.51-.26,.04,A+it()*.6-.3,v,v*.74,v*.91,[12822187,16241322,10525613][m],8,5,.138)}a(e,d,0,A,.68),l%2===0&&o(e,d,.42,A,.219,16737665)}}for(const[l,f,h]of[[4.1,-2.04,.46],[4.87,-2.5,.3],[4.57,-1.28,.21],[6.34,2.82,.47],[5.58,2.66,.32],[7.81,-.52,.43],[3.97,1.79,.26]]){const d=it()*Gt;if(t.surface(3,22,(A,m,v)=>{const p=d+m,u=h*(v===0?.19:1)*(A===0?.91:1);return[l+u*Ue(p),.023+A*.021,f+u*Me(p),A===2?8054082:1677393]}),kn(i,l,.012,f,h*1.33,h*1.33,.38),h>.4){o(t,l,.073,f,.295,16747694);for(let A=0;A<6;A++)t.leaf(l,.079,f,Gt*A/6,.147,.267,.079,16760788)}}for(const[l,f]of[[-4.76,3.87],[-5.44,3.27],[-3.97,4.29],[-4.35,4.99],[-5.04,-3.31],[3.24,5.26]]){t.organic(l,.162,f,.41,.423,.464,4304693,9,6,.147);for(let h=0;h<6;h++){const d=h*Gt/6;a(e,l+.31*Ue(d),.14,f+.31*Me(d),.52,4),h%2===0&&o(e,l+.317*Ue(d),.52,f+.316*Me(d),.17,h?16777190:16733316)}}i.add(e.mesh(Ur),t.mesh(Ta));for(const l of s.values())i.add(l.mesh(Ur,!1));return(l,f,h)=>{for(const d of n){const A=d.position.x-l,m=d.position.z-f,v=m>-.6&&m<3.7&&Math.abs(A)<1.8,p=d.scale.y+((v?.218:1)-d.scale.y)*(1-Math.exp(-10*h));d.scale.set(.41+.59*p,p,.41+.59*p),d.castShadow=Math.abs(A)<9.8&&Math.abs(m)<9.5}}}const wn={x:-.89,z:-4.18,r:1.34},vg=[[1.42,-1.58,0],[-2.14,.98,1],[1.45,2.84,2],[-3.04,-2.18,3],[-1.51,4.52,0],[2.54,-4.94,1],[5.17,-.61,2],[-7.46,-2.69,0],[7.4,4.8,3],[-7.93,3.22,2]],_l=[[16527703,16766246],[447926,16766243],[10441471,16747468],[16756234,16134749]];function Mg([i,e]){const t=new Ut;function n(s,r,a,o,c=s){t.profile([[a,s-.049,c-.049],[a+.009,s-.02,c-.02],[a+.043,s,c],[a+r-.043,s,c],[a+r-.012,s-.013,c-.013],[a+r,s-.052,c-.052]],16,o,.22)}n(.378,.479,.005,Di(i,.89)),n(.416,.197,.45,i);for(const s of[-1,1]){for(const a of[!0,!1]){const o=[[.38,.01],[.384,.14],[.384,.438],[.411,.448],[.419,.47],[.419,.618],[.403,.645],[.38,.652],[.02,.652]].map(([c,l])=>a?[0,l,c*s,.078,.007]:[c*s,l,0,.078,.007]);t.sweep(o,5,e,a?[1,0,0]:[0,0,1],.3)}const r=[[.016,.704],[.103,.813],[.211,.87],[.293,.857],[.332,.795],[.307,.735],[.211,.709],[.046,.701]];t.sweep(r.map(([a,o])=>[s*a,o,-.058*s,.066,.022]),7,e,[0,0,1],.4),t.sweep([[0,.696,0,.064,.019],[.09*s,.721,.131,.068,.017],[.17*s,.681,.239,.078,.016],[.186*s,.672,.31,.073,.012]],6,e)}return t.organic(0,.735,0,.111,.094,.115,e,10,6,.018),t.geometry()}function Eg(i){const e=_l.map(Mg);return vg.map(([t,n,s],r)=>{const a=new Nt(e[s],Mc);a.castShadow=a.receiveShadow=!0;const o=kn(i,t,.012,n,.78,.68,.46),c=kn(i,t,.014,n,.97,.97,.21,_l[s][0],!0);return i.add(a),{mesh:a,shadow:o,aura:c,x:t,z:n,id:s,phase:r*2.4,state:"free",timer:0}})}function Bc(i,e,t,n,s,r,a=5,o=.54){const c=[[.82,-.11],[1,-.036],[1,.026],[.89,.1],[.13,.22]];return i.surface(5,a*2,(l,f,h)=>{const[d,A]=c[l],m=(h%2?o:1)*s*d;return[e+m*Me(f),t+A*s,n-m*Ue(f),Di(r,l===2?.72:1.06)]})}function wg(i){const{x:e,z:t}=wn,n=new Ei;n.position.set(e,0,t),i.add(n),kn(n,0,.009,0,1.84,1.84,.63),kn(n,0,.019,0,2.22,2.22,.23,4456370,!0);const s=new Ut;s.profile([[0,1.24],[.045,1.29],[.108,1.27],[.142,1.21],[.144,1.13],[.129,1.08]],64,1465958),s.profile([[.128,1.12],[.16,1.1],[.162,1.05]],64,1292942);const r=new Ut;r.surface(4,72,(f,h)=>{const[d,A]=[[1.25,.096],[1.264,.138],[1.226,.174],[1.119,.174]][f];return[d*Ue(h),A,d*Me(h),7471034]},!1);const a=new Ut;for(let f=0;f<14;f++){const h=Array.from({length:7},(d,A)=>{const m=(f+A*.11)*Gt/14;return[1.43*Ue(m),.034,1.43*Me(m),.035,.027]});a.sweep(h,6,10813390,[0,1,0])}const o=ni({rim:.3,fragment:"outgoingLight+=.59*diffuseColor.rgb;"}),c=a.mesh(o,!1),l=Bc(new Ut,0,0,0,.842,16768036).mesh(ni({gloss:.25,fragment:"outgoingLight+=.24*diffuseColor.rgb;"}));return n.add(s.mesh(Mc),r.mesh(o,!1),l,c),(f,h)=>{c.rotation.y=f*.23,l.position.y=.215+.017*Me(f*3),l.rotation.y=.098*Me(f*1.88),c.scale.setScalar(1+(h?.046:.009)*Me(f*5)),l.scale.setScalar(1+(h?.062:.013)*Ue(f*5))}}function Bg(i){const e=new Ut().organic(0,0,0,1,.83,1,16777215,7,5,.134),t=Bc(new Ut,0,0,0,1,16777215,4,.29),n=new Ut().surface(2,44,(A,m)=>[(1-A*.073)*Ue(m),0,(1-A*.073)*Me(m),16777215],!1),s=[e,t,n].map(A=>{const m=new $l(A.geometry(),new ql({side:un}),128);return m.frustumCulled=!1,i.add(m),m}),r=new dt,a=new Oe,o=[];function c(A,m,v,p,u,M,S=0){const E=s[A];E.count>=128||(r.position.set(m,v,p),r.rotation.set(A===1?1.02:0,S,0,"XYZ"),r.scale.setScalar(u),r.updateMatrix(),E.setMatrixAt(E.count,r.matrix),E.setColorAt(E.count++,a.set(M)))}function l(A,m,v=!1){o.push({type:2,x:A,z:m,y:v?.22:.028,t:0,life:v?.68:.89,r:v?2.65:1.08,c:v?10354636:12386303})}function f(A,m,v,p=!1){for(let u=0;u<(p?38:9);u++){const M=it()*Gt,S=(.68+it()*1.6)*(p?2:.81);o.push({type:1,x:A,y:m,z:v,dx:S*Ue(M),dz:S*Me(M),dy:2+it()*(p?5:2),t:0,life:.43+it()*.61,r:(p?.17:.104)*(.58+it()),c:[16772969,16777215,16733047,9764823][u%4]})}p&&l(A,v,!0)}function h(A,m,v){v&&l(A,m);for(let p=0;p<5;p++)o.push({type:0,x:A,y:.056,z:m,dx:it()-.5,dz:it()-.5,dy:it()*(v?2.5:.72),r:.045+it()*.068,c:v?13565951:16112587,t:0,life:it()*.24+.21})}function d(A,m,v){for(const p of s)p.count=0;for(let p=o.length-1;p>=0;p--){const u=o[p];u.t+=m;const M=u.t/u.life;if(M>1){o.splice(p,1);continue}if(u.type===2)M<.94&&c(2,u.x,u.y,u.z,u.r*(.13+.87*M),u.c);else{const S=u.y+u.dy*u.t-(u.type===1?6:1)*u.t*u.t;S>0&&c(u.type,u.x+u.dx*u.t,S,u.z+u.dz*u.t,u.r*(1-M*M),u.c,u.dx*M*3)}}for(const p of v)if(p.state==="free")for(let u=0;u<3;u++){const M=u*2.094+p.phase+A*.97,S=Math.max(0,Me(M*3.74))**5;S>.02&&c(1,p.x+.57*Ue(M),.69+.43*Me(M*2.74),p.z+.53*Me(M),S*.102,16775090)}for(let p=0;p<18;p++){const u=A*.77+p*11.2,M=.09*Math.max(0,Me(u))**4;M>.005&&c(1,6+2.6*Me(p*37),.069,.12+3.1*Ue(p*21+u*.07),M,16777215)}for(const p of s)p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0)}return{update:d,burst:f,footstep:h,ripple:l}}function Sg(i){const e=document.querySelector("#stick"),t=e.firstElementChild,n=new Set,s=/^(Key[WASD]|Arrow(Up|Down|Left|Right))$/;let r=null,a,o,c=0,l=0,f;function h(){r=null,c=l=0,e.classList.remove("active")}function d(){h(),n.clear()}addEventListener("keydown",v=>{!s.test(v.code)||v.ctrlKey||v.metaKey||v.altKey||(v.preventDefault(),n.add(v.code))}),addEventListener("keyup",v=>n.delete(v.code)),addEventListener("blur",d),addEventListener("resize",d),document.addEventListener("visibilitychange",d),i.addEventListener("contextmenu",v=>v.preventDefault()),i.addEventListener("pointerdown",v=>{r!==null||v.button!==0||(r=v.pointerId,i.setPointerCapture(r),f=Math.min(innerWidth,innerHeight)*(v.pointerType==="mouse"?.086:.13),a=v.clientX,o=v.clientY,e.style.setProperty("--size",f*2+"px"),e.classList.add("active"),A(v))});function A(v){if(r!==v.pointerId)return;const p=v.clientX-a,u=v.clientY-o,M=Math.hypot(p,u),S=1/Math.max(M,f*.77);c=p*S,l=u*S,M>f*1.5&&(a=v.clientX-c*f*1.5,o=v.clientY-l*f*1.5),e.style.left=a+"px",e.style.top=o+"px",t.style.transform="translate("+c*69+"%,"+l*69+"%)"}i.addEventListener("pointermove",A);for(const v of["lostpointercapture","pointerup","pointercancel"])i.addEventListener(v,p=>{r===p.pointerId&&h()});const m=(v,p)=>+(n.has("Key"+v)||n.has("Arrow"+p));return()=>{const v=m("D","Right")-m("A","Left"),p=m("S","Down")-m("W","Up");if(v||p){const S=Math.hypot(v,p);return[v/S,p/S]}const u=Math.hypot(c,l);if(u<.092)return[0,0];const M=(u-.092)/(.908*u);return[c*M,l*M]}}function Cg(){let i,e=!1,t=!1,n=!1,s=!1,r=!1,a=!1;function o(){if(!i||!e)return;s||(s=!0,i.ready());const c=t&&!r&&!a;c!==n&&(n=c,c?i.start():i.stop())}return{attach(c){i=c,o()},ready(){e=!0,o()},playing(){t||(t=!0,o())},focus(c){r=!c,o()},pause(c){a=c,o()},get suspended(){return a||r}}}function bg(){const i=Cg();return addEventListener("blur",()=>i.focus(!1)),addEventListener("focus",()=>i.focus(!document.hidden)),addEventListener("pagehide",()=>i.focus(!1)),addEventListener("pageshow",()=>i.focus(!document.hidden)),document.addEventListener("visibilitychange",()=>i.focus(!document.hidden)),i}const Ka=bg(),wi=document.querySelector("canvas"),as=new fg({canvas:wi,alpha:!1,antialias:!0,powerPreference:"high-performance"});as.shadowMap.enabled=!0;as.shadowMap.type=qi;const gn=new Yf;gn.background=new Oe(11392881);const bi=new nn(38,1,.18,84),qt=new oc(16772541,2.46);qt.position.set(-6,10,4);qt.castShadow=!0;qt.shadow.mapSize.set(1024,1024);Object.assign(qt.shadow.camera,{left:-11,right:11,bottom:-11,top:11,near:.1,far:36});qt.shadow.normalBias=.021;qt.shadow.bias=-22e-5;qt.shadow.radius=2.16;gn.add(qt,qt.target,new du(16772601,16749758,1.92),new oc(15386111,.59),Ag());const Tg=xg(gn),Ys=_g();gn.add(Ys.body);const ya=kn(gn,0,.011,0,.69,.482,.55),Ia=Eg(gn),Ln=[],Wi=Bg(gn),yg=wg(gn),Ig=Sg(wi),Rg=hg(gn,ya),{damp:Ns,clamp:xl}=tr;let Ra,Sc=245e4;function Za(){const i=innerWidth,e=innerHeight;bi.aspect=i/e,Ra=13.3*Math.max(1,Math.min(1.54,(1.19/bi.aspect)**.58)),bi.updateProjectionMatrix(),as.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(Sc/(i*e)))),as.setSize(i,e,!1)}Za();addEventListener("resize",Za);let bt=0,Tt=0,Xt=-.47,xi=0,vi=0,Yi=0,Xi=0,Bn=0,Lr=0,Nr=0;const Qs=On(),vl=On(),Dg=On();function Cc(i){Bn+=i,vc.value=Bn;const[e,t]=Ig(),n=$s(bt,Tt),s=pg(bt,Tt);(e||t)&&Ka.playing();const r=4.56-s*1.93;xi=Ns(xi,r*e,16,i),vi=Ns(vi,r*t,16,i),bt=xl(bt+xi*i,-11,11),Tt=xl(Tt+vi*i,-10,10);for(const[f,h,d]of wc){const A=Math.hypot(f-bt,h-Tt);if(A<.52*d+.24){const m=(.52*d+.24)/Math.max(.001,A);bt=f+(bt-f)*m,Tt=h+(Tt-h)*m}}const a=Math.min(1,Math.hypot(xi,vi)/r);if(a>.08){const f=Math.atan2(xi,vi)-Xt;Xt+=Math.atan2(Me(f),Ue(f))*(1-Math.exp(-i*17))}const o=Math.hypot(bt-wn.x,Tt-wn.z),c=.157*(1-Pt(.23,.8,o))+.178*(1-Pt(1,1.45,o))-.23*(1-Pt(.77,1,n))-.76*s;Ys.body.position.set(bt,c,Tt),Ys.body.rotation.y=Xt,ya.position.set(bt,Math.max(.012,c+.014),Tt),ya.visible=n>=.98;const l=Ys.animate(Bn,i,a,Ln.length>0,s);if(a>.25&&Math.floor(l.step/Math.PI)!==Lr){Lr=Math.floor(l.step/Math.PI);const f=Lr%2?.164:-.164;Wi.footstep(bt+f*Ue(Xt)-.18*Me(Xt),Tt-f*Me(Xt)-.18*Ue(Xt),n<1)}Nr-=i,n<.97&&Nr<0&&(Wi.ripple(bt,Tt),Nr=1.01);for(const f of Ia){f.timer+=i;const h=f.mesh,d=Math.hypot(bt-f.x,Tt-f.z);if(f.state==="cooldown"&&f.timer>4&&d>1.58&&(f.state="free",f.timer=0),f.shadow.visible=f.aura.visible=h.visible=f.state==="free",f.state==="free")h.scale.setScalar(Pt(0,.32,f.timer+.001)),h.position.set(f.x,.14+.048*Me(Bn*2.77+f.phase),f.z),h.rotation.set(0,(f.phase%1-.5)*1.04+.098*Me(Bn*1.5+f.phase),0),d<1.04&&Ln.length<5&&o>wn.r&&(f.state="held",f.timer=0,Ln.push(f),f.from=h.position.clone(),f.shadow.visible=f.aura.visible=!1,Wi.burst(f.x,.71,f.z));else if(f.state==="sending"){h.visible=!0;const A=Math.min(1,f.timer/.45);Qs.set(wn.x,.45,wn.z),h.position.lerpVectors(f.from,Qs,A),h.position.y+=Me(Math.PI*A)*1.1,h.scale.setScalar(.86*(1-A*A)),h.rotation.y+=i*8,A===1&&(f.state="cooldown",f.timer=0,h.visible=!1,Wi.burst(wn.x,.43,wn.z,!0))}}if(Ln.forEach((f,h)=>{const d=f.mesh;d.visible=!0;const A=(.018+h*h*.009)*Me(Bn*4.1-h*.48)+l.wave*h*.017,m=Pt(0,.255,f.timer);Qs.set(bt+(.648+.047*h)*Me(Xt)+A*Ue(Xt),c+1.012+l.lift+h*.598+.096*s,Tt+(.648+.047*h)*Ue(Xt)-A*Me(Xt)),d.position.lerpVectors(f.from,Qs,m),d.position.y+=Me(Math.PI*m)*.27,d.rotation.set(.015*l.wave,Xt,-A*.45,"YXZ"),d.scale.setScalar(.86)}),Ln.length&&o<wn.r){for(const f of Ln)f.state="sending",f.timer=0,f.from=f.mesh.position.clone();Ln.length=0}Tg(bt,Tt,i),yg(Bn,Ln.length),Rg(),Wi.update(Bn,i,Ia),Yi=Ns(Yi,bt+.114*xi,7.4,i),Xi=Ns(Xi,Tt+.114*vi,7.4,i),vl.set(Yi,.72,Xi),bi.position.set(Yi,.72+Ra*.74,Xi+Ra*.673),bi.lookAt(vl),qt.target.position.set(Math.round(Yi*32)/32,0,Math.round(Xi*32)/32),qt.position.copy(qt.target.position).add(Dg.set(-7,11,4)),as.render(gn,bi)}let Ml=performance.now(),El=0,Qr=0;function bc(i){const e=Math.max(0,Math.min(.06,(i-Ml)*.001));Ml=i,!document.hidden&&!Ka.suspended&&(Cc(e),e>0&&Bn>2&&(Qr+=e,++El===80&&(Qr>2.45&&wi.width*wi.height>68e4&&(Sc=Math.max(64e4,Math.floor(wi.width*wi.height*.72)),Za()),El=Qr=0))),requestAnimationFrame(bc)}Ia.forEach(i=>i.timer=1);Cc(0);Ka.ready();requestAnimationFrame(bc);

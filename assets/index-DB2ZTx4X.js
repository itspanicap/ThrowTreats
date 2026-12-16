(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const $o="187",Cu=0,kl=1,bu=2,Vs=1,yu=2,Qs=3,Yi=0,Zt=1,Ln=2,hs=0,ps=1,$r=2,Vl=3,zl=4,Tu=5,us=100,Iu=101,Du=102,Ru=103,Pu=104,Fu=200,Uu=201,Lu=202,Nu=203,lf=204,cf=205,Qu=206,Ou=207,Hu=208,Gu=209,ku=210,Vu=211,zu=212,Wu=213,Yu=214,no=0,io=1,so=2,qs=3,ro=4,ao=5,oo=6,lo=7,el=0,Xu=1,Ju=2,ni=0,ff=1,uf=2,df=3,hf=4,pf=5,Af=6,gf=7,Wl="attached",qu="detached",mf=300,ms=301,Zs=302,wa=303,Ea=304,ea=1e3,$n=1001,co=1002,Lt=1003,Zu=1004,hr=1005,qt=1006,_a=1007,wi=1008,nn=1009,xf=1010,Mf=1011,Ks=1012,tl=1013,Gn=1014,pn=1015,kn=1016,nl=1017,il=1018,xs=1020,vf=35902,wf=35899,Ef=1021,_f=1022,Sn=1023,bi=1026,Ei=1027,sl=1028,rl=1029,Xi=1030,al=1031,ol=1033,Vr=33776,zr=33777,Wr=33778,Yr=33779,fo=35840,uo=35841,ho=35842,po=35843,Ao=36196,go=37492,mo=37496,xo=37488,Mo=37489,ta=37490,vo=37491,wo=37808,Eo=37809,_o=37810,So=37811,Bo=37812,Co=37813,bo=37814,yo=37815,To=37816,Io=37817,Do=37818,Ro=37819,Po=37820,Fo=37821,Uo=36492,Lo=36494,No=36495,Qo=36283,Oo=36284,na=36285,Ho=36286,Ku=3200,Go=0,ju=1,vi="",Jt="srgb",ia="srgb-linear",sa="linear",nt="srgb",Sa=7680,$u=519,ed=512,td=513,nd=514,Sf=515,id=516,sd=517,Bf=518,Cf=519,rd=35044,Yl="300 es",Bn=2e3,js=2001;function ad(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){const i=ra("canvas");return i.style.display="block",i}const Xl={};function Jl(...i){const e="THREE."+i.shift();console.log(e,...i)}function bf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=bf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=bf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xr(...i){const e=i.join(" ");e in Xl||(Xl[e]=!0,De(...i))}function ld(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const cd={[no]:no,[so]:oo,[ro]:ro,[qs]:ao,[io]:io,[oo]:so,[lo]:lo,[ao]:qs};class Ji{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ql=1234567;const zs=Math.PI/180,$s=180/Math.PI;function qi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function ll(i,e){return(i%e+e)%e}function fd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ud(i,e,t){return i!==e?(t-i)/(e-i):0}function Ws(i,e,t){return(1-t)*i+t*e}function dd(i,e,t,n){return Ws(i,e,1-Math.exp(-t*n))}function hd(i,e=1){return e-Math.abs(ll(i,e*2)-e)}function pd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ad(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function md(i,e){return i+Math.random()*(e-i)}function xd(i){return i*(.5-Math.random())}function Md(i){i!==void 0&&(ql=i);let e=ql+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vd(i){return i*zs}function wd(i){return i*$s}function Ed(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _d(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sd(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),p=a((e-n)/2),A=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*p,o*l);break;case"YZY":i.set(c*p,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*p,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*A,o*l);break;case"YXY":i.set(c*A,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*A,o*u,o*l);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(i,e){if(e.constructor===Float32Array)return i;const t=cl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function If(i,e){if(e.constructor===Float32Array)return i;const t=cl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Si={DEG2RAD:zs,RAD2DEG:$s,generateUUID:qi,clamp:Ye,euclideanModulo:ll,mapLinear:fd,inverseLerp:ud,lerp:Ws,damp:dd,pingpong:hd,smoothstep:pd,smootherstep:Ad,randInt:gd,randFloat:md,randFloatSpread:xd,seededRandom:Md,degToRad:vd,radToDeg:wd,isPowerOfTwo:Ed,ceilPowerOfTwo:_d,floorPowerOfTwo:yf,setQuaternionFromProperEuler:Sd,normalize:If,denormalize:Tf},bl=class bl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bl.prototype.isVector2=!0;let Je=bl;class Nn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],p=r[a+0],A=r[a+1],g=r[a+2],m=r[a+3];if(h!==m||c!==p||l!==A||u!==g){let d=c*p+l*A+u*g+h*m;d<0&&(p=-p,A=-A,g=-g,m=-m,d=-d);let f=1-o;if(d<.9995){const v=Math.acos(d),C=Math.sin(v);f=Math.sin(f*v)/C,o=Math.sin(o*v)/C,c=c*f+p*o,l=l*f+A*o,u=u*f+g*o,h=h*f+m*o}else{c=c*f+p*o,l=l*f+A*o,u=u*f+g*o,h=h*f+m*o;const v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],p=r[a+1],A=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*A-l*p,e[t+1]=c*g+u*p+l*h-o*A,e[t+2]=l*g+u*A+o*p-c*h,e[t+3]=u*g-o*h-c*p-l*A,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),p=c(n/2),A=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=p*u*h+l*A*g,this._y=l*A*h-p*u*g,this._z=l*u*g+p*A*h,this._w=l*u*h-p*A*g;break;case"YXZ":this._x=p*u*h+l*A*g,this._y=l*A*h-p*u*g,this._z=l*u*g-p*A*h,this._w=l*u*h+p*A*g;break;case"ZXY":this._x=p*u*h-l*A*g,this._y=l*A*h+p*u*g,this._z=l*u*g+p*A*h,this._w=l*u*h-p*A*g;break;case"ZYX":this._x=p*u*h-l*A*g,this._y=l*A*h+p*u*g,this._z=l*u*g-p*A*h,this._w=l*u*h+p*A*g;break;case"YZX":this._x=p*u*h+l*A*g,this._y=l*A*h+p*u*g,this._z=l*u*g-p*A*h,this._w=l*u*h-p*A*g;break;case"XZY":this._x=p*u*h-l*A*g,this._y=l*A*h-p*u*g,this._z=l*u*g+p*A*h,this._w=l*u*h+p*A*g;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],p=n+o+h;if(p>0){const A=.5/Math.sqrt(p+1);this._w=.25/A,this._x=(u-c)*A,this._y=(r-l)*A,this._z=(a-s)*A}else if(n>o&&n>h){const A=2*Math.sqrt(1+n-o-h);this._w=(u-c)/A,this._x=.25*A,this._y=(s+a)/A,this._z=(r+l)/A}else if(o>h){const A=2*Math.sqrt(1+o-n-h);this._w=(r-l)/A,this._x=(s+a)/A,this._y=.25*A,this._z=(c+u)/A}else{const A=2*Math.sqrt(1+h-n-o);this._w=(a-s)/A,this._x=(r+l)/A,this._y=(c+u)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const yl=class yl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yl.prototype.isVector3=!0;let H=yl;const Ba=new H,Zl=new Nn,Tl=class Tl{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],p=n[2],A=n[5],g=n[8],m=s[0],d=s[3],f=s[6],v=s[1],C=s[4],M=s[7],S=s[2],B=s[5],x=s[8];return r[0]=a*m+o*v+c*S,r[3]=a*d+o*C+c*B,r[6]=a*f+o*M+c*x,r[1]=l*m+u*v+h*S,r[4]=l*d+u*C+h*B,r[7]=l*f+u*M+h*x,r[2]=p*m+A*v+g*S,r[5]=p*d+A*C+g*B,r[8]=p*f+A*M+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,p=o*c-u*r,A=l*r-a*c,g=t*h+n*p+s*A;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return e[0]=h*m,e[1]=(s*l-u*n)*m,e[2]=(o*n-s*a)*m,e[3]=p*m,e[4]=(u*t-s*c)*m,e[5]=(s*r-o*t)*m,e[6]=A*m,e[7]=(n*c-l*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return Xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return Xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Tl.prototype.isMatrix3=!0;let Fe=Tl;const Ca=new Fe,Kl=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jl=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bd(){const i={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nt&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ia]:{primaries:e,whitePoint:n,transfer:sa,toXYZ:Kl,fromXYZ:jl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:Kl,fromXYZ:jl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}const Xe=Bd();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ki;class Cd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ki===void 0&&(Ki=ra("canvas")),Ki.width=e.width,Ki.height=e.height;const s=Ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ra("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bd=0;class fl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ba(s[a].image)):r.push(ba(s[a]))}else r=ba(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}let yd=0;const ya=new H;class kt extends Ji{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=$n,s=$n,r=qt,a=wi,o=Sn,c=nn,l=kt.DEFAULT_ANISOTROPY,u=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=qi(),this.name="",this.source=new fl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ya).x}get height(){return this.source.getSize(ya).y}get depth(){return this.source.getSize(ya).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ea:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ea:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=mf;kt.DEFAULT_ANISOTROPY=1;const Il=class Il{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],p=c[1],A=c[5],g=c[9],m=c[2],d=c[6],f=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-m)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+m)<.1&&Math.abs(g+d)<.1&&Math.abs(l+A+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(l+1)/2,M=(A+1)/2,S=(f+1)/2,B=(u+p)/4,x=(h+m)/4,_=(g+d)/4;return C>M&&C>S?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=B/n,r=x/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=B/s,r=_/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=_/r),this.set(n,s,r,t),this}let v=Math.sqrt((d-g)*(d-g)+(h-m)*(h-m)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(h-m)/v,this.z=(p-u)/v,this.w=Math.acos((l+A+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Il.prototype.isVector4=!0;let rt=Il;class Td extends Ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new fl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends Td{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Df extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Id extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ua=class ua{constructor(e,t,n,s,r,a,o,c,l,u,h,p,A,g,m,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,p,A,g,m,d)}set(e,t,n,s,r,a,o,c,l,u,h,p,A,g,m,d){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=p,f[3]=A,f[7]=g,f[11]=m,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ua().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ji.setFromMatrixColumn(e,0).length(),r=1/ji.setFromMatrixColumn(e,1).length(),a=1/ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const p=a*u,A=a*h,g=o*u,m=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=A+g*l,t[5]=p-m*l,t[9]=-o*c,t[2]=m-p*l,t[6]=g+A*l,t[10]=a*c}else if(e.order==="YXZ"){const p=c*u,A=c*h,g=l*u,m=l*h;t[0]=p+m*o,t[4]=g*o-A,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=A*o-g,t[6]=m+p*o,t[10]=a*c}else if(e.order==="ZXY"){const p=c*u,A=c*h,g=l*u,m=l*h;t[0]=p-m*o,t[4]=-a*h,t[8]=g+A*o,t[1]=A+g*o,t[5]=a*u,t[9]=m-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const p=a*u,A=a*h,g=o*u,m=o*h;t[0]=c*u,t[4]=g*l-A,t[8]=p*l+m,t[1]=c*h,t[5]=m*l+p,t[9]=A*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const p=a*c,A=a*l,g=o*c,m=o*l;t[0]=c*u,t[4]=m-p*h,t[8]=g*h+A,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=A*h+g,t[10]=p-m*h}else if(e.order==="XZY"){const p=a*c,A=a*l,g=o*c,m=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=p*h+m,t[5]=a*u,t[9]=A*h-g,t[2]=g*h-A,t[6]=o*u,t[10]=m*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dd,e,Rd)}lookAt(e,t,n){const s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),ui.crossVectors(n,$t),ui.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),ui.crossVectors(n,$t)),ui.normalize(),pr.crossVectors($t,ui),s[0]=ui.x,s[4]=pr.x,s[8]=$t.x,s[1]=ui.y,s[5]=pr.y,s[9]=$t.y,s[2]=ui.z,s[6]=pr.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],p=n[9],A=n[13],g=n[2],m=n[6],d=n[10],f=n[14],v=n[3],C=n[7],M=n[11],S=n[15],B=s[0],x=s[4],_=s[8],R=s[12],D=s[1],P=s[5],U=s[9],z=s[13],y=s[2],G=s[6],J=s[10],L=s[14],ee=s[3],k=s[7],K=s[11],$=s[15];return r[0]=a*B+o*D+c*y+l*ee,r[4]=a*x+o*P+c*G+l*k,r[8]=a*_+o*U+c*J+l*K,r[12]=a*R+o*z+c*L+l*$,r[1]=u*B+h*D+p*y+A*ee,r[5]=u*x+h*P+p*G+A*k,r[9]=u*_+h*U+p*J+A*K,r[13]=u*R+h*z+p*L+A*$,r[2]=g*B+m*D+d*y+f*ee,r[6]=g*x+m*P+d*G+f*k,r[10]=g*_+m*U+d*J+f*K,r[14]=g*R+m*z+d*L+f*$,r[3]=v*B+C*D+M*y+S*ee,r[7]=v*x+C*P+M*G+S*k,r[11]=v*_+C*U+M*J+S*K,r[15]=v*R+C*z+M*L+S*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],p=e[10],A=e[14],g=e[3],m=e[7],d=e[11],f=e[15],v=c*A-l*p,C=o*A-l*h,M=o*p-c*h,S=a*A-l*u,B=a*p-c*u,x=a*h-o*u;return t*(m*v-d*C+f*M)-n*(g*v-d*S+f*B)+s*(g*C-m*S+f*x)-r*(g*M-m*B+d*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],p=e[10],A=e[11],g=e[12],m=e[13],d=e[14],f=e[15],v=t*o-n*a,C=t*c-s*a,M=t*l-r*a,S=n*c-s*o,B=n*l-r*o,x=s*l-r*c,_=u*m-h*g,R=u*d-p*g,D=u*f-A*g,P=h*d-p*m,U=h*f-A*m,z=p*f-A*d,y=v*z-C*U+M*P+S*D-B*R+x*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/y;return e[0]=(o*z-c*U+l*P)*G,e[1]=(s*U-n*z-r*P)*G,e[2]=(m*x-d*B+f*S)*G,e[3]=(p*B-h*x-A*S)*G,e[4]=(c*D-a*z-l*R)*G,e[5]=(t*z-s*D+r*R)*G,e[6]=(d*M-g*x-f*C)*G,e[7]=(u*x-p*M+A*C)*G,e[8]=(a*U-o*D+l*_)*G,e[9]=(n*D-t*U-r*_)*G,e[10]=(g*B-m*M+f*v)*G,e[11]=(h*M-u*B-A*v)*G,e[12]=(o*R-a*P-c*_)*G,e[13]=(t*P-n*R+s*_)*G,e[14]=(m*C-g*S-d*v)*G,e[15]=(u*S-h*C+p*v)*G,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,p=r*l,A=r*u,g=r*h,m=a*u,d=a*h,f=o*h,v=c*l,C=c*u,M=c*h,S=n.x,B=n.y,x=n.z;return s[0]=(1-(m+f))*S,s[1]=(A+M)*S,s[2]=(g-C)*S,s[3]=0,s[4]=(A-M)*B,s[5]=(1-(p+f))*B,s[6]=(d+v)*B,s[7]=0,s[8]=(g+C)*x,s[9]=(d-v)*x,s[10]=(1-(p+m))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ji.set(s[0],s[1],s[2]).length();const o=ji.set(s[4],s[5],s[6]).length(),c=ji.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);const l=1/a,u=1/o,h=1/c;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=h,gn.elements[9]*=h,gn.elements[10]*=h,t.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Bn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),A=(n+s)/(n-s);let g,m;if(c)g=r/(a-r),m=a*r/(a-r);else if(o===Bn)g=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===js)g=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=A,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Bn,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-s),p=-(t+e)/(t-e),A=-(n+s)/(n-s);let g,m;if(c)g=1/(a-r),m=a/(a-r);else if(o===Bn)g=-2/(a-r),m=-(a+r)/(a-r);else if(o===js)g=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=A,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ua.prototype.isMatrix4=!0;let ke=ua;const ji=new H,gn=new ke,Dd=new H(0,0,0),Rd=new H(1,1,1),ui=new H,pr=new H,$t=new H,$l=new ke,ec=new Nn;class ai{constructor(e=0,t=0,n=0,s=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],p=s[6],A=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,A),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,A),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,A),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,A),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,A));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,A),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $l.makeRotationFromQuaternion(e),this.setFromRotationMatrix($l,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ec.setFromEuler(this),this.setFromQuaternion(ec,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";class Rf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Pd=0;const tc=new H,$i=new Nn,Wn=new ke,Ar=new H,Cs=new H,Fd=new H,Ud=new Nn,nc=new H(1,0,0),ic=new H(0,1,0),sc=new H(0,0,1),rc={type:"added"},Ld={type:"removed"},es={type:"childadded",child:null},Ta={type:"childremoved",child:null};class Et extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new H,t=new ai,n=new Nn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Fe}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(nc,e)}rotateY(e){return this.rotateOnAxis(ic,e)}rotateZ(e){return this.rotateOnAxis(sc,e)}translateOnAxis(e,t){return tc.copy(e).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nc,e)}translateY(e){return this.translateOnAxis(ic,e)}translateZ(e){return this.translateOnAxis(sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ar.copy(e):Ar.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Cs,Ar,this.up):Wn.lookAt(Ar,Cs,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Wn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rc),es.child=e,this.dispatchEvent(es),es.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ld),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rc),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,Fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),p=a(e.skeletons),A=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),A.length>0&&(n.animations=A),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Et.DEFAULT_UP=new H(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ki extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nd={type:"move"};class Ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const m of e.hand.values()){const d=t.getJointPose(m,n),f=this._getHandJoint(l,m);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),A=.02,g=.005;l.inputState.pinching&&p>A+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=A-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ki;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Da(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Xe.workingColorSpace){if(e=ll(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Da(a,r,e+1/3),this.g=Da(a,r,e),this.b=Da(a,r,e-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){const n=Pf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return Xe.workingToColorSpace(Ht.copy(this),e),Math.round(Ye(Ht.r*255,0,255))*65536+Math.round(Ye(Ht.g*255,0,255))*256+Math.round(Ye(Ht.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Ht.copy(this),t);const n=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Jt){Xe.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,s=Ht.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(gr);const n=Ws(di.h,gr.h,t),s=Ws(di.s,gr.s,t),r=Ws(di.l,gr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new Le;Le.NAMES=Pf;class ul{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=n}clone(){return new ul(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Qd extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const mn=new H,Yn=new H,Ra=new H,Xn=new H,ts=new H,ns=new H,ac=new H,Pa=new H,Fa=new H,Ua=new H,La=new rt,Na=new rt,Qa=new rt;class _n{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mn.subVectors(e,t),s.cross(mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mn.subVectors(s,t),Yn.subVectors(n,t),Ra.subVectors(e,t);const a=mn.dot(mn),o=mn.dot(Yn),c=mn.dot(Ra),l=Yn.dot(Yn),u=Yn.dot(Ra),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const p=1/h,A=(l*c-o*u)*p,g=(a*u-o*c)*p;return r.set(1-A-g,g,A)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(a,Xn.y),c.addScaledVector(o,Xn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return La.setScalar(0),Na.setScalar(0),Qa.setScalar(0),La.fromBufferAttribute(e,t),Na.fromBufferAttribute(e,n),Qa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(La,r.x),a.addScaledVector(Na,r.y),a.addScaledVector(Qa,r.z),a}static isFrontFacing(e,t,n,s){return mn.subVectors(n,t),Yn.subVectors(e,t),mn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),mn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return _n.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return _n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ts.subVectors(s,n),ns.subVectors(r,n),Pa.subVectors(e,n);const c=ts.dot(Pa),l=ns.dot(Pa);if(c<=0&&l<=0)return t.copy(n);Fa.subVectors(e,s);const u=ts.dot(Fa),h=ns.dot(Fa);if(u>=0&&h<=u)return t.copy(s);const p=c*h-u*l;if(p<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(ts,a);Ua.subVectors(e,r);const A=ts.dot(Ua),g=ns.dot(Ua);if(g>=0&&A<=g)return t.copy(r);const m=A*l-c*g;if(m<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ns,o);const d=u*g-A*h;if(d<=0&&h-u>=0&&A-g>=0)return ac.subVectors(r,s),o=(h-u)/(h-u+(A-g)),t.copy(s).addScaledVector(ac,o);const f=1/(d+m+p);return a=m*f,o=p*f,t.copy(n).addScaledVector(ts,a).addScaledVector(ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class li{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)),mr.applyMatrix4(e.matrixWorld),this.union(mr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),xr.subVectors(this.max,bs),is.subVectors(e.a,bs),ss.subVectors(e.b,bs),rs.subVectors(e.c,bs),hi.subVectors(ss,is),pi.subVectors(rs,ss),Fi.subVectors(is,rs);let t=[0,-hi.z,hi.y,0,-pi.z,pi.y,0,-Fi.z,Fi.y,hi.z,0,-hi.x,pi.z,0,-pi.x,Fi.z,0,-Fi.x,-hi.y,hi.x,0,-pi.y,pi.x,0,-Fi.y,Fi.x,0];return!Oa(t,is,ss,rs,xr)||(t=[1,0,0,0,1,0,0,0,1],!Oa(t,is,ss,rs,xr))?!1:(Mr.crossVectors(hi,pi),t=[Mr.x,Mr.y,Mr.z],Oa(t,is,ss,rs,xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Jn=[new H,new H,new H,new H,new H,new H,new H,new H],xn=new H,mr=new li,is=new H,ss=new H,rs=new H,hi=new H,pi=new H,Fi=new H,bs=new H,xr=new H,Mr=new H,Ui=new H;function Oa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ui.fromArray(i,r);const o=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),c=e.dot(Ui),l=t.dot(Ui),u=n.dot(Ui);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const wt=new H,vr=new Je;let Od=0;class Cn extends Ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rd,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?cl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXY(t,vr.x,vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):If(e,this.array)}}class da extends Cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ff extends Cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class It extends Cn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Hd=new li,ys=new H,Ha=new H;class Ii{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Hd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);const t=ys.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(Ha)),this.expandByPoint(ys.copy(e.center).sub(Ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gd=0;const fn=new ke,Ga=new Et,as=new H,en=new li,Ts=new li,Tt=new H;class rn extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ad(e)?Ff:da)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return Ga.lookAt(e),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(en.min,Ts.min),en.expandByPoint(Tt),Tt.addVectors(en.max,Ts.max),en.expandByPoint(Tt)):(en.expandByPoint(Ts.min),en.expandByPoint(Ts.max))}en.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Tt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Tt.fromBufferAttribute(o,l),c&&(as.fromBufferAttribute(e,l),Tt.add(as)),s=Math.max(s,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new H,c[R]=new H;const u=new H,h=new H,p=new H,A=new Je,g=new Je,m=new Je,d=new H,f=new H;function v(R,D,P){l[R]=l[D]=l[P]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,D),p.fromBufferAttribute(n,P),A.fromBufferAttribute(r,R),g.fromBufferAttribute(r,D),m.fromBufferAttribute(r,P),h.sub(u),p.sub(u),g.sub(A),m.sub(A);const U=1/(g.x*m.y-m.x*g.y);isFinite(U)&&(d.copy(h).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(U),f.copy(p).multiplyScalar(g.x).addScaledVector(h,-m.x).multiplyScalar(U),o[R].add(d),o[D].add(d),o[P].add(d),c[R].add(f),c[D].add(f),c[P].add(f))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let R=0,D=C.length;R<D;++R){const P=C[R],U=P.start,z=P.count;for(let y=U,G=U+z;y<G;y+=3)v(e.getX(y+0),e.getX(y+1),e.getX(y+2))}const M=new H,S=new H,B=new H,x=new H;function _(R){B.fromBufferAttribute(s,R),x.copy(B);const D=o[R];M.copy(D),M.sub(B.multiplyScalar(B.dot(D))).normalize(),S.crossVectors(x,D);const U=S.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,U)}for(let R=0,D=n.count;R<D;++R)l[R]&&_(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,A=n.count;p<A;p++)n.setXYZ(p,0,0,0);const s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,u=new H,h=new H;if(e)for(let p=0,A=e.count;p<A;p+=3){const g=e.getX(p+0),m=e.getX(p+1),d=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,d),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,d),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let p=0,A=t.count;p<A;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,p=new l.constructor(c.length*u);let A=0,g=0;for(let m=0,d=c.length;m<d;m++){o.isInterleavedBufferAttribute?A=c[m]*o.data.stride+o.offset:A=c[m]*u;for(let f=0;f<u;f++)p[g++]=l[A++]}return new Cn(p,u,h)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const p=l[u],A=e(p,n);c.push(A)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){const A=l[h];u.push(A.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let p=0,A=h.length;p<A;p++)u.push(h[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ka=new H,kd=new H,Vd=new Fe;class xi{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ka.subVectors(n,t).cross(kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(ka),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Vd.getNormalMatrix(e),s=this.coplanarPoint(ka).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let zd=0;class _s extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=ps,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lf,this.blendDst=cf,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sa,this.stencilZFail=Sa,this.stencilZPass=Sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const qn=new H,Va=new H,wr=new H,Er=new H;class dl{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Va.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),Er.copy(this.origin).sub(Va);const r=e.distanceTo(t)*.5,a=-this.direction.dot(wr),o=Er.dot(this.direction),c=-Er.dot(wr),l=Er.lengthSq(),u=Math.abs(1-a*a);let h,p,A,g;if(u>0)if(h=a*c-o,p=a*o-c,g=r*u,h>=0)if(p>=-g)if(p<=g){const m=1/u;h*=m,p*=m,A=h*(h+a*p+2*o)+p*(a*h+p+2*c)+l}else p=r,h=Math.max(0,-(a*p+o)),A=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(a*p+o)),A=-h*h+p*(p+2*c)+l;else p<=-g?(h=Math.max(0,-(-a*r+o)),p=h>0?-r:Math.min(Math.max(-r,-c),r),A=-h*h+p*(p+2*c)+l):p<=g?(h=0,p=Math.min(Math.max(-r,-c),r),A=p*(p+2*c)+l):(h=Math.max(0,-(a*r+o)),p=h>0?r:Math.min(Math.max(-r,-c),r),A=-h*h+p*(p+2*c)+l);else p=a>0?-r:r,h=Math.max(0,-(a*p+o)),A=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Va).addScaledVector(wr,p),A}intersectSphere(e,t){if(e.radius<0)return null;qn.subVectors(e.center,this.origin);const n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),u>=0?(r=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,p=e.y-a.y,A=e.z-a.z,g=t.x-a.x,m=t.y-a.y,d=t.z-a.z,f=n.x-a.x,v=n.y-a.y,C=n.z-a.z,M=Math.abs(c),S=Math.abs(l),B=Math.abs(u);let x,_,R,D,P,U,z,y,G,J,L,ee;if(M>=S&&M>=B?(R=c,U=h,G=g,ee=f,c>=0?(x=l,_=u,D=p,P=A,z=m,y=d,J=v,L=C):(x=u,_=l,D=A,P=p,z=d,y=m,J=C,L=v)):S>=B?(R=l,U=p,G=m,ee=v,l>=0?(x=u,_=c,D=A,P=h,z=d,y=g,J=C,L=f):(x=c,_=u,D=h,P=A,z=g,y=d,J=f,L=C)):(R=u,U=A,G=d,ee=C,u>=0?(x=c,_=l,D=h,P=p,z=g,y=m,J=f,L=v):(x=l,_=c,D=p,P=h,z=m,y=g,J=v,L=f)),R===0)return null;const k=x/R,K=_/R,$=1/R,ve=D-k*U,be=P-K*U,X=z-k*G,re=y-K*G,Me=J-k*ee,Be=L-K*ee,pe=Me*re-Be*X,Re=ve*Be-be*Me,At=X*be-re*ve;if(s){if(pe<0||Re<0||At<0)return null}else if((pe<0||Re<0||At<0)&&(pe>0||Re>0||At>0))return null;const Te=pe+Re+At;if(Te===0)return null;const Ze=$*(pe*U+Re*G+At*ee);return(Te>0?Ze<0:Ze>0)?null:this.at(Ze/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hl extends _s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const oc=new ke,Li=new dl,_r=new Ii,lc=new H,Sr=new H,Br=new H,Cr=new H,za=new H,br=new H,cc=new H,yr=new H;class Dt extends Et{constructor(e=new rn,t=new hl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){br.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(za.fromBufferAttribute(h,e),a?br.addScaledVector(za,u):br.addScaledVector(za.sub(t),u))}t.add(br)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(_r.containsPoint(Li.origin)===!1&&(Li.intersectSphere(_r,lc)===null||Li.origin.distanceToSquared(lc)>(e.far-e.near)**2))&&(oc.copy(r).invert(),Li.copy(e.ray).applyMatrix4(oc),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,A=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=p.length;g<m;g++){const d=p[g],f=a[d.materialIndex],v=Math.max(d.start,A.start),C=Math.min(o.count,Math.min(d.start+d.count,A.start+A.count));for(let M=v,S=C;M<S;M+=3){const B=o.getX(M),x=o.getX(M+1),_=o.getX(M+2);s=Tr(this,f,e,n,l,u,h,B,x,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const g=Math.max(0,A.start),m=Math.min(o.count,A.start+A.count);for(let d=g,f=m;d<f;d+=3){const v=o.getX(d),C=o.getX(d+1),M=o.getX(d+2);s=Tr(this,a,e,n,l,u,h,v,C,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,m=p.length;g<m;g++){const d=p[g],f=a[d.materialIndex],v=Math.max(d.start,A.start),C=Math.min(c.count,Math.min(d.start+d.count,A.start+A.count));for(let M=v,S=C;M<S;M+=3){const B=M,x=M+1,_=M+2;s=Tr(this,f,e,n,l,u,h,B,x,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const g=Math.max(0,A.start),m=Math.min(c.count,A.start+A.count);for(let d=g,f=m;d<f;d+=3){const v=d,C=d+1,M=d+2;s=Tr(this,a,e,n,l,u,h,v,C,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}}function Wd(i,e,t,n,s,r,a,o){let c;if(e.side===Zt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Yi,o),c===null)return null;yr.copy(o),yr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(yr);return l<t.near||l>t.far?null:{distance:l,point:yr.clone(),object:i}}function Tr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Sr),i.getVertexPosition(c,Br),i.getVertexPosition(l,Cr);const u=Wd(i,e,t,n,Sr,Br,Cr,cc);if(u){const h=new H;_n.getBarycoord(cc,Sr,Br,Cr,h),s&&(u.uv=_n.getInterpolatedAttribute(s,o,c,l,h,new Je)),r&&(u.uv1=_n.getInterpolatedAttribute(r,o,c,l,h,new Je)),a&&(u.normal=_n.getInterpolatedAttribute(a,o,c,l,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:c,c:l,normal:new H,materialIndex:0};_n.getNormal(Sr,Br,Cr,p.normal),u.face=p,u.barycoord=h}return u}const Is=new rt,fc=new rt,uc=new rt,Yd=new rt,dc=new ke,Ir=new H,Wa=new Ii,hc=new ke,Ya=new dl;class Uf extends Dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wl,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ir),this.boundingBox.expandByPoint(Ir)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ii),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ir),this.boundingSphere.expandByPoint(Ir)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(s),e.ray.intersectsSphere(Wa)!==!1&&(hc.copy(s).invert(),Ya.copy(e.ray).applyMatrix4(hc),!(this.boundingBox!==null&&Ya.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ya)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qu?this.bindMatrixInverse.copy(this.bindMatrix).invert():De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;fc.fromBufferAttribute(s.attributes.skinIndex,e),uc.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Is.copy(t),t.set(0,0,0,0)):(Is.set(t.x,t.y,t.z,1),t.set(0,0,0)),Is.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=uc.getComponent(r);if(a!==0){const o=fc.getComponent(r);dc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Yd.copy(Is).applyMatrix4(dc),a)}}return t.isVector4&&(t.w=Is.w),t.applyMatrix4(this.bindMatrixInverse)}}class pl extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Al extends kt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Lt,u=Lt,h,p){super(null,a,o,c,l,u,s,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const pc=new ke,Xd=new ke;class ha{constructor(e=[],t=[]){this.uuid=qi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Xd;pc.multiplyMatrices(o,t[r]),pc.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new ha(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Al(t,e,e,Sn,pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(De("Skeleton: No bone found with UUID:",r),a=new pl),this.bones.push(a),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class aa extends Cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const os=new ke,Ac=new ke,Dr=[],gc=new li,Jd=new ke,Ds=new Dt,Rs=new Ii;class Lf extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new aa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),gc.copy(e.boundingBox).applyMatrix4(os),this.boundingBox.union(gc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),Rs.copy(e.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),e.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,os),Ac.multiplyMatrices(n,os),Ds.matrixWorld=Ac,Ds.raycast(e,Dr);for(let a=0,o=Dr.length;a<o;a++){const c=Dr[a];c.instanceId=r,c.object=this,t.push(c)}Dr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Al(new Float32Array(s*this.count),s,this.count,sl,pn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ni=new Ii,qd=new Je(.5,.5),Rr=new H;class er{constructor(e=new xi,t=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],p=r[6],A=r[7],g=r[8],m=r[9],d=r[10],f=r[11],v=r[12],C=r[13],M=r[14],S=r[15];if(s[0].setComponents(l-a,A-u,f-g,S-v).normalize(),s[1].setComponents(l+a,A+u,f+g,S+v).normalize(),s[2].setComponents(l+o,A+h,f+m,S+C).normalize(),s[3].setComponents(l-o,A-h,f-m,S-C).normalize(),n)s[4].setComponents(c,p,d,M).normalize(),s[5].setComponents(l-c,A-p,f-d,S-M).normalize();else if(s[4].setComponents(l-c,A-p,f-d,S-M).normalize(),t===Bn)s[5].setComponents(l+c,A+p,f+d,S+M).normalize();else if(t===js)s[5].setComponents(c,p,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){Ni.center.set(0,0,0);const t=qd.distanceTo(e.center);return Ni.radius=.7071067811865476+t,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Rr.x=s.normal.x>0?e.max.x:e.min.x,Rr.y=s.normal.y>0?e.max.y:e.min.y,Rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const mc=new ke;class gl{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new er),n[s].setFromProjectionMatrix(mc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new er),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new gl().copy(this)}}class Nf extends _s{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const xc=new ke,ko=new dl,Pr=new Ii,Fr=new H;class Zd extends Et{constructor(e=new rn,t=new Nf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(s),Pr.radius+=r,e.ray.intersectsSphere(Pr)===!1)return;xc.copy(s).invert(),ko.copy(e.ray).applyMatrix4(xc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const p=Math.max(0,a.start),A=Math.min(l.count,a.start+a.count);for(let g=p,m=A;g<m;g++){const d=l.getX(g);Fr.fromBufferAttribute(h,d),Mc(Fr,d,c,s,e,t,this)}}else{const p=Math.max(0,a.start),A=Math.min(h.count,a.start+a.count);for(let g=p,m=A;g<m;g++)Fr.fromBufferAttribute(h,g),Mc(Fr,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Mc(i,e,t,n,s,r,a){const o=ko.distanceSqToPoint(i);if(o<t){const c=new H;ko.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Qf extends kt{constructor(e=[],t=ms,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ml extends kt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ms extends kt{constructor(e,t,n=Gn,s,r,a,o=Lt,c=Lt,l,u=bi,h=1){if(u!==bi&&u!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:h};super(p,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Of extends Ms{constructor(e,t=Gn,n=ms,s,r,a=Lt,o=Lt,c,l=bi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Hf extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zi extends rn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let p=0,A=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(h,2));function g(m,d,f,v,C,M,S,B,x,_,R){const D=M/x,P=S/_,U=M/2,z=S/2,y=B/2,G=x+1,J=_+1;let L=0,ee=0;const k=new H;for(let K=0;K<J;K++){const $=K*P-z;for(let ve=0;ve<G;ve++){const be=ve*D-U;k[m]=be*v,k[d]=$*C,k[f]=y,l.push(k.x,k.y,k.z),k[m]=0,k[d]=0,k[f]=B>0?1:-1,u.push(k.x,k.y,k.z),h.push(ve/x),h.push(1-K/_),L+=1}}for(let K=0;K<_;K++)for(let $=0;$<x;$++){const ve=p+$+G*K,be=p+$+G*(K+1),X=p+($+1)+G*(K+1),re=p+($+1)+G*K;c.push(ve,be,re),c.push(be,X,re),ee+=6}o.addGroup(A,ee,R),A+=ee,p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Vn extends rn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,p=t/c,A=[],g=[],m=[],d=[];for(let f=0;f<u;f++){const v=f*p-a;for(let C=0;C<l;C++){const M=C*h-r;g.push(M,-v,0),m.push(0,0,1),d.push(C/o),d.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){const C=v+l*f,M=v+l*(f+1),S=v+1+l*(f+1),B=v+1+l*f;A.push(C,M,B),A.push(M,S,B)}this.setIndex(A),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(m,3)),this.setAttribute("uv",new It(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.width,e.height,e.widthSegments,e.heightSegments)}}function vs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(vc(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(vc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wt(i){const e={};for(let t=0;t<i.length;t++){const n=vs(i[t]);for(const s in n)e[s]=n[s]}return e}function vc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const jd={clone:vs,merge:Wt};var $d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yn extends _s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=eh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=Kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class th extends yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Vo extends _s{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=el,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nh extends _s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ih extends _s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class kf extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class sh extends kf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Xa=new ke,wc=new H,Ec=new H;class rh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(wc),Ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ec),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xa,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===js||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ur=new H,Lr=new Nn,Dn=new H;class Vf extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ur,Lr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Lr,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ur,Lr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Lr,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ai=new H,_c=new Je,Sc=new Je;class En extends Vf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,_c,Sc),t.subVectors(Sc,_c)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class zf extends Vf{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ah extends rh{constructor(){super(new zf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xl extends kf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new ah}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ls=-90,cs=1;class zo extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new En(ls,cs,e,t);s.layers=this.layers,this.add(s);const r=new En(ls,cs,e,t);r.layers=this.layers,this.add(r);const a=new En(ls,cs,e,t);a.layers=this.layers,this.add(a);const o=new En(ls,cs,e,t);o.layers=this.layers,this.add(o);const c=new En(ls,cs,e,t);c.layers=this.layers,this.add(c);const l=new En(ls,cs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,p,A),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class oh extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Bc(i,e,t,n){const s=lh(n);switch(t){case Ef:return i*e;case sl:return i*e/s.components*s.byteLength;case rl:return i*e/s.components*s.byteLength;case Xi:return i*e*2/s.components*s.byteLength;case al:return i*e*2/s.components*s.byteLength;case _f:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case ol:return i*e*4/s.components*s.byteLength;case Vr:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uo:case po:return Math.max(i,16)*Math.max(e,8)/4;case fo:case ho:return Math.max(i,8)*Math.max(e,8)/2;case Ao:case go:case xo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mo:case ta:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uo:case Lo:case No:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qo:case Oo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case na:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lh(i){switch(i){case nn:case xf:return{byteLength:1,components:1};case Ks:case Mf:case kn:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Gn:case tl:case pn:return{byteLength:4,components:1};case vf:case wf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$o}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$o);function Wf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ch(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),o.onUploadCallback();let A;if(l instanceof Float32Array)A=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)A=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?A=i.HALF_FLOAT:A=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)A=i.SHORT;else if(l instanceof Uint32Array)A=i.UNSIGNED_INT;else if(l instanceof Int32Array)A=i.INT;else if(l instanceof Int8Array)A=i.BYTE;else if(l instanceof Uint8Array)A=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)A=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:A,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((A,g)=>A.start-g.start);let p=0;for(let A=1;A<h.length;A++){const g=h[p],m=h[A];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++p,h[p]=m)}h.length=p+1;for(let A=0,g=h.length;A<g;A++){const m=h[A];i.bufferSubData(l,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var fh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uh=`#ifdef USE_ALPHAHASH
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
#endif`,dh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ph=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ah=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gh=`#ifdef USE_AOMAP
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
#endif`,mh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xh=`#ifdef USE_BATCHING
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
#endif`,Mh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_h=`#ifdef USE_IRIDESCENCE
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
#endif`,Sh=`#ifdef USE_BUMPMAP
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
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Th=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ih=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ph=`#define PI 3.141592653589793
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
} // validated`,Fh=`vec3 transformedNormal = objectNormal;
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
#endif`,Uh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gh=`#ifdef USE_ENVMAP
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
#endif`,kh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vh=`#ifdef USE_ENVMAP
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
#endif`,zh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wh=`#ifdef USE_ENVMAP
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
#endif`,Yh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zh=`#ifdef USE_GRADIENTMAP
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
}`,Kh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$h=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ep=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ap=`PhysicalMaterial material;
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
#endif`,op=`uniform sampler2D dfgLUT;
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
}`,lp=`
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
#endif`,cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,up=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_p=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const c0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f0=`uniform sampler2D t2D;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform float backgroundBlurriness;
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,g0=`#if DEPTH_PACKING == 3200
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
}`,m0=`#define DISTANCE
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
}`,x0=`#define DISTANCE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v0=`uniform sampler2D tEquirect;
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
}`,E0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,S0=`uniform vec3 diffuse;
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
}`,B0=`#define LAMBERT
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
}`,b0=`#define MATCAP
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
}`,y0=`#define MATCAP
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
}`,T0=`#define NORMAL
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
}`,I0=`#define NORMAL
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
}`,D0=`#define PHONG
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
}`,R0=`#define PHONG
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
}`,P0=`#define STANDARD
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
}`,F0=`#define STANDARD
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
}`,U0=`#define TOON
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
}`,L0=`#define TOON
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
}`,N0=`uniform float size;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,H0=`uniform vec3 color;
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
}`,G0=`uniform float rotation;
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
}`,k0=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:fh,alphahash_pars_fragment:uh,alphamap_fragment:dh,alphamap_pars_fragment:hh,alphatest_fragment:ph,alphatest_pars_fragment:Ah,aomap_fragment:gh,aomap_pars_fragment:mh,batching_pars_vertex:xh,batching_vertex:Mh,begin_vertex:vh,beginnormal_vertex:wh,bsdfs:Eh,iridescence_fragment:_h,bumpmap_pars_fragment:Sh,clipping_planes_fragment:Bh,clipping_planes_pars_fragment:Ch,clipping_planes_pars_vertex:bh,clipping_planes_vertex:yh,color_fragment:Th,color_pars_fragment:Ih,color_pars_vertex:Dh,color_vertex:Rh,common:Ph,defaultnormal_vertex:Fh,displacementmap_pars_vertex:Uh,displacementmap_vertex:Lh,emissivemap_fragment:Nh,emissivemap_pars_fragment:Qh,colorspace_fragment:Oh,colorspace_pars_fragment:Hh,envmap_fragment:Gh,envmap_common_pars_fragment:kh,envmap_pars_fragment:Vh,envmap_pars_vertex:zh,envmap_physical_pars_fragment:tp,envmap_vertex:Wh,fog_vertex:Yh,fog_pars_vertex:Xh,fog_fragment:Jh,fog_pars_fragment:qh,gradientmap_pars_fragment:Zh,lightmap_pars_fragment:Kh,lights_lambert_fragment:jh,lights_lambert_pars_fragment:$h,lights_pars_begin:ep,lights_toon_fragment:np,lights_toon_pars_fragment:ip,lights_phong_fragment:sp,lights_phong_pars_fragment:rp,lights_physical_fragment:ap,lights_physical_pars_fragment:op,lights_fragment_begin:lp,lights_fragment_maps:cp,lights_fragment_end:fp,lightprobes_pars_fragment:up,logdepthbuf_fragment:dp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:pp,logdepthbuf_vertex:Ap,map_fragment:gp,map_pars_fragment:mp,map_particle_fragment:xp,map_particle_pars_fragment:Mp,metalnessmap_fragment:vp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Ep,morphcolor_vertex:_p,morphnormal_vertex:Sp,morphtarget_pars_vertex:Bp,morphtarget_vertex:Cp,normal_fragment_begin:bp,normal_fragment_maps:yp,normal_pars_fragment:Tp,normal_pars_vertex:Ip,normal_vertex:Dp,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Fp,clearcoat_pars_fragment:Up,iridescence_pars_fragment:Lp,opaque_fragment:Np,packing:Qp,premultiplied_alpha_fragment:Op,project_vertex:Hp,dithering_fragment:Gp,dithering_pars_fragment:kp,roughnessmap_fragment:Vp,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:Wp,shadowmap_pars_vertex:Yp,shadowmap_vertex:Xp,shadowmask_pars_fragment:Jp,skinbase_vertex:qp,skinning_pars_vertex:Zp,skinning_vertex:Kp,skinnormal_vertex:jp,specularmap_fragment:$p,specularmap_pars_fragment:e0,tonemapping_fragment:t0,tonemapping_pars_fragment:n0,transmission_fragment:i0,transmission_pars_fragment:s0,uv_pars_fragment:r0,uv_pars_vertex:a0,uv_vertex:o0,worldpos_vertex:l0,background_vert:c0,background_frag:f0,backgroundCube_vert:u0,backgroundCube_frag:d0,cube_vert:h0,cube_frag:p0,depth_vert:A0,depth_frag:g0,distance_vert:m0,distance_frag:x0,equirect_vert:M0,equirect_frag:v0,linedashed_vert:w0,linedashed_frag:E0,meshbasic_vert:_0,meshbasic_frag:S0,meshlambert_vert:B0,meshlambert_frag:C0,meshmatcap_vert:b0,meshmatcap_frag:y0,meshnormal_vert:T0,meshnormal_frag:I0,meshphong_vert:D0,meshphong_frag:R0,meshphysical_vert:P0,meshphysical_frag:F0,meshtoon_vert:U0,meshtoon_frag:L0,points_vert:N0,points_frag:Q0,shadow_vert:O0,shadow_frag:H0,sprite_vert:G0,sprite_frag:k0},ge={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Fn={basic:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Wt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Wt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Wt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Wt([ge.points,ge.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Wt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Wt([ge.common,ge.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Wt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Wt([ge.sprite,ge.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Wt([ge.common,ge.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Wt([ge.lights,ge.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Fn.physical={uniforms:Wt([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Nr={r:0,b:0,g:0},V0=new ke,Yf=new Fe;Yf.set(-1,0,0,0,1,0,0,0,1);function z0(i,e,t,n,s,r){const a=new Le(0);let o=s===!0?0:1,c,l,u=null,h=0,p=null;function A(v){let C=v.isScene===!0?v.background:null;if(C&&C.isTexture){const M=v.backgroundBlurriness>0;C=e.get(C,M)}return C}function g(v){let C=!1;const M=A(v);M===null?d(a,o):M&&M.isColor&&(d(M,1),C=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,C){const M=A(C);M&&M.isCubeTexture?(l===void 0&&(l=new Dt(new Zi(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:vs(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,B,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(V0.makeRotationFromEuler(C.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yf),l.material.toneMapped=Xe.getTransfer(M.colorSpace)!==nt,(u!==M||h!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Dt(new Vn(2,2),new yn({name:"BackgroundMaterial",uniforms:vs(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(M.colorSpace)!==nt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,C){v.getRGB(Nr,Gf(i)),t.buffers.color.setClear(Nr.r,Nr.g,Nr.b,C,r)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,C=1){a.set(v),o=C,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,d(a,o)},render:g,addToRenderList:m,dispose:f}}function W0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,a=!1;function o(P,U,z,y,G){let J=!1;const L=h(P,y,z,U);r!==L&&(r=L,l(r.object)),J=A(P,y,z,G),J&&g(P,y,z,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(P,U,z,y),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,U,z,y){const G=y.wireframe===!0;let J=n[U.id];J===void 0&&(J={},n[U.id]=J);const L=P.isInstancedMesh===!0?P.id:0;let ee=J[L];ee===void 0&&(ee={},J[L]=ee);let k=ee[z.id];k===void 0&&(k={},ee[z.id]=k);let K=k[G];return K===void 0&&(K=p(c()),k[G]=K),K}function p(P){const U=[],z=[],y=[];for(let G=0;G<t;G++)U[G]=0,z[G]=0,y[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:y,object:P,attributes:{},index:null}}function A(P,U,z,y){const G=r.attributes,J=U.attributes;let L=0;const ee=z.getAttributes();for(const k in ee)if(ee[k].location>=0){const $=G[k];let ve=J[k];if(ve===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(ve=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(ve=P.instanceColor)),$===void 0||$.attribute!==ve||ve&&$.data!==ve.data)return!0;L++}return r.attributesNum!==L||r.index!==y}function g(P,U,z,y){const G={},J=U.attributes;let L=0;const ee=z.getAttributes();for(const k in ee)if(ee[k].location>=0){let $=J[k];$===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&($=P.instanceColor));const ve={};ve.attribute=$,$&&$.data&&(ve.data=$.data),G[k]=ve,L++}r.attributes=G,r.attributesNum=L,r.index=y}function m(){const P=r.newAttributes;for(let U=0,z=P.length;U<z;U++)P[U]=0}function d(P){f(P,0)}function f(P,U){const z=r.newAttributes,y=r.enabledAttributes,G=r.attributeDivisors;z[P]=1,y[P]===0&&(i.enableVertexAttribArray(P),y[P]=1),G[P]!==U&&(i.vertexAttribDivisor(P,U),G[P]=U)}function v(){const P=r.newAttributes,U=r.enabledAttributes;for(let z=0,y=U.length;z<y;z++)U[z]!==P[z]&&(i.disableVertexAttribArray(z),U[z]=0)}function C(P,U,z,y,G,J,L){L===!0?i.vertexAttribIPointer(P,U,z,G,J):i.vertexAttribPointer(P,U,z,y,G,J)}function M(P,U,z,y){m();const G=y.attributes,J=z.getAttributes(),L=U.defaultAttributeValues;for(const ee in J){const k=J[ee];if(k.location>=0){let K=G[ee];if(K===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){const $=K.normalized,ve=K.itemSize,be=e.get(K);if(be===void 0)continue;const X=be.buffer,re=be.type,Me=be.bytesPerElement,Be=re===i.INT||re===i.UNSIGNED_INT||K.gpuType===tl;if(K.isInterleavedBufferAttribute){const pe=K.data,Re=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,At=K.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Te=0;Te<k.locationSize;Te++)f(k.location+Te,pe.meshPerAttribute);P.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Te=0;Te<k.locationSize;Te++)d(k.location+Te);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Te=0;Te<k.locationSize;Te++)C(k.location+Te,ve/k.locationSize,re,$,Re*Me,(At+ve/k.locationSize*Te)*Me,Be)}else{if(K.isInstancedBufferAttribute){for(let pe=0;pe<k.locationSize;pe++)f(k.location+pe,K.meshPerAttribute);P.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let pe=0;pe<k.locationSize;pe++)d(k.location+pe);i.bindBuffer(i.ARRAY_BUFFER,X);for(let pe=0;pe<k.locationSize;pe++)C(k.location+pe,ve/k.locationSize,re,$,ve*Me,ve/k.locationSize*pe*Me,Be)}}else if(L!==void 0){const $=L[ee];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(k.location,$);break;case 3:i.vertexAttrib3fv(k.location,$);break;case 4:i.vertexAttrib4fv(k.location,$);break;default:i.vertexAttrib1fv(k.location,$)}}}}v()}function S(){R();for(const P in n){const U=n[P];for(const z in U){const y=U[z];for(const G in y){const J=y[G];for(const L in J)u(J[L].object),delete J[L];delete y[G]}}delete n[P]}}function B(P){if(n[P.id]===void 0)return;const U=n[P.id];for(const z in U){const y=U[z];for(const G in y){const J=y[G];for(const L in J)u(J[L].object),delete J[L];delete y[G]}}delete n[P.id]}function x(P){for(const U in n){const z=n[U];for(const y in z){const G=z[y];if(G[P.id]===void 0)continue;const J=G[P.id];for(const L in J)u(J[L].object),delete J[L];delete G[P.id]}}}function _(P){for(const U in n){const z=n[U],y=P.isInstancedMesh===!0?P.id:0,G=z[y];if(G!==void 0){for(const J in G){const L=G[J];for(const ee in L)u(L[ee].object),delete L[ee];delete G[J]}delete z[y],Object.keys(z).length===0&&delete n[U]}}}function R(){D(),a=!0,r!==s&&(r=s,l(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:D,dispose:S,releaseStatesOfGeometry:B,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:m,enableAttribute:d,disableUnusedAttributes:v}}function Y0(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let p=0;for(let A=0;A<u;A++)p+=l[A];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function X0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Sn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const _=x===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==nn&&x!==pn&&!_&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(De("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const A=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),B=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:A,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:v,maxVaryings:C,maxFragmentUniforms:M,maxSamples:S,samples:B}}function J0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new xi,o=new Fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const A=h.length!==0||p||n!==0||s;return s=p,n=h.length,A},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,A){const g=h.clippingPlanes,m=h.clipIntersection,d=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!d)r?u(null):l();else{const v=r?0:n,C=v*4;let M=f.clippingState||null;c.value=M,M=u(g,p,C,A);for(let S=0;S!==C;++S)M[S]=t[S];f.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,p,A,g){const m=h!==null?h.length:0;let d=null;if(m!==0){if(d=c.value,g!==!0||d===null){const f=A+m*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<f)&&(d=new Float32Array(f));for(let C=0,M=A;C!==m;++C,M+=4)a.copy(h[C]).applyMatrix4(v,o),a.normal.toArray(d,M),d[M+3]=a.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,d}}class Ml extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:hs});r.uniforms.tEquirect.value=t;const a=new Dt(s,r),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=qt),new zo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Cc=256,q0=3,Z0=20,Xf=256,Jf=16,K0=3,j0=new H,$0=new Le;class oa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zo(1,10,null),this._boxMesh=new Dt(new Zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=j0}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,p=c.autoClearColor,A=c.autoClearDepth,g=c.autoClearStencil,m=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(e.background=c.getClearColor($0));const d=new zo(n,s,u);return d.position.copy(o),d.update(c,e),c.autoClear=h,c.autoClearColor=p,c.autoClearDepth=A,c.autoClearStencil=g,e.background=m,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cc,yf(e))}_fromTexture(e,t){e.mapping===ms||e.mapping===Zs?this._setSize(e.image.length===0?Cc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=bc(e,!1,!1),n=Math.log2(e)-q0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ms||e.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=eA(),this._integrationMaterial=tA());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jf);for(let a=0;a<=n;a++){const o=oa.lodToRoughness(a,n);if(a>n-K0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Xf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nA());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function bc(i,e,t){return new Ml(i,{minFilter:wi,generateMipmaps:e,type:kn,colorSpace:ia,depthBuffer:t})}function or(i,e,t){return new yn({name:i,uniforms:e,vertexShader:Ge.cube_vert,fragmentShader:t,side:Zt,blending:hs,depthTest:!1,depthWrite:!1})}function eA(){return or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xf}u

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
	`)}function tA(){return or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jf}},`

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
	`)}function nA(){return or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Z0}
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
	`)}function yc(){return or("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tc(){return or("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iA(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,A=!1){return p==null?null:A?a(p):r(p)}function r(p){if(p&&p.isTexture){const A=p.mapping;if(A===wa||A===Ea)if(e.has(p)){const g=e.get(p).texture;return o(g,p.mapping)}else{const g=p.image;if(g&&g.height>0){const m=new Ml(g.height);return m.fromEquirectangularTexture(i,p),e.set(p,m),p.addEventListener("dispose",l),o(m.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const A=p.mapping,g=A===wa||A===Ea,m=A===ms||A===Zs;if(g||m){let d=t.get(p);const f=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return n===null&&(n=new oa(i)),d=g?n.fromEquirectangular(p,d):n.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),d.texture;if(d!==void 0)return d.texture;{const v=p.image;return g&&v&&v.height>0||m&&v&&c(v)?(n===null&&(n=new oa(i)),d=g?n.fromEquirectangular(p):n.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),p.addEventListener("dispose",u),d.texture):null}}}return p}function o(p,A){return A===wa?p.mapping=ms:A===Ea&&(p.mapping=Zs),p}function c(p){let A=0;const g=6;for(let m=0;m<g;m++)p[m]!==void 0&&A++;return A===g}function l(p){const A=p.target;A.removeEventListener("dispose",l);const g=e.get(A);g!==void 0&&(e.delete(A),g.dispose())}function u(p){const A=p.target;A.removeEventListener("dispose",u);const g=t.get(A);g!==void 0&&(t.delete(A),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function sA(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Xr("WebGLRenderer: "+n+" extension not supported."),s}}}function rA(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const m=r.get(g);m&&(e.remove(m),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function u(g){const m=g.attributes;for(const d in m)e.update(m[d],i.ARRAY_BUFFER)}function h(g){const m=g.index,d=g.attributes.position;let f=0;if(d===void 0)return;const v=m!==null?m.array.length:d.array.length/3-1,C=d.count>=65535?Ff:da,M=new C(Math.ceil(v/3)*6,1),S=M.array;if(m!==null){const x=m.array;f=m.version;for(let _=0,R=0;_<v;_+=3){const D=x[_+0],P=x[_+1],U=x[_+2];S[R++]=D,S[R++]=P,S[R++]=P,S[R++]=U,S[R++]=U,S[R++]=D}}else{f=d.version;for(let x=0,_=0;x<v;x+=3){const R=x+0,D=x+1,P=x+2;S[_++]=R,S[_++]=D,S[_++]=D,S[_++]=P,S[_++]=P,S[_++]=R}}M.version=f;const B=r.get(g);B&&e.remove(B),r.set(g,M)}function p(g){const m=r.get(g);if(m){const d=g.index;d!==null&&m.version<d.version&&h(g)}else h(g);return r.get(g)}function A(){for(const g in s){const m=s[g].deref();m!==void 0&&c(m)}}return{get:l,update:u,getWireframeAttribute:p,dispose:A}}function aA(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,p){i.drawElements(n,p,r,h*a),t.update(p,n,1)}function l(h,p,A){A!==0&&(i.drawElementsInstanced(n,p,r,h*a,A),t.update(p,n,A))}function u(h,p,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,A);let m=0;for(let d=0;d<A;d++)m+=p[d];t.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function oA(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lA(i,e,t){const n=new WeakMap,s=new rt;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let p=n.get(o);if(p===void 0||p.count!==h){let D=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",D)};var A=D;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],C=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),m===!0&&(M=2),d===!0&&(M=3);let S=o.attributes.position.count*M,B=1;S>e.maxTextureSize&&(B=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const x=new Float32Array(S*B*4*h),_=new Df(x,S,B,h);_.type=pn,_.needsUpdate=!0;const R=M*4;for(let P=0;P<h;P++){const U=f[P],z=v[P],y=C[P],G=S*B*4*P;for(let J=0;J<U.count;J++){const L=J*R;g===!0&&(s.fromBufferAttribute(U,J),x[G+L+0]=s.x,x[G+L+1]=s.y,x[G+L+2]=s.z,x[G+L+3]=0),m===!0&&(s.fromBufferAttribute(z,J),x[G+L+4]=s.x,x[G+L+5]=s.y,x[G+L+6]=s.z,x[G+L+7]=0),d===!0&&(s.fromBufferAttribute(y,J),x[G+L+8]=s.x,x[G+L+9]=s.y,x[G+L+10]=s.z,x[G+L+11]=y.itemSize===4?s.w:1)}}p={count:h,texture:_,size:new Je(S,B)},n.set(o,p),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let d=0;d<l.length;d++)g+=l[d];const m=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function cA(i,e,t,n,s){let r=new WeakMap;function a(l){const u=s.render.frame,h=l.geometry,p=e.get(l,h);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const A=l.skeleton;r.get(A)!==u&&(A.update(),r.set(A,u))}return p}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const fA={[ff]:"LINEAR_TONE_MAPPING",[uf]:"REINHARD_TONE_MAPPING",[df]:"CINEON_TONE_MAPPING",[hf]:"ACES_FILMIC_TONE_MAPPING",[Af]:"AGX_TONE_MAPPING",[gf]:"NEUTRAL_TONE_MAPPING",[pf]:"CUSTOM_TONE_MAPPING"};function uA(i,e,t,n,s,r){const a=new Qn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new rn;u.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new It([0,2,0,0,2,0],2));const h=new th({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Dt(u,h),A=new zf(-1,1,1,-1,0,1);let g=null,m=null,d=!1,f,v=null,C=[],M=!1;this.setSize=function(S,B){a.setSize(S,B),o!==null&&o.setSize(S,B),c!==null&&c.setSize(S,B);for(let x=0;x<C.length;x++){const _=C[x];_.setSize&&_.setSize(S,B)}},this.setEffects=function(S){C=S,M=C.length>0&&C[0].isRenderPass===!0;const B=a.width,x=a.height;C.length>0&&o===null&&(o=new Qn(B,x,{type:kn,depthBuffer:!1,stencilBuffer:!1}),c=new Qn(B,x,{type:kn,depthBuffer:!1,stencilBuffer:!1}));const _=s===!0&&C.some(R=>R.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&l===null&&(l=new Ms(B,x),r===!0&&(l.format=Ei,l.type=xs)),a.dispose(),a.depthTexture=_?l:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let R=0;R<C.length;R++){const D=C[R];D.setSize&&D.setSize(B,x),_&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(S,B){if(d||S.toneMapping===ni&&C.length===0)return!1;if(v=B,B!==null){const x=B.width,_=B.height;(a.width!==x||a.height!==_)&&this.setSize(x,_)}return M===!1&&S.setRenderTarget(a),f=S.toneMapping,S.toneMapping=ni,!0},this.hasRenderPass=function(){return M},this.end=function(S,B){S.toneMapping=f,d=!0;let x=a,_=o;for(let R=0;R<C.length;R++){const D=C[R];D.enabled!==!1&&(D.render(S,_,x,B),D.needsSwap!==!1&&(x=_,_=_===o?c:o))}if(g!==S.outputColorSpace||m!==S.toneMapping){g=S.outputColorSpace,m=S.toneMapping,h.defines={},Xe.getTransfer(g)===nt&&(h.defines.SRGB_TRANSFER="");const R=fA[m];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(v),S.render(p,A),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const qf=new kt,Zf=new Ms(1,1),Kf=new Of(1),jf=new Df,$f=new Id,eu=new Qf,Ic=[],Dc=[],Rc=new Float32Array(16),Pc=new Float32Array(9),Fc=new Float32Array(4);function Ss(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ic[s];if(r===void 0&&(r=new Float32Array(s),Ic[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function St(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pa(i,e){let t=Dc[e];t===void 0&&(t=new Int32Array(e),Dc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dA(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function pA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function AA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function gA(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(St(t,n))return;Fc.set(n),i.uniformMatrix2fv(this.addr,!1,Fc),Bt(t,n)}}function mA(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(St(t,n))return;Pc.set(n),i.uniformMatrix3fv(this.addr,!1,Pc),Bt(t,n)}}function xA(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(St(t,n))return;Rc.set(n),i.uniformMatrix4fv(this.addr,!1,Rc),Bt(t,n)}}function MA(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function wA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function EA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function _A(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function SA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function BA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function CA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Aa(i){return i.version===0&&(i.compareFunction=Cf,i.needsUpdate=!0),i}function bA(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Aa(Zf):r=qf,t.setTexture2D(e||r,s)}function yA(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$f,s)}function TA(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Aa(Kf):r=eu,t.setTextureCube(e||r,s)}function IA(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jf,s)}function DA(i){switch(i){case 5126:return dA;case 35664:return hA;case 35665:return pA;case 35666:return AA;case 35674:return gA;case 35675:return mA;case 35676:return xA;case 5124:case 35670:return MA;case 35667:case 35671:return vA;case 35668:case 35672:return wA;case 35669:case 35673:return EA;case 5125:return _A;case 36294:return SA;case 36295:return BA;case 36296:return CA;case 35678:case 36198:case 36298:case 36306:case 35682:return bA;case 35679:case 36299:case 36307:return yA;case 35680:case 36300:case 36308:case 36293:return TA;case 36289:case 36303:case 36311:case 36292:return IA}}function RA(i,e){i.uniform1fv(this.addr,e)}function PA(i,e){const t=Ss(e,this.size,2);i.uniform2fv(this.addr,t)}function FA(i,e){const t=Ss(e,this.size,3);i.uniform3fv(this.addr,t)}function UA(i,e){const t=Ss(e,this.size,4);i.uniform4fv(this.addr,t)}function LA(i,e){const t=Ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function NA(i,e){const t=Ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function QA(i,e){const t=Ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function OA(i,e){i.uniform1iv(this.addr,e)}function HA(i,e){i.uniform2iv(this.addr,e)}function GA(i,e){i.uniform3iv(this.addr,e)}function kA(i,e){i.uniform4iv(this.addr,e)}function VA(i,e){i.uniform1uiv(this.addr,e)}function zA(i,e){i.uniform2uiv(this.addr,e)}function WA(i,e){i.uniform3uiv(this.addr,e)}function YA(i,e){i.uniform4uiv(this.addr,e)}function XA(i,e,t){const n=this.cache,s=e.length,r=pa(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Aa(Zf):a=qf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function JA(i,e,t){const n=this.cache,s=e.length,r=pa(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$f,r[a])}function qA(i,e,t){const n=this.cache,s=e.length,r=pa(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Aa(Kf):a=eu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ZA(i,e,t){const n=this.cache,s=e.length,r=pa(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jf,r[a])}function KA(i){switch(i){case 5126:return RA;case 35664:return PA;case 35665:return FA;case 35666:return UA;case 35674:return LA;case 35675:return NA;case 35676:return QA;case 5124:case 35670:return OA;case 35667:case 35671:return HA;case 35668:case 35672:return GA;case 35669:case 35673:return kA;case 5125:return VA;case 36294:return zA;case 36295:return WA;case 36296:return YA;case 35678:case 36198:case 36298:case 36306:case 35682:return XA;case 35679:case 36299:case 36307:return JA;case 35680:case 36300:case 36308:case 36293:return qA;case 36289:case 36303:case 36311:case 36292:return ZA}}class jA{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=DA(t.type)}}class $A{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=KA(t.type)}}class eg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Ja=/(\w+)(\])?(\[|\.)?/g;function Uc(i,e){i.seq.push(e),i.map[e.id]=e}function tg(i,e,t){const n=i.name,s=n.length;for(Ja.lastIndex=0;;){const r=Ja.exec(n),a=Ja.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Uc(t,l===void 0?new jA(o,i,e):new $A(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new eg(o),Uc(t,h)),t=h}}}class Jr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);tg(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Lc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ng=37297;let ig=0;function sg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Nc=new Fe;function rg(i){Xe._getMatrix(Nc,Xe.workingColorSpace,i);const e=`mat3( ${Nc.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case sa:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+sg(i.getShaderSource(e),o)}else return r}function ag(i,e){const t=rg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const og={[ff]:"Linear",[uf]:"Reinhard",[df]:"Cineon",[hf]:"ACESFilmic",[Af]:"AgX",[gf]:"Neutral",[pf]:"Custom"};function lg(i,e){const t=og[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Qr=new H;function cg(){Xe.getLuminanceCoefficients(Qr);const i=Qr.x.toFixed(4),e=Qr.y.toFixed(4),t=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function ug(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Os(i){return i!==""}function Oc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wo(i){return i.replace(hg,pg)}function pg(i,e){const t=Ge[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wo(t)}const Ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(i){return i.replace(Ag,gg)}function gg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const mg={[Vs]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function xg(i){return mg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Mg={[Zs]:"ENVMAP_MODE_REFRACTION"};function vg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const wg={[el]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};function Eg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wg[i.combine]||"ENVMAP_BLENDING_NONE"}function _g(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=xg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=vg(t),h=Eg(t),p=fg(t),A=ug(r),g=s.createProgram();let m,d,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Os).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Os).join(`
`),d.length>0&&(d+=`
`)):(m=[kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),d=[kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?Ge.tonemapping_pars_fragment:"",t.toneMapping!==ni?lg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,ag("linearToOutputTexel",t.outputColorSpace),cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),a=Wo(a),a=Oc(a,t),a=Hc(a,t),o=Wo(o),o=Oc(o,t),o=Hc(o,t),a=Gc(a),o=Gc(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=f+m+a,C=f+d+o,M=Lc(s,s.VERTEX_SHADER,v),S=Lc(s,s.FRAGMENT_SHADER,C);s.attachShader(g,M),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function B(D){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(S)||"",y=P.trim(),G=U.trim(),J=z.trim();let L=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,S);else{const k=Qc(s,M,"vertex"),K=Qc(s,S,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+y+`
`+k+`
`+K)}else y!==""?De("WebGLProgram: Program Info Log:",y):(G===""||J==="")&&(ee=!1);ee&&(D.diagnostics={runnable:L,programLog:y,vertexShader:{log:G,prefix:m},fragmentShader:{log:J,prefix:d}})}s.deleteShader(M),s.deleteShader(S),x=new Jr(s,g),_=dg(s,g)}let x;this.getUniforms=function(){return x===void 0&&B(this),x};let _;this.getAttributes=function(){return _===void 0&&B(this),_};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,ng)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ig++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=S,this}let Sg=0;class Bg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Cg(e),t.set(e,n)),n}}class Cg{constructor(e){this.id=Sg++,this.code=e,this.usedTimes=0}}function bg(i){return i===Xi||i===ta||i===na}function yg(i,e,t,n,s,r){const a=new Rf,o=new Bg,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,_,R,D,P,U){const z=D.fog,y=P.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||G,J),ee=p[x.type];let k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&De("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));const K=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,$=K!==void 0?K.length:0;let ve=0;y.morphAttributes.position!==void 0&&(ve=1),y.morphAttributes.normal!==void 0&&(ve=2),y.morphAttributes.color!==void 0&&(ve=3);let be,X,re,Me;if(ee){const Ae=Fn[ee];be=Ae.vertexShader,X=Ae.fragmentShader}else{be=x.vertexShader,X=x.fragmentShader;const Ae=o.getVertexShaderStage(x),tt=o.getFragmentShaderStage(x);o.update(x,Ae,tt),re=Ae.id,Me=tt.id}const Be=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Re=P.isInstancedMesh===!0,At=P.isBatchedMesh===!0,Te=!!x.map,Ze=!!x.matcap,et=!!L,Oe=et&&L.isPMREMTexture===!0,Mt=!!x.aoMap,xt=!!x.lightMap,Rt=!!x.bumpMap&&x.wireframe===!1,ct=!!x.normalMap,In=!!x.displacementMap,Ct=!!x.emissiveMap,an=!!x.metalnessMap,on=!!x.roughnessMap,ln=x.anisotropy>0,F=x.clearcoat>0,cn=x.diffuseRoughness>0,ft=x.dispersion>0,ut=x.retroreflectivity>0,he=x.iridescence>0,_t=x.sheen>0,Ie=x.transmission>0,Pe=ln&&!!x.anisotropyMap,b=F&&!!x.clearcoatMap,w=F&&!!x.clearcoatNormalMap,Q=F&&!!x.clearcoatRoughnessMap,te=cn&&!!x.diffuseRoughnessMap,j=he&&!!x.iridescenceMap,ae=he&&!!x.iridescenceThicknessMap,ue=_t&&!!x.sheenColorMap,Y=_t&&!!x.sheenRoughnessMap,q=!!x.specularMap,le=!!x.specularColorMap,T=!!x.specularIntensityMap,Z=Ie&&!!x.transmissionMap,W=Ie&&!!x.thicknessMap,ce=!!x.gradientMap,se=!!x.alphaMap,oe=x.alphaTest>0,Ce=!!x.alphaHash,He=!!x.extensions;let ne=ni;x.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(ne=i.toneMapping);const ye=Oe?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Ne={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:be,fragmentShader:X,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:Me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:At,batchingColor:At&&P._colorsTexture!==null,instancing:Re,instancingColor:Re&&P.instanceColor!==null,instancingMorph:Re&&P.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Te,matcap:Ze,envMap:et,envMapMode:et&&L.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?ye.length-1:null,envMapSize:Oe?ye[0].width:null,aoMap:Mt,lightMap:xt,bumpMap:Rt,normalMap:ct,displacementMap:In,emissiveMap:Ct,normalMapObjectSpace:ct&&x.normalMapType===ju,normalMapTangentSpace:ct&&x.normalMapType===Go,packedNormalMap:ct&&x.normalMapType===Go&&bg(x.normalMap.format),metalnessMap:an,roughnessMap:on,anisotropy:ln,anisotropyMap:Pe,clearcoat:F,clearcoatMap:b,clearcoatNormalMap:w,clearcoatRoughnessMap:Q,diffuseRoughness:cn,diffuseRoughnessMap:te,dispersion:ft,retroreflection:ut,iridescence:he,iridescenceMap:j,iridescenceThicknessMap:ae,sheen:_t,sheenColorMap:ue,sheenRoughnessMap:Y,specularMap:q,specularColorMap:le,specularIntensityMap:T,transmission:Ie,transmissionMap:Z,thicknessMap:W,gradientMap:ce,opaque:x.transparent===!1&&x.blending===ps&&x.alphaToCoverage===!1,alphaMap:se,alphaTest:oe,alphaHash:Ce,combine:x.combine,mapUv:Te&&A(x.map.channel),aoMapUv:Mt&&A(x.aoMap.channel),lightMapUv:xt&&A(x.lightMap.channel),bumpMapUv:Rt&&A(x.bumpMap.channel),normalMapUv:ct&&A(x.normalMap.channel),displacementMapUv:In&&A(x.displacementMap.channel),emissiveMapUv:Ct&&A(x.emissiveMap.channel),metalnessMapUv:an&&A(x.metalnessMap.channel),roughnessMapUv:on&&A(x.roughnessMap.channel),anisotropyMapUv:Pe&&A(x.anisotropyMap.channel),clearcoatMapUv:b&&A(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&A(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&A(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&A(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&A(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&A(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&A(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&A(x.sheenRoughnessMap.channel),specularMapUv:q&&A(x.specularMap.channel),specularColorMapUv:le&&A(x.specularColorMap.channel),specularIntensityMapUv:T&&A(x.specularIntensityMap.channel),transmissionMapUv:Z&&A(x.transmissionMap.channel),thicknessMapUv:W&&A(x.thicknessMap.channel),alphaMapUv:se&&A(x.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ct||ln),vertexNormals:!!y.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!y.attributes.uv&&(Te||se),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||y.attributes.normal===void 0&&ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ve,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:U.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Te&&x.map.isVideoTexture===!0&&Xe.getTransfer(x.map.colorSpace)===nt,decodeVideoTextureEmissive:Ct&&x.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(x.emissiveMap.colorSpace)===nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ln,flipSided:x.side===Zt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:He&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&x.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function m(x){const _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)_.push(R),_.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(d(_,x),f(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function d(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function f(x,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const _=p[x.type];let R;if(_){const D=Fn[_];R=jd.clone(D.uniforms)}else R=x.uniforms;return R}function C(x,_){let R=u.get(_);return R!==void 0?++R.usedTimes:(R=new _g(i,_,x,s),l.push(R),u.set(_,R)),R}function M(x){if(--x.usedTimes===0){const _=l.indexOf(x);l[_]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function B(){o.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:C,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:B}}function Tg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ig(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Vc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p){let A=0;return p.isInstancedMesh&&(A+=2),p.isSkinnedMesh&&(A+=1),A}function o(p,A,g,m,d,f){let v=i[e];return v===void 0?(v={id:p.id,object:p,geometry:A,material:g,materialVariant:a(p),groupOrder:m,renderOrder:p.renderOrder,z:d,group:f},i[e]=v):(v.id=p.id,v.object=p,v.geometry=A,v.material=g,v.materialVariant=a(p),v.groupOrder=m,v.renderOrder=p.renderOrder,v.z=d,v.group=f),e++,v}function c(p,A,g,m,d,f,v){v.reversedDepth===!0&&(d=-d);const C=o(p,A,g,m,d,f);g.transmission>0?n.push(C):g.transparent===!0?s.push(C):t.push(C)}function l(p,A,g,m,d,f){const v=o(p,A,g,m,d,f);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(p,A){t.length>1&&t.sort(p||Ig),n.length>1&&n.sort(A||Vc),s.length>1&&s.sort(A||Vc)}function h(){for(let p=e,A=i.length;p<A;p++){const g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function Dg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new zc,i.set(n,[a])):s>=r.length?(a=new zc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Le};break;case"SpotLight":t={position:new H,direction:new H,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Pg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Fg=0;function Ug(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lg(i){const e=new Rg,t=Pg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);const s=new H,r=new ke,a=new ke;function o(l){let u=0,h=0,p=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let A=0,g=0,m=0,d=0,f=0,v=0,C=0,M=0,S=0,B=0,x=0,_=0,R=0,D=0;l.sort(Ug);for(let U=0,z=l.length;U<z;U++){const y=l[U],G=y.color,J=y.intensity,L=y.distance;let ee=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Xi?ee=y.shadow.map.texture:ee=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)u+=G.r*J,h+=G.g*J,p+=G.b*J;else if(y.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(y.sh.coefficients[k],J);D++}else if(y.isSunLight){const k=e.get(y);if(k.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const K=y.shadow,$=t.get(y);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=$,n.sunShadowMap[g]=ee;const ve=K.getViewportCount();for(let be=0;be<ve;be++)n.sunShadowMatrix[m+be]=K.getMatrix(be),n.sunShadowCascade[m+be]=K._cascadeData[be];m+=ve,g++}n.sun[A]=k,A++}else if(y.isDirectionalLight){const k=e.get(y);if(k.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const K=y.shadow,$=t.get(y);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=ee,n.directionalShadowMatrix[d]=y.shadow.matrix,S++}n.directional[d]=k,d++}else if(y.isSpotLight){const k=e.get(y);k.position.setFromMatrixPosition(y.matrixWorld),k.color.copy(G).multiplyScalar(J),k.distance=L,k.coneCos=Math.cos(y.angle),k.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),k.decay=y.decay,n.spot[v]=k;const K=y.shadow;if(y.map&&(n.spotLightMap[_]=y.map,_++,K.updateMatrices(y),y.castShadow&&R++),n.spotLightMatrix[v]=K.matrix,y.castShadow){const $=t.get(y);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=ee,x++}v++}else if(y.isRectAreaLight){const k=e.get(y);k.color.copy(G).multiplyScalar(J),k.halfWidth.set(y.width*.5,0,0),k.halfHeight.set(0,y.height*.5,0),n.rectArea[C]=k,C++}else if(y.isPointLight){const k=e.get(y);if(k.color.copy(y.color).multiplyScalar(y.intensity),k.distance=y.distance,k.decay=y.decay,y.castShadow){const K=y.shadow,$=t.get(y);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,$.shadowCameraNear=K.camera.near,$.shadowCameraFar=K.camera.far,n.pointShadow[f]=$,n.pointShadowMap[f]=ee,n.pointShadowMatrix[f]=y.shadow.matrix,B++}n.point[f]=k,f++}else if(y.isHemisphereLight){const k=e.get(y);k.skyColor.copy(y.color).multiplyScalar(J),k.groundColor.copy(y.groundColor).multiplyScalar(J),n.hemi[M]=k,M++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;const P=n.hash;(P.sunLength!==A||P.directionalLength!==d||P.pointLength!==f||P.spotLength!==v||P.rectAreaLength!==C||P.hemiLength!==M||P.numSunShadows!==g||P.numDirectionalShadows!==S||P.numPointShadows!==B||P.numSpotShadows!==x||P.numSpotMaps!==_||P.numLightProbes!==D)&&(n.sun.length=A,n.directional.length=d,n.spot.length=v,n.rectArea.length=C,n.point.length=f,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=B,n.pointShadowMap.length=B,n.pointShadowMatrix.length=B,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=D,P.sunLength=A,P.directionalLength=d,P.pointLength=f,P.spotLength=v,P.rectAreaLength=C,P.hemiLength=M,P.numSunShadows=g,P.numDirectionalShadows=S,P.numPointShadows=B,P.numSpotShadows=x,P.numSpotMaps=_,P.numLightProbes=D,n.version=Fg++)}function c(l,u){let h=0,p=0,A=0,g=0,m=0,d=0;const f=u.matrixWorldInverse;for(let v=0,C=l.length;v<C;v++){const M=l[v];if(M.isSunLight){const S=n.sun[h];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(f),h++}else if(M.isDirectionalLight){const S=n.directional[p];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),p++}else if(M.isSpotLight){const S=n.spot[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),g++}else if(M.isRectAreaLight){const S=n.rectArea[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const S=n.point[A];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),A++}else if(M.isHemisphereLight){const S=n.hemi[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(f),d++}}}return{setup:o,setupView:c,state:n}}function Wc(i){const e=new Lg(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,p)=>h.priority-p.priority||h.id-p.id)}function l(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ng(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Wc(i),e.set(s,[o])):r>=a.length?(o=new Wc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Og=`uniform sampler2D shadow_pass;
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
}`,Hg=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Gg=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Yc=new ke,Ps=new H,qa=new H;function kg(i,e,t){let n=new er;const s=new Je,r=new Je,a=new rt,o=new nh,c=new ih,l={},u=t.maxTextureSize,h={[Yi]:Zt,[Zt]:Yi,[Ln]:Ln},p=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Qg,fragmentShader:Og}),A=p.clone();A.defines.HORIZONTAL_PASS=1;const g=new rn;g.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Dt(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let f=this.type;this.render=function(B,x,_){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||B.length===0)return;this.type===yu&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);const R=i.getRenderTarget(),D=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(hs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=f!==this.type;z&&x.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(G=>G.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,G=B.length;y<G;y++){const J=B[y],L=J.shadow;if(L===void 0){De("WebGLShadowMap:",J,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const ee=L.getFrameExtents();s.multiply(ee),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,L.mapSize.y=r.y));const k=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=k,L.map===null||z===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Qs){if(J.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Qn(s.x,s.y,{format:Xi,type:kn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),L.map.texture.name=J.name+".shadowMap",L.map.depthTexture=new Ms(s.x,s.y,pn),L.map.depthTexture.name=J.name+".shadowMapDepth",L.map.depthTexture.format=bi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Lt,L.map.depthTexture.magFilter=Lt}else J.isPointLight?(L.map=new Ml(s.x),L.map.depthTexture=new Of(s.x,Gn)):(L.map=new Qn(s.x,s.y),L.map.depthTexture=new Ms(s.x,s.y,Gn)),L.map.depthTexture.name=J.name+".shadowMap",L.map.depthTexture.format=bi,this.type===Vs?(L.map.depthTexture.compareFunction=k?Bf:Sf,L.map.depthTexture.minFilter=qt,L.map.depthTexture.magFilter=qt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Lt,L.map.depthTexture.magFilter=Lt);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);const K=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();J.isPointLight!==!0&&L.updateMatrices(J,_);const $=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:_.layers;for(let ve=0;ve<K;ve++){const be=L.getCamera(ve);if(J.isPointLight){const X=L.camera,re=L.matrix,Me=J.distance||X.far;Me!==X.far&&(X.far=Me,X.updateProjectionMatrix()),Ps.setFromMatrixPosition(J.matrixWorld),X.position.copy(Ps),qa.copy(X.position),qa.add(Hg[ve]),X.up.copy(Gg[ve]),X.lookAt(qa),X.updateMatrixWorld(),re.makeTranslation(-Ps.x,-Ps.y,-Ps.z),Yc.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Yc,X.coordinateSystem,X.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(L.map),i.clear());const X=L.getViewport(ve);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),U.viewport(a)}n=L.getFrustum(ve),M(x,_,be,J,$,this.type)}L.isPointLightShadow!==!0&&this.type===Qs&&v(L,_),L.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(R,D,P)};function v(B,x){const _=e.update(m);p.defines.VSM_SAMPLES!==B.blurSamples&&(p.defines.VSM_SAMPLES=B.blurSamples,A.defines.VSM_SAMPLES=B.blurSamples,p.needsUpdate=!0,A.needsUpdate=!0),B.mapPass===null?B.mapPass=new Qn(s.x,s.y,{format:Xi,type:kn}):(B.mapPass.width!==B.map.width||B.mapPass.height!==B.map.height)&&B.mapPass.setSize(B.map.width,B.map.height),p.uniforms.shadow_pass.value=B.map.depthTexture,p.uniforms.resolution.value.set(B.map.width,B.map.height),p.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(x,null,_,p,m,null),A.uniforms.shadow_pass.value=B.mapPass.texture,A.uniforms.resolution.value.set(B.map.width,B.map.height),A.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(x,null,_,A,m,null)}function C(B,x,_,R){let D=null;const P=_.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(P!==void 0)D=P;else if(D=_.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=D.uuid,z=x.uuid;let y=l[U];y===void 0&&(y={},l[U]=y);let G=y[z];G===void 0&&(G=D.clone(),y[z]=G,x.addEventListener("dispose",S)),D=G}if(D.visible=x.visible,D.wireframe=x.wireframe,R===Qs?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:h[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,_.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const U=i.properties.get(D);U.light=_}return D}function M(B,x,_,R,D,P){if(B.visible===!1)return;if(B.layers.test(D)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&P===Qs)&&(!B.frustumCulled||B.intersectsFrustum(n))){B.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,B.matrixWorld);const y=e.update(B),G=B.material;if(Array.isArray(G)){const J=y.groups;for(let L=0,ee=J.length;L<ee;L++){const k=J[L],K=G[k.materialIndex];if(K&&K.visible){const $=C(B,K,R,P);B.onBeforeShadow(i,B,x,_,y,$,k),i.renderBufferDirect(_,null,y,$,B,k),B.onAfterShadow(i,B,x,_,y,$,k)}}}else if(G.visible){const J=C(B,G,R,P);B.onBeforeShadow(i,B,x,_,y,J,null),i.renderBufferDirect(_,null,y,J,B,null),B.onAfterShadow(i,B,x,_,y,J,null)}}const z=B.children;for(let y=0,G=z.length;y<G;y++)M(z[y],x,_,R,D,P)}function S(B){B.target.removeEventListener("dispose",S);for(const _ in l){const R=l[_],D=B.target.uuid;D in R&&(R[D].dispose(),delete R[D])}}}function Vg(i,e){function t(){let T=!1;const Z=new rt;let W=null;const ce=new rt(0,0,0,0);return{setMask:function(se){W!==se&&!T&&(i.colorMask(se,se,se,se),W=se)},setLocked:function(se){T=se},setClear:function(se,oe,Ce,He,ne){ne===!0&&(se*=He,oe*=He,Ce*=He),Z.set(se,oe,Ce,He),ce.equals(Z)===!1&&(i.clearColor(se,oe,Ce,He),ce.copy(Z))},reset:function(){T=!1,W=null,ce.set(-1,0,0,0)}}}function n(){let T=!1,Z=!1,W=null,ce=null,se=null;return{setReversed:function(oe){if(Z!==oe){const Ce=e.get("EXT_clip_control");oe?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),Z=oe;const He=se;se=null,this.setClear(He)}},getReversed:function(){return Z},setTest:function(oe){oe?pe(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(oe){W!==oe&&!T&&(i.depthMask(oe),W=oe)},setFunc:function(oe){if(Z&&(oe=cd[oe]),ce!==oe){switch(oe){case no:i.depthFunc(i.NEVER);break;case io:i.depthFunc(i.ALWAYS);break;case so:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case ro:i.depthFunc(i.EQUAL);break;case ao:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=oe}},setLocked:function(oe){T=oe},setClear:function(oe){se!==oe&&(se=oe,Z&&(oe=1-oe),i.clearDepth(oe))},reset:function(){T=!1,W=null,ce=null,se=null,Z=!1}}}function s(){let T=!1,Z=null,W=null,ce=null,se=null,oe=null,Ce=null,He=null,ne=null;return{setTest:function(ye){T||(ye?pe(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(ye){Z!==ye&&!T&&(i.stencilMask(ye),Z=ye)},setFunc:function(ye,Ne,Ae){(W!==ye||ce!==Ne||se!==Ae)&&(i.stencilFunc(ye,Ne,Ae),W=ye,ce=Ne,se=Ae)},setOp:function(ye,Ne,Ae){(oe!==ye||Ce!==Ne||He!==Ae)&&(i.stencilOp(ye,Ne,Ae),oe=ye,Ce=Ne,He=Ae)},setLocked:function(ye){T=ye},setClear:function(ye){ne!==ye&&(i.clearStencil(ye),ne=ye)},reset:function(){T=!1,Z=null,W=null,ce=null,se=null,oe=null,Ce=null,He=null,ne=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let u={},h={},p={},A=new WeakMap,g=[],m=null,d=!1,f=null,v=null,C=null,M=null,S=null,B=null,x=null,_=new Le(0,0,0),R=0,D=!1,P=null,U=null,z=null,y=null,G=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,ee=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(k)[1]),L=ee>=1):k.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),L=ee>=2);let K=null,$={};const ve=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),X=new rt().fromArray(ve),re=new rt().fromArray(be);function Me(T,Z,W,ce){const se=new Uint8Array(4),oe=i.createTexture();i.bindTexture(T,oe),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<W;Ce++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(Z+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return oe}const Be={};Be[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(qs),Rt(!1),ct(kl),pe(i.CULL_FACE),Mt(hs);function pe(T){u[T]!==!0&&(i.enable(T),u[T]=!0)}function Re(T){u[T]!==!1&&(i.disable(T),u[T]=!1)}function At(T,Z){return p[T]!==Z?(i.bindFramebuffer(T,Z),p[T]=Z,T===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Z),T===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function Te(T,Z){let W=g,ce=!1;if(T){W=A.get(Z),W===void 0&&(W=[],A.set(Z,W));const se=T.textures;if(W.length!==se.length||W[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ce=se.length;oe<Ce;oe++)W[oe]=i.COLOR_ATTACHMENT0+oe;W.length=se.length,ce=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,ce=!0);ce&&i.drawBuffers(W)}function Ze(T){return m!==T?(i.useProgram(T),m=T,!0):!1}const et={[us]:i.FUNC_ADD,[Iu]:i.FUNC_SUBTRACT,[Du]:i.FUNC_REVERSE_SUBTRACT};et[Ru]=i.MIN,et[Pu]=i.MAX;const Oe={[Fu]:i.ZERO,[Uu]:i.ONE,[Lu]:i.SRC_COLOR,[lf]:i.SRC_ALPHA,[ku]:i.SRC_ALPHA_SATURATE,[Hu]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[Nu]:i.ONE_MINUS_SRC_COLOR,[cf]:i.ONE_MINUS_SRC_ALPHA,[Gu]:i.ONE_MINUS_DST_COLOR,[Ou]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[zu]:i.ONE_MINUS_CONSTANT_COLOR,[Wu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(T,Z,W,ce,se,oe,Ce,He,ne,ye){if(T===hs){d===!0&&(Re(i.BLEND),d=!1);return}if(d===!1&&(pe(i.BLEND),d=!0),T!==Tu){if(T!==f||ye!==D){if((v!==us||S!==us)&&(i.blendEquation(i.FUNC_ADD),v=us,S=us),ye)switch(T){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFunc(i.ONE,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",T);break}else switch(T){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vl:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",T);break}C=null,M=null,B=null,x=null,_.set(0,0,0),R=0,f=T,D=ye}return}se=se||Z,oe=oe||W,Ce=Ce||ce,(Z!==v||se!==S)&&(i.blendEquationSeparate(et[Z],et[se]),v=Z,S=se),(W!==C||ce!==M||oe!==B||Ce!==x)&&(i.blendFuncSeparate(Oe[W],Oe[ce],Oe[oe],Oe[Ce]),C=W,M=ce,B=oe,x=Ce),(He.equals(_)===!1||ne!==R)&&(i.blendColor(He.r,He.g,He.b,ne),_.copy(He),R=ne),f=T,D=!1}function xt(T,Z){T.side===Ln?Re(i.CULL_FACE):pe(i.CULL_FACE);let W=T.side===Zt;Z&&(W=!W),Rt(W),T.blending===ps&&T.transparent===!1?Mt(hs):Mt(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);const ce=T.stencilWrite;o.setTest(ce),ce&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Ct(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(T){P!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),P=T)}function ct(T){T!==Cu?(pe(i.CULL_FACE),T!==U&&(T===kl?i.cullFace(i.BACK):T===bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),U=T}function In(T){T!==z&&(L&&i.lineWidth(T),z=T)}function Ct(T,Z,W){T?(pe(i.POLYGON_OFFSET_FILL),(y!==Z||G!==W)&&(y=Z,G=W,a.getReversed()&&(Z=-Z,W=-W),i.polygonOffset(Z,W))):Re(i.POLYGON_OFFSET_FILL)}function an(T){T?pe(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function on(T){T===void 0&&(T=i.TEXTURE0+J-1),K!==T&&(i.activeTexture(T),K=T)}function ln(T,Z,W){W===void 0&&(K===null?W=i.TEXTURE0+J-1:W=K);let ce=$[W];ce===void 0&&(ce={type:void 0,texture:void 0},$[W]=ce),(ce.type!==T||ce.texture!==Z)&&(K!==W&&(i.activeTexture(W),K=W),i.bindTexture(T,Z||Be[T]),ce.type=T,ce.texture=Z)}function F(){const T=$[K];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function cn(){try{i.compressedTexImage2D(...arguments)}catch(T){$e("WebGLState:",T)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(T){$e("WebGLState:",T)}}function ut(){try{i.texSubImage2D(...arguments)}catch(T){$e("WebGLState:",T)}}function he(){try{i.texSubImage3D(...arguments)}catch(T){$e("WebGLState:",T)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(T){$e("WebGLState:",T)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(T){$e("WebGLState:",T)}}function Pe(){try{i.texStorage2D(...arguments)}catch(T){$e("WebGLState:",T)}}function b(){try{i.texStorage3D(...arguments)}catch(T){$e("WebGLState:",T)}}function w(){try{i.texImage2D(...arguments)}catch(T){$e("WebGLState:",T)}}function Q(){try{i.texImage3D(...arguments)}catch(T){$e("WebGLState:",T)}}function te(T){return h[T]!==void 0?h[T]:i.getParameter(T)}function j(T,Z){h[T]!==Z&&(i.pixelStorei(T,Z),h[T]=Z)}function ae(T){X.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),X.copy(T))}function ue(T){re.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),re.copy(T))}function Y(T,Z){let W=l.get(Z);W===void 0&&(W=new WeakMap,l.set(Z,W));let ce=W.get(T);ce===void 0&&(ce=i.getUniformBlockIndex(Z,T.name),i.uniformBlockBinding(Z,ce,ce),W.set(T,ce))}function q(T,Z,W){const se=l.get(Z).get(T);c[se]!==W&&(i.bindBufferBase(i.UNIFORM_BUFFER,se,W),c[se]=W)}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,$={},p={},c={},A=new WeakMap,g=[],m=null,d=!1,f=null,v=null,C=null,M=null,S=null,B=null,x=null,_=new Le(0,0,0),R=0,D=!1,P=null,U=null,z=null,y=null,G=null,X.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Re,bindFramebuffer:At,drawBuffers:Te,useProgram:Ze,setBlending:Mt,setMaterial:xt,setFlipSided:Rt,setCullFace:ct,setLineWidth:In,setPolygonOffset:Ct,setScissorTest:an,activeTexture:on,bindTexture:ln,unbindTexture:F,compressedTexImage2D:cn,compressedTexImage3D:ft,texImage2D:w,texImage3D:Q,pixelStorei:j,getParameter:te,updateUBOMapping:Y,uniformBlockBinding:q,texStorage2D:Pe,texStorage3D:b,texSubImage2D:ut,texSubImage3D:he,compressedTexSubImage2D:_t,compressedTexSubImage3D:Ie,scissor:ae,viewport:ue,reset:le}}function zg(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,u=new WeakMap,h=new Set;let p;const A=new WeakMap,g=new Set,m=new FinalizationRegistry(b=>g.delete(b));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,w){return d?new OffscreenCanvas(b,w):ra("canvas")}function v(b,w,Q){let te=1;const j=Pe(b);if((j.width>Q||j.height>Q)&&(te=Q/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const ae=Math.floor(te*j.width),ue=Math.floor(te*j.height);p===void 0&&(p=f(ae,ue));const Y=w?f(ae,ue):p;return Y.width=ae,Y.height=ue,Y.getContext("2d").drawImage(b,0,0,ae,ue),De("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ae+"x"+ue+")."),Y}else return"data"in b&&De("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),b;return b}function C(b){return b.generateMipmaps}function M(b){i.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function B(b,w,Q,te,j,ae=!1){if(b!==null){if(i[b]!==void 0)return i[b];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ue;te&&(ue=e.get("EXT_texture_norm16"),ue||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=w;if(w===i.RED&&(Q===i.FLOAT&&(Y=i.R32F),Q===i.HALF_FLOAT&&(Y=i.R16F),Q===i.UNSIGNED_BYTE&&(Y=i.R8),Q===i.UNSIGNED_SHORT&&ue&&(Y=ue.R16_EXT),Q===i.SHORT&&ue&&(Y=ue.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(Y=i.R8UI),Q===i.UNSIGNED_SHORT&&(Y=i.R16UI),Q===i.UNSIGNED_INT&&(Y=i.R32UI),Q===i.BYTE&&(Y=i.R8I),Q===i.SHORT&&(Y=i.R16I),Q===i.INT&&(Y=i.R32I)),w===i.RG&&(Q===i.FLOAT&&(Y=i.RG32F),Q===i.HALF_FLOAT&&(Y=i.RG16F),Q===i.UNSIGNED_BYTE&&(Y=i.RG8),Q===i.UNSIGNED_SHORT&&ue&&(Y=ue.RG16_EXT),Q===i.SHORT&&ue&&(Y=ue.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(Y=i.RG8UI),Q===i.UNSIGNED_SHORT&&(Y=i.RG16UI),Q===i.UNSIGNED_INT&&(Y=i.RG32UI),Q===i.BYTE&&(Y=i.RG8I),Q===i.SHORT&&(Y=i.RG16I),Q===i.INT&&(Y=i.RG32I)),w===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),Q===i.UNSIGNED_INT&&(Y=i.RGB32UI),Q===i.BYTE&&(Y=i.RGB8I),Q===i.SHORT&&(Y=i.RGB16I),Q===i.INT&&(Y=i.RGB32I)),w===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),Q===i.UNSIGNED_INT&&(Y=i.RGBA32UI),Q===i.BYTE&&(Y=i.RGBA8I),Q===i.SHORT&&(Y=i.RGBA16I),Q===i.INT&&(Y=i.RGBA32I)),w===i.RGB&&(Q===i.UNSIGNED_SHORT&&ue&&(Y=ue.RGB16_EXT),Q===i.SHORT&&ue&&(Y=ue.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),w===i.RGBA){const q=ae?sa:Xe.getTransfer(j);Q===i.FLOAT&&(Y=i.RGBA32F),Q===i.HALF_FLOAT&&(Y=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(Y=q===nt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&ue&&(Y=ue.RGBA16_EXT),Q===i.SHORT&&ue&&(Y=ue.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(b,w){let Q;return b?w===null||w===Gn||w===xs?Q=i.DEPTH24_STENCIL8:w===pn?Q=i.DEPTH32F_STENCIL8:w===Ks&&(Q=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gn||w===xs?Q=i.DEPTH_COMPONENT24:w===pn?Q=i.DEPTH_COMPONENT32F:w===Ks&&(Q=i.DEPTH_COMPONENT16),Q}function _(b,w){return C(b)===!0||b.isFramebufferTexture&&b.minFilter!==Lt&&b.minFilter!==qt?Math.log2(Math.max(w.width,w.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?w.mipmaps.length:1}function R(b){const w=new WeakRef(b);n.get(b).__ref=w,g.add(w),m.register(b,w,w)}function D(b){const w=n.get(b).__ref;w!==void 0&&(g.delete(w),m.unregister(w))}function P(b){z(b.target)}function U(b){y(b.target)}function z(b){b.removeEventListener("dispose",P),D(b),J(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&h.delete(b)}function y(b){b.removeEventListener("dispose",U),D(b),ee(b)}function G(){for(const b of g){const w=b.deref();w!==void 0&&(w.isRenderTarget===!0?y(w):z(w))}g.clear(),h.clear()}function J(b){const w=n.get(b);if(w.__webglInit===void 0)return;const Q=b.source,te=A.get(Q);if(te){const j=te[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&L(b),Object.keys(te).length===0&&A.delete(Q)}n.remove(b)}function L(b){const w=n.get(b);i.deleteTexture(w.__webglTexture);const Q=b.source,te=A.get(Q);delete te[w.__cacheKey],a.memory.textures--}function ee(b){const w=n.get(b);w.__depthDisposeCallback&&w.__depthDisposeCallback();const Q=b.depthTexture;if(Q&&Q.renderTarget===b&&z(Q),b.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let ae=0;ae<w.__webglFramebuffer[j].length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[j][ae]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const te=b.textures;for(let j=0,ae=te.length;j<ae;j++){const ue=n.get(te[j]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(b)}let k=0;function K(){k=0}function $(){return k}function ve(b){k=b}function be(){const b=k;return b>=s.maxTextures&&De("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,b}function X(b){const w=[];return w.push(b.wrapS),w.push(b.wrapT),w.push(b.wrapR||0),w.push(b.magFilter),w.push(b.minFilter),w.push(b.anisotropy),w.push(b.internalFormat),w.push(b.format),w.push(b.type),w.push(b.generateMipmaps),w.push(b.mipmapsAutoUpdate),w.push(b.premultiplyAlpha),w.push(b.flipY),w.push(b.unpackAlignment),w.push(b.colorSpace),w.join()}function re(b,w){const Q=n.get(b);if(b.isVideoTexture&&_t(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&Q.__version!==b.version){const te=b.image;if(te===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(Q,b,w);return}}else b.isExternalTexture&&(Q.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+w)}function Me(b,w){const Q=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&Q.__version!==b.version){xt(Q,b,w);return}else b.isExternalTexture&&(Q.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+w)}function Be(b,w){const Q=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&Q.__version!==b.version){xt(Q,b,w);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+w)}function pe(b,w){const Q=n.get(b);if(b.version>0&&Q.__version!==b.version){Rt(Q,b,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+w)}const Re={[ea]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},At={[Lt]:i.NEAREST,[Zu]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},Te={[ed]:i.NEVER,[Cf]:i.ALWAYS,[td]:i.LESS,[Sf]:i.LEQUAL,[nd]:i.EQUAL,[Bf]:i.GEQUAL,[id]:i.GREATER,[sd]:i.NOTEQUAL};function Ze(b,w){if(w.type===pn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===qt||w.magFilter===_a||w.magFilter===hr||w.magFilter===wi||w.minFilter===qt||w.minFilter===_a||w.minFilter===hr||w.minFilter===wi)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,Re[w.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Re[w.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Re[w.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,At[w.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,At[w.minFilter]),w.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Te[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Lt||w.minFilter!==hr&&w.minFilter!==wi||w.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function et(b,w){let Q=!1;b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",P),R(w));const te=w.source;let j=A.get(te);j===void 0&&(j={},A.set(te,j));const ae=X(w);if(ae!==b.__cacheKey){j[ae]===void 0&&(j[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),j[ae].usedTimes++;const ue=j[b.__cacheKey];ue!==void 0&&(j[b.__cacheKey].usedTimes--,ue.usedTimes===0&&L(w)),b.__cacheKey=ae,b.__webglTexture=j[ae].texture}return Q}function Oe(b,w,Q){return Math.floor(Math.floor(b/Q)/w)}function Mt(b,w,Q,te){const ae=b.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Q,te,w.data);else{ae.sort((T,Z)=>T.start-Z.start);let ue=0;for(let T=1;T<ae.length;T++){const Z=ae[ue],W=ae[T],ce=Z.start+Z.count,se=Oe(W.start,w.width,4),oe=Oe(Z.start,w.width,4);W.start<=ce+1&&se===oe&&Oe(W.start+W.count-1,w.width,4)===se?Z.count=Math.max(Z.count,W.start+W.count-Z.start):(++ue,ae[ue]=W)}ae.length=ue+1;const Y=t.getParameter(i.UNPACK_ROW_LENGTH),q=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let T=0,Z=ae.length;T<Z;T++){const W=ae[T],ce=Math.floor(W.start/4),se=Math.ceil(W.count/4),oe=ce%w.width,Ce=Math.floor(ce/w.width),He=se,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,oe,Ce,He,ne,Q,te,w.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,q),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function xt(b,w,Q){let te=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(te=i.TEXTURE_3D);const j=et(b,w),ae=w.source;t.bindTexture(te,b.__webglTexture,i.TEXTURE0+Q);const ue=n.get(ae);if(ae.version!==ue.__version||j===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ne=Xe.getPrimaries(Xe.workingColorSpace),ye=w.colorSpace===vi?null:Xe.getPrimaries(w.colorSpace),Ne=w.colorSpace===vi||ne===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let q=v(w.image,!1,s.maxTextureSize);q=Ie(w,q);const le=r.convert(w.format,w.colorSpace),T=r.convert(w.type);let Z=B(w.internalFormat,le,T,w.normalized,w.colorSpace,w.isVideoTexture);Ze(te,w);let W;const ce=w.mipmaps,se=w.isVideoTexture!==!0,oe=ue.__version===void 0||j===!0,Ce=ae.dataReady,He=_(w,q);if(w.isDepthTexture)Z=x(w.format===Ei,w.type),oe&&(se?t.texStorage2D(i.TEXTURE_2D,1,Z,q.width,q.height):t.texImage2D(i.TEXTURE_2D,0,Z,q.width,q.height,0,le,T,null));else if(w.isDataTexture)if(ce.length>0){se&&oe&&t.texStorage2D(i.TEXTURE_2D,He,Z,ce[0].width,ce[0].height);for(let ne=0,ye=ce.length;ne<ye;ne++)W=ce[ne],se?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,W.width,W.height,le,T,W.data):t.texImage2D(i.TEXTURE_2D,ne,Z,W.width,W.height,0,le,T,W.data);w.generateMipmaps=!1}else se?(oe&&t.texStorage2D(i.TEXTURE_2D,He,Z,q.width,q.height),Ce&&Mt(w,q,le,T)):t.texImage2D(i.TEXTURE_2D,0,Z,q.width,q.height,0,le,T,q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){se&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,Z,ce[0].width,ce[0].height,q.depth);for(let ne=0,ye=ce.length;ne<ye;ne++)if(W=ce[ne],w.format!==Sn)if(le!==null)if(se){if(Ce)if(w.layerUpdates.size>0){const Ne=Bc(W.width,W.height,w.format,w.type);for(const Ae of w.layerUpdates){const tt=W.data.subarray(Ae*Ne/W.data.BYTES_PER_ELEMENT,(Ae+1)*Ne/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Ae,W.width,W.height,1,le,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,W.width,W.height,q.depth,le,W.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Z,W.width,W.height,q.depth,0,W.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,W.width,W.height,q.depth,le,T,W.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Z,W.width,W.height,q.depth,0,le,T,W.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{se&&oe&&t.texStorage2D(i.TEXTURE_2D,He,Z,ce[0].width,ce[0].height);for(let ne=0,ye=ce.length;ne<ye;ne++)W=ce[ne],w.format!==Sn?le!==null?se?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,W.width,W.height,le,W.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Z,W.width,W.height,0,W.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,W.width,W.height,le,T,W.data):t.texImage2D(i.TEXTURE_2D,ne,Z,W.width,W.height,0,le,T,W.data)}else if(w.isDataArrayTexture)if(se){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,Z,q.width,q.height,q.depth),Ce)if(w.layerUpdates.size>0){const ne=Bc(q.width,q.height,w.format,w.type);for(const ye of w.layerUpdates){const Ne=q.data.subarray(ye*ne/q.data.BYTES_PER_ELEMENT,(ye+1)*ne/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,q.width,q.height,1,le,T,Ne)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,le,T,q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,q.width,q.height,q.depth,0,le,T,q.data);else if(w.isData3DTexture)se?(oe&&t.texStorage3D(i.TEXTURE_3D,He,Z,q.width,q.height,q.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,le,T,q.data)):t.texImage3D(i.TEXTURE_3D,0,Z,q.width,q.height,q.depth,0,le,T,q.data);else if(w.isFramebufferTexture){if(oe)if(se)t.texStorage2D(i.TEXTURE_2D,He,Z,q.width,q.height);else{let ne=q.width,ye=q.height;for(let Ne=0;Ne<He;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,Z,ne,ye,0,le,T,null),ne>>=1,ye>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),q.parentNode!==ne){ne.appendChild(q),h.add(w),ne.onpaint=ye=>{const Ne=ye.changedElements;for(const Ae of h)Ne.includes(Ae.image)&&(Ae.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,q);else{const Ne=i.RGBA,Ae=i.RGBA,tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ne,Ae,tt,q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(se&&oe){const ne=Pe(ce[0]);t.texStorage2D(i.TEXTURE_2D,He,Z,ne.width,ne.height)}for(let ne=0,ye=ce.length;ne<ye;ne++)W=ce[ne],se?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,le,T,W):t.texImage2D(i.TEXTURE_2D,ne,Z,le,T,W);w.generateMipmaps=!1}else if(se){if(oe){const ne=Pe(q);t.texStorage2D(i.TEXTURE_2D,He,Z,ne.width,ne.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,T,q)}else t.texImage2D(i.TEXTURE_2D,0,Z,le,T,q);C(w)&&w.mipmapsAutoUpdate===!0&&M(te),ue.__version=ae.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function Rt(b,w,Q){if(w.image.length!==6)return;const te=et(b,w),j=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+Q);const ae=n.get(j);if(j.version!==ae.__version||te===!0){t.activeTexture(i.TEXTURE0+Q);const ue=Xe.getPrimaries(Xe.workingColorSpace),Y=w.colorSpace===vi?null:Xe.getPrimaries(w.colorSpace),q=w.colorSpace===vi||ue===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const le=w.isCompressedTexture||w.image[0].isCompressedTexture,T=w.image[0]&&w.image[0].isDataTexture,Z=[];for(let Ae=0;Ae<6;Ae++)!le&&!T?Z[Ae]=v(w.image[Ae],!0,s.maxCubemapSize):Z[Ae]=T?w.image[Ae].image:w.image[Ae],Z[Ae]=Ie(w,Z[Ae]);const W=Z[0],ce=r.convert(w.format,w.colorSpace),se=r.convert(w.type);let oe=B(w.internalFormat,ce,se,w.normalized,w.colorSpace);const Ce=w.isVideoTexture!==!0,He=ae.__version===void 0||te===!0,ne=j.dataReady;let ye=_(w,W);Ze(i.TEXTURE_CUBE_MAP,w);let Ne;if(w.isDepthTexture){if(oe=x(w.format===Ei,w.type),He)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,oe,W.width,W.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,oe,W.width,W.height,0,ce,se,null)}else if(le){Ce&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,oe,W.width,W.height);for(let Ae=0;Ae<6;Ae++){Ne=Z[Ae].mipmaps;for(let tt=0;tt<Ne.length;tt++){const bt=Ne[tt];w.format!==Sn?ce!==null?Ce?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,0,0,bt.width,bt.height,ce,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,oe,bt.width,bt.height,0,bt.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,0,0,bt.width,bt.height,ce,se,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,oe,bt.width,bt.height,0,ce,se,bt.data)}}}else{if(Ne=w.mipmaps,Ce&&He){Ne.length>0&&ye++;const Ae=Pe(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,oe,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(T){Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Z[Ae].width,Z[Ae].height,ce,se,Z[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,oe,Z[Ae].width,Z[Ae].height,0,ce,se,Z[Ae].data);for(let tt=0;tt<Ne.length;tt++){const ci=Ne[tt].image[Ae].image;Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,0,0,ci.width,ci.height,ce,se,ci.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,oe,ci.width,ci.height,0,ce,se,ci.data)}}else{Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ce,se,Z[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,oe,ce,se,Z[Ae]);for(let tt=0;tt<Ne.length;tt++){const bt=Ne[tt];Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,0,0,ce,se,bt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,oe,ce,se,bt.image[Ae])}}}C(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ae.__version=j.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function ct(b,w,Q,te,j,ae){const ue=r.convert(Q.format,Q.colorSpace),Y=r.convert(Q.type),q=B(Q.internalFormat,ue,Y,Q.normalized,Q.colorSpace),le=n.get(w),T=n.get(Q);if(T.__renderTarget=w,!le.__hasExternalTextures){const Z=Math.max(1,w.width>>ae),W=Math.max(1,w.height>>ae);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ae,q,Z,W,w.depth,0,ue,Y,null):t.texImage2D(j,ae,q,Z,W,0,ue,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),he(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,T.__webglTexture,0,ut(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,T.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function In(b,w,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,b),w.depthBuffer){const te=w.depthTexture,j=te&&te.isDepthTexture?te.type:null,ae=x(w.stencilBuffer,j),ue=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(w),ae,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(w),ae,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ae,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,b)}else{const te=w.textures;for(let j=0;j<te.length;j++){const ae=te[j],ue=r.convert(ae.format,ae.colorSpace),Y=r.convert(ae.type),q=B(ae.internalFormat,ue,Y,ae.normalized,ae.colorSpace);he(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(w),q,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(w),q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,q,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(b,w,Q){const te=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(w.depthTexture);j.__renderTarget=w;const ae=te?w.depthTexture.image[0]:w.depthTexture.image;(!j.__webglTexture||ae.width!==w.width||ae.height!==w.height)&&(ae.width=w.width,ae.height=w.height,w.depthTexture.needsUpdate=!0),te?pe(w.depthTexture,0):re(w.depthTexture,0);const ue=j.__webglTexture,Y=ut(w),q=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,le=w.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===bi)he(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,q,ue,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,le,q,ue,0);else if(w.depthTexture.format===Ei)he(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,q,ue,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,le,q,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(b){const w=n.get(b),Q=b.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==b.depthTexture){const te=b.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),te){const j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=te}if(b.depthTexture&&!w.__autoAllocateDepthBuffer)if(Q)for(let te=0;te<6;te++)Ct(w.__webglFramebuffer[te],b,te);else b.texture.mipmaps.length>0?Ct(w.__webglFramebuffer[0],b,0):Ct(w.__webglFramebuffer,b,0);else if(Q){w.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[te]),w.__webglDepthbuffer[te]===void 0)w.__webglDepthbuffer[te]=i.createRenderbuffer(),In(w.__webglDepthbuffer[te],b,!1);else{const j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ae)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),In(w.__webglDepthbuffer,b,!1);else{const j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function on(b,w,Q){const te=n.get(b);w!==void 0&&ct(te.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&an(b)}function ln(b){const w=b.texture,Q=n.get(b),te=n.get(w);b.addEventListener("dispose",U),R(b);const j=b.textures,ae=b.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=w.version,a.memory.textures++),ae){Q.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0){Q.__webglFramebuffer[Y]=[];for(let q=0;q<w.mipmaps.length;q++)Q.__webglFramebuffer[Y][q]=i.createFramebuffer()}else Q.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Y=0;Y<w.mipmaps.length;Y++)Q.__webglFramebuffer[Y]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(ue)for(let Y=0,q=j.length;Y<q;Y++){const le=n.get(j[Y]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&he(b)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){const q=j[Y];Q.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[Y]);const le=r.convert(q.format,q.colorSpace),T=r.convert(q.type),Z=B(q.internalFormat,le,T,q.normalized,q.colorSpace,b.isXRRenderTarget===!0),W=ut(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,Q.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),In(Q.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,w);for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)ct(Q.__webglFramebuffer[Y][q],b,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,q);else ct(Q.__webglFramebuffer[Y],b,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);C(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let Y=0,q=j.length;Y<q;Y++){const le=j[Y],T=n.get(le);let Z=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Z=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,T.__webglTexture),Ze(Z,le),ct(Q.__webglFramebuffer,b,le,i.COLOR_ATTACHMENT0+Y,Z,0),C(le)&&M(Z)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Y=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,te.__webglTexture),Ze(Y,w),w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)ct(Q.__webglFramebuffer[q],b,w,i.COLOR_ATTACHMENT0,Y,q);else ct(Q.__webglFramebuffer,b,w,i.COLOR_ATTACHMENT0,Y,0);C(w)?M(Y):w.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&an(b)}function F(b){const w=b.textures;for(let Q=0,te=w.length;Q<te;Q++){const j=w[Q];if(C(j)&&j.mipmapsAutoUpdate===!0){const ae=S(b),ue=n.get(j).__webglTexture;t.bindTexture(ae,ue),M(ae),t.unbindTexture()}}}const cn=[];function ft(b){if(b.samples>0){if(he(b)===!1){const w=b.textures,Q=b.width,te=b.height;let j=i.COLOR_BUFFER_BIT;const ae=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(b),Y=w.length>1;if(Y)for(let le=0;le<w.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let le=0;le<w.length;le++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);const T=n.get(w[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0)}i.blitFramebuffer(0,0,Q,te,0,0,Q,te,j,i.NEAREST),c===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+le),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&cn.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let le=0;le<w.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);const T=n.get(w[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,T,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){const w=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ut(b){return Math.min(s.maxSamples,b.samples)}function he(b){const w=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _t(b){const w=a.render.frame;u.get(b)!==w&&(u.set(b,w),b.update())}function Ie(b,w){const Q=b.colorSpace,te=b.format,j=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||Q!==ia&&Q!==vi&&(Xe.getTransfer(Q)===nt?(te!==Sn||j!==nn)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",Q)),w}function Pe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=be,this.resetTextureUnits=K,this.getTextureUnits=$,this.setTextureUnits=ve,this.setTexture2D=re,this.setTexture2DArray=Me,this.setTexture3D=Be,this.setTextureCube=pe,this.rebindTextures=on,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=he,this.dispose=G}function Wg(i,e){function t(n,s=vi){let r;const a=Xe.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xf)return i.BYTE;if(n===Mf)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===Ef)return i.ALPHA;if(n===_f)return i.RGB;if(n===Sn)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ol)return i.RGBA_INTEGER;if(n===Vr||n===zr||n===Wr||n===Yr)if(a===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===uo||n===ho||n===po)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ao||n===go||n===mo||n===xo||n===Mo||n===ta||n===vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ao||n===go)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xo)return r.COMPRESSED_R11_EAC;if(n===Mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===vo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wo||n===Eo||n===_o||n===So||n===Bo||n===Co||n===bo||n===yo||n===To||n===Io||n===Do||n===Ro||n===Po||n===Fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_o)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Co)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Io)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ro)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Po)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Lo||n===No)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===Oo||n===na||n===Ho)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xg=`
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

}`;class Jg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Hf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new yn({vertexShader:Yg,fragmentShader:Xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qg extends Ji{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,p=null,A=null,g=null;const m=typeof XRWebGLBinding<"u",d=new Jg,f={},v=t.getContextAttributes();let C=null,M=null;const S=[],B=[],x=new Je;let _=null,R=null;const D=new En;D.viewport=new rt;const P=new En;P.viewport=new rt;const U=[D,P],z=new oh;let y=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let re=S[X];return re===void 0&&(re=new Ia,S[X]=re),re.getTargetRaySpace()},this.getControllerGrip=function(X){let re=S[X];return re===void 0&&(re=new Ia,S[X]=re),re.getGripSpace()},this.getHand=function(X){let re=S[X];return re===void 0&&(re=new Ia,S[X]=re),re.getHandSpace()};function J(X){const re=B.indexOf(X.inputSource);if(re===-1)return;const Me=S[re];Me!==void 0&&(Me.update(X.inputSource,X.frame,l||a),Me.dispatchEvent({type:X.type,data:X.inputSource}))}function L(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",ee);for(let X=0;X<S.length;X++){const re=B[X];re!==null&&(B[X]=null,S[X].disconnect(re))}y=null,G=null,d.reset();for(const X in f)delete f[X];if(e.setRenderTarget(C),A=null,p=null,h=null,s=null,M=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(x.width,x.height,!1),R!==null){const X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return p!==null?p:A},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",L),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(x),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Be=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=v.stencil?Ei:bi,Be=v.stencil?xs:Gn);const Re={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(Re),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new Qn(p.textureWidth,p.textureHeight,{format:Sn,type:nn,depthTexture:new Ms(p.textureWidth,p.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const Me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};A=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:A}),e.setPixelRatio(1),e.setSize(A.framebufferWidth,A.framebufferHeight,!1),M=new Qn(A.framebufferWidth,A.framebufferHeight,{format:Sn,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ee(X){for(let re=0;re<X.removed.length;re++){const Me=X.removed[re],Be=B.indexOf(Me);Be>=0&&(B[Be]=null,S[Be].disconnect(Me))}for(let re=0;re<X.added.length;re++){const Me=X.added[re];let Be=B.indexOf(Me);if(Be===-1){for(let Re=0;Re<S.length;Re++)if(Re>=B.length){B.push(Me),Be=Re;break}else if(B[Re]===null){B[Re]=Me,Be=Re;break}if(Be===-1)break}const pe=S[Be];pe&&pe.connect(Me)}}function k(X,re){re===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(re.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let re=X.near,Me=X.far;d.texture!==null&&(d.depthNear>0&&(re=d.depthNear),d.depthFar>0&&(Me=d.depthFar)),z.near=P.near=D.near=re,z.far=P.far=D.far=Me,(y!==z.near||G!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),y=z.near,G=z.far),z.layers.mask=X.layers.mask|6,D.layers.mask=z.layers.mask&-5,P.layers.mask=z.layers.mask&-3;const Be=X.parent,pe=z.cameras;k(z,Be);for(let Re=0;Re<pe.length;Re++)k(pe[Re],Be);z.projectionMatrix.copy(D.projectionMatrix),z.projectionMatrixInverse.copy(D.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),K(X,z,Be)};function K(X,re,Me){Me===null?X.matrix.copy(re.matrixWorld):(X.matrix.copy(Me.matrixWorld),X.matrix.invert(),X.matrix.multiply(re.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=$s*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&A===null))return c},this.setFoveation=function(X){c=X,p!==null&&(p.fixedFoveation=X),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=X)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(z)},this.getCameraTexture=function(X){return f[X]};let $=null;function ve(X,re){if(u=re.getViewerPose(l||a),g=re,u!==null){const Me=u.views;A!==null&&(e.setRenderTargetFramebuffer(M,A.framebuffer),e.setRenderTarget(M));let Be=!1;Me.length!==z.cameras.length&&(z.cameras.length=0,Be=!0);for(let Te=0;Te<Me.length;Te++){const Ze=Me[Te];let et=null;if(A!==null)et=A.getViewport(Ze);else{const Mt=h.getViewSubImage(p,Ze);et=Mt.viewport,Te===0&&(e.setRenderTargetTextures(M,Mt.colorTexture,Mt.depthStencilTexture),e.setRenderTarget(M))}let Oe=U[Te];Oe===void 0&&(Oe=new En,Oe.layers.enable(Te),Oe.viewport=new rt,U[Te]=Oe),Oe.matrix.fromArray(Ze.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ze.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(et.x,et.y,et.width,et.height),Te===0&&(z.matrix.copy(Oe.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Be===!0&&z.cameras.push(Oe)}const pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();const Te=h.getDepthInformation(Me[0]);Te&&Te.isValid&&Te.texture&&d.init(Te,s.renderState)}if(pe&&pe.includes("camera-access")&&m){e.state.unbindTexture(),h=n.getBinding();for(let Te=0;Te<Me.length;Te++){const Ze=Me[Te].camera;if(Ze){let et=f[Ze];et||(et=new Hf,f[Ze]=et);const Oe=h.getCameraImage(Ze);et.sourceTexture=Oe}}}}for(let Me=0;Me<S.length;Me++){const Be=B[Me],pe=S[Me];Be!==null&&pe!==void 0&&pe.update(Be,re,l||a)}$&&$(X,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}const be=new Wf;be.setAnimationLoop(ve),this.setAnimationLoop=function(X){$=X},this.dispose=function(){}}}const Zg=new ke,tu=new Fe;tu.set(-1,0,0,0,1,0,0,0,1);function Kg(i,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,Gf(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,v,C,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(d,f):f.isMeshLambertMaterial?(r(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(d,f),h(d,f)):f.isMeshPhongMaterial?(r(d,f),u(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(d,f),p(d,f),f.isMeshPhysicalMaterial&&A(d,f,M)):f.isMeshMatcapMaterial?(r(d,f),g(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),m(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(a(d,f),f.isLineDashedMaterial&&o(d,f)):f.isPointsMaterial?c(d,f,v,C):f.isSpriteMaterial?l(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===Zt&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===Zt&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);const v=e.get(f),C=v.envMap,M=v.envMapRotation;C&&(d.envMap.value=C,d.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(M)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(tu),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function a(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function o(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function c(d,f,v,C){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*v,d.scale.value=C*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function l(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function u(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function h(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function p(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function A(d,f,v){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Zt&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,f){f.matcap&&(d.matcap.value=f.matcap)}function m(d,f){const v=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jg(i,e,t,n){let s={},r={};function a(v,C){const M=C.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,C){let M=s[v.id];M===void 0&&(g(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",d));const S=C.program;n.updateUBOMapping(v,S);const B=e.render.frame;r[v.id]!==B&&(l(v),r[v.id]=B)}function c(v){const C=i.createBuffer(),M=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function l(v){const C=s[v.id],M=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let B=0,x=M.length;B<x;B++){const _=M[B];if(Array.isArray(_))for(let R=0,D=_.length;R<D;R++)u(_[R],B,R,S);else u(_,B,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,C,M,S){if(p(v,C,M,S)===!0){const B=v.__offset,x=v.value;if(Array.isArray(x)){let _=0;for(let R=0;R<x.length;R++){const D=x[R],P=m(D,!0);h(D,v.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,B,v.__data)}}function h(v,C,M){typeof v=="number"||typeof v=="boolean"?C[M]=v:v.isMatrix3?(C[M]=v.elements[0],C[M+1]=v.elements[1],C[M+2]=v.elements[2],C[M+3]=0,C[M+4]=v.elements[3],C[M+5]=v.elements[4],C[M+6]=v.elements[5],C[M+7]=0,C[M+8]=v.elements[6],C[M+9]=v.elements[7],C[M+10]=v.elements[8],C[M+11]=0):ArrayBuffer.isView(v)?C.set(v.subarray(0,C.length-M),M):v.toArray(C,M)}function p(v,C,M,S){const B=v.value,x=C+"_"+M;if(Array.isArray(B)){S[x]===void 0&&(S[x]=[]);const _=S[x];let R=!1;for(let D=0;D<B.length;D++)A(B[D],_,D)===!0&&(R=!0);return R}return A(B,S,x)}function A(v,C,M){if(C[M]===void 0)return typeof v=="number"||typeof v=="boolean"?C[M]=v:ArrayBuffer.isView(v)?C[M]=v.slice():C[M]=v.clone(),!0;{const S=C[M];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return C[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function g(v){const C=v.uniforms;let M=0;const S=16;for(let x=0,_=C.length;x<_;x++){const R=Array.isArray(C[x])?C[x]:[C[x]];for(let D=0,P=R.length;D<P;D++){const U=R[D],z=Array.isArray(U.value)?U.value:[U.value],y=Array.isArray(C[x])||Array.isArray(U.value);let G=M;for(let L=0,ee=z.length;L<ee;L++){const k=z[L],K=m(k,y),$=M%S,ve=$%K.boundary,be=$+ve;M+=ve,be!==0&&S-be<K.storage&&(M+=S-be),L===0&&(G=M),M+=K.storage}const J=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new J((M-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}const B=M%S;return B>0&&(M+=S-B),v.__size=M,v.__cache={},this}function m(v,C){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):De("WebGLRenderer: Unsupported uniform value type.",v),C===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(v){const C=v.target;C.removeEventListener("dispose",d),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function f(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}const $g=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Rn=null;function em(){return Rn===null&&(Rn=new Al($g,16,16,Xi,kn),Rn.name="DFG_LUT",Rn.minFilter=qt,Rn.magFilter=qt,Rn.wrapS=$n,Rn.wrapT=$n,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}class tm{constructor(e={}){const{canvas:t=od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:A=nn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const m=A,d=new Set([ol,al,rl]),f=new Set([nn,Gn,Ks,xs,nl,il]),v=new Uint32Array(4),C=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let S=null,B=null;const x=[],_=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let P=!1,U=null,z=null,y=null,G=null;this._outputColorSpace=Jt;let J=0,L=0,ee=null,k=-1,K=null;const $=new rt,ve=new rt;let be=null;const X=new Le(0);let re=0,Me=t.width,Be=t.height,pe=1,Re=null,At=null;const Te=new rt(0,0,Me,Be),Ze=new rt(0,0,Me,Be);let et=!1;const Oe=new er,Mt=new gl;let xt=!1,Rt=!1;const ct=new ke,In=new H,Ct=new rt,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let on=!1;function ln(){return ee===null?pe:1}let F=n;function cn(E,I){return t.getContext(E,I)}let ft,ut,he,_t,Ie,Pe,b,w,Q,te,j,ae,ue,Y,q,le,T,Z,W,ce,se,oe,Ce;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$o}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),F===null){const I="webgl2";if(F=cn(I,E),F===null)throw cn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(E){throw t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),$e("WebGLRenderer: "+E.message),E}function He(){ft=new sA(F),ft.init(),se=new Wg(F,ft),ut=new X0(F,ft,e,se),he=new Vg(F,ft),ut.reversedDepthBuffer&&p&&he.buffers.depth.setReversed(!0),z=F.createFramebuffer(),y=F.createFramebuffer(),G=F.createFramebuffer(),_t=new oA(F),Ie=new Tg,Pe=new zg(F,ft,he,Ie,ut,se,_t),b=new iA(D),w=new ch(F),oe=new W0(F,w),Q=new rA(F,w,_t,oe),te=new cA(F,Q,w,oe,_t),Z=new lA(F,ut,Pe),q=new J0(Ie),j=new yg(D,b,ft,ut,oe,q),ae=new Kg(D,Ie),ue=new Dg,Y=new Ng(ft),T=new z0(D,b,he,te,g,c),le=new kg(D,te,ut),Ce=new jg(F,_t,ut,he),W=new Y0(F,ft,_t),ce=new aA(F,ft,_t),_t.programs=j.programs,D.capabilities=ut,D.extensions=ft,D.properties=Ie,D.renderLists=ue,D.shadowMap=le,D.state=he,D.info=_t}m!==nn&&(R=new uA(m,t.width,t.height,o,s,r));const ne=new qg(D,F);this.xr=ne,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=ft.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ft.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(E){E!==void 0&&(pe=E,this.setSize(Me,Be,!1))},this.getSize=function(E){return E.set(Me,Be)},this.setSize=function(E,I,V=!0){if(ne.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=E,Be=I,t.width=Math.floor(E*pe),t.height=Math.floor(I*pe),V===!0&&(t.style.width=E+"px",t.style.height=I+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,I)},this.getDrawingBufferSize=function(E){return E.set(Me*pe,Be*pe).floor()},this.setDrawingBufferSize=function(E,I,V){Me=E,Be=I,pe=V,t.width=Math.floor(E*V),t.height=Math.floor(I*V),this.setViewport(0,0,E,I)},this.setEffects=function(E){if(m===nn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let I=0;I<E.length;I++)if(E[I].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(Te)},this.setViewport=function(E,I,V,N){E.isVector4?Te.set(E.x,E.y,E.z,E.w):Te.set(E,I,V,N),he.viewport($.copy(Te).multiplyScalar(ln()).round())},this.getScissor=function(E){return E.copy(Ze)},this.setScissor=function(E,I,V,N){E.isVector4?Ze.set(E.x,E.y,E.z,E.w):Ze.set(E,I,V,N),he.scissor(ve.copy(Ze).multiplyScalar(ln()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(E){he.setScissorTest(et=E)},this.setOpaqueSort=function(E){Re=E},this.setTransparentSort=function(E){At=E},this.getClearColor=function(E){return E.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(E=!0,I=!0,V=!0){let N=0;if(E){let O=!1;if(ee!==null){const de=ee.texture.format;O=d.has(de)}if(O){const de=ee.texture.type,we=f.has(de),fe=T.getClearColor(),me=T.getClearAlpha(),Se=fe.r,Ue=fe.g,ze=fe.b;we?(v[0]=Se,v[1]=Ue,v[2]=ze,v[3]=me,F.clearBufferuiv(F.COLOR,0,v)):(C[0]=Se,C[1]=Ue,C[2]=ze,C[3]=me,F.clearBufferiv(F.COLOR,0,C))}else N|=F.COLOR_BUFFER_BIT}I&&(N|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(N|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&F.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),T.dispose(),ue.dispose(),Y.dispose(),Pe.dispose(),Ie.dispose(),b.dispose(),te.dispose(),Q.dispose(),oe.dispose(),Ce.dispose(),j.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Rl),ne.removeEventListener("sessionend",Pl),Di.stop()};function ye(E){E.preventDefault(),Jl("WebGLRenderer: Context Lost."),P=!0}function Ne(){Jl("WebGLRenderer: Context Restored."),P=!1;const E=_t.autoReset,I=le.enabled,V=le.autoUpdate,N=le.needsUpdate,O=le.type;He(),_t.autoReset=E,le.enabled=I,le.autoUpdate=V,le.needsUpdate=N,le.type=O}function Ae(E){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function tt(E){const I=E.target;I.removeEventListener("dispose",tt),bt(I)}function bt(E){ci(E),Ie.remove(E)}function ci(E){const I=Ie.get(E).programs;I!==void 0&&(I.forEach(function(V){j.releaseProgram(V)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,I,V,N,O,de){I===null&&(I=an);const we=O.isMesh&&O.matrixWorld.determinantAffine()<0,fe=_u(E,I,V,N,O);he.setMaterial(N,we);let me=V.index,Se=1;if(N.wireframe===!0){if(me=Q.getWireframeAttribute(V),me===void 0)return;Se=2}const Ue=V.drawRange,ze=V.attributes.position;let Ee=Ue.start*Se,We=(Ue.start+Ue.count)*Se;de!==null&&(Ee=Math.max(Ee,de.start*Se),We=Math.min(We,(de.start+de.count)*Se)),me!==null?(Ee=Math.max(Ee,0),We=Math.min(We,me.count)):ze!=null&&(Ee=Math.max(Ee,0),We=Math.min(We,ze.count));const vt=We-Ee;if(vt<0||vt===1/0)return;oe.setup(O,N,fe,V,me);let ot,at=W;if(me!==null&&(ot=w.get(me),at=ce,at.setIndex(ot)),O.isMesh)N.wireframe===!0?(he.setLineWidth(N.wireframeLinewidth*ln()),at.setMode(F.LINES)):at.setMode(F.TRIANGLES);else if(O.isLine){let Nt=N.linewidth;Nt===void 0&&(Nt=1),he.setLineWidth(Nt*ln()),O.isLineSegments?at.setMode(F.LINES):O.isLineLoop?at.setMode(F.LINE_LOOP):at.setMode(F.LINE_STRIP)}else O.isPoints?at.setMode(F.POINTS):O.isSprite&&at.setMode(F.TRIANGLES);if(O.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))at.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Nt=O._multiDrawStarts,_e=O._multiDrawCounts,zt=O._multiDrawCount,Ke=me?w.get(me).bytesPerElement:1,Ri=Ie.get(N).currentProgram.getUniforms();for(let Qt=0;Qt<zt;Qt++)Ri.setValue(F,"_gl_DrawID",Qt),at.render(Nt[Qt]/Ke,_e[Qt])}else if(O.isInstancedMesh)at.renderInstances(Ee,vt,O.count);else if(V.isInstancedBufferGeometry){const Nt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,_e=Math.min(V.instanceCount,Nt);at.renderInstances(Ee,vt,_e)}else at.render(Ee,vt)};function Dl(E,I,V,N){U!==null&&E.isNodeMaterial&&U.setObject(N,E),xt===!0&&q.setState(E,V,!1),E.transparent===!0&&E.side===Ln&&E.forceSinglePass===!1?(E.side=Zt,E.needsUpdate=!0,Bs(E,I,N),E.side=Yi,E.needsUpdate=!0,Bs(E,I,N),E.side=Ln):Bs(E,I,N)}this.compile=function(E,I,V=null){V===null&&(V=E),U!==null&&U.renderStart(E,I,V),B=Y.get(V),B.init(I),_.push(B),V.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(B.pushLight(O),O.castShadow&&B.pushShadow(O))}),E!==V&&E.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(B.pushLight(O),O.castShadow&&B.pushShadow(O))}),B.setupLights(),U!==null&&U.updateLights(B.state.lightsArray),Rt=this.localClippingEnabled,xt=q.init(this.clippingPlanes,Rt),xt===!0&&q.setGlobalState(this.clippingPlanes,I),U!==null&&le.render(B.state.shadowsArray,V,I);const N=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const de=O.material;if(de)if(Array.isArray(de))for(let we=0;we<de.length;we++){const fe=de[we];Dl(fe,V,I,O),N.add(fe)}else Dl(de,V,I,O),N.add(de)}),B=_.pop(),U!==null&&U.renderEnd(),N},this.compileAsync=function(E,I,V=null){const N=this.compile(E,I,V);return new Promise(O=>{function de(){if(N.forEach(function(we){const me=Ie.get(we).currentProgram;(me===void 0||me.isReady())&&N.delete(we)}),N.size===0){O(E);return}setTimeout(de,10)}ft.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Ma=null;function wu(E){Ma&&Ma(E)}function Rl(){Di.stop()}function Pl(){Di.start()}const Di=new Wf;Di.setAnimationLoop(wu),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(E){Ma=E,ne.setAnimationLoop(E),E===null?Di.stop():Di.start()},ne.addEventListener("sessionstart",Rl),ne.addEventListener("sessionend",Pl),this.render=function(E,I){if(I!==void 0&&I.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(E,I);const V=ne.enabled===!0&&ne.isPresenting===!0,N=R!==null&&(ee===null||V)&&R.begin(D,ee);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(I),I=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(D,E,I,ee),B=Y.get(E,_.length),B.init(I),B.state.textureUnits=Pe.getTextureUnits(),_.push(B),ct.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Mt.setFromArrayCamera(I):Oe.setFromProjectionMatrix(ct,Bn,I.reversedDepth),Rt=this.localClippingEnabled,xt=q.init(this.clippingPlanes,Rt),S=ue.get(E,x.length),S.init(),x.push(S),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const we=D.xr.getDepthSensingMesh();we!==null&&va(we,I,-1/0,D.sortObjects)}va(E,I,0,D.sortObjects),S.finish(),U!==null&&U.updateLights(B.state.lightsArray),D.sortObjects===!0&&S.sort(Re,At),on=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,on&&T.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),xt===!0&&q.beginShadows();const O=B.state.shadowsArray;if(le.render(O,E,I),xt===!0&&q.endShadows(),(N&&R.hasRenderPass())===!1){const we=S.opaque,fe=S.transmissive;if(B.setupLights(),I.isArrayCamera){const me=I.cameras;if(fe.length>0)for(let Se=0,Ue=me.length;Se<Ue;Se++){const ze=me[Se];Ul(we,fe,E,ze)}on&&T.render(E);for(let Se=0,Ue=me.length;Se<Ue;Se++){const ze=me[Se];Fl(S,E,ze,ze.viewport)}}else fe.length>0&&Ul(we,fe,E,I),on&&T.render(E),Fl(S,E,I)}ee!==null&&L===0&&(Pe.updateMultisampleRenderTarget(ee),Pe.updateRenderTargetMipmap(ee)),N&&R.end(D),E.isScene===!0&&E.onAfterRender(D,E,I),oe.resetDefaultState(),k=-1,K=null,_.pop(),_.length>0?(B=_[_.length-1],Pe.setTextureUnits(B.state.textureUnits),xt===!0&&q.setGlobalState(D.clippingPlanes,B.state.camera)):B=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,U!==null&&U.renderEnd()};function va(E,I,V,N){if(E.visible===!1)return;if(E.layers.test(I.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(I);else if(E.isLight)B.pushLight(E),E.castShadow&&B.pushShadow(E);else if(E.isSprite){const we=I.isArrayCamera?Mt:Oe;if(!E.frustumCulled||E.intersectsFrustum(we)){N&&Ct.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ct);const fe=te.update(E),me=E.material;me.visible&&S.push(E,fe,me,V,Ct.z,null,I)}}else if(E.isMesh||E.isLine||E.isPoints){const we=I.isArrayCamera?Mt:Oe;if(!E.frustumCulled||E.intersectsFrustum(we)){const fe=te.update(E),me=E.material;if(N&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ct.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ct.copy(fe.boundingSphere.center)),Ct.applyMatrix4(E.matrixWorld).applyMatrix4(ct)),Array.isArray(me)){const Se=fe.groups;for(let Ue=0,ze=Se.length;Ue<ze;Ue++){const Ee=Se[Ue],We=me[Ee.materialIndex];We&&We.visible&&S.push(E,fe,We,V,Ct.z,Ee,I)}}else me.visible&&S.push(E,fe,me,V,Ct.z,null,I)}}}const de=E.children;for(let we=0,fe=de.length;we<fe;we++)va(de[we],I,V,N)}function Fl(E,I,V,N){const{opaque:O,transmissive:de,transparent:we}=E;B.setupLightsView(V),xt===!0&&q.setGlobalState(D.clippingPlanes,V),N&&he.viewport($.copy(N)),O.length>0&&ur(O,I,V),de.length>0&&ur(de,I,V),we.length>0&&ur(we,I,V),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Ul(E,I,V,N){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[N.id]===void 0){const Ee=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[N.id]=new Qn(1,1,{generateMipmaps:!0,type:Ee?kn:nn,minFilter:wi,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}const de=B.state.transmissionRenderTarget[N.id],we=N.viewport||$;de.setSize(we.z*D.transmissionResolutionScale,we.w*D.transmissionResolutionScale);const fe=D.getRenderTarget(),me=D.getActiveCubeFace(),Se=D.getActiveMipmapLevel();D.setRenderTarget(de),D.getClearColor(X),re=D.getClearAlpha(),re<1&&D.setClearColor(16777215,.5),D.clear(),on&&T.render(V);const Ue=D.toneMapping;D.toneMapping=ni;const ze=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),B.setupLightsView(N),xt===!0&&q.setGlobalState(D.clippingPlanes,N),ur(E,V,N),Pe.updateMultisampleRenderTarget(de),Pe.updateRenderTargetMipmap(de),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let We=0,vt=I.length;We<vt;We++){const ot=I[We],{object:at,geometry:Nt,material:_e,group:zt}=ot;if(_e.side===Ln&&at.layers.test(N.layers)){const Ke=_e.side;_e.side=Zt,_e.needsUpdate=!0,Ll(at,V,N,Nt,_e,zt),_e.side=Ke,_e.needsUpdate=!0,Ee=!0}}Ee===!0&&(Pe.updateMultisampleRenderTarget(de),Pe.updateRenderTargetMipmap(de))}D.setRenderTarget(fe,me,Se),D.setClearColor(X,re),ze!==void 0&&(N.viewport=ze),D.toneMapping=Ue}function ur(E,I,V){const N=I.isScene===!0?I.overrideMaterial:null;for(let O=0,de=E.length;O<de;O++){const we=E[O],{object:fe,geometry:me,group:Se}=we;let Ue=we.material;Ue.allowOverride===!0&&N!==null&&(Ue=N),fe.layers.test(V.layers)&&Ll(fe,I,V,me,Ue,Se)}}function Ll(E,I,V,N,O,de){U!==null&&O.isNodeMaterial&&U.setObject(E,O),E.onBeforeRender(D,I,V,N,O,de),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(D,I,V,N,E,de),O.transparent===!0&&O.side===Ln&&O.forceSinglePass===!1?(O.side=Zt,O.needsUpdate=!0,D.renderBufferDirect(V,I,N,O,E,de),O.side=Yi,O.needsUpdate=!0,D.renderBufferDirect(V,I,N,O,E,de),O.side=Ln):D.renderBufferDirect(V,I,N,O,E,de),E.onAfterRender(D,I,V,N,O,de)}function Nl(E){let I=0;for(const V of E)V.texture!==null&&I++;return I}function Bs(E,I,V){I.isScene!==!0&&(I=an);const N=Ie.get(E),O=B.state.lights,de=B.state.shadowsArray,we=O.state.version,fe=j.getParameters(E,O.state,de,I,V,B.state.lightProbeGridArray),me=j.getProgramCacheKey(fe);let Se=N.programs;N.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?I.environment:null,N.fog=I.fog;const Ue=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;N.envMap=b.get(E.envMap||N.environment,Ue),N.envMapRotation=N.environment!==null&&E.envMap===null?I.environmentRotation:E.envMapRotation,Se===void 0&&(E.addEventListener("dispose",tt),Se=new Map,N.programs=Se,N.programVariants=new Map);let ze=Se.get(me);if(ze!==void 0){if(N.currentProgram===ze&&N.lightsStateVersion===we)return Ol(E,fe),ze}else fe.uniforms=j.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,V,fe),E.onBeforeCompile(fe,D),ze=j.acquireProgram(fe,me),Se.set(me,ze),N.uniforms=fe.uniforms;const Ee=N.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ee.clippingPlanes=q.uniform),Ol(E,fe),N.needsLights=Bu(E),N.lightsStateVersion=we,N.needsLights&&(Ee.ambientLightColor.value=O.state.ambient,Ee.lightProbe.value=O.state.probe,Ee.sunLights.value=O.state.sun,Ee.sunLightShadows.value=O.state.sunShadow,Ee.directionalLights.value=O.state.directional,Ee.directionalLightShadows.value=O.state.directionalShadow,Ee.spotLights.value=O.state.spot,Ee.spotLightShadows.value=O.state.spotShadow,Ee.rectAreaLights.value=O.state.rectArea,Ee.ltc_1.value=O.state.rectAreaLTC1,Ee.ltc_2.value=O.state.rectAreaLTC2,Ee.pointLights.value=O.state.point,Ee.pointLightShadows.value=O.state.pointShadow,Ee.hemisphereLights.value=O.state.hemi,Ee.sunShadowMatrix.value=O.state.sunShadowMatrix,Ee.sunShadowCascade.value=O.state.sunShadowCascade,Ee.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ee.spotLightMatrix.value=O.state.spotLightMatrix,Ee.spotLightMap.value=O.state.spotLightMap,Ee.pointShadowMatrix.value=O.state.pointShadowMatrix),N.numLightProbeGrids=Nl(B.state.lightProbeGridArray),N.currentProgram=ze,N.uniformsList=null,ze}function Eu(E,I,V,N,O){const de=Ie.get(E),we=de.currentProgram.id+","+N+","+O;let fe=de.programVariants.get(we);return fe===void 0?(fe=Bs(E,I,V),de.programVariants.set(we,fe)):(de.currentProgram=fe,de.uniformsList=null,de.outputColorSpace=N,de.toneMapping=O),fe}function Ql(E){if(E.uniformsList===null){const I=E.currentProgram.getUniforms();E.uniformsList=Jr.seqWithValue(I.seq,E.uniforms)}return E.uniformsList}function Ol(E,I){const V=Ie.get(E);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function _u(E,I,V,N,O){I.isScene!==!0&&(I=an),Pe.resetTextureUnits();const de=I.fog,we=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?I.environment:null,fe=ee===null?D.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Xe.workingColorSpace,me=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,Se=b.get(N.envMap||we,me),Ue=N.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ze=!!V.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Ee=!!V.morphAttributes.position,We=!!V.morphAttributes.normal,vt=!!V.morphAttributes.color;let ot=ni;N.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ot=D.toneMapping);const at=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Nt=at!==void 0?at.length:0,_e=Ie.get(N),zt=B.state.lights;if(xt===!0&&(Rt===!0||E!==K)){const pt=E===K&&N.id===k;q.setState(N,E,pt)}let Ke=!1,Ri=!1;N.version===_e.__version?_e.needsLights&&_e.lightsStateVersion!==zt.state.version||O.isBatchedMesh&&_e.batching===!1||!O.isBatchedMesh&&_e.batching===!0||O.isBatchedMesh&&_e.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&_e.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&_e.instancing===!1||!O.isInstancedMesh&&_e.instancing===!0||O.isSkinnedMesh&&_e.skinning===!1||!O.isSkinnedMesh&&_e.skinning===!0||O.isInstancedMesh&&_e.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&_e.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&_e.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&_e.instancingMorph===!1&&O.morphTexture!==null||_e.envMap!==Se||N.fog===!0&&_e.fog!==de||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==q.numPlanes||_e.numIntersection!==q.numIntersection)||_e.vertexAlphas!==Ue||_e.vertexTangents!==ze||_e.morphTargets!==Ee||_e.morphNormals!==We||_e.morphColors!==vt||_e.morphTargetsCount!==Nt||_e.numLightProbeGrids!==Nl(B.state.lightProbeGridArray)?Ke=!0:(_e.outputColorSpace!==fe||_e.toneMapping!==ot)&&(Ri=!0):(Ke=!0,_e.__version=N.version);let Qt=_e.currentProgram;(Ke===!0||Ri===!0)&&(Qt=Ri===!0?Eu(N,I,O,fe,ot):Bs(N,I,O),U&&N.isNodeMaterial&&U.onUpdateProgram(N,Qt,_e));let dr=!1,fi=!1,Pi=!1;const qe=Qt.getUniforms(),Pt=_e.uniforms;if(he.useProgram(Qt.program)&&(dr=!0,fi=!0,Pi=!0),N.id!==k&&(k=N.id,fi=!0),dr||K!==E){he.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),qe.setValue(F,"projectionMatrix",E.projectionMatrix),qe.setValue(F,"viewMatrix",E.matrixWorldInverse);const yt=qe.map.cameraPosition;yt!==void 0&&yt.setValue(F,In.setFromMatrixPosition(E.matrixWorld)),ut.logarithmicDepthBuffer&&qe.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&qe.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,fi=!0,Pi=!0)}if(_e.needsLights&&(zt.state.sunShadowMap.length>0&&qe.setValue(F,"sunShadowMap",zt.state.sunShadowMap,Pe),zt.state.directionalShadowMap.length>0&&qe.setValue(F,"directionalShadowMap",zt.state.directionalShadowMap,Pe),zt.state.spotShadowMap.length>0&&qe.setValue(F,"spotShadowMap",zt.state.spotShadowMap,Pe),zt.state.pointShadowMap.length>0&&qe.setValue(F,"pointShadowMap",zt.state.pointShadowMap,Pe)),O.isSkinnedMesh){qe.setOptional(F,O,"bindMatrix"),qe.setOptional(F,O,"bindMatrixInverse");const pt=O.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),qe.setValue(F,"boneTexture",pt.boneTexture,Pe))}O.isBatchedMesh&&(qe.setOptional(F,O,"batchingTexture"),qe.setValue(F,"batchingTexture",O._matricesTexture,Pe),qe.setOptional(F,O,"batchingIdTexture"),qe.setValue(F,"batchingIdTexture",O._indirectTexture,Pe),qe.setOptional(F,O,"batchingColorTexture"),O._colorsTexture!==null&&qe.setValue(F,"batchingColorTexture",O._colorsTexture,Pe));const An=V.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&Z.update(O,V,Qt),(fi||_e.receiveShadow!==O.receiveShadow)&&(_e.receiveShadow=O.receiveShadow,qe.setValue(F,"receiveShadow",O.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&I.environment!==null&&(Pt.envMapIntensity.value=I.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=em()),fi){if(qe.setValue(F,"toneMappingExposure",D.toneMappingExposure),_e.needsLights&&Su(Pt,Pi),de&&N.fog===!0&&ae.refreshFogUniforms(Pt,de),ae.refreshMaterialUniforms(Pt,N,pe,Be,B.state.transmissionRenderTarget[E.id]),_e.needsLights&&_e.numLightProbeGrids>0){const pt=M;let yt=0;for(const zn of B.state.lightProbeGridArray)zn.texture!==null&&(pt.textures[yt]=zn.texture,pt.min[yt]=zn.boundingBox.min,pt.max[yt]=zn.boundingBox.max,pt.resolution[yt]=zn.resolution,yt++);for(const zn in pt)pt[zn].length=yt;Pt.probesSH.value=pt.textures,Pt.probesMin.value=pt.min,Pt.probesMax.value=pt.max,Pt.probesResolution.value=pt.resolution}Jr.upload(F,Ql(_e),Pt,Pe)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(Jr.upload(F,Ql(_e),Pt,Pe),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&qe.setValue(F,"center",O.center),qe.setValue(F,"modelViewMatrix",O.modelViewMatrix),qe.setValue(F,"normalMatrix",O.normalMatrix),qe.setValue(F,"modelMatrix",O.matrixWorld),N.uniformsGroups!==void 0){const pt=N.uniformsGroups;for(let yt=0,zn=pt.length;yt<zn;yt++){const Gl=pt[yt];Ce.update(Gl,Qt),Ce.bind(Gl,Qt)}}return Qt}function Su(E,I){E.ambientLightColor.needsUpdate=I,E.lightProbe.needsUpdate=I,E.sunLights.needsUpdate=I,E.sunLightShadows.needsUpdate=I,E.directionalLights.needsUpdate=I,E.directionalLightShadows.needsUpdate=I,E.pointLights.needsUpdate=I,E.pointLightShadows.needsUpdate=I,E.spotLights.needsUpdate=I,E.spotLightShadows.needsUpdate=I,E.rectAreaLights.needsUpdate=I,E.hemisphereLights.needsUpdate=I}function Bu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(E,I,V){const N=Ie.get(E);N.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),Ie.get(E.texture).__webglTexture=I,Ie.get(E.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:V,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,I){const V=Ie.get(E);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(E,I=0,V=0){ee=E,J=I,L=V;let N=null,O=!1,de=!1;if(E){const fe=Ie.get(E);if(fe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(F.FRAMEBUFFER,fe.__webglFramebuffer),$.copy(E.viewport),ve.copy(E.scissor),be=E.scissorTest,he.viewport($),he.scissor(ve),he.setScissorTest(be),k=-1;return}else if(fe.__webglFramebuffer===void 0)Pe.setupRenderTarget(E);else if(fe.__hasExternalTextures)Pe.rebindTextures(E,Ie.get(E.texture).__webglTexture,Ie.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ue=E.depthTexture;if(fe.__boundDepthTexture!==Ue){if(Ue!==null&&Ie.has(Ue)&&(E.width!==Ue.image.width||E.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(E)}}const me=E.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(de=!0);const Se=Ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Se[I])?N=Se[I][V]:N=Se[I],O=!0):E.samples>0&&Pe.useMultisampledRTT(E)===!1?N=Ie.get(E).__webglMultisampledFramebuffer:Array.isArray(Se)?N=Se[V]:N=Se,$.copy(E.viewport),ve.copy(E.scissor),be=E.scissorTest}else $.copy(Te).multiplyScalar(pe).floor(),ve.copy(Ze).multiplyScalar(pe).floor(),be=et;if(V!==0&&(N=z),he.bindFramebuffer(F.FRAMEBUFFER,N)&&he.drawBuffers(E,N),he.viewport($),he.scissor(ve),he.setScissorTest(be),O){const fe=Ie.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,fe.__webglTexture,V)}else if(de){const fe=I;for(let me=0;me<E.textures.length;me++){const Se=Ie.get(E.textures[me]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+me,Se.__webglTexture,V,fe)}}else if(E!==null&&V!==0){const fe=Ie.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fe.__webglTexture,V)}k=-1};function Hl(E){const I=Ie.get(E);return(I.__readFormat!==E.format||I.__readType!==E.type)&&(I.__readFormat=E.format,I.__readType=E.type,I.__formatReadable=ut.textureFormatReadable(E.format),I.__typeReadable=ut.textureTypeReadable(E.type)),I}this.readRenderTargetPixels=function(E,I,V,N,O,de,we,fe=0){if(!(E&&E.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(me=me[we],Array.isArray(me)&&(me=me[0])),me){he.bindFramebuffer(F.FRAMEBUFFER,me);try{const Se=E.textures[fe],Ue=Se.format,ze=Se.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);const Ee=Hl(Se);if(Ee.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=E.width-N&&V>=0&&V<=E.height-O&&F.readPixels(I,V,N,O,se.convert(Ue),se.convert(ze),de)}finally{const Se=ee!==null?Ie.get(ee).__webglFramebuffer:null;he.bindFramebuffer(F.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(E,I,V,N,O,de,we,fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(me=me[we],Array.isArray(me)&&(me=me[0])),me)if(I>=0&&I<=E.width-N&&V>=0&&V<=E.height-O){he.bindFramebuffer(F.FRAMEBUFFER,me);const Se=E.textures[fe],Ue=Se.format,ze=Se.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);const Ee=Hl(Se);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const We=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,We),F.bufferData(F.PIXEL_PACK_BUFFER,de.byteLength,F.STREAM_READ),F.readPixels(I,V,N,O,se.convert(Ue),se.convert(ze),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const vt=ee!==null?Ie.get(ee).__webglFramebuffer:null;he.bindFramebuffer(F.FRAMEBUFFER,vt);const ot=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ld(F,ot,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,We),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,de),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(We),F.deleteSync(ot),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,I=null,V=0){const N=Math.pow(2,-V),O=Math.floor(E.image.width*N),de=Math.floor(E.image.height*N),we=I!==null?I.x:0,fe=I!==null?I.y:0;Pe.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,we,fe,O,de),he.unbindTexture()},this.copyTextureToTexture=function(E,I,V=null,N=null,O=0,de=0){let we,fe,me,Se,Ue,ze,Ee,We,vt;const ot=E.isCompressedTexture?E.mipmaps[de]:E.image;if(V!==null)we=V.max.x-V.min.x,fe=V.max.y-V.min.y,me=V.isBox3?V.max.z-V.min.z:1,Se=V.min.x,Ue=V.min.y,ze=V.isBox3?V.min.z:0;else{const qe=Math.pow(2,-O);we=Math.floor(ot.width*qe),fe=Math.floor(ot.height*qe),E.isDataArrayTexture?me=ot.depth:E.isData3DTexture?me=Math.floor(ot.depth*qe):me=1,Se=0,Ue=0,ze=0}N!==null?(Ee=N.x,We=N.y,vt=N.z):(Ee=0,We=0,vt=0);const at=se.convert(I.format),Nt=se.convert(I.type);let _e;I.isData3DTexture?(Pe.setTexture3D(I,0),_e=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Pe.setTexture2DArray(I,0),_e=F.TEXTURE_2D_ARRAY):(Pe.setTexture2D(I,0),_e=F.TEXTURE_2D),he.activeTexture(F.TEXTURE0),he.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),he.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),he.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);const zt=he.getParameter(F.UNPACK_ROW_LENGTH),Ke=he.getParameter(F.UNPACK_IMAGE_HEIGHT),Ri=he.getParameter(F.UNPACK_SKIP_PIXELS),Qt=he.getParameter(F.UNPACK_SKIP_ROWS),dr=he.getParameter(F.UNPACK_SKIP_IMAGES);he.pixelStorei(F.UNPACK_ROW_LENGTH,ot.width),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ot.height),he.pixelStorei(F.UNPACK_SKIP_PIXELS,Se),he.pixelStorei(F.UNPACK_SKIP_ROWS,Ue),he.pixelStorei(F.UNPACK_SKIP_IMAGES,ze);const fi=E.isDataArrayTexture||E.isData3DTexture,Pi=I.isDataArrayTexture||I.isData3DTexture;if(E.isDepthTexture){const qe=Ie.get(E),Pt=Ie.get(I),An=Ie.get(qe.__renderTarget),pt=Ie.get(Pt.__renderTarget);he.bindFramebuffer(F.READ_FRAMEBUFFER,An.__webglFramebuffer),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let yt=0;yt<me;yt++)fi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(E).__webglTexture,O,ze+yt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(I).__webglTexture,de,vt+yt)),F.blitFramebuffer(Se,Ue,Se+we,Ue+fe,Ee,We,Ee+we,We+fe,F.DEPTH_BUFFER_BIT,F.NEAREST);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||Ie.has(E)){const qe=Ie.get(E),Pt=Ie.get(I);he.bindFramebuffer(F.READ_FRAMEBUFFER,y),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let An=0;An<me;An++)fi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.__webglTexture,O,ze+An):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qe.__webglTexture,O),Pi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pt.__webglTexture,de,vt+An):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pt.__webglTexture,de),O!==0?F.blitFramebuffer(Se,Ue,Se+we,Ue+fe,Ee,We,Ee+we,We+fe,F.COLOR_BUFFER_BIT,F.NEAREST):Pi?F.copyTexSubImage3D(_e,de,Ee,We,vt+An,Se,Ue,we,fe):F.copyTexSubImage2D(_e,de,Ee,We,Se,Ue,we,fe);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Pi?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(_e,de,Ee,We,vt,we,fe,me,at,Nt,ot.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(_e,de,Ee,We,vt,we,fe,me,at,ot.data):F.texSubImage3D(_e,de,Ee,We,vt,we,fe,me,at,Nt,ot):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,de,Ee,We,we,fe,at,Nt,ot.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,de,Ee,We,ot.width,ot.height,at,ot.data):F.texSubImage2D(F.TEXTURE_2D,de,Ee,We,we,fe,at,Nt,ot);he.pixelStorei(F.UNPACK_ROW_LENGTH,zt),he.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ke),he.pixelStorei(F.UNPACK_SKIP_PIXELS,Ri),he.pixelStorei(F.UNPACK_SKIP_ROWS,Qt),he.pixelStorei(F.UNPACK_SKIP_IMAGES,dr),de===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&F.generateMipmap(_e),he.unbindTexture()},this.initRenderTarget=function(E){Ie.get(E).__webglFramebuffer===void 0&&Pe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Pe.setTextureCube(E,0):E.isData3DTexture?Pe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Pe.setTexture2DArray(E,0):Pe.setTexture2D(E,0),he.unbindTexture()},this.resetState=function(){J=0,L=0,ee=null,he.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}const nm="data:application/octet-stream;base64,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DAANAAcACwAPAAcADQANAB8ADwARABAACQAHABgACAAHAA8AGAAIABEACQARAAgAEgASAAgAGAATABsAFAAUABsAHAACABUAEwAUABwABAAMABUAAgAEABwAHgAMAA4AFgANAB4AHwAQACAADgAfABcADwARACAAEAARACcAIAAXABgADwAmABgAFwARABIAGQASABgAKAATABoAGwAbABoAIQAVAB0AGgAVABoAEwAjAB0ADAAMAB0AFQAcACIAHgAMABYAIwAOACUAFgAuAB8AHgAgACUADgAlACAAJwAkABcAHwAZACcAEQAmACgAGAAyABkAEgAyABIAKAAqABsAIQAqABwAGwAiABwAKwAeACIALgA1AB8ALgA1ACQAHwAkACYAFwA8ACYAJAAxABkAMgAhABoAMwAqACEAMwAsACkAHQAdACkAGgAcACoAKwAsAB0AIwBBACIAKwAtACIAQQAtAC4AIgAWAC8AIwAlAC8AFgA7ACQANQAnADAAJQA3ACcAGQAyAEQAMQAoAD0AMgA9ACgAJgBWADIAPQApADMAGgAzADkAKgA5ACsAKgBCACwAIwA0AEIAIwA0ACMALwBHAC4ALQBHADUALgA6ADsANQAvACUAMAA7ADwAJAAwACcANgA2ACcANwAZADEANwA9ACYAPAApADgAMwA4AEUAMwBFADkAMwApACwAPwBAACsAOQBBACsAQABCAD8ALABRAC0AQQBRAEcALQA6ADUARwA8ADsASgAxAEQAPgBEADIAVgBNADgAKQA/AE0AKQBOAEAAOQBlAEEAQABDAEIANAAvAEMANAAvAEkAQwAwAEkALwA7ADoASAA3AEsANgBUADwASgBUAD0APABFAE4AOQBGAE0APwBBAGUAUQBmAEcAUQBTADoARwA7AEgAWwBKADsAWwBLAFUANgA2AFUAMABfAFYAPQBfAD0AVAA3AFcASwAxAFcANwBEAGIAPgBEAFYAawBNAEwAOAA4AEwARQBMAFgARQBFAFgATgBPAGUAQABOAE8AQABGAD8AUABCAFAAPwBSAFAAQgBkAFEAZQBCAEMAUgBaAEcAZgBHAFoAUwBJAFwAQwBTAEgAOgAwAF4ASQBKAFsAXQBKAF0AcgBVAF4AMABUAEoAcgBhAFUASwBLAFcAYQAxAGIAVwAxAD4AYgBEAGsAYgBNAEYAWQBNAFkATABYAE8ATgBQAFkARgBRAGQAZgBDAGcAUgBcAGcAQwBTAFsASABqAGsAVgBqAFYAXwBVAGEAYABXAGIAYwBMAFkAbABMAGwAWABYAHoATwBlAG4AZABmAGQAbgB9AFMAWgBcAGgAZwB/AFsAUwBbAH8AcABJAGgAXABJAIEAaABwAF0AWwBeAIEASQBeAGkAgQByAF8AVABfAHIAggBeAFUAYAB3AGAAYQBXAHcAYQB5AHcAVwBXAGMAeQBiAHUAYwBiAGsAdgBsAHoAWAB6AHsATwBlAE8AewBQAG0AWQBlAHsAbgBSAG0AUABvAG0AUgBuAHwAZgBmAHwAiQBSAGcAbwCJAFoAZgB9AFoAiQCKAFMAfQCKAH8AUwBdAHEAcgBzAF4AYABfAIIAagBqAHYAawB3AHQAYABiAHYAdQBjAHgAeQCQAHgAYwCQAGMAdQCEAGwAWQBsAIQAhQBsAIUAegBZAIcAhAB6AIYAewBtAIcAWQB7AHwAbgCUAIoAfQBoAH4AZwCKAHAAfwCKAIsAcACAAHAAiwBdAHAAgABxAF0AgABxAIwAcgCMAIIAcgBpAF4AcwBzAGAAgwB0AIMAYACPAHQAdwB5AI8AdwCQAHUAdgB5AHgAjwCGAHoAhQCTAHsAhgB7AJMAiAB7AIgAfAB8AIgAiQBvAJUAbQCUAH0AiQBnAH4AbwCUAIsAigBpAKMAgQBzAJkAaQCNAIIAjAB0AI4AgwCPAI4AdACEAJsAhQCFAJEAhgCbAJEAhQBtAJIAhwCEAIcAkgCRAJMAhgCcAJMAkQCdAIgAkwCVAJIAbQCIAJ0AnwCfAIkAiACfAJQAiQCfAKAAlAB+AJUAbwCWAIsAoACLAJQAoABoAJgAfgCYAL0AfgCXAIAAiwCXAIsAlgBxAJcAogCXAHEAgACBAJgAaABxAKIAjACjAJgAgQCuAKMAaQCsAIwAogCZAK4AaQCsAI0AjACZAHMAgwCNAKUAggCCAKUAagC2AI4AjwC1AJAAdgCaAJEAmwCSAJ4AhACEAJ4AmwCaAJwAkQCdAJMAnACeAJIAlQCcAKYAnQCdAKYAnwCeAJUAtwCmAJwAoQCmAKAAnwB+AKkAlQC3AJUAqQChAJcApgCmAJcAlgCmAJYAoACiAJcAqgCyAKIAqgCyAKwAogCDAKQAmQCDALwApACDAI4AvAClAHYAagB2AKUAwQB2AMEAtQDKAI8AeACvAHgAkACnAJsAngCoAJoAmwCnAKgAmwCoAJwAmgCwAJ4AtwCoAKEAnACeALAApwCrAKgApwCoAJcAoQCrAKoAqACqAJcAqACYAKMArQCjAK4ArQCkAK4AmQC7AI0ArAC7AM4AjQDOAKUAjQC2ALQAjgDKALYAjwB4AK8AygCvAJAA7wDvAJAAtQC4AKcAsAC9ALEAfgB+ALEAqQCrAKcAuAC5AKoAqwC9AJgAugDIAKoAuQCyAKoAyACYAK0AugCuALMArQC7AKwAsgCOALQAvAClAMAAwQDDALAAtwDEALAAwwCwAMQAuADFAKsAuACpALEAwwCpAMMAtwDFALgAxAC5AKsAxQCzALoArQDIALsAsgDMALsAyACuAL4AswCkAL4ArgCkAL8AvgC8AL8ApADGAMgAuQDJAM4AuwC8AM8AvwDOAMAApQC0AM8AvADBAMIAtQC2AMoA0ACxAL0A1QDTAMUAxAC6ANUAvQDGAMUA0wDGALkAxQCzAMcAugC+AMsAswDJALsAzAC/AM0AvgDAAN0AwQC0ALYA0ADrAMQAwwCxANIAwwDEAOsA0wDHANUAugDTANQAxgDLAMcAswDMAMgA2gDPAM0AvwDOAO0AwADtAN0AwADdAMIAwQAnAbQA0ADvALUAwgDRANAAygAEAa8A7wDrAMMA0gDUANoAyADGANQAyADMANoA1gDWAMkAzAABAckA1gDNAMsAvgDNANcAywDbAM4AyQDPANgAzQDcANgAzwDbAO0AzgDPALQA3ADcALQA7gDCAGgB7wCxANUAEgHSALEA/wDSAP8A6wATAdMA6wCxABIB/wDTABMB1ADZANUAxwDLANkAxwDsANsAyQC0ACcB7gADAdAA0QDRAMoAfQF9AcoArwDhAOAA3gDhAN4A3wDjAOEA3wDjAN8A9ADlAOAA4QDkAOMA9ADlAOYA4ADiAOUA4QDjAOIA4QDnAOMA5ADqAOYA5QDqAOUA4gDiAOMA5wD3AOcA5AD5AOYA6gDpAOIA5wDqAOIA/gD+AOIA6QDnAOgA6QDrAAABEwETARQB1ADUABQB2gDWANoAFQHXANkAywDNANgA1wABAewAyQACAe0A2wADAScB0ADxAAYB8ADeAPEA8ADfAPAA8wDyAPEA3gDfAN4A8ADgAPIA3gDzAPQA3wDmAPUA4ADgAPUA8gDkAPQACwHmAPYA9QD3AOQACwH5APYA5gD3AOgA5wAPAfYA+QD4AA8B+QDqAPoA+QDoAPcAIgHoACIBEAH4APkA+gDqAP4A+gDpAOgA/gD8APoA/gDoABABEQH7AP4A6AD7AOgAEQH9APwA/gD/AAAB6wDZADYB1QDVADYBEgEVAQEB1gDYADgB1wA3AewAAQHsAAIB2wDtABcB3QACARcB7QCvAAQBfQHxABkBBQEHAQYBKQHxAAUBBgHwAAYBBwHyABkB8QDzAPAABwHyAAgBGQHzAAcBCQEKARwB8gDyABwBCAHzAAkB9AD1AAoB8gAdAfQACQEdAQsB9AD1AAwBCgH1APYADAENAQsBHwENAfcACwEOAfcADQEPASEB9gD2ACEBDAEiAfcADgEPAfgAIwEQASIBMQFEAfgA+gBEAfoA/AD+APsA/QAlAfsAEQH9APsAJQEVAdoAFAHXAGMB2QABARUBFgEWATcBAQHYACYBOAHcACYB2ADcAO4AZgE5ARcBAgFLAcIA3QBMAScBAwEFARkBKAEFARgBBgEGARgBKQEIARoBGQEHASkBGwEIASoBGgEHARsBCQEcASoBCAEJARsBKwEJASsBHQEtAQsBHQEMAR4BCgEtAR8BCwENAR8BQAEhASABDAEvAQ0BQQENAS8BDgEPATABIQEvASIBDgEiAS8BQgEjATABDwFEASMB+AAQATEBEQEzASUBEQFbAREBMQEzAREBWwEkAUQB/AD8AP0AJAESAWAB/wD/AGABSAEAAf8ASAEUARMBSQHZAGEBNgE4AWMB1wAmAdwAZgFLAd0AFwHRAEwBAwEZARoBKAEFASgBGAEcAT0BKgEcASwBPQEKAR4BHAEcAR4BLAEdASsBLQEfAS0BQAEMASABHgENAUABQQEhAS4BIAFWAS8BQQEhAVgBLgEhATABWAEvAVYBQgFCATEBIgFDATABIwFEATIBIwEzAVsBRQFGAUQBJAE0ASQB/QAlATUB/QD9ADUBNAE1ASUBMwEzAUUBNQFJARMBAAESATYBYAE3AQIB7ABKAQIBNwEEAe8AaAEoAU4BGAEYATsBKQE8AToBGgEaAToBKAE7AWoBKQEqATwBGgEpAWoBGwFqAVEBGwE9ATwBKgEbAVEBUwEbAVMBKwEeAT4BLAErAWsBLQEtAWsBPwFtAT4BHgEtAT8BQAEgAW8BHgEeAW8BbQEgAVUBbwEuAVUBIAEuAVgBVQFVAVgBVwEwAUMBWAFCAVoBMQEjATIBQwFaAVsBMQEyAVwBQwFbAXIBRQFEAUYBMgEkAUcBRgE1AUUBXgFHASQBXwE0AV8BJAFeATQBNQFfATQBXgFIAXcBAAEAAXcBSQE2AWEBYAFjAYoB2QDZAIoBYQFJAWIBFAEVARQBYgEWARUBYgGLATcBFgFmAWUBJgFKATkBAgG3ATkBSgG4ATkBtwHuACcBegF6AScBTAHCAEsBaAEoAU0BTgEYAU4BTwE6AU0BKAEYAU8BOwE6ATwBUAFSATwBPQE9ASwBUgFrASsBUwE/AVQBQAFUAUEBQAFBAVQBcAFWAUEBcAFCAVYBWQFZAVoBQgFYAUMBcQFDAVwBngFdAVwBMgFGAV0BMgFFAXIBcwFgAXYBSAFiAbQBFgG0AYsBFgEmAWQBOAGLAUoBNwFlAWQBJgFmAe4AjQG4ARcBOQGNAe4AegGPAUsBFwGPARcBuAHRAGcBTAFLAZABaAEEAXsBfQF8AXsBBAF8AQQBaAF8AWgBkAFNAcEBTgFQAWkBOgE6AWkBTQFPAYEBOwE7AYEBagE8AZYBUAFSAZYBPAFRAZcBUwEsAWwBUgGXAWsBUwFsASwBPgE+AW0BbAFrAZoBPwFvAW4BbQFVAYMBbwFWAXABnAGcAVkBVgFYAXEBVwGFAVoBWQFDAZ4BcQFaAXIBWwFyAVoBhgFyAaABcwF0AV0BRgFHAXUBRgFGAXUBdAFFAXMBXgFHAV8BdQFeAYcBXwHMAV4BcwFgAXgBdgF2AYgBSAGIAXcBSAFgAWEBeAGKAXkBYQFhAXkBeAE4AbUBYwFmAYwBZQGNAYwBZgFMAWcBegGPAZABSwF9AWcB0QB+AX0BewGRAX4BewGRAXsBfAF/AU4BwQFNAWkBwQFOAX8BTwFQAYABaQFPAcQBgQGBAVEBagH1AZcBUQFsAZgBUgHGAWsBlwHGAZoBawFtAYIBbAFtAW4BggH2AT8BmgH2AVQBPwFUAfYBmwGDAW4BbwGbAXABVAFXAYMBVQFxAYQBVwFaAYUBhgFdAZ8BXAGGAaABcgFzAaEBzAFfAaMBdQHMAYcBXgF3AYgBSQGIAbIBSQGyAbMBSQFJAbMBYgGJAXkBigGzAbQBYgG1AYoBYwFkAbUBOAFKAYsBHQIdArcBSgG5AY8BuAGNAXoBjgG7AXoBZwF9AbsBZwF+AbsBfQGRAXwBkAGRAZABkgF+AZMBvgGRAZMBfgHBAZMBfwFpAZQBwQFPAX8B8AGAAZQBaQGWAYABUAGVAVEBgQFRAZUB9QGYAZYBUgFsAZkBmAGCAZkBbAHHAZkBggEoApsB9gGbAZwBcAFXAcoBgwHKAVcBhAGcAcsBWQFZAcsBhQGeAZ0BcQH7AYYBhQGeAVwBnwGhAXMBoAGjAaIBdQGHAaMBXwHMAaEB/gHPAacBzgGoAaQBpgGmAaQBpQGmAaUBpwGpAaYBpwGpAacBzwGqAagBpgGqAaYBqQHVAakBzwHVAc8B0QGrAaoBqQGqAdQBqAGrAakB1QGrAawBqgGvAasB1QGuAdQBqgGuAaoBrAGtAawBqwGtAasBrwHaAa4BrAHaAawB3AHcAawBrQGxAbABiAF5AXYBeAF5AbEBdgGIAXYBsQGwAbIBiAG1AYkBigEeArgBtwG6AY4BegF6AbsBugGPASACkAGPAbkBIAKQASACIgK7AX4BvQGSAbwBkQGQAbwBkgEiArwBkAF+Ab4BvQHCAZEBvAGTAZEBwgG8Ab8BwgHAAb4BwQHBAb4BkwF/AZMBwgHwAX8BwgGUAcABwQGUAYABwwFPAfABWgJPAVoCxAHzAYEBxAGBAfMBlQGYAfQBlgHFAZgBmQHGAZcBqQKZAYcCxQHGAVwCmgHIAYIBbgFuAckByAGDAckBbgGDAcoByQEoApwBmwGcASkCywFxAfkBhAHLAfsBhQH8AZ0BngGfAfwBngFgAvwBnwGGAf0BoAEsAp8BXQGgASsCoQEsAl0BdAH+AaEBKwItAnUBogGHAcwB/wH/AaMBhwHQAc0BpAGkAc0BpQGlAc0BAAKlAQACAQIBAs4BpQHOAQECMQLOAacBpQHPAc4BBAKoAdABpAHPAQQC0QGoAdIB0AHUAdIBqAHTAdUB0QHUAdYB0gHXAdUB0wGvAdUB1wHUAdsB1gGuAdsB1AGvAdcB2QGvAdgBrQGvAdkB2AHaAdsBrgEIAtoB3AHcAa0BBwIHAq0B2AEJAtoBCALgAd4B3QHgAd0BDwLgAQ8C3wHiAd4B4AHhAeAB3wHkAeAB4QHjAeIB4AHlAeAB5AHlAeMB4AHmAeUB5AHnAeUB5gHnAeYBFwLoAecBFwLpAegBFwLqAegB6QHqAbEB6wGxAeoBsAHqAekBsAGwAekB7AHtAesBeQF5AesBsQGyAbAB7AGyAewBswGJAe0BeQHsAbQBswHuAbQB7AHuAYsBtAGLAe4BHQIdAhwCtwFlAbYBZAFlAaYCtgF+ArcBHAKMAaYCZQF+Ah4CtwEeArkBuAGOAe8BjQFXAiACuQEhAroBuwEhArsBvQG/AbwBIgK+AfIBvQHwAb8B8QHAAfIBvgHwAcIBvwFaAvAB8QHDAfIBlAGUAfIBwAFbAvMBxAGWASQCgAGYAcUB9AH1AakClwGpAiYCxgFcAsYBJgLHAYcCmQHHAYIByAFcAvYBmgFeAvYBXAL3AZwBKAIpApwB9wHKAYQBXwKEAfkBXwKdAfkBcQH6AfkBnQH7ASoChgEqAv0BhgErAqAB/QEsAnQBswKzAnQBdQGzAnUBLQJiAqIBowH/AWICowFhAv8BzAEuAs0BAgLNAS4CAALQAQMCAgLQAQICzQExAgQCzgEEAjQC0QEFAgMC0gHSAQMC0AHRATUC0wHRATQCNQLWATgC0gHSATgCBQLTATUCOQLXAdMBOQLWAdsBPALXAQYC2QHYATsCBwI7AtgB2QEJAtsB2gEHAj0C3AE9AggC3AEKAgkCCAIKAggCCwIIAj0CCwINAkMCRgIOAkYCRwIQAkUCDgIQAg4CDwIPAg4CRwLeAUoCEALdARACDwLeARAC3QHeARECSgJHAt8BDwLfAUcCTAJHAnICTALiARIC3gHeARICEQITAt8BTALhAd8BEwIUAhIC4gHjARQC4gEVAuEBEwLnAeMB5QHkAeEBFQIWAhQC4wEWAuMB5wEVAuYB5AFQAuYBFQJQAhcC5gHnAegBFgIYAhcCUAIaAhYCGQIZAhYC6AEYAukBFwLqARkC6AEZAusBGgLrARkC6gEYAuwB6QHtARoC6wEaAu0BGwLsARgCUwKJARsC7QFTAu4B7AFVAhsCiQG1AVUCiQEcAu4BUwIcAh0C7gFkAVUCtQFkAbYBVQLvAYwBjQGOAR8C7wFXArkBHgK6AR8CjgFYAiECvQFZAr8BIgLyAVgCvQFZAvEBvwFaAvEBWQJbAsQBWgKAASMCwwEkAiMCgAGoAvUBlQGnAqgClQH0ASQClgGpAvUBqALFASUC9AEmAqoCXAIoAvYBXgIoAl4CiQLKAYoCyQH4AYoCygH4AcoBXwIpAq4CywHLAYwC+wH8AfoBnQEqAvsBjALOAmACnwHOAp8BLAIrAo4C/gH+AWECzAGiAZACLQKiAWICkAIuAi8CAAIvAmMCAAIAAmMCAQJjAjACAQIBAjACMQIwAjICMQIyAjMCMQIzAgQCMQIzAjQCBAJmAjQCMwIDAgUCZwI2AgUCOAI3AjkCNQLWATwCOAI6AgYC1wE6AtcBOQLZAWoCOwLZAQYCagLbAT8CPAIHAj4CPQIHAmsCPgJrAgcCOwI/AtsBCQI9AkACCwJtAj0CPgJAAj0CbQJsAj8CQgJCAj8CCQIKAkICCQINAgoCCwINAgwCCgILAkMCDQJDAgsCQAJDAkACQQIMAkICCgJuAkMCQQJFAkICDAJEAkICRQJGAgwCDQJIAkYCQwJwAkMCbgJFAgwCRgJIAkMCcAIOAkUCRgJGAkgCRwJJAkgCcAIQAkQCRQJHAkgCSQJKAkQCEAJyAkcCSQIRAksCSgJyAnMCTAJ0AkwCcwJ0AhMCTAIUAk4CEgJNAhMCdAIVAhMCTQIWAk8CFAIUAk8CTgJNAlACFQJQAk0CdwIWAnoCTwJRAlACdwIaAnoCFgJSAlACUQJSAhgCUAIbAnkCGgJ7AhgCUgJTAhgCewJTAnsCHAJUAhwCewJ+AhwCVAJWAh4CfgJWAlcCHgKAAiACVwIgAscCIgKAAscCIALHAlkCIgJZAoMCWgIjAiQChQJbAoQC8wGEApUB8wH0AYYCJAL0ASUChgKHAiUCxQFdAscByAHIAScCXQJcAogCXgLIAckBJwIoAokC9wFfAg8D+AGvAowCywGNAmACzgLrAisC/QGOAisC6wKzAs4CLAJhAv4BjgKQArMCLQL/AY8CYgJhAo8C/wECApECLgIvAi4CkQIyAmUCMwKVAmQCAwICAgMCZAKUAjMCZQJnApUCAwKUAmYCMwI0AmYCtQIFAjYCZwK1AjUCNAI3AjUCtQI2AjgClgLUAjkCNwI4AjwClgLUAmgCOQKWAjwCaQJoAjoCOQJqAgYCOgJsAjwCPwI+AmsCuQJrAjsCagK5Am0CPgKYAkACbQJCApoCbAKcApoCQgKYAkECQAKbAm4CQQJvApwCQgJuApsCnQJEAm8CQgJuAp0CcAJEAksCbwJKAksCRAJwAp0CngJwAp4CSQKeAqACSQJJAqACcgIRAnECSwIRAqECcQJzAnICoAISAqECEQKhAhICdQJOAnUCEgJNAnQCdgJPAngCTgJOAngCdQJNAnYCdwKiAngCTwJ6AqICTwIaAnkCegJRAqQCUgKkAnsCUgJ5AhsCfAJVAnwCGwJ9AlQCewJVArYBfAK2AaYCfAJ9An4CVAKMAX8CpgLvAX8CjAG6ASECHwKCAoECWAKBAiECWAKDAlkCxwJYAvIBggLyAcMBggKDAlsCWgIjAskCwwEkAoYChQKnApUBhAKoAgwDqQLKAiYCqQKrAiUChwKqAiYCygJdAocCxwGIAlwCqgKqAg0DiALJAawCJwLoAokCXgLpAvcBiQL4AQ8DigL3Aa0CKQKuAikCrQL5AYsCXwL5AfoBiwKuAq8CywHMAvoB/AGNAvwBYAKxAv0BKgLrAv0BsQKyAs4CswKPApACYgKRApICLwIvApICYwKSAtECYwJjAtECMAKRAgICkwLRAjICMAICAmQCkwLSAmUCMgK1AmYClALUAjcCtQL1AjoCaAJpAjwCmQJqAjoClwKXAjoC9QKZAjwCbALXAm0CuQJtAtcCmAKZAmwCmgKYAroCQQK6ApsCQQJLAp8CbwJxAp8CSwLbAp4CvQKeAtsCoAKgAt0CdAJzAqACdALdAnYCdALdAr4CdgK/AncCdgKiAqMCeAK/AlECdwLAAlECvwJ6AqMCogJ5AqMCegJ5AsECowLAAqQCUQJ8AsECeQKkAn0CewKmAqUCfAJ9AuMCfgLjAlYCfgLDAlYC4wLvAR8CfwLDAlcCVgLDAoACVwIfAiECxQLFAiECgQLHAoACxgLDAckCggIjAoUCyQKEAlsCCAMLA4YCJQLKAqkCDAPLAqsChwINA6oCygJdAssChwLmAl0CJwJeAogC6AKKAqwCyQH3AekCrQKtAhADrgIRA68CrgKLAvoBzAKwAowCrwKwAioCjAKxAioCsALMAvwBjQJhAo4CFAPsArICswLtArMCkAKPAs8CkAJhAjEDjwIWAzIC0QIWA9ICMgKTAmQC8AJkApUC8ALwApUCtAK2ApUCZwK1ApQC8QK2AmcCNgKWArYCNgJpAtUClgLzAmgC1ALVAmkCtwJpApkCtwKZAtYCtwL2AmoClwK5AmsCuAK4AmsCagK4AmoC9gK6ApgC1wKaArsCmQKcArsCmgLYApsCugKbAtgC2QJvArsCnAJvArwCuwL6ApsC2QKbAvoCnQKfArwCbwL6Ap4CnQK9Ap4C+gJxAqECnwL9Ap8CoQLbAvwCoAJ1At4CoQJ4At4CdQJ2Ar4CvwKjAt8CeAK/Ah8DwALBAgEDowLhAqQCwAJ8AsICwQJ8AqUCwgLiAqQC4QLiAn0CpAKmAuQCpQKmAn8C5ALiAuMCfQLGAoACwwLEAh8CxQKBAoICyAKDAscCBwOCAskCyAIIA1sCgwILAwkDhgKFAoYCCQMKA6gCpwIKAwwDqAIlAiQDCwMkAyUCqwLmAssCXQInAqwC5gLoAukCiQKKAg8DKAMqAw8DXwJfAosCKgMQAxEDrgLOAs0CjQIUA44C6wKzAu0C7AIxA2ECTQNNA2ECFAPtApACzwLuApECkwKRAtACkgLQAu8CkgLvAtECkgIVAxYD0QJlAtICGQOUAmUCGQOUAhkD8QK2ArQClQK2AjMDtALyArUC8QK1AvIC0wLTAtQCtQKWAtUCtgLTAvMC1AJoAvMC9AL1AmgC9AKXAvUC9gK5AvgC1wL4ArkCuAK7AtYCmQI5A7oC1wLYAroCOQOfAvkCvAIdA70C+gIdA9sCvQLcAtoCnwLbAh0D+wKfAv0C3AL8AtsC+wLeAv0CoQL8At0CoAL8Ar4C3QJ4Av8C3gLfAv8CeALfAqMCAAPgAsACHwMBAwADowLCAgEDwQLgAuECwALCAqUC5ALiAgMD4wJ/AsQC5AIDA8MC4wIfAsQCfwIDA+UCwwLlAsYCwwKBAsgCIgOBAiIDxQLGAgcDxwKFAmIDyQIIA2MDhAJjA6cChAIMAyUDygInA60C6QJKA4sCKwOLAswCKwOvAhIDsAIsA7ECsAKNAi0DzAITAy0DjQLNAhMDjQLqAusCsQJLA80CzgIvA+sC6gKyAksDzgIvAxQD6wIxA88CjwLuAtACkQLvAhUD0QLwAu4CkwIzA7YCTgPVArcCNgPWAjYDtwLWAvcCNgP2AvUCNwP4ArgCOAM5A9cC+AK7AhwD1gIbA9kC2AK8AhwDuwJSA9kCGwO8AvkCHANSA/oC2QKfAtoC+QI9A/sCHQM/A9wC/QLeAv4C/QI+A74C/AJAA74CPgP+At4C/wK+AkADQQNBA78CvgJBAx8DvwIBA0UDAAPgAgID4QLCAlwDAQPkAiADwgIhA+IC4QIhAwMD4gLEAiAD5AIgA8QCBAMEA8QCBQMFA8QCxQIiAwUDxQJgA8YC5QIGA8YCYAMHA8YCBgMGA4MCBwMGAwgDgwJiA4UCIwOFAgkDIwNjA54DpwKeAwoDpwJkAw0DygLnAssC5gKIAg0DSANIA+gCiAKsAg4D5gJJA+gCSAOsAiYDDgOKAiYDrAIpAygDDwMnAxADrQIqAykDDwMRAxIDrwItAysDzAIsA7ACEgMsA+oCsQJoA7IC7AJoA+wC7QLQAmsD7wIXA+4C8AIYAxcD8AK0AhgD8ALVAk8DtgLzAtMCNQP0AvMCUAM3A/UC9AI3A4wD9gIaA/gCOAP3AtYCHAM5AxsD2AI8A/oCUgMdA/oCPAMeA9oC3AJXA/sCPQMeA9wCPwP8AvsCPgP+Aj8D/QLfAkMD/wJCAx8DQQMAA0MD3wIBA1wDRQMCA1sD4QJbAyED4QIDA14D5QJgA+UCXgPIAmEDeQPIAnkDIgPIAskCYgMLA3oDCQMMAwoDJQMkA6sCfAOfA8oCJQNkA8oCnwOrAssCfAN8A8sCfQNHAw0DZANIAw0DRwMOA+cC5gJJA+kC6AIoAyYDigIqA4sCSgMQA2YDEQPqAiwDLgNMAxQDLwNNAxQDTANoAzADsgJqA2gD7QLPAmoD7QLAA88CMQPuAmsD0AJrAzID7wIyAxUD7wJtAxYDFQMWA24D0gJuAxkD0gJuA/ECGQOoA/ECbgMzAxgDtAKHA/ECqAM0AzMDTgPxAocD8gJPA04DtgI1A9MC8gI2A08D1QKKA/MCNQNQA/MCigM3A/QCUAOMAzgDuAL2AowDuAIaAzkD+AIcAzoD9wJRAzkDcQMbAzkDUQMcAzsDOgMcA/kCOwNRA1IDGwP5AlMDOwP5AlQDUwNVAx0DPAP5AtoCHgNVAz0DHQMeA1YDVAM+A/sCVwMeAz8DVgM/A/4CWANAAz4DdgNZA/4C/wJBA0ADdgP/AkMDWQNEAx8DQgMAA0UDQwMfA0QD4ALgAlsDAgMgA1wDwgIgAwQDXQMhA14DAwPIAmIDYQPWAwgDBgPWA2MDCAN6AyMDCQN6AwsDRgMLAyQDRgOgA30DywLnAqADywJJA6MD6QIoA7oDJgMnA+kCowMoAykDugMpAyoDSgMrA4ADSgMrAy0DggMSA4EDLAPNAi0DEwMvA+oCLgNLA7ICMAO/A2oDzwLAA78DzwJpA8ADMQNpAzEDTQMXA4QD7gJtA24DFgNPAzYDiwOLAzYD9wKLA/cCcANxAzkDGgM6A3AD9wKTAzwDUgNVAzwDkwP5Ah4DVAOUAz0DVQNXAz0DlAOVAz4DVwN1Az4DlQNYA/4CWQOZA0EDdgOZA0IDQQN3A0QDQgNFA1oDQwNFA1wDWgNEA1sD4AIgA10DXANbA3gDIQMFA18DBAMEA18DXQMiA18DBQNfAyIDeQOdA9YDBgMlAwoDngNGAyQDfAPnAqEDoAPnAg4DoQO4A0kDSAMmA2UDDgOjA0kDogN+AycDowMnA6QDEAMrA4IDgAOBA7sDLAO7Ay4DLAPhAy0DzQLhA80CSwNMA2cDTQNpA00DZwOEA2sD7gKmAzIDawMyA2wDFQNsA20DFQMXAxgDbwM0AxgDMwNOA4gDNAOJA/IChwM1A/ICiQM3A1ADxQONAzgDjAMaAzgDjQM6A48DcAM7A3IDOgOPAzoDcgNRA3EDkAORA1EDkAORA1IDUQNTA5IDOwORA5MDUgNUA5IDUwNUA64DkgPLA1UDkwNUA80DrgOUA1UDywNWA80DVAPNA1YDdANzA1cDlANXA3MDlQM/A5YDVgN2Az4DdQOXA5kDdgNDA7EDWQOZA3cDQgNcA5oDWgObA1sDRANcA9EDswNcA10D0QO0AyEDeAO0A14DIQNgA14DtAPTA2ADtAPUAwYDYAPTA9QDYAPUA50DBgPVA2IDtQNiA9UDYQNiAyMDtQPWA54DYwN7AyUDngO3A2QDnwO3A0cDZAO4A0gDRwMOA2UDoQO4A6IDSQMmA9sDZQO6A9sDJgMbBH4DowN+A6QDJwNKA38DKQNmAxADpANmAxIDEQNMAy8DvAMvAy4DvAOlA2cDTANoA2oDvgO/A74DagOEA4MDawODA6YDawNvA4QDFwNtA6cDbgOnA4YDbgOFA28DGANuA4YDqAOFAxgDNANOA6oDiANPA6oDTgNQA4oDxQPFA4wDNwOOAxoDjQOOA8gDcQOOA3EDGgPJA5EDkAM7A5IDcgPMA5QDywMyBJUDcwN0A1YDlgOvA3UDlQNYA5YDPwNZA5gDWANZA7ADmAOxA7ADWQNaA7EDQwNaA5oDsgOzA5oDXAObA3gDWwPQA3gDmwPSA10DXwOcA18DeQN5A2EDnAPWA9cDngMjA3oDtQN7A2QEJQO2A0YDfAOfAyUDZAR9A/wDfANHA9gDuAMpA38DugN/A0oDHgSAAx4ESgPcAxIDZgP9A4ADggOBAxID3APfA4IDLQO7A4ED3gPfAy0D4QO9A+EDSwO9A0sDMAO8A6UDTAP+AzADaAOmA+IDMgPiA2wDMgOEA28DwgOEA8IDgwNsA6cDbQOHA6gDwwPDA4kDhwOpAzUDiQOLA6oDTwPEAzUDqQM1A8QDigNwA6sDiwPFA4oDxANwA8cDqwPpA8YDjQONA4wD6QNwA48DxwOOA40DxgNxA8gDkAPJA5ADyANyA6wDjwOSA6wDcgOSA+4DrAPKA5EDyQPKA5MDkQOSA60D7gPLA5MDygOuA60DkgPMA/EDlANzA5QD8QPxA/MDcwPNA3QDzgPzAzIEcwOWA84DdAP3A5YDWAOXA3YDdQP3A1gDmAP4A5kDlwP4A3cDmQNaA7IDsQPQA7QDeAOcA9IDXwPTA7QDYwRhA9UDnAO1A3oD+wN6A0YD+wPXA3sDngP8A7YDfAPZA30DoAPYA0cDtwPaA6MDogMbBKMD2gN/A7kDugMdBNwDZgOAA/0DHgTdA4ID3wMuA7sDvAP+A70DMAP+A2gDvgMiBGkDZwNpBL4DvwPAAyMEvwMiBMADaQPBA4MDwgODA8EDpgPBA+IDpgPiA+MDbAPjA6cDbANvA4UDwgOGA6cD5AOGA+QD5gOoA4YD5gPnA4UDNAOoA+YDwwOIA+cDNAOIA6oD5wOpA4kDwwOLA6sDqgPFA+gD6QPpA4wDxQOPA6wDxwMHBI4DxgOOAysEyAPIAysECQTIAwkE7APsA8kDyAPvA8sDygOuA/ADrQOuAxEE8APNAxEErgP2A5cDdQMUBPgDlwOwA88DmAOwA/kDzwOxA/kDsAOyA/kDsQN3AxYERAMXBEQDFgQXBJsDRAPQA5sDFwRdA9ID0QN/BNYDnQO1A/sDigS3A58DZAR9A9kD/APZA6ADoQM5BNkDoQM6BLgD2AOiA7gDOgTbAxkEZQO6A7kD2wNlBH4DGwRlBKQDfgMdBGYDpAPdA/0DggPcA94DgQMfBLwDuwMfBLsD4AMgBOEDvQOlAyIEZwM9BL0D/gMjBGkEvwPCA/8DwQPCA4UDAATjA+QDpwPlAwAEhQPnA+UDhQPDA+YDAgQCBKkDwwMDBKoDqwOpAwIExAOrAwQEAwToA8UDxAPHAwQEqwPrAwQExwPGAwUE6gMHBMYD6gMFBMYD6QMrBI4DBwSsA+sDxwOsA+0D6wOsAwsE7QPJA+wDLgTuAwsErAMuBA0EyQMNBMoDyQMOBMoDDQTuA60DMATvA8oDDgTwAzAErQPLA+8DEATMA8sDEAQQBPEDzAPNA/IDEQQSBM0DzgOVAzIEeASvA5UDeAT0A3UDrwP1A5YD9wP0A/YDdQMUBJcD9gM1BHcD+AOzA9EDGATSAxgE0QOIBLQD0AOIBGMEtAOcA9UD+gN/BJ0D1AOKBDgEtQN/BNcD1gO2A/sDRgOABLcDZAT8A6IEtgOBBNgDtwOBBDoE2ANlAxkEoQMcBKQDZQQeBDsEfwM8BNwDHQS7A94D4ANoBCMEwANoBMADIgTBA/8D4gP/AyQE4gPiAyQE4wPCAwAE/wMkBEME4wPkA+MDQwTkA0MERAREBCYE5gPkA0QE5gMBBOUD5wMmBEgE5gPmA0gEAgSqAwME5wMBBOcDAwRMBMQDAgRMBOgDxAMFBOkDKAQoBOkD6AMIBAQE6wMGBAcE6gMGBCsEBwQIBOsD7QMJBCsECgQKBC0ECQQtBOwDCQTsAy0ELgQLBO4DDAQMBO4DWgRaBO4DMAQPBO8DDgTvAw8EEATwAzEEMAR3BPIDzQPxA5cE8wMSBHcEzQOXBDIE8wOWAxMEzgP0A68DeAT1AxMElgMVBPUD9wMVBPcDmAPPAxUEmAM1BBYEdwOyA2EE+QOaA2EEsgM2BGEEmgOzAzcEmgN9BNADFwQYBDcEswN9BIgE0AP6AxgEnAOcAxgE0gN/BNQD0wPVA7UDOASfBIsE1wPXA4sEewOLBGQEewOiBLQEtgONBIEEtwPaA6ID0QS5AxoE2wN/AzsEuQOkAxwEHQTfA6QE3QNmBN8D4QMgBGYE4QOQBLwDHwQhBCAEvQMhBL0DPQSlA7wDkARnBCIEpQORBCMEaAQlBP8DAAT/AyUEJARBBEMEJAQABD8EJQQ/BAAE5QM/BOUDJwQnBOUDAQREBEgEJgRHBAIESAROBAMEBARHBEwEAgRMBCgE6ANOBAQECARPBAUEKARSBAYEKQQpBAYE6gMpBOoDTwRPBOoDBQRQBAgELAQGBCoEKwTtAywECAQqBAoEKwRUBAoEKgQLBC8E7QMsBO0DLwQtBAoEVAQtBFcELgRXBA0ELgQLBAwELwRXBFsEDQRbBA4EDQQPBA4EWwQwBDEEWgQPBF4EEAQRBDEE8AMRBPIDMQReBHYEEATxAxAEdgQyBJcEMwQzBHgEMgT2A/QDegQ0BBQE9gPPA3sEFQTPA2AEewT5A2AEzwOZBDUE+ANhBGAE+QOaAzcENgR9BBcEFgT6A9UDOAR/BJ4EnwR/BJ8E1wPPBPsDoQT7A7YDoQSNBLcDgAShAxkEOQTRBKIDOgTzBBsE2gPdA6QE/QO6BNwDPATeA9wDugRmBKQE3wOlA5AEZwSnBP4DvgNpBKcEvgM+BGgEIgSRBGkEIwRABCQEJQRABEEEJARABCUEPwRCBEMEQQRBBGoEQgRCBEQEQwRCBEUERAQ/BCcERgRFBEgERAQnBEkERgRFBEcESAQBBEkEJwQDBE4EAQQBBE4ESQROBEoESQRLBEwERwRKBE4EcARLBE0EKARLBCgETAQpBE8ETQRNBE8EKARQBE4ECARwBE4EUARwBFAEUQRRBFIEKQRQBFMEUQRQBCwEUwRRBCoEUgRRBFMEKgRSBCoEBgQsBFYEUwRTBFQEKgQvBFYELARTBFYEcQRTBHEEVARXBC0EVARUBFUEVwRYBFYEWQQvBFkEVgQvBAwEWQRVBFsEVwRVBFgEWwRaBFwEDAQMBFwEWQRYBFkEcgRyBFkEXARYBHMEWwRcBFoEdQRzBA8EWwRdBFoEMQR0BA8EcwQPBHQEXgTyA18EMQR2BJcE8QMTBBIEzgP0A3gEeQQ0BPYDegSZBPgDFASaBBYENQQ2BHwEYQQYBH4ENwQYBGIEfgT6A2IEGASdBNMDYwSdBH8E0wOKBPsDzwT8A9kDogTZAzkEjgQiBdEEOgTbAxoEGQQbBPMEZQQ7BNIEuQMdBBwEJQWCBDsEHgSCBB4E/QNnBD4EIgSnBD0E/gNqBEAEPwRABGoEQQRrBEUEQgQ/BEYEagRqBGwEQgRCBGwEawRGBG0EagRqBG0EbARJBEoERgRGBEoEbQRsBG0EbgRsBG4EawRrBEcERQRrBG4ERwRKBG8EbQRtBG8EbgRuBEsERwRvBE0EbgRuBE0ESwRKBHAEbwRvBCkETQRRBG8EcARvBFEEKQRxBFUEVARYBHEEVgRxBFgEVQRyBHMEWARcBHUEcgRyBHUEgwRyBIMEcwRdBHUEWgR0BHMEgwR0BIUEXgQxBF8EXQSFBHYEXgRfBPIDdwSuBDMElwR6BPQDeQQVBMoE9QM3BHwENgSaBH0EFgRjBIgE7QTtBJ0EYwSKBB8FOASLBIwEZAS2A7QEoQSMBIAEZATZA44EogTxBIEEjQQiBToEgQQZBLUEOQS5A6MEGgSPBBwEZQSkBPUE/QO6BOAD3gNmBCAE0wQhBNMEIARnBL0EPgSnBLwEPQSoBKcEaQSRBKgEaQSGBHUEXQR1BIYEhAR1BIQEgwSEBIUEdASDBIQEdARdBF8EhgR2BK0ElwR3BBIExwQzBJgEeAQSBBMEyASYBHkEeAT1A68EEwQVBHsEygTsBBQENAQbBZoENQSbBO0EiAScBGIE+gOJBJwE+gP6AzgEiQSdBJ4EfwRDBY0EgAQaBLYEGQTSBKMEuQMlBRwEjwSCBPQEOwQlBTwEHQT1BIIE/QO6BDwEuQRJBaQEZgSQBB8E4AOUBIQEhgSSBIQElASGBJMElASEBJIEhQSSBJUEhQRfBJMEhgSWBJMEXwSFBK0EdgSVBK0EhQR3BJYEXwR3BMcElgQTBK8EyAR5BMkEegRgBIcEewRhBLAEYASxBDUEmQR9BJoEzATNBIgEfQSbBIgEzQR+BGIENwSJBDgEHwWKBM8EoASfBLIEiwQ5BLUEjgTxBCIFgQQjBdEEIgUjBdoD0QTzBNoDIwW3BI8EZQS5BDwEJQVmBNMESQWQBOADpQQ9BLsEIQSmBGgEPgQ+BL0EpgSUBKoEqQSUBKkEkgSrBJIEqQSqBJMErASTBKoElASVBJIEqwSTBJYErAQVBa0ElQStBBcFlwSuBJcEFwXIBMcEEgSuBJgEMwT1A8oE6wQ0BHoEyQTsBJkEFAQbBTUEsQQbBcwEmgQ3BM4EfATNBH0EzARiBM4ENwQeBZ0E7QSgBB8FigSyBIwEiwShBLQEQQVDBfEEjQS1BBkEtgRlBPMEtwRJBfUEpAS7BNMEIQS7BPYE0wS8BLsEPQSmBPcEaASRBGgE9wS/BNUE/QS+BNUEvwS+BL8EwgTCBL8EwATbBMIEwATDBMEEvgTDBL4EwgTEBMMEwgTEBMIE3ATcBMIE2wTdBMMExASpBOgExQSqBOgEqQTFBOkEqQSpBOkEqwSqBKwE6ASrBBUFlQSsBJYExgSYBBkFeQT1A+sErwQZBckEeQR7BIcEygTJBOwENARgBMsEhwSxBJkE7ARgBLAEywRhBHwEsAR8BM4EOwUeBT4FnQSdBD4FngQ+BbIEngSfBJ4EsgSyBLMEjATPBKEEQQW0BO8EQQUgBYAEjAQgBUMFgASiBNAEtAQ7BPQE0gT1BEYFggQnBeADugQnBaUE4ANnBJAEKAX3BKgEkQQpBf0E+wT8BNQE1QTVBNQE+wTVBPsE/QTXBPwE1QS/BP0E1gTXBNUEvgS/BNYEwATBBNcEvgTYBMAE1gTaBNkE1wTaBNcEwQTbBMAE2ATDBNoEwQQEBdoEwwTcBNsEAgXbBNgEAgXdBAQFwwTeBMQE3ATeBNwEAgXdBMQE3wTfBMQEBgUGBcQE3gQJBQQF3QTfBAYFBQUKBQkF3QTdBN8ECgUOBeAE4gTjBOIE4QTjBOEEDwXlBA4F4gTkBOUE4gTkBOIE4wTmBOQE4wTjBA8FEQUSBeYE4wTFBOUE5ATFBOQE5gToBOUExQTFBOYE6QTpBOYEEgXoBBQF5wTpBBIFEwWsBBQF6ATpBBMFqwQVBasEEwU3BcYElgQVBV8FrQSWBMcENwVgBRcFrQTHBMgE6gQYBRkFmAQ5BbEE7AQ7BbAEfASDBc0EzARiBB0FzgScBB0FYgSbBM0E7QS0BNAE7wSOBPAEogQhBSIF8QS2BPIEtQRpBfMEIwUaBGoFtgQaBKMEagW4BCUFjwRGBfQEggRGBfUERwVIBfUESQWQBKUEKAW8BIwFuwRKBbwEpwRKBacEqAT4BPkE1ATUBPkE+wT8BPoE1ATUBPoE+AT9BCkFKgXWBP0EKgXWBCoF/wT+BPwE1wQrBdYE/wTXBNkE/gQrBdgE1gQrBQAF2ATZBAMFAQXaBAMF2QRUBdgEAAUEBQMF2gTYBFQFAgUCBS4F3gQEBQgFAwUGBd4ELgUJBQgFBAXfBAcFCgUHBd8EBQXgBAgFCQUMBQgF4ATgBAkFCgXgBAoFCwULBQoFBwXiBOAECwXiBAsF4QThBAsFDQUQBeAEDgUQBQwF4AQNBQ8F4QQPBQ0FMgXlBBAFDgUPBTIFEQXlBDUFEAURBRIF4wToBOcE5QTlBOcENQUSBREFEwWsBBYFFAXGBBYFrAQTBV0FFQVgBa0EXwVhBTcFxwQYBa4EmAWYBK4EGAXqBMgErwTKBDgF6wSHBDgFygSwBDoFywSCBRsFsQSDBTwFzQQdBRwFzgScBD0FHQWJBD0FnASJBB8FhwVABbIEPgXPBEEFuAWzBO4EjAQgBYwE7gTQBEIF7wSiBPAE0AS1BIkFjgRoBSIFIQXzBEUFtwTSBGsFowT0BCQF0gS5BCUFogW5BCYFugQnBboEJgVsBUgFSQW9BGcEKAX4BEsF+QRMBfoEcQX6BEwF+ARLBfsE+QT7BEsFKQX8BP4EcQX8BHEF+gQqBSkFTgX/BCoFUAXZBCwF/gRQBSsF/wTZBAEFLAUrBVAFcwUrBXMFAAUDBS0FAQUABXMFVAVUBS8FAgUvBS4FAgUIBVcFAwUFBQYFMAUwBQYFLgV5BQcFBQUFBTAFeQUxBQcFeQUMBVcFCAUxBQsFBwULBTEFDQUNBTEFWQUQBTMFDAVZBTIFDQUyBVkFWgUQBTQFMwU1BTQFEAVbBREFMgUyBVoFWwU0BTUFNgU2BTUF5wQUBTYF5wRbBRMFEQVcBTYFFAVbBV0FEwVcBRQFFgVfBRUFXQVhBccE6gSuBBcFmAWvBOsEYwUZBcsFyQSBBckEywWBBewEyQSCBbEEOQWwBGQFOgWDBRsFggWwBDsFZAWDBcwEGwXOBBwFOwWFBc0EPAWFBe0EzQSGBe0EhQWJBIcFPQXtBIYFHgU+BR4FiAUfBaAEPwWyBEAFnwWgBM8EuAWzBLIEnwVDBUQF8QSJBfAEjgRoBSMFIgXyBLYEagVoBWkFIwVpBUUF8wRrBboFowRFBbsFtwRrBdIEJAW3BLgEjwS4BKIFJQVIBUcF9QT2BEkF0wSMBfYEuwSkBYwFvAS9BCgFbgWmBI4F9wSoBNgFSgXYBagE9wRMBW8F+AT4BG8FSwVLBXAFKQVxBU0FTAUpBXAFTgX+BE8FcQVOBacFKgVQBSoFpwVSBU8FLAVPBf4ELAVTBVIFLAVTBSwFAQVQBVEFcwUBBS0FUwVzBXQFVAV2BS8FVAV0BXYFVAUtBQMFVwVVBS4FLwUwBVUFVgVVBTAFLgV5BTAFVgV6BTEFeQUMBVgFVwWUBTEFegWUBVkFMQUzBVgFDAVZBXwFWgVeBVwFFgVfBV0FrgVeBRYFxgQ3BV4FxgSYBRcFYAWYBWIFGAXqBK8EYwUZBRgFywWHBBoFOAWBBTkF7ATLBBoFhwQcBYQFOwUfBT8FhwU/BaAEZQWgBLgFZQXvBEIFQQXwBGYF0AREBSEF8QS1BNIFiQVnBWgFIQW7BUUFaQWjBLoFagUkBfQEigVHBb0FRgW5BIsFJgUnBSYF1QUnBdUFowVJBfYEbAVtBSgFpQS9BI0FpgS9BG4FjQVKBaQFvASNBY4FpgTYBfcEjgVvBdkFSwVMBU0FbwVyBU4FcAWnBU4FcgVSBZEFTwWnBVEFUAVRBZIFcwUtBXUFUwVzBZIFdAV1BS0FdwV2BakFLwUtBXgFdwUtBVcFeAVVBS8FqQV5BVYFegV4BVcFWAV8BVkFlAV7BVgFfQUzBX0FWAVaBXwFlgU0BX0FMwV+BVsFlgWWBVsFWgV9BTYFXAU0BTYFfQWuBVsFfgWuBV0FWwV/BV8FrgVgBV8FfwWXBV4FNwWwBWAFfwVhBZcFNwWwBZgFYAVhBeoEYwXrBJkFYwWABcsFGAXrBJoFmQU4BZoF6wQaBcwFOAX/BTkFgQXLBLIFGgU6BbIFywSDBbQFPAUcBR0FnAWGBYgFHgU+BYgFzgU+Bc4FQAWfBbcFswS3Be4EswRBBUIFuAWJBaAF8ARnBSEFRAVFBmgFZwXyBNIFtQTTBWkFaAVrBSQFoQW3BNQFuARGBYoF9ARGBb0FigWiBYsFuQSLBdUFJgVIBdYFRwWjBaUEJwUOBvYEjAVNBaUFbwVvBaUF2QXZBaYFSwVLBaYFcAWmBXIFcAWPBXEFkAVNBXEFjwVPBZAFcQXcBacFcgWRBZAFTwXCBVEFpwVSBagFkQVTBagFUgV1BagFUwXCBZIFUQWSBXYFdAXFBVUFqQXEBVYFVQXEBVUFxQWTBXoFVgVYBawFeAWTBZQFegV7BawFWAV8BZQFqwWVBZYFfAVeBcgFXAXKBRgFYgWABRgFygU4BcwFmgWbBTkF/wWbBYIFOQVkBbIFOgWbBYMFggWzBWQFOwWEBbMFOwU8BbQFAQYBBoUFPAWFBQEGAgadBYUFAgadBYYFhQWHBZ4FPQU/BZ4FhwW4Bc8FZQXuBLcF6wXrBSAF7gRCBdAEZgXRBUMFIAXuBWcFRAXSBaAFiQVqBbkF8gS6BWsFoQXUBbcEuwW8BbgE1AW8BaIFuARHBdYFvQXWBUgFvgW+BUgFbAWlBKMFbQUoBW0FbgWkBb8FjAXABaQFSgXYBcAFSgWPBfEFTQXxBaUFTQWmBdsFcgVyBdsF3AWQBZEFwQUYBpIFwgXzBZIFGAZ3Bd4FdQWSBRsGdgWpBXYFGwbFBakFwwV3BXgFqgWqBXgFrAXEBZMFVgWrBZQFkwV7BeAFrAX2BXwFqwV9BeAFewV8BfYFlQV9Ba0F4AWVBX4FlgXHBX4FlQVcBa0FfQXIBa0FXAXHBa4FfgWvBcgFXgWXBa8FXgWZBZcFYQVjBZkFYQWABcoF/AWaBfsFmQWBBcsF/wUaBbEFzAWyBbEFGgXkBYMFmwXkBbQFgwUcBZwFhAUdBecFnAU9BecFHQU9BQcG5wWeBQcGPQUGBoYFnQWGBQYGiAVlBc8FtgXPBbgF0AVCBewFuAVEBUMF0QXwBKAFZgXTBbsFaQVqBboFuQW+BWwF9gRtBaMF7wX2BA4GvgWMBb8FDgbXBW4FbQUPBr8FpAXZBdoFpgUUBvEFjwXBBRQGkAWPBZAFFAbdBcEFkQWnBdwF8gXyBcIFpwV1Bd4FqAUbBpIF8wV3BfQF3gX0BXcFqgXDBakFGwatBcYF4AUfBq4FxwUfBn8FrgXJBZcFmQWYBcoFYgX8BcsFgAX9Bf8FywVkBbMFsgXNBeQFmwW0BeQFAQa1BbMFhAWEBeUFtQWEBZwF5QXqBZ4FPwUGBs4FiAU/BWUF6gVlBbYF6gXOBSoGQAVABSoGnwVmBewFQgUgBesF0QW5BdIF8gTTBWgFRQahBSQFDAaKBQwGJAWiBbwFLgYuBosFogWLBS8G1QWjBdUFDQbvBaMFDQZuBdcF8AXwBY0FbgVNBsAF2AVNBtgFjgVzBqUF8QVOBtkFpQUSBtsFpgWRBagF3QX0BaoF9QWqBawF9QXEBd8FkwWsBeAF9QXfBasFkwUcBvYFqwXGBfcF4AXhBZUF9gXiBcYFrQWVBeEF+AXIBeIFrQX4BccFlQXIBa8F4gUfBscF+AX5BX8FHwaXBckFrwX5BbAFfwWYBbAF+gX6BcoFmAWZBfsFyQX9BcsF/AXMBf4FmgXNBZsF/wWxBbIF4wWyBbMF4wXmBQIGAQacBecF5QXoBecFBwadBQUGBgYGBggGzgW4BewF0AW3BUEG6wVmBe0F7AVmBaAF7QXRBe4FRAVFBmcF7gVtBtIFuQUsBroFoQULBtQFuwULBm4G1AWKBb0FSAa+BTAG1gXvBdcFbQXABQ8GpAVKBhAGjQWNBfAFSgZNBo4FEAYQBo4FjQUzBtoF2QXaBRIGpgXcBdsFFQYVBvIF3AVQBsIF8gUXBt0FqAWoBRkGFwY1BhgGwgXeBRkGqAX0BRkG3gXDBTYGxQUcBqsF3wXgBfcF9QX3BcYF4gWvBckFIAb5BfoFsAUgBskF+wWaBf4F+wWxBf4FzAXNBf8FPAbjBSQGsQXjBSUGJAazBT0G4wXNBQAG5AUABgEG5AWzBbUFPQYnBgIG5gXoBQMG5wUCBgQGnQUHBigG6AUFBp0FBAbqBekFngUIBioGzgXPBQkGtgUqBkAGnwUJBs8F0AVABkEGnwVBBrcFnwXsBe0FQwbRBesFjgbuBdEFRAbSBSsGoAUKBtMFRQa6BSwGuQVtBrkFLAYLBrsF0wW8BdQFbgaKBUgGDAYuBi8GiwVwBkgGvQW9BdYFcAbWBTAGcAZxBr4FDgbvBZQG1wVzBk4GpQVOBjMG2QUzBhEG2gURBhIG2gUUBhMG8QUWBhQGwQU0BvIFFQYWBsEF3QXdBRcGFgY1BsIFUAbzBRgGdgZRBvMFdgYZBvQFGgYbBvMFUQb1BRoG9AXDBRsGeAY2BsQFxQU2BlIGxAXfBcQFUgb3BR0G9QVUBvYFHAY5BvYFVAY5BuEF9gXiBTsG9wU5Bh4G4QUeBvgF4QWvBTsG4gUfBvgFHgYgBjsGrwX7Bf4FIQZaBvwFygX8BVoGIgYiBv0F/AWxBSMG/gU8Bv0FIgb/Bf0FPAYjBrEFJAY9BrUF5QUABuYFAQbnBSYG5QXnBQMGJgYnBgQGAgYFBgQGZAZkBj8GBQY/BgYGBQaeBSkGBwaeBekFKQY/BmcGBgZnBggGBgbpBeoFtgXSBkAGKgYJBmoGtgVBBkIG6wVEBtEFjgagBSsG7QXuBUQGtQa1BkUG7gVGBisG0gXTBZAGCwahBS0GLAahBQwGLQYuBrwFbgZIBkcGDAYuBm8GLwYvBg0G1QVxBjAGvgXvBQ0GlAYxBnEGDga/BTEGDgYPBjIGvwVKBvAF1wXABTIGDwZMBhAGSgYTBnMG8QUSBnQG2wUUBhYGEwZ0BhUG2wUYBjUGdgYbBlEGeAYaBvUFNwbfBVIGUwb1BTgGNwZTBhwG3wVTBlQGHAb1BR0GOAb3BToGHQY7BjoG9wVYBh8GHgZYBvkFHwb5BVgG+gUhBiAG+wXKBfoFWgb+BVsGIQb+BSMGWwYiBlwGPAZeBs0FPAbjBT0GJQY9Bl8GJQZeBgAGzQUmBj0G5QUABmAG5gUDBmEGJgYDBj4GYQYnBoYGBAaGBmMGBAboBT4GAwZkBgQGYwZkBosGPwYHBikGKAbSBioGCAbQBewFtAbsBUMGtAbrBUIGjgZrBrUGRAZtBkYG0gW1BgoGRQbXBgoGtQZtBmwGRgaQBtMFCgYvBm8GSQYvBkkGDQYxBnIGcQa/BTIGMQZLBjIGwAVLBsAFTQZMBk0GEAaZBnQGEgYWBpoGEwYXBk8GFgY0BlAG8gUZBncGFwZ2BjUGUAYZBhoGdwZ4BnoGwwU2BsMFegagBlIGNgYdBlUGOAZWBjkGVAY6BlUGHQZWBh4GOQY7BlcGOgZ8Bh4GVgY7Bn0GVwZYBh4GfAYgBn0GOwYhBn0GIAb6BVgGWQb6BVkGWgYiBloGfgZbBiMGfwYkBn8GIwZdBjwGXAZeBjwGggaDBiQGJQaDBiUGXwZeBmAGAAZgBicG5gWHBiYGYQauBmMGhgY+BugFYgboBWUGYgYoBmUG6AUpBmUGKAZmBj8GiwbpBbIGKQY/BmYGZwYIBmcG0gbpBbYFaAZpBkEGQAbQBbQGCQYrBvwGQwbtBSsGQwaOBtUGRAYrBkYGjwb/BmwGbQYtBpEGLAaQBm4GCwYMBkcGLQZuBpIGLgbaBpMGMAZxBtoGMAZJBpQGDQbXBbkGSga5BtcFlAZMBkoGlQaWBksGTQZzBrwGTgZOBpcGMwaXBhEGMwYRBpkGEgYVBnQGnAaaBhYGTwY0BhUGnAYXBnUGTwacBlAGNAZ1BhcGdwY3BnkGGgZ5BjcGOAagBqEGUgagBjYGegZTBqEGwQZTBlIGoQZTBsEGewZ7BlQGUwZUBnsGVgY6BlcGogajBnwGVgZ9BiEGWwapBlsGfwZ+BlwGIgaDBn8GJAaCBjwGXQaCBqsGXgZgBl4GqwY9BiYGXwYmBocGhQaGBicGYAaGBmAGrAY+BokGYQauBoYGiAY+BmIGiQauBooGYwaKBrAGYwZjBrAGZAZkBrAGiwZmBrMGZwbpBWgGsgZnBtAG0ga2BYwGaAa2BWoGjAYJBo0Gaga0Bo0GCQZCBtUGjga0BkMG/AbVBmsGRAZGBmwGjwaQBgoG1wYsBpEGbQa2BpIGbgaSBm8GLgZIBnAGRwYwBpMGcAa4BpQGSQZyBtoGcQbcBjEGMgaVBkoGuQbdBjIGSwaWBk0GTAaYBrwGcwa8BpcGTgYTBpgGcwaXBpkGEQaYBhMGmgZ0BpkGmwabBpwGdAZQBpwGnQa+BlAGnQa+BnYGUAZ3Bp4GdQa/BnYGvga/BlEGdgYaBp4GdwZRBr8GnwYaBnkGngZ4BlEGnwY4BsAGeQaiBsAGVQbABjgGVQbCBsMGewbDBlYGewY6BqIGVQbDBqMGVgZXBqQGogajBsYGfAbGBlgGfAZYBsYGpQakBlcGpwZ9BqcGVwZYBqUGWQZZBqUGpgZbBqkGfQZ9BqkGpwamBloGWQaoBn4GWgaoBloGpgaqBn4GqAZ/BoAGqQaqBlwGfgbJBlwGqgaABn8GgQbJBl0GXAaDBoEGfwZdBskGggaEBoEGgwbKBoEGhAZfBoQGgwZfBoUGhAasBmAGqwYmBoUGXwaHBq0GhQbMBoYGrAZhBq0GhwaIBoYGzAaKBq4GzgZlBq8GYgb1BosGsAYpBrEGZQb1BmYGiwbPBmYG9QayBvYGKQYpBvYGsQZmBs8GswazBtAGZwbSBmkGQAZBBmkG0wbTBkIGQQb9BrUGawa1BtYG1wbWBpAG1waRBv8GbQYuB5AG1gbYBpEGLQa2Bm4GkAbYBi0GtwZHBrcGLQZvBpIGMAeTBjEHcAZvBjAHSQaUBroGuQbcBjIG3QaVBt4GTAbdBksGAQcBB0sGlgY2B5YGTAaaBt8GmAaYBt8GuwacBpsGBgdPBr0GmgacBgYHnQZ1Br0GTwa9BnUG4AZ1Bp4G4AYLB+MGeAZ4Bp8GCwd6BngG4wbjBqAGegahBg0H5QahBqAGDQflBsEGoQbCBnsGwQblBsIGwQbEBsAGogbDBsIG5wbpBqMGwwbFBqIGpAbpBsYGowbrBqgGpgbHBqkGgAbIBscGgAaABoEGyAbuBoEGygbvBoIGyQbvBqsGggbvBqwGqwbKBoQGhQYiB6wG7waFBssGygaFBq0GywbMBqwGIgdhBvIGrQbNBogGzAaJBvIGYQbOBq4GiAbOBogGzQZiBvQGiQaKBrEHsAayBiwH9gbPBvgGswbRBrIGaAayBtEGLAf4Bl8HswZfB/kGswb5BtAGswZqBmIHjAbSBmEHaQaNBmIHagbUBo0GtAZCBmMH1Qb8Bi0HtAYtB9QGtAaPBogHKwYrBogH/Ab9BtYGtQZmB/8GkQYuB7YGkAZHBtkGtwZHBnAG2QbZBnAGMQdpB0kGMAfaBjIHkwbbBtoGcga4BmoHMwdyBjEG2wYzB5QGuAYzB7oGlAZrB5UGuQY2BwEHlgY2B0wG3gY4B5cGvAaYBrsGvAa8BrsGBAe8BgQHOAc4BwMHlwaXBgMHmQaZBgMHmwabBgMHBgeaBr0G3wadBgYHCAcHB70G4AYIB74GnQbhBuAGngYJB74GCAcJB78GvgbhBp4G4ga/BgkHnwYJBwsHnwZ5BuIGngbABuIGeQbkBuIGwAagBuMGDAcNB6AGDAfkBsAGxAbkBsQG5gYOB8IG5QYOB+cGwgbmBsQG6AYSB8MG5wbFBsQGogbEBsUG6AYSB+kGwwbpBuoGxgakBhgHxQbqBusGxgalBsYG6wanBhgHpAbrBqYGpQapBuwGpwYaB6gG6wbHBuwGqQYaB6oGqAbtBqoGGgftBh8HqgYfB8kGqgaBBu4GyAbvBskGHwfKBssGUwdTB8sG8AbLBvEG8AYjB8wGIgcjBycHzAatBvEGywbxBq0G8gbNBswGJweJBigH8gbzBs4GzQavBvQGYgZlBrEGrwaxB/UGsAb1Bl0Hzwb3Bs8GXQfPBvcG+AbRBmgGjAb7BtIG0AbSBvsGYQdhB9MGaQZCBtMGYwdlB9UGYwfVBmUH/Qb9BmsG1QZsBv4GjwaKB9YG/QZsBv8G/gaLBy4H1gZoB5EG2Aa2Bi4HLweSBrYGAAeSBgAHMAeTBjIHMQdqB7gGaQe4BkkGaQc0B9sGMQY0BzEG3AZrB7kGugbcBt0GNQfeBpUGawc1B90GAQdsBwEHNgc4BwQHNwcFBzgHAgcDBzgHBQffBjkHuwa7BjkHBAc7BzkH3wZwBwYHAwc7B98GvQY7B70GBwcIBwYHcAcHB+AG4QY+BwkHCAcKBwsHCQdAB+MGCgcKB+MGCwdCB+IG5AYMB+MGQAdEBw4HDQcNBw4H5QbmBg8HQwcPBxAHQwdDBxAHRAdEB+cGDgdEBxAH5wYPB+YG6AYPBxEHEAcSB+cGEAcQBxEHEgcPBxQHEQfoBhQHDwfFBhQH6AYRBxUHEgcUBxMHEQcRBxMHFQcSBxUH6gYSB+oG6QYYBxYHxQbFBhYHFAcUB0cHEwcVB+sG6gZHB0UHEwcTB0UHFQcWB0cHFAcXB+sGFQcVB0UHFwfsBhkHpwYZBxgHpwYXBxoH6wYaBxcHSgfsBhsHGQfHBhsH7AbHBh4HGwccBxoHSgccB+0GGgfIBh4HxwbIBu4GHgfuBiAHHgftBiEHHwchB+8GHwfuBsoGIAfKBlMHIAdPByIHIQchByIH7wZXByMHTwdPByMHIgdXByYHIwclB/AGJAclB1MH8AbxBiQH8AYnByYHfQcnByMHJgfyBigH8QYnB30HKQcpB80GJwfzBs0GKQeJBlsHKAeJBvQGWwexB4oGzgaAB/UGsQf1BoAHgQeBB10H9QaxBvYGggcqB/YGLAcrB/gG9wYrB18H+AbRBvoGLAfRBowG+gb5BvsG0AbUBmIHjQZhB6QH0wbTBqQHYweIBy0H/Ab+BogHjwb/BokH/gaLB9YGigdoB2YHkQa3BmgH2AYvBwAHtgapB7cG2QaOB2oHaQfaBtsGMgc0B5AH2wbcBjUHNAcBB5IHNQdsB5IHAQeRBzYH3gY3BwQHOQc3BwIHOAc6BwMHBQc6B3AHAwcHBzwHOwdwBz0HCAfhBjwHBwfhBj8HPAc+BwgHPQc+B3YHCgcKBwkHPgfiBj8H4QY/B+IGQgdABwoHdgdBBwwHQAfmBkIH5AZEB3gHQwdBBw0HDAd4Bw0HQQd4B0QHDQdCB+YGQwcZBxYHGAdIBxYHGQdHB0YHRQdIB0YHFgcWB0YHRwdFB0oHFwdFB0kHSgdJB0UHRgcbB0sHGQcZB0sHSAdJB0wHSgdLBxsHHgdLB00HeQdLBx0HTQdMBxwHSgcdB0sHHgdMB00HTgdOBxwHTAdNB1IHTgdOB08HHAdPB+0GHAcdB1AHTQdNB1AHUgdOB1IHTwdPByEH7QYdBx4HIAcdByAHUAdQB1EHUgcgB1QHUAcgB1MHVAdSB1cHTwdQB1QHUQdRB1cHUgdUB1UHUQdRB1UHVwdUByUHVgdUB1MHJQdUB1YHVQckB1gHJQclB1gHVgdVB1kHVwdXB1kHJgdaB1gHJAfxBloHJAcmB1kHfQcoB1oH8QZ9B5wHKQecB/MGKQevBvkH9AaxBlwHrwaxBoIHXAf2Bl4HggddB54H9wb2BioHXgcrB54Hgwf3Bp4HKweEByoHLAf6BmAHLAcsB2AHhAcrB6IHXwdfB6IH+Qa0B/sG+QaMBocH+gZiB4cHjAbUBqUHYgeIB2QHLQf9BmUHuAf+BokHiAe4B4oH/Qb/BmYHiQdnB2YHaAe3BqkHaAeNBwAHLwfLBzAHAAdpBzAHywesB7oGMweRB94GawdtBzcHOQdtBwIHNweTBwUHAgeTBwIHbQeTBzoHBQdvBzkHOwc5B28HbQeTB24HOgc7B3EHbwduB3AHOgc8B3EHOwduBz0HcAc8B3MHcQduB3IHPQc8Bz8Hcwc9B3IHPgc/B3QHcwd1B3YHcgd2Bz4HcgdCB3QHPwd0B0IHdwd1B3gHQQd1B0EHQAd1B0AHdgd3B0MHeAd3B0IHQwd5B0YHSAdGB3kHSQd5B0gHSwd5B0wHSQd5B00HTAeYB1YHewdVB5gHegdWB5gHVQdYB3sHVgd6B1kHVQdaB3sHWAd6B3wHWQdZB34HfQdZB3wHfgd/B1oHKAd9B34HnAdbB38HKAewB84G8waxB84GsAddB4EHngcqB4QHnweEB4UHnweGB4MHwgeGBysHgweEB2AHhQeiBysHhgdgB/oGxgeiB8UH+Qa2B4cHYgfUBi0HpQdjB6QHZQcuB4wHLweNBy8HjAeqB6kH2QYAB40HywcxB6oH2QYyB6oHMQfLB44HaQerB6oHMgfbBqsHMgesB2oHjgfOB48H2waPB6sH2waQB84H2wasBzMHageQBzQHrQdrB7oGzwetBzQHNQdsBzYHvwe/BzYHkQeTB20HbwdvB5QHkweTB5QHlgeTB5YHbgdxB3MHbwdvB3MHlAeWB3IHbgdzB5UHlAeVB5cHlAeUB5cHlgeXB3UHlgd1B3IHlgd3B3MHdAdzB3cHlQeXB5UHdQeVB3gHdQeVB3cHeAeYB3sHmQeYB68HegevB5oHegdaB5sHmQd7B1oHmQd6B5oHfAd/B5sHWgfzBpwHsAedB1wHggeCB14HnQefB14HKgfCB4MHngefB4UHoAeFB8IHsweFB4YHwgejB4UHYAeFB6MHoQeFB6EHhgeiB4YHoQejB2AHxgehB6MHwwehB8MHogfFB6IHwwfGB/oGhwfFB7QH+Qa1B2EH+wa0B7UH+wZiB6UHtgdhB7UHpActB6cHpQelB6cH3AemB2UHpAemB7gHZQdkB6cHLQeIB7kHZAe5B4gHiQfIB4oHuAeoB4oHyAdmB2cHiQeoB4sHige6B4sHqAe6By4HiwdnB2gHuwe6B4wHLge6B8oHjAe8B7sHaAe8B2gHqQfiB44HyweQB60HzgfPB7oGrAeRB2sHzwetBzUHkgeuB5IHbAeuB2wHvwf2B68HmAeZB8AHmAf2B5oHrweaB/gHfAd8B/gHfgfUB7AHnAevBvoH+QeBB4AHwQdeB7IHnQfBB0EIngeeB4EHwQefB7IHXgeeB0EIwgegB4UHswfEB6MHxgejB8QHwwfXB8UHwwelB9sHtge1B8cHpAfHB6YHpAenB7cH3AfqB7gHpgdkB7kHpweJB98HuQe6B6gHyQfhB40HjAfhB8sHjQe9B6kHqgerB8wHqgerB80HzAfkB6wH4gfiB6wHjgfOB60HvgfQB5EHzwetB5IH0QfRB5IHrge/B5EH0AeYB8AH0gfSB/YHmAfTB5oH9gfTB/gHmgfUB34H+Ad+B9QHnAcGCLEHsAeyBxsInQcbCPsHnQefB9YHsgegB9YHnwfCB+YHoAfmB8IHQQigB7MHwgfDB8QH5wfDB+cH1we2B8YHhwfbB8YHtgfFB9kHtAfZB7UHtAe1B9kHxwfcB9sHpQe3B6cHuQfqB94HuAfeB8gHuAfsB6gHyAeJB+AH3wdnB+AHiQfJB6gH7Ae7B+AHZwfJB8oHugfKB+EHjAepB70HvAfuB8sH4QfMB70HqgePB80HqwfkB88HrAe+B/EHzgfQB88H8Ae+B60H0Qf2B9IH9QebB/cHmQebB38HGQiAB7EHBgjVB8EHgAdfCNYHoAdfCKAH5gfoB8QHxgfYB8UH1wfZB8UH2Af8B8YH2wfaB8cH2QfbB9wH6QfqB6YHxwe3B7kH3QffB/8HuQfsB8gH3gcACMkH7AftB8oHyQcCCLsHvAfhB8oH7Qe8B70HAgjuB+IHywfNB48H7wfjB+QH4gfOB+8HjwfxB+8HzgfwB88H5AfxB74H5QfzB9AH8AflB74H0QflB9EH8gfyB9EHrgfyB64H8wfzB64HvwfzB78H0AfAB5kHPwgZCPcHmwdbBy8IfwcGCLAHGghcB50HMQgHCOYHQQjnB8QH6AcKCNcH5wfoB8YH/Af8BwgI6Af8B9sH6QfYB9oH2Qe3B+kH3AfaB+oHxwcOCOoH2gfpB7cH/Qf+B94H6gf/B90HuQfrB94H/gfrB+wH3gf/B98H4AfgB7sHAQjtB8kHAAgBCLsHAggRCAIIvQcECL0HzAcECMwHzQfuB+MH4gcECM0H7wfjB/AH5Af0B/MH8Ac/CJkHLAjABz8I0gfSBz8IFwiZB/cHLAjUB/gHUQj0Bi8IWwcaCLAH1AdcB/oHrwZcBzEI+gcGCNUHgAeyB0IIGwjWB0IIsgcKCNgH1wfnB+gHCggKCAsI2AcMCNoH2AfpBw0I/AcICPwHDQgMCA4I2gcfCOoHDgjdB/0HtwcfCP4H6gcPCN0H/wcACOwH6wcBCP8H4AfrByQIAAgkCO0HAAgQCO0HJAgQCOEH7QcQCAMI4QcECBEIvQcDCO4H4QcDCOMH7gfvBxMIBAgTCO8HFAgFCPAH4wcUCO8H8QcUCOUHKggFCPQH8AcUCPEH5QcqCOUH8gfyB/MHFggWCPMH9AfSBxcI9Qf1B9MH9gcZCBgI9wcuCPgH0wcvCBkIfwf0Bl4ILwjUBzAIGgj5B14I9AbVB0AIwQdBCMEHQAgJCOgHCAgJCAoI6AcLCBwI2AccCAwI2AcICA0IHQgNCOkH/QchCP4HHwj9B90HDwj9Bw8IIAghCOsH/gf/BwEIDwgjCA8IAQgQCCQIJQgBCCYIIwgCCCYIAQgmCAIIEQgTCBEIBAgSCOMHAwgSCAUI4wcrCPQHBQgqCPIHFQjyBxYIFQgVCBYIKwgWCPQHKwhQCPUHFwguCNMH9QcwCNQHUQj6B14I+QcaCFIIBghSCGYIBgidB1MIMQhaCEAI1QedB/sHUwhoCEEIQAhfCOYHbwhvCOYHBwgKCAkICwgICB0ICQgJCB0IMggJCEMICwgeCB0IDQgcCDMIDAj9Bx4IDQgzCA4IDAgzCB8IDggeCP0HIAgiCOsHIQgiCCQI6wclCCQIIgg5CBAIJQgnCAMIEAgnCBAIOQgRCCgIJggTCCgIEQgnCBIIAwgnCCkIEggoCBMIFAgoCBQIOwg7CCoIFQgpCAUIEgg7CBQIKggpCCsIBQg9CBUIKwgtCPUHUAgtCC4I9QdRCPgHLggGCFoI1QdDCAkIMggcCAsIQwg0CB0IHggdCDQIMghDCDMIHAgyCEUIQwhECB8IMwgeCDUINAhECDMIQwggCDUIHgghCB8IRAggCA8INQhECEcIIQgPCDYINQhHCCIIIQgPCCMINghHCCUIIghHCDcIJQgjCDgINgg3CDkIJQg4CCMIJggoCDgIJgg5CD4IJwg4CCgITwhPCCgIOwg+CCkIJwhPCDsIPAg6CCkIPggVCDwIOwg8CBUIPQg9CCsIOgg6CCsIKQgsCFsIPwg/CFkIFwgXCFkIUAgsCPcHWwgYCFwI9wdRCC4ILQhSCBoIMAhaCAYIZgj7B1QIUwgbCFQI+wc0CEYIMghFCDIIRghDCEUIRAg1CEkINAg0CEkIRghFCEgIRAhGCFUIRQhFCFYISAhICEcIRAhGCEkIVQg1CDYISQhICEsIRwg2CEoISQhKCEwISQhLCDcIRwg2CDgISgg5CDcISwhLCFgITQhKCE8ITAhKCDgITwhMCE8ITghLCD4IOQhLCE0IPghOCE8IPAhOCDwIPQhNCE4IPQhNCDoIPghNCD0IOgg/CFsIcgg/CHIIWQj3B1wIYQj3B2EIWwgZCFwIGAh1CGgIQAh1CEAIWghCCFQIGwgHCEEIaAhWCEUIVQhYCEgIVghVCFgIVghJCFcIVQhVCFcIWAhYCEsISAhJCEwIVwhXCE0IWAhMCE4IVwhXCE4ITQhQCFkIaQhQCGkILQhpCGIILQhjCFEILQhdCFwIGQgwCFEIYwgvCF0IGQhSCDAIZQj6BzEIXghmCHQIWghCCNYHfQhZCHIIYAhZCGAIaQhiCGMILQhlCDAIYwgvCG0IXQheCG0ILwhCCH0IVAhbCGEIbAhbCGwIcghpCGoIYghqCGsIYghhCFwIiQiJCFwIZAhrCGMIYghrCHMIYwhcCF0IZAheCHwIbQheCDEIfAhaCHQIdQhoCHUIZwhvCAcIZwhnCAcIaAjWB18Idgh2CF8IbwhgCHIIcAhgCHgIaQhhCIkIbAigCGUIYwhmCFIIZQhuCFMIVAh9CG4IVAh9CNYHdghqCHgIcQhgCHAIeAhpCHgIaghqCHEIeQhqCHkIawh5CIoIawiKCHMIawhkCIsIiQigCGMIcwhdCIwIZAirCGUIoAh7CGYIZQiQCDEIUwhxCH8Idwh4CHAIfwh4CH8IcQhyCGwIhQhyCIUIcAh3CHkIcQh5CHcIgwiDCIcIeQh5CIcIigh6CHMIigihCIsIZAihCGQIjAh6CKAIcwhdCKwIjAhtCKwIXQhtCI0IrAh7CGUIqwh8CI0IbQh8CDEIkAiPCHUIdAhTCG4IkAhuCH0IkQh/CJUIkwh3CJMIfgiDCH4IggiECIMIggh/CJMIdwh+CIMIdwiECIIIgAibCIMIhAiHCIMImwiGCIQIgAiGCIAImAiFCIEIcAhwCIEIfwibCIQIhgiJCJkIbAhsCJkIhQiHCJsIiAiKCIcIiAiICHoIigh8CI4IjQh7CK0IZghmCK0IdAh8CJAIjgitCI8IdAiRCJAIbgiiCGcIjwhnCHUIjwhnCJIIbwh9CLAIkQh+CKUIowh+CKMIlAiTCJUIpQiTCKUIfgh+CJQIggiCCJQIlwiACIIIlwiACJcIlgiACJYImAiYCJYIpwiBCJUIfwiYCKcIqAiaCJgIqAiFCJkIgQiYCJoIhgiGCJoIqQi4CJkIiQicCIgImwibCJ0InAieCJsIhgidCJsIngieCIYIqQiLCLgIiQiICJwInwifCHoIiAifCKAIegisCKEIjAitCHsIqwiSCGcIogiwCH0IdgilCMQIowiUCKMIpAiUCKQIxgiVCLEIpQiUCMYIpgiUCKYIlwiyCJcIpgiyCJYIlwiyCKcIlgiBCLMIlQiZCLMIgQi1CKgIpwi0CLMImQioCLUItgioCLYImgi4CLQImQiaCLYIqQi8CJ0IuwidCJ4Iuwi7CJ4IqQihCLgIiwi8CJwInQi9CJ8InAicCLwIvQi9CKAInwi9CKsIoAisCKoIoQiNCK4IrAivCI0IjgitCL8IjwiOCJAIrwiiCI8IvwjCCJAIkQiRCLAIwgiwCHYIkgiSCHYIbwjFCKMIxAikCKMIxQilCLEIwwilCMMIxAizCMcIsQiVCLMIsQi1CKcIsgjUCLYItQi3CLQIuAi2CLoIqQi6CLkIqQi5CLsIqQihCNYIuAihCKoI1gjMCKsIvQjXCKoIrgiuCKoIrAirCMwIrQiNCL4IrgiNCK8IvgiQCMAIrwjCCMAIkAjBCKIIvwjBCJIIogjQCMQIwwjFCMQI0AjSCLEIxwjRCKYIxgjRCMgIpgjJCMcIswjICLIIpgiyCMgI0wi1CLII0wjJCLMItAjUCLUI0wi0CLcIyQi8CLsIygi5CMoIuwjKCL0IvAi9CMoIywjLCMwIvQi+CNcIrgjNCK0IzAi/CK0I3gjOCL4IrwjACM4IrwjBCL8I3gjCCLAIzwjPCLAIkgjPCJII2gjaCJIIwQjFCOEIpAikCOEIxgjhCNEIxgixCNII2wjDCLEI2wjJCNIIxwjcCNMIyAjVCMkItwjWCNUItwjkCLYI1Ai4CNYItwjkCLoItgjdCLoI5Ai5CLoI3Qi5CO8IygiqCOUI1giqCNcI5QjNCMwIywjYCNcIvgjNCN4IrQjYCL4IzgjACMII2QjfCNoIwQjZCMIIzwjgCMUI0AjrCOEIxQjbCOAIwwjDCOAI0AjsCNEI4QjcCMgI0QjcCPcI0wjUCNMI4wjkCNQI4wjdCP0IuQjLCMoI8AjwCM0IywjNCPEI3gjYCM4I5wjnCM4IwAjnCMAI6AjfCMEI3gjoCMAI2QjqCNoI3wjPCNoI6gjgCOsIxQjsCO0I0QjbCNII4gjcCNEI7QjSCMkI4gjJCNUI+AjVCNYI+AjjCPkI5AjkCPwI3QjvCLkI/QjKCO8I/gjXCOYI5QjwCMoI/gjmCNcI2AjNCPAI8QjYCOcI/wjpCOgI2QjPCOkI2QjpCM8I6gjrCOwI4QjbCPQI4AgBCeAI9Aj0CNsI9QjbCOII9QjiCO4I9QjcCO0I9gjJCO4I4gj2CPcI3Aj4CO4IyQjjCNMI+Qj5CPoI5AjWCOUI+Aj8COQI+gj8CP0I3Qj/COYI2AjxCPAIBwkGCf8I5wjfCN4I8gjyCN4I8QjoCAYJ5wjpCAYJ6AjzCOoI3wgBCesI4AgJCewI6wjsCAIJ7QgCCfYI7QjTCPcI+QjlCPsI+Aj8CBYJ/QjlCOYIBQnvCP0IFgn+CO8IFgn+CAcJ8AjpCA0JBgkNCekIAAkACekI6ggACeoI8wjzCN8I8ggBCQkJ6wgJCRsJ7AgKCQEJ9AgbCQIJ7Aj0CPUICgkKCfUIAwnuCAMJ9QgDCe4IBAn3CPYICwkMCfcICwnuCPgIBAkMCfkI9wj4CPsIBAkMCfoI+QgUCfoIDAnlCAUJ+wgUCfwI+ggWCfwIIAkZCQAJ8wgICQkJAQn2CAIJEAkQCSQJ9ggkCQsJ9gj7CAUJEwkUCSAJ/AjmCP8IBQn/CBcJFQkGCRcJ/wgWCRgJ/ggYCQcJ/gjxCA4J8gjxCAcJDgkZCfMIGgkaCfMI8ggJCQgJDwkICQEJCgkJCQ8JGwkbCRAJAgkKCQMJEQkSCQMJBAkSCREJAwkLCSQJHAkMCQsJHAn7CBIJBAkeCQwJHAkeCRQJDAkUCR8JIAn/CBUJBQkqCRYJIAkqCRgJFgkACSsJDQkYCQ4JBwkaCfIIDgkICSEJDwkPCSIJGwkKCSMJCAkiCTAJGwkbCTAJEAkRCSMJCgkQCTAJJAn7CB0JEgkeCRwJJwkTCR0J+wgTCSgJHQkTCQUJKAkeCR8JFAkVCRcJBQkqCSAJHwkXCQYJKwkGCQ0JKwksCRgJKgkACRkJLQkaCS0JGQksCRoJDgkOCRgJLAkiCQ8JIQkjCS4JCAkICS4JIQkRCSUJIwkmCSUJEQkwCTEJJAkcCSQJMQkSCSYJEQknCRwJMQkdCSYJEgkeCSkJHwkXCSgJBQkyCSoJHwkACS0JKwkaCSwJNAktCRoJNAkvCSEJLgk/CSIJIQk/CSEJLwkiCT8JNQkiCTUJMAklCTcJIwk1CTEJMAkdCToJJgknCTEJOQkeCTkJPAkeCScJOQkoCToJHQkeCTwJKQkXCTsJKAkzCTsJFwkyCR8JKQkrCTMJFwkrCS0JMwk+CSoJMgksCT4JNAk+CSwJKgkuCSMJNwkuCTcJNgkuCTYJLwkvCTYJPwk3CSUJJgk3CSYJOAkxCTUJOQk4CSYJOgk8CTkJQQkoCTsJOgk9CTIJKQk9CSkJPAk9CT4JMgkzCS0JRAlECS0JNAlECTQJQwlDCTQJPgk2CTUJPwk2CUUJNQk3CUYJNgk3CTgJRglACTUJRQlACTkJNQlACUEJOQk7CTgJOgk4CTsJQglBCUMJPQk9CTwJQQkzCUIJOwlECUIJMwlDCT4JPQlGCUUJNglFCUYJRwlHCUAJRQlGCUgJRwk4CUIJRglGCUIJSAlHCUEJQAlCCUQJSAlICUMJRwlHCUMJQQlICUQJQwk=",Gt=32e3,Or=2*Math.PI,{sin:im,exp:Qi}=Math,sm={step:.225,grass:.29,splash:.55,wood:.49,pickup:.84,land:.31,send:.43,chime:1.21};function rm(i,e=0){const t=new Float32Array(Math.ceil(sm[i]*Gt));let n=(e+13)*6151+t.length;function s(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}function r(u,h,p,A,g=0,m=.002){const d=Math.round(u*Gt),f=Math.min(t.length,d+Math.ceil(A*6.4*Gt)),v=h*Or*.022*g;let C=p,M=1,S=1;const B=Qi(-1/(Gt*A)),x=Qi(-1/(Gt*m)),_=Qi(-1/(Gt*.022));for(let R=d;R<f;R++)t[R]+=C*(1-M)*im((R-d)*Or*h/Gt+v*(1-S)),C*=B,M*=x,S*=_}function a(u,h,p,A,g,m){const d=Math.round(u*Gt),f=Math.min(t.length,d+Math.ceil(m*6.4*Gt)),v=1-Qi(-Or*h/Gt),C=1-Qi(-Or*p/Gt),M=Qi(-1/(Gt*m)),S=Qi(-1/(Gt*g));let B=0,x=0,_=A,R=1;for(let D=d;D<f;D++){const P=s()*2-1;B+=v*(P-B),x+=C*(P-x),t[D]+=(x-B)*_*(1-R),_*=M,R*=S}}function o(u,h,p,A){a(u,640,4800,.235*p,.001,.009),r(u,h*.5,.14*p,.074,.023),r(u,h,.52*p,A,.012,.003),r(u+.001,h*1.004,.21*p,A*.88,.01,.004),r(u,h*2.008,.138*p,A*.54,.004),r(u+.002,h*3.014,.092*p,A*.38),r(u,h*4.19,.083*p,.032),r(u,h*6.24,.042*p,.022)}const c=.943+s()*.12;if(i==="step"||i==="grass"){const u=i==="grass";r(0,109*c,.42,.029,.81),r(.003,233*c,.135,.026,.22),a(0,65,520,.94,.002,.028),a(.002,710,u?2900:4780,.33,.001,.013);const h=.034+s()*.016;if(r(h,149*c,.18,.02,.41),a(h,160,1070,.58,.007,.029),u)for(let p=0;p<19;p++)a(.006+s()*.106,1120,2300+s()*5640,.112,.003,.012);else a(h+.006,1600,4350,.098,.009,.022),r(.003,813*c,.048,.023,.04)}if(i==="splash"){r(0,95,.35,.055,.68),a(.001,110,1250,1.2,.006,.052),a(.016,1400,6900,.36,.017,.071);for(let u=0;u<44;u++){const h=.015+s()**1.65*.31,p=310+s()**2*2320;r(h,p,(.04+s()*.112)*(1-h*2.1),.009+s()*.027,-.43-s()*.29,.003),a(h,820,5400,.085,.001,.009)}}if(i==="wood"||i==="land"){const u=i==="wood",h=(u?124:178)*c;if([1,1.58,2.47,3.82,5.8,8.23,12.76,19.37].forEach((A,g)=>r(0,A*h,.52/(1+g*.53),(.065-g*.006)*(u?1:.55),g===0?.18:.008,9e-4)),a(0,150,1250,.88,8e-4,.026),a(.001,1350,6900,u?.4:.26,.001,.012),u){const A=.018+s()*.017;a(A,120,1900,.48,.001,.026),r(A,h*2.23,.21,.039,.016),r(A,843*c,.112,.027),r(.002,79*c,.315,.053,.21)}else a(.015,790,6300,.224,.012,.045)}if(i==="send"){for(let u=0;u<10;u++)a(.017*u,200+u*125,1050+u*432,.224,.019,.032);a(.104,130,660,.82,.024,.047)}if(i==="pickup"&&(a(0,720,4100,.235,.008,.042),r(0,350,.212,.046,-.49,.003),o(.019,659.255,.68,.135),o(.071,987.767,.39,.116)),i==="chime"){for(const[u,h]of[523.251,659.255,783.991,1046.502].entries())o(.083*u,h,[.56,.49,.51,.63][u],.192);o(.275,1567.982,.214,.171),a(.089,1700,7200,.047,.079,.145)}for(const[u,h]of[[17.4,.092],[27.3,.071],[43.7,.058],[61.1,.042]]){const p=Math.floor(u*Gt/1e3);for(let A=t.length-1;A>=p;A--)t[A]+=h*t[A-p]}let l=.001;for(const u of t)l=Math.max(l,Math.abs(u));for(let u=0;u<t.length;u++){const h=Math.min(1,(t.length-1-u)/(.033*Gt));t[u]=Math.tanh(t[u]*1.22/l)*h*h*(3-2*h)}return t}function am(i){const e=window.AudioContext||window.webkitAudioContext;let t,n,s=!1,r=!0,a=-1;const o=document.querySelector("#mute"),c=new Map,l=new Set,u={};function h(f,v){const C=f+v;if(!c.has(C)){const M=rm(f,v),S=t.createBuffer(1,M.length,Gt);S.copyToChannel(M,0),c.set(C,S)}return c.get(C)}function p(){const f=["step","pickup","land","wood","chime","splash","send","grass"];for(let S=1;S<4;S++)f.push("step","wood","grass","splash");f.push("land");const v={},C=window.requestIdleCallback?.bind(window)??(S=>setTimeout(S,60));function M(){const S=f.shift(),B=v[S]??0;v[S]=B+1,h(S,B),f.length&&C(M)}C(M)}function A(){if(!(!e||s||!r)){if(!t){try{t=new e({latencyHint:"interactive"})}catch{return}p(),n=t.createGain(),n.gain.value=.76;const f=t.createDynamicsCompressor();f.threshold.value=-10,f.knee.value=9,f.ratio.value=5,f.attack.value=.003,f.release.value=.12,n.connect(f).connect(t.destination)}t.state!=="running"&&t.resume().catch(()=>{})}}function g(){const f=r&&!s;if(o.setAttribute("aria-pressed",String(!f)),o.setAttribute("aria-label",f?"Mute sound":"Enable sound"),o.disabled=!r,!!n&&(n.gain.setTargetAtTime(f?.76:0,t.currentTime,.012),!f))for(const v of l)v.stop(t.currentTime+.062)}o.addEventListener("click",()=>{s=!s,A(),g()}),i.addEventListener("pointerdown",A),i.addEventListener("pointerup",A),addEventListener("keydown",f=>{f.repeat||f.ctrlKey||f.altKey||f.metaKey||(f.code==="KeyM"&&(s=!s,g()),/^(Key[WASDM]|Space|Arrow)/.test(f.code)&&A())});function m(f,v,C=1,M=0,S=1){if(!t||!r||s||l.size>=22)return;u[f]=((u[f]??-1)+1)%S;const B=t.createBufferSource(),x=t.createGain();if(B.buffer=h(f,u[f]),B.playbackRate.value=C,x.gain.value=v,B.connect(x),M&&t.createStereoPanner){const _=t.createStereoPanner();_.pan.value=Math.max(-.82,Math.min(.82,M)),x.connect(_).connect(n)}else x.connect(n);l.add(B),B.onended=()=>l.delete(B),B.start()}const d=()=>.955+.09*Math.random();return{unlock:A,enable(f){r!==f&&(r=f,g())},foot(f,v,C){m(f,(f==="splash"?.285:.174)*(.44+.56*v),d(),C*.42,4)},impact(f,v,C){if(!t||f<1.05||t.currentTime-a<.066)return;const M=Math.hypot(v,C);M>9||(a=t.currentTime,m("wood",Math.min(.63,.12+.1*f)/(1+.066*M*M),d(),v/5,4))},pickup(f){m("pickup",.36,2**([0,3,5,7,10][f-1]/12))},send(){m("send",.176,d())},land(f){m("land",.25,d(),0,2),f&&m("chime",.394)}}}function om(i,e){const t=i.shadow.camera,n=new H(-7,11,4).normalize(),s=new H().crossVectors(e.up,n).normalize(),r=new H().crossVectors(n,s),a=new li,o=new H,c=new H;let l,u,h;function p(){a.makeEmpty(),e.updateMatrixWorld();for(const A of[-1,1])for(const g of[-1,1]){c.set(A,g,0).unproject(e).sub(e.position).normalize();for(const m of[0,4.6])o.copy(e.position).addScaledVector(c,(m-e.position.y)/c.y),o.x-=e.position.x,o.z-=e.position.z,a.expandByPoint(new H(o.dot(s),o.dot(r),o.dot(n)))}a.expandByScalar(.46),h=a.max.z+6,Object.assign(t,{left:a.min.x,right:a.max.x,bottom:a.min.y,top:a.max.y,near:.1,far:h-a.min.z+3}),l=(t.right-t.left)/i.shadow.mapSize.x,u=(t.top-t.bottom)/i.shadow.mapSize.y,t.updateProjectionMatrix()}return function(g){g&&p(),o.set(e.position.x,0,e.position.z);const m=o.dot(s),d=o.dot(r);i.target.position.copy(o).addScaledVector(s,Math.round(m/l)*l-m).addScaledVector(r,Math.round(d/u)*u-d),i.position.copy(i.target.position).addScaledVector(n,h)}}const Tn=Math.PI*2,{sin:ie,cos:xe,pow:lm,abs:nu}=Math,jn=(...i)=>new H(...i),Xt=(i,e,t)=>Si.smoothstep(t,i,e),lr={value:0};let Xc=1729;const it=()=>(Xc=Math.imul(Xc,1664525)+1013904223>>>0)/4294967296,Hs=new Le,jt=(i,e)=>Hs.set(i).multiplyScalar(e).clone(),_i=(i,e)=>Math.sign(i)*lm(nu(i),e);class Bi{positions=[];colors=[];indices=[];point(e,t,n,s){return this.positions.push(e,t,n),Hs.set(s),this.colors.push(Hs.r,Hs.g,Hs.b),this.positions.length/3-1}surface(e,t,n,s=!0){const r=this.positions.length/3;for(let a=0;a<e;a++)for(let o=0;o<t;o++){const c=this.point(...n(a,Tn*o/t,o)),l=o===t-1?c-t+1:c+1;a&&this.indices.push(c-t,c,l,l,l-t,c-t)}if(s){const a=r+(e-1)*t;for(let o=1;o<t-1;o++)this.indices.push(r,r+o,r+o+1,a,a+o+1,a+o)}return this}profile(e,t,n,s=1){return this.surface(e.length,t,(r,a)=>{const[o,c,l=c,u=0,h=0,p=n]=e[r];return[u+c*_i(xe(a),s),o,h+l*_i(ie(a),s),p]})}sweep(e,t,n,s=[1,0,0],r=1){let a=jn(...s),o,c;return this.surface(e.length,t,(l,u,h)=>{const[p,A,g,m,d=m,f=n]=e[l];return h||(c=jn(...e[Math.min(l+1,e.length-1)]).sub(jn(...e[Math.max(0,l-1)])).normalize(),nu(c.dot(a))>.999&&(a=jn(0,1,0)),o=a.clone().cross(c).normalize(),a=c.clone().cross(o)),[...jn(p,A,g).addScaledVector(a,m*_i(xe(u),r)).addScaledVector(o,d*_i(ie(u),r)).toArray(),f]})}organic(e,t,n,s,r,a,o,c=10,l=7,u=.1,h=0){const p=it()*Tn;return this.surface(l,c,(A,g)=>{const m=A/(l-1),d=(m-.5)*2.86,f=xe(d)*(1+u*(.6*ie(3*g+p+m)+.35*xe(g*5-2*m)+it()*.26));return[e+s*f*xe(g)+h*ie(d),t+r*(ie(d)+u*f*.31*xe(g*4+p)),n+a*f*ie(g),jt(o,.62+.54*m)]})}leaf(e,t,n,s,r,a,o,c){const l=xe(s),u=ie(s),h=(v,C,M,S)=>this.point(e+l*r*v-u*o*M,t+a*C,n+u*r*v+l*o*M,jt(c,S)),p=h(0,0,0,.43),A=h(.46,.58,1,.92),g=h(.46,.58,-1,1.08),m=h(1,1,0,1.44),d=h(.49,.82,0,1.24),f=h(.49,.48,0,.67);return this.indices.push(p,A,d,d,A,m,p,d,g,g,d,m,p,f,A,f,m,A,p,g,f,g,m,f),this}geometry(){const e=new rn;return e.setAttribute("position",new It(this.positions,3)),e.setAttribute("color",new It(this.colors,3)),e.setIndex(this.indices),e.computeVertexNormals(),e}mesh(e,t=!0){const n=new Dt(this.geometry(),e);return n.castShadow=t,n.receiveShadow=!0,n}}function yi({color:i=16777215,rim:e=.12,gloss:t=.04,vertex:n="",fragment:s="",declarations:r="",uniforms:a={}}={}){const o=new Vo({vertexColors:i===16777215,color:i});return o.customProgramCacheKey=()=>[e,t,n,s,r].join("|"),o.onBeforeCompile=c=>{Object.assign(c.uniforms,{time:lr},a);const l=`uniform float time; varying vec3 pos;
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
      #include <opaque_fragment>`)},o}const On=yi({rim:.22,gloss:.105}),cm=yi({rim:.085,gloss:.015});yi({rim:.13,gloss:.02,vertex:`
  transformed.x+=.058*sin(time*1.52+pos.z*1.67+pos.x)*smoothstep(.3,3.,pos.y);
`});const fm=new Vn(2,2).rotateX(-Math.PI/2),Za=new Map;function ga(i,e,t,n,s,r,a=.45,o=2822206,c=!1){const l=[o,a,c].join();Za.has(l)||Za.set(l,new yn({uniforms:{tint:{value:new Le(o)},alpha:{value:a}},vertexShader:`varying vec2 p;void main(){p=uv*2.-1.;vec4 loc=vec4(position,1.);
      #ifdef USE_INSTANCING
        loc=instanceMatrix*loc;
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*loc;}`,fragmentShader:`varying vec2 p;uniform vec3 tint;uniform float alpha;
      void main(){float f=max(1.-dot(p,p),0.);gl_FragColor=vec4(tint,alpha*f*f);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:c?$r:ps}));const u=new Dt(fm,Za.get(l));return u.position.set(e,t,n),u.scale.set(s,1,r),i.add(u),u}const iu=yi({rim:.32,gloss:.022,fragment:`
  float grain=sin(pos.x*184.+pos.z*127.)*cos(pos.y*223.-pos.z*152.);
  outgoingLight*=1.+.052*grain*(1.-smoothstep(.005,.025,length(fwidth(pos))));
`}),um=yi({rim:.2,gloss:.045,fragment:`
  float a=atan(pos.z,pos.x);
  vec2 stitch=vec2(a*6.366,pos.y*31.);
  float detail=1.-smoothstep(.28,.8,length(fwidth(stitch)));
  float line=fract(stitch.y+.83*abs(fract(stitch.x)-.5));
  outgoingLight*=1.+detail*(.14*cos(line*6.283)-.06);
`});function dm(i){const e=new Bi,t=16774632,n=[[.086,.373],[.097,.433],[.119,.471],[.158,.491],[.212,.504],[.26,.492],[.306,.464],[.324,.434],[.32,.353]];e.surface(n.length,112,(r,a)=>{const o=r/(n.length-1),[c,l]=n[r],u=15*a+.59*ie(3*a)+.33*xe(7*a),h=xe(u+.43*ie(4*a)+.7*o),p=.013*ie(4*a+.6)+.014*xe(7*a-.2)+.008*ie(9*a),A=l+.016*h+.007*xe(2*u)+.012*ie(3*a+o),g=.013*ie(2*a)+p+(2*o-1)*(.015*h+.006*xe(22*a)),m=.82+.125*h+.105*o+.06*ie(3*a);return[A*xe(a),c+g,.958*A*ie(a),jt(t,m)]}),e.leaf(-.18,.195,.439,2.94,.196,.114,.066,35923),e.leaf(-.18,.205,.438,2.03,.143,.17,.061,3784018);for(const[r,a,o]of[[-.207,.193,.457],[-.133,.207,.475],[-.181,.258,.465]])e.organic(r,a,o,.05,.05,.05,16722241,8,6,.02);const s=e.mesh(iu);return s.position.set(0,.281,.014),s.rotation.z=-.057,i.add(s),s}function hm(i){const e=dm(i),t=16194871,n=[[0,.17,0,.426,.426,12063282],[0,.277,0,.443,.443,14226482],[0,.342,0,.407,.407,t],[0,.426,0,.368,.368,t],[.023,.526,0,.31,.31,t],[.094,.624,0,.245,.249,t],[.217,.69,0,.192,.191,t],[.364,.676,0,.153,.152,t],[.489,.596,0,.116,.12,15406381],[.561,.469,0,.079,.082,13701418],[.578,.37,0,.038,.04,12785456]],s=32,r=new Bi().sweep(n,s,t,[0,0,1]).geometry(),a=[],o=[],c=[0,0,0,.14,.65,1.15,1.67,2.2,2.76,3.45,4];for(let M=0;M<r.attributes.position.count;M++){const S=c[Math.floor(M/s)],B=Math.floor(S),x=S-B;a.push(B,Math.min(B+1,4),0,0),o.push(1-x,x,0,0)}r.setAttribute("skinIndex",new da(a,4)),r.setAttribute("skinWeight",new It(o,4));const l=new Uf(r,um);l.name="Stocking",l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1;const u=[];for(const[M,S,B]of[[0,0,0],[0,.36,0],[.114,.26,0],[.251,.045,0],[.193,-.205,0]]){const x=new pl;x.name="Cap"+u.length,x.position.set(M,S,B),(u.at(-1)??l).add(x),u.push(x)}l.bind(new ha(u)),e.add(l);const h=new Bi;h.surface(12,21,(M,S)=>{const B=(M/11-.5)*3.05,x=.156+.008*xe(7*S+B*2)+.009*ie(4*B+3*S)+.006*xe(13*S-7*B);return[.024+x*xe(S)*xe(B),-.13+x*ie(B),x*ie(S)*xe(B),jt(16775663,.92+.11*xe(S*7+B))]});const p=h.mesh(iu);p.name="Pom",u[4].add(p);const A=new Float32Array(5),g=new Float32Array(5),m=jn(),d=new Nn;let f=0,v=0,C=0;return(M,S,B,x,_,R,D,P)=>{const U=Math.hypot(D,P);e.getWorldQuaternion(d),m.set(-D,0,-P).applyQuaternion(d.invert());const z=Math.atan2(-m.z,m.x);U>.39&&(f=z);for(let y=M;y>0;y-=1/120){const G=Math.min(.008333333333333333,y),J=f-v;C+=G*(Math.atan2(ie(J),xe(J))*184-C*21),v+=C*G;for(let L=1;L<=4;L++){const ee=B-.47*L,k=.012*ie(S*2.4-L*.63)+x*(.081+.124*ie(ee*2))+.162*R;g[L]+=G*((k-A[L])*(890-109*L)-g[L]*25),A[L]+=g[L]*G}}l.rotation.y=v;for(let y=1;y<=4;y++){const G=B-.47*y;u[y].rotation.set(.009*ie(S*2.4-.6*y)+.066*x*ie(G)+.053*_,.104*x*ie(G)-.021*C,A[y]+.043*x*ie(G)-.028*_)}}}function pm(i,e=!1){const t=new Uint16Array(i,0,1)[0],n=Float32Array.from(new Int16Array(i,2,3*t),m=>m/12e3);for(let m=0;m<n.length;m+=3){const d=n[m+1];if(d<=1.811)continue;const f=Xt(1.811,2.13,d);n[m]*=1-.29*f,n[m+2]=.014+(n[m+2]-.014)*(1-.29*f),n[m+1]=1.811+.129*Math.tanh((d-1.811)/.129)}const s=new rn;s.setAttribute("position",new Cn(n,3)),s.setIndex(new Cn(new Uint16Array(i,2+t*6),1)),s.computeVertexNormals();const r=[],a=new Uf(s,yi(e?{rim:.4,gloss:.18}:{color:16776958,rim:.27,gloss:.078,fragment:`
    float y=pos.y;
    float x=abs(pos.x);
    vec3 wool=vec3(1.,.925,.775);
    vec3 fabric=vec3(.026,.368,.925);
    if(y>1.265){
      fabric=vec3(1.,.48,.012);
      outgoingLight+=vec3(.235,.07,.012);
    }else if(x>.36 && y>.51){
      float cuff=y-.27*(x-.56);
      if(cuff<.861)fabric=vec3(.96,.035,.068);
      else if(cuff<.946)fabric=wool;
    }else if(y<.608){
      fabric=vec3(.048,.087,.195);
      if(y<.31)fabric=wool;
      if(y<.236)fabric=vec3(.251,.068,.046);
      if(y<.054)fabric=vec3(.079,.04,.071);
    }else if(y<.682){
      fabric=wool;
    }else{
      fabric*=.95+.05*cos(32.*y);
      if(pos.z>0. && x<.019)fabric=vec3(1.,.705,.14);
    }
    outgoingLight*=fabric;
    outgoingLight+=edge*vec3(.062,.058,.049);
  `}));a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1;const o=[];function c(m,d,f,v,C){const M=new pl;return M.name=m,M.position.set(f,v,C),d.add(M),o.push(M),M}const l=c("Hips",a,0,.68,0),u=c("Chest",l,0,.27,0),h=c("Head",u,0,.446,0),p=[-1,1].map(m=>{const d=m<0?".R":".L",f=c("UpperArm"+d,u,m*.291,.217,0),v=c("Elbow"+d,f,m*.244,-.196,-.018),C=c("Thigh"+d,l,m*.158,-.016,0),M=c("Knee"+d,C,0,-.295,.026),S=c("Foot"+d,M,m*.014,-.219,-.035);return{s:m,arm:f,elbow:v,thigh:C,knee:M,foot:S}}),A=[],g=[];for(let m=0;m<n.length;m+=3){const d=Math.abs(n[m]),f=n[m+1],v=n[m]<0?3:8,C=f<.5?0:Xt(.306,.403,d)*(1-Xt(1.247,1.309,f));if(e){const U=new Le(C>.5&&f<.882?16728104:1363428);r.push(U.r,U.g,U.b)}const M=1-Xt(.58,.807,f),S=Xt(1.204,1.37,f),B=Xt(.72,1.1,f),x=1-Xt(.878,.951,f)*(1-Xt(-.096,.095,(d-.535)*.63-(f-.971)*.78)),_=1-Xt(.26,.48,f),R=1-Xt(.103,.236,f),D=(1-C)*(1-M),P=[[0,D*(1-B)],[1,D*B*(1-S)],[2,D*S],[v,C*(1-x)],[v+1,C*x],[v+2,M*(1-C)*(1-_)],[v+3,M*(1-C)*_*(1-R)],[v+4,M*(1-C)*_*R]].sort((U,z)=>z[1]-U[1]);for(const[U,z]of P.slice(0,4))A.push(U),g.push(z)}return s.setAttribute("skinIndex",new da(A,4)),s.setAttribute("skinWeight",new It(g,4)),e&&s.setAttribute("color",new It(r,3)),a.normalizeSkinWeights(),a.bind(new ha(o)),{body:a,hips:l,spine:u,head:h,sides:p}}function Am(i){const{body:e,hips:t,spine:n,head:s,sides:r}=pm(i),a=hm(s),o=new Nn,c=new Nn,l=new Nn,u=new H,h=new H;let p=0;const{damp:A}=Si;let g=0,m=0,d=0,f=0,v=0,C=0;function M(S,B,x,_,R,D,P,U){const z=(x-v)/Math.max(.001,B);v=x,C=A(C,Si.clamp(z*.14,-1,1),15,B),f=A(f,x,23,B),d=A(d,Si.clamp(D*.074,-1,1),12,B),m=A(m,+_,17,B);const y=f*(1-R);g+=B*(6.5*Math.sqrt(f)+7.25*f)*(1-R),p+=B*(2.8+3.82*f)*R;const G=ie(p),J=xe(p),ee=R*(.34+.66*f)*(1-.74*m)*(.83+.064*J),k=(1-f)*(1-R),K=ie(S*1.92),$=ie(g),ve=-xe(g*2-.31),be=1-m,X=(.061*ve+.012)*y-.036*Math.abs(C)+R*(.037*G+.017*ie(S*2.6));t.position.set(-.046*y*xe(g),.68+X,0),t.rotation.set(.023*y*ve+.72*ee,-.154*$*y*(.4+.6*be),.055*y*xe(g)-.095*d),n.scale.set(1+.015*k*K,1+.016*k*K,1+.023*k*K),n.rotation.set(.022+.216*y-.129*m+.28*ee+.079*R+.123*C+.032*y*ve,.36*ie(g-.21)*y*(.21+.79*be)+.011*k*K,-.105*xe(g-.3)*y-.164*d+.006*k*K),s.rotation.set(-.076-.14*y-(ee+.11*R)-.09*C+.045*y*ie(2*g-.92)+.009*k*ie(S*1.92+.6),.019*ie(S*.94)*k-.177*$*y*be+.24*d,.004*k*K+.064*y*xe(g-.44)+.112*d),R>0&&l.copy(t.quaternion).multiply(n.quaternion).invert(),a(B,S,g,y,d,C,P,U);for(const{s:re,arm:Me,elbow:Be,thigh:pe,knee:Re,foot:At}of r){const Te=$*re*y,Ze=Math.max(0,re*xe(g-.08))*y,et=Math.max(0,re*xe(g+.36))*y,Oe=Math.max(0,-re*xe(g))*y;pe.rotation.x=-.82*Te-.65*Ze-.168*Oe+R*(.19+re*.32*ie(p*2)),Re.rotation.x=.045+1.34*et+.31*Oe+R*(.35+.29*re*xe(p*2)),At.rotation.x=-.04-.37*et+.42*Te-.17*Oe+.29*R;const Mt=re*ie(g-.18)*y;if(Me.rotation.set((.88*Mt-.048+.21*y+.011*k*K)*be-1.053*m-.25*R,-re*(m*.16+y*be*.14),re*(-.43+.008*k*K+.084*y*be-.12*m)),Be.rotation.y=Be.rotation.z=0,Be.rotation.x=-.12-(.57*y+.275*Math.max(0,-Mt))*be-.6*m,R>0){const xt=.5+.5*G,Rt=Math.max(0,-G),ct=.11+.28*Rt+.08*(1-J);h.set(re*(.38+.52*xt-.27*J),-ct,.19+.78*J).normalize().applyQuaternion(l),o.setFromUnitVectors(u.copy(Be.position).normalize(),h),h.set(re*(.71*G-.13),-.08+.19*Rt,.82+.11*J).normalize().applyQuaternion(l),h.applyQuaternion(c.copy(o).invert()),c.setFromUnitVectors(u.set(.147*re,-.232,.088).normalize(),h),Me.quaternion.slerp(o,R*be),Be.quaternion.slerp(c,R*be)}}return{wave:$*y,lift:X,step:g,turn:d,stroke:p,reach:R*(.23+.14*f)}}return{body:e,animate:M}}const gm=[[16527703,16766246],[447926,16766243],[10441471,16747468],[16756234,16134749]];function mm([i,e]){const t=new Bi;function n(s,r,a,o,c=s){t.profile([[a,s-.049,c-.049],[a+.009,s-.02,c-.02],[a+.043,s,c],[a+r-.043,s,c],[a+r-.012,s-.013,c-.013],[a+r,s-.052,c-.052]],16,o,.22)}n(.378,.479,.005,jt(i,.89)),n(.416,.197,.45,i);for(const s of[-1,1]){for(const a of[!0,!1]){const o=[[.38,.01],[.384,.14],[.384,.438],[.411,.448],[.419,.47],[.419,.618],[.403,.645],[.38,.652],[.02,.652]].map(([c,l])=>a?[0,l,c*s,.078,.007]:[c*s,l,0,.078,.007]);t.sweep(o,5,e,a?[1,0,0]:[0,0,1],.3)}const r=[[.016,.704],[.103,.813],[.211,.87],[.293,.857],[.332,.795],[.307,.735],[.211,.709],[.046,.701]];t.sweep(r.map(([a,o])=>[s*a,o,-.058*s,.066,.022]),7,e,[0,0,1],.4),t.sweep([[0,.696,0,.064,.019],[.09*s,.721,.131,.068,.017],[.17*s,.681,.239,.078,.016],[.186*s,.672,.31,.073,.012]],6,e)}return t.organic(0,.735,0,.111,.094,.115,e,10,6,.018),t.geometry()}gm.map(mm);function su(i,e,t,n,s,r,a=5,o=.54){const c=[[.82,-.11],[1,-.036],[1,.026],[.89,.1],[.13,.22]];return i.surface(5,a*2,(l,u,h)=>{const[p,A]=c[l],g=(h%2?o:1)*s*p;return[e+g*ie(u),t+A*s,n-g*xe(u),jt(r,l===2?.72:1.06)]})}function Jc(i){return Xt(0,.09,i)*(1-Xt(.36,1,i))}function xm(i){const e=new Bi().organic(0,0,0,1,.83,1,16777215,7,5,.134),t=su(new Bi,0,0,0,1,16777215,4,.29),n=new Bi().surface(2,44,(A,g)=>[(1-A*.073)*xe(g),0,(1-A*.073)*ie(g),16777215],!1),s=[e,t,n].map(A=>{const g=A.geometry();g.setAttribute("fade",new aa(new Float32Array(128),1));const m=new hl({side:Ln,transparent:!0,depthWrite:!1});m.forceSinglePass=!0,m.onBeforeCompile=f=>{f.vertexShader=`attribute float fade;varying float vFade;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFade=fade;`),f.fragmentShader=`varying float vFade;
`+f.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=vFade;
#include <opaque_fragment>`)};const d=new Lf(g,m,128);return d.renderOrder=3,d.frustumCulled=!1,i.add(d),d}),r=new Et,a=new Le,o=[];function c(A,g,m,d,f,v,C=0,M=1){const S=s[A];S.count>=128||(r.position.set(g,m,d),r.rotation.set(A===1?1.02:0,C,0,"XYZ"),r.scale.setScalar(f),r.updateMatrix(),S.setMatrixAt(S.count,r.matrix),S.geometry.attributes.fade.setX(S.count,M),S.setColorAt(S.count++,a.set(v)))}function l(A,g,m=!1){o.push({type:2,x:A,z:g,y:m?.023:.028,t:0,life:m?.68:.89,r:m?1.88:1.08,c:m?16777215:12386303})}function u(A,g,m,d=!1){for(let f=0;f<(d?21:9);f++){const v=it()*Tn,C=(.68+it()*1.6)*(d?2:.81);o.push({type:1,x:A,y:g,z:m,dx:C*xe(v),dz:C*ie(v),dy:2+it()*(d?5:2),t:0,life:.43+it()*.61,r:(d?.17:.104)*(.58+it()),c:[16772969,16777215,16733047,9764823][f%4]})}d&&l(A,m,!0)}function h(A,g,m){m&&l(A,g);for(let d=0;d<5;d++)o.push({type:0,x:A,y:.056,z:g,dx:it()-.5,dz:it()-.5,dy:it()*(m?2.5:.72),r:.045+it()*.068,c:m?13565951:16121855,t:0,life:it()*.24+.21})}function p(A,g,m){for(const d of s)d.count=0;for(let d=o.length-1;d>=0;d--){const f=o[d];f.t+=g;const v=f.t/f.life;if(v>1){o.splice(d,1);continue}if(f.type===2)c(2,f.x,f.y,f.z,f.r*(1-.86*(1-v)**2),f.c,0,Jc(v)*.81);else{const C=f.y+f.dy*f.t-(f.type===1?6:1)*f.t*f.t,M=f.dy>0&&C<f.y?Xt(0,Math.min(f.y,.32),C):1;C>0&&c(f.type,f.x+f.dx*f.t,C,f.z+f.dz*f.t,f.r*(1-.72*v*v),f.c,f.dx*v*3,Jc(v)*M)}}for(const d of m)if(d.state==="free")for(let f=0;f<3;f++){const v=f*2.094+d.phase+A*.97,C=Math.max(0,ie(v*3.74))**5;C>.02&&c(1,d.x+.57*xe(v),.69+.43*ie(v*2.74),d.z+.53*ie(v),C*.102,16775090,0,Xt(0,.35,C))}for(const d of s)d.geometry.attributes.fade.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}return{update:p,burst:u,footstep:h,ripple:l}}function Mm(){const i=document.getElementById("fullscreen"),e=document.documentElement;function t(){e.classList.toggle("sideways",navigator.maxTouchPoints>0&&innerHeight>innerWidth)}if(t(),addEventListener("resize",t),location.hostname!=="itspanicap.github.io")return;let n=!1;async function s(){n=!0;try{document.fullscreenElement||await e.requestFullscreen?.({navigationUI:"hide"})}catch{}try{navigator.maxTouchPoints&&await screen.orientation?.lock?.("landscape")}catch{}}function r(a){n||a.type==="keydown"&&!/^(Key[WASD]|Arrow)/.test(a.code)||s()}document.querySelector("canvas").addEventListener("pointerup",r),addEventListener("keydown",r),i.hidden=!document.fullscreenEnabled,i.onclick=()=>document.fullscreenElement?document.exitFullscreen():s(),document.addEventListener("fullscreenchange",()=>{const a=!!document.fullscreenElement;i.setAttribute("aria-label",a?"Exit fullscreen":"Fullscreen"),i.setAttribute("aria-pressed",String(a)),a||screen.orientation?.unlock?.()})}function vl(){const i=document.documentElement.classList.contains("sideways");return i?{width:innerHeight,height:innerWidth,rotated:i}:{width:innerWidth,height:innerHeight,rotated:i}}function qc(i,e){return e.rotated?[i.clientY,e.height-i.clientX]:[i.clientX,i.clientY]}function vm(i,e,t,n,s){const r=1.25*t,a=(o,c)=>Math.max(t+2,Math.min(c-t-2,o));return(o,c)=>{const l=o-i,u=c-e,h=Math.hypot(l,u),p=1/Math.max(h,t),A=l*p,g=u*p;h>r&&(i=o-A*r,e=c-g*r);const m=Math.min(1,h/t),d=m<.095?0:(m-.095)/(.905*m);return{left:a(i,n),top:a(e,s),knobX:A*t,knobY:g*t,x:A*d,z:g*d}}}function wm(i,e){const t=document.querySelector("#stick"),n=t.firstElementChild,s=new Set,r=/^(Key[WASD]|Arrow(Up|Down|Left|Right))$/;let a,o,c=null,l,u,h,p;function A(){c=null,p=l=null,t.classList.remove("active"),u=vl();const f=Math.min(u.width,u.height);h=Math.min(f*.13,Math.max(36,Math.min(70,f*.108))),t.style.setProperty("--size",h*2+"px")}A();function g(){A(),s.clear()}addEventListener("keydown",f=>{i.inert||!r.test(f.code)||f.ctrlKey||f.metaKey||f.altKey||(f.preventDefault(),s.add(f.code))}),addEventListener("keyup",f=>s.delete(f.code)),i.addEventListener("suspendinput",g),addEventListener("blur",g),addEventListener("resize",g),document.addEventListener("visibilitychange",g),i.addEventListener("contextmenu",f=>f.preventDefault()),i.addEventListener("pointerdown",f=>{if(i.inert||f.button!==0)return;if(c!==null){e(f);return}a=f,o=!1;const[v,C]=qc(f,u);c=f.pointerId,i.setPointerCapture(c),l=vm(v,C,h,u.width,u.height),m(f)});function m(f){c===f.pointerId&&(Math.hypot(f.clientX-a.clientX,f.clientY-a.clientY)>8&&(o=!0),o&&(t.classList.add("active"),p=l(...qc(f,u)),t.style.left=p.left+"px",t.style.top=p.top+"px",n.style.transform="translate("+p.knobX+"px,"+p.knobY+"px)"))}i.addEventListener("pointermove",m);for(const f of["lostpointercapture","pointerup","pointercancel"])i.addEventListener(f,v=>{c===v.pointerId&&(A(),f==="pointerup"&&!o&&e(v))});const d=(f,v)=>+(s.has("Key"+f)||s.has("Arrow"+v));return()=>{const f=d("D","Right")-d("A","Left"),v=d("S","Down")-d("W","Up");if(f||v){const C=Math.hypot(f,v);return[f/C,v/C]}return p?[p.x,p.z]:[0,0]}}function Em(i=()=>{}){let e,t=!1,n=!1,s=!1,r=!1,a=!1,o=!1,c=!0;function l(){if(i(c&&!o&&!a),!e||!t)return;r||(r=!0,e.ready());const u=n&&!a&&!o;u!==s&&(s=u,u?e.start():e.stop())}return{attach(u){e=u,l()},ready(){t=!0,l()},playing(){n||(n=!0,l())},focus(u){a=!u,l()},audio(u){c=u,l()},pause(u){o=u,l()},get suspended(){return o||a}}}function _m(i){const e=Em(i);return addEventListener("blur",()=>e.focus(!1)),addEventListener("focus",()=>e.focus(!document.hidden)),addEventListener("pagehide",()=>e.focus(!1)),addEventListener("pageshow",()=>e.focus(!document.hidden)),document.addEventListener("visibilitychange",()=>e.focus(!document.hidden)),e}const Sm="data:font/woff2;base64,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",dn="#322852",tn="#fff",wl="none",lt=(i,e,t=dn,n=2.65)=>`<path fill="${i}" stroke="${t}" stroke-width="${n}" d="${e}"/>`,Hi=(i,e,t,n,s=wl)=>`<circle cx="${i}" cy="${e}" r="${t}" fill="${n}" stroke="${s}" stroke-width="2.6"/>`,ei=(i,e)=>lt(i,e,wl),gt=(i,e,t=3)=>lt(wl,e,i,t),qr=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})">${ei(tn,"M0-7 Q1-1 6 0 Q1 1 0 7 Q-1 1-6 0 Q-1-1 0-7")}</g>`;function Ka(i,e,t,n){return lt(i,"M10 24 32 7C46-2 67 23 56 37L35 56Z")+ei(e,"M32 43Q40 44 57 28Q58 33 54 38L34 55Z")+gt(tn,"M21 20 35 10",3.6)+gt(n,"M36 20l4 1m6 8 3-3m-3-10 1 2",3.4)+Hi(22.4,40.2,18.6,i,dn)+Hi(22.4,40.2,14.4,t)+gt(n,"M32 46C37 35 25 26 16 33S17 53 25 48C31 44 27 36 21 39Q19 40 21 42",3.55)}function ja(i,e,t,n){const s=n===2?lt("#70ffff","M14 39 4 29 4 43 16 52 48 52 60 43 60 29 50 39Z"):"",r=n===1?ei(tn,"M28.7 21 35.3 16V21L28.7 26ZM28.7 31 35.3 26V31L28.7 36Z"):"";return'<g transform="rotate(33 32 32)">'+s+lt(i,"M28 13H36V39H28Z")+r+lt(e,"M22 4Q18 4 19 9Q20 19 32 20Q44 19 45 9Q46 4 42 4Z")+ei(tn,"M25 9H39Q38 15 32 15Q26 15 25 9")+lt(e,"M16 33H48Q52 33 52 38L54 53Q53 58 48 58H16Q11 58 10 53L12 38Q12 33 16 33Z")+lt(t,"M10 50Q32 53 54 50V54Q54 59 50 59H14Q10 59 10 54Z",dn,2.2)+gt(t,"M20 38 19 45M44 38 45 45",3.6)+(n===2?lt("#fff049","M32 32 35 38 42 39 37 44 38 50 32 47 26 50 27 44 22 39 29 38Z",dn,1.9):gt(t,"M32 38V46",3.6))+qr(16,34,.83)+"</g>"}const Zc=lt(tn,"M6 24Q6 21 10 21H17L32 9Q36 6 36 11V53Q36 58 32 55L17 43H10Q6 43 6 40Z")+ei("#a9e1ff","M8 35H18L34 44V54L18 41H10Q8 41 8 39Z")+gt("#4481b6","M18 23V40",2),Bm={coin:Hi(32,33,27,"#ff9820",dn)+Hi(32,30,24,"#ffdc28")+Hi(32,31,18.9,"#ffaf0e","#ff8811")+lt("#fff76b","M32 14 37 25 48 27 40 35 42 46 32 41 22 46 24 35 16 27 27 25Z","#e5790a",2)+gt("#fffdd5","M13 21Q17 12 26 10",3.8)+qr(48,13),muscle:lt("#ffbc54","M5 43Q6 29 16 13Q18 10 23 9L33 8Q36 8 38 12L40 20Q41 24 36 25H27L24 22Q21 27 22 35Q29 27 39 33Q46 22 55 29Q62 35 58 46Q53 57 31 57Q15 57 8 52Q4 49 5 43Z")+ei("#f17b35","M7 43Q14 51 27 51Q52 52 58 37Q59 56 31 55Q9 55 7 48Z")+gt("#bd522b","M17 40Q24 28 37 34M24 22 27 16 33 15M39 33 41 38",2.5)+gt("#fff2a9","M12 31 18 18M45 31Q49 27 53 31",3.9),map:lt("#ffe59b","M4 53 10 14 25 8 40 14 55 8 61 49 43 57 24 51 7 57Q4 58 4 53Z")+ei("#67da88","M9 47 13 22 26 19 40 26 53 18 57 46 43 52 25 46Z")+gt("#e39b40","M25 10 24 48M40 17 43 54",2.2)+gt(tn,"M12 39Q15 31 21 37T38 34",4)+lt("#ff4754","M42 39Q27 25 27 17A15 15 0 1 1 57 17Q57 25 42 39Z")+Hi(42,17,6.5,tn)+qr(16,19),gift:lt("#ff345e","M9 26H55V54Q55 59 50 59H14Q9 59 9 54Z")+ei("#c52b67","M11 30H53V38H11Z")+lt("#ffce2e","M32 21C10 26 4 12 14 6Q26 0 32 21C38 0 54 3 54 12Q54 23 32 21Z")+ei("#ff8050","M25 18Q14 17 16 12Q19 9 25 18M39 18Q48 9 48 14Q48 18 39 18")+lt("#ff5d79","M8 20H56Q60 20 60 24V30Q60 33 56 33H8Q4 33 4 30V24Q4 20 8 20Z")+lt("#ffe03e","M26 20H38V59H26Z",dn,2.2)+gt("#fff493","M30 24V52",2.8)+qr(16,43,.94),roll0:Ka("#95daff","#439ce5","#fffce9","#3fa3ee"),roll1:Ka("#ff89bc","#e04888","#ffefe4","#fd4488"),roll2:Ka("#63f6c3","#189e9e","#ddfff1","#05998e"),boot:lt("#37afff","M17 9H36V25L46 33Q55 33 59 42V51H17Q10 50 11 43Z")+lt("#ffce33","M9 45Q35 51 60 44V52Q59 56 54 56H14Q9 56 9 51Z")+lt("#fff","M14 7H37Q42 7 42 12V16Q42 20 37 20H14Q10 20 10 16V11Q10 7 14 7Z")+gt(tn,"M29 29 36 26M35 35 42 32",3.7)+lt("#ffe24c","M4 24 25 30 17 38 4 33 13 32Z",dn,2),tool0:ja("#cb7736","#92abc8","#e8f5ff",0),tool1:ja("#ef294f","#ff395b","#fff1cf",1),tool2:ja("#42ecff","#a65aff","#66fff9",2),home:lt("#de8043","M10 24H54V56H10Z")+lt("#fd5263","M3 28 32 6 61 28 56 36 32 19 8 36Z")+lt(tn,"M3 24 29 5Q32 3 35 5L61 24Q63 32 56 31L32 14 8 31Q1 32 3 24Z")+lt("#64dce8","M24 55V40A8 8 0 1 1 40 40V55Z")+Hi(35,46,1.8,dn)+gt(tn,"M7 57H57",5),sound:Zc+gt(dn,"M44 23Q52 32 44 41M51 13Q66 32 51 51",7)+gt(tn,"M44 23Q52 32 44 41M51 13Q66 32 51 51",4),muted:Zc+gt(dn,"M43 24 58 40M43 40 58 24",10)+gt("#ff595c","M43 24 58 40M43 40 58 24",5),full:gt(dn,"M11 24V11H24M40 11H53V24M53 40V53H40M24 53H11V40",11)+gt(tn,"M11 24V11H24M40 11H53V24M53 40V53H40M24 53H11V40",7),close:gt(dn,"M14 14 50 50M14 50 50 14",14)+gt(tn,"M14 14 50 50M14 50 50 14",9)},Cm=Object.fromEntries(Object.entries(Bm).map(([i,e])=>[i,`<svg class="sprite ${i}" aria-hidden="true" viewBox="0 0 64 64" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`]));function Vi(i){return Cm[i]}function bm(){for(const i of document.querySelectorAll("[data-icon]"))i.innerHTML=Vi(i.dataset.icon);document.getElementById("mute").insertAdjacentHTML("beforeend",Vi("muted"))}const Kt=[{name:"Rusty Scoop",rarity:"Common",color:"#5795b8",price:0,capacity:60,width:1.65,power:0},{name:"Candy Plow",rarity:"Rare",color:"#1671ef",price:350,capacity:160,width:2.35,power:20},{name:"Aurora Nova",rarity:"Secret",color:"#972df6",price:5600,capacity:360,width:3.1,power:95}],st=[{name:"Vanilla Valley",flavor:"Vanilla",start:8,price:1,strength:0,color:14874623,stripe:6930431,trim:"#3895d9",emoji:"🍦"},{name:"Berry Bluffs",flavor:"Strawberry",start:36,price:4,strength:55,color:16750013,stripe:15480946,trim:"#e63575",emoji:"🍓"},{name:"Mint Aurora",flavor:"Mint chip",start:74,price:12,strength:240,color:7143385,stripe:1878424,trim:"#008a92",emoji:"🌿"}],Ft=120,Yo=4.5,la=1.15,zi=[55,145,350,800,1750,3800,8400,18e3,35e3,64e3],oi={shop:{x:-8.25,z:-5.4,angle:.43},speed:{x:8.25,z:-5.4,angle:-.43},sell:{x:8.94,z:2.46,angle:-1}};function Kc({x:i,z:e,angle:t}){return{x:i+2.68*Math.sin(t),z:e+2.68*Math.cos(t),angle:t,w:3.65,d:2.4}}const Hn={shop:Kc(oi.shop),speed:Kc(oi.speed),sell:{x:5.48,z:3.5,w:3.75,d:2.55,angle:0}};function ym(i,e,t){const n=Math.cos(t.angle||0),s=Math.sin(t.angle||0);return{x:(i-t.x)*n-(e-t.z)*s,z:(i-t.x)*s+(e-t.z)*n}}function gs(i,e,t=0){const n=ym(i.x,i.z,e);return Math.abs(n.x)<=e.w/2+t&&Math.abs(n.z)<=e.d/2+t}const Tm=[...Object.values(oi).map(i=>({...i,w:4.38,d:2.87})),{x:-8.31,z:4.26,w:5.14,d:3.05},...[-1,1].flatMap(i=>[{x:i*5.48,z:-7.13,w:1.28,d:1.32},{x:i*11.54,z:-6.36,w:2.86,d:2.76},{x:i*11.86,z:-4.42,w:1.06,d:1.22}]),{x:12.995,z:6.96,w:2.66,d:2.54}];function jc(i,e){return Tm.some(t=>gs({x:i,z:e},t))}const cr=i=>st.findLastIndex(e=>-i>=e.start),hn=i=>i.roll.reduce((e,t)=>e+t,0),El=i=>i.roll.reduce((e,t,n)=>e+t*st[n].price,0),Xo=i=>1+Math.floor(i.speed/2),ca=i=>5.4+i.speed*.55,fa=(i,e)=>i.strength>=st[e].strength&&i.owned[e],$c=i=>st[i].strength+" strength + "+Kt[i].name,Gi=[["Sell your first roll","sales",1,30],["Reach 25 strength","strength",25,35],["Grab floating coins","coins",8,65],["Buy the Candy Plow","rare",1,100],["Reach Berry Bluffs","best",1,140],["Sell strawberry scoops","berry",650,425],["Train speed to Lv. 5","speed",5,550],["Reach Mint Aurora","best",2,1150],["Find the summit star","stars",1,1750],["Sell mint scoops","mint",3500,3800],["Reach 1,000 strength","strength",1e3,8e3],["Sell 100 rolls","sales",100,25e3],["Start a coin rush","rushes",1,125],["Start 10 coin rushes","rushes",10,1800]];function ef(i={}){const e={cash:0,strength:0,speed:0,tool:0,best:0,coins:0,sales:0,stars:0,rushes:0,berry:0,mint:0,order:0,served:0};for(const t in e)Number.isSafeInteger(i?.[t])&&i[t]>=0&&(e[t]=i[t]);return e.speed=Math.min(zi.length,e.speed),e.owned=Kt.map((t,n)=>!n||i?.owned?.[n]===!0),e.rare=+e.owned[1],e.owned[e.tool]||(e.tool=0),e.best=Math.min(e.best,st.length-1),e.claimed=Gi.map((t,n)=>i?.claimed?.[n]===!0),e.roll=st.map((t,n)=>Number.isInteger(i?.roll?.[n])?Math.max(0,i.roll[n]):0),hn(e)>Kt[e.tool].capacity&&e.roll.fill(0),e}function Im(i,e){const t=Kt[e];return!t||hn(i)>t.capacity||!i.owned[e]&&i.cash<t.price?!1:(i.owned[e]||(i.cash-=t.price),i.owned[e]=!0,i.tool=e,i.rare=+i.owned[1],!0)}function Dm(i){return i.cash>=zi[i.speed]?(i.cash-=zi[i.speed++],!0):!1}function Rm(i,e){const t=Gi[e];return!t||i.claimed[e]||i[t[1]]<t[2]?!1:(i.cash+=t[3],i.claimed[e]=!0,!0)}function Pm(i,e,t){const n=Kt[i.tool].capacity-hn(i);let s=Math.min(n,t);for(let r=0;r<e&&s<t;r++){const a=Math.min(t-s,i.roll[r]);i.roll[r]-=a,s+=a}return i.roll[e]+=s,s}function Jo(i){const e=i.order%3;return{i:e,goal:[120,240,540][e],reward:[75,480,3200][e]}}function Fm(i){const e=El(i);if(!e)return;const{i:t,goal:n,reward:s}=Jo(i);i.served+=i.roll[t];const r=i.served>=n?s:0;return r&&(i.served=0,i.order++),i.berry+=i.roll[1],i.mint+=i.roll[2],i.sales++,i.cash+=e+r,i.roll.fill(0),{base:e,bonus:r}}function Um(i,e,t,n){return El(i)&&gs(e,Hn.sell)?Math.min(la,t+n):0}function Lm(i,e){const t=cr(e);if(t<0)return ca(i);const n=st[t],s=i.strength+Kt[i.tool].power,r=[18,125,495][t]+(-e-n.start)*[.9,2,6][t];return ca(i)*Math.min(1.18,.48+.72*(s+8)/r)}function Nm(i,e,t,n){const s=(l,u,h)=>Math.min(h,Math.max(u,l)),r=Yo-.42,a=-st[0].start+.69;let o=s(e.x+t,-12.12,12.12),c=s(e.z+n,-Ft,7.26);e.z<a&&(o=s(o,-r,r)),Math.abs(o)>r&&(c=Math.max(c,a)),c>=a&&(jc(o,e.z)&&(o=e.x),jc(o,c)&&(c=e.z));for(let l=1;l<st.length;l++)!fa(i,l)&&c<-st[l].start+2.57&&(c=-st[l].start+2.57);e.x=o,e.z=c}function Qm(){let i=0,e=0,t=0;function n(r){e=Math.max(0,e-r),t=Math.max(0,t-r),e||(i=0)}function s(){return t?2:(e=4,i++,i===5?(i=e=0,t=10,2):1)}return{update:n,pickup:s,get chain(){return i},get time(){return t},get remaining(){return e}}}const Ve=i=>document.getElementById(i),Zr=i=>i.toLocaleString("en-US"),Pn=(i,e)=>{Ve(i).textContent!==e&&(Ve(i).textContent=e)},Fs=(i,e)=>{Ve(i).dataset.value!==e&&(Ve(i).dataset.value=e,Ve(i).innerHTML=e)},fs=i=>Vi("coin")+Zr(i);function Om(i,e,t){const n=new FontFace("Montserrat","url("+Sm+")",{weight:"900"});document.fonts.add(n),n.load().catch(console.warn),bm();let s="",r,a;function o(d){Pn("message",d),Ve("message").hidden=!1,clearTimeout(r),r=setTimeout(()=>Ve("message").hidden=!0,1950)}function c(d,f,v="50%",C="47%"){const M=document.createElement("div");M.className="pop",M.style.left=v,M.style.top=C,M.innerHTML=Vi(f)+d,Ve("hud").append(M),M.onanimationend=()=>M.remove()}function l(){Ve("overlay").hidden=!0,s="",e.inert=Ve("hud").inert=!1,a?.focus?.({preventScroll:!0})}function u(d){s||(a=document.activeElement),s=d,e.inert=Ve("hud").inert=!0,e.dispatchEvent(new Event("suspendinput")),Ve("overlay").hidden=!1,Ve("items").scrollTop=0,h(),Ve("close").focus({preventScroll:!0})}function h(){Pn("title",{shop:"Shovels",speed:"Speed training",quests:"Quests",map:"Travel"}[s]),Fs("wallet",fs(i.cash));const d=Ve("items"),f=d.scrollTop;d.replaceChildren();function v(M,S,B,x,_,R,D="#52caf5",P=!1){const U=document.createElement("div");U.className="row"+(P?" active":""),U.style.setProperty("--rarity",D),U.innerHTML=(_?'<div class="thumb">'+Vi(_)+"</div>":"")+'<div class="desc">'+(R?'<span class="tag">'+R+"</span>":"")+M+"<small>"+S+'</small></div><button class="btn">'+B+"</button>";const z=U.querySelector("button");z.disabled=!x,z.onclick=()=>{x()&&(t.success(),s&&h())},d.append(U)}let C="";if(s==="shop")Kt.forEach((M,S)=>{const B=i.tool===S,x=hn(i)>M.capacity,_=i.owned[S];v(M.name,M.capacity+" scoops · "+M.width+" m wide"+(M.power?" · +"+M.power+" push":""),B?"Equipped":x?"Sell first":_?"Equip":fs(M.price),!B&&!x&&(_||i.cash>=M.price)&&(()=>Im(i,S)),"tool"+S,M.rarity,M.color,B)}),C="Equipped shovels add push power in thick ice cream.";else if(s==="speed")v("Speed  ·  Lv. "+i.speed,ca(i).toFixed(2)+" m/s"+(i.speed<zi.length?"  →  "+(ca(i)+.55).toFixed(2)+" m/s":""),i.speed===zi.length?"Max":fs(zi[i.speed]),i.cash>=zi[i.speed]&&(()=>Dm(i)),"boot"),v("Strength","Every two speed levels add +1 per tap.","+"+Xo(i)+" / tap",null,"muscle",null,"#ffa814"),C="Tap anywhere on the snow or press Space to train.";else if(s==="map")v("Frosty Plaza","Shovels, speed training and sales","Go",()=>(l(),t.travel(-1),!0),"home"),st.forEach((M,S)=>{const B=i.best>=S;v(M.name,M.flavor+" · "+M.price+" per scoop<br>"+(B?"Travel unlocked":fa(i,S)?"Reach the gate to unlock travel":$c(S)),B?"Go":"Locked",B&&(()=>(l(),t.travel(S),!0)),"roll"+S,"Area "+(S+1),M.trim)}),C="Walk to each new area once to unlock fast travel.";else{const M=Jo(i);v("Ice cream order","Sell "+st[M.i].flavor.toLowerCase()+" scoops · "+i.served+" / "+M.goal,"+"+fs(M.reward),null,"roll"+M.i,"Auto bonus",st[M.i].trim);const S=([,B,x],_)=>i.claimed[_]?2:i[B]>=x?0:1;Gi.map((B,x)=>x).sort((B,x)=>S(Gi[B],B)-S(Gi[x],x)).forEach(B=>{const[x,_,R,D]=Gi[B],P=i[_]>=R&&!i.claimed[B];v(x,Math.min(R,i[_])+" / "+R+" · "+Zr(D)+" coins",i.claimed[B]?"Done":P?"Claim":"In progress",P&&(()=>Rm(i,B)),null,null,void 0,P)}),C="Collect 5 coins less than 4 seconds apart for a 10-second coin rush!"}Pn("note",C),d.scrollTop=f}Ve("tool").onclick=()=>u("shop"),Ve("map").onclick=()=>u("map"),Ve("quests").onclick=()=>u("quests"),Ve("close").onclick=l,Ve("overlay").onclick=d=>{d.target===Ve("overlay")&&l()},Ve("power").onclick=()=>t.tap(),Ve("back").onclick=()=>t.travel(-2);for(const d of["power","back"])Ve(d).addEventListener("pointerdown",f=>f.preventDefault());addEventListener("keydown",d=>{if(s){d.code==="Escape"&&l();return}d.code==="Space"&&!d.altKey&&!d.ctrlKey&&!d.metaKey&&(d.preventDefault(),d.repeat||t.tap()),d.code==="KeyQ"&&!d.repeat&&u("quests"),d.code==="KeyR"&&!d.repeat&&hn(i)&&t.travel(-2)});let p=-1,A;function g(d){if(d===p)return;p=d;const f=Ve("location");A?.cancel(),f.hidden=d<0,!(d<0)&&(f.textContent=st[d].emoji+"  "+st[d].name,A=f.animate([{opacity:0},{opacity:1,offset:.09},{opacity:1,offset:.72},{opacity:0}],{duration:2800,easing:"linear"}),A.onfinish=()=>{f.hidden=!0})}function m(d,f,v){const C=Kt[i.tool],M=hn(i),S=El(i),B=cr(d.z);Pn("cash",Zr(i.cash)),Pn("strength",Zr(i.strength)),Pn("gain","+"+Xo(i)+" / tap"),Pn("load",M+" / "+C.capacity),Fs("flavorIcon",Vi("roll"+Math.max(0,i.roll.findLastIndex(U=>U>0)))),Ve("tool").style.setProperty("--rarity",C.color),Ve("tool").title=C.name,Fs("tool",Vi("tool"+i.tool)+"<span>"+C.rarity+"</span>"),Ve("fill").style.width=M/C.capacity*100+"%",Ve("badge").hidden=!Gi.some((U,z)=>!i.claimed[z]&&i[U[1]]>=U[2]);const x=gs(d,Hn.sell,1.14),_=f>0,R=Jo(i),D=i.served+i.roll[R.i]>=R.goal?R.reward:0;Ve("back").hidden=!M||x,Ve("offer").hidden=!x,Ve("hold").hidden=!_,Ve("meter").hidden=_,x&&Fs("offer",S?"Sell for "+fs(S+D):"Roll is empty"),M&&!x&&Fs("back",(M===C.capacity?"Full! ":"")+"Return to sell "+fs(S+D)),Ve("bar").style.width=f/la*100+"%",g(B),Ve("chain").hidden=!v.chain&&!v.time,v.time?Pn("chain","2× coins  ·  "+Math.ceil(v.time)+"s"):v.chain&&Pn("chain",v.chain+" / 5 for rush  ·  "+Math.ceil(v.remaining)+"s");let P="";if(B>=0){const U=st[B+1];U&&U.start+d.z<7&&!fa(i,B+1)?P="Need "+$c(B+1):M||(P="Move over fresh ice cream")}else x&&M&&!_?P="Stand on SELL":!M&&!i.sales&&!x&&(P=navigator.maxTouchPoints?"Tap for strength  ·  Drag to scoop":i.strength?"Drag or use WASD to scoop":"Tap for strength   ·   Drag or WASD to move");Ve("hint").hidden=!P,P&&(Pn("hint",P),Ve("hint").style.bottom=x||M?"calc(var(--bottom) + 2.34rem)":"")}return{get open(){return!!s},show:u,toast:o,popup:c,update:m}}const Us=new H;function un(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Us.copy(e),Us[n]=0,Us.normalize();const l=.5*a/(a+o),u=1-Us.angleTo(i)/c;return Math.sign(Us[t])===1?u*l:o/(a+o)+l+l*(1-u)}class _l extends Zi{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new H,l=new H,u=new H(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,p=this.attributes.normal.array,A=this.attributes.uv.array,g=h.length/6,m=new H,d=.5/a;for(let f=0,v=0;f<h.length;f+=3,v+=2)switch(c.fromArray(h,f),l.copy(c),l.x-=Math.sign(l.x)*d,l.y-=Math.sign(l.y)*d,l.z-=Math.sign(l.z)*d,l.normalize(),h[f+0]=u.x*Math.sign(c.x)+l.x*r,h[f+1]=u.y*Math.sign(c.y)+l.y*r,h[f+2]=u.z*Math.sign(c.z)+l.z*r,p[f+0]=l.x,p[f+1]=l.y,p[f+2]=l.z,Math.floor(f/g)){case 0:m.set(1,0,0),A[v+0]=un(m,l,"z","y",r,n),A[v+1]=1-un(m,l,"y","z",r,t);break;case 1:m.set(-1,0,0),A[v+0]=1-un(m,l,"z","y",r,n),A[v+1]=1-un(m,l,"y","z",r,t);break;case 2:m.set(0,1,0),A[v+0]=1-un(m,l,"x","z",r,e),A[v+1]=un(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),A[v+0]=1-un(m,l,"x","z",r,e),A[v+1]=1-un(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),A[v+0]=1-un(m,l,"x","y",r,e),A[v+1]=1-un(m,l,"y","x",r,t);break;case 5:m.set(0,0,-1),A[v+0]=un(m,l,"x","y",r,e),A[v+1]=1-un(m,l,"y","x",r,t);break}}static fromJSON(e){return new _l(e.width,e.height,e.depth,e.segments,e.radius)}}const Hr=new Map,Qe=16186879,mt=16757779,dt=15014971,ht=2697301,Hm=[16726361,16759826,3331545,16740018,11032317];class Vt extends Bi{box(e,t,n,s,r,a,o,c=.06,l=0,u=0,h=0){c=c<.044||Math.min(s,r,a)<.154?0:Math.min(s*.49,r*.49,a*.49,c);const p=[s,r,a,c].join();Hr.has(p)||Hr.set(p,c?new _l(s,r,a,1,c):new Zi(s,r,a).toNonIndexed());const A=Hr.get(p).attributes.position,g=new ke().makeRotationFromEuler(new ai(l,u,h,"YXZ")).setPosition(e,t,n),m=jn(),d=jn(),f=Hr.get(p).attributes.normal,v=this.positions.length/3;this.custom??=[];for(let C=0;C<A.count;C++)m.fromBufferAttribute(A,C).applyMatrix4(g),d.fromBufferAttribute(f,C).transformDirection(g),this.indices.push(this.point(m.x,m.y,m.z,o)),this.custom.push(v+C,d.x,d.y,d.z);return this}geometry(){const e=super.geometry(),t=this.custom??[];for(let n=0;n<t.length;n+=4)e.attributes.normal.setXYZ(t[n],t[n+1],t[n+2],t[n+3]);return e}ball(e,t,n,s,r,a=s,o=s,c=9){return c=Math.min(c,s<.12?6:s<.3?7:14),this.organic(e,t,n,s,a,o,r,c,Math.ceil(c*.59),.013)}line(e,t,n,s,r=6){return this.sweep([[...e,n],[...t,n]],r,s)}post(e,t,n,s,r,a,o=s,c=9){return this.profile([[t,s,s,e,n],[t+r,o,o,e,n]],c,a)}attach(e,t=0,n=0,s=0,r=0,a=On){const o=this.mesh(a);return o.position.set(t,n,s),o.rotation.y=r,e.add(o),o}}function ds(i,e,t,n,s,r=mt){const a=i.positions.length;su(i,0,0,0,s,r,5,.58);for(let o=a;o<i.positions.length;o+=3){const c=i.positions[o+1],l=i.positions[o+2];i.positions[o]+=e,i.positions[o+1]=t-l,i.positions[o+2]=n+c}}function Un(i,e,t,n,s=!1){i.post(e,0,t,.179*n,.887*n,7289381);for(let r=0;r<4;r++){const a=(.481+r*.664)*n,o=(1.113-r*.178)*n,c=(1.453-r*.087)*n,l=[21831,287832,33894,171121][r],u=h=>.078*n*xe(7*h+r*1.6);for(let h=0;h<2;h++){const p=h?Qe:l,A=h?[.56,.87,.902,.82,.56,.207,.062,.012]:[.38,.973,1,.926,.56,.207,.062,.012],g=[.055,0,.088,.196,.426,.752,.951,1];i.surface(8,21,(m,d)=>{const f=u(d)*(1-g[m]),v=A[m]*o*(1+f*.49);return[e+v*xe(d),a+(h?.236*n:0)+c*g[m]+f*(h?1.4:1),t+v*ie(d),jt(p,[.47,.67,.82,.96,1.03,1.06,1.12,1.13][m])]})}if(s){const h=11-r*2;for(let p=0;p<h;p++){const A=p*Tn/h+.26*r,g=u(A),m=e+o*xe(A)*.987,d=t+o*ie(A)*.987,f=a+n*.138+g,v=n*(p%2?.112:.139);i.ball(m,f,d,v,[dt,mt,56794,mt,15938897][p%5]),i.ball(m-v*.29,f+.4*v,d+.818*v,v*.227,16774092,v*.285,v*.128,6)}}}s&&ds(i,e,n*3.903,t,n*.426)}function tr(i,e,t,n,s,r){i.box(e,n*.43,t,n,n*.86,n,s).box(e,n*.79,t,n*1.08,n*.23,n*1.08,s),i.box(e,n*.46,t,n*.2,.93*n,1.1*n,r,.025).box(e,n*.46,t,1.1*n,n*.93,n*.2,r,.025);for(const a of[-1,1])i.sweep([[e,n*.94,t,.055],[e+a*n*.23,n*1.12,t,.065],[e+a*n*.3,n*.99,t,.055],[e,n*.94,t,.05]],7,r)}function Gm(i,e,t){i.ball(e,.65,t,.79,Qe,.72,.77,16).ball(e,1.61,t,.586,Qe,.56,.586,16),i.post(e,1.12,t,.54,.21,dt,.55,24),i.box(e-.25,.933,t+.595,.213,.62,.12,dt,.05,-.41,0,-.26);for(const n of[-1,1])i.ball(e+.21*n,1.72,t+.532,.067,ht),i.ball(e+.35*n,1.58,t+.47,.09,16746647,.055,.03),i.line([e+n*.61,.85,t],[e+n*1.13,1.4,t],.055,8533314),i.ball(e+n*1.12,1.4,t,.166,dt,.2);for(let n=0;n<2;n++)i.ball(e,.47+.3*n,t+.754,.075,ht);i.sweep([[e,1.57,t+.55,.106],[e+.21,1.51,t+.94,.01]],10,16740385),i.post(e,2,t,.66,.1,ht,.66,20).post(e,2.05,t,.41,.53,ht,.47,18).post(e,2.1,t,.44,.15,dt,.46,18),i.ball(e,2.58,t,.468,Qe,.091,.462);for(let n=-2;n<=2;n++)i.ball(e+.085*n,1.392+.018*n*n,t+.539,.027,ht);for(let n=0;n<3;n++)i.box(e-.281+n*.041,.78+.152*n,t+.674-.061*n,.217,.052,.026,16768900,.009,-.41,0,-.26);i.ball(e+.265,2.192,t+.361,.077,dt),i.ball(e+.382,2.243,t+.274,.065,dt),i.ball(e+.386,2.309,t+.241,.064,1480258,.128,.072)}function ru(i,e,t,n,s,r,a){const o=[];for(let c=0;c<=a;c++){const l=e+(t-e)*c/a,u=n-r*ie(Math.PI*c/a);o.push([l,u,s,.029]),i.post(l,u-.118,s,.044,.12,ht),i.ball(l,u-.18,s,.093,[16721719,16763398,323324,16730279,6815540][c%5],.123)}i.sweep(o,5,ht)}function qo(i,e,t,n,s,r){i.ball(e,t,n,s,r,s*.88,s,13);for(let a=0;a<8;a++)i.ball(e+s*.81*xe(a*.785),t-s*.32,n+s*.81*ie(a*.785),s*.26,r)}function km(i,e,t,n){i.post(e,0,t,.081*n,2.45*n,Qe),i.ball(e,2.47*n,t,.79*n,16720987,.79*n,.2*n,18);const s=[];for(let r=0;r<60;r++){const a=.0116*r;s.push([e+a*n*xe(r*.24),n*(2.47+a*ie(r*.24)),t+n*.17*Math.sqrt(1-a*a),.073*n])}i.sweep(s,7,Qe)}function au(i,e,t,n){for(const s of[0,-1,1]){const r=n*(s?1.8:3.2);i.sweep([[e,0,t,.43*n],[e+s*n*.69,r*.72,t,.38*n],[e+s*n,r,t,.01]],5,s?8612351:59895)}}function Sl(i,e,t,n,s,r,a,o=0){const c=document.createElement("canvas");c.width=640,c.height=Math.round(640*t/e);const l=c.getContext("2d"),u=new ml(c);u.colorSpace=Jt,u.anisotropy=4;const h=new Dt(new Vn(e,t),new hl({map:u,transparent:!0,depthWrite:!1}));h.position.set(n,s,r),h.rotation.x=o,i.add(h);function p(){l.clearRect(0,0,c.width,c.height),l.save(),a(l,c.width,c.height),l.restore(),u.needsUpdate=!0}return p(),document.fonts.ready.then(p),h}function ou(i,e,t,n,s,r,a,o=.9,c=-.27){return Sl(i,n,o,s,r,a,(l,u,h)=>{l.fillStyle="#232245",l.beginPath(),l.roundRect(0,0,u,h,h*.31),l.fill(),l.fillStyle=t,l.beginPath(),l.roundRect(9,7,u-18,h-20,h*.27),l.fill(),l.strokeStyle="#ffffff73",l.lineWidth=4,l.stroke(),l.font="900 "+Math.min(h*.67,u/(e.length*.8))+"px Montserrat, sans-serif",l.lineJoin="round",l.textBaseline="middle",l.textAlign="center",l.strokeStyle="#241836",l.lineWidth=h*.067,l.strokeText(e,u/2,h*.516,u*.9),l.fillStyle="white",l.fillText(e,u/2,h*.5,u*.9)},c)}function Vm(i,e){const t=new Vt,n=[7837114,15672654,7876607][i],s=[14610431,Qe,3800319][i],r=[10375463,dt,ht][i];t.line([-.58,1.16,.54],[.58,1.16,.54],.086,r);for(const o of[-1,1])t.line([.48*o,1.16,.54],[.48*o,1.06,.63],.068,r),t.line([.48*o,1.06,.63],[o*.34,.29,1.23],.065,r),t.line([.39*o,.54,.99],[o*.34,.29,1.23],.081,s),t.box(o*(e/2-.068),.333,1.515,.136,.419,.778,n,.065,.363),t.box(o*(e/2-.068),.522,1.592,.148,.082,.751,s,.036,.363),t.line([.52*o,1.16,.54],[.307*o,1.16,.54],.091,ht,10),t.ball(.562*o,1.16,.54,.092,s);const a=[[1.217,.633],[1.19,.518],[1.198,.385],[1.234,.254],[1.312,.153],[1.455,.086],[1.582,.071],[1.884,.072]];t.sweep(a.map(([o,c])=>[0,c,o,e*.5,.065]),24,n,[1,0,0],.19),t.box(0,.645,1.218,e+.013,.094,.156,s,.045),t.box(0,.105,1.916,e+.042,.127,.161,s,.052);for(let o=-2;o<=2;o++){const c=e*o*.152;t.sweep(a.slice(1,-1).map(([l,u],h)=>[c,u+.019*h,l-.054+.014*h,.039,.032]),8,i?s:5534361),t.ball(c,.515,1.267,.04,i?mt:ht),t.ball(c,.178,1.691,.035,i?mt:6719906,.014,.035)}if(i===0)for(const[o,c,l]of[[-.57,1.67,.061],[-.505,1.645,.028],[.304,1.774,.042],[.359,1.743,.02]])t.ball(o,.142,c,l,12151616,.013,.038);if(i===1)for(let o of[-1,1])for(let c=0;c<4;c++)t.box((c+.5)*o*.25,.167,1.71,.1,.026,.32,Qe,.008,0,.41);if(i===2)for(const o of[-1,1]){for(let c=0;c<3;c++)t.sweep([[o*(1.34-.16*c),.34,1.23,.16],[o*(1.95-.24*c),.96-.19*c,1.11,.016]],5,c%2?mt:s);t.ball(o*1.4,.58,1.22,.125,mt)}return t.mesh(On)}function zm(i){const e=new ki,t=new Vt;t.sweep([[-1,0,0,.84],[-.96,0,0,.97],[-.88,0,0,1],[.88,0,0,1],[.96,0,0,.97],[1,0,0,.84]],32,i.color,[0,1,0]);for(const n of[-1,1]){const s=[];for(let r=0;r<78;r++){const a=r*.2,o=.045+a*.058;s.push([n*(1.01-.074*o**14),o*xe(a),o*ie(a),.057])}t.sweep(s,7,i.stripe)}for(let n=0;n<65;n++){const s=it()*Tn;t.ball(it()*1.81-.905,xe(s),ie(s),.046,Hm[n%5],.039,.056,6)}return t.attach(e,0,0,0,0,cm),e}function sn(i,e,t,n,s,r,a){const o=i.positions.length,c=i.custom?.length??0;a(i);const l=xe(r),u=ie(r);for(let h=o;h<i.positions.length;h+=3){const p=i.positions[h],A=i.positions[h+2];i.positions[h]=e+s*(p*l+A*u),i.positions[h+1]=t+s*i.positions[h+1],i.positions[h+2]=n+s*(-p*u+A*l)}for(let h=c;h<(i.custom?.length??0);h+=4){const p=i.custom[h+1],A=i.custom[h+3];i.custom[h+1]=p*l+A*u,i.custom[h+3]=-p*u+A*l}}function Ys(i,e,t,n,s,r,a=0){const c=[10375474,9585451,10639416,9980723][a%4];sn(i,e,0,t,1,r,l=>{l.box(0,s*.5-.22,0,n+.022,s+.46,1.54,5514545,0);const u=Math.max(1,Math.round(s/1.64)),h=s/u;for(let p=0;p<u;p++){const A=(p+.5)*h,g=[[1,.73,.47],[.99,.82,.65],[.83,1.026,1.11],[.76,1.05,1.2],[.7,1.028,.76],[.64,1.012,.95],[.12,1.013,.98]];l.surface(g.length,16,(m,d)=>{const[f,v,C]=g[m];return[_i(xe(d),.26)*f*(n*.5-.032),A-_i(ie(d),.26)*f*(h*.5-.042),v,jt(c,C)]})}if(l.surface(7,24,(p,A)=>{const g=[.7,.95,1,1.015,.94,.76,.14][p],m=Math.pow(.5+.5*xe(5*A+a*2.23),3)*.21+.08*ie(2*A+a);return[_i(xe(A),.34)*g*(n*.5+.135),s+[-.09,-.14,-.047,.09,.23,.31,.36][p]-m*Math.max(0,1-p*.19),_i(ie(A),.35)*g*1.13+.046,jt(Qe,[.61,.71,.86,1,1,1.03,1.03][p])]}),a%3!==0){const p=(a%2?-.21:.23)*n;l.ball(p,s-.061,1.093,.145,Qe,.27+.09*(a%3),.089),l.ball(p+.2,s-.09,1.087,.09,Qe,.164,.074)}})}function fr(i,e,t,n,s,r=dt){sn(i,e,t,n,s,0,a=>{for(const o of[-1,1])a.sweep([[o*.07,0,0,.095],[o*.41,.086,.028,.237,.139],[o*.57,.112,.04,.249,.159],[o*.64,.134,.02,.19,.09]],10,r,[0,1,0],.6),a.sweep([[0,0,-.045,.12,.041],[o*.16,-.23,-.024,.126,.037],[o*.31,-.48,.055,.116,.04]],6,r,[1,0,0],.44);a.ball(0,0,.089,.151,jt(r,1.35),.158,.13),a.ball(-.039,.051,.21,.036,16755847)})}function Kr(i,e,t,n,s=!1){const a=(l,u)=>{const h=l/48,p=Math.max(0,h-.66)*10.6,A=.115,g=.361;return[e+(s?-1:1)*(g*(1-xe(p))+A*xe(p)*xe(u)),n+Math.min(.66,h)*2.34+g*ie(p)-A*ie(p)*xe(u),t+(s?-1:1)*A*ie(u)]};for(let l=0;l<10;l++)i.surface(6,10,(h,p)=>{const A=l*5+h;return[...a(A,p),l%2?Qe:dt]},!1);const[o,c]=a(50,Math.PI/2);i.ball(o,c,t,.115,Qe),fr(i,e,n+1.18,t+.11,.55,dt)}function Wm(i,e,t,n){i.post(e,0,t,.353,.465,ht),i.post(e,.42,t,.37,.105,mt),i.post(e,.53,t,.21,3.43,Qe);for(let r=-1;r<5;r++)for(let a=0;a<20;a++){const o=[];for(const p of[0,1])for(const A of[a,a+1]){const g=A*Tn/20;o.push(i.point(e+(.21+.009)*xe(g),Math.max(.53,Math.min(3.858,.53+(r+A/20)*.68+.323*p)),t+(.21+.009)*ie(g),n))}const[c,l,u,h]=o;i.indices.push(c,u,h,h,l,c)}for(const r of[.53,3.84])i.post(e,r,t,.276,.167,mt,.286,16);i.ball(e,4.078,t,.25,ht,.23,.25),ds(i,e,4.48,t,.524,mt),fr(i,e,3.33,t+.24,.815,n),i.ball(e,.12,t,.69,Qe,.28,.61)}function Zo(i,e,t,n=0){sn(i,e,n,t,1,0,s=>{s.post(0,0,0,.24,.14,ht,.24,8),s.post(0,.14,0,.195,.17,mt,.145,8),s.post(0,.275,0,.098,1.27,ht,.079),s.post(0,1.53,0,.281,.13,mt,.32,8),s.post(0,1.66,0,.228,.41,jt(16768380,2.4),.286,8);for(const r of[-1,1])for(const a of[-1,1])s.line([r*.17,1.62,a*.17],[r*.21,2.1,a*.21],.026,ht,5);s.post(0,2.07,0,.398,.23,ht,.13,8),s.ball(0,2.227,0,.355,Qe,.139,.355),s.ball(0,2.391,0,.078,mt),fr(s,0,1.42,.094,.479)})}function lu(i,e,t,n,s){for(let r=0;r<14;r++){const a=Tn*r/14;i.ball(e+xe(a)*s*.52,t+ie(a)*s*.52,n,s*.183,r%2?162648:235098,.174*s,.124*s,7),r%2===0&&i.ball(e+xe(a)*s*.51,t+ie(a)*s*.51,n+.12*s,s*.082,r%4?16764724:dt)}fr(i,e,t-.407*s,n+.19*s,s*.665)}function Ym(i){i.ball(0,1.105,0,.575,13267513,.775,.244,14);for(const s of[-1,1]){i.sweep([[s*.18,.968,0,.28,.21],[s*.448,.409,.002,.297,.202],[s*.481,.231,0,.249,.161],[s*.49,.17,0,.154,.102]],10,13267513,[1,0,0]);const r=s===1?.36:-.154;i.sweep([[s*.3,1.42,0,.248,.176],[s*.818,1.42+r*.81,.003,.232,.178],[s*.948,1.42+r,.002,.192,.149],[s*1.02,1.42+r*1.09,.002,.121,.108]],9,13267513,[0,1,0]);for(let a=0;a<2;a++){const o=[];for(let c=0;c<9;c++){const l=c*.044-.176,u=.036*xe(c*2.32);o.push(a?[s*(.75+u-.48*l*r),1.426+.73*r+l,.181-l*l*1.6,.034]:[s*(.412+l),.427+u,.208-l*l,.034])}i.sweep(o,6,16775398)}}i.ball(0,2,0,.664,13267513,.618,.26,16);for(const s of[-1,1])i.ball(s*.218,2.052,.243,.073,5382443,.092,.036),i.ball(s*.207,2.093,.272,.023,Qe),i.ball(s*.395,1.907,.219,.099,16740736,.062,.025);i.sweep(Array.from({length:10},(s,r)=>[(r-4.5)*.044,1.866-.101*ie(r*Math.PI/9),.25,.032]),7,16775398),i.sweep(Array.from({length:19},(s,r)=>[(r-9)*.052,2.375+.047*ie(r*1.03),.173-(r-9)**2*.0016,.036]),6,16775398),fr(i,0,1.421,.245,.612),i.ball(0,1.046,.25,.09,16764987),i.ball(0,.766,.229,.091,1697990)}function Xm(i,e){i.post(0,.025,0,.127,1.416,13793838,.606,16);for(const t of[-1,1])for(let n=0;n<8;n++)i.sweep(Array.from({length:10},(s,r)=>{const a=Tn*n/8+t*1.84*Math.log(.35+r/9),o=.149+r*.05;return[o*xe(a),.093+.149*r,o*ie(a),.021]}),5,16757332);i.post(0,1.36,0,.634,.118,16756811,.657,18),qo(i,0,1.741,0,.784,e),qo(i,-.043,2.397,.029,.605,Qe);for(let t=0;t<17;t++){const n=2.4*t,s=.529-.017*t,r=2.397+.526*Math.sqrt(1-(s/.61)**2);i.line([s*xe(n),r,s*ie(n)],[s*xe(n)+.079,r+.046,s*ie(n)+.048],.031,[dt,mt,1623807,15881125][t%4],6)}i.ball(0,2.969,0,.195,dt),i.sweep([[0,3.04,0,.03],[.047,3.245,0,.022],[.187,3.316,0,.009]],6,6303521)}function Jm(i){const e=[[0,.04],[.14,.31],[.581,.71],[.97,.88],[1.294,.85],[1.52,.643],[1.616,.32],[1.59,.034]];i.profile(e,18,16130384);for(let t=1;t<5;t++){const[n,s]=e[t];for(let r=0;r<9;r++){const a=Tn*(r+.5*t)/9;i.ball(s*xe(a),n,s*ie(a),.037,16764792,.071,.037,6)}}for(let t=0;t<8;t++){const n=t*Tn/8;i.sweep([[0,1.661,0,.081,.042],[.401*xe(n),1.734,.401*ie(n),.246,.066],[.793*xe(n),1.475,.793*ie(n),.016,.018]],7,t%2?5620020:1420363,[-ie(n),0,xe(n)])}i.line([0,1.601,0],[.129,1.941,0],.09,3509564)}function Gr(i,e){for(const t of[.19,.535])i.ball(0,t,0,.646,e,.203,.646,13),i.post(0,t<.3?.178:.452,0,.631,.091,jt(e,.8),.637,16);i.post(0,.268,0,.608,.186,16774094,.61,16)}const qm=[["sundae","pine","cookie","lamp","pine","cane","cookie","sundae"],["berry","pop","cake","lamp","sundae","berry","pine","pop"],["ice","cake","pine","sundae","lamp","ice","cane","cake"]];function Zm(i,e,t,n,s,r,a=[]){const o=e*5.97,c=qm[n],l=c[(s+(e>0?3:0))%c.length],u=.87+.06*((s*3+e+1)%4),h=-e*.69;sn(i,o,.54,t,u,h,A=>{switch(l){case"sundae":Xm(A,r);break;case"cookie":Ym(A);break;case"pine":Un(A,0,0,.93,!0);break;case"cane":Kr(A,0,0,.14),Kr(A,-.33,-.21,.48,!0);break;case"lamp":Zo(A,0,0),a.push([o,.54+1.87*u,t,1.65,.6]);break;case"berry":Jm(A);break;case"pop":km(A,0,0,.866);break;case"cake":Gr(A,r),sn(A,0,.682,-.08,1,0,g=>Gr(g,n===2?10912767:16741298)),sn(A,.033,1.36,0,.71,0,g=>Gr(g,16764809));break;case"ice":au(A,0,0,.987);break}}),l==="cake"||l==="berry"||l==="ice"?sn(i,o-e*.45,.526,t+1.02,.49,h,A=>Gr(A,r)):l==="pine"||l==="lamp"?sn(i,o-e*.49,.578,t+.84,.737,.245,A=>tr(A,0,0,1,dt,mt)):l==="cookie"&&Kr(i,o+e*.388,t-.795,.36,e>0)}function Km(i){const e=new Vn(34,19,170,95).rotateX(-Math.PI/2).translate(0,0,1.5),t=e.attributes.position,n=[],s=[[5.48,-7.1],[-5.48,-7.1],[-10.38,3.45]];for(const{x:A,z:g,angle:m}of Object.values(oi)){const d=ie(m),f=xe(m);for(const v of[-1,1])s.push([A+1.66*d+v*1.58*f,g+1.66*f-v*1.58*d])}for(let A=0;A<t.count;A++){const g=t.getX(A),m=t.getZ(A),d=.52*ie(1.78*g+.44*m)+.32*xe(1.37*m-.62*g)+.16*ie(3.12*g+2.6*m),f=Math.min(12.92-Math.abs(g),8.36-m,Math.abs(g)>4.68?8+m:10),v=1-Si.smoothstep(f+.14*d,0,1.28);t.setY(A,-.008+.01*d+(.42+.23*d)*v);let C=1-.13*v;for(const{x:S,z:B}of Object.values(oi))C-=.36*Math.exp(-.26*(g-S)**2-.42*(m-B)**2);const M=new Le(14807295).multiplyScalar(C*(.982+.027*d+.028*it()));for(const[S,B]of s){const x=Math.exp(-.37*((g-S)**2+(m-B)**2));M.r+=x*.78,M.g+=x*.23,M.b-=x*.22}n.push(M.r,M.g,M.b)}e.setAttribute("color",new It(n,3)),e.computeVertexNormals();const r=yi({rim:.07,gloss:.035,declarations:`
    float grain(vec2 p){
      vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }`,fragment:`
      vec2 cell=pos.xz*6.;
      float seed=grain(floor(cell));
      vec2 f=abs(fract(cell)-.5);
      float star=max(0.,1.-min(f.x+f.y*4.,f.y+f.x*4.)*1.94);
      float glint=star*smoothstep(.936,.985,seed)*pow(.5+.5*sin(seed*1600.+time*2.6),4.);
      outgoingLight+=.027*(grain(floor(pos.xz*72.))-.5)+vec3(.62,.74,.94)*glint;
    `}),a=new Dt(e,r);a.receiveShadow=!0,i.add(a);const o=36,c=new Vn(.294,.479).rotateX(-Math.PI/2),l=new aa(new Float32Array(o).fill(-20),1);c.setAttribute("born",l);const u=new Lf(c,new yn({uniforms:{time:lr},transparent:!0,depthWrite:!1,vertexShader:`attribute float born; uniform float time; varying vec2 v; varying float fade;
    void main(){v=uv*2.-1.;fade=1.-smoothstep(1.5,5.8,time-born);
     gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;varying float fade;
    void main(){float d=length(vec2(v.x,v.y*.84));
     vec3 color=mix(vec3(.38,.48,.74),vec3(1.),smoothstep(.45,.88,d)*smoothstep(-.2,.65,v.y));
     gl_FragColor=vec4(color,(1.-smoothstep(.51,.92,d))*fade*.32);}`}),o);u.frustumCulled=!1,u.count=0,i.add(u);let h=0;const p=new ke;return(A,g,m,d,f)=>{const v=d%2?.153:-.153;p.makeRotationY(m+v*.64).setPosition(A+v*xe(m),.009,g-v*ie(m)),u.setMatrixAt(h,p),l.setX(h,f),l.needsUpdate=u.instanceMatrix.needsUpdate=!0,u.count=Math.min(u.count+1,o),h=(h+1)%o}}function ma(i,e){const t=new rn,n=[],s=[],r=[],a=[];e.forEach(([c,l,u,h,p],A)=>{for(const[m,d]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(c,l,u),s.push(m,d),r.push(h,p,A*4.56);const g=4*A;a.push(g,g+1,g+2,g,g+2,g+3)});for(const[c,l,u]of[["position",n,3],["uv",s,2],["lightData",r,3]])t.setAttribute(c,new It(l,u));t.setIndex(a);const o=new Dt(t,new yn({transparent:!0,blending:$r,depthWrite:!1,uniforms:{time:lr},vertexShader:`attribute vec3 lightData; varying vec2 v; varying float strength; uniform float time;
    void main(){v=uv; strength=lightData.y*(.95+.05*sin(time*2.+lightData.z));
      vec4 center=modelViewMatrix*vec4(position,1.);
      center.xy+=uv*lightData.x;center.z+=min(.46,lightData.x*.48);
      gl_Position=projectionMatrix*center;}`,fragmentShader:`varying vec2 v; varying float strength;
    void main(){float d=dot(v,v);
      gl_FragColor=vec4(1.,.52,.15,strength*(exp(-d*6.)+.68*exp(-d*32.)));}`}));return o.userData.glow=!0,o.renderOrder=3,i.add(o),o}const wn=10044203,jr=14648645,Gs=6104625,Bl=16769952,Ko=new Le(3.64,1.21,.235),jo=new Le(5,2.84,.86),cu={shop:[2587878,1195660,4840703,"SHOVELS","#227fdc"],speed:[16402747,10692156,16755762,"TRAIN","#e9463a"],sell:[178048,549211,7796399,"SELL","#029d79"]};function jm(i,e,t,n){for(let s=0;s<6;s++)i.box(0,2.697+.265*s,0,3.72-.61*s,.275,2.15,s%2?wn:11884336,.044);for(const s of[-1,1]){const r=-s*.568;i.box(s*1.1,3.49,0,2.674,.255,2.936,t,.075,0,0,r),i.box(s*1.1,3.49,1.454,2.682,.303,.192,e,.074,0,0,r),i.box(s*1.1,3.482,1.56,2.642,.089,.052,Bl,.02,0,0,r),i.box(s*1.1,3.741,.007,2.832,.361,3.098,Qe,.17,0,0,r);for(let a=0;a<7;a++){const o=s*(.172+a*.324),c=4.441-Math.abs(o)*.637;i.ball(o,c-.057,1.494,.228,Qe,.15+.082*ie(7*o),.155),a%2===0&&i.ball(o,c-.108,1.505,.085,Qe,.196,.079),i.ball(o,c-.434,1.585,.063,jo),n.push([o,c-.434,1.585,.51,.34])}}i.box(0,4.405,0,.379,.35,3.13,Qe,.148);for(let s=0;s<5;s++)i.box(1.387,3.35+s*.196,-.634,.518,.197,.552,s%2?11814965:9843251,.04);i.box(1.387,4.319,-.634,.68,.19,.7,Gs,.062),i.box(1.387,4.448,-.634,.72,.177,.724,Qe,.082),i.box(1.387,4.54,-.634,.382,.023,.382,6506586,0),i.sweep([[0,3.657,1.099,.414],[0,3.657,1.225,.396]],24,jr),i.sweep([[0,3.657,1.225,.325],[0,3.657,1.244,.314]],24,Ko),i.box(0,3.657,1.267,.046,.653,.067,wn),i.box(0,3.657,1.267,.653,.046,.067,wn),n.push([0,3.67,1.24,1.16,.33])}function $m(i,e,t,n,s){sn(i,e,t,n,1,0,r=>{r.ball(0,.178,0,.33,Qe,.282,.294,12),r.ball(0,.49,0,.375,Qe,.326,.356,16),r.post(0,.174,0,.295,.135,s,.31,16);for(const a of[-1,1])r.ball(a*.129,.517,.306,.039,ht,.057,.032),r.ball(a*.205,.446,.277,.059,16746640,.036,.031),r.ball(a*.301,.114,.21,.106,s);r.sweep([[0,.444,.33,.059],[-.08,.43,.54,.012]],9,16742170),r.ball(.017,.756,0,.346,s,.303,.337,14),r.ball(.118,1.064,0,.131,Qe),r.post(0,.646,0,.37,.128,Qe,.367,18)})}function ex(i,e,t){if($m(i,-.779,1.136,1.22,t),e==="shop")for(let n=-1;n<=1;n++){const s=.555+n*.49,r=[7579856,dt,10046975][n+1];i.line([s-.039,1.432,1.21],[s+.058,2.194,1.21],.044,wn),i.box(s+.054,2.14,1.22,.307,.112,.124,r,.042,0,0,-.124),i.box(s,1.49,1.22,.421,.469,.123,r,.065,-.21,0,-.124);for(const a of[-1,0,1])i.box(s+a*.098,1.47,1.295,.027,.28,.032,Bl,0,-.21,0,-.124);i.box(s-.043,1.263,1.29,.449,.098,.148,Qe,.036,0,0,-.124)}else if(e==="sell")for(let n=0;n<3;n++){const s=.065+.48*n;i.post(s,1.167,1.252,.065,.408,15040820,.197),i.post(s,1.474,1.252,.198,.079,16758852,.212),qo(i,s,1.681,1.252,.237,[16734608,16775659,3338185][n]),i.ball(s+.051,1.89,1.28,.079,dt)}else{for(let n=0;n<2;n++){const s=1.49+n*.458;i.line([-.076,s,1.13],[1.09,s,1.13],.07,12969195);for(const r of[-1,1]){const a=.51+.385*r;i.line([a-.095,s,1.13],[a+.095,s,1.13],.212,n?5128070:16136275,12),i.line([a-.048,s,1.13],[a+.048,s,1.13],.22,n?8618474:16750634,12)}}for(const n of[-1,1])i.line([.96*n,1.089,1.56],[.96*n,.159,2.04],.074,ht),i.line([.96*n,1.089,1.56],[.96*n,.717,2.21],.081,mt),i.ball(.96*n,.717,2.21,.088,ht);i.box(0,1.064,1.59,2.1,.354,.204,ht,.067,-.401),i.box(0,1.089,1.699,1.615,.219,.066,1204358,.031,-.401);for(let n=0;n<8;n++)i.box(-.65+n*.184,1.04+.0095*n,1.741,.123,.055+.017*n,.065,jt(2621421,2),0,-.401)}}function tx(i){const[e,t,n]=cu[i],s=new Vt,r=[];s.box(0,.16,0,3.688,.296,2.336,Gs,.107),s.box(0,.56,0,3.523,.81,2.192,t,.064),s.box(0,1.722,-.225,3.343,1.863,1.805,wn,.052);for(let a=-5;a<=5;a++)s.box(a*.294,.583,1.122,.282,.732,.171,a%2?e:jt(e,.85),.029);s.box(0,.316,1.196,3.53,.129,.106,jr),s.box(0,1.05,1.132,3.798,.214,.702,jr,.077),s.box(0,1.075,1.394,3.82,.122,.217,Bl,.049),s.box(0,1.822,.744,3.16,1.525,.164,Ko);for(let a=-2;a<=2;a++)s.box(a*.61,1.876,.845,.058,1.516,.108,wn);s.box(0,2.063,.858,3.26,.062,.104,wn),r.push([0,1.81,.97,2.27,.217]);for(const a of[-1,1]){s.box(a*1.578,1.407,1.019,.257,2.373,.278,wn),s.box(a*1.578,1.327,1.17,.119,2.378,.068,jr);for(const o of[.385,.951,2.387])s.box(a*1.578,o,1.03,.316,.14,.337,n);for(let o=0;o<8;o++)s.box(a*1.715,.417+o*.287,-.023,.178,.283,2.237,o%2?wn:12214071,.04);s.box(a*1.822,1.696,-.095,.117,1.211,1.252,Gs),s.box(a*1.887,1.696,-.095,.068,1.018,1.021,Ko),s.box(a*1.941,1.696,-.095,.06,1.038,.084,wn),s.box(a*1.941,1.696,-.095,.06,.084,1.038,wn);for(const o of[-1,1])s.box(a*1.902,1.696,-.095+o*.766,.096,1.19,.298,e);s.box(a*1.901,1.064,-.095,.301,.176,1.577,Qe,.073),r.push([a*1.963,1.72,-.095,1.65,.34]),s.ball(a*1.578,.019,.793,.658,Qe,.332,.799),s.line([a*1.672,2.61,1.361],[a*1.672,2.056,1.361],.027,Gs),s.post(a*1.672,1.731,1.361,.138,.374,jo,.172,8),s.post(a*1.672,2.074,1.361,.221,.163,Gs,.071,8),s.post(a*1.672,1.681,1.361,.174,.097,mt,.172,8),r.push([a*1.672,1.921,1.383,1.215,.551])}ex(s,i,e),jm(s,e,t,r),s.box(0,2.698,1.317,3.567,.861,.31,t,.121,-.176),s.box(0,3.124,1.263,3.556,.133,.385,Qe,.063);for(const a of[-1,1])lu(s,a*1.763,2.648,1.527,.539);for(let a=-13;a<=13;a++){const o=a*.123,c=.781+.119*xe(o*4);s.ball(o,c,1.292,.127,a%2?33114:353352,.137,.105,7),a%3===0&&(s.ball(o,c-.047,1.405,.078,a%2?dt:jo),a%2===0&&r.push([o,c-.047,1.405,.548,.395]))}return{a:s,lights:r}}function nx(i,e){const{x:t,z:n,angle:s}=oi[e],r=new ki,{a,lights:o}=tx(e),c=On.clone();c.onBeforeCompile=On.onBeforeCompile,c.customProgramCacheKey=On.customProgramCacheKey,a.attach(r,0,0,0,0,c),ma(r,o),r.position.set(t,0,n),r.rotation.y=s,r.userData.occluder={x:t,z:n};const[,,,l,u]=cu[e];ou(r,l,u,3.212,0,2.738,1.522,.767,-.176),e==="sell"&&r.scale.setScalar(.937),i.add(r)}function ix(i){const e=new rn,t=[],n=[],s=[];for(const[a,o]of Object.entries(oi)){const{x:c,z:l,angle:u}=o,h=a==="sell"?.937:1,p=c+h*(1.387*xe(u)-.634*ie(u)),A=l-h*(1.387*ie(u)+.634*xe(u));for(let g=0;g<4;g++){const m=n.length/3;for(const[d,f]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(p,4.548*h,A),t.push(d,f,g*.25+u);s.push(m,m+1,m+2,m,m+2,m+3)}}e.setAttribute("position",new It(n,3)),e.setAttribute("puff",new It(t,3)),e.setIndex(s);const r=new Dt(e,new yn({uniforms:{time:lr},transparent:!0,depthWrite:!1,vertexShader:`uniform float time; attribute vec3 puff; varying vec2 coord; varying float alpha;
    void main(){
      float t=fract(time*.36+puff.z);
      coord=puff.xy;
      vec3 drift=vec3(t*(.65+.235*sin(time*2.-4.*t)),1.98*t,-.22*t);
      vec4 p=modelViewMatrix*vec4(position+drift,1.);
      p.xy+=coord*(.184+.552*t);
      gl_Position=projectionMatrix*p;
      alpha=.45*(1.-t)*smoothstep(0.,.19,t);
    }`,fragmentShader:`varying vec2 coord;varying float alpha;
    void main(){gl_FragColor=vec4(.993,.962,1.,alpha*(1.-smoothstep(.16,.93,dot(coord,coord))));}`}));i.add(r)}function sx(){const i=On.clone();return i.onBeforeCompile=On.onBeforeCompile,i.customProgramCacheKey=On.customProgramCacheKey,i}function rx(i,e){const{x:t,z:n,w:s,d:r,angle:a}=Hn[e],o=new ki;o.position.set(t,0,n),o.rotation.y=a,i.add(o);const c=new Vt;if(c.box(0,.037,0,s+.072,.102,r+.072,8434386,.041),c.box(0,.086,0,s,.082,r,16580607,.035),e==="speed"){for(const l of[-1,1])c.box(1.01*l,.147,0,.095,.072,r-.36,11716576,.032),c.box(1.01*l,.17,.873,.107,.053,.22,ht,.022);for(let l=0;l<10;l++)c.box(0,.131,-.938+.2*l,1.9,.009,.023,12244452,0)}c.attach(o),Sl(o,s,r,0,.152,0,(l,u,h)=>{if(l.lineCap="round",l.lineJoin="round",l.fillStyle="#d0ebff",l.beginPath(),l.roundRect(12,12,u-24,h-24,39),l.fill(),l.fillStyle="#ffffff",l.beginPath(),l.roundRect(36,36,u-72,h-72,29),l.fill(),l.strokeStyle="#8fb7d9",l.lineWidth=6,l.setLineDash([24,15]),l.beginPath(),l.roundRect(23,23,u-46,h-46,34),l.stroke(),l.setLineDash([]),e==="sell")l.font="900 148px Montserrat, sans-serif",l.textAlign="center",l.textBaseline="middle",l.strokeStyle="#29466b",l.lineWidth=17,l.strokeText("SELL",u*.5,h*.535),l.strokeText("SELL",u*.5,h*.51),l.fillText("SELL",u*.5,h*.51);else{if(e==="speed"){l.fillStyle="#d6e4f4";for(let p=0;p<10;p++)l.fillRect(u*.25,h*.164+p*h*.073,u*.5,3)}for(let p=0;p<2;p++)l.beginPath(),l.moveTo(u/2-88,h*.48+p*87),l.lineTo(u/2,h*.337+p*87),l.lineTo(u/2+88,h*.48+p*87),l.lineWidth=45,l.strokeStyle="#53789e",l.stroke(),l.lineWidth=27,l.strokeStyle="#fff",l.stroke()}},-Math.PI/2)}function ax(i){ix(i);for(const s of Object.keys(oi))nx(i,s);for(const s of Object.keys(Hn))rx(i,s);const e=new Vt;for(const s of[-1,1]){for(let r=0;r<9;r++){const a=r*2.04-7.93;Ys(e,s*13.84,a,2.04,2.58,-s*Math.PI/2,r),(r===0||r===5||r===8)&&Un(e,s*15.03,a,1.24)}for(let r=0;r<5;r++){const a=s*(5.437+r*1.875);Ys(e,a,-9.07,1.875,2.65,0,r)}Un(e,s*11.54,-6.36,1.235,!0),Un(e,s*10.64,-7.12,.78),sn(e,s*11.86,.016,-4.42,.965,-s*.33,r=>Kr(r,0,0,.04,s>0)),Zo(e,s*5.48,-7.13),e.ball(s*5.43,.035,-7.276,.816,Qe,.217,.543);for(let r=0;r<7;r++)Ys(e,s*(r+.5)*1.94,9.13,1.94,1.12,Math.PI,r)}const t=new Vt;t.ball(-8.41,0,4.46,2.71,Qe,.314,1.639),t.ball(-7.11,.024,4.91,1.38,Qe,.218,.874),Un(t,-9.21,3.98,1.13,!0),sn(t,-6.676,.082,4.22,1.11,.56,s=>Gm(s,0,0)),sn(t,-8.61,.176,4.89,1.04,.334,s=>tr(s,0,0,.937,dt,mt)),sn(t,-7.61,.122,5.168,.762,-.238,s=>tr(s,0,0,.83,2859498,Qe));const n=t.attach(i,0,0,0,0,sx());n.userData.occluder={x:-8.63,z:4.28},Un(e,12.995,6.96,1.101,!0);for(const s of[-1,1]){for(let r=0;r<6;r++){const a=-6.2+r*2.62;e.ball(s*12.81,.065,a,.78+it()*.49,Qe,.31+it()*.36,1.67)}for(let r=0;r<5;r++)Un(e,s*(10.5+it()*5.1),-11-r*2.18,1.38+it()*.75)}Zo(e,-10.38,3.45),ma(i,[[-10.38,1.87,3.45,1.74,.62],...[-1,1].flatMap(s=>[[s*5.48,1.87,-7.13,1.67,.52],[s*4.56,4.5,-8,1.35,.32],[s*11.54,4.83,-6.36,1.23,.39]])]),e.attach(i);for(const{x:s,z:r}of[...Object.values(oi),{x:-8.26,z:4.25}])ga(i,s,.013,r,3.55,2.42,.39,3425670)}function ox(i,e){const t=st[e].start,n=st[e+1]?.start??Ft+7,s=[],r=Math.ceil((n-t)/10),a=(n-t)/r;for(let o=0;o<r;o++){const c=t+o*a,l=new Vt;for(const h of[-1,1]){const p=-h*Math.PI/2,A=3.8+.38*xe(o*1.71+h);for(let m=0;m<5;m++){const d=-c-(m+.5)*a/5;Ys(l,h*8.24,d,a/5,A,p,m+o*5)}l.box(h*5.914,.045,-c-a*.5,2.87,.837,a+.015,8930354,.071),l.box(h*5.921,.446,-c-a*.5,2.931,.278,a+.074,Qe,.116);for(let m=0;m<7;m++){const d=-c-(m+.5)*a/7;l.ball(h*4.954,.503,d,.509,Qe,.148+.079*xe(m*1.5),.907)}for(let m=0;m<2;m++){const d=-c-a*(.246+m*.481+h*.059);Zm(l,h,d,e,o*2+m,st[e].color,s)}const g=-c-a*(h<0?.728:.291);Un(l,h*10.043,g,1.61),Un(l,h*10.728,g+1.922,1.265)}const u=l.attach(i);u.userData.section=-c-a/2}s.length&&ma(i,s)}function lx(i,e,t){const n=-e.start,s=new Vt;for(const l of[-1,1]){const u=l*4.56;Wm(s,u,n,[dt,14232952,231810][t])}const r=new Vt;for(const l of[-1,1])ru(r,l*4.57,0,4.11,n,.51,9);lu(r,0,4.06,n+.095,1.017);const a=r.attach(i);if(ma(a,[-1,1].flatMap(l=>Array.from({length:9},(u,h)=>[l*4.57*h/9,3.93-.51*ie(Math.PI*h/9),n,.694,.39]))),a.material=On.clone(),a.material.transparent=!0,a.userData.gate=n,s.attach(i),!t)return;const o=new Vt;for(let l=-11;l<=11;l++)o.box(l*.39,1,0,.39,.24,.2,l%2?Qe:dt,.02);const c=o.attach(i,0,0,n);return ou(c,e.strength+" STR + "+Kt[t].name,"#623ab5",4.91,0,1.21,.195,.71),c}function cx(i){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,512,512);for(let s=0;s<12;s++){const r=s*512/12,a=t.createLinearGradient(0,r,0,r+43);a.addColorStop(0,i?"#e8d4dc":"#b4d8f4"),a.addColorStop(.19,"#fff"),a.addColorStop(.8,i?"#fffaf4":"#f6fdff"),a.addColorStop(1,i?"#eddce9":"#c6eaff"),t.fillStyle=a,t.fillRect(0,r,512,43)}for(let s=0;s<170;s++){const r=it()*512,a=it()*512;t.save(),t.translate(r,a),t.rotate(it()*Tn),t.fillStyle=["#eb3665","#ffffff","#6aaaea","#ac542b","#ff8541","#46dfcd"][Math.floor(it()*6)],i||(t.fillStyle=["#2ba9ed","#ffffff","#62cfed","#ff74a2","#7072ff"][s%5]),i===2&&s%2===0&&(t.fillStyle="#5e3247"),t.beginPath(),t.roundRect(-2,-4,4.22,9+it()*5,2),t.fill(),t.restore()}const n=new ml(e);return n.wrapT=n.wrapS=ea,n.colorSpace=Jt,n.anisotropy=4,n}function fx(i){const e=[],n=st[0].start;for(let h=0;h<st.length;h++){const p=st[h],A=st[h+1]?.start??Ft+7,g=(A-p.start)*4,m=new Vn(Yo*2,g/4,36,g).rotateX(-Math.PI/2),d=cx(h);d.repeat.set(1,g/36);const f=new Dt(m,new Vo({map:d,color:p.color}));f.position.z=-(p.start+A)/2,f.receiveShadow=!0,i.add(f);const v=m.attributes.position,C=m.attributes.uv;for(let S=0;S<=g;S++){const B=(A-n)*4-S;for(let x=0;x<=36;x++){const _=S*37+x,R={pos:v,k:_,g:m,i:h,until:0,h:.234+.015*ie(B*2.094)+.019*ie(x*.77+B*.17)+it()*.016};v.setY(_,R.h),C.setX(_,C.getX(_)+ie(S*.2)*.012),C.setY(_,C.getY(_)+.48/g*ie(x*.41+S*.095)),e[B*37+x]=R}}m.computeVertexNormals();const M=new Dt(new Vn(9.2,g/4+.13).rotateX(-Math.PI/2),new Vo({color:[9753338,16571370,12386290][h]}));M.receiveShadow=!0,M.position.set(0,-.018,f.position.z),i.add(M)}const s=new Set,r=new Set;function a(h,p){h.pos.setY(h.k,p),r.add(h.g)}let o=0,c=-1;function l(h,p,A,g,m){const d=cr(A);if(d<0)return 0;d!==c&&(c=d,o=0);let f=0;const v=Kt[h.tool].width,C=xe(g),M=-ie(g);for(let S=-v/2;S<=v/2;S+=.15)for(let B=.24;B<=1.47;B+=.18){const x=Math.round((p+S*C-B*M+Yo)*4),_=Math.round((-A-S*M-B*C-n)*4);if(x<0||x>36||_<0)continue;const R=e[_*37+x];!R||R.i!==d||R.until||(R.until=m+18,s.add(R),a(R,-.036),o++,o>=4&&(f+=Pm(h,d,1),o=0))}return f}function u(h,p=!1){p&&(o=0);for(const A of s)(p||h>=A.until)&&(A.until=0,a(A,A.h),s.delete(A));for(const A of r)A.attributes.position.needsUpdate=!0,A.computeVertexNormals();r.clear()}return{cut:l,update:u}}function ux(i){const e=new Float32Array(930);for(let o=0;o<e.length;o+=3)e[o]=it()*30-15,e[o+1]=it()*13,e[o+2]=it()*30-22;const t=new rn;t.setAttribute("position",new Cn(e,3));const n=document.createElement("canvas");n.width=n.height=32;const s=n.getContext("2d"),r=s.createRadialGradient(16,16,2,16,16,16);r.addColorStop(0,"white"),r.addColorStop(.52,"#ffffffeb"),r.addColorStop(1,"#ffffff00"),s.fillStyle=r,s.fillRect(0,0,32,32);const a=new Zd(t,new Nf({color:16777215,size:.132,map:new ml(n),transparent:!0,opacity:.87,depthWrite:!1}));return a.frustumCulled=!1,i.add(a),function(o,c,l){for(let u=0;u<e.length;u+=3)e[u]+=.23*ie(l+u)*o,e[u+1]-=o*(.63+.13*(u%5)),e[u+1]<0&&(e[u+1]=12),e[u+2]=c+((e[u+2]-c+22)%30+30)%30-22;t.attributes.position.needsUpdate=!0}}function dx(i){const e=Km(i);ax(i);const t=Sl(i,1.48,1.68,0,.08,-4.13,(m,d,f)=>{m.lineJoin="round",m.lineCap="round";for(let v=0;v<2;v++){m.beginPath(),m.moveTo(d*.19,f*(.4+.345*v)),m.lineTo(d*.5,f*(.184+.345*v)),m.lineTo(d*.81,f*(.4+.345*v));for(const[C,M]of[["#283966",131],["#ffffff",104],["#ffbc09",76]])m.strokeStyle=C,m.lineWidth=M,m.stroke()}},-Math.PI/2),n=st.map((m,d)=>(ox(i,d),lx(i,m,d))),s=fx(i),r=ux(i),a=new Vt;for(let m=-4;m<=4;m++)Un(a,m*2.23,-Ft-9.2,1.65+it()*.8,!0),a.ball(m*1.36,.27,-Ft-6.6,1.51,Qe,.93,1.63),Ys(a,m*1.36,-Ft-6.91,1.36,1.57,0,m+4);for(const m of[-1,1]){const d=m*3.94;au(a,d,-Ft-4.65,1.32),a.post(d,.08,-Ft-3.9,.32,3.69,ht);for(let f=0;f<9;f++)a.post(d,f*.419+.14,-Ft-3.9,.33,.21,f%2?Qe:mt);ds(a,d,4.25,-Ft-3.9,.64),tr(a,d-m*.79,-Ft-4,.96,dt,mt),tr(a,d-m*1.61,-Ft-4.35,.76,9316577,mt)}ru(a,-3.94,3.94,3.77,-Ft-3.9,.86,19),ds(a,0,3.32,-Ft-3.72,.61),a.attach(i);const o=[],c=new Vt;c.sweep([[0,0,-.08,.298],[0,0,-.06,.345],[0,0,.057,.345],[0,0,.09,.307]],20,mt),c.sweep([[0,0,.081,.28],[0,0,.101,.269]],20,16351232),ds(c,0,0,.11,.222,16772169);const l=c.mesh(On);for(let m=11;m<Ft-2;m+=3.5){const d=l.clone(),f=2.72*ie((m-9)*.37);i.add(d);const v=ga(i,f,.29,-m,.51,.34,.41,10441273);o.push({mesh:d,x:f,z:-m,shadow:v,phase:m,state:"free",until:0})}const u=new Vt;ds(u,0,0,0,1.23),o.push({mesh:u.attach(i,0,1,-Ft+1.3),x:0,z:-Ft+1.3,phase:1,state:"free",summit:!0,until:0});const h=i.children.filter(m=>m.userData.occluder),p=i.children.filter(m=>m.userData.section!==void 0),A=i.children.filter(m=>m.userData.gate!==void 0);function g(m,d,f,v,C){for(const M of h){const{x:S,z:B}=M.userData.occluder,x=Math.abs(d.x-S)<2.32&&B-d.z>.45&&B-d.z<5.7;x!==M.userData.faded&&(M.userData.faded=x,M.traverse(_=>{if(_.userData.glow){_.visible=!x;return}_.isMesh&&(_.material.transparent=x||!!_.material.map,_.material.opacity=x?.22:1,_.material.needsUpdate=!0)}))}for(const M of p)M.visible=d.z-M.userData.section<23&&d.z-M.userData.section>-14;for(const M of A)M.material.opacity=Si.smoothstep(d.z-M.userData.gate,-1.1,.9),M.visible=M.material.opacity>0,M.children[0].visible=M.material.opacity>.64;t.visible=d.z>-2.8&&!m.roll.some(Boolean),t.position.z=-5.05+.105*ie(4*f),r(v,d.z,f),s.update(f),n.forEach((M,S)=>{M&&(M.visible=!fa(m,S))});for(const M of o){const S=Math.hypot(d.x-M.x,d.z-M.z);M.until&&f>M.until&&S>3&&(M.until=0),!M.until&&S<1.14&&(M.until=f+(M.summit?75:19),C(M)),M.state=M.until?"cooldown":"free",M.mesh.visible=!M.until&&Math.abs(M.z-d.z)<20,M.shadow&&(M.shadow.visible=M.mesh.visible),M.mesh.position.set(M.x,(M.summit?1.83:1.04)+.133*ie(3*f+M.phase),M.z),M.mesh.rotation.set(-.35,.79*ie(2*f+M.phase),.12*ie(f+M.phase))}}return{road:s,update:g,pickups:o,footprint:e}}Mm();const ti=document.querySelector("canvas"),Yt=am(ti),nr=_m(Yt.enable),ir=new tm({canvas:ti,alpha:!1,antialias:!0,powerPreference:"high-performance"});ir.shadowMap.enabled=!0;ir.shadowMap.type=Vs;const bn=new Qd,Ci=new En(39,1,.18,63);bn.background=new Le(11778285);bn.fog=new ul(12371188,21,44);const Ti=new xl(16767917,1.29);Ti.castShadow=!0;Ti.shadow.mapSize.set(1024,1024);Ti.shadow.normalBias=.021;Ti.shadow.bias=-22e-5;Ti.shadow.radius=3.45;const hx=om(Ti,Ci);bn.add(Ti,Ti.target,new sh(11127551,16758204,1.64),new xl(11250431,.38));const fu=new xl(16761235,.88);fu.position.set(3,1.6,-6);bn.add(fu);const uu="snow-roll-simulator.v1";let je,ws=!1;try{je=ef(JSON.parse(localStorage.getItem(uu)))}catch{je=ef()}function Es(){try{localStorage.setItem(uu,JSON.stringify(je)),ws=!1}catch{ws=!1}}addEventListener("pagehide",Es);document.addEventListener("visibilitychange",()=>{document.hidden&&Es()});setInterval(()=>{ws&&Es()},2200);const Wi=Qm(),si=Om(je,ti,{travel:mx,tap:mu,success(){Yt.unlock(),Yt.land(!0),Es()}}),Ls=dx(bn),px=Uint8Array.from(atob(nm.split(",")[1]),i=>i.charCodeAt(0)).buffer,du=Am(px),ri=du.body;bn.add(ri);const Xs=new Vt;for(const i of[-1,1])Xs.ball(i*.135,.217,.445,.046,ht,.069,.039),Xs.ball(i*.135-.008,.239,.481,.014,16777215),Xs.ball(i*.225,.156,.403,.06,16738657,.027,.018);Xs.sweep([[-.073,.148,.435,.014],[0,.114,.436,.016],[.073,.148,.435,.014]],7,ht);Xs.attach(ri.skeleton.bones[2]);for(const i of[7,12]){const e=new Vt;e.ball(0,-.055,.065,.151,8404264,.093,.227,12),e.post(0,.052,0,.151,.088,16774624,.149,14),e.attach(ri.skeleton.bones[i])}const xa=new Vt;xa.profile([[.29,.29,.281],[.32,.375,.35],[.462,.364,.334],[.478,.28,.259]],22,dt);xa.box(-.19,.178,-.29,.185,.47,.107,dt,.042,-.14,0,-.28);xa.box(-.232,.033,-.323,.19,.069,.113,16773070,.016,-.14,0,-.28);xa.attach(ri.skeleton.bones[1]);const hu=Kt.map((i,e)=>Vm(e,i.width)),pu=st.map(zm);ri.add(...hu,...pu);const Ax=ga(bn,0,.014,0,.79,.561,.64,2629716),$a=ga(ri,0,.019,1.99,1.4,.88,.45,3810923),Mi=xm(bn),gx=wm(ti,mu),{damp:Oi,clamp:sr}=Si,Ut={x:0,z:.16};let Mn=-.48,rr=0,ar=0,gi=0,mi=0,vn=0,kr=0,Kn=0,tf="",ks=0,nf=0,Zn=0,sf=0,Ns=0,Au,rf,Js=!0,gu=245e4;function Cl(){const{width:i,height:e}=vl();Ci.aspect=i/e,Au=22.25*Math.max(1,Math.min(1.54,(1.72/Ci.aspect)**.84)),Ci.updateProjectionMatrix(),ir.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(gu/(i*e)))),ir.setSize(i,e,!1),Js=!0}Cl();addEventListener("resize",Cl);function mu(i){if(si.open||nr.suspended)return;nr.playing(),Yt.unlock();const e=Xo(je);je.strength+=e,ws=!0,ks=1,Yt.pickup(1+je.strength%3);const t=vl(),n=i?t.rotated?i.clientY:i.clientX:t.width*.53,s=i?t.rotated?t.height-i.clientX:i.clientY:t.height*.47;si.popup("+"+e,"muscle",sr(n,57,t.width-57)+"px",sr(s,95,t.height-30)+"px")}function mx(i){i>=0&&i>je.best||(Yt.unlock(),Yt.send(),Wi.update(10),Ut.x=i===-2?Hn.sell.x-Hn.sell.w/2-1.04:0,Ut.z=i===-2?Hn.sell.z:i===-1?0:-st[i].start-2.45,Mn=i===-2?-.64:Math.PI,gi=mi=Kn=0,rr=Ut.x,ar=Ut.z,ti.dispatchEvent(new Event("suspendinput")),Mi.burst(Ut.x,1,Ut.z,!0))}function xx(i){const e=Wi.time>0,t=i.summit?1500:[5,18,60][cr(i.z)]*Wi.pickup();!e&&Wi.time&&(je.rushes++,si.toast("Coin rush! Double coins + speed"),Yt.land(!0)),je.cash+=t,ws=!0,i.summit?(je.stars++,si.toast("Summit star! +1,500 coins"),Yt.land(!0)):(je.coins++,Yt.pickup(4),si.popup("+"+t,"coin")),Mi.burst(i.x,1,i.z,i.summit)}function xu(i){vn+=i,lr.value=vn,Wi.update(Ut.z>-st[0].start+1?10:i);const[e,t]=gx(),n=Lm(je,Ut.z)*(Wi.time?1.25:1);(e||t)&&nr.playing(),gi=Oi(gi,n*e,17,i),mi=Oi(mi,n*t,17,i);const{x:s,z:r}=Ut;Nm(je,Ut,gi*i,mi*i);const{x:a,z:o}=Ut,c=cr(o),l=Math.hypot(a-s,o-r),u=i?Math.min(1,l/(i*n)):0,h=Mn;if(u>.06){const M=Math.atan2(gi,mi)-Mn;Mn+=Math.atan2(ie(M),xe(M))*(1-Math.exp(-i*18))}c>je.best&&(je.best=c,Es(),Yt.land(!0),Mi.burst(a,1,o,!0));const p=gs(Ut,Hn.shop)?"shop":gs(Ut,Hn.speed)?"speed":"";if(p&&p!==tf&&(si.show(p),gi=mi=0,Kn=0),tf=p,u>.07&&c>=0){const M=hn(je);Ls.road.cut(je,a,o,Mn,vn)&&(ws=!0,hn(je)===Kt[je.tool].capacity&&M<hn(je)?(Yt.land(!0),Mi.burst(a,1,o,!0)):vn>sf&&(Yt.pickup(1+Math.floor(hn(je)/Kt[je.tool].capacity*4)),sf=vn+.51),Mi.footstep(a+ie(Mn)*1.3,o+xe(Mn)*1.3,!1))}if(Kn=Um(je,Ut,Kn,i),Kn>=la){Zn=0;const M=Fm(je);Kn=0,Es(),Yt.land(!0),Mi.burst(a,1,o,!0),si.toast("Sold! +"+M.base+(M.bonus?"  +"+M.bonus+" order bonus":" coins")),Ls.road.update(vn,!0)}Ls.update(je,Ut,vn,i,xx);const A=c>=0?.074:p||gs(Ut,Hn.sell)?.14:0;ri.position.set(a,A+ks*.091,o),ri.rotation.y=Mn,Ax.position.set(a,c>=0?.294:A+.018,o);const g=du.animate(vn,i,u,!0,0,(Mn-h)/Math.max(.001,i),gi,mi);ri.skeleton.bones[2].rotation.x-=.217*(1-u),ks=Oi(ks,0,11,i),u>.2&&Math.floor(g.step/Math.PI)!==kr&&(kr=Math.floor(g.step/Math.PI),Yt.foot("grass",u,kr%2?.16:-.16),Mi.footstep(a,o,!1),A||Ls.footprint(a,o,Mn,kr,vn));const m=Kt[je.tool];Ns=Oi(Ns,Kn/la,13,i);const f=1-.35*(c<0&&a>5&&o>1?Math.max(0,ie(Mn))*sr((a-5)/3,0,1):0);hu.forEach((M,S)=>{M.visible=S===je.tool,M.position.y=g.lift*.57,M.rotation.x=-ks*.145-.21*Ns,M.scale.z=f}),Zn=Oi(Zn,hn(je)?.21+.89*Math.sqrt(hn(je)/m.capacity):0,14,i),nf+=l/Math.max(.23,Zn);const v=je.roll.findLastIndex(M=>M>0);pu.forEach((M,S)=>{M.visible=S===v,M.visible&&(M.position.set(0,.137+Zn+.48*Ns,(1.51+Zn*.82)*f),M.scale.set(m.width*.49,Zn,Zn).multiplyScalar(1-.78*Ns),M.rotation.x=nf,$a.position.set(0,c>=0?.219:.022,M.position.z),$a.scale.set(m.width*.83,1,Zn*1.64))}),$a.visible=v>=0,si.update(Ut,Kn,Wi),Mi.update(vn,i,Ls.pickups);const C=sr((1.5-Ci.aspect)*.8,.32,1);rr=Oi(rr,a*C+gi*.05,7,i),ar=Oi(ar,Math.min(o,5.8)+mi*.09,8,i),Mu()}const eo=jn();function Mu(){eo.set(rr,.68,ar-1.46);const i=Au*(1-.17*Si.smoothstep(-ar,2,12));i!==rf&&(Js=!0,rf=i,bn.fog.near=i+4,bn.fog.far=i+21),Ci.position.set(rr,.68+i*.606,eo.z+i*.795),Ci.lookAt(eo),hx(Js),Js=!1,ir.render(bn,Ci)}let af=performance.now(),of=0,to=0;function vu(i){const e=sr((i-af)/1e3,0,.08);af=i,!document.hidden&&!nr.suspended&&(si.open?(Kn=0,Js&&Mu()):(xu(e),e>0&&vn>2&&(to+=e,++of===80&&(to>2.45&&ti.width*ti.height>68e4&&(gu=Math.max(64e4,Math.floor(ti.width*ti.height*.72)),Cl()),of=to=0)))),requestAnimationFrame(vu)}xu(0);nr.ready();requestAnimationFrame(vu);

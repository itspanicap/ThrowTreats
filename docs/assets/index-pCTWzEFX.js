(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Da="187",du=0,Ac=1,fu=2,Is=1,pu=2,ys=3,Si=0,qt=1,Tn=2,ji=0,$i=1,No=2,mc=3,gc=4,Au=5,Ki=100,mu=101,gu=102,vu=103,wu=104,xu=200,_u=201,Eu=202,Mu=203,ql=204,Jl=205,Bu=206,Su=207,Cu=208,yu=209,bu=210,Tu=211,Iu=212,Ru=213,Du=214,Qo=0,Oo=1,Go=2,Ps=3,Ho=4,ko=5,zo=6,Vo=7,Pa=0,Pu=1,Fu=2,Jn=0,Kl=1,Zl=2,jl=3,$l=4,eh=5,th=6,nh=7,vc="attached",Uu="detached",ih=300,rs=301,Fs=302,Zr=303,jr=304,Wo=1e3,Xn=1001,Yo=1002,Ft=1003,Lu=1004,qs=1005,Xt=1006,$r=1007,li=1008,Zt=1009,sh=1010,rh=1011,Us=1012,Fa=1013,Pn=1014,cn=1015,Fn=1016,Ua=1017,La=1018,os=1020,oh=35902,ah=35899,ch=1021,lh=1022,vn=1023,di=1026,hi=1027,Na=1028,Qa=1029,Ci=1030,Oa=1031,Ga=1033,yr=33776,br=33777,Tr=33778,Ir=33779,Xo=35840,qo=35841,Jo=35842,Ko=35843,Zo=36196,jo=37492,$o=37496,ea=37488,ta=37489,Ur=37490,na=37491,ia=37808,sa=37809,ra=37810,oa=37811,aa=37812,ca=37813,la=37814,ha=37815,ua=37816,da=37817,fa=37818,pa=37819,Aa=37820,ma=37821,ga=36492,va=36494,wa=36495,xa=36283,_a=36284,Lr=36285,Ea=36286,Nu=3200,Ma=0,Qu=1,ci="",on="srgb",Nr="srgb-linear",Qr="linear",nt="srgb",eo=7680,Ou=519,Gu=512,Hu=513,ku=514,hh=515,zu=516,Vu=517,uh=518,dh=519,Wu=35044,wc="300 es",wn=2e3,Ls=2001;function Yu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xu(){const s=Or("canvas");return s.style.display="block",s}const xc={};function _c(...s){const e="THREE."+s.shift();console.log(e,...s)}function fh(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Pe(...s){s=fh(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function $e(...s){s=fh(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Rr(...s){const e=s.join(" ");e in xc||(xc[e]=!0,Pe(...s))}function qu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ju={[Qo]:Qo,[Go]:zo,[Ho]:Ho,[Ps]:ko,[Oo]:Oo,[zo]:Go,[Vo]:Vo,[ko]:Ps};class yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ec=1234567;const Rs=Math.PI/180,Ns=180/Math.PI;function bi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[s&255]+Nt[s>>8&255]+Nt[s>>16&255]+Nt[s>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function Ha(s,e){return(s%e+e)%e}function Ku(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Zu(s,e,t){return s!==e?(t-s)/(e-s):0}function Ds(s,e,t){return(1-t)*s+t*e}function ju(s,e,t,n){return Ds(s,e,1-Math.exp(-t*n))}function $u(s,e=1){return e-Math.abs(Ha(s,e*2)-e)}function ed(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function td(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function nd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function id(s,e){return s+Math.random()*(e-s)}function sd(s){return s*(.5-Math.random())}function rd(s){s!==void 0&&(Ec=s);let e=Ec+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function od(s){return s*Rs}function ad(s){return s*Ns}function cd(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function ld(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ph(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hd(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),A=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*A,c*h,a*l);break;case"YZY":s.set(c*h,a*u,c*A,a*l);break;case"ZXZ":s.set(c*A,c*h,a*u,a*l);break;case"XZX":s.set(a*u,c*p,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*p,a*l);break;case"ZYZ":s.set(c*p,c*d,a*u,a*l);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ka(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ah(s,e){if(e.constructor===Float32Array)return s;const t=ka(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function mh(s,e){if(e.constructor===Float32Array)return s;const t=ka(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const es={DEG2RAD:Rs,RAD2DEG:Ns,generateUUID:bi,clamp:Ye,euclideanModulo:Ha,mapLinear:Ku,inverseLerp:Zu,lerp:Ds,damp:ju,pingpong:$u,smoothstep:ed,smootherstep:td,randInt:nd,randFloat:id,randFloatSpread:sd,seededRandom:rd,degToRad:od,radToDeg:ad,isPowerOfTwo:cd,ceilPowerOfTwo:ld,floorPowerOfTwo:ph,setQuaternionFromProperEuler:hd,normalize:mh,denormalize:Ah},ec=class ec{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ec.prototype.isVector2=!0;let Je=ec,Ti=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],A=n[i+3],h=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(A!==g||c!==h||l!==d||u!==p){let f=c*h+l*d+u*p+A*g;f<0&&(h=-h,d=-d,p=-p,g=-g,f=-f);let m=1-a;if(f<.9995){const v=Math.acos(f),S=Math.sin(v);m=Math.sin(m*v)/S,a=Math.sin(a*v)/S,c=c*m+h*a,l=l*m+d*a,u=u*m+p*a,A=A*m+g*a}else{c=c*m+h*a,l=l*m+d*a,u=u*m+p*a,A=A*m+g*a;const v=1/Math.sqrt(c*c+l*l+u*u+A*A);c*=v,l*=v,u*=v,A*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=A}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],A=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*A+c*d-l*h,e[t+1]=c*p+u*h+l*A-a*d,e[t+2]=l*p+u*d+a*h-c*A,e[t+3]=u*p-a*A-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),A=a(r/2),h=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=h*u*A+l*d*p,this._y=l*d*A-h*u*p,this._z=l*u*p+h*d*A,this._w=l*u*A-h*d*p;break;case"YXZ":this._x=h*u*A+l*d*p,this._y=l*d*A-h*u*p,this._z=l*u*p-h*d*A,this._w=l*u*A+h*d*p;break;case"ZXY":this._x=h*u*A-l*d*p,this._y=l*d*A+h*u*p,this._z=l*u*p+h*d*A,this._w=l*u*A-h*d*p;break;case"ZYX":this._x=h*u*A-l*d*p,this._y=l*d*A+h*u*p,this._z=l*u*p-h*d*A,this._w=l*u*A+h*d*p;break;case"YZX":this._x=h*u*A+l*d*p,this._y=l*d*A+h*u*p,this._z=l*u*p-h*d*A,this._w=l*u*A-h*d*p;break;case"XZY":this._x=h*u*A-l*d*p,this._y=l*d*A-h*u*p,this._z=l*u*p+h*d*A,this._w=l*u*A+h*d*p;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],A=t[10],h=n+a+A;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>A){const d=2*Math.sqrt(1+n-a-A);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>A){const d=2*Math.sqrt(1+a-n-A);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+A-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};const tc=class tc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),A=2*(r*n-o*t);return this.x=t+c*l+o*A-a*u,this.y=n+c*u+a*l-r*A,this.z=i+c*A+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return to.copy(this).projectOnVector(e),this.sub(to)}reflect(e){return this.sub(to.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tc.prototype.isVector3=!0;let X=tc;const to=new X,Mc=new Ti,nc=class nc{constructor(e,t,n,i,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],A=n[7],h=n[2],d=n[5],p=n[8],g=i[0],f=i[3],m=i[6],v=i[1],S=i[4],x=i[7],y=i[2],C=i[5],w=i[8];return r[0]=o*g+a*v+c*y,r[3]=o*f+a*S+c*C,r[6]=o*m+a*x+c*w,r[1]=l*g+u*v+A*y,r[4]=l*f+u*S+A*C,r[7]=l*m+u*x+A*w,r[2]=h*g+d*v+p*y,r[5]=h*f+d*S+p*C,r[8]=h*m+d*x+p*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],A=u*o-a*l,h=a*c-u*r,d=l*r-o*c,p=t*A+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return e[0]=A*g,e[1]=(i*l-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=h*g,e[4]=(u*t-i*c)*g,e[5]=(i*r-a*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(no.makeScale(e,t)),this}rotate(e){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(no.makeRotation(-e)),this}translate(e,t){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(no.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nc.prototype.isMatrix3=!0;let Ne=nc;const no=new Ne,Bc=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){const s={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===nt&&(i.r=Kn(i.r),i.g=Kn(i.g),i.b=Kn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===nt&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?Qr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Nr]:{primaries:e,whitePoint:n,transfer:Qr,toXYZ:Bc,fromXYZ:Sc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:Bc,fromXYZ:Sc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),s}const Xe=ud();function Kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Di;class dd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Di===void 0&&(Di=Or("canvas")),Di.width=e.width,Di.height=e.height;const i=Di.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Or("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Kn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fd=0;class za{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(io(i[o].image)):r.push(io(i[o]))}else r=io(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function io(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?dd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}let pd=0;const so=new X;class kt extends yi{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=Xn,i=Xn,r=Xt,o=li,a=vn,c=Zt,l=kt.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=bi(),this.name="",this.source=new za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wo:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wo:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=ih;kt.DEFAULT_ANISOTROPY=1;const ic=class ic{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],A=c[8],h=c[1],d=c[5],p=c[9],g=c[2],f=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(A-g)<.01&&Math.abs(p-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(A+g)<.1&&Math.abs(p+f)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,x=(d+1)/2,y=(m+1)/2,C=(u+h)/4,w=(A+g)/4,E=(p+f)/4;return S>x&&S>y?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=C/n,r=w/n):x>y?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=C/i,r=E/i):y<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),n=w/r,i=E/r),this.set(n,i,r,t),this}let v=Math.sqrt((f-p)*(f-p)+(A-g)*(A-g)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(f-p)/v,this.y=(A-g)/v,this.z=(h-u)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ic.prototype.isVector4=!0;let it=ic;class Ad extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new za(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends Ad{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gh extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class md extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const kr=class kr{constructor(e,t,n,i,r,o,a,c,l,u,A,h,d,p,g,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,A,h,d,p,g,f)}set(e,t,n,i,r,o,a,c,l,u,A,h,d,p,g,f){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=A,m[14]=h,m[3]=d,m[7]=p,m[11]=g,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Pi.setFromMatrixColumn(e,0).length(),r=1/Pi.setFromMatrixColumn(e,1).length(),o=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),A=Math.sin(r);if(e.order==="XYZ"){const h=o*u,d=o*A,p=a*u,g=a*A;t[0]=c*u,t[4]=-c*A,t[8]=l,t[1]=d+p*l,t[5]=h-g*l,t[9]=-a*c,t[2]=g-h*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,d=c*A,p=l*u,g=l*A;t[0]=h+g*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*A,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=g+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,d=c*A,p=l*u,g=l*A;t[0]=h-g*a,t[4]=-o*A,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=g-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,d=o*A,p=a*u,g=a*A;t[0]=c*u,t[4]=p*l-d,t[8]=h*l+g,t[1]=c*A,t[5]=g*l+h,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,d=o*l,p=a*c,g=a*l;t[0]=c*u,t[4]=g-h*A,t[8]=p*A+d,t[1]=A,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*A+p,t[10]=h-g*A}else if(e.order==="XZY"){const h=o*c,d=o*l,p=a*c,g=a*l;t[0]=c*u,t[4]=-A,t[8]=l*u,t[1]=h*A+g,t[5]=o*u,t[9]=d*A-p,t[2]=p*A-d,t[6]=a*u,t[10]=g*A+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gd,e,vd)}lookAt(e,t,n){const i=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),ei.crossVectors(n,Jt),ei.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),ei.crossVectors(n,Jt)),ei.normalize(),Js.crossVectors(Jt,ei),i[0]=ei.x,i[4]=Js.x,i[8]=Jt.x,i[1]=ei.y,i[5]=Js.y,i[9]=Jt.y,i[2]=ei.z,i[6]=Js.z,i[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],A=n[5],h=n[9],d=n[13],p=n[2],g=n[6],f=n[10],m=n[14],v=n[3],S=n[7],x=n[11],y=n[15],C=i[0],w=i[4],E=i[8],P=i[12],I=i[1],D=i[5],G=i[9],R=i[13],T=i[2],U=i[6],L=i[10],Q=i[14],q=i[3],O=i[7],W=i[11],Z=i[15];return r[0]=o*C+a*I+c*T+l*q,r[4]=o*w+a*D+c*U+l*O,r[8]=o*E+a*G+c*L+l*W,r[12]=o*P+a*R+c*Q+l*Z,r[1]=u*C+A*I+h*T+d*q,r[5]=u*w+A*D+h*U+d*O,r[9]=u*E+A*G+h*L+d*W,r[13]=u*P+A*R+h*Q+d*Z,r[2]=p*C+g*I+f*T+m*q,r[6]=p*w+g*D+f*U+m*O,r[10]=p*E+g*G+f*L+m*W,r[14]=p*P+g*R+f*Q+m*Z,r[3]=v*C+S*I+x*T+y*q,r[7]=v*w+S*D+x*U+y*O,r[11]=v*E+S*G+x*L+y*W,r[15]=v*P+S*R+x*Q+y*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],A=e[6],h=e[10],d=e[14],p=e[3],g=e[7],f=e[11],m=e[15],v=c*d-l*h,S=a*d-l*A,x=a*h-c*A,y=o*d-l*u,C=o*h-c*u,w=o*A-a*u;return t*(g*v-f*S+m*x)-n*(p*v-f*y+m*C)+i*(p*S-g*y+m*w)-r*(p*x-g*C+f*w)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+i*(r*l-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],A=e[9],h=e[10],d=e[11],p=e[12],g=e[13],f=e[14],m=e[15],v=t*a-n*o,S=t*c-i*o,x=t*l-r*o,y=n*c-i*a,C=n*l-r*a,w=i*l-r*c,E=u*g-A*p,P=u*f-h*p,I=u*m-d*p,D=A*f-h*g,G=A*m-d*g,R=h*m-d*f,T=v*R-S*G+x*D+y*I-C*P+w*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/T;return e[0]=(a*R-c*G+l*D)*U,e[1]=(i*G-n*R-r*D)*U,e[2]=(g*w-f*C+m*y)*U,e[3]=(h*C-A*w-d*y)*U,e[4]=(c*I-o*R-l*P)*U,e[5]=(t*R-i*I+r*P)*U,e[6]=(f*x-p*w-m*S)*U,e[7]=(u*w-h*x+d*S)*U,e[8]=(o*G-a*I+l*E)*U,e[9]=(n*I-t*G-r*E)*U,e[10]=(p*C-g*x+m*v)*U,e[11]=(A*x-u*C-d*v)*U,e[12]=(a*P-o*D-c*E)*U,e[13]=(t*D-n*P+i*E)*U,e[14]=(g*S-p*y-f*v)*U,e[15]=(u*y-A*S+h*v)*U,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,A=a+a,h=r*l,d=r*u,p=r*A,g=o*u,f=o*A,m=a*A,v=c*l,S=c*u,x=c*A,y=n.x,C=n.y,w=n.z;return i[0]=(1-(g+m))*y,i[1]=(d+x)*y,i[2]=(p-S)*y,i[3]=0,i[4]=(d-x)*C,i[5]=(1-(h+m))*C,i[6]=(f+v)*C,i[7]=0,i[8]=(p+S)*w,i[9]=(f-v)*w,i[10]=(1-(h+g))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Pi.set(i[0],i[1],i[2]).length();const a=Pi.set(i[4],i[5],i[6]).length(),c=Pi.set(i[8],i[9],i[10]).length();r<0&&(o=-o),dn.copy(this);const l=1/o,u=1/a,A=1/c;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=u,dn.elements[5]*=u,dn.elements[6]*=u,dn.elements[8]*=A,dn.elements[9]*=A,dn.elements[10]*=A,t.setFromRotationMatrix(dn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,i,r,o,a=wn,c=!1){const l=this.elements,u=2*r/(t-e),A=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i);let p,g;if(c)p=r/(o-r),g=o*r/(o-r);else if(a===wn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ls)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=A,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=wn,c=!1){const l=this.elements,u=2/(t-e),A=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i);let p,g;if(c)p=1/(o-r),g=o/(o-r);else if(a===wn)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===Ls)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=A,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};kr.prototype.isMatrix4=!0;let qe=kr;const Pi=new X,dn=new qe,gd=new X(0,0,0),vd=new X(1,1,1),ei=new X,Js=new X,Jt=new X,Cc=new qe,yc=new Ti;class fi{constructor(e=0,t=0,n=0,i=fi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],A=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-A,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-A,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-A,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yc.setFromEuler(this),this.setFromQuaternion(yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fi.DEFAULT_ORDER="XYZ";class vh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wd=0;const bc=new X,Fi=new Ti,Ln=new qe,Ks=new X,ds=new X,xd=new X,_d=new Ti,Tc=new X(1,0,0),Ic=new X(0,1,0),Rc=new X(0,0,1),Dc={type:"added"},Ed={type:"removed"},Ui={type:"childadded",child:null},ro={type:"childremoved",child:null};class Bt extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new X,t=new fi,n=new Ti,i=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ne}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(Tc,e)}rotateY(e){return this.rotateOnAxis(Ic,e)}rotateZ(e){return this.rotateOnAxis(Rc,e)}translateOnAxis(e,t){return bc.copy(e).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tc,e)}translateY(e){return this.translateOnAxis(Ic,e)}translateZ(e){return this.translateOnAxis(Rc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ks.copy(e):Ks.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ds,Ks,this.up):Ln.lookAt(Ks,ds,this.up),this.quaternion.setFromRotationMatrix(Ln),i&&(Ln.extractRotation(i.matrixWorld),Fi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dc),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ed),ro.child=e,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dc),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,_d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const A=c[l];r(e.shapes,A)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),A=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),A.length>0&&(n.shapes=A),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Bt.DEFAULT_UP=new X(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Zs extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Md={type:"move"};class oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const g of e.hand.values()){const f=t.getJointPose(g,n),m=this._getHandJoint(l,g);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const u=l.joints["index-finger-tip"],A=l.joints["thumb-tip"],h=u.position.distanceTo(A.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Md)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Zs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},js={h:0,s:0,l:0};function ao(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Xe.workingColorSpace){if(e=Ha(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ao(o,r,e+1/3),this.g=ao(o,r,e),this.b=ao(o,r,e-1/3)}return Xe.colorSpaceToWorking(this,i),this}setStyle(e,t=on){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){const n=wh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return Xe.workingToColorSpace(Qt.copy(this),e),Math.round(Ye(Qt.r*255,0,255))*65536+Math.round(Ye(Qt.g*255,0,255))*256+Math.round(Ye(Qt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Qt.copy(this),t);const n=Qt.r,i=Qt.g,r=Qt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const A=o-a;switch(l=u<=.5?A/(o+a):A/(2-o-a),o){case n:c=(i-r)/A+(i<r?6:0);break;case i:c=(r-n)/A+2;break;case r:c=(n-i)/A+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=on){Xe.workingToColorSpace(Qt.copy(this),e);const t=Qt.r,n=Qt.g,i=Qt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(js);const n=Ds(ti.h,js.h,t),i=Ds(ti.s,js.s,t),r=Ds(ti.l,js.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new ke;ke.NAMES=wh;class Bd extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const fn=new X,Nn=new X,co=new X,Qn=new X,Li=new X,Ni=new X,Pc=new X,lo=new X,ho=new X,uo=new X,fo=new it,po=new it,Ao=new it;class gn{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fn.subVectors(e,t),i.cross(fn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){fn.subVectors(i,t),Nn.subVectors(n,t),co.subVectors(e,t);const o=fn.dot(fn),a=fn.dot(Nn),c=fn.dot(co),l=Nn.dot(Nn),u=Nn.dot(co),A=o*l-a*a;if(A===0)return r.set(0,0,0),null;const h=1/A,d=(l*c-a*u)*h,p=(o*u-a*c)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return fo.setScalar(0),po.setScalar(0),Ao.setScalar(0),fo.fromBufferAttribute(e,t),po.fromBufferAttribute(e,n),Ao.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(fo,r.x),o.addScaledVector(po,r.y),o.addScaledVector(Ao,r.z),o}static isFrontFacing(e,t,n,i){return fn.subVectors(n,t),Nn.subVectors(e,t),fn.cross(Nn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),fn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return gn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Li.subVectors(i,n),Ni.subVectors(r,n),lo.subVectors(e,n);const c=Li.dot(lo),l=Ni.dot(lo);if(c<=0&&l<=0)return t.copy(n);ho.subVectors(e,i);const u=Li.dot(ho),A=Ni.dot(ho);if(u>=0&&A<=u)return t.copy(i);const h=c*A-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Li,o);uo.subVectors(e,r);const d=Li.dot(uo),p=Ni.dot(uo);if(p>=0&&d<=p)return t.copy(r);const g=d*l-c*p;if(g<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Ni,a);const f=u*p-d*A;if(f<=0&&A-u>=0&&d-p>=0)return Pc.subVectors(r,i),a=(A-u)/(A-u+(d-p)),t.copy(i).addScaledVector(Pc,a);const m=1/(f+g+h);return o=g*m,a=h*m,t.copy(n).addScaledVector(Li,o).addScaledVector(Ni,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ai{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$s.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(e.matrixWorld),this.union($s)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),er.subVectors(this.max,fs),Qi.subVectors(e.a,fs),Oi.subVectors(e.b,fs),Gi.subVectors(e.c,fs),ni.subVectors(Oi,Qi),ii.subVectors(Gi,Oi),wi.subVectors(Qi,Gi);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-wi.z,wi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,wi.z,0,-wi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-wi.y,wi.x,0];return!mo(t,Qi,Oi,Gi,er)||(t=[1,0,0,0,1,0,0,0,1],!mo(t,Qi,Oi,Gi,er))?!1:(tr.crossVectors(ni,ii),t=[tr.x,tr.y,tr.z],mo(t,Qi,Oi,Gi,er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const On=[new X,new X,new X,new X,new X,new X,new X,new X],pn=new X,$s=new Ai,Qi=new X,Oi=new X,Gi=new X,ni=new X,ii=new X,wi=new X,fs=new X,er=new X,tr=new X,xi=new X;function mo(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){xi.fromArray(s,r);const a=i.x*Math.abs(xi.x)+i.y*Math.abs(xi.y)+i.z*Math.abs(xi.z),c=e.dot(xi),l=t.dot(xi),u=n.dot(xi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const At=new X,nr=new Je;let Sd=0;class Dn extends yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wu,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?ka(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix3(e),this.setXY(t,nr.x,nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ah(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):mh(e,this.array)}}class zr extends Dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class xh extends Dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class jt extends Dn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Cd=new Ai,ps=new X,go=new X;let Ii=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Cd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);const t=ps.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ps,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(go)),this.expandByPoint(ps.copy(e.center).sub(go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yd=0;const rn=new qe,vo=new Bt,Hi=new X,Kt=new Ai,As=new Ai,It=new X;class Zn extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yu(e)?xh:zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return vo.lookAt(e),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];As.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(Kt.min,As.min),Kt.expandByPoint(It),It.addVectors(Kt.max,As.max),Kt.expandByPoint(It)):(Kt.expandByPoint(As.min),Kt.expandByPoint(As.max))}Kt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)It.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(It));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)It.fromBufferAttribute(a,l),c&&(Hi.fromBufferAttribute(e,l),It.add(Hi)),i=Math.max(i,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new X,c[P]=new X;const u=new X,A=new X,h=new X,d=new Je,p=new Je,g=new Je,f=new X,m=new X;function v(P,I,D){l[P]=l[I]=l[D]=1,u.fromBufferAttribute(n,P),A.fromBufferAttribute(n,I),h.fromBufferAttribute(n,D),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,D),A.sub(u),h.sub(u),p.sub(d),g.sub(d);const G=1/(p.x*g.y-g.x*p.y);isFinite(G)&&(f.copy(A).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(G),m.copy(h).multiplyScalar(p.x).addScaledVector(A,-g.x).multiplyScalar(G),a[P].add(f),a[I].add(f),a[D].add(f),c[P].add(m),c[I].add(m),c[D].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,I=S.length;P<I;++P){const D=S[P],G=D.start,R=D.count;for(let T=G,U=G+R;T<U;T+=3)v(e.getX(T+0),e.getX(T+1),e.getX(T+2))}const x=new X,y=new X,C=new X,w=new X;function E(P){C.fromBufferAttribute(i,P),w.copy(C);const I=a[P];x.copy(I),x.sub(C.multiplyScalar(C.dot(I))).normalize(),y.crossVectors(w,I);const G=y.dot(c[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,G)}for(let P=0,I=n.count;P<I;++P)l[P]&&E(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const i=new X,r=new X,o=new X,a=new X,c=new X,l=new X,u=new X,A=new X;if(e)for(let h=0,d=e.count;h<d;h+=3){const p=e.getX(h+0),g=e.getX(h+1),f=e.getX(h+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,f),u.subVectors(o,r),A.subVectors(i,r),u.cross(A),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,f),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),A.subVectors(i,r),u.cross(A),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,A=a.normalized,h=new l.constructor(c.length*u);let d=0,p=0;for(let g=0,f=c.length;g<f;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let m=0;m<u;m++)h[p++]=l[d++]}return new Dn(h,u,A)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Zn,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,A=l.length;u<A;u++){const h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let A=0,h=l.length;A<h;A++){const d=l[A];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],A=r[l];for(let h=0,d=A.length;h<d;h++)u.push(A[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const A=o[l];this.addGroup(A.start,A.count,A.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wo=new X,bd=new X,Td=new Ne;let ai=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=wo.subVectors(n,t).cross(bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(wo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Td.getNormalMatrix(e),i=this.coplanarPoint(wo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Id=0,Hs=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=$i,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=Jl,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};const Gn=new X,xo=new X,ir=new X,sr=new X;let _h=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){xo.copy(e).add(t).multiplyScalar(.5),ir.copy(t).sub(e).normalize(),sr.copy(this.origin).sub(xo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ir),a=sr.dot(this.direction),c=-sr.dot(ir),l=sr.lengthSq(),u=Math.abs(1-o*o);let A,h,d,p;if(u>0)if(A=o*c-a,h=o*a-c,p=r*u,A>=0)if(h>=-p)if(h<=p){const g=1/u;A*=g,h*=g,d=A*(A+o*h+2*a)+h*(o*A+h+2*c)+l}else h=r,A=Math.max(0,-(o*h+a)),d=-A*A+h*(h+2*c)+l;else h=-r,A=Math.max(0,-(o*h+a)),d=-A*A+h*(h+2*c)+l;else h<=-p?(A=Math.max(0,-(-o*r+a)),h=A>0?-r:Math.min(Math.max(-r,-c),r),d=-A*A+h*(h+2*c)+l):h<=p?(A=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(A=Math.max(0,-(o*r+a)),h=A>0?r:Math.min(Math.max(-r,-c),r),d=-A*A+h*(h+2*c)+l);else h=o>0?-r:r,A=Math.max(0,-(o*h+a)),d=-A*A+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,A),i&&i.copy(xo).addScaledVector(ir,h),d}intersectSphere(e,t){if(e.radius<0)return null;Gn.subVectors(e.center,this.origin);const n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,A=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),A>=0?(a=(e.min.z-h.z)*A,c=(e.max.z-h.z)*A):(a=(e.max.z-h.z)*A,c=(e.min.z-h.z)*A),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,i,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,A=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,g=t.y-o.y,f=t.z-o.z,m=n.x-o.x,v=n.y-o.y,S=n.z-o.z,x=Math.abs(c),y=Math.abs(l),C=Math.abs(u);let w,E,P,I,D,G,R,T,U,L,Q,q;if(x>=y&&x>=C?(P=c,G=A,U=p,q=m,c>=0?(w=l,E=u,I=h,D=d,R=g,T=f,L=v,Q=S):(w=u,E=l,I=d,D=h,R=f,T=g,L=S,Q=v)):y>=C?(P=l,G=h,U=g,q=v,l>=0?(w=u,E=c,I=d,D=A,R=f,T=p,L=S,Q=m):(w=c,E=u,I=A,D=d,R=p,T=f,L=m,Q=S)):(P=u,G=d,U=f,q=S,u>=0?(w=c,E=l,I=A,D=h,R=p,T=g,L=m,Q=v):(w=l,E=c,I=h,D=A,R=g,T=p,L=v,Q=m)),P===0)return null;const O=w/P,W=E/P,Z=1/P,te=I-O*G,Be=D-W*G,J=R-O*U,oe=T-W*U,xe=L-O*q,Te=Q-W*q,Ae=xe*oe-Te*J,Ue=te*Te-Be*xe,ft=J*Be-oe*te;if(i){if(Ae<0||Ue<0||ft<0)return null}else if((Ae<0||Ue<0||ft<0)&&(Ae>0||Ue>0||ft>0))return null;const Fe=Ae+Ue+ft;if(Fe===0)return null;const et=Z*(Ae*G+Ue*U+ft*q);return(Fe>0?et<0:et>0)?null:this.at(et/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class Va extends Hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Fc=new qe,_i=new _h,rr=new Ii,Uc=new X,or=new X,ar=new X,cr=new X,_o=new X,lr=new X,Lc=new X,hr=new X;class Ot extends Bt{constructor(e=new Zn,t=new Va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){lr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],A=r[c];u!==0&&(_o.fromBufferAttribute(A,e),o?lr.addScaledVector(_o,u):lr.addScaledVector(_o.sub(t),u))}t.add(lr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(rr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(rr,Uc)===null||_i.origin.distanceToSquared(Uc)>(e.far-e.near)**2))&&(Fc.copy(r).invert(),_i.copy(e.ray).applyMatrix4(Fc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,A=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){const f=h[p],m=o[f.materialIndex],v=Math.max(f.start,d.start),S=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let x=v,y=S;x<y;x+=3){const C=a.getX(x),w=a.getX(x+1),E=a.getX(x+2);i=ur(this,m,e,n,l,u,A,C,w,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let f=p,m=g;f<m;f+=3){const v=a.getX(f),S=a.getX(f+1),x=a.getX(f+2);i=ur(this,o,e,n,l,u,A,v,S,x),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){const f=h[p],m=o[f.materialIndex],v=Math.max(f.start,d.start),S=Math.min(c.count,Math.min(f.start+f.count,d.start+d.count));for(let x=v,y=S;x<y;x+=3){const C=x,w=x+1,E=x+2;i=ur(this,m,e,n,l,u,A,C,w,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let f=p,m=g;f<m;f+=3){const v=f,S=f+1,x=f+2;i=ur(this,o,e,n,l,u,A,v,S,x),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}}}function Rd(s,e,t,n,i,r,o,a){let c;if(e.side===qt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Si,a),c===null)return null;hr.copy(a),hr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(hr);return l<t.near||l>t.far?null:{distance:l,point:hr.clone(),object:s}}function ur(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,or),s.getVertexPosition(c,ar),s.getVertexPosition(l,cr);const u=Rd(s,e,t,n,or,ar,cr,Lc);if(u){const A=new X;gn.getBarycoord(Lc,or,ar,cr,A),i&&(u.uv=gn.getInterpolatedAttribute(i,a,c,l,A,new Je)),r&&(u.uv1=gn.getInterpolatedAttribute(r,a,c,l,A,new Je)),o&&(u.normal=gn.getInterpolatedAttribute(o,a,c,l,A,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new X,materialIndex:0};gn.getNormal(or,ar,cr,h.normal),u.face=h,u.barycoord=A}return u}const ms=new it,Nc=new it,Qc=new it,Dd=new it,Oc=new qe,dr=new X,Eo=new Ii,Gc=new qe,Mo=new _h;class Eh extends Ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vc,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dr),this.boundingBox.expandByPoint(dr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ii),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dr),this.boundingSphere.expandByPoint(dr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(i),e.ray.intersectsSphere(Eo)!==!1&&(Gc.copy(i).invert(),Mo.copy(e.ray).applyMatrix4(Gc),!(this.boundingBox!==null&&Mo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Uu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Nc.fromBufferAttribute(i.attributes.skinIndex,e),Qc.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(ms.copy(t),t.set(0,0,0,0)):(ms.set(t.x,t.y,t.z,1),t.set(0,0,0)),ms.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Qc.getComponent(r);if(o!==0){const a=Nc.getComponent(r);Oc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Dd.copy(ms).applyMatrix4(Oc),o)}}return t.isVector4&&(t.w=ms.w),t.applyMatrix4(this.bindMatrixInverse)}}class Wa extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ya extends kt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Ft,u=Ft,A,h){super(null,o,a,c,l,u,i,r,A,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hc=new qe,Pd=new qe;class Vr{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Pd;Hc.multiplyMatrices(a,t[r]),Hc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Vr(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ya(t,e,e,vn,cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(Pe("Skeleton: No bone found with UUID:",r),o=new Wa),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Ba extends Dn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ki=new qe,kc=new qe,fr=[],zc=new Ai,Fd=new qe,gs=new Ot,vs=new Ii;class Mh extends Ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ba(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),zc.copy(e.boundingBox).applyMatrix4(ki),this.boundingBox.union(zc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),vs.copy(e.boundingSphere).applyMatrix4(ki),this.boundingSphere.union(vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),e.ray.intersectsSphere(vs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ki),kc.multiplyMatrices(n,ki),gs.matrixWorld=kc,gs.raycast(e,fr);for(let o=0,a=fr.length;o<a;o++){const c=fr[o];c.instanceId=r,c.object=this,t.push(c)}fr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ya(new Float32Array(i*this.count),i,this.count,Na,cn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ei=new Ii,Ud=new Je(.5,.5),pr=new X;class Qs{constructor(e=new ai,t=new ai,n=new ai,i=new ai,r=new ai,o=new ai){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],A=r[5],h=r[6],d=r[7],p=r[8],g=r[9],f=r[10],m=r[11],v=r[12],S=r[13],x=r[14],y=r[15];if(i[0].setComponents(l-o,d-u,m-p,y-v).normalize(),i[1].setComponents(l+o,d+u,m+p,y+v).normalize(),i[2].setComponents(l+a,d+A,m+g,y+S).normalize(),i[3].setComponents(l-a,d-A,m-g,y-S).normalize(),n)i[4].setComponents(c,h,f,x).normalize(),i[5].setComponents(l-c,d-h,m-f,y-x).normalize();else if(i[4].setComponents(l-c,d-h,m-f,y-x).normalize(),t===wn)i[5].setComponents(l+c,d+h,m+f,y+x).normalize();else if(t===Ls)i[5].setComponents(c,h,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);const t=Ud.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(pr.x=i.normal.x>0?e.max.x:e.min.x,pr.y=i.normal.y>0?e.max.y:e.min.y,pr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(pr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Vc=new qe;class Xa{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];Vc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Qs),n[i].setFromProjectionMatrix(Vc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Qs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new Xa().copy(this)}}class Bh extends kt{constructor(e=[],t=rs,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class as extends kt{constructor(e,t,n=Pn,i,r,o,a=Ft,c=Ft,l,u=di,A=1){if(u!==di&&u!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:A};super(h,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Sh extends as{constructor(e,t=Pn,n=rs,i,r,o=Ft,a=Ft,c,l=di){const u={width:e,height:e,depth:1},A=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,c,l),this.image=A,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ch extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ks extends Zn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],A=[];let h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(A,2));function p(g,f,m,v,S,x,y,C,w,E,P){const I=x/w,D=y/E,G=x/2,R=y/2,T=C/2,U=w+1,L=E+1;let Q=0,q=0;const O=new X;for(let W=0;W<L;W++){const Z=W*D-R;for(let te=0;te<U;te++){const Be=te*I-G;O[g]=Be*v,O[f]=Z*S,O[m]=T,l.push(O.x,O.y,O.z),O[g]=0,O[f]=0,O[m]=C>0?1:-1,u.push(O.x,O.y,O.z),A.push(te/w),A.push(1-W/E),Q+=1}}for(let W=0;W<E;W++)for(let Z=0;Z<w;Z++){const te=h+Z+U*W,Be=h+Z+U*(W+1),J=h+(Z+1)+U*(W+1),oe=h+(Z+1)+U*W;c.push(te,Be,oe),c.push(Be,J,oe),q+=6}a.addGroup(d,q,P),d+=q,h+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ks(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ls extends Zn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,A=e/a,h=t/c,d=[],p=[],g=[],f=[];for(let m=0;m<u;m++){const v=m*h-o;for(let S=0;S<l;S++){const x=S*A-r;p.push(x,-v,0),g.push(0,0,1),f.push(S/a),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){const S=v+l*m,x=v+l*(m+1),y=v+1+l*(m+1),C=v+1+l*m;d.push(S,x,C),d.push(x,y,C)}this.setIndex(d),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(g,3)),this.setAttribute("uv",new jt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.widthSegments,e.heightSegments)}}function cs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(Wc(i))i.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Wc(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Ht(s){const e={};for(let t=0;t<s.length;t++){const n=cs(s[t]);for(const i in n)e[i]=n[i]}return e}function Wc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ld(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function yh(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const Nd={clone:cs,merge:Ht};var Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends Hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=Od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Ld(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(i.value);break;case"v2":this.uniforms[n].value=new Je().fromArray(i.value);break;case"v3":this.uniforms[n].value=new X().fromArray(i.value);break;case"v4":this.uniforms[n].value=new it().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ne().fromArray(i.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Gd extends pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Hd extends Hs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Pa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kd extends Hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class zd extends Hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class bh extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Vd extends bh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Bo=new qe,Yc=new X,Xc=new X;class Wd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Yc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yc),Xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Bo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===Ls||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ar=new X,mr=new Ti,Mn=new X;class Th extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ar,mr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,mr,Mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ar,mr,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,mr,Mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const si=new X,qc=new Je,Jc=new Je;class mn extends Th{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,qc,Jc),t.subVectors(Jc,qc)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ih extends Th{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Yd extends Wd{constructor(){super(new Ih(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rh extends bh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Yd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const zi=-90,Vi=1;class Sa extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new mn(zi,Vi,e,t);i.layers=this.layers,this.add(i);const r=new mn(zi,Vi,e,t);r.layers=this.layers,this.add(r);const o=new mn(zi,Vi,e,t);o.layers=this.layers,this.add(o);const a=new mn(zi,Vi,e,t);a.layers=this.layers,this.add(a);const c=new mn(zi,Vi,e,t);c.layers=this.layers,this.add(c);const l=new mn(zi,Vi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,A=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(A,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Xd extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Kc(s,e,t,n){const i=qd(n);switch(t){case ch:return s*e;case Na:return s*e/i.components*i.byteLength;case Qa:return s*e/i.components*i.byteLength;case Ci:return s*e*2/i.components*i.byteLength;case Oa:return s*e*2/i.components*i.byteLength;case lh:return s*e*3/i.components*i.byteLength;case vn:return s*e*4/i.components*i.byteLength;case Ga:return s*e*4/i.components*i.byteLength;case yr:case br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Tr:case Ir:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qo:case Ko:return Math.max(s,16)*Math.max(e,8)/4;case Xo:case Jo:return Math.max(s,8)*Math.max(e,8)/2;case Zo:case jo:case ea:case ta:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $o:case Ur:case na:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ia:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ra:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case oa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case aa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ca:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case la:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ha:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ua:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case da:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case fa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case pa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Aa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ma:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ga:case va:case wa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case xa:case _a:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Lr:case Ea:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qd(s){switch(s){case Zt:case sh:return{byteLength:1,components:1};case Us:case rh:case Fn:return{byteLength:2,components:1};case Ua:case La:return{byteLength:2,components:4};case Pn:case Fa:case cn:return{byteLength:4,components:1};case oh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Da}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Da);function Dh(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Jd(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,A=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:A}}function n(a,c,l){const u=c.array,A=c.updateRanges;if(s.bindBuffer(l,a),A.length===0)s.bufferSubData(l,0,u);else{A.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<A.length;d++){const p=A[h],g=A[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++h,A[h]=g)}A.length=h+1;for(let d=0,p=A.length;d<p;d++){const g=A[d];s.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zd=`#ifdef USE_ALPHAHASH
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
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nf=`#ifdef USE_AOMAP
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
#endif`,sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rf=`#ifdef USE_BATCHING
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
#endif`,of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hf=`#ifdef USE_IRIDESCENCE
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
#endif`,uf=`#ifdef USE_BUMPMAP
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,_f=`vec3 transformedNormal = objectNormal;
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
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kf=`#ifdef USE_ENVMAP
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
#endif`,zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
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
#endif`,qf=`uniform sampler2D dfgLUT;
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
}`,Jf=`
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,op=`#if defined( USE_POINTS_UV )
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
#endif`,ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hp=`#if defined( USE_MORPHCOLORS )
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
#endif`,up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`#ifdef USE_MORPHTARGETS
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
#endif`,fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Up=`float getShadowMask() {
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
}`,Lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform float backgroundBlurriness;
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
}`,eA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nA=`#include <common>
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
}`,iA=`#if DEPTH_PACKING == 3200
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
}`,sA=`#define DISTANCE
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
}`,rA=`#define DISTANCE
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
}`,oA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cA=`uniform float scale;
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
}`,lA=`uniform vec3 diffuse;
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
}`,hA=`#include <common>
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
}`,uA=`uniform vec3 diffuse;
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
}`,dA=`#define LAMBERT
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
}`,fA=`#define LAMBERT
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
}`,pA=`#define MATCAP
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
}`,AA=`#define MATCAP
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
}`,mA=`#define NORMAL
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
}`,gA=`#define NORMAL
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
}`,vA=`#define PHONG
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
}`,wA=`#define PHONG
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
}`,xA=`#define STANDARD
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
}`,_A=`#define STANDARD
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
}`,EA=`#define TOON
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
}`,MA=`#define TOON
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
}`,BA=`uniform float size;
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
}`,SA=`uniform vec3 diffuse;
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
}`,CA=`#include <common>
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
}`,yA=`uniform vec3 color;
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
}`,bA=`uniform float rotation;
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
}`,TA=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Kd,alphahash_pars_fragment:Zd,alphamap_fragment:jd,alphamap_pars_fragment:$d,alphatest_fragment:ef,alphatest_pars_fragment:tf,aomap_fragment:nf,aomap_pars_fragment:sf,batching_pars_vertex:rf,batching_vertex:of,begin_vertex:af,beginnormal_vertex:cf,bsdfs:lf,iridescence_fragment:hf,bumpmap_pars_fragment:uf,clipping_planes_fragment:df,clipping_planes_pars_fragment:ff,clipping_planes_pars_vertex:pf,clipping_planes_vertex:Af,color_fragment:mf,color_pars_fragment:gf,color_pars_vertex:vf,color_vertex:wf,common:xf,defaultnormal_vertex:_f,displacementmap_pars_vertex:Ef,displacementmap_vertex:Mf,emissivemap_fragment:Bf,emissivemap_pars_fragment:Sf,colorspace_fragment:Cf,colorspace_pars_fragment:yf,envmap_fragment:bf,envmap_common_pars_fragment:Tf,envmap_pars_fragment:If,envmap_pars_vertex:Rf,envmap_physical_pars_fragment:kf,envmap_vertex:Df,fog_vertex:Pf,fog_pars_vertex:Ff,fog_fragment:Uf,fog_pars_fragment:Lf,gradientmap_pars_fragment:Nf,lightmap_pars_fragment:Qf,lights_lambert_fragment:Of,lights_lambert_pars_fragment:Gf,lights_pars_begin:Hf,lights_toon_fragment:zf,lights_toon_pars_fragment:Vf,lights_phong_fragment:Wf,lights_phong_pars_fragment:Yf,lights_physical_fragment:Xf,lights_physical_pars_fragment:qf,lights_fragment_begin:Jf,lights_fragment_maps:Kf,lights_fragment_end:Zf,lightprobes_pars_fragment:jf,logdepthbuf_fragment:$f,logdepthbuf_pars_fragment:ep,logdepthbuf_pars_vertex:tp,logdepthbuf_vertex:np,map_fragment:ip,map_pars_fragment:sp,map_particle_fragment:rp,map_particle_pars_fragment:op,metalnessmap_fragment:ap,metalnessmap_pars_fragment:cp,morphinstance_vertex:lp,morphcolor_vertex:hp,morphnormal_vertex:up,morphtarget_pars_vertex:dp,morphtarget_vertex:fp,normal_fragment_begin:pp,normal_fragment_maps:Ap,normal_pars_fragment:mp,normal_pars_vertex:gp,normal_vertex:vp,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:xp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:Ep,iridescence_pars_fragment:Mp,opaque_fragment:Bp,packing:Sp,premultiplied_alpha_fragment:Cp,project_vertex:yp,dithering_fragment:bp,dithering_pars_fragment:Tp,roughnessmap_fragment:Ip,roughnessmap_pars_fragment:Rp,shadowmap_pars_fragment:Dp,shadowmap_pars_vertex:Pp,shadowmap_vertex:Fp,shadowmask_pars_fragment:Up,skinbase_vertex:Lp,skinning_pars_vertex:Np,skinning_vertex:Qp,skinnormal_vertex:Op,specularmap_fragment:Gp,specularmap_pars_fragment:Hp,tonemapping_fragment:kp,tonemapping_pars_fragment:zp,transmission_fragment:Vp,transmission_pars_fragment:Wp,uv_pars_fragment:Yp,uv_pars_vertex:Xp,uv_vertex:qp,worldpos_vertex:Jp,background_vert:Kp,background_frag:Zp,backgroundCube_vert:jp,backgroundCube_frag:$p,cube_vert:eA,cube_frag:tA,depth_vert:nA,depth_frag:iA,distance_vert:sA,distance_frag:rA,equirect_vert:oA,equirect_frag:aA,linedashed_vert:cA,linedashed_frag:lA,meshbasic_vert:hA,meshbasic_frag:uA,meshlambert_vert:dA,meshlambert_frag:fA,meshmatcap_vert:pA,meshmatcap_frag:AA,meshnormal_vert:mA,meshnormal_frag:gA,meshphong_vert:vA,meshphong_frag:wA,meshphysical_vert:xA,meshphysical_frag:_A,meshtoon_vert:EA,meshtoon_frag:MA,points_vert:BA,points_frag:SA,shadow_vert:CA,shadow_frag:yA,sprite_vert:bA,sprite_frag:TA},ge={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},bn={basic:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Ht([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Ht([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new ke(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Ht([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Ht([ge.points,ge.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Ht([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Ht([ge.common,ge.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Ht([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Ht([ge.sprite,ge.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:Ht([ge.common,ge.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:Ht([ge.lights,ge.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};bn.physical={uniforms:Ht([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const gr={r:0,b:0,g:0},IA=new qe,Ph=new Ne;Ph.set(-1,0,0,0,1,0,0,0,1);function RA(s,e,t,n,i,r){const o=new ke(0);let a=i===!0?0:1,c,l,u=null,A=0,h=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){const x=v.backgroundBlurriness>0;S=e.get(S,x)}return S}function p(v){let S=!1;const x=d(v);x===null?f(o,a):x&&x.isColor&&(f(x,1),S=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,S){const x=d(S);x&&x.isCubeTexture?(l===void 0&&(l=new Ot(new ks(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:cs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(IA.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ph),l.material.toneMapped=Xe.getTransfer(x.colorSpace)!==nt,(u!==x||A!==x.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,A=x.version,h=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ot(new ls(2,2),new pi({name:"BackgroundMaterial",uniforms:cs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(x.colorSpace)!==nt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||A!==x.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,A=x.version,h=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,S){v.getRGB(gr,yh(s)),t.buffers.color.setClear(gr.r,gr.g,gr.b,S,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,f(o,a)},render:p,addToRenderList:g,dispose:m}}function DA(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(D,G,R,T,U){let L=!1;const Q=A(D,T,R,G);r!==Q&&(r=Q,l(r.object)),L=d(D,T,R,U),L&&p(D,T,R,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,x(D,G,R,T),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return s.createVertexArray()}function l(D){return s.bindVertexArray(D)}function u(D){return s.deleteVertexArray(D)}function A(D,G,R,T){const U=T.wireframe===!0;let L=n[G.id];L===void 0&&(L={},n[G.id]=L);const Q=D.isInstancedMesh===!0?D.id:0;let q=L[Q];q===void 0&&(q={},L[Q]=q);let O=q[R.id];O===void 0&&(O={},q[R.id]=O);let W=O[U];return W===void 0&&(W=h(c()),O[U]=W),W}function h(D){const G=[],R=[],T=[];for(let U=0;U<t;U++)G[U]=0,R[U]=0,T[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:R,attributeDivisors:T,object:D,attributes:{},index:null}}function d(D,G,R,T){const U=r.attributes,L=G.attributes;let Q=0;const q=R.getAttributes();for(const O in q)if(q[O].location>=0){const Z=U[O];let te=L[O];if(te===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(te=D.instanceColor)),Z===void 0||Z.attribute!==te||te&&Z.data!==te.data)return!0;Q++}return r.attributesNum!==Q||r.index!==T}function p(D,G,R,T){const U={},L=G.attributes;let Q=0;const q=R.getAttributes();for(const O in q)if(q[O].location>=0){let Z=L[O];Z===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor));const te={};te.attribute=Z,Z&&Z.data&&(te.data=Z.data),U[O]=te,Q++}r.attributes=U,r.attributesNum=Q,r.index=T}function g(){const D=r.newAttributes;for(let G=0,R=D.length;G<R;G++)D[G]=0}function f(D){m(D,0)}function m(D,G){const R=r.newAttributes,T=r.enabledAttributes,U=r.attributeDivisors;R[D]=1,T[D]===0&&(s.enableVertexAttribArray(D),T[D]=1),U[D]!==G&&(s.vertexAttribDivisor(D,G),U[D]=G)}function v(){const D=r.newAttributes,G=r.enabledAttributes;for(let R=0,T=G.length;R<T;R++)G[R]!==D[R]&&(s.disableVertexAttribArray(R),G[R]=0)}function S(D,G,R,T,U,L,Q){Q===!0?s.vertexAttribIPointer(D,G,R,U,L):s.vertexAttribPointer(D,G,R,T,U,L)}function x(D,G,R,T){g();const U=T.attributes,L=R.getAttributes(),Q=G.defaultAttributeValues;for(const q in L){const O=L[q];if(O.location>=0){let W=U[q];if(W===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),W!==void 0){const Z=W.normalized,te=W.itemSize,Be=e.get(W);if(Be===void 0)continue;const J=Be.buffer,oe=Be.type,xe=Be.bytesPerElement,Te=oe===s.INT||oe===s.UNSIGNED_INT||W.gpuType===Fa;if(W.isInterleavedBufferAttribute){const Ae=W.data,Ue=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,ft=W.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Fe=0;Fe<O.locationSize;Fe++)m(O.location+Fe,Ae.meshPerAttribute);D.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Fe=0;Fe<O.locationSize;Fe++)f(O.location+Fe);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Fe=0;Fe<O.locationSize;Fe++)S(O.location+Fe,te/O.locationSize,oe,Z,Ue*xe,(ft+te/O.locationSize*Fe)*xe,Te)}else{if(W.isInstancedBufferAttribute){for(let Ae=0;Ae<O.locationSize;Ae++)m(O.location+Ae,W.meshPerAttribute);D.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ae=0;Ae<O.locationSize;Ae++)f(O.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Ae=0;Ae<O.locationSize;Ae++)S(O.location+Ae,te/O.locationSize,oe,Z,te*xe,te/O.locationSize*Ae*xe,Te)}}else if(Q!==void 0){const Z=Q[q];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(O.location,Z);break;case 3:s.vertexAttrib3fv(O.location,Z);break;case 4:s.vertexAttrib4fv(O.location,Z);break;default:s.vertexAttrib1fv(O.location,Z)}}}}v()}function y(){P();for(const D in n){const G=n[D];for(const R in G){const T=G[R];for(const U in T){const L=T[U];for(const Q in L)u(L[Q].object),delete L[Q];delete T[U]}}delete n[D]}}function C(D){if(n[D.id]===void 0)return;const G=n[D.id];for(const R in G){const T=G[R];for(const U in T){const L=T[U];for(const Q in L)u(L[Q].object),delete L[Q];delete T[U]}}delete n[D.id]}function w(D){for(const G in n){const R=n[G];for(const T in R){const U=R[T];if(U[D.id]===void 0)continue;const L=U[D.id];for(const Q in L)u(L[Q].object),delete L[Q];delete U[D.id]}}}function E(D){for(const G in n){const R=n[G],T=D.isInstancedMesh===!0?D.id:0,U=R[T];if(U!==void 0){for(const L in U){const Q=U[L];for(const q in Q)u(Q[q].object),delete Q[q];delete U[L]}delete R[T],Object.keys(R).length===0&&delete n[G]}}}function P(){I(),o=!0,r!==i&&(r=i,l(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:y,releaseStatesOfGeometry:C,releaseStatesOfObject:E,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:f,disableUnusedAttributes:v}}function PA(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(s.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function FA(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==vn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const E=w===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Zt&&w!==cn&&!E&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Pe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const A=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&A===!1;t.reversedDepthBuffer===!0&&A===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&A===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=s.getParameter(s.MAX_SAMPLES),C=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:A,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,maxSamples:y,samples:C}}function UA(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new ai,a=new Ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(A,h){const d=A.length!==0||h||n!==0||i;return i=h,n=A.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(A,h){t=u(A,h,0)},this.setState=function(A,h,d){const p=A.clippingPlanes,g=A.clipIntersection,f=A.clipShadows,m=s.get(A);if(!i||p===null||p.length===0||r&&!f)r?u(null):l();else{const v=r?0:n,S=v*4;let x=m.clippingState||null;c.value=x,x=u(p,h,S,d);for(let y=0;y!==S;++y)x[y]=t[y];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(A,h,d,p){const g=A!==null?A.length:0;let f=null;if(g!==0){if(f=c.value,p!==!0||f===null){const m=d+g*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let S=0,x=d;S!==g;++S,x+=4)o.copy(A[S]).applyMatrix4(v,a),o.normal.toArray(f,x),f[x+3]=o.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,f}}class qa extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Bh(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ks(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:ji});r.uniforms.tEquirect.value=t;const o=new Ot(i,r),a=t.minFilter;return t.minFilter===li&&(t.minFilter=Xt),new Sa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Zc=256,LA=3,NA=20,Fh=256,Uh=16,QA=3,OA=new X,GA=new ke;class Gr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sa(1,10,null),this._boxMesh=new Ot(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=OA}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const A=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,g=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(e.background=c.getClearColor(GA));const f=new Sa(n,i,u);return f.position.copy(a),f.update(c,e),c.autoClear=A,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=el(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zc,ph(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===Fs?this._setSize(e.image.length===0?Zc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=jc(e,!1,!1),n=Math.log2(e)-LA;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===rs||e.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=el()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$c()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=HA(),this._integrationMaterial=kA());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Uh);for(let o=0;o<=n;o++){const a=Gr.lodToRoughness(o,n);if(o>n-QA)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const c=a>0?Math.log2(t)+.5*Math.log2(6/(Fh*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zA());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function jc(s,e,t){return new qa(s,{minFilter:li,generateMipmaps:e,type:Fn,colorSpace:Nr,depthBuffer:t})}function zs(s,e,t){return new pi({name:s,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:qt,blending:ji,depthTest:!1,depthWrite:!1})}function HA(){return zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fh}u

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
	`)}function kA(){return zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uh}},`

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
	`)}function zA(){return zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${NA}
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
	`)}function $c(){return zs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function el(){return zs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function VA(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Zr||d===jr)if(e.has(h)){const p=e.get(h).texture;return a(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new qa(p.height);return g.fromEquirectangularTexture(s,h),e.set(h,g),h.addEventListener("dispose",l),a(g.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const d=h.mapping,p=d===Zr||d===jr,g=d===rs||d===Fs;if(p||g){let f=t.get(h);const m=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Gr(s)),f=p?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{const v=h.image;return p&&v&&v.height>0||g&&v&&c(v)?(n===null&&(n=new Gr(s)),f=p?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function a(h,d){return d===Zr?h.mapping=rs:d===jr&&(h.mapping=Fs),h}function c(h){let d=0;const p=6;for(let g=0;g<p;g++)h[g]!==void 0&&d++;return d===p}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){const d=h.target;d.removeEventListener("dispose",u);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function A(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:A}}function WA(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Rr("WebGLRenderer: "+n+" extension not supported."),i}}}function YA(s,e,t,n){const i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(const f in p.attributes)e.remove(p.attributes[f]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);const g=r.get(p);g&&(e.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function u(p){const g=p.attributes;for(const f in g)e.update(g[f],s.ARRAY_BUFFER)}function A(p){const g=p.index,f=p.attributes.position;let m=0;if(f===void 0)return;const v=g!==null?g.array.length:f.array.length/3-1,S=f.count>=65535?xh:zr,x=new S(Math.ceil(v/3)*6,1),y=x.array;if(g!==null){const w=g.array;m=g.version;for(let E=0,P=0;E<v;E+=3){const I=w[E+0],D=w[E+1],G=w[E+2];y[P++]=I,y[P++]=D,y[P++]=D,y[P++]=G,y[P++]=G,y[P++]=I}}else{m=f.version;for(let w=0,E=0;w<v;w+=3){const P=w+0,I=w+1,D=w+2;y[E++]=P,y[E++]=I,y[E++]=I,y[E++]=D,y[E++]=D,y[E++]=P}}x.version=m;const C=r.get(p);C&&e.remove(C),r.set(p,x)}function h(p){const g=r.get(p);if(g){const f=p.index;f!==null&&g.version<f.version&&A(p)}else A(p);return r.get(p)}function d(){for(const p in i){const g=i[p].deref();g!==void 0&&c(g)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function XA(s,e,t){let n;function i(A){n=A}let r,o;function a(A){r=A.type,o=A.bytesPerElement}function c(A,h){s.drawElements(n,h,r,A*o),t.update(h,n,1)}function l(A,h,d){d!==0&&(s.drawElementsInstanced(n,h,r,A*o,d),t.update(h,n,d))}function u(A,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,A,0,d);let g=0;for(let f=0;f<d;f++)g+=h[f];t.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function qA(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function JA(s,e,t){const n=new WeakMap,i=new it;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,A=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==A){let I=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",I)};var d=I;h!==void 0&&h.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),g===!0&&(x=2),f===!0&&(x=3);let y=a.attributes.position.count*x,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const w=new Float32Array(y*C*4*A),E=new gh(w,y,C,A);E.type=cn,E.needsUpdate=!0;const P=x*4;for(let D=0;D<A;D++){const G=m[D],R=v[D],T=S[D],U=y*C*4*D;for(let L=0;L<G.count;L++){const Q=L*P;p===!0&&(i.fromBufferAttribute(G,L),w[U+Q+0]=i.x,w[U+Q+1]=i.y,w[U+Q+2]=i.z,w[U+Q+3]=0),g===!0&&(i.fromBufferAttribute(R,L),w[U+Q+4]=i.x,w[U+Q+5]=i.y,w[U+Q+6]=i.z,w[U+Q+7]=0),f===!0&&(i.fromBufferAttribute(T,L),w[U+Q+8]=i.x,w[U+Q+9]=i.y,w[U+Q+10]=i.z,w[U+Q+11]=T.itemSize===4?i.w:1)}}h={count:A,texture:E,size:new Je(y,C)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let f=0;f<l.length;f++)p+=l[f];const g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function KA(s,e,t,n,i){let r=new WeakMap;function o(l){const u=i.render.frame,A=l.geometry,h=e.get(l,A);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const ZA={[Kl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[jl]:"CINEON_TONE_MAPPING",[$l]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function jA(s,e,t,n,i,r){const o=new Rn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const u=new Zn;u.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new jt([0,2,0,0,2,0],2));const A=new Gd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ot(u,A),d=new Ih(-1,1,1,-1,0,1);let p=null,g=null,f=!1,m,v=null,S=[],x=!1;this.setSize=function(y,C){o.setSize(y,C),a!==null&&a.setSize(y,C),c!==null&&c.setSize(y,C);for(let w=0;w<S.length;w++){const E=S[w];E.setSize&&E.setSize(y,C)}},this.setEffects=function(y){S=y,x=S.length>0&&S[0].isRenderPass===!0;const C=o.width,w=o.height;S.length>0&&a===null&&(a=new Rn(C,w,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),c=new Rn(C,w,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));const E=i===!0&&S.some(P=>P.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&l===null&&(l=new as(C,w),r===!0&&(l.format=hi,l.type=os)),o.dispose(),o.depthTexture=E?l:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let P=0;P<S.length;P++){const I=S[P];I.setSize&&I.setSize(C,w),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(y,C){if(f||y.toneMapping===Jn&&S.length===0)return!1;if(v=C,C!==null){const w=C.width,E=C.height;(o.width!==w||o.height!==E)&&this.setSize(w,E)}return x===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=Jn,!0},this.hasRenderPass=function(){return x},this.end=function(y,C){y.toneMapping=m,f=!0;let w=o,E=a;for(let P=0;P<S.length;P++){const I=S[P];I.enabled!==!1&&(I.render(y,E,w,C),I.needsSwap!==!1&&(w=E,E=E===a?c:a))}if(p!==y.outputColorSpace||g!==y.toneMapping){p=y.outputColorSpace,g=y.toneMapping,A.defines={},Xe.getTransfer(p)===nt&&(A.defines.SRGB_TRANSFER="");const P=ZA[g];P&&(A.defines[P]=""),A.needsUpdate=!0}A.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(v),y.render(h,d),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),A.dispose()}}const Lh=new kt,Nh=new as(1,1),Qh=new Sh(1),Oh=new gh,Gh=new md,Hh=new Bh,tl=[],nl=[],il=new Float32Array(16),sl=new Float32Array(9),rl=new Float32Array(4);function hs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=tl[i];if(r===void 0&&(r=new Float32Array(i),tl[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function St(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ct(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Wr(s,e){let t=nl[e];t===void 0&&(t=new Int32Array(e),nl[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function $A(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function em(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2fv(this.addr,e),Ct(t,e)}}function tm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;s.uniform3fv(this.addr,e),Ct(t,e)}}function nm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4fv(this.addr,e),Ct(t,e)}}function im(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(St(t,n))return;rl.set(n),s.uniformMatrix2fv(this.addr,!1,rl),Ct(t,n)}}function sm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(St(t,n))return;sl.set(n),s.uniformMatrix3fv(this.addr,!1,sl),Ct(t,n)}}function rm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(St(t,n))return;il.set(n),s.uniformMatrix4fv(this.addr,!1,il),Ct(t,n)}}function om(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function am(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2iv(this.addr,e),Ct(t,e)}}function cm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3iv(this.addr,e),Ct(t,e)}}function lm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4iv(this.addr,e),Ct(t,e)}}function hm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function um(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2uiv(this.addr,e),Ct(t,e)}}function dm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3uiv(this.addr,e),Ct(t,e)}}function fm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4uiv(this.addr,e),Ct(t,e)}}function Yr(s){return s.version===0&&(s.compareFunction=dh,s.needsUpdate=!0),s}function pm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Yr(Nh):r=Lh,t.setTexture2D(e||r,i)}function Am(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Gh,i)}function mm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Yr(Qh):r=Hh,t.setTextureCube(e||r,i)}function gm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Oh,i)}function vm(s){switch(s){case 5126:return $A;case 35664:return em;case 35665:return tm;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return om;case 35667:case 35671:return am;case 35668:case 35672:return cm;case 35669:case 35673:return lm;case 5125:return hm;case 36294:return um;case 36295:return dm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}function wm(s,e){s.uniform1fv(this.addr,e)}function xm(s,e){const t=hs(e,this.size,2);s.uniform2fv(this.addr,t)}function _m(s,e){const t=hs(e,this.size,3);s.uniform3fv(this.addr,t)}function Em(s,e){const t=hs(e,this.size,4);s.uniform4fv(this.addr,t)}function Mm(s,e){const t=hs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Bm(s,e){const t=hs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Sm(s,e){const t=hs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Cm(s,e){s.uniform1iv(this.addr,e)}function ym(s,e){s.uniform2iv(this.addr,e)}function bm(s,e){s.uniform3iv(this.addr,e)}function Tm(s,e){s.uniform4iv(this.addr,e)}function Im(s,e){s.uniform1uiv(this.addr,e)}function Rm(s,e){s.uniform2uiv(this.addr,e)}function Dm(s,e){s.uniform3uiv(this.addr,e)}function Pm(s,e){s.uniform4uiv(this.addr,e)}function Fm(s,e,t){const n=this.cache,i=e.length,r=Wr(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Yr(Nh):o=Lh;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Um(s,e,t){const n=this.cache,i=e.length,r=Wr(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Gh,r[o])}function Lm(s,e,t){const n=this.cache,i=e.length,r=Wr(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Yr(Qh):o=Hh;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function Nm(s,e,t){const n=this.cache,i=e.length,r=Wr(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Oh,r[o])}function Qm(s){switch(s){case 5126:return wm;case 35664:return xm;case 35665:return _m;case 35666:return Em;case 35674:return Mm;case 35675:return Bm;case 35676:return Sm;case 5124:case 35670:return Cm;case 35667:case 35671:return ym;case 35668:case 35672:return bm;case 35669:case 35673:return Tm;case 5125:return Im;case 36294:return Rm;case 36295:return Dm;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Nm}}class Om{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vm(t.type)}}class Gm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qm(t.type)}}class Hm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const So=/(\w+)(\])?(\[|\.)?/g;function ol(s,e){s.seq.push(e),s.map[e.id]=e}function km(s,e,t){const n=s.name,i=n.length;for(So.lastIndex=0;;){const r=So.exec(n),o=So.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){ol(t,l===void 0?new Om(a,s,e):new Gm(a,s,e));break}else{let A=t.map[a];A===void 0&&(A=new Hm(a),ol(t,A)),t=A}}}class Dr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);km(a,c,this)}const i=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function al(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const zm=37297;let Vm=0;function Wm(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const cl=new Ne;function Ym(s){Xe._getMatrix(cl,Xe.workingColorSpace,s);const e=`mat3( ${cl.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(s)){case Qr:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ll(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Wm(s.getShaderSource(e),a)}else return r}function Xm(s,e){const t=Ym(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qm={[Kl]:"Linear",[Zl]:"Reinhard",[jl]:"Cineon",[$l]:"ACESFilmic",[th]:"AgX",[nh]:"Neutral",[eh]:"Custom"};function Jm(s,e){const t=qm[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const vr=new X;function Km(){Xe.getLuminanceCoefficients(vr);const s=vr.x.toFixed(4),e=vr.y.toFixed(4),t=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function jm(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $m(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function bs(s){return s!==""}function hl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ul(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ca(s){return s.replace(eg,tg)}function tg(s,e){const t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ca(t)}const ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dl(s){return s.replace(ng,ig)}function ig(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function fl(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const sg={[Is]:"SHADOWMAP_TYPE_PCF",[ys]:"SHADOWMAP_TYPE_VSM"};function rg(s){return sg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const og={[Fs]:"ENVMAP_MODE_REFRACTION"};function ag(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":og[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cg={[Pa]:"ENVMAP_BLENDING_MULTIPLY",[Pu]:"ENVMAP_BLENDING_MIX",[Fu]:"ENVMAP_BLENDING_ADD"};function lg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":cg[s.combine]||"ENVMAP_BLENDING_NONE"}function hg(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=rg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ag(t),A=lg(t),h=Zm(t),d=jm(r),p=i.createProgram();let g,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(bs).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(bs).join(`
`),f.length>0&&(f+=`
`)):(g=[fl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),f=[fl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+A:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?He.tonemapping_pars_fragment:"",t.toneMapping!==Jn?Jm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Xm("linearToOutputTexel",t.outputColorSpace),Km(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),o=Ca(o),o=hl(o,t),o=ul(o,t),a=Ca(a),a=hl(a,t),a=ul(a,t),o=dl(o),a=dl(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=m+g+o,S=m+f+a,x=al(i,i.VERTEX_SHADER,v),y=al(i,i.FRAGMENT_SHADER,S);i.attachShader(p,x),i.attachShader(p,y),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function C(I){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(p)||"",G=i.getShaderInfoLog(x)||"",R=i.getShaderInfoLog(y)||"",T=D.trim(),U=G.trim(),L=R.trim();let Q=!0,q=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,x,y);else{const O=ll(i,x,"vertex"),W=ll(i,y,"fragment");$e("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+T+`
`+O+`
`+W)}else T!==""?Pe("WebGLProgram: Program Info Log:",T):(U===""||L==="")&&(q=!1);q&&(I.diagnostics={runnable:Q,programLog:T,vertexShader:{log:U,prefix:g},fragmentShader:{log:L,prefix:f}})}i.deleteShader(x),i.deleteShader(y),w=new Dr(i,p),E=$m(i,p)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,zm)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vm++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=y,this}let ug=0;class dg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new fg(e),t.set(e,n)),n}}class fg{constructor(e){this.id=ug++,this.code=e,this.usedTimes=0}}function pg(s){return s===Ci||s===Ur||s===Lr}function Ag(s,e,t,n,i,r){const o=new vh,a=new dg,c=new Set,l=[],u=new Map,A=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,E,P,I,D,G){const R=I.fog,T=D.geometry,U=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?I.environment:null,L=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,Q=e.get(w.envMap||U,L),q=h[w.type];let O=n.precision;w.precision!==null&&(O=n.getMaxPrecision(w.precision),O!==w.precision&&Pe("WebGLProgram.getParameters:",w.precision,"not supported, using",O,"instead."));const W=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,Z=W!==void 0?W.length:0;let te=0;T.morphAttributes.position!==void 0&&(te=1),T.morphAttributes.normal!==void 0&&(te=2),T.morphAttributes.color!==void 0&&(te=3);let Be,J,oe,xe;if(q){const me=bn[q];Be=me.vertexShader,J=me.fragmentShader}else{Be=w.vertexShader,J=w.fragmentShader;const me=a.getVertexShaderStage(w),tt=a.getFragmentShaderStage(w);a.update(w,me,tt),oe=me.id,xe=tt.id}const Te=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),Ue=D.isInstancedMesh===!0,ft=D.isBatchedMesh===!0,Fe=!!w.map,et=!!w.matcap,st=!!Q,ze=st&&Q.isPMREMTexture===!0,Dt=!!w.aoMap,_t=!!w.lightMap,zt=!!w.bumpMap&&w.wireframe===!1,ut=!!w.normalMap,En=!!w.displacementMap,yt=!!w.emissiveMap,en=!!w.metalnessMap,tn=!!w.roughnessMap,nn=w.anisotropy>0,H=w.clearcoat>0,sn=w.diffuseRoughness>0,lt=w.dispersion>0,ht=w.retroreflectivity>0,pe=w.iridescence>0,Et=w.sheen>0,De=w.transmission>0,Le=nn&&!!w.anisotropyMap,b=H&&!!w.clearcoatMap,_=H&&!!w.clearcoatNormalMap,z=H&&!!w.clearcoatRoughnessMap,ie=sn&&!!w.diffuseRoughnessMap,ne=pe&&!!w.iridescenceMap,ae=pe&&!!w.iridescenceThicknessMap,de=Et&&!!w.sheenColorMap,j=Et&&!!w.sheenRoughnessMap,$=!!w.specularMap,le=!!w.specularColorMap,F=!!w.specularIntensityMap,ee=De&&!!w.transmissionMap,K=De&&!!w.thicknessMap,he=!!w.gradientMap,re=!!w.alphaMap,ce=w.alphaTest>0,Ie=!!w.alphaHash,Ge=!!w.extensions;let se=Jn;w.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(se=s.toneMapping);const Re=ze?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Oe={shaderID:q,shaderType:w.type,shaderName:w.name,vertexShader:Be,fragmentShader:J,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:xe,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:O,batching:ft,batchingColor:ft&&D._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&D.instanceColor!==null,instancingMorph:Ue&&D.morphTexture!==null,outputColorSpace:Te===null?s.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:Fe,matcap:et,envMap:st,envMapMode:st&&Q.mapping,envMapPMREM:ze,envMapMaxLod:ze?Re.length-1:null,envMapSize:ze?Re[0].width:null,aoMap:Dt,lightMap:_t,bumpMap:zt,normalMap:ut,displacementMap:En,emissiveMap:yt,normalMapObjectSpace:ut&&w.normalMapType===Qu,normalMapTangentSpace:ut&&w.normalMapType===Ma,packedNormalMap:ut&&w.normalMapType===Ma&&pg(w.normalMap.format),metalnessMap:en,roughnessMap:tn,anisotropy:nn,anisotropyMap:Le,clearcoat:H,clearcoatMap:b,clearcoatNormalMap:_,clearcoatRoughnessMap:z,diffuseRoughness:sn,diffuseRoughnessMap:ie,dispersion:lt,retroreflection:ht,iridescence:pe,iridescenceMap:ne,iridescenceThicknessMap:ae,sheen:Et,sheenColorMap:de,sheenRoughnessMap:j,specularMap:$,specularColorMap:le,specularIntensityMap:F,transmission:De,transmissionMap:ee,thicknessMap:K,gradientMap:he,opaque:w.transparent===!1&&w.blending===$i&&w.alphaToCoverage===!1,alphaMap:re,alphaTest:ce,alphaHash:Ie,combine:w.combine,mapUv:Fe&&d(w.map.channel),aoMapUv:Dt&&d(w.aoMap.channel),lightMapUv:_t&&d(w.lightMap.channel),bumpMapUv:zt&&d(w.bumpMap.channel),normalMapUv:ut&&d(w.normalMap.channel),displacementMapUv:En&&d(w.displacementMap.channel),emissiveMapUv:yt&&d(w.emissiveMap.channel),metalnessMapUv:en&&d(w.metalnessMap.channel),roughnessMapUv:tn&&d(w.roughnessMap.channel),anisotropyMapUv:Le&&d(w.anisotropyMap.channel),clearcoatMapUv:b&&d(w.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(w.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(w.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(w.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&d(w.iridescenceThicknessMap.channel),sheenColorMapUv:de&&d(w.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(w.sheenRoughnessMap.channel),specularMapUv:$&&d(w.specularMap.channel),specularColorMapUv:le&&d(w.specularColorMap.channel),specularIntensityMapUv:F&&d(w.specularIntensityMap.channel),transmissionMapUv:ee&&d(w.transmissionMap.channel),thicknessMapUv:K&&d(w.thicknessMap.channel),alphaMapUv:re&&d(w.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(ut||nn),vertexNormals:!!T.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!T.attributes.uv&&(Fe||re),fog:!!R,useFog:w.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||T.attributes.normal===void 0&&ut===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:A,reversedDepthBuffer:Ae,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:te,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:G.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:Fe&&w.map.isVideoTexture===!0&&Xe.getTransfer(w.map.colorSpace)===nt,decodeVideoTextureEmissive:yt&&w.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(w.emissiveMap.colorSpace)===nt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Tn,flipSided:w.side===qt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ge&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&w.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function g(w){const E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)E.push(P),E.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(f(E,w),m(E,w),E.push(s.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function f(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapPMREM),w.push(E.envMapMaxLod),w.push(E.envMapSize),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.diffuseRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.numSunLights),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numSunLightShadows),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.numLightProbeGrids),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function m(w,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),w.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),w.push(o.mask)}function v(w){const E=h[w.type];let P;if(E){const I=bn[E];P=Nd.clone(I.uniforms)}else P=w.uniforms;return P}function S(w,E){let P=u.get(E);return P!==void 0?++P.usedTimes:(P=new hg(s,E,w,i),l.push(P),u.set(E,P)),P}function x(w){if(--w.usedTimes===0){const E=l.indexOf(w);l[E]=l[l.length-1],l.pop(),u.delete(w.cacheKey),w.destroy()}}function y(w){a.remove(w)}function C(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:S,releaseProgram:x,releaseShaderCache:y,programs:l,dispose:C}}function mg(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function gg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function pl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Al(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,g,f,m){let v=s[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:g,renderOrder:h.renderOrder,z:f,group:m},s[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=o(h),v.groupOrder=g,v.renderOrder=h.renderOrder,v.z=f,v.group=m),e++,v}function c(h,d,p,g,f,m,v){v.reversedDepth===!0&&(f=-f);const S=a(h,d,p,g,f,m);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):t.push(S)}function l(h,d,p,g,f,m){const v=a(h,d,p,g,f,m);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||gg),n.length>1&&n.sort(d||pl),i.length>1&&i.sort(d||pl)}function A(){for(let h=e,d=s.length;h<d;h++){const p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:A,sort:u}}function vg(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Al,s.set(n,[o])):i>=r.length?(o=new Al,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function wg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new ke};break;case"SpotLight":t={position:new X,direction:new X,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new X,halfWidth:new X,halfHeight:new X};break}return s[e.id]=t,t}}}function xg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let _g=0;function Eg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Mg(s){const e=new wg,t=xg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);const i=new X,r=new qe,o=new qe;function a(l){let u=0,A=0,h=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let d=0,p=0,g=0,f=0,m=0,v=0,S=0,x=0,y=0,C=0,w=0,E=0,P=0,I=0;l.sort(Eg);for(let G=0,R=l.length;G<R;G++){const T=l[G],U=T.color,L=T.intensity,Q=T.distance;let q=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Ci?q=T.shadow.map.texture:q=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=U.r*L,A+=U.g*L,h+=U.b*L;else if(T.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(T.sh.coefficients[O],L);I++}else if(T.isSunLight){const O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const W=T.shadow,Z=t.get(T);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=q;const te=W.getViewportCount();for(let Be=0;Be<te;Be++)n.sunShadowMatrix[g+Be]=W.getMatrix(Be),n.sunShadowCascade[g+Be]=W._cascadeData[Be];g+=te,p++}n.sun[d]=O,d++}else if(T.isDirectionalLight){const O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const W=T.shadow,Z=t.get(T);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.directionalShadow[f]=Z,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=T.shadow.matrix,y++}n.directional[f]=O,f++}else if(T.isSpotLight){const O=e.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(U).multiplyScalar(L),O.distance=Q,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,n.spot[v]=O;const W=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,W.updateMatrices(T),T.castShadow&&P++),n.spotLightMatrix[v]=W.matrix,T.castShadow){const Z=t.get(T);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=q,w++}v++}else if(T.isRectAreaLight){const O=e.get(T);O.color.copy(U).multiplyScalar(L),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),n.rectArea[S]=O,S++}else if(T.isPointLight){const O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){const W=T.shadow,Z=t.get(T);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=T.shadow.matrix,C++}n.point[m]=O,m++}else if(T.isHemisphereLight){const O=e.get(T);O.skyColor.copy(T.color).multiplyScalar(L),O.groundColor.copy(T.groundColor).multiplyScalar(L),n.hemi[x]=O,x++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=A,n.ambient[2]=h;const D=n.hash;(D.sunLength!==d||D.directionalLength!==f||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==S||D.hemiLength!==x||D.numSunShadows!==p||D.numDirectionalShadows!==y||D.numPointShadows!==C||D.numSpotShadows!==w||D.numSpotMaps!==E||D.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=f,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=I,D.sunLength=d,D.directionalLength=f,D.pointLength=m,D.spotLength=v,D.rectAreaLength=S,D.hemiLength=x,D.numSunShadows=p,D.numDirectionalShadows=y,D.numPointShadows=C,D.numSpotShadows=w,D.numSpotMaps=E,D.numLightProbes=I,n.version=_g++)}function c(l,u){let A=0,h=0,d=0,p=0,g=0,f=0;const m=u.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){const x=l[v];if(x.isSunLight){const y=n.sun[A];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),A++}else if(x.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(x.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const y=n.hemi[f];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),f++}}}return{setup:a,setupView:c,state:n}}function ml(s){const e=new Mg(s),t=[],n=[],i=[];function r(A){u.camera=A,t.length=0,n.length=0,i.length=0}function o(A){A.isLightProbeGrid?i.push(A):t.push(A)}function a(A){n.push(A)}function c(){e.setup(t),i.sort((A,h)=>A.priority-h.priority||A.id-h.id)}function l(A){e.setupView(t,A)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Bg(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new ml(s),e.set(i,[a])):r>=o.length?(a=new ml(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cg=`uniform sampler2D shadow_pass;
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
}`,yg=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],bg=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],gl=new qe,ws=new X,Co=new X;function Tg(s,e,t){let n=new Qs;const i=new Je,r=new Je,o=new it,a=new kd,c=new zd,l={},u=t.maxTextureSize,A={[Si]:qt,[qt]:Si,[Tn]:Tn},h=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Sg,fragmentShader:Cg}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const p=new Zn;p.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ot(p,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let m=this.type;this.render=function(C,w,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||C.length===0)return;this.type===pu&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);const P=s.getRenderTarget(),I=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),G=s.state;G.setBlending(ji),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const R=m!==this.type;R&&w.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(U=>U.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,U=C.length;T<U;T++){const L=C[T],Q=L.shadow;if(Q===void 0){Pe("WebGLShadowMap:",L,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);const q=Q.getFrameExtents();i.multiply(q),r.copy(Q.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/q.x),i.x=r.x*q.x,Q.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/q.y),i.y=r.y*q.y,Q.mapSize.y=r.y));const O=s.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=O,Q.map===null||R===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===ys){if(L.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Rn(i.x,i.y,{format:Ci,type:Fn,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),Q.map.texture.name=L.name+".shadowMap",Q.map.depthTexture=new as(i.x,i.y,cn),Q.map.depthTexture.name=L.name+".shadowMapDepth",Q.map.depthTexture.format=di,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ft,Q.map.depthTexture.magFilter=Ft}else L.isPointLight?(Q.map=new qa(i.x),Q.map.depthTexture=new Sh(i.x,Pn)):(Q.map=new Rn(i.x,i.y),Q.map.depthTexture=new as(i.x,i.y,Pn)),Q.map.depthTexture.name=L.name+".shadowMap",Q.map.depthTexture.format=di,this.type===Is?(Q.map.depthTexture.compareFunction=O?uh:hh,Q.map.depthTexture.minFilter=Xt,Q.map.depthTexture.magFilter=Xt):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ft,Q.map.depthTexture.magFilter=Ft);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==i.x||Q.map.height!==i.y)&&Q.map.setSize(i.x,i.y);const W=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();L.isPointLight!==!0&&Q.updateMatrices(L,E);const Z=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:E.layers;for(let te=0;te<W;te++){const Be=Q.getCamera(te);if(L.isPointLight){const J=Q.camera,oe=Q.matrix,xe=L.distance||J.far;xe!==J.far&&(J.far=xe,J.updateProjectionMatrix()),ws.setFromMatrixPosition(L.matrixWorld),J.position.copy(ws),Co.copy(J.position),Co.add(yg[te]),J.up.copy(bg[te]),J.lookAt(Co),J.updateMatrixWorld(),oe.makeTranslation(-ws.x,-ws.y,-ws.z),gl.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(gl,J.coordinateSystem,J.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)s.setRenderTarget(Q.map,te),s.clear();else{te===0&&(s.setRenderTarget(Q.map),s.clear());const J=Q.getViewport(te);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),G.viewport(o)}n=Q.getFrustum(te),x(w,E,Be,L,Z,this.type)}Q.isPointLightShadow!==!0&&this.type===ys&&v(Q,E),Q.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(P,I,D)};function v(C,w){const E=e.update(g);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null?C.mapPass=new Rn(i.x,i.y,{format:Ci,type:Fn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),h.uniforms.shadow_pass.value=C.map.depthTexture,h.uniforms.resolution.value.set(C.map.width,C.map.height),h.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(w,null,E,h,g,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(w,null,E,d,g,null)}function S(C,w,E,P){let I=null;const D=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)I=D;else if(I=E.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const G=I.uuid,R=w.uuid;let T=l[G];T===void 0&&(T={},l[G]=T);let U=T[R];U===void 0&&(U=I.clone(),T[R]=U,w.addEventListener("dispose",y)),I=U}if(I.visible=w.visible,I.wireframe=w.wireframe,P===ys?I.side=w.shadowSide!==null?w.shadowSide:w.side:I.side=w.shadowSide!==null?w.shadowSide:A[w.side],I.alphaMap=w.alphaMap,I.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,I.map=w.map,I.clipShadows=w.clipShadows,I.clippingPlanes=w.clippingPlanes,I.clipIntersection=w.clipIntersection,I.displacementMap=w.displacementMap,I.displacementScale=w.displacementScale,I.displacementBias=w.displacementBias,I.wireframeLinewidth=w.wireframeLinewidth,I.linewidth=w.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const G=s.properties.get(I);G.light=E}return I}function x(C,w,E,P,I,D){if(C.visible===!1)return;if(C.layers.test(I)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&D===ys)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);const T=e.update(C),U=C.material;if(Array.isArray(U)){const L=T.groups;for(let Q=0,q=L.length;Q<q;Q++){const O=L[Q],W=U[O.materialIndex];if(W&&W.visible){const Z=S(C,W,P,D);C.onBeforeShadow(s,C,w,E,T,Z,O),s.renderBufferDirect(E,null,T,Z,C,O),C.onAfterShadow(s,C,w,E,T,Z,O)}}}else if(U.visible){const L=S(C,U,P,D);C.onBeforeShadow(s,C,w,E,T,L,null),s.renderBufferDirect(E,null,T,L,C,null),C.onAfterShadow(s,C,w,E,T,L,null)}}const R=C.children;for(let T=0,U=R.length;T<U;T++)x(R[T],w,E,P,I,D)}function y(C){C.target.removeEventListener("dispose",y);for(const E in l){const P=l[E],I=C.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function Ig(s,e){function t(){let F=!1;const ee=new it;let K=null;const he=new it(0,0,0,0);return{setMask:function(re){K!==re&&!F&&(s.colorMask(re,re,re,re),K=re)},setLocked:function(re){F=re},setClear:function(re,ce,Ie,Ge,se){se===!0&&(re*=Ge,ce*=Ge,Ie*=Ge),ee.set(re,ce,Ie,Ge),he.equals(ee)===!1&&(s.clearColor(re,ce,Ie,Ge),he.copy(ee))},reset:function(){F=!1,K=null,he.set(-1,0,0,0)}}}function n(){let F=!1,ee=!1,K=null,he=null,re=null;return{setReversed:function(ce){if(ee!==ce){const Ie=e.get("EXT_clip_control");ce?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ee=ce;const Ge=re;re=null,this.setClear(Ge)}},getReversed:function(){return ee},setTest:function(ce){ce?Ae(s.DEPTH_TEST):Ue(s.DEPTH_TEST)},setMask:function(ce){K!==ce&&!F&&(s.depthMask(ce),K=ce)},setFunc:function(ce){if(ee&&(ce=Ju[ce]),he!==ce){switch(ce){case Qo:s.depthFunc(s.NEVER);break;case Oo:s.depthFunc(s.ALWAYS);break;case Go:s.depthFunc(s.LESS);break;case Ps:s.depthFunc(s.LEQUAL);break;case Ho:s.depthFunc(s.EQUAL);break;case ko:s.depthFunc(s.GEQUAL);break;case zo:s.depthFunc(s.GREATER);break;case Vo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}he=ce}},setLocked:function(ce){F=ce},setClear:function(ce){re!==ce&&(re=ce,ee&&(ce=1-ce),s.clearDepth(ce))},reset:function(){F=!1,K=null,he=null,re=null,ee=!1}}}function i(){let F=!1,ee=null,K=null,he=null,re=null,ce=null,Ie=null,Ge=null,se=null;return{setTest:function(Re){F||(Re?Ae(s.STENCIL_TEST):Ue(s.STENCIL_TEST))},setMask:function(Re){ee!==Re&&!F&&(s.stencilMask(Re),ee=Re)},setFunc:function(Re,Oe,me){(K!==Re||he!==Oe||re!==me)&&(s.stencilFunc(Re,Oe,me),K=Re,he=Oe,re=me)},setOp:function(Re,Oe,me){(ce!==Re||Ie!==Oe||Ge!==me)&&(s.stencilOp(Re,Oe,me),ce=Re,Ie=Oe,Ge=me)},setLocked:function(Re){F=Re},setClear:function(Re){se!==Re&&(s.clearStencil(Re),se=Re)},reset:function(){F=!1,ee=null,K=null,he=null,re=null,ce=null,Ie=null,Ge=null,se=null}}}const r=new t,o=new n,a=new i;let c={};const l=new WeakMap;let u={},A={},h={},d=new WeakMap,p=[],g=null,f=!1,m=null,v=null,S=null,x=null,y=null,C=null,w=null,E=new ke(0,0,0),P=0,I=!1,D=null,G=null,R=null,T=null,U=null;const L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,q=0;const O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(O)[1]),Q=q>=1):O.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),Q=q>=2);let W=null,Z={};const te=s.getParameter(s.SCISSOR_BOX),Be=s.getParameter(s.VIEWPORT),J=new it().fromArray(te),oe=new it().fromArray(Be);function xe(F,ee,K,he){const re=new Uint8Array(4),ce=s.createTexture();s.bindTexture(F,ce),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ie=0;Ie<K;Ie++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,he,0,s.RGBA,s.UNSIGNED_BYTE,re):s.texImage2D(ee+Ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,re);return ce}const Te={};Te[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),Te[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Te[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ae(s.DEPTH_TEST),o.setFunc(Ps),zt(!1),ut(Ac),Ae(s.CULL_FACE),Dt(ji);function Ae(F){u[F]!==!0&&(s.enable(F),u[F]=!0)}function Ue(F){u[F]!==!1&&(s.disable(F),u[F]=!1)}function ft(F,ee){return h[F]!==ee?(s.bindFramebuffer(F,ee),h[F]=ee,F===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ee),F===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ee),!0):!1}function Fe(F,ee){let K=p,he=!1;if(F){K=d.get(ee),K===void 0&&(K=[],d.set(ee,K));const re=F.textures;if(K.length!==re.length||K[0]!==s.COLOR_ATTACHMENT0){for(let ce=0,Ie=re.length;ce<Ie;ce++)K[ce]=s.COLOR_ATTACHMENT0+ce;K.length=re.length,he=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,he=!0);he&&s.drawBuffers(K)}function et(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const st={[Ki]:s.FUNC_ADD,[mu]:s.FUNC_SUBTRACT,[gu]:s.FUNC_REVERSE_SUBTRACT};st[vu]=s.MIN,st[wu]=s.MAX;const ze={[xu]:s.ZERO,[_u]:s.ONE,[Eu]:s.SRC_COLOR,[ql]:s.SRC_ALPHA,[bu]:s.SRC_ALPHA_SATURATE,[Cu]:s.DST_COLOR,[Bu]:s.DST_ALPHA,[Mu]:s.ONE_MINUS_SRC_COLOR,[Jl]:s.ONE_MINUS_SRC_ALPHA,[yu]:s.ONE_MINUS_DST_COLOR,[Su]:s.ONE_MINUS_DST_ALPHA,[Tu]:s.CONSTANT_COLOR,[Iu]:s.ONE_MINUS_CONSTANT_COLOR,[Ru]:s.CONSTANT_ALPHA,[Du]:s.ONE_MINUS_CONSTANT_ALPHA};function Dt(F,ee,K,he,re,ce,Ie,Ge,se,Re){if(F===ji){f===!0&&(Ue(s.BLEND),f=!1);return}if(f===!1&&(Ae(s.BLEND),f=!0),F!==Au){if(F!==m||Re!==I){if((v!==Ki||y!==Ki)&&(s.blendEquation(s.FUNC_ADD),v=Ki,y=Ki),Re)switch(F){case $i:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case No:s.blendFunc(s.ONE,s.ONE);break;case mc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:$e("WebGLState: Invalid blending: ",F);break}else switch(F){case $i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case No:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mc:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",F);break}S=null,x=null,C=null,w=null,E.set(0,0,0),P=0,m=F,I=Re}return}re=re||ee,ce=ce||K,Ie=Ie||he,(ee!==v||re!==y)&&(s.blendEquationSeparate(st[ee],st[re]),v=ee,y=re),(K!==S||he!==x||ce!==C||Ie!==w)&&(s.blendFuncSeparate(ze[K],ze[he],ze[ce],ze[Ie]),S=K,x=he,C=ce,w=Ie),(Ge.equals(E)===!1||se!==P)&&(s.blendColor(Ge.r,Ge.g,Ge.b,se),E.copy(Ge),P=se),m=F,I=!1}function _t(F,ee){F.side===Tn?Ue(s.CULL_FACE):Ae(s.CULL_FACE);let K=F.side===qt;ee&&(K=!K),zt(K),F.blending===$i&&F.transparent===!1?Dt(ji):Dt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const he=F.stencilWrite;a.setTest(he),he&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),yt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Ae(s.SAMPLE_ALPHA_TO_COVERAGE):Ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function zt(F){D!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),D=F)}function ut(F){F!==du?(Ae(s.CULL_FACE),F!==G&&(F===Ac?s.cullFace(s.BACK):F===fu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ue(s.CULL_FACE),G=F}function En(F){F!==R&&(Q&&s.lineWidth(F),R=F)}function yt(F,ee,K){F?(Ae(s.POLYGON_OFFSET_FILL),(T!==ee||U!==K)&&(T=ee,U=K,o.getReversed()&&(ee=-ee,K=-K),s.polygonOffset(ee,K))):Ue(s.POLYGON_OFFSET_FILL)}function en(F){F?Ae(s.SCISSOR_TEST):Ue(s.SCISSOR_TEST)}function tn(F){F===void 0&&(F=s.TEXTURE0+L-1),W!==F&&(s.activeTexture(F),W=F)}function nn(F,ee,K){K===void 0&&(W===null?K=s.TEXTURE0+L-1:K=W);let he=Z[K];he===void 0&&(he={type:void 0,texture:void 0},Z[K]=he),(he.type!==F||he.texture!==ee)&&(W!==K&&(s.activeTexture(K),W=K),s.bindTexture(F,ee||Te[F]),he.type=F,he.texture=ee)}function H(){const F=Z[W];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function sn(){try{s.compressedTexImage2D(...arguments)}catch(F){$e("WebGLState:",F)}}function lt(){try{s.compressedTexImage3D(...arguments)}catch(F){$e("WebGLState:",F)}}function ht(){try{s.texSubImage2D(...arguments)}catch(F){$e("WebGLState:",F)}}function pe(){try{s.texSubImage3D(...arguments)}catch(F){$e("WebGLState:",F)}}function Et(){try{s.compressedTexSubImage2D(...arguments)}catch(F){$e("WebGLState:",F)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(F){$e("WebGLState:",F)}}function Le(){try{s.texStorage2D(...arguments)}catch(F){$e("WebGLState:",F)}}function b(){try{s.texStorage3D(...arguments)}catch(F){$e("WebGLState:",F)}}function _(){try{s.texImage2D(...arguments)}catch(F){$e("WebGLState:",F)}}function z(){try{s.texImage3D(...arguments)}catch(F){$e("WebGLState:",F)}}function ie(F){return A[F]!==void 0?A[F]:s.getParameter(F)}function ne(F,ee){A[F]!==ee&&(s.pixelStorei(F,ee),A[F]=ee)}function ae(F){J.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),J.copy(F))}function de(F){oe.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),oe.copy(F))}function j(F,ee){let K=l.get(ee);K===void 0&&(K=new WeakMap,l.set(ee,K));let he=K.get(F);he===void 0&&(he=s.getUniformBlockIndex(ee,F.name),s.uniformBlockBinding(ee,he,he),K.set(F,he))}function $(F,ee,K){const re=l.get(ee).get(F);c[re]!==K&&(s.bindBufferBase(s.UNIFORM_BUFFER,re,K),c[re]=K)}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},A={},W=null,Z={},h={},c={},d=new WeakMap,p=[],g=null,f=!1,m=null,v=null,S=null,x=null,y=null,C=null,w=null,E=new ke(0,0,0),P=0,I=!1,D=null,G=null,R=null,T=null,U=null,J.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ae,disable:Ue,bindFramebuffer:ft,drawBuffers:Fe,useProgram:et,setBlending:Dt,setMaterial:_t,setFlipSided:zt,setCullFace:ut,setLineWidth:En,setPolygonOffset:yt,setScissorTest:en,activeTexture:tn,bindTexture:nn,unbindTexture:H,compressedTexImage2D:sn,compressedTexImage3D:lt,texImage2D:_,texImage3D:z,pixelStorei:ne,getParameter:ie,updateUBOMapping:j,uniformBlockBinding:$,texStorage2D:Le,texStorage3D:b,texSubImage2D:ht,texSubImage3D:pe,compressedTexSubImage2D:Et,compressedTexSubImage3D:De,scissor:ae,viewport:de,reset:le}}function Rg(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,u=new WeakMap,A=new Set;let h;const d=new WeakMap,p=new Set,g=new FinalizationRegistry(b=>p.delete(b));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,_){return f?new OffscreenCanvas(b,_):Or("canvas")}function v(b,_,z){let ie=1;const ne=Le(b);if((ne.width>z||ne.height>z)&&(ie=z/Math.max(ne.width,ne.height)),ie<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const ae=Math.floor(ie*ne.width),de=Math.floor(ie*ne.height);h===void 0&&(h=m(ae,de));const j=_?m(ae,de):h;return j.width=ae,j.height=de,j.getContext("2d").drawImage(b,0,0,ae,de),Pe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ae+"x"+de+")."),j}else return"data"in b&&Pe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),b;return b}function S(b){return b.generateMipmaps}function x(b){s.generateMipmap(b)}function y(b){return b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?s.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(b,_,z,ie,ne,ae=!1){if(b!==null){if(s[b]!==void 0)return s[b];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let de;ie&&(de=e.get("EXT_texture_norm16"),de||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=_;if(_===s.RED&&(z===s.FLOAT&&(j=s.R32F),z===s.HALF_FLOAT&&(j=s.R16F),z===s.UNSIGNED_BYTE&&(j=s.R8),z===s.UNSIGNED_SHORT&&de&&(j=de.R16_EXT),z===s.SHORT&&de&&(j=de.R16_SNORM_EXT)),_===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(j=s.R8UI),z===s.UNSIGNED_SHORT&&(j=s.R16UI),z===s.UNSIGNED_INT&&(j=s.R32UI),z===s.BYTE&&(j=s.R8I),z===s.SHORT&&(j=s.R16I),z===s.INT&&(j=s.R32I)),_===s.RG&&(z===s.FLOAT&&(j=s.RG32F),z===s.HALF_FLOAT&&(j=s.RG16F),z===s.UNSIGNED_BYTE&&(j=s.RG8),z===s.UNSIGNED_SHORT&&de&&(j=de.RG16_EXT),z===s.SHORT&&de&&(j=de.RG16_SNORM_EXT)),_===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(j=s.RG8UI),z===s.UNSIGNED_SHORT&&(j=s.RG16UI),z===s.UNSIGNED_INT&&(j=s.RG32UI),z===s.BYTE&&(j=s.RG8I),z===s.SHORT&&(j=s.RG16I),z===s.INT&&(j=s.RG32I)),_===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(j=s.RGB8UI),z===s.UNSIGNED_SHORT&&(j=s.RGB16UI),z===s.UNSIGNED_INT&&(j=s.RGB32UI),z===s.BYTE&&(j=s.RGB8I),z===s.SHORT&&(j=s.RGB16I),z===s.INT&&(j=s.RGB32I)),_===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),z===s.UNSIGNED_INT&&(j=s.RGBA32UI),z===s.BYTE&&(j=s.RGBA8I),z===s.SHORT&&(j=s.RGBA16I),z===s.INT&&(j=s.RGBA32I)),_===s.RGB&&(z===s.UNSIGNED_SHORT&&de&&(j=de.RGB16_EXT),z===s.SHORT&&de&&(j=de.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),_===s.RGBA){const $=ae?Qr:Xe.getTransfer(ne);z===s.FLOAT&&(j=s.RGBA32F),z===s.HALF_FLOAT&&(j=s.RGBA16F),z===s.UNSIGNED_BYTE&&(j=$===nt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&de&&(j=de.RGBA16_EXT),z===s.SHORT&&de&&(j=de.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function w(b,_){let z;return b?_===null||_===Pn||_===os?z=s.DEPTH24_STENCIL8:_===cn?z=s.DEPTH32F_STENCIL8:_===Us&&(z=s.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Pn||_===os?z=s.DEPTH_COMPONENT24:_===cn?z=s.DEPTH_COMPONENT32F:_===Us&&(z=s.DEPTH_COMPONENT16),z}function E(b,_){return S(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ft&&b.minFilter!==Xt?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function P(b){const _=new WeakRef(b);n.get(b).__ref=_,p.add(_),g.register(b,_,_)}function I(b){const _=n.get(b).__ref;_!==void 0&&(p.delete(_),g.unregister(_))}function D(b){R(b.target)}function G(b){T(b.target)}function R(b){b.removeEventListener("dispose",D),I(b),L(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&A.delete(b)}function T(b){b.removeEventListener("dispose",G),I(b),q(b)}function U(){for(const b of p){const _=b.deref();_!==void 0&&(_.isRenderTarget===!0?T(_):R(_))}p.clear(),A.clear()}function L(b){const _=n.get(b);if(_.__webglInit===void 0)return;const z=b.source,ie=d.get(z);if(ie){const ne=ie[_.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&Q(b),Object.keys(ie).length===0&&d.delete(z)}n.remove(b)}function Q(b){const _=n.get(b);s.deleteTexture(_.__webglTexture);const z=b.source,ie=d.get(z);delete ie[_.__cacheKey],o.memory.textures--}function q(b){const _=n.get(b);_.__depthDisposeCallback&&_.__depthDisposeCallback();const z=b.depthTexture;if(z&&z.renderTarget===b&&R(z),b.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(_.__webglFramebuffer[ne]))for(let ae=0;ae<_.__webglFramebuffer[ne].length;ae++)s.deleteFramebuffer(_.__webglFramebuffer[ne][ae]);else s.deleteFramebuffer(_.__webglFramebuffer[ne]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[ne])}else{if(Array.isArray(_.__webglFramebuffer))for(let ne=0;ne<_.__webglFramebuffer.length;ne++)s.deleteFramebuffer(_.__webglFramebuffer[ne]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ne=0;ne<_.__webglColorRenderbuffer.length;ne++)_.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[ne]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const ie=b.textures;for(let ne=0,ae=ie.length;ne<ae;ne++){const de=n.get(ie[ne]);de.__webglTexture&&(s.deleteTexture(de.__webglTexture),o.memory.textures--),n.remove(ie[ne])}n.remove(b)}let O=0;function W(){O=0}function Z(){return O}function te(b){O=b}function Be(){const b=O;return b>=i.maxTextures&&Pe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,b}function J(b){const _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.mipmapsAutoUpdate),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function oe(b,_){const z=n.get(b);if(b.isVideoTexture&&Et(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&z.__version!==b.version){const ie=b.image;if(ie===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(z,b,_);return}}else b.isExternalTexture&&(z.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+_)}function xe(b,_){const z=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){_t(z,b,_);return}else b.isExternalTexture&&(z.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+_)}function Te(b,_){const z=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){_t(z,b,_);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+_)}function Ae(b,_){const z=n.get(b);if(b.version>0&&z.__version!==b.version){zt(z,b,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+_)}const Ue={[Wo]:s.REPEAT,[Xn]:s.CLAMP_TO_EDGE,[Yo]:s.MIRRORED_REPEAT},ft={[Ft]:s.NEAREST,[Lu]:s.NEAREST_MIPMAP_NEAREST,[qs]:s.NEAREST_MIPMAP_LINEAR,[Xt]:s.LINEAR,[$r]:s.LINEAR_MIPMAP_NEAREST,[li]:s.LINEAR_MIPMAP_LINEAR},Fe={[Gu]:s.NEVER,[dh]:s.ALWAYS,[Hu]:s.LESS,[hh]:s.LEQUAL,[ku]:s.EQUAL,[uh]:s.GEQUAL,[zu]:s.GREATER,[Vu]:s.NOTEQUAL};function et(b,_){if(_.type===cn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Xt||_.magFilter===$r||_.magFilter===qs||_.magFilter===li||_.minFilter===Xt||_.minFilter===$r||_.minFilter===qs||_.minFilter===li)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(b,s.TEXTURE_WRAP_S,Ue[_.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,Ue[_.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,Ue[_.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,ft[_.magFilter]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,ft[_.minFilter]),_.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,Fe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ft||_.minFilter!==qs&&_.minFilter!==li||_.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(b,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function st(b,_){let z=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",D),P(_));const ie=_.source;let ne=d.get(ie);ne===void 0&&(ne={},d.set(ie,ne));const ae=J(_);if(ae!==b.__cacheKey){ne[ae]===void 0&&(ne[ae]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ne[ae].usedTimes++;const de=ne[b.__cacheKey];de!==void 0&&(ne[b.__cacheKey].usedTimes--,de.usedTimes===0&&Q(_)),b.__cacheKey=ae,b.__webglTexture=ne[ae].texture}return z}function ze(b,_,z){return Math.floor(Math.floor(b/z)/_)}function Dt(b,_,z,ie){const ae=b.updateRanges;if(ae.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,z,ie,_.data);else{ae.sort((F,ee)=>F.start-ee.start);let de=0;for(let F=1;F<ae.length;F++){const ee=ae[de],K=ae[F],he=ee.start+ee.count,re=ze(K.start,_.width,4),ce=ze(ee.start,_.width,4);K.start<=he+1&&re===ce&&ze(K.start+K.count-1,_.width,4)===re?ee.count=Math.max(ee.count,K.start+K.count-ee.start):(++de,ae[de]=K)}ae.length=de+1;const j=t.getParameter(s.UNPACK_ROW_LENGTH),$=t.getParameter(s.UNPACK_SKIP_PIXELS),le=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let F=0,ee=ae.length;F<ee;F++){const K=ae[F],he=Math.floor(K.start/4),re=Math.ceil(K.count/4),ce=he%_.width,Ie=Math.floor(he/_.width),Ge=re,se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(s.TEXTURE_2D,0,ce,Ie,Ge,se,z,ie,_.data)}b.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,j),t.pixelStorei(s.UNPACK_SKIP_PIXELS,$),t.pixelStorei(s.UNPACK_SKIP_ROWS,le)}}function _t(b,_,z){let ie=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ie=s.TEXTURE_3D);const ne=st(b,_),ae=_.source;t.bindTexture(ie,b.__webglTexture,s.TEXTURE0+z);const de=n.get(ae);if(ae.version!==de.__version||ne===!0){if(t.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const se=Xe.getPrimaries(Xe.workingColorSpace),Re=_.colorSpace===ci?null:Xe.getPrimaries(_.colorSpace),Oe=_.colorSpace===ci||se===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment);let $=v(_.image,!1,i.maxTextureSize);$=De(_,$);const le=r.convert(_.format,_.colorSpace),F=r.convert(_.type);let ee=C(_.internalFormat,le,F,_.normalized,_.colorSpace,_.isVideoTexture);et(ie,_);let K;const he=_.mipmaps,re=_.isVideoTexture!==!0,ce=de.__version===void 0||ne===!0,Ie=ae.dataReady,Ge=E(_,$);if(_.isDepthTexture)ee=w(_.format===hi,_.type),ce&&(re?t.texStorage2D(s.TEXTURE_2D,1,ee,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,ee,$.width,$.height,0,le,F,null));else if(_.isDataTexture)if(he.length>0){re&&ce&&t.texStorage2D(s.TEXTURE_2D,Ge,ee,he[0].width,he[0].height);for(let se=0,Re=he.length;se<Re;se++)K=he[se],re?Ie&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,K.width,K.height,le,F,K.data):t.texImage2D(s.TEXTURE_2D,se,ee,K.width,K.height,0,le,F,K.data);_.generateMipmaps=!1}else re?(ce&&t.texStorage2D(s.TEXTURE_2D,Ge,ee,$.width,$.height),Ie&&Dt(_,$,le,F)):t.texImage2D(s.TEXTURE_2D,0,ee,$.width,$.height,0,le,F,$.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){re&&ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,ee,he[0].width,he[0].height,$.depth);for(let se=0,Re=he.length;se<Re;se++)if(K=he[se],_.format!==vn)if(le!==null)if(re){if(Ie)if(_.layerUpdates.size>0){const Oe=Kc(K.width,K.height,_.format,_.type);for(const me of _.layerUpdates){const tt=K.data.subarray(me*Oe/K.data.BYTES_PER_ELEMENT,(me+1)*Oe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,me,K.width,K.height,1,le,tt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,$.depth,le,K.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,ee,K.width,K.height,$.depth,0,K.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,$.depth,le,F,K.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,ee,K.width,K.height,$.depth,0,le,F,K.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{re&&ce&&t.texStorage2D(s.TEXTURE_2D,Ge,ee,he[0].width,he[0].height);for(let se=0,Re=he.length;se<Re;se++)K=he[se],_.format!==vn?le!==null?re?Ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,K.width,K.height,le,K.data):t.compressedTexImage2D(s.TEXTURE_2D,se,ee,K.width,K.height,0,K.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Ie&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,K.width,K.height,le,F,K.data):t.texImage2D(s.TEXTURE_2D,se,ee,K.width,K.height,0,le,F,K.data)}else if(_.isDataArrayTexture)if(re){if(ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,ee,$.width,$.height,$.depth),Ie)if(_.layerUpdates.size>0){const se=Kc($.width,$.height,_.format,_.type);for(const Re of _.layerUpdates){const Oe=$.data.subarray(Re*se/$.data.BYTES_PER_ELEMENT,(Re+1)*se/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Re,$.width,$.height,1,le,F,Oe)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,le,F,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ee,$.width,$.height,$.depth,0,le,F,$.data);else if(_.isData3DTexture)re?(ce&&t.texStorage3D(s.TEXTURE_3D,Ge,ee,$.width,$.height,$.depth),Ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,le,F,$.data)):t.texImage3D(s.TEXTURE_3D,0,ee,$.width,$.height,$.depth,0,le,F,$.data);else if(_.isFramebufferTexture){if(ce)if(re)t.texStorage2D(s.TEXTURE_2D,Ge,ee,$.width,$.height);else{let se=$.width,Re=$.height;for(let Oe=0;Oe<Ge;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,ee,se,Re,0,le,F,null),se>>=1,Re>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in s){const se=s.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),$.parentNode!==se){se.appendChild($),A.add(_),se.onpaint=Re=>{const Oe=Re.changedElements;for(const me of A)Oe.includes(me.image)&&(me.needsUpdate=!0)},se.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,$);else{const Oe=s.RGBA,me=s.RGBA,tt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Oe,me,tt,$)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(re&&ce){const se=Le(he[0]);t.texStorage2D(s.TEXTURE_2D,Ge,ee,se.width,se.height)}for(let se=0,Re=he.length;se<Re;se++)K=he[se],re?Ie&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,le,F,K):t.texImage2D(s.TEXTURE_2D,se,ee,le,F,K);_.generateMipmaps=!1}else if(re){if(ce){const se=Le($);t.texStorage2D(s.TEXTURE_2D,Ge,ee,se.width,se.height)}Ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le,F,$)}else t.texImage2D(s.TEXTURE_2D,0,ee,le,F,$);S(_)&&_.mipmapsAutoUpdate===!0&&x(ie),de.__version=ae.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function zt(b,_,z){if(_.image.length!==6)return;const ie=st(b,_),ne=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+z);const ae=n.get(ne);if(ne.version!==ae.__version||ie===!0){t.activeTexture(s.TEXTURE0+z);const de=Xe.getPrimaries(Xe.workingColorSpace),j=_.colorSpace===ci?null:Xe.getPrimaries(_.colorSpace),$=_.colorSpace===ci||de===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const le=_.isCompressedTexture||_.image[0].isCompressedTexture,F=_.image[0]&&_.image[0].isDataTexture,ee=[];for(let me=0;me<6;me++)!le&&!F?ee[me]=v(_.image[me],!0,i.maxCubemapSize):ee[me]=F?_.image[me].image:_.image[me],ee[me]=De(_,ee[me]);const K=ee[0],he=r.convert(_.format,_.colorSpace),re=r.convert(_.type);let ce=C(_.internalFormat,he,re,_.normalized,_.colorSpace);const Ie=_.isVideoTexture!==!0,Ge=ae.__version===void 0||ie===!0,se=ne.dataReady;let Re=E(_,K);et(s.TEXTURE_CUBE_MAP,_);let Oe;if(_.isDepthTexture){if(ce=w(_.format===hi,_.type),Ge)if(Ie)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ce,K.width,K.height);else for(let me=0;me<6;me++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ce,K.width,K.height,0,he,re,null)}else if(le){Ie&&Ge&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Re,ce,K.width,K.height);for(let me=0;me<6;me++){Oe=ee[me].mipmaps;for(let tt=0;tt<Oe.length;tt++){const bt=Oe[tt];_.format!==vn?he!==null?Ie?se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,tt,0,0,bt.width,bt.height,he,bt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,tt,ce,bt.width,bt.height,0,bt.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,tt,0,0,bt.width,bt.height,he,re,bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,tt,ce,bt.width,bt.height,0,he,re,bt.data)}}}else{if(Oe=_.mipmaps,Ie&&Ge){Oe.length>0&&Re++;const me=Le(ee[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Re,ce,me.width,me.height)}for(let me=0;me<6;me++)if(F){Ie?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ee[me].width,ee[me].height,he,re,ee[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ce,ee[me].width,ee[me].height,0,he,re,ee[me].data);for(let tt=0;tt<Oe.length;tt++){const jn=Oe[tt].image[me].image;Ie?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,tt+1,0,0,jn.width,jn.height,he,re,jn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,tt+1,ce,jn.width,jn.height,0,he,re,jn.data)}}else{Ie?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,he,re,ee[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ce,he,re,ee[me]);for(let tt=0;tt<Oe.length;tt++){const bt=Oe[tt];Ie?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,tt+1,0,0,he,re,bt.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,tt+1,ce,he,re,bt.image[me])}}}S(_)&&_.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),ae.__version=ne.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function ut(b,_,z,ie,ne,ae){const de=r.convert(z.format,z.colorSpace),j=r.convert(z.type),$=C(z.internalFormat,de,j,z.normalized,z.colorSpace),le=n.get(_),F=n.get(z);if(F.__renderTarget=_,!le.__hasExternalTextures){const ee=Math.max(1,_.width>>ae),K=Math.max(1,_.height>>ae);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,ae,$,ee,K,_.depth,0,de,j,null):t.texImage2D(ne,ae,$,ee,K,0,de,j,null)}t.bindFramebuffer(s.FRAMEBUFFER,b),pe(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,ne,F.__webglTexture,0,ht(_)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,ne,F.__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function En(b,_,z){if(s.bindRenderbuffer(s.RENDERBUFFER,b),_.depthBuffer){const ie=_.depthTexture,ne=ie&&ie.isDepthTexture?ie.type:null,ae=w(_.stencilBuffer,ne),de=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pe(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht(_),ae,_.width,_.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht(_),ae,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,ae,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,b)}else{const ie=_.textures;for(let ne=0;ne<ie.length;ne++){const ae=ie[ne],de=r.convert(ae.format,ae.colorSpace),j=r.convert(ae.type),$=C(ae.internalFormat,de,j,ae.normalized,ae.colorSpace);pe(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht(_),$,_.width,_.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht(_),$,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,$,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function yt(b,_,z){const ie=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(_.depthTexture);ne.__renderTarget=_;const ae=ie?_.depthTexture.image[0]:_.depthTexture.image;(!ne.__webglTexture||ae.width!==_.width||ae.height!==_.height)&&(ae.width=_.width,ae.height=_.height,_.depthTexture.needsUpdate=!0),ie?Ae(_.depthTexture,0):oe(_.depthTexture,0);const de=ne.__webglTexture,j=ht(_),$=ie?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,le=_.depthTexture.format===hi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(_.depthTexture.format===di)pe(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,$,de,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,le,$,de,0);else if(_.depthTexture.format===hi)pe(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,$,de,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,le,$,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function en(b){const _=n.get(b),z=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){const ie=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ie){const ne=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ie.removeEventListener("dispose",ne)};ie.addEventListener("dispose",ne),_.__depthDisposeCallback=ne}_.__boundDepthTexture=ie}if(b.depthTexture&&!_.__autoAllocateDepthBuffer)if(z)for(let ie=0;ie<6;ie++)yt(_.__webglFramebuffer[ie],b,ie);else b.texture.mipmaps.length>0?yt(_.__webglFramebuffer[0],b,0):yt(_.__webglFramebuffer,b,0);else if(z){_.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[ie]),_.__webglDepthbuffer[ie]===void 0)_.__webglDepthbuffer[ie]=s.createRenderbuffer(),En(_.__webglDepthbuffer[ie],b,!1);else{const ne=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=_.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,ae)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),En(_.__webglDepthbuffer,b,!1);else{const ne=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,ae)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function tn(b,_,z){const ie=n.get(b);_!==void 0&&ut(ie.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&en(b)}function nn(b){const _=b.texture,z=n.get(b),ie=n.get(_);b.addEventListener("dispose",G),P(b);const ne=b.textures,ae=b.isWebGLCubeRenderTarget===!0,de=ne.length>1;if(de||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=_.version,o.memory.textures++),ae){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(_.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let $=0;$<_.mipmaps.length;$++)z.__webglFramebuffer[j][$]=s.createFramebuffer()}else z.__webglFramebuffer[j]=s.createFramebuffer()}else{if(_.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<_.mipmaps.length;j++)z.__webglFramebuffer[j]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(de)for(let j=0,$=ne.length;j<$;j++){const le=n.get(ne[j]);le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture(),o.memory.textures++)}if(b.samples>0&&pe(b)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){const $=ne[j];z.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[j]);const le=r.convert($.format,$.colorSpace),F=r.convert($.type),ee=C($.internalFormat,le,F,$.normalized,$.colorSpace,b.isXRRenderTarget===!0),K=ht(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,ee,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,z.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),En(z.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),et(s.TEXTURE_CUBE_MAP,_);for(let j=0;j<6;j++)if(_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)ut(z.__webglFramebuffer[j][$],b,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else ut(z.__webglFramebuffer[j],b,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(_)?x(s.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(de){for(let j=0,$=ne.length;j<$;j++){const le=ne[j],F=n.get(le);let ee=s.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ee=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,F.__webglTexture),et(ee,le),ut(z.__webglFramebuffer,b,le,s.COLOR_ATTACHMENT0+j,ee,0),S(le)&&x(ee)}t.unbindTexture()}else{let j=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(j=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(j,ie.__webglTexture),et(j,_),_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)ut(z.__webglFramebuffer[$],b,_,s.COLOR_ATTACHMENT0,j,$);else ut(z.__webglFramebuffer,b,_,s.COLOR_ATTACHMENT0,j,0);S(_)?x(j):_.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&en(b)}function H(b){const _=b.textures;for(let z=0,ie=_.length;z<ie;z++){const ne=_[z];if(S(ne)&&ne.mipmapsAutoUpdate===!0){const ae=y(b),de=n.get(ne).__webglTexture;t.bindTexture(ae,de),x(ae),t.unbindTexture()}}}const sn=[];function lt(b){if(b.samples>0){if(pe(b)===!1){const _=b.textures,z=b.width,ie=b.height;let ne=s.COLOR_BUFFER_BIT;const ae=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=n.get(b),j=_.length>1;if(j)for(let le=0;le<_.length;le++)t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let le=0;le<_.length;le++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,de.__webglColorRenderbuffer[le]);const F=n.get(_[le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,z,ie,0,0,z,ie,ne,s.NEAREST),c===!0&&(sn.length=0,sn.push(s.COLOR_ATTACHMENT0+le),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&sn.push(ae),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,sn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let le=0;le<_.length;le++){t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,de.__webglColorRenderbuffer[le]);const F=n.get(_[le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,F,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){const _=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function ht(b){return Math.min(i.maxSamples,b.samples)}function pe(b){const _=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Et(b){const _=o.render.frame;u.get(b)!==_&&(u.set(b,_),b.update())}function De(b,_){const z=b.colorSpace,ie=b.format,ne=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||z!==Nr&&z!==ci&&(Xe.getTransfer(z)===nt?(ie!==vn||ne!==Zt)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",z)),_}function Le(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=Be,this.resetTextureUnits=W,this.getTextureUnits=Z,this.setTextureUnits=te,this.setTexture2D=oe,this.setTexture2DArray=xe,this.setTexture3D=Te,this.setTextureCube=Ae,this.rebindTextures=tn,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=en,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=pe,this.dispose=U}function Dg(s,e){function t(n,i=ci){let r;const o=Xe.getTransfer(i);if(n===Zt)return s.UNSIGNED_BYTE;if(n===Ua)return s.UNSIGNED_SHORT_4_4_4_4;if(n===La)return s.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return s.BYTE;if(n===rh)return s.SHORT;if(n===Us)return s.UNSIGNED_SHORT;if(n===Fa)return s.INT;if(n===Pn)return s.UNSIGNED_INT;if(n===cn)return s.FLOAT;if(n===Fn)return s.HALF_FLOAT;if(n===ch)return s.ALPHA;if(n===lh)return s.RGB;if(n===vn)return s.RGBA;if(n===di)return s.DEPTH_COMPONENT;if(n===hi)return s.DEPTH_STENCIL;if(n===Na)return s.RED;if(n===Qa)return s.RED_INTEGER;if(n===Ci)return s.RG;if(n===Oa)return s.RG_INTEGER;if(n===Ga)return s.RGBA_INTEGER;if(n===yr||n===br||n===Tr||n===Ir)if(o===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===qo||n===Jo||n===Ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===jo||n===$o||n===ea||n===ta||n===Ur||n===na)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===jo)return o===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ea)return r.COMPRESSED_R11_EAC;if(n===ta)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ur)return r.COMPRESSED_RG11_EAC;if(n===na)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ia||n===sa||n===ra||n===oa||n===aa||n===ca||n===la||n===ha||n===ua||n===da||n===fa||n===pa||n===Aa||n===ma)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ia)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ra)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===aa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ca)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===la)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ha)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ua)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===da)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Aa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ma)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ga||n===va||n===wa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ga)return o===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xa||n===_a||n===Lr||n===Ea)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fg=`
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

}`;class Ug{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ch(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new pi({vertexShader:Pg,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lg extends yi{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,A=null,h=null,d=null,p=null;const g=typeof XRWebGLBinding<"u",f=new Ug,m={},v=t.getContextAttributes();let S=null,x=null;const y=[],C=[],w=new Je;let E=null,P=null;const I=new mn;I.viewport=new it;const D=new mn;D.viewport=new it;const G=[I,D],R=new Xd;let T=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let oe=y[J];return oe===void 0&&(oe=new oo,y[J]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(J){let oe=y[J];return oe===void 0&&(oe=new oo,y[J]=oe),oe.getGripSpace()},this.getHand=function(J){let oe=y[J];return oe===void 0&&(oe=new oo,y[J]=oe),oe.getHandSpace()};function L(J){const oe=C.indexOf(J.inputSource);if(oe===-1)return;const xe=y[oe];xe!==void 0&&(xe.update(J.inputSource,J.frame,l||o),xe.dispatchEvent({type:J.type,data:J.inputSource}))}function Q(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",q);for(let J=0;J<y.length;J++){const oe=C[J];oe!==null&&(C[J]=null,y[J].disconnect(oe))}T=null,U=null,f.reset();for(const J in m)delete m[J];if(e.setRenderTarget(S),d=null,h=null,A=null,i=null,x=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),P!==null){const J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return A===null&&g&&(A=new XRWebGLBinding(i,t)),A},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Te=null,Ae=null;v.depth&&(Ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?hi:di,Te=v.stencil?os:Pn);const Ue={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};A=this.getBinding(),h=A.createProjectionLayer(Ue),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Rn(h.textureWidth,h.textureHeight,{format:vn,type:Zt,depthTexture:new as(h.textureWidth,h.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Rn(d.framebufferWidth,d.framebufferHeight,{format:vn,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function q(J){for(let oe=0;oe<J.removed.length;oe++){const xe=J.removed[oe],Te=C.indexOf(xe);Te>=0&&(C[Te]=null,y[Te].disconnect(xe))}for(let oe=0;oe<J.added.length;oe++){const xe=J.added[oe];let Te=C.indexOf(xe);if(Te===-1){for(let Ue=0;Ue<y.length;Ue++)if(Ue>=C.length){C.push(xe),Te=Ue;break}else if(C[Ue]===null){C[Ue]=xe,Te=Ue;break}if(Te===-1)break}const Ae=y[Te];Ae&&Ae.connect(xe)}}function O(J,oe){oe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(oe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let oe=J.near,xe=J.far;f.texture!==null&&(f.depthNear>0&&(oe=f.depthNear),f.depthFar>0&&(xe=f.depthFar)),R.near=D.near=I.near=oe,R.far=D.far=I.far=xe,(T!==R.near||U!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),T=R.near,U=R.far),R.layers.mask=J.layers.mask|6,I.layers.mask=R.layers.mask&-5,D.layers.mask=R.layers.mask&-3;const Te=J.parent,Ae=R.cameras;O(R,Te);for(let Ue=0;Ue<Ae.length;Ue++)O(Ae[Ue],Te);R.projectionMatrix.copy(I.projectionMatrix),R.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),W(J,R,Te)};function W(J,oe,xe){xe===null?J.matrix.copy(oe.matrixWorld):(J.matrix.copy(xe.matrixWorld),J.matrix.invert(),J.matrix.multiply(oe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ns*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(J){c=J,h!==null&&(h.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(R)},this.getCameraTexture=function(J){return m[J]};let Z=null;function te(J,oe){if(u=oe.getViewerPose(l||o),p=oe,u!==null){const xe=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Te=!1;xe.length!==R.cameras.length&&(R.cameras.length=0,Te=!0);for(let Fe=0;Fe<xe.length;Fe++){const et=xe[Fe];let st=null;if(d!==null)st=d.getViewport(et);else{const Dt=A.getViewSubImage(h,et);st=Dt.viewport,Fe===0&&(e.setRenderTargetTextures(x,Dt.colorTexture,Dt.depthStencilTexture),e.setRenderTarget(x))}let ze=G[Fe];ze===void 0&&(ze=new mn,ze.layers.enable(Fe),ze.viewport=new it,G[Fe]=ze),ze.matrix.fromArray(et.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(et.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(st.x,st.y,st.width,st.height),Fe===0&&(R.matrix.copy(ze.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Te===!0&&R.cameras.push(ze)}const Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){A=n.getBinding();const Fe=A.getDepthInformation(xe[0]);Fe&&Fe.isValid&&Fe.texture&&f.init(Fe,i.renderState)}if(Ae&&Ae.includes("camera-access")&&g){e.state.unbindTexture(),A=n.getBinding();for(let Fe=0;Fe<xe.length;Fe++){const et=xe[Fe].camera;if(et){let st=m[et];st||(st=new Ch,m[et]=st);const ze=A.getCameraImage(et);st.sourceTexture=ze}}}}for(let xe=0;xe<y.length;xe++){const Te=C[xe],Ae=y[xe];Te!==null&&Ae!==void 0&&Ae.update(Te,oe,l||o)}Z&&Z(J,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}const Be=new Dh;Be.setAnimationLoop(te),this.setAnimationLoop=function(J){Z=J},this.dispose=function(){}}}const Ng=new qe,kh=new Ne;kh.set(-1,0,0,0,1,0,0,0,1);function Qg(s,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,yh(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,v,S,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),A(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),h(f,m),m.isMeshPhysicalMaterial&&d(f,m,x)):m.isMeshMatcapMaterial?(r(f,m),p(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),g(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?c(f,m,v,S):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===qt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===qt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const v=e.get(m),S=v.envMap,x=v.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(kh),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,v,S){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=S*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function A(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function h(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function d(f,m,v){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,m){m.matcap&&(f.matcap.value=m.matcap)}function g(f,m){const v=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Og(s,e,t,n){let i={},r={};function o(v,S){const x=S.program;n.uniformBlockBinding(v,x,i[v.id])}function a(v,S){let x=i[v.id];x===void 0&&(p(v),x=c(v),i[v.id]=x,v.addEventListener("dispose",f));const y=S.program;n.updateUBOMapping(v,y);const C=e.render.frame;r[v.id]!==C&&(l(v),r[v.id]=C)}function c(v){const S=s.createBuffer(),x=v.__size,y=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,x,y),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function l(v){const S=i[v.id],x=v.uniforms,y=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let C=0,w=x.length;C<w;C++){const E=x[C];if(Array.isArray(E))for(let P=0,I=E.length;P<I;P++)u(E[P],C,P,y);else u(E,C,0,y)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,S,x,y){if(h(v,S,x,y)===!0){const C=v.__offset,w=v.value;if(Array.isArray(w)){let E=0;for(let P=0;P<w.length;P++){const I=w[P],D=g(I,!0);A(I,v.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else A(w,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,C,v.__data)}}function A(v,S,x){typeof v=="number"||typeof v=="boolean"?S[x]=v:v.isMatrix3?(S[x]=v.elements[0],S[x+1]=v.elements[1],S[x+2]=v.elements[2],S[x+3]=0,S[x+4]=v.elements[3],S[x+5]=v.elements[4],S[x+6]=v.elements[5],S[x+7]=0,S[x+8]=v.elements[6],S[x+9]=v.elements[7],S[x+10]=v.elements[8],S[x+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-x),x):v.toArray(S,x)}function h(v,S,x,y){const C=v.value,w=S+"_"+x;if(Array.isArray(C)){y[w]===void 0&&(y[w]=[]);const E=y[w];let P=!1;for(let I=0;I<C.length;I++)d(C[I],E,I)===!0&&(P=!0);return P}return d(C,y,w)}function d(v,S,x){if(S[x]===void 0)return typeof v=="number"||typeof v=="boolean"?S[x]=v:ArrayBuffer.isView(v)?S[x]=v.slice():S[x]=v.clone(),!0;{const y=S[x];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return S[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(y.equals(v)===!1)return y.copy(v),!0}}return!1}function p(v){const S=v.uniforms;let x=0;const y=16;for(let w=0,E=S.length;w<E;w++){const P=Array.isArray(S[w])?S[w]:[S[w]];for(let I=0,D=P.length;I<D;I++){const G=P[I],R=Array.isArray(G.value)?G.value:[G.value],T=Array.isArray(S[w])||Array.isArray(G.value);let U=x;for(let Q=0,q=R.length;Q<q;Q++){const O=R[Q],W=g(O,T),Z=x%y,te=Z%W.boundary,Be=Z+te;x+=te,Be!==0&&y-Be<W.storage&&(x+=y-Be),Q===0&&(U=x),x+=W.storage}const L=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new L((x-U)/Float32Array.BYTES_PER_ELEMENT),G.__offset=U}}const C=x%y;return C>0&&(x+=y-C),v.__size=x,v.__cache={},this}function g(v,S){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function f(v){const S=v.target;S.removeEventListener("dispose",f),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function m(){for(const v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:m}}const Gg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bn=null;function Hg(){return Bn===null&&(Bn=new Ya(Gg,16,16,Ci,Fn),Bn.name="DFG_LUT",Bn.minFilter=Xt,Bn.magFilter=Xt,Bn.wrapS=Xn,Bn.wrapT=Xn,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}class kg{constructor(e={}){const{canvas:t=Xu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:A=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Zt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=d,f=new Set([Ga,Oa,Qa]),m=new Set([Zt,Pn,Us,os,Ua,La]),v=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let y=null,C=null;const w=[],E=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let D=!1,G=null,R=null,T=null,U=null;this._outputColorSpace=on;let L=0,Q=0,q=null,O=-1,W=null;const Z=new it,te=new it;let Be=null;const J=new ke(0);let oe=0,xe=t.width,Te=t.height,Ae=1,Ue=null,ft=null;const Fe=new it(0,0,xe,Te),et=new it(0,0,xe,Te);let st=!1;const ze=new Qs,Dt=new Xa;let _t=!1,zt=!1;const ut=new qe,En=new X,yt=new it,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tn=!1;function nn(){return q===null?Ae:1}let H=n;function sn(B,N){return t.getContext(B,N)}let lt,ht,pe,Et,De,Le,b,_,z,ie,ne,ae,de,j,$,le,F,ee,K,he,re,ce,Ie;try{const B={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:A};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Da}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",me,!1),H===null){const N="webgl2";if(H=sn(N,B),H===null)throw sn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(B){throw t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),$e("WebGLRenderer: "+B.message),B}function Ge(){lt=new WA(H),lt.init(),re=new Dg(H,lt),ht=new FA(H,lt,e,re),pe=new Ig(H,lt),ht.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),R=H.createFramebuffer(),T=H.createFramebuffer(),U=H.createFramebuffer(),Et=new qA(H),De=new mg,Le=new Rg(H,lt,pe,De,ht,re,Et),b=new VA(I),_=new Jd(H),ce=new DA(H,_),z=new YA(H,_,Et,ce),ie=new KA(H,z,_,ce,Et),ee=new JA(H,ht,Le),$=new UA(De),ne=new Ag(I,b,lt,ht,ce,$),ae=new Qg(I,De),de=new vg,j=new Bg(lt),F=new RA(I,b,pe,ie,p,c),le=new Tg(I,ie,ht),Ie=new Og(H,Et,ht,pe),K=new PA(H,lt,Et),he=new XA(H,lt,Et),Et.programs=ne.programs,I.capabilities=ht,I.extensions=lt,I.properties=De,I.renderLists=de,I.shadowMap=le,I.state=pe,I.info=Et}g!==Zt&&(P=new jA(g,t.width,t.height,a,i,r));const se=new Lg(I,H);this.xr=se,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const B=lt.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){const B=lt.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(B){B!==void 0&&(Ae=B,this.setSize(xe,Te,!1))},this.getSize=function(B){return B.set(xe,Te)},this.setSize=function(B,N,Y=!0){if(se.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=B,Te=N,t.width=Math.floor(B*Ae),t.height=Math.floor(N*Ae),Y===!0&&(t.style.width=B+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,B,N)},this.getDrawingBufferSize=function(B){return B.set(xe*Ae,Te*Ae).floor()},this.setDrawingBufferSize=function(B,N,Y){xe=B,Te=N,Ae=Y,t.width=Math.floor(B*Y),t.height=Math.floor(N*Y),this.setViewport(0,0,B,N)},this.setEffects=function(B){if(g===Zt){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let N=0;N<B.length;N++)if(B[N].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(Z)},this.getViewport=function(B){return B.copy(Fe)},this.setViewport=function(B,N,Y,k){B.isVector4?Fe.set(B.x,B.y,B.z,B.w):Fe.set(B,N,Y,k),pe.viewport(Z.copy(Fe).multiplyScalar(nn()).round())},this.getScissor=function(B){return B.copy(et)},this.setScissor=function(B,N,Y,k){B.isVector4?et.set(B.x,B.y,B.z,B.w):et.set(B,N,Y,k),pe.scissor(te.copy(et).multiplyScalar(nn()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(B){pe.setScissorTest(st=B)},this.setOpaqueSort=function(B){Ue=B},this.setTransparentSort=function(B){ft=B},this.getClearColor=function(B){return B.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(B=!0,N=!0,Y=!0){let k=0;if(B){let V=!1;if(q!==null){const fe=q.texture.format;V=f.has(fe)}if(V){const fe=q.texture.type,Ee=m.has(fe),ue=F.getClearColor(),we=F.getClearAlpha(),ye=ue.r,Qe=ue.g,Ve=ue.b;Ee?(v[0]=ye,v[1]=Qe,v[2]=Ve,v[3]=we,H.clearBufferuiv(H.COLOR,0,v)):(S[0]=ye,S[1]=Qe,S[2]=Ve,S[3]=we,H.clearBufferiv(H.COLOR,0,S))}else k|=H.COLOR_BUFFER_BIT}N&&(k|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(k|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&H.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),G=B},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),F.dispose(),de.dispose(),j.dispose(),Le.dispose(),De.dispose(),b.dispose(),ie.dispose(),z.dispose(),ce.dispose(),Ie.dispose(),ne.dispose(),se.dispose(),se.removeEventListener("sessionstart",rc),se.removeEventListener("sessionend",oc),mi.stop()};function Re(B){B.preventDefault(),_c("WebGLRenderer: Context Lost."),D=!0}function Oe(){_c("WebGLRenderer: Context Restored."),D=!1;const B=Et.autoReset,N=le.enabled,Y=le.autoUpdate,k=le.needsUpdate,V=le.type;Ge(),Et.autoReset=B,le.enabled=N,le.autoUpdate=Y,le.needsUpdate=k,le.type=V}function me(B){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function tt(B){const N=B.target;N.removeEventListener("dispose",tt),bt(N)}function bt(B){jn(B),De.remove(B)}function jn(B){const N=De.get(B).programs;N!==void 0&&(N.forEach(function(Y){ne.releaseProgram(Y)}),B.isShaderMaterial&&ne.releaseShaderCache(B))}this.renderBufferDirect=function(B,N,Y,k,V,fe){N===null&&(N=en);const Ee=V.isMesh&&V.matrixWorld.determinantAffine()<0,ue=lu(B,N,Y,k,V);pe.setMaterial(k,Ee);let we=Y.index,ye=1;if(k.wireframe===!0){if(we=z.getWireframeAttribute(Y),we===void 0)return;ye=2}const Qe=Y.drawRange,Ve=Y.attributes.position;let Se=Qe.start*ye,We=(Qe.start+Qe.count)*ye;fe!==null&&(Se=Math.max(Se,fe.start*ye),We=Math.min(We,(fe.start+fe.count)*ye)),we!==null?(Se=Math.max(Se,0),We=Math.min(We,we.count)):Ve!=null&&(Se=Math.max(Se,0),We=Math.min(We,Ve.count));const pt=We-Se;if(pt<0||pt===1/0)return;ce.setup(V,k,ue,Y,we);let ot,rt=K;if(we!==null&&(ot=_.get(we),rt=he,rt.setIndex(ot)),V.isMesh)k.wireframe===!0?(pe.setLineWidth(k.wireframeLinewidth*nn()),rt.setMode(H.LINES)):rt.setMode(H.TRIANGLES);else if(V.isLine){let Ut=k.linewidth;Ut===void 0&&(Ut=1),pe.setLineWidth(Ut*nn()),V.isLineSegments?rt.setMode(H.LINES):V.isLineLoop?rt.setMode(H.LINE_LOOP):rt.setMode(H.LINE_STRIP)}else V.isPoints?rt.setMode(H.POINTS):V.isSprite&&rt.setMode(H.TRIANGLES);if(V.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))rt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ut=V._multiDrawStarts,Ce=V._multiDrawCounts,Gt=V._multiDrawCount,Ze=we?_.get(we).bytesPerElement:1,gi=De.get(k).currentProgram.getUniforms();for(let Lt=0;Lt<Gt;Lt++)gi.setValue(H,"_gl_DrawID",Lt),rt.render(Ut[Lt]/Ze,Ce[Lt])}else if(V.isInstancedMesh)rt.renderInstances(Se,pt,V.count);else if(Y.isInstancedBufferGeometry){const Ut=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ce=Math.min(Y.instanceCount,Ut);rt.renderInstances(Se,pt,Ce)}else rt.render(Se,pt)};function sc(B,N,Y,k){G!==null&&B.isNodeMaterial&&G.setObject(k,B),_t===!0&&$.setState(B,Y,!1),B.transparent===!0&&B.side===Tn&&B.forceSinglePass===!1?(B.side=qt,B.needsUpdate=!0,us(B,N,k),B.side=Si,B.needsUpdate=!0,us(B,N,k),B.side=Tn):us(B,N,k)}this.compile=function(B,N,Y=null){Y===null&&(Y=B),G!==null&&G.renderStart(B,N,Y),C=j.get(Y),C.init(N),E.push(C),Y.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(C.pushLight(V),V.castShadow&&C.pushShadow(V))}),B!==Y&&B.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(C.pushLight(V),V.castShadow&&C.pushShadow(V))}),C.setupLights(),G!==null&&G.updateLights(C.state.lightsArray),zt=this.localClippingEnabled,_t=$.init(this.clippingPlanes,zt),_t===!0&&$.setGlobalState(this.clippingPlanes,N),G!==null&&le.render(C.state.shadowsArray,Y,N);const k=new Set;return B.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const fe=V.material;if(fe)if(Array.isArray(fe))for(let Ee=0;Ee<fe.length;Ee++){const ue=fe[Ee];sc(ue,Y,N,V),k.add(ue)}else sc(fe,Y,N,V),k.add(fe)}),C=E.pop(),G!==null&&G.renderEnd(),k},this.compileAsync=function(B,N,Y=null){const k=this.compile(B,N,Y);return new Promise(V=>{function fe(){if(k.forEach(function(Ee){const we=De.get(Ee).currentProgram;(we===void 0||we.isReady())&&k.delete(Ee)}),k.size===0){V(B);return}setTimeout(fe,10)}lt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Jr=null;function au(B){Jr&&Jr(B)}function rc(){mi.stop()}function oc(){mi.start()}const mi=new Dh;mi.setAnimationLoop(au),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(B){Jr=B,se.setAnimationLoop(B),B===null?mi.stop():mi.start()},se.addEventListener("sessionstart",rc),se.addEventListener("sessionend",oc),this.render=function(B,N){if(N!==void 0&&N.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;G!==null&&G.renderStart(B,N);const Y=se.enabled===!0&&se.isPresenting===!0,k=P!==null&&(q===null||Y)&&P.begin(I,q);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),B.isScene===!0&&B.onBeforeRender(I,B,N,q),C=j.get(B,E.length),C.init(N),C.state.textureUnits=Le.getTextureUnits(),E.push(C),ut.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Dt.setFromArrayCamera(N):ze.setFromProjectionMatrix(ut,wn,N.reversedDepth),zt=this.localClippingEnabled,_t=$.init(this.clippingPlanes,zt),y=de.get(B,w.length),y.init(),w.push(y),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Ee=I.xr.getDepthSensingMesh();Ee!==null&&Kr(Ee,N,-1/0,I.sortObjects)}Kr(B,N,0,I.sortObjects),y.finish(),G!==null&&G.updateLights(C.state.lightsArray),I.sortObjects===!0&&y.sort(Ue,ft),tn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,tn&&F.addToRenderList(y,B),this.info.autoReset===!0&&this.info.reset(),_t===!0&&$.beginShadows();const V=C.state.shadowsArray;if(le.render(V,B,N),_t===!0&&$.endShadows(),(k&&P.hasRenderPass())===!1){const Ee=y.opaque,ue=y.transmissive;if(C.setupLights(),N.isArrayCamera){const we=N.cameras;if(ue.length>0)for(let ye=0,Qe=we.length;ye<Qe;ye++){const Ve=we[ye];cc(Ee,ue,B,Ve)}tn&&F.render(B);for(let ye=0,Qe=we.length;ye<Qe;ye++){const Ve=we[ye];ac(y,B,Ve,Ve.viewport)}}else ue.length>0&&cc(Ee,ue,B,N),tn&&F.render(B),ac(y,B,N)}q!==null&&Q===0&&(Le.updateMultisampleRenderTarget(q),Le.updateRenderTargetMipmap(q)),k&&P.end(I),B.isScene===!0&&B.onAfterRender(I,B,N),ce.resetDefaultState(),O=-1,W=null,E.pop(),E.length>0?(C=E[E.length-1],Le.setTextureUnits(C.state.textureUnits),_t===!0&&$.setGlobalState(I.clippingPlanes,C.state.camera)):C=null,w.pop(),w.length>0?y=w[w.length-1]:y=null,G!==null&&G.renderEnd()};function Kr(B,N,Y,k){if(B.visible===!1)return;if(B.layers.test(N.layers)){if(B.isGroup)Y=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(N);else if(B.isLight)C.pushLight(B),B.castShadow&&C.pushShadow(B);else if(B.isSprite){const Ee=N.isArrayCamera?Dt:ze;if(!B.frustumCulled||B.intersectsFrustum(Ee)){k&&yt.setFromMatrixPosition(B.matrixWorld).applyMatrix4(ut);const ue=ie.update(B),we=B.material;we.visible&&y.push(B,ue,we,Y,yt.z,null,N)}}else if(B.isMesh||B.isLine||B.isPoints){const Ee=N.isArrayCamera?Dt:ze;if(!B.frustumCulled||B.intersectsFrustum(Ee)){const ue=ie.update(B),we=B.material;if(k&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),yt.copy(B.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),yt.copy(ue.boundingSphere.center)),yt.applyMatrix4(B.matrixWorld).applyMatrix4(ut)),Array.isArray(we)){const ye=ue.groups;for(let Qe=0,Ve=ye.length;Qe<Ve;Qe++){const Se=ye[Qe],We=we[Se.materialIndex];We&&We.visible&&y.push(B,ue,We,Y,yt.z,Se,N)}}else we.visible&&y.push(B,ue,we,Y,yt.z,null,N)}}}const fe=B.children;for(let Ee=0,ue=fe.length;Ee<ue;Ee++)Kr(fe[Ee],N,Y,k)}function ac(B,N,Y,k){const{opaque:V,transmissive:fe,transparent:Ee}=B;C.setupLightsView(Y),_t===!0&&$.setGlobalState(I.clippingPlanes,Y),k&&pe.viewport(Z.copy(k)),V.length>0&&Ys(V,N,Y),fe.length>0&&Ys(fe,N,Y),Ee.length>0&&Ys(Ee,N,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function cc(B,N,Y,k){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[k.id]===void 0){const Se=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[k.id]=new Rn(1,1,{generateMipmaps:!0,type:Se?Fn:Zt,minFilter:li,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}const fe=C.state.transmissionRenderTarget[k.id],Ee=k.viewport||Z;fe.setSize(Ee.z*I.transmissionResolutionScale,Ee.w*I.transmissionResolutionScale);const ue=I.getRenderTarget(),we=I.getActiveCubeFace(),ye=I.getActiveMipmapLevel();I.setRenderTarget(fe),I.getClearColor(J),oe=I.getClearAlpha(),oe<1&&I.setClearColor(16777215,.5),I.clear(),tn&&F.render(Y);const Qe=I.toneMapping;I.toneMapping=Jn;const Ve=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),C.setupLightsView(k),_t===!0&&$.setGlobalState(I.clippingPlanes,k),Ys(B,Y,k),Le.updateMultisampleRenderTarget(fe),Le.updateRenderTargetMipmap(fe),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let We=0,pt=N.length;We<pt;We++){const ot=N[We],{object:rt,geometry:Ut,material:Ce,group:Gt}=ot;if(Ce.side===Tn&&rt.layers.test(k.layers)){const Ze=Ce.side;Ce.side=qt,Ce.needsUpdate=!0,lc(rt,Y,k,Ut,Ce,Gt),Ce.side=Ze,Ce.needsUpdate=!0,Se=!0}}Se===!0&&(Le.updateMultisampleRenderTarget(fe),Le.updateRenderTargetMipmap(fe))}I.setRenderTarget(ue,we,ye),I.setClearColor(J,oe),Ve!==void 0&&(k.viewport=Ve),I.toneMapping=Qe}function Ys(B,N,Y){const k=N.isScene===!0?N.overrideMaterial:null;for(let V=0,fe=B.length;V<fe;V++){const Ee=B[V],{object:ue,geometry:we,group:ye}=Ee;let Qe=Ee.material;Qe.allowOverride===!0&&k!==null&&(Qe=k),ue.layers.test(Y.layers)&&lc(ue,N,Y,we,Qe,ye)}}function lc(B,N,Y,k,V,fe){G!==null&&V.isNodeMaterial&&G.setObject(B,V),B.onBeforeRender(I,N,Y,k,V,fe),B.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),V.onBeforeRender(I,N,Y,k,B,fe),V.transparent===!0&&V.side===Tn&&V.forceSinglePass===!1?(V.side=qt,V.needsUpdate=!0,I.renderBufferDirect(Y,N,k,V,B,fe),V.side=Si,V.needsUpdate=!0,I.renderBufferDirect(Y,N,k,V,B,fe),V.side=Tn):I.renderBufferDirect(Y,N,k,V,B,fe),B.onAfterRender(I,N,Y,k,V,fe)}function hc(B){let N=0;for(const Y of B)Y.texture!==null&&N++;return N}function us(B,N,Y){N.isScene!==!0&&(N=en);const k=De.get(B),V=C.state.lights,fe=C.state.shadowsArray,Ee=V.state.version,ue=ne.getParameters(B,V.state,fe,N,Y,C.state.lightProbeGridArray),we=ne.getProgramCacheKey(ue);let ye=k.programs;k.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;const Qe=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;k.envMap=b.get(B.envMap||k.environment,Qe),k.envMapRotation=k.environment!==null&&B.envMap===null?N.environmentRotation:B.envMapRotation,ye===void 0&&(B.addEventListener("dispose",tt),ye=new Map,k.programs=ye,k.programVariants=new Map);let Ve=ye.get(we);if(Ve!==void 0){if(k.currentProgram===Ve&&k.lightsStateVersion===Ee)return dc(B,ue),Ve}else ue.uniforms=ne.getUniforms(B),G!==null&&B.isNodeMaterial&&G.build(B,Y,ue),B.onBeforeCompile(ue,I),Ve=ne.acquireProgram(ue,we),ye.set(we,Ve),k.uniforms=ue.uniforms;const Se=k.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Se.clippingPlanes=$.uniform),dc(B,ue),k.needsLights=uu(B),k.lightsStateVersion=Ee,k.needsLights&&(Se.ambientLightColor.value=V.state.ambient,Se.lightProbe.value=V.state.probe,Se.sunLights.value=V.state.sun,Se.sunLightShadows.value=V.state.sunShadow,Se.directionalLights.value=V.state.directional,Se.directionalLightShadows.value=V.state.directionalShadow,Se.spotLights.value=V.state.spot,Se.spotLightShadows.value=V.state.spotShadow,Se.rectAreaLights.value=V.state.rectArea,Se.ltc_1.value=V.state.rectAreaLTC1,Se.ltc_2.value=V.state.rectAreaLTC2,Se.pointLights.value=V.state.point,Se.pointLightShadows.value=V.state.pointShadow,Se.hemisphereLights.value=V.state.hemi,Se.sunShadowMatrix.value=V.state.sunShadowMatrix,Se.sunShadowCascade.value=V.state.sunShadowCascade,Se.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Se.spotLightMatrix.value=V.state.spotLightMatrix,Se.spotLightMap.value=V.state.spotLightMap,Se.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=hc(C.state.lightProbeGridArray),k.currentProgram=Ve,k.uniformsList=null,Ve}function cu(B,N,Y,k,V){const fe=De.get(B),Ee=fe.currentProgram.id+","+k+","+V;let ue=fe.programVariants.get(Ee);return ue===void 0?(ue=us(B,N,Y),fe.programVariants.set(Ee,ue)):(fe.currentProgram=ue,fe.uniformsList=null,fe.outputColorSpace=k,fe.toneMapping=V),ue}function uc(B){if(B.uniformsList===null){const N=B.currentProgram.getUniforms();B.uniformsList=Dr.seqWithValue(N.seq,B.uniforms)}return B.uniformsList}function dc(B,N){const Y=De.get(B);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function lu(B,N,Y,k,V){N.isScene!==!0&&(N=en),Le.resetTextureUnits();const fe=N.fog,Ee=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,ue=q===null?I.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Xe.workingColorSpace,we=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,ye=b.get(k.envMap||Ee,we),Qe=k.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ve=!!Y.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Se=!!Y.morphAttributes.position,We=!!Y.morphAttributes.normal,pt=!!Y.morphAttributes.color;let ot=Jn;k.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ot=I.toneMapping);const rt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ut=rt!==void 0?rt.length:0,Ce=De.get(k),Gt=C.state.lights;if(_t===!0&&(zt===!0||B!==W)){const dt=B===W&&k.id===O;$.setState(k,B,dt)}let Ze=!1,gi=!1;k.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Gt.state.version||V.isBatchedMesh&&Ce.batching===!1||!V.isBatchedMesh&&Ce.batching===!0||V.isBatchedMesh&&Ce.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ce.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ce.instancing===!1||!V.isInstancedMesh&&Ce.instancing===!0||V.isSkinnedMesh&&Ce.skinning===!1||!V.isSkinnedMesh&&Ce.skinning===!0||V.isInstancedMesh&&Ce.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ce.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ce.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ce.instancingMorph===!1&&V.morphTexture!==null||Ce.envMap!==ye||k.fog===!0&&Ce.fog!==fe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==$.numPlanes||Ce.numIntersection!==$.numIntersection)||Ce.vertexAlphas!==Qe||Ce.vertexTangents!==Ve||Ce.morphTargets!==Se||Ce.morphNormals!==We||Ce.morphColors!==pt||Ce.morphTargetsCount!==Ut||Ce.numLightProbeGrids!==hc(C.state.lightProbeGridArray)?Ze=!0:(Ce.outputColorSpace!==ue||Ce.toneMapping!==ot)&&(gi=!0):(Ze=!0,Ce.__version=k.version);let Lt=Ce.currentProgram;(Ze===!0||gi===!0)&&(Lt=gi===!0?cu(k,N,V,ue,ot):us(k,N,V),G&&k.isNodeMaterial&&G.onUpdateProgram(k,Lt,Ce));let Xs=!1,$n=!1,vi=!1;const Ke=Lt.getUniforms(),Pt=Ce.uniforms;if(pe.useProgram(Lt.program)&&(Xs=!0,$n=!0,vi=!0),k.id!==O&&(O=k.id,$n=!0),Xs||W!==B){pe.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Ke.setValue(H,"projectionMatrix",B.projectionMatrix),Ke.setValue(H,"viewMatrix",B.matrixWorldInverse);const Tt=Ke.map.cameraPosition;Tt!==void 0&&Tt.setValue(H,En.setFromMatrixPosition(B.matrixWorld)),ht.logarithmicDepthBuffer&&Ke.setValue(H,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Ke.setValue(H,"isOrthographic",B.isOrthographicCamera===!0),W!==B&&(W=B,$n=!0,vi=!0)}if(Ce.needsLights&&(Gt.state.sunShadowMap.length>0&&Ke.setValue(H,"sunShadowMap",Gt.state.sunShadowMap,Le),Gt.state.directionalShadowMap.length>0&&Ke.setValue(H,"directionalShadowMap",Gt.state.directionalShadowMap,Le),Gt.state.spotShadowMap.length>0&&Ke.setValue(H,"spotShadowMap",Gt.state.spotShadowMap,Le),Gt.state.pointShadowMap.length>0&&Ke.setValue(H,"pointShadowMap",Gt.state.pointShadowMap,Le)),V.isSkinnedMesh){Ke.setOptional(H,V,"bindMatrix"),Ke.setOptional(H,V,"bindMatrixInverse");const dt=V.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),Ke.setValue(H,"boneTexture",dt.boneTexture,Le))}V.isBatchedMesh&&(Ke.setOptional(H,V,"batchingTexture"),Ke.setValue(H,"batchingTexture",V._matricesTexture,Le),Ke.setOptional(H,V,"batchingIdTexture"),Ke.setValue(H,"batchingIdTexture",V._indirectTexture,Le),Ke.setOptional(H,V,"batchingColorTexture"),V._colorsTexture!==null&&Ke.setValue(H,"batchingColorTexture",V._colorsTexture,Le));const un=Y.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&ee.update(V,Y,Lt),($n||Ce.receiveShadow!==V.receiveShadow)&&(Ce.receiveShadow=V.receiveShadow,Ke.setValue(H,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(Pt.envMapIntensity.value=N.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=Hg()),$n){if(Ke.setValue(H,"toneMappingExposure",I.toneMappingExposure),Ce.needsLights&&hu(Pt,vi),fe&&k.fog===!0&&ae.refreshFogUniforms(Pt,fe),ae.refreshMaterialUniforms(Pt,k,Ae,Te,C.state.transmissionRenderTarget[B.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const dt=x;let Tt=0;for(const Un of C.state.lightProbeGridArray)Un.texture!==null&&(dt.textures[Tt]=Un.texture,dt.min[Tt]=Un.boundingBox.min,dt.max[Tt]=Un.boundingBox.max,dt.resolution[Tt]=Un.resolution,Tt++);for(const Un in dt)dt[Un].length=Tt;Pt.probesSH.value=dt.textures,Pt.probesMin.value=dt.min,Pt.probesMax.value=dt.max,Pt.probesResolution.value=dt.resolution}Dr.upload(H,uc(Ce),Pt,Le)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Dr.upload(H,uc(Ce),Pt,Le),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Ke.setValue(H,"center",V.center),Ke.setValue(H,"modelViewMatrix",V.modelViewMatrix),Ke.setValue(H,"normalMatrix",V.normalMatrix),Ke.setValue(H,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){const dt=k.uniformsGroups;for(let Tt=0,Un=dt.length;Tt<Un;Tt++){const pc=dt[Tt];Ie.update(pc,Lt),Ie.bind(pc,Lt)}}return Lt}function hu(B,N){B.ambientLightColor.needsUpdate=N,B.lightProbe.needsUpdate=N,B.sunLights.needsUpdate=N,B.sunLightShadows.needsUpdate=N,B.directionalLights.needsUpdate=N,B.directionalLightShadows.needsUpdate=N,B.pointLights.needsUpdate=N,B.pointLightShadows.needsUpdate=N,B.spotLights.needsUpdate=N,B.spotLightShadows.needsUpdate=N,B.rectAreaLights.needsUpdate=N,B.hemisphereLights.needsUpdate=N}function uu(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(B,N,Y){const k=De.get(B);k.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),De.get(B.texture).__webglTexture=N,De.get(B.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:Y,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,N){const Y=De.get(B);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(B,N=0,Y=0){q=B,L=N,Q=Y;let k=null,V=!1,fe=!1;if(B){const ue=De.get(B);if(ue.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(H.FRAMEBUFFER,ue.__webglFramebuffer),Z.copy(B.viewport),te.copy(B.scissor),Be=B.scissorTest,pe.viewport(Z),pe.scissor(te),pe.setScissorTest(Be),O=-1;return}else if(ue.__webglFramebuffer===void 0)Le.setupRenderTarget(B);else if(ue.__hasExternalTextures)Le.rebindTextures(B,De.get(B.texture).__webglTexture,De.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){const Qe=B.depthTexture;if(ue.__boundDepthTexture!==Qe){if(Qe!==null&&De.has(Qe)&&(B.width!==Qe.image.width||B.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(B)}}const we=B.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(fe=!0);const ye=De.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(ye[N])?k=ye[N][Y]:k=ye[N],V=!0):B.samples>0&&Le.useMultisampledRTT(B)===!1?k=De.get(B).__webglMultisampledFramebuffer:Array.isArray(ye)?k=ye[Y]:k=ye,Z.copy(B.viewport),te.copy(B.scissor),Be=B.scissorTest}else Z.copy(Fe).multiplyScalar(Ae).floor(),te.copy(et).multiplyScalar(Ae).floor(),Be=st;if(Y!==0&&(k=R),pe.bindFramebuffer(H.FRAMEBUFFER,k)&&pe.drawBuffers(B,k),pe.viewport(Z),pe.scissor(te),pe.setScissorTest(Be),V){const ue=De.get(B.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+N,ue.__webglTexture,Y)}else if(fe){const ue=N;for(let we=0;we<B.textures.length;we++){const ye=De.get(B.textures[we]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+we,ye.__webglTexture,Y,ue)}}else if(B!==null&&Y!==0){const ue=De.get(B.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ue.__webglTexture,Y)}O=-1};function fc(B){const N=De.get(B);return(N.__readFormat!==B.format||N.__readType!==B.type)&&(N.__readFormat=B.format,N.__readType=B.type,N.__formatReadable=ht.textureFormatReadable(B.format),N.__typeReadable=ht.textureTypeReadable(B.type)),N}this.readRenderTargetPixels=function(B,N,Y,k,V,fe,Ee,ue=0){if(!(B&&B.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=De.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ee!==void 0&&(we=we[Ee],Array.isArray(we)&&(we=we[0])),we){pe.bindFramebuffer(H.FRAMEBUFFER,we);try{const ye=B.textures[ue],Qe=ye.format,Ve=ye.type;B.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ue);const Se=fc(ye);if(Se.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=B.width-k&&Y>=0&&Y<=B.height-V&&H.readPixels(N,Y,k,V,re.convert(Qe),re.convert(Ve),fe)}finally{const ye=q!==null?De.get(q).__webglFramebuffer:null;pe.bindFramebuffer(H.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(B,N,Y,k,V,fe,Ee,ue=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=De.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ee!==void 0&&(we=we[Ee],Array.isArray(we)&&(we=we[0])),we)if(N>=0&&N<=B.width-k&&Y>=0&&Y<=B.height-V){pe.bindFramebuffer(H.FRAMEBUFFER,we);const ye=B.textures[ue],Qe=ye.format,Ve=ye.type;B.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ue);const Se=fc(ye);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const We=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,We),H.bufferData(H.PIXEL_PACK_BUFFER,fe.byteLength,H.STREAM_READ),H.readPixels(N,Y,k,V,re.convert(Qe),re.convert(Ve),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const pt=q!==null?De.get(q).__webglFramebuffer:null;pe.bindFramebuffer(H.FRAMEBUFFER,pt);const ot=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await qu(H,ot,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,We),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,fe),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(We),H.deleteSync(ot),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,N=null,Y=0){const k=Math.pow(2,-Y),V=Math.floor(B.image.width*k),fe=Math.floor(B.image.height*k),Ee=N!==null?N.x:0,ue=N!==null?N.y:0;Le.setTexture2D(B,0),H.copyTexSubImage2D(H.TEXTURE_2D,Y,0,0,Ee,ue,V,fe),pe.unbindTexture()},this.copyTextureToTexture=function(B,N,Y=null,k=null,V=0,fe=0){let Ee,ue,we,ye,Qe,Ve,Se,We,pt;const ot=B.isCompressedTexture?B.mipmaps[fe]:B.image;if(Y!==null)Ee=Y.max.x-Y.min.x,ue=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,ye=Y.min.x,Qe=Y.min.y,Ve=Y.isBox3?Y.min.z:0;else{const Ke=Math.pow(2,-V);Ee=Math.floor(ot.width*Ke),ue=Math.floor(ot.height*Ke),B.isDataArrayTexture?we=ot.depth:B.isData3DTexture?we=Math.floor(ot.depth*Ke):we=1,ye=0,Qe=0,Ve=0}k!==null?(Se=k.x,We=k.y,pt=k.z):(Se=0,We=0,pt=0);const rt=re.convert(N.format),Ut=re.convert(N.type);let Ce;N.isData3DTexture?(Le.setTexture3D(N,0),Ce=H.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Le.setTexture2DArray(N,0),Ce=H.TEXTURE_2D_ARRAY):(Le.setTexture2D(N,0),Ce=H.TEXTURE_2D),pe.activeTexture(H.TEXTURE0),pe.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,N.flipY),pe.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pe.pixelStorei(H.UNPACK_ALIGNMENT,N.unpackAlignment);const Gt=pe.getParameter(H.UNPACK_ROW_LENGTH),Ze=pe.getParameter(H.UNPACK_IMAGE_HEIGHT),gi=pe.getParameter(H.UNPACK_SKIP_PIXELS),Lt=pe.getParameter(H.UNPACK_SKIP_ROWS),Xs=pe.getParameter(H.UNPACK_SKIP_IMAGES);pe.pixelStorei(H.UNPACK_ROW_LENGTH,ot.width),pe.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ot.height),pe.pixelStorei(H.UNPACK_SKIP_PIXELS,ye),pe.pixelStorei(H.UNPACK_SKIP_ROWS,Qe),pe.pixelStorei(H.UNPACK_SKIP_IMAGES,Ve);const $n=B.isDataArrayTexture||B.isData3DTexture,vi=N.isDataArrayTexture||N.isData3DTexture;if(B.isDepthTexture){const Ke=De.get(B),Pt=De.get(N),un=De.get(Ke.__renderTarget),dt=De.get(Pt.__renderTarget);pe.bindFramebuffer(H.READ_FRAMEBUFFER,un.__webglFramebuffer),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Tt=0;Tt<we;Tt++)$n&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,De.get(B).__webglTexture,V,Ve+Tt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,De.get(N).__webglTexture,fe,pt+Tt)),H.blitFramebuffer(ye,Qe,ye+Ee,Qe+ue,Se,We,Se+Ee,We+ue,H.DEPTH_BUFFER_BIT,H.NEAREST);pe.bindFramebuffer(H.READ_FRAMEBUFFER,null),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(V!==0||B.isRenderTargetTexture||De.has(B)){const Ke=De.get(B),Pt=De.get(N);pe.bindFramebuffer(H.READ_FRAMEBUFFER,T),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let un=0;un<we;un++)$n?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ke.__webglTexture,V,Ve+un):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ke.__webglTexture,V),vi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pt.__webglTexture,fe,pt+un):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pt.__webglTexture,fe),V!==0?H.blitFramebuffer(ye,Qe,ye+Ee,Qe+ue,Se,We,Se+Ee,We+ue,H.COLOR_BUFFER_BIT,H.NEAREST):vi?H.copyTexSubImage3D(Ce,fe,Se,We,pt+un,ye,Qe,Ee,ue):H.copyTexSubImage2D(Ce,fe,Se,We,ye,Qe,Ee,ue);pe.bindFramebuffer(H.READ_FRAMEBUFFER,null),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else vi?B.isDataTexture||B.isData3DTexture?H.texSubImage3D(Ce,fe,Se,We,pt,Ee,ue,we,rt,Ut,ot.data):N.isCompressedArrayTexture?H.compressedTexSubImage3D(Ce,fe,Se,We,pt,Ee,ue,we,rt,ot.data):H.texSubImage3D(Ce,fe,Se,We,pt,Ee,ue,we,rt,Ut,ot):B.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,fe,Se,We,Ee,ue,rt,Ut,ot.data):B.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,fe,Se,We,ot.width,ot.height,rt,ot.data):H.texSubImage2D(H.TEXTURE_2D,fe,Se,We,Ee,ue,rt,Ut,ot);pe.pixelStorei(H.UNPACK_ROW_LENGTH,Gt),pe.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ze),pe.pixelStorei(H.UNPACK_SKIP_PIXELS,gi),pe.pixelStorei(H.UNPACK_SKIP_ROWS,Lt),pe.pixelStorei(H.UNPACK_SKIP_IMAGES,Xs),fe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&H.generateMipmap(Ce),pe.unbindTexture()},this.initRenderTarget=function(B){De.get(B).__webglFramebuffer===void 0&&Le.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?Le.setTextureCube(B,0):B.isData3DTexture?Le.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?Le.setTexture2DArray(B,0):Le.setTexture2D(B,0),pe.unbindTexture()},this.resetState=function(){L=0,Q=0,q=null,pe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}class xn{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){const e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){const e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){const t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new M);const t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new M);const n=this.elements,i=e.x,r=e.y,o=e.z;return t.x=n[0]*i+n[1]*r+n[2]*o,t.y=n[3]*i+n[4]*r+n[5]*o,t.z=n[6]*i+n[7]*r+n[8]*o,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(e,t){t===void 0&&(t=new xn);const n=this.elements,i=e.elements,r=t.elements,o=n[0],a=n[1],c=n[2],l=n[3],u=n[4],A=n[5],h=n[6],d=n[7],p=n[8],g=i[0],f=i[1],m=i[2],v=i[3],S=i[4],x=i[5],y=i[6],C=i[7],w=i[8];return r[0]=o*g+a*v+c*y,r[1]=o*f+a*S+c*C,r[2]=o*m+a*x+c*w,r[3]=l*g+u*v+A*y,r[4]=l*f+u*S+A*C,r[5]=l*m+u*x+A*w,r[6]=h*g+d*v+p*y,r[7]=h*f+d*S+p*C,r[8]=h*m+d*x+p*w,t}scale(e,t){t===void 0&&(t=new xn);const n=this.elements,i=t.elements;for(let r=0;r!==3;r++)i[3*r+0]=e.x*n[3*r+0],i[3*r+1]=e.y*n[3*r+1],i[3*r+2]=e.z*n[3*r+2];return t}solve(e,t){t===void 0&&(t=new M);const n=3,i=4,r=[];let o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3]=e.x,r[7]=e.y,r[11]=e.z;let c=3;const l=c;let u;const A=4;let h;do{if(o=l-c,r[o+i*o]===0){for(a=o+1;a<l;a++)if(r[o+i*a]!==0){u=A;do h=A-u,r[h+i*o]+=r[h+i*a];while(--u);break}}if(r[o+i*o]!==0)for(a=o+1;a<l;a++){const d=r[o+i*a]/r[o+i*o];u=A;do h=A-u,r[h+i*a]=h<=o?0:r[h+i*a]-r[h+i*o]*d;while(--u)}}while(--c);if(t.z=r[2*i+3]/r[2*i+2],t.y=(r[1*i+3]-r[1*i+2]*t.z)/r[1*i+1],t.x=(r[0*i+3]-r[0*i+2]*t.z-r[0*i+1]*t.y)/r[0*i+0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e="";for(let n=0;n<9;n++)e+=this.elements[n]+",";return e}reverse(e){e===void 0&&(e=new xn);const t=3,n=6,i=zg;let r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3;const c=a;let l;const u=n;let A;do{if(r=c-a,i[r+n*r]===0){for(o=r+1;o<c;o++)if(i[r+n*o]!==0){l=u;do A=u-l,i[A+n*r]+=i[A+n*o];while(--l);break}}if(i[r+n*r]!==0)for(o=r+1;o<c;o++){const h=i[r+n*o]/i[r+n*r];l=u;do A=u-l,i[A+n*o]=A<=r?0:i[A+n*o]-i[A+n*r]*h;while(--l)}}while(--a);r=2;do{o=r-1;do{const h=i[r+n*o]/i[r+n*r];l=n;do A=n-l,i[A+n*o]=i[A+n*o]-i[A+n*r]*h;while(--l)}while(o--)}while(--r);r=2;do{const h=1/i[r+n*r];l=n;do A=n-l,i[A+n*r]=i[A+n*r]*h;while(--l)}while(r--);r=2;do{o=2;do{if(A=i[t+o+n*r],isNaN(A)||A===1/0)throw`Could not reverse! A=[${this.toString()}]`;e.e(r,o,A)}while(o--)}while(r--);return e}setRotationFromQuaternion(e){const t=e.x,n=e.y,i=e.z,r=e.w,o=t+t,a=n+n,c=i+i,l=t*o,u=t*a,A=t*c,h=n*a,d=n*c,p=i*c,g=r*o,f=r*a,m=r*c,v=this.elements;return v[0]=1-(h+p),v[1]=u-m,v[2]=A+f,v[3]=u+m,v[4]=1-(l+p),v[5]=d-g,v[6]=A-f,v[7]=d+g,v[8]=1-(l+h),this}transpose(e){e===void 0&&(e=new xn);const t=this.elements,n=e.elements;let i;return n[0]=t[0],n[4]=t[4],n[8]=t[8],i=t[1],n[1]=t[3],n[3]=i,i=t[2],n[2]=t[6],n[6]=i,i=t[5],n[5]=t[7],n[7]=i,e}}const zg=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class M{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(e,t){t===void 0&&(t=new M);const n=e.x,i=e.y,r=e.z,o=this.x,a=this.y,c=this.z;return t.x=a*r-c*i,t.y=c*n-o*r,t.z=o*i-a*n,t}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(e,t){if(t)t.x=e.x+this.x,t.y=e.y+this.y,t.z=e.z+this.z;else return new M(this.x+e.x,this.y+e.y,this.z+e.z)}vsub(e,t){if(t)t.x=this.x-e.x,t.y=this.y-e.y,t.z=this.z-e.z;else return new M(this.x-e.x,this.y-e.y,this.z-e.z)}crossmat(){return new xn([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const e=this.x,t=this.y,n=this.z,i=Math.sqrt(e*e+t*t+n*n);if(i>0){const r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(e){e===void 0&&(e=new M);const t=this.x,n=this.y,i=this.z;let r=Math.sqrt(t*t+n*n+i*i);return r>0?(r=1/r,e.x=t*r,e.y=n*r,e.z=i*r):(e.x=1,e.y=0,e.z=0),e}length(){const e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z;return Math.sqrt((r-t)*(r-t)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z;return(r-t)*(r-t)+(o-n)*(o-n)+(a-i)*(a-i)}scale(e,t){t===void 0&&(t=new M);const n=this.x,i=this.y,r=this.z;return t.x=e*n,t.y=e*i,t.z=e*r,t}vmul(e,t){return t===void 0&&(t=new M),t.x=e.x*this.x,t.y=e.y*this.y,t.z=e.z*this.z,t}addScaledVector(e,t,n){return n===void 0&&(n=new M),n.x=this.x+e*t.x,n.y=this.y+e*t.y,n.z=this.z+e*t.z,n}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(e){return e===void 0&&(e=new M),e.x=-this.x,e.y=-this.y,e.z=-this.z,e}tangents(e,t){const n=this.length();if(n>0){const i=Vg,r=1/n;i.set(this.x*r,this.y*r,this.z*r);const o=Wg;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,e)):(o.set(0,1,0),i.cross(o,e)),i.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){const i=this.x,r=this.y,o=this.z;n.x=i+(e.x-i)*t,n.y=r+(e.y-r)*t,n.z=o+(e.z-o)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(vl),vl.almostEquals(e,t)}clone(){return new M(this.x,this.y,this.z)}}M.ZERO=new M(0,0,0);M.UNIT_X=new M(1,0,0);M.UNIT_Y=new M(0,1,0);M.UNIT_Z=new M(0,0,1);const Vg=new M,Wg=new M,vl=new M;class $t{constructor(e){e===void 0&&(e={}),this.lowerBound=new M,this.upperBound=new M,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,i){const r=this.lowerBound,o=this.upperBound,a=n;r.copy(e[0]),a&&a.vmult(r,r),o.copy(r);for(let c=1;c<e.length;c++){let l=e[c];a&&(a.vmult(l,wl),l=wl),l.x>o.x&&(o.x=l.x),l.x<r.x&&(r.x=l.x),l.y>o.y&&(o.y=l.y),l.y<r.y&&(r.y=l.y),l.z>o.z&&(o.z=l.z),l.z<r.z&&(r.z=l.z)}return t&&(t.vadd(r,r),t.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new $t().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){const t=this.lowerBound,n=this.upperBound,i=e.lowerBound,r=e.upperBound,o=i.x<=n.x&&n.x<=r.x||t.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||t.y<=r.y&&r.y<=n.y,c=i.z<=n.z&&n.z<=r.z||t.z<=r.z&&r.z<=n.z;return o&&a&&c}volume(){const e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){const t=this.lowerBound,n=this.upperBound,i=e.lowerBound,r=e.upperBound;return t.x<=i.x&&n.x>=r.x&&t.y<=i.y&&n.y>=r.y&&t.z<=i.z&&n.z>=r.z}getCorners(e,t,n,i,r,o,a,c){const l=this.lowerBound,u=this.upperBound;e.copy(l),t.set(u.x,l.y,l.z),n.set(u.x,u.y,l.z),i.set(l.x,u.y,u.z),r.set(u.x,l.y,u.z),o.set(l.x,u.y,l.z),a.set(l.x,l.y,u.z),c.copy(u)}toLocalFrame(e,t){const n=xl,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],u=n[6],A=n[7];this.getCorners(i,r,o,a,c,l,u,A);for(let h=0;h!==8;h++){const d=n[h];e.pointToLocal(d,d)}return t.setFromPoints(n)}toWorldFrame(e,t){const n=xl,i=n[0],r=n[1],o=n[2],a=n[3],c=n[4],l=n[5],u=n[6],A=n[7];this.getCorners(i,r,o,a,c,l,u,A);for(let h=0;h!==8;h++){const d=n[h];e.pointToWorld(d,d)}return t.setFromPoints(n)}overlapsRay(e){const{direction:t,from:n}=e,i=1/t.x,r=1/t.y,o=1/t.z,a=(this.lowerBound.x-n.x)*i,c=(this.upperBound.x-n.x)*i,l=(this.lowerBound.y-n.y)*r,u=(this.upperBound.y-n.y)*r,A=(this.lowerBound.z-n.z)*o,h=(this.upperBound.z-n.z)*o,d=Math.max(Math.max(Math.min(a,c),Math.min(l,u)),Math.min(A,h)),p=Math.min(Math.min(Math.max(a,c),Math.max(l,u)),Math.max(A,h));return!(p<0||d>p)}}const wl=new M,xl=[new M,new M,new M,new M,new M,new M,new M,new M];class _l{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:i}=t;if(i>n){const r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(e,t,n){let{index:i}=e,{index:r}=t;if(r>i){const o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}}class zh{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners===void 0?!1:this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;const n=this._listeners;if(n[e]===void 0)return this;const i=n[e].indexOf(t);return i!==-1&&n[e].splice(i,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;const n=this._listeners[e.type];if(n!==void 0){e.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,e)}return this}}class xt{constructor(e,t,n,i){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=e,this.y=t,this.z=n,this.w=i}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){const n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new M),this.normalize();const t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){const n=Yg,i=Xg;e.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{const n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(e,t){t===void 0&&(t=new xt);const n=this.x,i=this.y,r=this.z,o=this.w,a=e.x,c=e.y,l=e.z,u=e.w;return t.x=n*u+o*a+i*l-r*c,t.y=i*u+o*c+r*a-n*l,t.z=r*u+o*l+n*c-i*a,t.w=o*u-n*a-i*c-r*l,t}inverse(e){e===void 0&&(e=new xt);const t=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(e);const o=1/(t*t+n*n+i*i+r*r);return e.x*=o,e.y*=o,e.z*=o,e.w*=o,e}conjugate(e){return e===void 0&&(e=new xt),e.x=-this.x,e.y=-this.y,e.z=-this.z,e.w=this.w,e}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){const e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new M);const n=e.x,i=e.y,r=e.z,o=this.x,a=this.y,c=this.z,l=this.w,u=l*n+a*r-c*i,A=l*i+c*n-o*r,h=l*r+o*i-a*n,d=-o*n-a*i-c*r;return t.x=u*l+d*-o+A*-c-h*-a,t.y=A*l+d*-a+h*-o-u*-c,t.z=h*l+d*-c+u*-a-A*-o,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t="YZX");let n,i,r;const o=this.x,a=this.y,c=this.z,l=this.w;switch(t){case"YZX":const u=o*a+c*l;if(u>.499&&(n=2*Math.atan2(o,l),i=Math.PI/2,r=0),u<-.499&&(n=-2*Math.atan2(o,l),i=-Math.PI/2,r=0),n===void 0){const A=o*o,h=a*a,d=c*c;n=Math.atan2(2*a*l-2*o*c,1-2*h-2*d),i=Math.asin(2*u),r=Math.atan2(2*o*l-2*a*c,1-2*A-2*d)}break;default:throw new Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=i,e.x=r}setFromEuler(e,t,n,i){i===void 0&&(i="XYZ");const r=Math.cos(e/2),o=Math.cos(t/2),a=Math.cos(n/2),c=Math.sin(e/2),l=Math.sin(t/2),u=Math.sin(n/2);return i==="XYZ"?(this.x=c*o*a+r*l*u,this.y=r*l*a-c*o*u,this.z=r*o*u+c*l*a,this.w=r*o*a-c*l*u):i==="YXZ"?(this.x=c*o*a+r*l*u,this.y=r*l*a-c*o*u,this.z=r*o*u-c*l*a,this.w=r*o*a+c*l*u):i==="ZXY"?(this.x=c*o*a-r*l*u,this.y=r*l*a+c*o*u,this.z=r*o*u+c*l*a,this.w=r*o*a-c*l*u):i==="ZYX"?(this.x=c*o*a-r*l*u,this.y=r*l*a+c*o*u,this.z=r*o*u-c*l*a,this.w=r*o*a+c*l*u):i==="YZX"?(this.x=c*o*a+r*l*u,this.y=r*l*a+c*o*u,this.z=r*o*u-c*l*a,this.w=r*o*a-c*l*u):i==="XZY"&&(this.x=c*o*a-r*l*u,this.y=r*l*a-c*o*u,this.z=r*o*u+c*l*a,this.w=r*o*a+c*l*u),this}clone(){return new xt(this.x,this.y,this.z,this.w)}slerp(e,t,n){n===void 0&&(n=new xt);const i=this.x,r=this.y,o=this.z,a=this.w;let c=e.x,l=e.y,u=e.z,A=e.w,h,d,p,g,f;return d=i*c+r*l+o*u+a*A,d<0&&(d=-d,c=-c,l=-l,u=-u,A=-A),1-d>1e-6?(h=Math.acos(d),p=Math.sin(h),g=Math.sin((1-t)*h)/p,f=Math.sin(t*h)/p):(g=1-t,f=t),n.x=g*i+f*c,n.y=g*r+f*l,n.z=g*o+f*u,n.w=g*a+f*A,n}integrate(e,t,n,i){i===void 0&&(i=new xt);const r=e.x*n.x,o=e.y*n.y,a=e.z*n.z,c=this.x,l=this.y,u=this.z,A=this.w,h=t*.5;return i.x+=h*(r*A+o*u-a*l),i.y+=h*(o*A+a*c-r*u),i.z+=h*(a*A+r*l-o*c),i.w+=h*(-r*c-o*l-a*u),i}}const Yg=new M,Xg=new M,qg={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class _e{constructor(e){e===void 0&&(e={}),this.id=_e.idCounter++,this.type=e.type||0,this.boundingSphereRadius=0,this.collisionResponse=e.collisionResponse?e.collisionResponse:!0,this.collisionFilterGroup=e.collisionFilterGroup!==void 0?e.collisionFilterGroup:1,this.collisionFilterMask=e.collisionFilterMask!==void 0?e.collisionFilterMask:-1,this.material=e.material?e.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}_e.idCounter=0;_e.types=qg;class je{constructor(e){e===void 0&&(e={}),this.position=new M,this.quaternion=new xt,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(e,t){return je.pointToLocalFrame(this.position,this.quaternion,e,t)}pointToWorld(e,t){return je.pointToWorldFrame(this.position,this.quaternion,e,t)}vectorToWorldFrame(e,t){return t===void 0&&(t=new M),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,i){return i===void 0&&(i=new M),n.vsub(e,i),t.conjugate(El),El.vmult(i,i),i}static pointToWorldFrame(e,t,n,i){return i===void 0&&(i=new M),t.vmult(n,i),i.vadd(e,i),i}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new M),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,i){return i===void 0&&(i=new M),t.w*=-1,t.vmult(n,i),t.w*=-1,i}}const El=new xt;class ns extends _e{constructor(e){e===void 0&&(e={});const{vertices:t=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=e;super({type:_e.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;const i=new M;for(let r=0;r!==e.length;r++){const o=e[r],a=o.length;for(let c=0;c!==a;c++){const l=(c+1)%a;t[o[c]].vsub(t[o[l]],i),i.normalize();let u=!1;for(let A=0;A!==n.length;A++)if(n[A].almostEquals(i)||n[A].almostEquals(i)){u=!0;break}u||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let i=0;i<this.faces[e].length;i++)if(!this.vertices[this.faces[e][i]])throw new Error(`Vertex ${this.faces[e][i]} not found!`);const t=this.faceNormals[e]||new M;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;const n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[e].length;i++)console.warn(`.vertices[${this.faces[e][i]}] = Vec3(${this.vertices[this.faces[e][i]].toString()})`)}}}getFaceNormal(e,t){const n=this.faces[e],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];ns.computeNormal(i,r,o,t)}static computeNormal(e,t,n,i){const r=new M,o=new M;t.vsub(e,o),n.vsub(t,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(e,t,n,i,r,o,a,c,l){const u=new M;let A=-1,h=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){u.copy(n.faceNormals[p]),r.vmult(u,u);const g=u.dot(o);g>h&&(h=g,A=p)}const d=[];for(let p=0;p<n.faces[A].length;p++){const g=n.vertices[n.faces[A][p]],f=new M;f.copy(g),r.vmult(f,f),i.vadd(f,f),d.push(f)}A>=0&&this.clipFaceAgainstHull(o,e,t,d,a,c,l)}findSeparatingAxis(e,t,n,i,r,o,a,c){const l=new M,u=new M,A=new M,h=new M,d=new M,p=new M;let g=Number.MAX_VALUE;const f=this;if(f.uniqueAxes)for(let m=0;m!==f.uniqueAxes.length;m++){n.vmult(f.uniqueAxes[m],l);const v=f.testSepAxis(l,e,t,n,i,r);if(v===!1)return!1;v<g&&(g=v,o.copy(l))}else{const m=a?a.length:f.faces.length;for(let v=0;v<m;v++){const S=a?a[v]:v;l.copy(f.faceNormals[S]),n.vmult(l,l);const x=f.testSepAxis(l,e,t,n,i,r);if(x===!1)return!1;x<g&&(g=x,o.copy(l))}}if(e.uniqueAxes)for(let m=0;m!==e.uniqueAxes.length;m++){r.vmult(e.uniqueAxes[m],u);const v=f.testSepAxis(u,e,t,n,i,r);if(v===!1)return!1;v<g&&(g=v,o.copy(u))}else{const m=c?c.length:e.faces.length;for(let v=0;v<m;v++){const S=c?c[v]:v;u.copy(e.faceNormals[S]),r.vmult(u,u);const x=f.testSepAxis(u,e,t,n,i,r);if(x===!1)return!1;x<g&&(g=x,o.copy(u))}}for(let m=0;m!==f.uniqueEdges.length;m++){n.vmult(f.uniqueEdges[m],h);for(let v=0;v!==e.uniqueEdges.length;v++)if(r.vmult(e.uniqueEdges[v],d),h.cross(d,p),!p.almostZero()){p.normalize();const S=f.testSepAxis(p,e,t,n,i,r);if(S===!1)return!1;S<g&&(g=S,o.copy(p))}}return i.vsub(t,A),A.dot(o)>0&&o.negate(o),!0}testSepAxis(e,t,n,i,r,o){const a=this;ns.project(a,e,n,i,yo),ns.project(t,e,r,o,bo);const c=yo[0],l=yo[1],u=bo[0],A=bo[1];if(c<A||u<l)return!1;const h=c-A,d=u-l;return h<d?h:d}calculateLocalInertia(e,t){const n=new M,i=new M;this.computeLocalAABB(i,n);const r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;t.x=1/12*e*(2*o*2*o+2*a*2*a),t.y=1/12*e*(2*r*2*r+2*a*2*a),t.z=1/12*e*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(e){const t=this.faces[e],n=this.faceNormals[e],i=this.vertices[t[0]];return-n.dot(i)}clipFaceAgainstHull(e,t,n,i,r,o,a){const c=new M,l=new M,u=new M,A=new M,h=new M,d=new M,p=new M,g=new M,f=this,m=[],v=i,S=m;let x=-1,y=Number.MAX_VALUE;for(let I=0;I<f.faces.length;I++){c.copy(f.faceNormals[I]),n.vmult(c,c);const D=c.dot(e);D<y&&(y=D,x=I)}if(x<0)return;const C=f.faces[x];C.connectedFaces=[];for(let I=0;I<f.faces.length;I++)for(let D=0;D<f.faces[I].length;D++)C.indexOf(f.faces[I][D])!==-1&&I!==x&&C.connectedFaces.indexOf(I)===-1&&C.connectedFaces.push(I);const w=C.length;for(let I=0;I<w;I++){const D=f.vertices[C[I]],G=f.vertices[C[(I+1)%w]];D.vsub(G,l),u.copy(l),n.vmult(u,u),t.vadd(u,u),A.copy(this.faceNormals[x]),n.vmult(A,A),t.vadd(A,A),u.cross(A,h),h.negate(h),d.copy(D),n.vmult(d,d),t.vadd(d,d);const R=C.connectedFaces[I];p.copy(this.faceNormals[R]);const T=this.getPlaneConstantOfFace(R);g.copy(p),n.vmult(g,g);const U=T-g.dot(t);for(this.clipFaceAgainstPlane(v,S,g,U);v.length;)v.shift();for(;S.length;)v.push(S.shift())}p.copy(this.faceNormals[x]);const E=this.getPlaneConstantOfFace(x);g.copy(p),n.vmult(g,g);const P=E-g.dot(t);for(let I=0;I<v.length;I++){let D=g.dot(v[I])+P;if(D<=r&&(console.log(`clamped: depth=${D} to minDist=${r}`),D=r),D<=o){const G=v[I];if(D<=1e-6){const R={point:G,normal:g,depth:D};a.push(R)}}}}clipFaceAgainstPlane(e,t,n,i){let r,o;const a=e.length;if(a<2)return t;let c=e[e.length-1],l=e[0];r=n.dot(c)+i;for(let u=0;u<a;u++){if(l=e[u],o=n.dot(l)+i,r<0)if(o<0){const A=new M;A.copy(l),t.push(A)}else{const A=new M;c.lerp(l,r/(r-o),A),t.push(A)}else if(o<0){const A=new M;c.lerp(l,r/(r-o),A),t.push(A),t.push(l)}c=l,r=o}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new M);const n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)t.vmult(n[r],i[r]),e.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){const n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){const r=n[i];r.x<e.x?e.x=r.x:r.x>t.x&&(t.x=r.x),r.y<e.y?e.y=r.y:r.y>t.y&&(t.y=r.y),r.z<e.z?e.z=r.z:r.z>t.z&&(t.z=r.z)}}computeWorldFaceNormals(e){const t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new M);const n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==t;r++)e.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0;const t=this.vertices;for(let n=0;n!==t.length;n++){const i=t[n].lengthSquared();i>e&&(e=i)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,i){const r=this.vertices;let o,a,c,l,u,A,h=new M;for(let d=0;d<r.length;d++){h.copy(r[d]),t.vmult(h,h),e.vadd(h,h);const p=h;(o===void 0||p.x<o)&&(o=p.x),(l===void 0||p.x>l)&&(l=p.x),(a===void 0||p.y<a)&&(a=p.y),(u===void 0||p.y>u)&&(u=p.y),(c===void 0||p.z<c)&&(c=p.z),(A===void 0||p.z>A)&&(A=p.z)}n.set(o,a,c),i.set(l,u,A)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new M);const t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){const n=this.vertices.length,i=this.vertices;if(t){for(let r=0;r<n;r++){const o=i[r];t.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){const o=this.faceNormals[r];t.vmult(o,o)}}if(e)for(let r=0;r<n;r++){const o=i[r];o.vadd(e,o)}}pointIsInside(e){const t=this.vertices,n=this.faces,i=this.faceNormals,r=new M;this.getAveragePointLocal(r);for(let o=0;o<this.faces.length;o++){let a=i[o];const c=t[n[o][0]],l=new M;e.vsub(c,l);const u=a.dot(l),A=new M;r.vsub(c,A);const h=a.dot(A);if(u<0&&h>0||u>0&&h<0)return!1}return-1}static project(e,t,n,i,r){const o=e.vertices.length,a=Jg;let c=0,l=0;const u=Kg,A=e.vertices;u.setZero(),je.vectorToLocalFrame(n,i,t,a),je.pointToLocalFrame(n,i,u,u);const h=u.dot(a);l=c=A[0].dot(a);for(let d=1;d<o;d++){const p=A[d].dot(a);p>c&&(c=p),p<l&&(l=p)}if(l-=h,c-=h,l>c){const d=l;l=c,c=d}r[0]=c,r[1]=l}}const yo=[],bo=[];new M;const Jg=new M,Kg=new M;class is extends _e{constructor(e){super({type:_e.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,i=M,r=[new i(-e,-t,-n),new i(e,-t,-n),new i(e,t,-n),new i(-e,t,-n),new i(-e,-t,n),new i(e,-t,n),new i(e,t,n),new i(-e,t,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],c=new ns({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(e,t){return t===void 0&&(t=new M),is.calculateInertia(this.halfExtents,e,t),t}static calculateInertia(e,t,n){const i=e;n.x=1/12*t*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*t*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*t*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(e,t){const n=e,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),t!==void 0)for(let r=0;r!==n.length;r++)t.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){const i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)ri.set(r[o][0],r[o][1],r[o][2]),t.vmult(ri,ri),e.vadd(ri,ri),n(ri.x,ri.y,ri.z)}calculateWorldAABB(e,t,n,i){const r=this.halfExtents;Sn[0].set(r.x,r.y,r.z),Sn[1].set(-r.x,r.y,r.z),Sn[2].set(-r.x,-r.y,r.z),Sn[3].set(-r.x,-r.y,-r.z),Sn[4].set(r.x,-r.y,-r.z),Sn[5].set(r.x,r.y,-r.z),Sn[6].set(-r.x,r.y,-r.z),Sn[7].set(r.x,-r.y,r.z);const o=Sn[0];t.vmult(o,o),e.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){const c=Sn[a];t.vmult(c,c),e.vadd(c,c);const l=c.x,u=c.y,A=c.z;l>i.x&&(i.x=l),u>i.y&&(i.y=u),A>i.z&&(i.z=A),l<n.x&&(n.x=l),u<n.y&&(n.y=u),A<n.z&&(n.z=A)}}}const ri=new M,Sn=[new M,new M,new M,new M,new M,new M,new M,new M],Ja={DYNAMIC:1,STATIC:2,KINEMATIC:4},Ka={AWAKE:0,SLEEPY:1,SLEEPING:2};class Me extends zh{constructor(e){e===void 0&&(e={}),super(),this.id=Me.idCounter++,this.index=-1,this.world=null,this.vlambda=new M,this.collisionFilterGroup=typeof e.collisionFilterGroup=="number"?e.collisionFilterGroup:1,this.collisionFilterMask=typeof e.collisionFilterMask=="number"?e.collisionFilterMask:-1,this.collisionResponse=typeof e.collisionResponse=="boolean"?e.collisionResponse:!0,this.position=new M,this.previousPosition=new M,this.interpolatedPosition=new M,this.initPosition=new M,e.position&&(this.position.copy(e.position),this.previousPosition.copy(e.position),this.interpolatedPosition.copy(e.position),this.initPosition.copy(e.position)),this.velocity=new M,e.velocity&&this.velocity.copy(e.velocity),this.initVelocity=new M,this.force=new M;const t=typeof e.mass=="number"?e.mass:0;this.mass=t,this.invMass=t>0?1/t:0,this.material=e.material||null,this.linearDamping=typeof e.linearDamping=="number"?e.linearDamping:.01,this.type=t<=0?Me.STATIC:Me.DYNAMIC,typeof e.type==typeof Me.STATIC&&(this.type=e.type),this.allowSleep=typeof e.allowSleep<"u"?e.allowSleep:!0,this.sleepState=Me.AWAKE,this.sleepSpeedLimit=typeof e.sleepSpeedLimit<"u"?e.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof e.sleepTimeLimit<"u"?e.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new M,this.quaternion=new xt,this.initQuaternion=new xt,this.previousQuaternion=new xt,this.interpolatedQuaternion=new xt,e.quaternion&&(this.quaternion.copy(e.quaternion),this.initQuaternion.copy(e.quaternion),this.previousQuaternion.copy(e.quaternion),this.interpolatedQuaternion.copy(e.quaternion)),this.angularVelocity=new M,e.angularVelocity&&this.angularVelocity.copy(e.angularVelocity),this.initAngularVelocity=new M,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new M,this.invInertia=new M,this.invInertiaWorld=new xn,this.invMassSolve=0,this.invInertiaSolve=new M,this.invInertiaWorldSolve=new xn,this.fixedRotation=typeof e.fixedRotation<"u"?e.fixedRotation:!1,this.angularDamping=typeof e.angularDamping<"u"?e.angularDamping:.01,this.linearFactor=new M(1,1,1),e.linearFactor&&this.linearFactor.copy(e.linearFactor),this.angularFactor=new M(1,1,1),e.angularFactor&&this.angularFactor.copy(e.angularFactor),this.aabb=new $t,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new M,this.isTrigger=!!e.isTrigger,e.shape&&this.addShape(e.shape),this.updateMassProperties()}wakeUp(){const e=this.sleepState;this.sleepState=Me.AWAKE,this.wakeUpAfterNarrowphase=!1,e===Me.SLEEPING&&this.dispatchEvent(Me.wakeupEvent)}sleep(){this.sleepState=Me.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(e){if(this.allowSleep){const t=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;t===Me.AWAKE&&n<i?(this.sleepState=Me.SLEEPY,this.timeLastSleepy=e,this.dispatchEvent(Me.sleepyEvent)):t===Me.SLEEPY&&n>i?this.wakeUp():t===Me.SLEEPY&&e-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(Me.sleepEvent))}}updateSolveMassProperties(){this.sleepState===Me.SLEEPING||this.type===Me.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new M),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new M),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new M),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new M),this.quaternion.vmult(e,t),t}addShape(e,t,n){const i=new M,r=new xt;return t&&i.copy(t),n&&r.copy(n),this.shapes.push(e),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){const t=this.shapes.indexOf(e);return t===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null,this)}updateBoundingRadius(){const e=this.shapes,t=this.shapeOffsets,n=e.length;let i=0;for(let r=0;r!==n;r++){const o=e[r];o.updateBoundingSphereRadius();const a=t[r].length(),c=o.boundingSphereRadius;a+c>i&&(i=a+c)}this.boundingRadius=i}updateAABB(){const e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,i=e.length,r=Zg,o=jg,a=this.quaternion,c=this.aabb,l=$g;for(let u=0;u!==i;u++){const A=e[u];a.vmult(t[u],r),r.vadd(this.position,r),a.mult(n[u],o),A.calculateWorldAABB(r,o,l.lowerBound,l.upperBound),u===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){const t=this.invInertia;if(!(t.x===t.y&&t.y===t.z&&!e)){const n=e0,i=t0;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(t,n),n.mmult(i,this.invInertiaWorld)}}applyForce(e,t){if(t===void 0&&(t=new M),this.type!==Me.DYNAMIC)return;this.sleepState===Me.SLEEPING&&this.wakeUp();const n=n0;t.cross(e,n),this.force.vadd(e,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(e,t){if(t===void 0&&(t=new M),this.type!==Me.DYNAMIC)return;const n=i0,i=s0;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,i),this.applyForce(n,i)}applyTorque(e){this.type===Me.DYNAMIC&&(this.sleepState===Me.SLEEPING&&this.wakeUp(),this.torque.vadd(e,this.torque))}applyImpulse(e,t){if(t===void 0&&(t=new M),this.type!==Me.DYNAMIC)return;this.sleepState===Me.SLEEPING&&this.wakeUp();const n=t,i=r0;i.copy(e),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);const r=o0;n.cross(e,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(e,t){if(t===void 0&&(t=new M),this.type!==Me.DYNAMIC)return;const n=a0,i=c0;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,i),this.applyImpulse(n,i)}updateMassProperties(){const e=l0;this.invMass=this.mass>0?1/this.mass:0;const t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),is.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){const n=new M;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(e,t,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===Me.DYNAMIC||this.type===Me.KINEMATIC)||this.sleepState===Me.SLEEPING)return;const i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,c=this.torque,l=this.quaternion,u=this.invMass,A=this.invInertiaWorld,h=this.linearFactor,d=u*e;i.x+=a.x*d*h.x,i.y+=a.y*d*h.y,i.z+=a.z*d*h.z;const p=A.elements,g=this.angularFactor,f=c.x*g.x,m=c.y*g.y,v=c.z*g.z;r.x+=e*(p[0]*f+p[1]*m+p[2]*v),r.y+=e*(p[3]*f+p[4]*m+p[5]*v),r.z+=e*(p[6]*f+p[7]*m+p[8]*v),o.x+=i.x*e,o.y+=i.y*e,o.z+=i.z*e,l.integrate(this.angularVelocity,e,this.angularFactor,l),t&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}Me.idCounter=0;Me.COLLIDE_EVENT_NAME="collide";Me.DYNAMIC=Ja.DYNAMIC;Me.STATIC=Ja.STATIC;Me.KINEMATIC=Ja.KINEMATIC;Me.AWAKE=Ka.AWAKE;Me.SLEEPY=Ka.SLEEPY;Me.SLEEPING=Ka.SLEEPING;Me.wakeupEvent={type:"wakeup"};Me.sleepyEvent={type:"sleepy"};Me.sleepEvent={type:"sleep"};const Zg=new M,jg=new xt,$g=new $t,e0=new xn,t0=new xn;new xn;const n0=new M,i0=new M,s0=new M,r0=new M,o0=new M,a0=new M,c0=new M,l0=new M;class h0{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(e,t){return!((e.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&e.collisionFilterMask)===0||((e.type&Me.STATIC)!==0||e.sleepState===Me.SLEEPING)&&((t.type&Me.STATIC)!==0||t.sleepState===Me.SLEEPING))}intersectionTest(e,t,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,i):this.doBoundingSphereBroadphase(e,t,n,i)}doBoundingSphereBroadphase(e,t,n,i){const r=u0;t.position.vsub(e.position,r);const o=(e.boundingRadius+t.boundingRadius)**2;r.lengthSquared()<o&&(n.push(e),i.push(t))}doBoundingBoxBroadphase(e,t,n,i){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),i.push(t))}makePairsUnique(e,t){const n=d0,i=f0,r=p0,o=e.length;for(let a=0;a!==o;a++)i[a]=e[a],r[a]=t[a];e.length=0,t.length=0;for(let a=0;a!==o;a++){const c=i[a].id,l=r[a].id,u=c<l?`${c},${l}`:`${l},${c}`;n[u]=a,n.keys.push(u)}for(let a=0;a!==n.keys.length;a++){const c=n.keys.pop(),l=n[c];e.push(i[l]),t.push(r[l]),delete n[c]}}setWorld(e){}static boundingSphereCheck(e,t){const n=new M;e.position.vsub(t.position,n);const i=e.shapes[0],r=t.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const u0=new M;new M;new xt;new M;const d0={keys:[]},f0=[],p0=[];new M;new M;new M;class A0 extends h0{constructor(){super()}collisionPairs(e,t,n){const i=e.bodies,r=i.length;let o,a;for(let c=0;c!==r;c++)for(let l=0;l!==c;l++)o=i[c],a=i[l],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let i=0;i<e.bodies.length;i++){const r=e.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(t)&&n.push(r)}return n}}class Hr{constructor(){this.rayFromWorld=new M,this.rayToWorld=new M,this.hitNormalWorld=new M,this.hitPointWorld=new M,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,i,r,o,a){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}}let Vh,Wh,Yh,Xh,qh,Jh,Kh;const Za={CLOSEST:1,ANY:2,ALL:4};Vh=_e.types.SPHERE;Wh=_e.types.PLANE;Yh=_e.types.BOX;Xh=_e.types.CYLINDER;qh=_e.types.CONVEXPOLYHEDRON;Jh=_e.types.HEIGHTFIELD;Kh=_e.types.TRIMESH;class vt{get[Vh](){return this._intersectSphere}get[Wh](){return this._intersectPlane}get[Yh](){return this._intersectBox}get[Xh](){return this._intersectConvex}get[qh](){return this._intersectConvex}get[Jh](){return this._intersectHeightfield}get[Kh](){return this._intersectTrimesh}constructor(e,t){e===void 0&&(e=new M),t===void 0&&(t=new M),this.from=e.clone(),this.to=t.clone(),this.direction=new M,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=vt.ANY,this.result=new Hr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(e,t){return this.mode=t.mode||vt.ANY,this.result=t.result||new Hr,this.skipBackfaces=!!t.skipBackfaces,this.collisionFilterMask=typeof t.collisionFilterMask<"u"?t.collisionFilterMask:-1,this.collisionFilterGroup=typeof t.collisionFilterGroup<"u"?t.collisionFilterGroup:-1,this.checkCollisionResponse=typeof t.checkCollisionResponse<"u"?t.checkCollisionResponse:!0,t.from&&this.from.copy(t.from),t.to&&this.to.copy(t.to),this.callback=t.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Ml),To.length=0,e.broadphase.aabbQuery(e,Ml,To),this.intersectBodies(To),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;const i=m0,r=g0;for(let o=0,a=e.shapes.length;o<a;o++){const c=e.shapes[o];if(!(n&&!c.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[o],r),e.quaternion.vmult(e.shapeOffsets[o],i),i.vadd(e.position,i),this.intersectShape(c,r,i,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let n=0,i=e.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(e[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,i){const r=this.from;if(R0(r,this.direction,n)>e.boundingSphereRadius)return;const a=this[e.type];a&&a.call(this,e,t,n,i,e)}_intersectBox(e,t,n,i,r){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,i,r)}_intersectPlane(e,t,n,i,r){const o=this.from,a=this.to,c=this.direction,l=new M(0,0,1);t.vmult(l,l);const u=new M;o.vsub(n,u);const A=u.dot(l);a.vsub(n,u);const h=u.dot(l);if(A*h>0||o.distanceTo(a)<A)return;const d=l.dot(c);if(Math.abs(d)<this.precision)return;const p=new M,g=new M,f=new M;o.vsub(n,p);const m=-l.dot(p)/d;c.scale(m,g),o.vadd(g,f),this.reportIntersection(l,f,r,i,-1)}getAABB(e){const{lowerBound:t,upperBound:n}=e,i=this.to,r=this.from;t.x=Math.min(i.x,r.x),t.y=Math.min(i.y,r.y),t.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(e,t,n,i,r){e.data,e.elementSize;const o=v0;o.from.copy(this.from),o.to.copy(this.to),je.pointToLocalFrame(n,t,o.from,o.from),je.pointToLocalFrame(n,t,o.to,o.to),o.updateDirection();const a=w0;let c,l,u,A;c=l=0,u=A=e.data.length-1;const h=new $t;o.getAABB(h),e.getIndexOfPosition(h.lowerBound.x,h.lowerBound.y,a,!0),c=Math.max(c,a[0]),l=Math.max(l,a[1]),e.getIndexOfPosition(h.upperBound.x,h.upperBound.y,a,!0),u=Math.min(u,a[0]+1),A=Math.min(A,a[1]+1);for(let d=c;d<u;d++)for(let p=l;p<A;p++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(d,p,h),!!h.overlapsRay(o)){if(e.getConvexTrianglePillar(d,p,!1),je.pointToWorldFrame(n,t,e.pillarOffset,wr),this._intersectConvex(e.pillarConvex,t,wr,i,r,Bl),this.result.shouldStop)return;e.getConvexTrianglePillar(d,p,!0),je.pointToWorldFrame(n,t,e.pillarOffset,wr),this._intersectConvex(e.pillarConvex,t,wr,i,r,Bl)}}}_intersectSphere(e,t,n,i,r){const o=this.from,a=this.to,c=e.radius,l=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,u=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),A=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-c**2,h=u**2-4*l*A,d=x0,p=_0;if(!(h<0))if(h===0)o.lerp(a,h,d),d.vsub(n,p),p.normalize(),this.reportIntersection(p,d,r,i,-1);else{const g=(-u-Math.sqrt(h))/(2*l),f=(-u+Math.sqrt(h))/(2*l);if(g>=0&&g<=1&&(o.lerp(a,g,d),d.vsub(n,p),p.normalize(),this.reportIntersection(p,d,r,i,-1)),this.result.shouldStop)return;f>=0&&f<=1&&(o.lerp(a,f,d),d.vsub(n,p),p.normalize(),this.reportIntersection(p,d,r,i,-1))}}_intersectConvex(e,t,n,i,r,o){const a=E0,c=Sl,l=o&&o.faceList||null,u=e.faces,A=e.vertices,h=e.faceNormals,d=this.direction,p=this.from,g=this.to,f=p.distanceTo(g),m=l?l.length:u.length,v=this.result;for(let S=0;!v.shouldStop&&S<m;S++){const x=l?l[S]:S,y=u[x],C=h[x],w=t,E=n;c.copy(A[y[0]]),w.vmult(c,c),c.vadd(E,c),c.vsub(p,c),w.vmult(C,a);const P=d.dot(a);if(Math.abs(P)<this.precision)continue;const I=a.dot(c)/P;if(!(I<0)){d.scale(I,Vt),Vt.vadd(p,Vt),An.copy(A[y[0]]),w.vmult(An,An),E.vadd(An,An);for(let D=1;!v.shouldStop&&D<y.length-1;D++){Cn.copy(A[y[D]]),yn.copy(A[y[D+1]]),w.vmult(Cn,Cn),w.vmult(yn,yn),E.vadd(Cn,Cn),E.vadd(yn,yn);const G=Vt.distanceTo(p);!(vt.pointInTriangle(Vt,An,Cn,yn)||vt.pointInTriangle(Vt,Cn,An,yn))||G>f||this.reportIntersection(a,Vt,r,i,x)}}}}_intersectTrimesh(e,t,n,i,r,o){const a=M0,c=T0,l=I0,u=Sl,A=B0,h=S0,d=C0,p=b0,g=y0,f=e.indices;e.vertices;const m=this.from,v=this.to,S=this.direction;l.position.copy(n),l.quaternion.copy(t),je.vectorToLocalFrame(n,t,S,A),je.pointToLocalFrame(n,t,m,h),je.pointToLocalFrame(n,t,v,d),d.x*=e.scale.x,d.y*=e.scale.y,d.z*=e.scale.z,h.x*=e.scale.x,h.y*=e.scale.y,h.z*=e.scale.z,d.vsub(h,A),A.normalize();const x=h.distanceSquared(d);e.tree.rayQuery(this,l,c);for(let y=0,C=c.length;!this.result.shouldStop&&y!==C;y++){const w=c[y];e.getNormal(w,a),e.getVertex(f[w*3],An),An.vsub(h,u);const E=A.dot(a),P=a.dot(u)/E;if(P<0)continue;A.scale(P,Vt),Vt.vadd(h,Vt),e.getVertex(f[w*3+1],Cn),e.getVertex(f[w*3+2],yn);const I=Vt.distanceSquared(h);!(vt.pointInTriangle(Vt,Cn,An,yn)||vt.pointInTriangle(Vt,An,Cn,yn))||I>x||(je.vectorToWorldFrame(t,a,g),je.pointToWorldFrame(n,t,Vt,p),this.reportIntersection(g,p,r,i,w))}c.length=0}reportIntersection(e,t,n,i,r){const o=this.from,a=this.to,c=o.distanceTo(t),l=this.result;if(!(this.skipBackfaces&&e.dot(this.direction)>0))switch(l.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case vt.ALL:this.hasHit=!0,l.set(o,a,e,t,n,i,c),l.hasHit=!0,this.callback(l);break;case vt.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,a,e,t,n,i,c));break;case vt.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,a,e,t,n,i,c),l.shouldStop=!0;break}}static pointInTriangle(e,t,n,i){i.vsub(t,Bi),n.vsub(t,xs),e.vsub(t,Io);const r=Bi.dot(Bi),o=Bi.dot(xs),a=Bi.dot(Io),c=xs.dot(xs),l=xs.dot(Io);let u,A;return(u=c*a-o*l)>=0&&(A=r*l-o*a)>=0&&u+A<r*c-o*o}}vt.CLOSEST=Za.CLOSEST;vt.ANY=Za.ANY;vt.ALL=Za.ALL;const Ml=new $t,To=[],xs=new M,Io=new M,m0=new M,g0=new xt,Vt=new M,An=new M,Cn=new M,yn=new M;new M;new Hr;const Bl={faceList:[0]},wr=new M,v0=new vt,w0=[],x0=new M,_0=new M,E0=new M;new M;new M;const Sl=new M,M0=new M,B0=new M,S0=new M,C0=new M,y0=new M,b0=new M;new $t;const T0=[],I0=new je,Bi=new M,xr=new M;function R0(s,e,t){t.vsub(s,Bi);const n=Bi.dot(e);return e.scale(n,xr),xr.vadd(s,xr),t.distanceTo(xr)}class D0{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}}class Cl{constructor(){this.spatial=new M,this.rotational=new M}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}}class Vs{constructor(e,t,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=Vs.idCounter++,this.minForce=n,this.maxForce=i,this.bi=e,this.bj=t,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Cl,this.jacobianElementB=new Cl,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){const i=t,r=e,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(e,t,n){const i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*e-i*t-o*n}computeGq(){const e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return e.spatial.dot(r)+t.spatial.dot(o)}computeGW(){const e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,c=i.angularVelocity;return e.multiplyVectors(r,a)+t.multiplyVectors(o,c)}computeGWlambda(){const e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,c=i.wlambda;return e.multiplyVectors(r,a)+t.multiplyVectors(o,c)}computeGiMf(){const e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,c=i.torque,l=n.invMassSolve,u=i.invMassSolve;return r.scale(l,yl),a.scale(u,bl),n.invInertiaWorldSolve.vmult(o,Tl),i.invInertiaWorldSolve.vmult(c,Il),e.multiplyVectors(yl,Tl)+t.multiplyVectors(bl,Il)}computeGiMGt(){const e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,c=i.invInertiaWorldSolve;let l=r+o;return a.vmult(e.rotational,_r),l+=_r.dot(e.rotational),c.vmult(t.rotational,_r),l+=_r.dot(t.rotational),l}addToWlambda(e){const t=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=P0;i.vlambda.addScaledVector(i.invMassSolve*e,t.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*e,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(t.rotational,o),i.wlambda.addScaledVector(e,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(e,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}Vs.idCounter=0;const yl=new M,bl=new M,Tl=new M,Il=new M,_r=new M,P0=new M;class F0 extends Vs{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new M,this.rj=new M,this.ni=new M}computeB(e){const t=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,c=U0,l=L0,u=i.velocity,A=i.angularVelocity;i.force,i.torque;const h=r.velocity,d=r.angularVelocity;r.force,r.torque;const p=N0,g=this.jacobianElementA,f=this.jacobianElementB,m=this.ni;o.cross(m,c),a.cross(m,l),m.negate(g.spatial),c.negate(g.rotational),f.spatial.copy(m),f.rotational.copy(l),p.copy(r.position),p.vadd(a,p),p.vsub(i.position,p),p.vsub(o,p);const v=m.dot(p),S=this.restitution+1,x=S*h.dot(m)-S*u.dot(m)+d.dot(l)-A.dot(c),y=this.computeGiMf();return-v*t-x*n-e*y}getImpactVelocityAlongNormal(){const e=Q0,t=O0,n=G0,i=H0,r=k0;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(i,t),e.vsub(t,r),this.ni.dot(r)}}const U0=new M,L0=new M,N0=new M,Q0=new M,O0=new M,G0=new M,H0=new M,k0=new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;class Rl extends Vs{constructor(e,t,n){super(e,t,-n,n),this.ri=new M,this.rj=new M,this.t=new M}computeB(e){this.a;const t=this.b;this.bi,this.bj;const n=this.ri,i=this.rj,r=z0,o=V0,a=this.t;n.cross(a,r),i.cross(a,o);const c=this.jacobianElementA,l=this.jacobianElementB;a.negate(c.spatial),r.negate(c.rotational),l.spatial.copy(a),l.rotational.copy(o);const u=this.computeGW(),A=this.computeGiMf();return-u*t-e*A}}const z0=new M,V0=new M;class Xr{constructor(e,t,n){n=D0.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=Xr.idCounter++,this.materials=[e,t],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}Xr.idCounter=0;class qr{constructor(e){e===void 0&&(e={});let t="";typeof e=="string"&&(t=e,e={}),this.name=t,this.id=qr.idCounter++,this.friction=typeof e.friction<"u"?e.friction:-1,this.restitution=typeof e.restitution<"u"?e.restitution:-1}}qr.idCounter=0;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new vt;new M;new M;new M;new M(1,0,0),new M(0,1,0),new M(0,0,1);new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;class Dl extends _e{constructor(e){if(super({type:_e.types.SPHERE}),this.radius=e!==void 0?e:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(e,t){t===void 0&&(t=new M);const n=2*e*this.radius*this.radius/5;return t.x=n,t.y=n,t.z=n,t}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(e,t,n,i){const r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){const c=o[a];n[c]=e[c]-r,i[c]=e[c]+r}}}new M;new M;new M;new M;new M;new M;new M;new M;new M;class Pl extends ns{constructor(e,t,n,i){if(e===void 0&&(e=1),t===void 0&&(t=1),n===void 0&&(n=1),i===void 0&&(i=8),e<0)throw new Error("The cylinder radiusTop cannot be negative.");if(t<0)throw new Error("The cylinder radiusBottom cannot be negative.");const r=i,o=[],a=[],c=[],l=[],u=[],A=Math.cos,h=Math.sin;o.push(new M(-t*h(0),-n*.5,t*A(0))),l.push(0),o.push(new M(-e*h(0),n*.5,e*A(0))),u.push(1);for(let p=0;p<r;p++){const g=2*Math.PI/r*(p+1),f=2*Math.PI/r*(p+.5);p<r-1?(o.push(new M(-t*h(g),-n*.5,t*A(g))),l.push(2*p+2),o.push(new M(-e*h(g),n*.5,e*A(g))),u.push(2*p+3),c.push([2*p,2*p+1,2*p+3,2*p+2])):c.push([2*p,2*p+1,1,0]),(r%2===1||p<r/2)&&a.push(new M(-h(f),0,A(f)))}c.push(l),a.push(new M(0,1,0));const d=[];for(let p=0;p<u.length;p++)d.push(u[u.length-p-1]);c.push(d),super({vertices:o,faces:c,axes:a}),this.type=_e.types.CYLINDER,this.radiusTop=e,this.radiusBottom=t,this.height=n,this.numSegments=i}}class W0 extends _e{constructor(){super({type:_e.types.PLANE}),this.worldNormal=new M,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(e){const t=this.worldNormal;t.set(0,0,1),e.vmult(t,t),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(e,t){return t===void 0&&(t=new M),t}volume(){return Number.MAX_VALUE}calculateWorldAABB(e,t,n,i){Hn.set(0,0,1),t.vmult(Hn,Hn);const r=Number.MAX_VALUE;n.set(-r,-r,-r),i.set(r,r,r),Hn.x===1?i.x=e.x:Hn.x===-1&&(n.x=e.x),Hn.y===1?i.y=e.y:Hn.y===-1&&(n.y=e.y),Hn.z===1?i.z=e.z:Hn.z===-1&&(n.z=e.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}const Hn=new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new M;new $t;new M;new $t;new M;new M;new M;new M;new M;new M;new M;new $t;new M;new je;new $t;class Y0{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){const t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}}class X0 extends Y0{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0;const i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,c=t.bodies,l=c.length,u=e;let A,h,d,p,g,f;if(a!==0)for(let x=0;x!==l;x++)c[x].updateSolveMassProperties();const m=J0,v=K0,S=q0;m.length=a,v.length=a,S.length=a;for(let x=0;x!==a;x++){const y=o[x];S[x]=0,v[x]=y.computeB(u),m[x]=1/y.computeC()}if(a!==0){for(let C=0;C!==l;C++){const w=c[C],E=w.vlambda,P=w.wlambda;E.set(0,0,0),P.set(0,0,0)}for(n=0;n!==i;n++){p=0;for(let C=0;C!==a;C++){const w=o[C];A=v[C],h=m[C],f=S[C],g=w.computeGWlambda(),d=h*(A-g-w.eps*f),f+d<w.minForce?d=w.minForce-f:f+d>w.maxForce&&(d=w.maxForce-f),S[C]+=d,p+=d>0?d:-d,w.addToWlambda(d)}if(p*p<r)break}for(let C=0;C!==l;C++){const w=c[C],E=w.velocity,P=w.angularVelocity;w.vlambda.vmul(w.linearFactor,w.vlambda),E.vadd(w.vlambda,E),w.wlambda.vmul(w.angularFactor,w.wlambda),P.vadd(w.wlambda,P)}let x=o.length;const y=1/u;for(;x--;)o[x].multiplier=S[x]*y}return n}}const q0=[],J0=[],K0=[];class Z0{constructor(){this.objects=[],this.type=Object}release(){const e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(e){const t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}}class j0 extends Z0{constructor(){super(...arguments),this.type=M}constructObject(){return new M}}const at={sphereSphere:_e.types.SPHERE,spherePlane:_e.types.SPHERE|_e.types.PLANE,boxBox:_e.types.BOX|_e.types.BOX,sphereBox:_e.types.SPHERE|_e.types.BOX,planeBox:_e.types.PLANE|_e.types.BOX,convexConvex:_e.types.CONVEXPOLYHEDRON,sphereConvex:_e.types.SPHERE|_e.types.CONVEXPOLYHEDRON,planeConvex:_e.types.PLANE|_e.types.CONVEXPOLYHEDRON,boxConvex:_e.types.BOX|_e.types.CONVEXPOLYHEDRON,sphereHeightfield:_e.types.SPHERE|_e.types.HEIGHTFIELD,boxHeightfield:_e.types.BOX|_e.types.HEIGHTFIELD,convexHeightfield:_e.types.CONVEXPOLYHEDRON|_e.types.HEIGHTFIELD,sphereParticle:_e.types.PARTICLE|_e.types.SPHERE,planeParticle:_e.types.PLANE|_e.types.PARTICLE,boxParticle:_e.types.BOX|_e.types.PARTICLE,convexParticle:_e.types.PARTICLE|_e.types.CONVEXPOLYHEDRON,cylinderCylinder:_e.types.CYLINDER,sphereCylinder:_e.types.SPHERE|_e.types.CYLINDER,planeCylinder:_e.types.PLANE|_e.types.CYLINDER,boxCylinder:_e.types.BOX|_e.types.CYLINDER,convexCylinder:_e.types.CONVEXPOLYHEDRON|_e.types.CYLINDER,heightfieldCylinder:_e.types.HEIGHTFIELD|_e.types.CYLINDER,particleCylinder:_e.types.PARTICLE|_e.types.CYLINDER,sphereTrimesh:_e.types.SPHERE|_e.types.TRIMESH,planeTrimesh:_e.types.PLANE|_e.types.TRIMESH};class $0{get[at.sphereSphere](){return this.sphereSphere}get[at.spherePlane](){return this.spherePlane}get[at.boxBox](){return this.boxBox}get[at.sphereBox](){return this.sphereBox}get[at.planeBox](){return this.planeBox}get[at.convexConvex](){return this.convexConvex}get[at.sphereConvex](){return this.sphereConvex}get[at.planeConvex](){return this.planeConvex}get[at.boxConvex](){return this.boxConvex}get[at.sphereHeightfield](){return this.sphereHeightfield}get[at.boxHeightfield](){return this.boxHeightfield}get[at.convexHeightfield](){return this.convexHeightfield}get[at.sphereParticle](){return this.sphereParticle}get[at.planeParticle](){return this.planeParticle}get[at.boxParticle](){return this.boxParticle}get[at.convexParticle](){return this.convexParticle}get[at.cylinderCylinder](){return this.convexConvex}get[at.sphereCylinder](){return this.sphereConvex}get[at.planeCylinder](){return this.planeConvex}get[at.boxCylinder](){return this.boxConvex}get[at.convexCylinder](){return this.convexConvex}get[at.heightfieldCylinder](){return this.heightfieldCylinder}get[at.particleCylinder](){return this.particleCylinder}get[at.sphereTrimesh](){return this.sphereTrimesh}get[at.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new j0,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=e,a.bj=t):a=new F0(e,t),a.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&i.collisionResponse;const c=this.currentContactMaterial;a.restitution=c.restitution,a.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);const l=n.material||e.material,u=i.material||t.material;return l&&u&&l.restitution>=0&&u.restitution>=0&&(a.restitution=l.restitution*u.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(e,t){const n=e.bi,i=e.bj,r=e.si,o=e.sj,a=this.world,c=this.currentContactMaterial;let l=c.friction;const u=r.material||n.material,A=o.material||i.material;if(u&&A&&u.friction>=0&&A.friction>=0&&(l=u.friction*A.friction),l>0){const h=l*(a.frictionGravity||a.gravity).length();let d=n.invMass+i.invMass;d>0&&(d=1/d);const p=this.frictionEquationPool,g=p.length?p.pop():new Rl(n,i,h*d),f=p.length?p.pop():new Rl(n,i,h*d);return g.bi=f.bi=n,g.bj=f.bj=i,g.minForce=f.minForce=-h*d,g.maxForce=f.maxForce=h*d,g.ri.copy(e.ri),g.rj.copy(e.rj),f.ri.copy(e.ri),f.rj.copy(e.rj),e.ni.tangents(g.t,f.t),g.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),f.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,a.dt),g.enabled=f.enabled=e.enabled,t.push(g,f),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;const n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Mi.setZero(),Wi.setZero(),Yi.setZero();const r=t.bi;t.bj;for(let a=0;a!==e;a++)t=this.result[this.result.length-1-a],t.bi!==r?(Mi.vadd(t.ni,Mi),Wi.vadd(t.ri,Wi),Yi.vadd(t.rj,Yi)):(Mi.vsub(t.ni,Mi),Wi.vadd(t.rj,Wi),Yi.vadd(t.ri,Yi));const o=1/e;Wi.scale(o,n.ri),Yi.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Mi.normalize(),Mi.tangents(n.t,i.t)}getContacts(e,t,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;const c=nv,l=iv,u=ev,A=tv;for(let h=0,d=e.length;h!==d;h++){const p=e[h],g=t[h];let f=null;p.material&&g.material&&(f=n.getContactMaterial(p.material,g.material)||null);const m=p.type&Me.KINEMATIC&&g.type&Me.STATIC||p.type&Me.STATIC&&g.type&Me.KINEMATIC||p.type&Me.KINEMATIC&&g.type&Me.KINEMATIC;for(let v=0;v<p.shapes.length;v++){p.quaternion.mult(p.shapeOrientations[v],c),p.quaternion.vmult(p.shapeOffsets[v],u),u.vadd(p.position,u);const S=p.shapes[v];for(let x=0;x<g.shapes.length;x++){g.quaternion.mult(g.shapeOrientations[x],l),g.quaternion.vmult(g.shapeOffsets[x],A),A.vadd(g.position,A);const y=g.shapes[x];if(!(S.collisionFilterMask&y.collisionFilterGroup&&y.collisionFilterMask&S.collisionFilterGroup)||u.distanceTo(A)>S.boundingSphereRadius+y.boundingSphereRadius)continue;let C=null;S.material&&y.material&&(C=n.getContactMaterial(S.material,y.material)||null),this.currentContactMaterial=C||f||n.defaultContactMaterial;const w=S.type|y.type,E=this[w];if(E){let P=!1;S.type<y.type?P=E.call(this,S,y,u,A,c,l,p,g,S,y,m):P=E.call(this,y,S,A,u,l,c,g,p,S,y,m),P&&m&&(n.shapeOverlapKeeper.set(S.id,y.id),n.bodyOverlapKeeper.set(p.id,g.id))}}}}}sphereSphere(e,t,n,i,r,o,a,c,l,u,A){if(A)return n.distanceSquared(i)<(e.radius+t.radius)**2;const h=this.createContactEquation(a,c,e,t,l,u);i.vsub(n,h.ni),h.ni.normalize(),h.ri.copy(h.ni),h.rj.copy(h.ni),h.ri.scale(e.radius,h.ri),h.rj.scale(-t.radius,h.rj),h.ri.vadd(n,h.ri),h.ri.vsub(a.position,h.ri),h.rj.vadd(i,h.rj),h.rj.vsub(c.position,h.rj),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}spherePlane(e,t,n,i,r,o,a,c,l,u,A){const h=this.createContactEquation(a,c,e,t,l,u);if(h.ni.set(0,0,1),o.vmult(h.ni,h.ni),h.ni.negate(h.ni),h.ni.normalize(),h.ni.scale(e.radius,h.ri),n.vsub(i,Er),h.ni.scale(h.ni.dot(Er),Fl),Er.vsub(Fl,h.rj),-Er.dot(h.ni)<=e.radius){if(A)return!0;const d=h.ri,p=h.rj;d.vadd(n,d),d.vsub(a.position,d),p.vadd(i,p),p.vsub(c.position,p),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}}boxBox(e,t,n,i,r,o,a,c,l,u,A){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,i,r,o,a,c,e,t,A)}sphereBox(e,t,n,i,r,o,a,c,l,u,A){const h=this.v3pool,d=Tv;n.vsub(i,Mr),t.getSideNormals(d,o);const p=e.radius;let g=!1;const f=Rv,m=Dv,v=Pv;let S=null,x=0,y=0,C=0,w=null;for(let L=0,Q=d.length;L!==Q&&g===!1;L++){const q=Cv;q.copy(d[L]);const O=q.length();q.normalize();const W=Mr.dot(q);if(W<O+p&&W>0){const Z=yv,te=bv;Z.copy(d[(L+1)%3]),te.copy(d[(L+2)%3]);const Be=Z.length(),J=te.length();Z.normalize(),te.normalize();const oe=Mr.dot(Z),xe=Mr.dot(te);if(oe<Be&&oe>-Be&&xe<J&&xe>-J){const Te=Math.abs(W-O-p);if((w===null||Te<w)&&(w=Te,y=oe,C=xe,S=O,f.copy(q),m.copy(Z),v.copy(te),x++,A))return!0}}}if(x){g=!0;const L=this.createContactEquation(a,c,e,t,l,u);f.scale(-p,L.ri),L.ni.copy(f),L.ni.negate(L.ni),f.scale(S,f),m.scale(y,m),f.vadd(m,f),v.scale(C,v),f.vadd(v,L.rj),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),L.rj.vadd(i,L.rj),L.rj.vsub(c.position,L.rj),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}let E=h.get();const P=Iv;for(let L=0;L!==2&&!g;L++)for(let Q=0;Q!==2&&!g;Q++)for(let q=0;q!==2&&!g;q++)if(E.set(0,0,0),L?E.vadd(d[0],E):E.vsub(d[0],E),Q?E.vadd(d[1],E):E.vsub(d[1],E),q?E.vadd(d[2],E):E.vsub(d[2],E),i.vadd(E,P),P.vsub(n,P),P.lengthSquared()<p*p){if(A)return!0;g=!0;const O=this.createContactEquation(a,c,e,t,l,u);O.ri.copy(P),O.ri.normalize(),O.ni.copy(O.ri),O.ri.scale(p,O.ri),O.rj.copy(E),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),O.rj.vadd(i,O.rj),O.rj.vsub(c.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}h.release(E),E=null;const I=h.get(),D=h.get(),G=h.get(),R=h.get(),T=h.get(),U=d.length;for(let L=0;L!==U&&!g;L++)for(let Q=0;Q!==U&&!g;Q++)if(L%3!==Q%3){d[Q].cross(d[L],I),I.normalize(),d[L].vadd(d[Q],D),G.copy(n),G.vsub(D,G),G.vsub(i,G);const q=G.dot(I);I.scale(q,R);let O=0;for(;O===L%3||O===Q%3;)O++;T.copy(n),T.vsub(R,T),T.vsub(D,T),T.vsub(i,T);const W=Math.abs(q),Z=T.length();if(W<d[O].length()&&Z<p){if(A)return!0;g=!0;const te=this.createContactEquation(a,c,e,t,l,u);D.vadd(R,te.rj),te.rj.copy(te.rj),T.negate(te.ni),te.ni.normalize(),te.ri.copy(te.rj),te.ri.vadd(i,te.ri),te.ri.vsub(n,te.ri),te.ri.normalize(),te.ri.scale(p,te.ri),te.ri.vadd(n,te.ri),te.ri.vsub(a.position,te.ri),te.rj.vadd(i,te.rj),te.rj.vsub(c.position,te.rj),this.result.push(te),this.createFrictionEquationsFromContact(te,this.frictionResult)}}h.release(I,D,G,R,T)}planeBox(e,t,n,i,r,o,a,c,l,u,A){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,i,r,o,a,c,e,t,A)}convexConvex(e,t,n,i,r,o,a,c,l,u,A,h,d){const p=qv;if(!(n.distanceTo(i)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,r,i,o,p,h,d)){const g=[],f=Jv;e.clipAgainstHull(n,r,t,i,o,p,-100,100,g);let m=0;for(let v=0;v!==g.length;v++){if(A)return!0;const S=this.createContactEquation(a,c,e,t,l,u),x=S.ri,y=S.rj;p.negate(S.ni),g[v].normal.negate(f),f.scale(g[v].depth,f),g[v].point.vadd(f,x),y.copy(g[v].point),x.vsub(n,x),y.vsub(i,y),x.vadd(n,x),x.vsub(a.position,x),y.vadd(i,y),y.vsub(c.position,y),this.result.push(S),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(S,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(e,t,n,i,r,o,a,c,l,u,A){const h=this.v3pool;n.vsub(i,Fv);const d=t.faceNormals,p=t.faces,g=t.vertices,f=e.radius;let m=!1;for(let v=0;v!==g.length;v++){const S=g[v],x=Qv;o.vmult(S,x),i.vadd(x,x);const y=Nv;if(x.vsub(n,y),y.lengthSquared()<f*f){if(A)return!0;m=!0;const C=this.createContactEquation(a,c,e,t,l,u);C.ri.copy(y),C.ri.normalize(),C.ni.copy(C.ri),C.ri.scale(f,C.ri),x.vsub(i,C.rj),C.ri.vadd(n,C.ri),C.ri.vsub(a.position,C.ri),C.rj.vadd(i,C.rj),C.rj.vsub(c.position,C.rj),this.result.push(C),this.createFrictionEquationsFromContact(C,this.frictionResult);return}}for(let v=0,S=p.length;v!==S&&m===!1;v++){const x=d[v],y=p[v],C=Ov;o.vmult(x,C);const w=Gv;o.vmult(g[y[0]],w),w.vadd(i,w);const E=Hv;C.scale(-f,E),n.vadd(E,E);const P=kv;E.vsub(w,P);const I=P.dot(C),D=zv;if(n.vsub(w,D),I<0&&D.dot(C)>0){const G=[];for(let R=0,T=y.length;R!==T;R++){const U=h.get();o.vmult(g[y[R]],U),i.vadd(U,U),G.push(U)}if(Sv(G,C,n)){if(A)return!0;m=!0;const R=this.createContactEquation(a,c,e,t,l,u);C.scale(-f,R.ri),C.negate(R.ni);const T=h.get();C.scale(-I,T);const U=h.get();C.scale(-f,U),n.vsub(i,R.rj),R.rj.vadd(U,R.rj),R.rj.vadd(T,R.rj),R.rj.vadd(i,R.rj),R.rj.vsub(c.position,R.rj),R.ri.vadd(n,R.ri),R.ri.vsub(a.position,R.ri),h.release(T),h.release(U),this.result.push(R),this.createFrictionEquationsFromContact(R,this.frictionResult);for(let L=0,Q=G.length;L!==Q;L++)h.release(G[L]);return}else for(let R=0;R!==y.length;R++){const T=h.get(),U=h.get();o.vmult(g[y[(R+1)%y.length]],T),o.vmult(g[y[(R+2)%y.length]],U),i.vadd(T,T),i.vadd(U,U);const L=Uv;U.vsub(T,L);const Q=Lv;L.unit(Q);const q=h.get(),O=h.get();n.vsub(T,O);const W=O.dot(Q);Q.scale(W,q),q.vadd(T,q);const Z=h.get();if(q.vsub(n,Z),W>0&&W*W<L.lengthSquared()&&Z.lengthSquared()<f*f){if(A)return!0;const te=this.createContactEquation(a,c,e,t,l,u);q.vsub(i,te.rj),q.vsub(n,te.ni),te.ni.normalize(),te.ni.scale(f,te.ri),te.rj.vadd(i,te.rj),te.rj.vsub(c.position,te.rj),te.ri.vadd(n,te.ri),te.ri.vsub(a.position,te.ri),this.result.push(te),this.createFrictionEquationsFromContact(te,this.frictionResult);for(let Be=0,J=G.length;Be!==J;Be++)h.release(G[Be]);h.release(T),h.release(U),h.release(q),h.release(Z),h.release(O);return}h.release(T),h.release(U),h.release(q),h.release(Z),h.release(O)}for(let R=0,T=G.length;R!==T;R++)h.release(G[R])}}}planeConvex(e,t,n,i,r,o,a,c,l,u,A){const h=Vv,d=Wv;d.set(0,0,1),r.vmult(d,d);let p=0;const g=Yv;for(let f=0;f!==t.vertices.length;f++)if(h.copy(t.vertices[f]),o.vmult(h,h),i.vadd(h,h),h.vsub(n,g),d.dot(g)<=0){if(A)return!0;const v=this.createContactEquation(a,c,e,t,l,u),S=Xv;d.scale(d.dot(g),S),h.vsub(S,S),S.vsub(n,v.ri),v.ni.copy(d),h.vsub(i,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(i,v.rj),v.rj.vsub(c.position,v.rj),this.result.push(v),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(e,t,n,i,r,o,a,c,l,u,A){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,i,r,o,a,c,e,t,A)}sphereHeightfield(e,t,n,i,r,o,a,c,l,u,A){const h=t.data,d=e.radius,p=t.elementSize,g=aw,f=ow;je.pointToLocalFrame(i,o,n,f);let m=Math.floor((f.x-d)/p)-1,v=Math.ceil((f.x+d)/p)+1,S=Math.floor((f.y-d)/p)-1,x=Math.ceil((f.y+d)/p)+1;if(v<0||x<0||m>h.length||S>h[0].length)return;m<0&&(m=0),v<0&&(v=0),S<0&&(S=0),x<0&&(x=0),m>=h.length&&(m=h.length-1),v>=h.length&&(v=h.length-1),x>=h[0].length&&(x=h[0].length-1),S>=h[0].length&&(S=h[0].length-1);const y=[];t.getRectMinMax(m,S,v,x,y);const C=y[0],w=y[1];if(f.z-d>w||f.z+d<C)return;const E=this.result;for(let P=m;P<v;P++)for(let I=S;I<x;I++){const D=E.length;let G=!1;if(t.getConvexTrianglePillar(P,I,!1),je.pointToWorldFrame(i,o,t.pillarOffset,g),n.distanceTo(g)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(G=this.sphereConvex(e,t.pillarConvex,n,g,r,o,a,c,e,t,A)),A&&G||(t.getConvexTrianglePillar(P,I,!0),je.pointToWorldFrame(i,o,t.pillarOffset,g),n.distanceTo(g)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(G=this.sphereConvex(e,t.pillarConvex,n,g,r,o,a,c,e,t,A)),A&&G))return!0;if(E.length-D>2)return}}boxHeightfield(e,t,n,i,r,o,a,c,l,u,A){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,i,r,o,a,c,e,t,A)}convexHeightfield(e,t,n,i,r,o,a,c,l,u,A){const h=t.data,d=t.elementSize,p=e.boundingSphereRadius,g=sw,f=rw,m=iw;je.pointToLocalFrame(i,o,n,m);let v=Math.floor((m.x-p)/d)-1,S=Math.ceil((m.x+p)/d)+1,x=Math.floor((m.y-p)/d)-1,y=Math.ceil((m.y+p)/d)+1;if(S<0||y<0||v>h.length||x>h[0].length)return;v<0&&(v=0),S<0&&(S=0),x<0&&(x=0),y<0&&(y=0),v>=h.length&&(v=h.length-1),S>=h.length&&(S=h.length-1),y>=h[0].length&&(y=h[0].length-1),x>=h[0].length&&(x=h[0].length-1);const C=[];t.getRectMinMax(v,x,S,y,C);const w=C[0],E=C[1];if(!(m.z-p>E||m.z+p<w))for(let P=v;P<S;P++)for(let I=x;I<y;I++){let D=!1;if(t.getConvexTrianglePillar(P,I,!1),je.pointToWorldFrame(i,o,t.pillarOffset,g),n.distanceTo(g)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(D=this.convexConvex(e,t.pillarConvex,n,g,r,o,a,c,null,null,A,f,null)),A&&D||(t.getConvexTrianglePillar(P,I,!0),je.pointToWorldFrame(i,o,t.pillarOffset,g),n.distanceTo(g)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(D=this.convexConvex(e,t.pillarConvex,n,g,r,o,a,c,null,null,A,f,null)),A&&D))return!0}}sphereParticle(e,t,n,i,r,o,a,c,l,u,A){const h=$v;if(h.set(0,0,1),i.vsub(n,h),h.lengthSquared()<=e.radius*e.radius){if(A)return!0;const p=this.createContactEquation(c,a,t,e,l,u);h.normalize(),p.rj.copy(h),p.rj.scale(e.radius,p.rj),p.ni.copy(h),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(e,t,n,i,r,o,a,c,l,u,A){const h=Kv;h.set(0,0,1),a.quaternion.vmult(h,h);const d=Zv;if(i.vsub(a.position,d),h.dot(d)<=0){if(A)return!0;const g=this.createContactEquation(c,a,t,e,l,u);g.ni.copy(h),g.ni.negate(g.ni),g.ri.set(0,0,0);const f=jv;h.scale(h.dot(i),f),i.vsub(f,f),g.rj.copy(f),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}boxParticle(e,t,n,i,r,o,a,c,l,u,A){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,i,r,o,a,c,e,t,A)}convexParticle(e,t,n,i,r,o,a,c,l,u,A){let h=-1;const d=tw,p=nw;let g=null;const f=ew;if(f.copy(i),f.vsub(n,f),r.conjugate(Ul),Ul.vmult(f,f),e.pointIsInside(f)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,r),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(r);for(let m=0,v=e.faces.length;m!==v;m++){const S=[e.worldVertices[e.faces[m][0]]],x=e.worldFaceNormals[m];i.vsub(S[0],Ll);const y=-x.dot(Ll);if(g===null||Math.abs(y)<Math.abs(g)){if(A)return!0;g=y,h=m,d.copy(x)}}if(h!==-1){const m=this.createContactEquation(c,a,t,e,l,u);d.scale(g,p),p.vadd(i,p),p.vsub(n,p),m.rj.copy(p),d.negate(m.ni),m.ri.set(0,0,0);const v=m.ri,S=m.rj;v.vadd(i,v),v.vsub(c.position,v),S.vadd(n,S),S.vsub(a.position,S),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(e,t,n,i,r,o,a,c,l,u,A){return this.convexHeightfield(t,e,i,n,o,r,c,a,l,u,A)}particleCylinder(e,t,n,i,r,o,a,c,l,u,A){return this.convexParticle(t,e,i,n,o,r,c,a,l,u,A)}sphereTrimesh(e,t,n,i,r,o,a,c,l,u,A){const h=uv,d=dv,p=fv,g=pv,f=Av,m=mv,v=xv,S=hv,x=cv,y=_v;je.pointToLocalFrame(i,o,n,f);const C=e.radius;v.lowerBound.set(f.x-C,f.y-C,f.z-C),v.upperBound.set(f.x+C,f.y+C,f.z+C),t.getTrianglesInAABB(v,y);const w=lv,E=e.radius*e.radius;for(let R=0;R<y.length;R++)for(let T=0;T<3;T++)if(t.getVertex(t.indices[y[R]*3+T],w),w.vsub(f,x),x.lengthSquared()<=E){if(S.copy(w),je.pointToWorldFrame(i,o,S,w),w.vsub(n,x),A)return!0;let U=this.createContactEquation(a,c,e,t,l,u);U.ni.copy(x),U.ni.normalize(),U.ri.copy(U.ni),U.ri.scale(e.radius,U.ri),U.ri.vadd(n,U.ri),U.ri.vsub(a.position,U.ri),U.rj.copy(w),U.rj.vsub(c.position,U.rj),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}for(let R=0;R<y.length;R++)for(let T=0;T<3;T++){t.getVertex(t.indices[y[R]*3+T],h),t.getVertex(t.indices[y[R]*3+(T+1)%3],d),d.vsub(h,p),f.vsub(d,m);const U=m.dot(p);f.vsub(h,m);let L=m.dot(p);if(L>0&&U<0&&(f.vsub(h,m),g.copy(p),g.normalize(),L=m.dot(g),g.scale(L,m),m.vadd(h,m),m.distanceTo(f)<e.radius)){if(A)return!0;const q=this.createContactEquation(a,c,e,t,l,u);m.vsub(f,q.ni),q.ni.normalize(),q.ni.scale(e.radius,q.ri),q.ri.vadd(n,q.ri),q.ri.vsub(a.position,q.ri),je.pointToWorldFrame(i,o,m,m),m.vsub(c.position,q.rj),je.vectorToWorldFrame(o,q.ni,q.ni),je.vectorToWorldFrame(o,q.ri,q.ri),this.result.push(q),this.createFrictionEquationsFromContact(q,this.frictionResult)}}const P=gv,I=vv,D=wv,G=av;for(let R=0,T=y.length;R!==T;R++){t.getTriangleVertices(y[R],P,I,D),t.getNormal(y[R],G),f.vsub(P,m);let U=m.dot(G);if(G.scale(U,m),f.vsub(m,m),U=m.distanceTo(f),vt.pointInTriangle(m,P,I,D)&&U<e.radius){if(A)return!0;let L=this.createContactEquation(a,c,e,t,l,u);m.vsub(f,L.ni),L.ni.normalize(),L.ni.scale(e.radius,L.ri),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),je.pointToWorldFrame(i,o,m,m),m.vsub(c.position,L.rj),je.vectorToWorldFrame(o,L.ni,L.ni),je.vectorToWorldFrame(o,L.ri,L.ri),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}}y.length=0}planeTrimesh(e,t,n,i,r,o,a,c,l,u,A){const h=new M,d=sv;d.set(0,0,1),r.vmult(d,d);for(let p=0;p<t.vertices.length/3;p++){t.getVertex(p,h);const g=new M;g.copy(h),je.pointToWorldFrame(i,o,g,h);const f=rv;if(h.vsub(n,f),d.dot(f)<=0){if(A)return!0;const v=this.createContactEquation(a,c,e,t,l,u);v.ni.copy(d);const S=ov;d.scale(f.dot(d),S),h.vsub(S,S),v.ri.copy(S),v.ri.vsub(a.position,v.ri),v.rj.copy(h),v.rj.vsub(c.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}}const Mi=new M,Wi=new M,Yi=new M,ev=new M,tv=new M,nv=new xt,iv=new xt,sv=new M,rv=new M,ov=new M,av=new M,cv=new M;new M;const lv=new M,hv=new M,uv=new M,dv=new M,fv=new M,pv=new M,Av=new M,mv=new M,gv=new M,vv=new M,wv=new M,xv=new $t,_v=[],Er=new M,Fl=new M,Ev=new M,Mv=new M,Bv=new M;function Sv(s,e,t){let n=null;const i=s.length;for(let r=0;r!==i;r++){const o=s[r],a=Ev;s[(r+1)%i].vsub(o,a);const c=Mv;a.cross(e,c);const l=Bv;t.vsub(o,l);const u=c.dot(l);if(n===null||u>0&&n===!0||u<=0&&n===!1){n===null&&(n=u>0);continue}else return!1}return!0}const Mr=new M,Cv=new M,yv=new M,bv=new M,Tv=[new M,new M,new M,new M,new M,new M],Iv=new M,Rv=new M,Dv=new M,Pv=new M,Fv=new M,Uv=new M,Lv=new M,Nv=new M,Qv=new M,Ov=new M,Gv=new M,Hv=new M,kv=new M,zv=new M;new M;new M;const Vv=new M,Wv=new M,Yv=new M,Xv=new M,qv=new M,Jv=new M,Kv=new M,Zv=new M,jv=new M,$v=new M,Ul=new xt,ew=new M;new M;const tw=new M,Ll=new M,nw=new M,iw=new M,sw=new M,rw=[0],ow=new M,aw=new M;class Nl{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){const n=t;t=e,e=n}return e<<16|t}set(e,t){const n=this.getKey(e,t),i=this.current;let r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){const e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){const n=this.current,i=this.previous,r=n.length,o=i.length;let a=0;for(let c=0;c<r;c++){let l=!1;const u=n[c];for(;u>i[a];)a++;l=u===i[a],l||Ql(e,u)}a=0;for(let c=0;c<o;c++){let l=!1;const u=i[c];for(;u>n[a];)a++;l=n[a]===u,l||Ql(t,u)}}}function Ql(s,e){s.push((e&4294901760)>>16,e&65535)}const Ro=(s,e)=>s<e?`${s}-${e}`:`${e}-${s}`;class cw{constructor(){this.data={keys:[]}}get(e,t){const n=Ro(e,t);return this.data[n]}set(e,t,n){const i=Ro(e,t);this.get(e,t)||this.data.keys.push(i),this.data[i]=n}delete(e,t){const n=Ro(e,t),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){const e=this.data,t=e.keys;for(;t.length>0;){const n=t.pop();delete e[n]}}}class lw extends zh{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip!==void 0?e.quatNormalizeSkip:0,this.quatNormalizeFast=e.quatNormalizeFast!==void 0?e.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new M,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new M,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase!==void 0?e.broadphase:new A0,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver!==void 0?e.solver:new X0,this.constraints=[],this.narrowphase=new $0(this),this.collisionMatrix=new _l,this.collisionMatrixPrevious=new _l,this.bodyOverlapKeeper=new Nl,this.shapeOverlapKeeper=new Nl,this.contactmaterials=[],this.contactMaterialTable=new cw,this.defaultMaterial=new qr("default"),this.defaultContactMaterial=new Xr(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){const e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){const t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof Hr?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,i){return n===void 0&&(n={}),n.mode=vt.ALL,n.from=e,n.to=t,n.callback=i,Do.intersectWorld(this,n)}raycastAny(e,t,n,i){return n===void 0&&(n={}),n.mode=vt.ANY,n.from=e,n.to=t,n.result=i,Do.intersectWorld(this,n)}raycastClosest(e,t,n,i){return n===void 0&&(n={}),n.mode=vt.CLOSEST,n.from=e,n.to=t,n.result=i,Do.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof Me&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;const t=this.bodies.length-1,n=this.bodies,i=n.indexOf(e);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){const t=this.bodies;for(let n=0;n<t.length;n++){const i=t[n].shapes;for(let r=0;r<i.length;r++){const o=i[r];if(o.id===e)return o}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){const t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);const n=Mt.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{const i=n-this.lastCallTime;this.step(e,i,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;const i=Mt.now();let r=0;for(;this.accumulator>=e&&r<n&&(this.internalStep(e),this.accumulator-=e,r++,!(Mt.now()-i>e*1e3)););this.accumulator=this.accumulator%e;const o=this.accumulator/e;for(let a=0;a!==this.bodies.length;a++){const c=this.bodies[a];c.previousPosition.lerp(c.position,o,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,o,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;const t=this.contacts,n=pw,i=Aw,r=this.bodies.length,o=this.bodies,a=this.solver,c=this.gravity,l=this.doProfiling,u=this.profile,A=Me.DYNAMIC;let h=-1/0;const d=this.constraints,p=fw;c.length();const g=c.x,f=c.y,m=c.z;let v=0;for(l&&(h=Mt.now()),v=0;v!==r;v++){const R=o[v];if(R.type===A){const T=R.force,U=R.mass;T.x+=U*g,T.y+=U*f,T.z+=U*m}}for(let R=0,T=this.subsystems.length;R!==T;R++)this.subsystems[R].update();l&&(h=Mt.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),l&&(u.broadphase=Mt.now()-h);let S=d.length;for(v=0;v!==S;v++){const R=d[v];if(!R.collideConnected)for(let T=n.length-1;T>=0;T-=1)(R.bodyA===n[T]&&R.bodyB===i[T]||R.bodyB===n[T]&&R.bodyA===i[T])&&(n.splice(T,1),i.splice(T,1))}this.collisionMatrixTick(),l&&(h=Mt.now());const x=dw,y=t.length;for(v=0;v!==y;v++)x.push(t[v]);t.length=0;const C=this.frictionEquations.length;for(v=0;v!==C;v++)p.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,t,x,this.frictionEquations,p),l&&(u.narrowphase=Mt.now()-h),l&&(h=Mt.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);const w=t.length;for(let R=0;R!==w;R++){const T=t[R],U=T.bi,L=T.bj,Q=T.si,q=T.sj;let O;if(U.material&&L.material?O=this.getContactMaterial(U.material,L.material)||this.defaultContactMaterial:O=this.defaultContactMaterial,O.friction,U.material&&L.material&&(U.material.friction>=0&&L.material.friction>=0&&U.material.friction*L.material.friction,U.material.restitution>=0&&L.material.restitution>=0&&(T.restitution=U.material.restitution*L.material.restitution)),a.addEquation(T),U.allowSleep&&U.type===Me.DYNAMIC&&U.sleepState===Me.SLEEPING&&L.sleepState===Me.AWAKE&&L.type!==Me.STATIC){const W=L.velocity.lengthSquared()+L.angularVelocity.lengthSquared(),Z=L.sleepSpeedLimit**2;W>=Z*2&&(U.wakeUpAfterNarrowphase=!0)}if(L.allowSleep&&L.type===Me.DYNAMIC&&L.sleepState===Me.SLEEPING&&U.sleepState===Me.AWAKE&&U.type!==Me.STATIC){const W=U.velocity.lengthSquared()+U.angularVelocity.lengthSquared(),Z=U.sleepSpeedLimit**2;W>=Z*2&&(L.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(U,L,!0),this.collisionMatrixPrevious.get(U,L)||(_s.body=L,_s.contact=T,U.dispatchEvent(_s),_s.body=U,L.dispatchEvent(_s)),this.bodyOverlapKeeper.set(U.id,L.id),this.shapeOverlapKeeper.set(Q.id,q.id)}for(this.emitContactEvents(),l&&(u.makeContactConstraints=Mt.now()-h,h=Mt.now()),v=0;v!==r;v++){const R=o[v];R.wakeUpAfterNarrowphase&&(R.wakeUp(),R.wakeUpAfterNarrowphase=!1)}for(S=d.length,v=0;v!==S;v++){const R=d[v];R.update();for(let T=0,U=R.equations.length;T!==U;T++){const L=R.equations[T];a.addEquation(L)}}a.solve(e,this),l&&(u.solve=Mt.now()-h),a.removeAllEquations();const E=Math.pow;for(v=0;v!==r;v++){const R=o[v];if(R.type&A){const T=E(1-R.linearDamping,e),U=R.velocity;U.scale(T,U);const L=R.angularVelocity;if(L){const Q=E(1-R.angularDamping,e);L.scale(Q,L)}}}this.dispatchEvent(uw),l&&(h=Mt.now());const I=this.stepnumber%(this.quatNormalizeSkip+1)===0,D=this.quatNormalizeFast;for(v=0;v!==r;v++)o[v].integrate(e,I,D);this.clearForces(),this.broadphase.dirty=!0,l&&(u.integrate=Mt.now()-h),this.stepnumber+=1,this.dispatchEvent(hw);let G=!0;if(this.allowSleep)for(G=!1,v=0;v!==r;v++){const R=o[v];R.sleepTick(this.time),R.sleepState!==Me.SLEEPING&&(G=!0)}this.hasActiveBodies=G}emitContactEvents(){const e=this.hasAnyEventListener("beginContact"),t=this.hasAnyEventListener("endContact");if((e||t)&&this.bodyOverlapKeeper.getDiff(kn,zn),e){for(let r=0,o=kn.length;r<o;r+=2)Es.bodyA=this.getBodyById(kn[r]),Es.bodyB=this.getBodyById(kn[r+1]),this.dispatchEvent(Es);Es.bodyA=Es.bodyB=null}if(t){for(let r=0,o=zn.length;r<o;r+=2)Ms.bodyA=this.getBodyById(zn[r]),Ms.bodyB=this.getBodyById(zn[r+1]),this.dispatchEvent(Ms);Ms.bodyA=Ms.bodyB=null}kn.length=zn.length=0;const n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(kn,zn),n){for(let r=0,o=kn.length;r<o;r+=2){const a=this.getShapeById(kn[r]),c=this.getShapeById(kn[r+1]);Vn.shapeA=a,Vn.shapeB=c,a&&(Vn.bodyA=a.body),c&&(Vn.bodyB=c.body),this.dispatchEvent(Vn)}Vn.bodyA=Vn.bodyB=Vn.shapeA=Vn.shapeB=null}if(i){for(let r=0,o=zn.length;r<o;r+=2){const a=this.getShapeById(zn[r]),c=this.getShapeById(zn[r+1]);Wn.shapeA=a,Wn.shapeB=c,a&&(Wn.bodyA=a.body),c&&(Wn.bodyB=c.body),this.dispatchEvent(Wn)}Wn.bodyA=Wn.bodyB=Wn.shapeA=Wn.shapeB=null}}clearForces(){const e=this.bodies,t=e.length;for(let n=0;n!==t;n++){const i=e[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}}new $t;const Do=new vt,Mt=globalThis.performance||{};if(!Mt.now){let s=Date.now();Mt.timing&&Mt.timing.navigationStart&&(s=Mt.timing.navigationStart),Mt.now=()=>Date.now()-s}new M;const hw={type:"postStep"},uw={type:"preStep"},_s={type:Me.COLLIDE_EVENT_NAME,body:null,contact:null},dw=[],fw=[],pw=[],Aw=[],kn=[],zn=[],Es={type:"beginContact",bodyA:null,bodyB:null},Ms={type:"endContact",bodyA:null,bodyB:null},Vn={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Wn={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Yt=Math.PI*2,{sin:ve,cos:be,pow:mw,abs:Zh}=Math,an=(...s)=>new X(...s),wt=(s,e,t)=>es.smoothstep(t,s,e),jh={value:0};let Ol=1729;const ct=()=>(Ol=Math.imul(Ol,1664525)+1013904223>>>0)/4294967296,Ts=new ke,In=(s,e)=>Ts.set(s).multiplyScalar(e).clone(),Br=(s,e)=>Math.sign(s)*mw(Zh(s),e);class ln{positions=[];colors=[];indices=[];point(e,t,n,i){return this.positions.push(e,t,n),Ts.set(i),this.colors.push(Ts.r,Ts.g,Ts.b),this.positions.length/3-1}surface(e,t,n,i=!0){const r=this.positions.length/3;for(let o=0;o<e;o++)for(let a=0;a<t;a++){const c=this.point(...n(o,Yt*a/t,a)),l=a===t-1?c-t+1:c+1;o&&this.indices.push(c-t,c,l,l,l-t,c-t)}if(i){const o=r+(e-1)*t;for(let a=1;a<t-1;a++)this.indices.push(r,r+a,r+a+1,o,o+a+1,o+a)}return this}profile(e,t,n,i=1){return this.surface(e.length,t,(r,o)=>{const[a,c,l=c,u=0,A=0,h=n]=e[r];return[u+c*Br(be(o),i),a,A+l*Br(ve(o),i),h]})}sweep(e,t,n,i=[1,0,0],r=1){let o=an(...i),a,c;return this.surface(e.length,t,(l,u,A)=>{const[h,d,p,g,f=g,m=n]=e[l];return A||(c=an(...e[Math.min(l+1,e.length-1)]).sub(an(...e[Math.max(0,l-1)])).normalize(),Zh(c.dot(o))>.999&&(o=an(0,1,0)),a=o.clone().cross(c).normalize(),o=c.clone().cross(a)),[...an(h,d,p).addScaledVector(o,g*Br(be(u),r)).addScaledVector(a,f*Br(ve(u),r)).toArray(),m]})}organic(e,t,n,i,r,o,a,c=10,l=7,u=.1,A=0){const h=ct()*Yt;return this.surface(l,c,(d,p)=>{const g=d/(l-1),f=(g-.5)*2.86,m=be(f)*(1+u*(.6*ve(3*p+h+g)+.35*be(p*5-2*g)+ct()*.26));return[e+i*m*be(p)+A*ve(f),t+r*(ve(f)+u*m*.31*be(p*4+h)),n+o*m*ve(p),In(a,.62+.54*g)]})}leaf(e,t,n,i,r,o,a,c){const l=be(i),u=ve(i),A=(v,S,x,y)=>this.point(e+l*r*v-u*a*x,t+o*S,n+u*r*v+l*a*x,In(c,y)),h=A(0,0,0,.43),d=A(.46,.58,1,.92),p=A(.46,.58,-1,1.08),g=A(1,1,0,1.44),f=A(.49,.82,0,1.24),m=A(.49,.48,0,.67);return this.indices.push(h,d,f,f,d,g,h,f,p,p,f,g,h,m,d,m,g,d,h,p,m,p,g,m),this}geometry(){const e=new Zn;return e.setAttribute("position",new jt(this.positions,3)),e.setAttribute("color",new jt(this.colors,3)),e.setIndex(this.indices),e.computeVertexNormals(),e}mesh(e,t=!0){const n=new Ot(this.geometry(),e);return n.castShadow=t,n.receiveShadow=!0,n}}function Ri({color:s=16777215,rim:e=.12,gloss:t=.04,vertex:n="",fragment:i="",declarations:r="",uniforms:o={}}={}){const a=new Hd({vertexColors:s===16777215,color:s});return a.customProgramCacheKey=()=>[e,t,n,i,r].join("|"),a.onBeforeCompile=c=>{Object.assign(c.uniforms,{time:jh},o);const l=`uniform float time; varying vec3 pos;
`;c.vertexShader=l+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      pos=position;
      ${n}`),c.fragmentShader=l+r+`
`+c.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eye=normalize(vViewPosition);
      float edge=pow(1.-max(0.,dot(normal,eye)), 2.4);
      float shine=pow(max(0.,dot(normal,normalize(eye+vec3(-.49,.8,.4)))),24.);
      outgoingLight+=${e.toFixed(4)}*edge*(diffuseColor.rgb+.28)*vec3(1.,.86,.69)
                    +${t.toFixed(4)}*shine*vec3(1.,.95,.8);
      ${i}
      #include <opaque_fragment>`)},a}const $h=Ri({rim:.22,gloss:.105}),ya=Ri({rim:.085,gloss:.015}),Gl=Ri({rim:.13,gloss:.02,vertex:`
  transformed.x+=.058*sin(time*1.52+pos.z*1.67+pos.x)*smoothstep(.3,3.,pos.y);
`}),eu=new ls(2,2).rotateX(-Math.PI/2),Pr=new Map;function ui(s,e,t,n,i,r,o=.45,a=2822206,c=!1){const l=[a,o,c].join();Pr.has(l)||Pr.set(l,new pi({uniforms:{tint:{value:new ke(a)},alpha:{value:o}},vertexShader:`varying vec2 p;void main(){p=uv*2.-1.;vec4 loc=vec4(position,1.);
      #ifdef USE_INSTANCING
        loc=instanceMatrix*loc;
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*loc;}`,fragmentShader:`varying vec2 p;uniform vec3 tint;uniform float alpha;
      void main(){float f=max(1.-dot(p,p),0.);gl_FragColor=vec4(tint,alpha*f*f);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:c?No:$i}));const u=new Ot(eu,Pr.get(l));return u.position.set(e,t,n),u.scale.set(i,1,r),s.add(u),u}function gw(s,e){const t=[];for(const n of Pr.values()){const i=s.children.filter(o=>o!==e&&o.material===n);if(i.length<2)continue;const r=new Mh(eu,n,i.length);r.frustumCulled=!1,s.remove(...i),s.add(r),t.push({batch:r,list:i})}return()=>{for(const{batch:n,list:i}of t){n.count=0;for(const r of i)r.visible&&(r.updateMatrix(),n.setMatrixAt(n.count++,r.matrix));n.instanceMatrix.needsUpdate=!0}}}const qn={x:-.89,z:-4.18,r:1.34},vw=[[1.42,-1.58,0],[-2.14,.98,1],[1.45,2.84,2],[-3.04,-2.18,3],[-1.51,4.52,0],[2.54,-4.94,1],[5.17,-.61,2],[-7.46,-2.69,0],[7.4,4.8,3],[-7.93,3.22,2]],tu=[[16527703,16766246],[447926,16766243],[10441471,16747468],[16756234,16134749]];function ww([s,e]){const t=new ln;function n(i,r,o,a,c=i){t.profile([[o,i-.049,c-.049],[o+.009,i-.02,c-.02],[o+.043,i,c],[o+r-.043,i,c],[o+r-.012,i-.013,c-.013],[o+r,i-.052,c-.052]],16,a,.22)}n(.378,.479,.005,In(s,.89)),n(.416,.197,.45,s);for(const i of[-1,1]){for(const o of[!0,!1]){const a=[[.38,.01],[.384,.14],[.384,.438],[.411,.448],[.419,.47],[.419,.618],[.403,.645],[.38,.652],[.02,.652]].map(([c,l])=>o?[0,l,c*i,.078,.007]:[c*i,l,0,.078,.007]);t.sweep(a,5,e,o?[1,0,0]:[0,0,1],.3)}const r=[[.016,.704],[.103,.813],[.211,.87],[.293,.857],[.332,.795],[.307,.735],[.211,.709],[.046,.701]];t.sweep(r.map(([o,a])=>[i*o,a,-.058*i,.066,.022]),7,e,[0,0,1],.4),t.sweep([[0,.696,0,.064,.019],[.09*i,.721,.131,.068,.017],[.17*i,.681,.239,.078,.016],[.186*i,.672,.31,.073,.012]],6,e)}return t.organic(0,.735,0,.111,.094,.115,e,10,6,.018),t.geometry()}const ba=tu.map(ww);function xw(s){return vw.map(([e,t,n],i)=>{const r=new Ot(ba[n],$h);r.castShadow=r.receiveShadow=!0;const o=ui(s,e,.012,t,.78,.68,.46),a=ui(s,e,.014,t,.97,.97,.21,tu[n][0],!0);return s.add(r),{mesh:r,shadow:o,aura:a,x:e,z:t,id:n,phase:i*2.4,state:"free",timer:0}})}function _w(s,e,t,n,i,r,o=5,a=.54){const c=[[.82,-.11],[1,-.036],[1,.026],[.89,.1],[.13,.22]];return s.surface(5,o*2,(l,u,A)=>{const[h,d]=c[l],p=(A%2?a:1)*i*h;return[e+p*ve(u),t+d*i,n-p*be(u),In(r,l===2?.72:1.06)]})}function Ew(s){const{x:e,z:t,r:n}=qn,i=new ln;for(let c=0;c<32;c++){const l=c*Yt/32,u=n*be(l),A=n*ve(l),h=i.point(u,0,A,16777215);for(let d=0;d<12;d++){const p=Yt*d/12,g=i.point(u+.066*be(p),0,A+.066*ve(p),16777215);i.indices.push(h,d===11?h+1:g+1,g)}}const r=i.mesh(new Va({color:16777215}),!1);r.position.set(e,.016,t),s.add(r);const o=[[-.43,-.15,.68,.21],[.27,-.47,.86,-.19],[.24,.14,.55,.34]].map(([c,l,u,A],h)=>{const d=new Ot(ba[[1,0,3][h]],$h);return d.position.set(e+c,.005,t+l),d.rotation.y=A,d.scale.setScalar(u),d.castShadow=d.receiveShadow=!0,ui(s,e+c,.01,t+l,u*.84,u*.79,.42),s.add(d),{mesh:d,size:u,bounce:1}});let a=0;return{reserve(){return o[a++%o.length]},land(c,l){c.mesh.geometry=ba[l],c.bounce=0},update(c,l){r.rotation.y=.34*c;for(const u of o){u.bounce=Math.min(1,u.bounce+l*2.83);const A=.2*ve(u.bounce*Yt)*(1-u.bounce);u.mesh.scale.set(u.size*(1+A*.54),u.size*(1-A),u.size*(1+A*.54))}}}}const Rt={x:6.92,z:-.12,w:3.67,h:4.38},Ws=[[-5.92,-.87,1.04,2.14,1.86],[-5.08,-7.15,.94,2.35,1.53],[5.28,-7.49,1.06,2.19,1.84],[-7.85,6.48,1.1,2.47,1.95],[7.89,6.7,.96,1.95,1.68],[-.43,9.31,1.02,2.14,1.52],[-11.36,-3.46,.87,1.55,2.15],[12.35,.65,.93,1.57,1.83]];function Os(s,e){return s=(s-Rt.x)/Rt.w,e=(e-Rt.z)/Rt.h,Math.hypot(s,e)+.047*ve(e*5+s*3)+.036*be(s*7-e*3)}function Mw(s,e){let t=-100;for(const[n,i,,r,o]of Ws){const a=(s-n)/r,c=(e-i)/o;t=Math.max(t,1-a*a-c*c)}return t+.094*ve(3*s+2*e)+.072*be(4*e-1.5*s)}const Bw=Ws.map(([s,e,,t,n])=>`vGarden=(p-vec2(${s},${e}))/vec2(${t},${n}); l=max(l,1.-dot(vGarden,vGarden));`).join(`
`),Hl=(s,e)=>1-es.smoothstep(Os(s,e),.47,.83);function Sw(){const s=Ri({color:16711422,rim:0,gloss:0,declarations:`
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
    vec3 pavement=mix(vec3(.102,.104,.128),vec3(.154,.157,.19),check);
    pavement*=.93+.07*hash(tile);
    pavement*=.77+.23*seam;
    vec2 vGarden;
    float l=-100.;
    ${Bw}
    l+=.094*sin(3.*x+2.*z)+.072*cos(4.*z-1.5*x);
    if(l>-.3){
    float grassNoise=noise(p*2.1)*.34+noise(p*.64)*.46+.06*hash(floor(p*16.))+.07;
    vec3 lawn=mix(vec3(.13,.55,.079),vec3(.418,.786,.081),smoothstep(.17,.89,grassNoise));
    lawn=mix(lawn,vec3(.69,.93,.169),.62*(1.-smoothstep(.02,.12,l)));
    pavement*=.75+.25*smoothstep(-.015,.24,abs(l));
    pavement=mix(pavement,vec3(.043,.226,.096),smoothstep(-.082,-.055,l));
    pavement=mix(pavement,lawn,smoothstep(-.014,.012,l));
    }
    vec2 v=(p-vec2(${Rt.x},${Rt.z}))/vec2(${Rt.w},${Rt.h});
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
  `}),e=new Ot(new ls(160,160).rotateX(-Yt/4),s);return e.receiveShadow=!0,e}function Cw(){const s=new ln,e=13529911,t=15967059,n=8732963;for(let r=0;r<6;r++){let l=function(u,A,h,d,p,g,f,m=.012){const v=[[-1,-1],[1,-1],[1,1],[-1,1]],S=s.positions.length/3;for(let x=0;x<4;x++)for(const[y,C]of v){const w=x>1?m:0,E=y*(d*.5-w),P=C*(p*.5-w),I=o.clone().multiplyScalar(h+[-.045,-m,0,0][x]).addScaledVector(a,u+E*be(g)-P*ve(g)).addScaledVector(c,A+E*ve(g)+P*be(g));s.point(I.x,I.y,I.z,In(f,[.42,.76,1.21,1][x]))}for(let x=0;x<4;x++)for(let y=0;y<2;y++){const C=S+y*4+x,w=S+y*4+(x+1)%4;s.indices.push(C,w,w+4,C,w+4,C+4)}s.indices.push(S+12,S+13,S+14,S+12,S+14,S+15)};var i=l;const o=r<4?an(ve(r*Math.PI/2),0,be(r*Math.PI/2)):an(0,r===4?1:-1,0),a=r<4?an(o.z,0,-o.x):an(1,0,0),c=o.clone().cross(a);l(0,0,.4,.91,.91,0,n);for(let u=-1;u<=1;u++)l(u*.242,0,.427,.238,.74,0,u===0?12016681:e,.009);for(const u of[-1,1]){l(u*.405,0,.471,.123,.934,0,t),l(0,u*.405,.47,.695,.123,0,15239744);for(const A of[-1,1])l(u*.405,A*.403,.48,.042,.042,Math.PI/4,6832945,.005)}l(0,0,.465,.87,.122,(r%2?1:-1)*Math.PI/4,16758365)}return s.geometry()}const yw=[[-4.12,.49,2.62,.15],[-3.13,.49,2.47,.15],[-3.64,1.47,2.55,-.05],[-3.04,.49,3.64,-.23],[.74,.49,-6.52,.25],[1.93,.49,-6.68,-.16],[2.35,.49,5.87,.34]],Sr=1/90;function bw(s){const e=new lw({gravity:new M(0,-14,0),allowSleep:!0});e.solver.iterations=12,e.defaultContactMaterial.friction=.42,e.defaultContactMaterial.restitution=.095;function t(u,A,h,d,p={}){const g=new Me({shape:u,position:new M(A,h,d),...p});return e.addBody(g),g}t(new W0,0,0,0).quaternion.setFromEuler(-Math.PI/2,0,0);for(const u of[-1,1])t(new is(new M(.2,3,12)),u*11.97,2,0),t(new is(new M(13,3,.2)),0,2,u*10.97);for(const[u,A,h]of Ws)t(new Pl(.24*h,.42*h,2.3*h,8),u,h,A);t(new Pl(.48,.61,.61,10),qn.x,.3,qn.z-.14);const n=t(new Dl(.423),0,.49,0,{type:Me.KINEMATIC,allowSleep:!1});n.addShape(new Dl(.36),new M(0,.66,0));const i=Cw(),r=Ri({rim:.076,gloss:.036,fragment:`
    vec3 p=abs(pos);
    vec2 uv=p.z>max(p.x,p.y)?pos.xy:(p.x>p.y?pos.zy:pos.xz);
    if(abs(uv.y)>.345&&abs(uv.x)<.345)uv=uv.yx;
    float grain=uv.x*95.+sin(uv.y*14.+uv.x*19.)*.76+sin(uv.y*6.)*1.14;
    outgoingLight*=.983+.032*sin(grain)+.021*sin(grain*2.7);
  `}),o=yw.map(([u,A,h,d])=>{const p=new Ot(i,r);p.castShadow=p.receiveShadow=!0,s.add(p);const g=ui(s,u,.008,h,1,1,.41),f=t(new is(new M(.47,.47,.47)),u,A,h,{mass:1.2,linearDamping:.39,angularDamping:.52,sleepSpeedLimit:.09,sleepTimeLimit:.52});return f.quaternion.setFromEuler(0,d,0),f.previousQuaternion.copy(f.quaternion),{mesh:p,body:f,shadow:g}}),a=new Ti;let c=0;function l(u,A,h){for(c+=u;c>=Sr;){const d=(A-n.position.x)/c,p=(h-n.position.z)/c;n.velocity.set(d,0,p);for(const{body:g}of o){const f=g.position;Os(f.x,f.z)<.99&&f.y<.82&&(g.velocity.x*=.952,g.velocity.z*=.952)}e.step(Sr),c-=Sr}for(const{mesh:d,body:p,shadow:g}of o){const f=c/Sr;d.position.lerpVectors(p.previousPosition,p.position,f),d.quaternion.copy(p.previousQuaternion),d.quaternion.slerp(a.copy(p.quaternion),f);const m=d.position;g.position.set(m.x,.008,m.z),g.scale.setScalar(Math.max(.001,1.41-m.y*.75))}}return{items:o,update:l}}const Tw="data:application/octet-stream;base64,SQkK4ccfXgIn4c8hCQIo4uMbkQJH4Qge6gKk4YAdYwE44bceigSs4V8fWwAb4nAf6gYg4TIhZQTi4X8hZQat4V0iigCK4YkjTQNE4uUkggOC4nYbUQS94cocVASa4owcQwC14vcdT/9B4vYhY/+N4hUgAf/p4j0hwQdP458hPf614cEidwXa4sojXP+S4okjdwYT4jokSwGE4jIl+QFa43wawQMy4sAcyQU74g8evgY+4mMk5wQ65NAmrP9M5KMnHwHr4ksbTgFA4zcbrwWA4zYcHgee44geVf534+MjQgfc5OwlO/7A45kl0QVN4wAmFQRw5NwZHwI95JEamwCV4/wbkP+X5P8b2P7u5E4dEv6a4xQfTAie5dofPf0z5HgkWQd65WUZbgN65IMaGAaD5Z0au//n5JocLQhm5JMdaAge5Pwhcwiw5HsheP355IsjSwid5b4lhP3T5GAn2P6+5UcnMQVF5cQpt//k5DworgLQ5NAZBAUq5t0ZkwAl5QYbLAf35Nkg+wg+5tokHf0T5hElsQcQ5eolhAZv5oUo6fzC5RYp4P2s5XsqagGy5WUrJ/+F5mAa0waP5iEdxQhT5sgdmf2c5QYfEAm85hQk8/xY548nhQWJ5TIoxQNA5oksmv1F5hstXQCD5vMt4P715k4Z/gGq5koZWgRv5wcbDf9z5sUbDghu5hQcS/5m5xgfPP0+51Ej0giQ564i4/zT5zYkWgi257YnE/xx55UqnvuS5oIqAQPc5ngsW/yH52ounQGZ5zAudPzI57cZtQXA6EgaQAA+5w4fTAkA524gZAn65twhRQma6PMm8vvN5mAotAQ36JssCPsV57QsVgJf5wYvZABD574usP3c6EMx6f5q6F0ZZAOT6MEaBAdi6M4b8gdP6NscBv7v6D8fCQqX6AshXQql6NcjuPyJ6PUmFQZI6RUtnfrJ6FkudPvn6AYxtgBs6bsZRgId6dkZKwUw6PYdEwl16ZQdG/7j6AAgXf3/6Oki9Ql16N0k1Qf56FYoNwUE6d8qkPpC6KIqIAQX6S0xxv1B6oQaTAFM6p0byP+c6ZgbQwdK6ZobDf9m6T4dmgiD6qceWf516YsgiArS6eIhgAo+6hQj+gkq6hEjWv226f4kYweV6cEm3fuG6UIqkQQn6m4sQfoa6kct9QN96N4tAAPg6Skw3wKZ6bswf/xF6cgwzQHQ6DUxxP9V6mgaxQTR6hYdLv+L6vgdBwk66mAfQgoH65whUwoT6jAk/ggt6p8lagbz6lEmPPwj6ognXgWG6kIpwQT86VwqVvrV6psaWgOa60kcwwDX6s0cTgdY63IeFglo6x0ib/5O6ywjcwl169Ejzv2z6sUkBwdg654omwRK68Uo5PqJ60AtQfqq6/Uv4vqR6q8vhAOv6oAwgPte62I0dQIJ6zwzgfwB6yZJh//86qJJdgP46qZK7fy56l5LxP+e6qpQ0QCq6htNDwP76h1OEAa16jhO1P3y6gZPyPvY6gRR1QRZ64lUmQXz6p1TKQPg6vlSI/7M68kbigKr69ob5gSY6mMbQwYm7AkeYAY77Ogebwiq67Afwgkf7JEeHwD861oiEP+C69kjdQjN6/kjUgYh668ljwVw6y0sRgSj69oqM/pR7HI0fgMk6wo1agGG6/JGQQN+6/pG1/5066xIlPuB6yBIrAVK64hKqwaK63xLsvl962pQgPl765ZR6QcO7LNV+/k16xhTuvuH68xVrvwD7OhXbAPs64xXjf1i7BtZ/f8764xVnAFx7CAdMASy7Age/wER7HohogmF7JsisQUG7GckRwXd6ykmrgRL7CUmD/1p7P4oDgT57Hoopvte7eopA/t67SgukPq87DgvkvoV7MMuLwSX7M41YfzG6wU2uf2J7PZDEgAP7J5FHf0E7EhF0wJA7OJFPgY17D9G9/oY7MpH8AdW7MtJ7ffJ619MAAlh7MBNGveV7HlPBAsi7EJSpgn267VT+PgK7LpVkgci7EdXGAbk7JkevAOr7FgfqQX+7IogmQeq7FogvgjK7AAhWAUI7cEgkwJL7I4i1wjO7IMimwC57Iciugfo7CMjkAN27MsjE/+t7TImDv+47LUlqAMa7Z0nWwOX7WgqfgM+7dsriPrt7MQxYAT47fkwiPpm7fE5YP8t7cJCqgI77eBDsvpG7QJFzQjH7IVHBPhz7FFJ1AlX7XBKsPWp7JpMDgs67Y9Od/Wc7GBS8/ZZ7MxUOgkQ7ZdXqvgq7VtaO/257KpZdAMV7RgkiAAR7dQjJALX7S0mDwEs7QYlfwLR7YknbQIO7T8myf0R7XosCATC7cI1cPui7lA5TPy17Wc5cQK27dRBIv8J7mRBaAMQ7atD1wUz7chEafma7WZHWQsq7qFGzvVb7W1KBAzH7XBRx/T+7ONSXgsr7bZVD/cu7TVXsAkh7s5Zf/gq7cJZNga17ZFbyP+e7Vpb+AKy7msqtAK17jcsZAPu7TouKwTQ7c8wkARS7mg01PrN7jQ7nAHy7fs5yP3o7oM7Iv+H7Ro60wBO7dFCB/3T7ntAav2Q7oVB4/qe7l1BmgaI7rZCsPj77S9FJ/eE7pxIcfTx7mpKOw7U7dhMFQ0P7lhQbw3x7TVVPwxN7u5XXvYP7RJZifoX7k5bhwZG7ppbSvv77gldCP0X7qwmHwDH7lUoxv3h7ucosgFH7sgog/xp78MqSvzs7mwwmfqv7yc0gfpe7q40uARj7f80JwSG7iI5uANR79M6Cv0578FCgApy75BDBvaW7iJFkAuF7zFNIQ+L7oJRtvNq7mVTfg1q76xTEPMJ7jdVRPWN77lWzg247ohYnQvq7WhZOAlF7x1amPa971NcjPj27i9dxQMo74tdqf+27qMnK//H7wApDP/J7tYnfADI7yopXAAz8OAp+P1Z8PcqD/0O7zotNvvG8FAvQQTb78MuFfs/7y0xvwTX70A4/AT77904LvvR7kQ6GQM68C881f0Q8ME8Yf+y72E8ZACk7z0/hP9E7xhAIAXP705A7fnN7ihC1Qjv70pFLvQX7zBHeQ1e8K1GA/Pw7hJKhvNg8HFL1/Hq7j9NMfN8751RBA8k8IRXm/Me7wJbzQmF77Nc0we78BVe+/mE8IheHfx58KIpKAAf8JwqwAEt8JUsCQPg8HMsf/wO8Rgzhfof8GE2RwV58E06wPsN8MI7qwJX8MU8swGV8Aw9EP6L8KY9Jf5P8LY9+QAy8FE+rgHC7yM/DgKv8Gk+TARH8Ig+Af4k8FVBaffj8ItI7vFI8DRQ0fHW8IRVLPI48IJYmg3G8E1bFQwc8HRelQMa8fUp8f4Z8fgpcQAZ8eAqvAEc8cwquP2t8SMu1Ptz8G40UgVY8H45uwRC8b07uwMU8Rc81Pzc8LQ9KwM/8Uc+h/tP8JY/WgfR8IZAOQpq8Xo/L/i98ZRB+fRt8OVDNg258IdDa/RY8D9INQ+98H5PSBC38ChUzA+c8cRZdfMR8NxZNfVj8cFcdfZo8I9c/Qmw8MtdPQiY8btfE/7p8E5fdQCn8e0C5v+N8cICigQ28TkExQBe8YADFgaI8YAEL/4e8fQEfwUg8WgGov8j8TYHcgU38RAImACQ8e4IWwWa8X4IUf6M8SEIzwe+8acptP7C8cgrD/0q8cUsHQPM8XctwAMq8tkwA/um8RMx6wT78gY7Zvv28GU8GAPz8aw8K/w38ipADPb18DFGCg/r8cRFDPJX8sRKafCq8hVOA/Cx8bhS3PAt8vZXtw/x8NNe8QVG8uoB3f8P8pgCKQig8cQDOggc8hEDmf0B8mcE1wkX8hEFd/xT8pIGlAqu8S0HSv1/8ZgGcQh98pYHw/uq8lMInQoe8rgJsAZz8n4J7Ajh8ekJc/+D8osJ0/zd8fcJygHf8f0f3/8S8vofQf428lIgggLe8TohQQBd8tkjXAIy8qUhFf7F8nklp/1d8rYligBe8n0nFgNx8jEmLf/Q8TApTgA+8jkohP7T8R0q3gFe8s0ryQPJ8WIrqQJK8u4qI/1m8pwtBvzF8aU3vAVD8mA3UfrH8ts63QRz8Vw4jvqr8aY7Jvyv8vY8N/tB8Qc9cwMu8qQ97PrK8nQ+Bfg68YdBGAwa8R9LaxB08zdT2hHJ8vtSMPCH8lpXdPFa805aYvK+8T9aBg7S8jJcQvSi8n9dyAs+8lVfxQdl8kxg3wN58ncBpAGM8nEB/wWM85QBJ/0h8/sC1vuj8tkCDgot894E+Poy85sJJQrK8qYKnASW8pYLcAAH8wIMsf4W82ANGwAy8ysNmgES8/oQ8v/v8rgQGQGg8m4aRgAG8p4fNgHC8p8aB/8U84kfEPzT8mEhdfwY8zAktASF8vIk1wLm8uUojfzw8tssAwX68sYs+ft38gMvtgQw84swAPuS8uUxWwUH9I01PAYB9Ps2FQY088Y74wQ582A8RPuE8mc8qARN8k49nAXo8aE+qAi+8tRB7A338+8/kfR88uhDg/Jt8s5EnQ9m8sFH+vDv85FKhe8j8tVPVhGg8lVV8xBt8+NcQA0y8kpe/gk98s5emvh+8ihgSvxF8zQBBP8C9JAA3gDx89AAtgff8qoBcAgy9CgBcAmp8zkCyAo689EDiws584EFzwtx9BsG3vne8+0GUQw+8zYHx/pV8wQIngvr85MJBwtA87YKIgeG8zUJP/vu8loL+AKb86ELJASJ8+wLbP2e80gN6QLo8zwQTwSc8xIOaf4Z80oRjgKm84wUhv4p89QU7/8Z87QUDAG28n4bzQFO8+4UdAKM888apwMq84Mbjf3I8x4brfzJ8igg5ANk8w0lCPx88/UgZfu38wQn2ga78l0nvgRV8zMqSQZf84kpl/sH9Dgt5Poa84UuRQUT9KYwZQZn82MxugUb88wzxQUp9GY6RAVd87I7a/tE9KY88vk29LE+8vW+86tCX/KP8nNI/xBj8yBL7hG6899VOPDD8jddbPW987lgfAbj8sBgugDz84wAVQWI9OcBtPvR9O0BVQsA9IIDDwxJ9LcDZ/rq9NkISwyf9B0JYPpK9NYKAwk69FQLMQYP9J8MHP0L9F0MGASg87gR5QOl9GUUFf3e8xQVvQOP9DYccPtF87scpwPK8zIgeAUB9HIjWQaM9Iom7AdT9PYklPoW9A4pe/qZ9CkunAfI83AvBfuY9Bgxffr49Co6Avu+9Ik77fox9FU8ZwZ284Y+wArx9H4+IAyJ85xAeg2P9KJBFw8U9AZGgPAq9WZJlBLn86JPWxLy9BxR4e5k9eVYdvBP8xZbug609FFeBvUQ9PBfYQlv9JBhaAMF9F1hoP4c9WEAFP9L9SIA9ANZ9ecA5vzw9NICOAz+9N4CgfrR9HYHuPk49YYKdApb9HENIQQX9UoMBPyQ9HUOBf2b9DQRSAWc9C8RIv3A9BUV3ARh9JAarQRF9TcabfvR9LEfIPrU9BgfQwbY9M4qWQgP9ZMqZfkQ9dovGvq99Gk1QvoG9VU9b/fG81g9uggG9mVAwvIk9GpDAxAX9uZDbfAZ9GhGVhFb9U9Nru5I9bVUfhJA9JRXMhHQ9DZaQhBp9etbbg+M9SZefw2t9RZhGfmB85hgNPti9rQCNPr59KEE7AxR9iMFUfnY9ZsJHfpo9rsL6gbg9MILzAVE9dkNGAUG9hkPCPz99QgUGvxn9XQZeQX+9bIjDPnb9cUk8gj/9Gsk3/mZ9dIm8/jJ9ZEoQwlm9g4qRvi/9UgtEPkt9l0yovm/9F8zrAZq9ow1awe69d42SvqH9Rs5zAWD9to4pfq/9A87gwXy9LA7GgZ59mM7GPrH9V1EVxFP9TNcffL89sdfaPU69JpfZ/dL9nVi+/++9goAfwBj9VwAuAcG9ksB6Qqj9tQGRA0P9V8H5wxo9tMHVvkc9kMMZ/uy9bgMaQU09tAPMAYW9nARUAbe9v0Y4fpH9eAc8AWl9iEcJPoa9fgj+Acb9psuBQkq98UvZPiB9bAzH/pB9Sg2kQYC99Y5nfpt9rU6Xwaj9mhBBhCh9tlBXPFK9R5JFO8m+I5IN+6P9dFMFhMS9mhRPRNh9iBfzgzA9LdfoQrI9bNhIfvo9TViCf5j91gA0v3I9gAAcAVc9o8BVvt89jED2QxN9/UEUQ149jII/Qyx9m4JTAzT9fIJowto9icLcAm39zoM+fr29nUMHwYj9ywUnPsn9gwV5AXI9s0c2gYp9l4faAcM9oQfWPlS99wqQQp099ss1PcR9mQxcgj49s84hAZw92Y6Kfpb+Mo7zPd49tw8sAp09709vgzZ9mU+Z/R79v9Fbe/l9dVGTxKM9wtM/O0E9XdUQO/W9hpXgRLR9thZYRHh999blRD69phe5/ML9ihhxwh+9zwA/AeG9rMAqQnj+D0Buvvw+EECefrW9uoB3AvT+FAMYgZe98wQvgZh94wPk/v39t0YNwa+95AaS/qh95QiLfg/97MmxffZ97kuJgqT+EsyGfjj9hwzoAhj+G46DQjO+Ck7bfiK9xE97PUp9iM/ww2K+Lo+QfOu+VFEHu/n9wNQ1O2p91tUZxPt9npTXe45+GVWle6+9npXXe9W93lbD/Ef991dow7A9w1e7vKw+KRfTg1w949gSQvU+Bpi7vgh9j1iKwR8+QgAagVN94MDqPkE+r0Du/ly+WUHNQ179zsJpPmE+GkKNgvg99ILCwdS91MN9wWp+FIOXPvD+OMQd/v69zoVZwaq92Mamwbx9+YgLgku+Ckfkvgc9/AjsAmf+AclSPdl90onVAr39+E4CPpa9u45Awbv+ck/0fHh+A9HTROm96JJfhO499pMyxPX9xpZnO/09+xgtfZ/+I5h8gn29hxi0wZJ+AsFNvkM+XkHLvni+HoJSgyu+HYQ3wbu9ysS2Aab+DcUafvB+FEYvPqi+BYYcQaQ+OEbtPlv+IIcZQdw+bohm/cD+aAn4PZj+K4yrwmT9zw2h/nC+Lk47geo+R46qvhB+BQ7oghk96c72gg1+dg8PAwA+g490/R2+OlAVBDJ+LZCG/DV91BEExKI+atNc+0H+QRZcBJk+WZiOQhZ+J1iPPtv+fdi5QUS+OBifP33+AgABQCQ+mYA4Qeb+Z4AVAkb+YcBZws8+qcBZPuQ+fML//pH+T0NCwbs+asQovvp+bUbVgfh+d4bmvlT+owgLgr2+GgjkApL+aAnNAuY+KgqEvcg+TQuMvey+fwu5Qpj+Y8z/Peq+rA3C/g8+EE/3Q6c+XBU2BPa+o9XX+5g+TFbQvBi+U5d9w99+RddivGg+mgA0f6l+bIADP1E+1ICHfuv+iwCyAtt+SUEIw1i+qYEnvlX+kEFHQ3B+bsIswwb+rMIqfn9+R4Lbgn++bcL0QbS+mYMtAXQ+Z4NffsV+soPiQbk+QISuwbu+VAUjvuS+S8VYAaD+ZYZpgYB+sUdggjr+vgeIvh++vYjOQul+jQlh/Zo+VErLAtn+r843wg++s84gfjM+4A5xffO+Rk6wggt+7g6l/f6+G9CeREB+0pEyBKF+YNHI+6u+qJKa+0/+jZNXBSw+FZR/hPS+h9XcRNV+x5i/Ql4+iAAIAId+z0BKgri+eQCngxW+/MGswxk+30Gzfl6+9oIUfpF+64NLPxe+80WsPsE+loY2Po3+0Qf0Akd+qYoePZh+uwyfffV++w1Vven+hU+YQ4u/GBBPvBE+oRJEBRe/HRUd+0A+fBT3+02+h1fcw7z+v9gHQwb++FhPfcW+11jbfzb+Wtj0v9M+UhjBQP4+54AugCr+wIBp/1c+00EoQxh+6MIOQzR+hQKMAsT+6ELOwZI+90Lu/vF+lENjQUM+ycRZwY9+wwVzgVX+v0WLQbq+g4ZTQbP+qoaLfrJ+y0d+/gt/AEnC/Y0+/Itg/aV+g0yrAqV/Boy1/bq+kk7PQqT/KI7Lgs4+8Q7fvaC+y9AghCP/P1B1BFD+xFHthNY/FJGDO7f/MRPqBSC++xQMO2D+x1cSxGv+8JdovH6+25ehA9n+/te1vIP/n1fpg5P+iNgc/TK+3oAXAX++/4AfQj/+y8C9wqO/CIDg/sw/JED3gsM/FMEgvpV/IYJtgq0+8kK/gh7/AsLoQU6/CoMrvzb+3EPlQWS/IUNS/3F+0YUW/wA/BQXZQX8+3oYg/tF/LUauQao/cka2/pv+8QbfgfK/KogzArx/esg7vZQ/AQjawvB+68ivPYT/CUo8QtJ+14rsgtz/AArC/az/b863vYc/KY+dPIq/PdbOvC8+whjT/rZ/BoBZgDF/PwBFf1Y/T8FovuB/PIG8gvZ/CkH9fq2/AQJYvuS/JYK6Qcu/UsLpAMB/MgLHgXl/MoLZP38+1cNugTj/EANmQOg/AgQLf1U/WQU9/20/HISHQV7/DkV5gQw/SwXXQR8/A8ZsQWV/N0ZGvuJ/YUcd/nZ/f8eyfdS/RwjY/Y6/D84pQn2/FY4Yvfb/cs43Alk/U9MCe2c/hJRAe11+9dSVxQu/TBXqhOO/PdZlhLv+yhaRO8l/X5gRg3i/PdgJPVW/g5i+fbY+xxjKwfc+7RjqAE0/VgBGAab/eEBCADx/IoDBwu0/T0Ek/xF/aAJAwn2/dcJ2ANx/eUMMgJh/HAMWwRm/TkN3P4p/ecPbQSL/PUQWgWl/RYRf/6e/CcXcPyF/fIYUPwH/KgcOwjR/p4cmggV/bgk1wur/Z02+fZ9/CQ6zAkQ/tQ74PXC/WVEFhNL/aRIdO1O/ClKYhTA/aZXHu6f/c1brRFi/btiwPg9/mBjogbv/SAD9P0I/kUCKAHt/S4CRwZf/joD4AZJ/SUC4whK/Q8DOApC/mAEmwiH/t0Epv7u/b8G1Qlg/c0E2Aox/noGKv2A/pgHNf4h/lUIWQhG/TAInQo9/ukInwbC/YYIqfyc/fUJNgad/XsLy/7b/VcLegCv/TkLOgK0/QYNoQAD/uwPtwI2/sARXQIe/u4Qmf/B/XERuwMq/vgUTQEI/roUuf+Y/dEWv/2r/XgVLgM0/qgWHP+F/s4Ydf3O/TQZ8QQ8/xQacPxJABgovfXi/qQovPVW/CUtwAuC/tAxlPZY/8U49QkZAB85Hvcj/Os8PQ0e/p9ADhFu/WJUTxT4/ZZfMvNr/2ti+AnS/bZjZATH/L5jkf6X/pgDawGP/uIEmwfE/vEEtgTQ/poGsACx/kgHMQac/qsI+gA1/pAJzP5X/v0QKAFe/kcWpABE/icXngK4/qUYYQPl/g8YYf8A/0oajAXq/mYbl/qM/U4exwmB/0sg3ArV/hIicAvU/t4k/PWU/tU4K/dJ/W9H/xM7/91ab+/u/vQXZQGV/7cYOwF6/28ZzQOD/xkZbv5W/iMqKgx4/iEtBPZs/W8xUwvs/2w2eQp1Ac86svYQAKE7fguI/SE9B/R4/nI9Iw6BAOxGwu2iAGpW8hN1/mNhBQzZ/uBjfwI0APYYfAEyAIUZ6P0tAPgY8v8tAIoZqAN+ALgalvvu/U0bHQfMACUezAnT/molEwzcAcUq1/V9/x8vxwvcAbUxlfZKAJE2w/bKAOY5D/d6/xU6IgpHAiQ9APTg/vI/G/Hd/i1EpO7zAS5TLe2K/h9erfGpAppgLQ1gAmZjcwYp/5djAfw9Adtj4f7NAEsYygDVAJIYBP/WAPEYKgNbAUcZC/3BAJkaDgYiAVccXQgQAYMfdvfC/gE7vQqf/ko/CxDR/uVBx+9yAPBCgRLbAdxJN+2FAblN+OzpAupUNBQPA/JXahMNAnJb6RHr/3pdlBCHAR5iHffLAS1jF/qUAeBipAg6AVkFOQBLAXQE8QWHAegE3gdPATgGHP9EAesGyAVBAaMHy/9/AZcISwNyARIXZwBSAkMaSvt2ATEcxfnpANYdZfi5AcUimgvLALIiWfZjAWwoMwxhAhU6+QlLAIY+VvLIAtlCUu/A/hVMrRTGAAFWpO1qAOJg1fQbAhUCGAFiAdQD/AD7AbQDAAnVAVIEn/3/AQ4HlQlfAtUF/vvFAUAHSf2hATEHRAiNAUUIqwaWAYcJgwAOAmcJ6QYSAkEKwwJSAj0NAwDkAR4QZAKpAbIQ/wDTAaMT8QHcAdUUYwAmAt4UGf/eAXEVxAFTAv8WvP2SAV0XEP9mAasXQALkAp4dr/iDAi4h4/bFAj8mAwz+AocyzPa7AcI45AnLA789Rg7fAQdAoRBoAhxBUPCVA59FQu65AftFqhMJBMxLLu10AKFRsRQHAu9YlO5dAQ1dzfCTAxhhZfX4Ac5jTgPsAjoB6QDPAkwB8wOvAu8Bnv4MAiQCagU4AsUCGP6mAQEDeAbqAjcDFvyoAocDZArCAgQHAAsYA9MGAvtrAvsIRgnrAt8Iu/vkAf4I0v3DAvQK7AOBAjwKVQWaAgIMfQKrAtwLSv5IAscLuv9FAtoL8gCDAj4NZwIFA4UN3/2BArMP0AP3AcoQcP8YAq8RZwNvAvQQV/6XAi0VtAMZAqAWEgOLAg4YcARZAusXI/3WAagZIwUDAzoZtPvVAqwbegeGA8se5gmAAmcgywpuBK0lRPb9AoIm8vVRAo4rCgzmAWUxXwumAt02C/fqA+M2XvcABOE4uve1AdM71fXzAIs86gwZBOdBuhEvAr5CVhKkAnNHABSyAJtJcxTgAXBMrBTiA6RW8+3bADdZCRMgA8hc9hC6Akdf0A5yA95h5AraAoUBhgf2ApACGAqhAvAE3ApgA0sEB/u7A1AIq/oYAy0KgQidA58Jegp+AxQLYQVMA9YMvAOzAl8RgwSSA/EQ8vyoA1MU0vzEArkU1f27A08WZfzOAkobVPq1A/Eij/bsBDsqQPajAyo2KwpQBLA5xvc1A2A71greBMA7ifYyA8g/WPGdBDlC2u/YBKNE8hI8AsFRnRSGA1xaTe9xA7tct/CaA3deK/L/AcJfYPOmA6Zjsv3WA6sA1AWRAxIBBP9+BNcA8/2wA+4BQQpeBMUC+/qcA/sD4wtnBHIEjAxeBFcEO/paBIEG+/kkAzQILQtLBMcKBAnXBJcLRAatA9QLl/xHBNwNfvybAxQQWwXDAzASkQW6A68VCgW6BOwWmvtpA3oYWAWVBGcZ3frhAvwZ7QW5A8kawgYcBFkccfkIBSkeDQnnBIceUvhLBJQuffYFBQc9lPS2Ark+eA+cBcxAwhDHBdZDPe8mBTlI6xMvBGJLeBTLA2JPmRRYBDpQJ+0DA4VUbu2MBHRfWPNqBRZh2Qs7BUJicQlRBHYAZAFdBPIA7AjfA8wBgfwWBZcB8grbA/sGNQxyBEAIRgwtBZkHovmFBDIJvwsqBY8JUfoeBbMLa/ufA7gLwARcBG0MEgVKBUgO4PvgBGwQSwb0BMMT/fsfBVEV8wXwBb8ZqAZiBY0gPwqZBDkkeQsMBJYo7Qt/AyQurQt/Bcoyb/cjBLo4ZgmXBA46bAnnA7s6Qvf+BE47RwrJAxVIpe3FBalY2u7oBe5awBE7BD5i3Pe5BQ9jWwYpBY1jGgOwBdoA4PyaBQsCBPuFBcsD2vlEBdUH2wz+BXkMBwaDBEMNIAVKBqsR0QYHBZcSTgbZBXkaKfpQBcwcEwi2BTIfI/hnBsghj/c9BlQnnfbABYMpiwvoA18xJAuJBZM27/duBl06kfiBBptGZO6BBo9U4e3DBNRZfhLsBAlfvA4/Be9iXfofBhcASQAVBnAAqAjRBO4CMgxvBnAFSPk6BSUKJAt1BncLzvpnBk4N+AUNBv0MZPtsBgoUgvsxBR0YIwaAByAYwfrmBW4bRAe1BTkyiAqSBw0x8vdwBxY9XvW/BGo/0/GaBjpNfe3FBQ1Sbe2xBTFSRBTTBqJX+hLIBUJbHfB+BlxftPP9BvBhVfiNB/ViNP3kBlcCavovBoAEMA0FB1gKUwubBscL9wZHBisLVQkQB2MRfvttBm8VWQZgBowX9PoeB7AaFfq1B4UeQwgvBYkiAQs3Blkk7PaRB2klTvfLB6YoLfdzB3Uq5AqtBqsuJ/cnBlM4n/gkBnM4rwioBm85EPmyBb48hgynBvE94PN7Bik/MA/zB9w/VPLJBi1J3e1AB0ZOFxRLBpNVpBM4BmZdARAeBuhcRvHZByFhrwoIBZtjIQDdBQsAewQ4ByUAMAfaBl0BKAsZBlACKAxHB4UDr/lqBt4HWPkSCFAMYQaYBnEOePvGB3ER5wbOBwMUdPunCLMrwPdYBrEu6woFCZMx5vhjCBs00wj1BsI5Ogh2B7Y71Pd9BwRDrxGtB+VBtvA8CO9EYe+rBq1GSxMBB89fMA1JB/thBgkOB3EAkv3fBwQDywzkBiQICQ1DBz8JqPn9BwgM3/ojB9gPwQbfB7YOZ/u+BywVbgYOCAgamQaBCG4cFAfIBy4fkPgQB/sgwQmnB2UjQwoHCCYiFfi5BtYlFwuyCL0vsAkJB0cyDgr8Bqo4JAjjCEo6dvpsBwA7vAiZBvo6LPjYCB4/bPN4B9s/hw9ICXRMeRO/B2dS0RMFCCxWlu5MCE1eeQ6yBgJhLPaEB11iHvpnB+tiCwVPCkUAlAc5CZwAcAnTCQMBRvyEB0oBn/uBCd4ByQtYCXICV/pbCZ8EX/nPBtQGSA3ACIMHJfm2CfYIsfkCB34JTQw7CDoNDgYDCX0OlPv8CBcVPgbnB7MXcAbmCEUah/qhCSAfS/nsCEMjfgksCcUjePgjCCE2WPlgCZM2APqVCMI4Vfr1CCM5dQZCB1U6RwiKCQ07afohCrU7H/ogCKw7Qgm+CA89kwu9B/M9aw0nCoRGeO+vCFlRDe7HCVtUwO4KCNdYPRIGCNVbnhDTCB9dU/JSClVgTPd8CbRh8fmHCQMAAQWrCYECYgwxCcUFTg1gCR8LkAlhCdMLCvtKCkkMl/sXCZ0Qngb+CRYRGfwICUoUqfv0CGgnIwqcCSMupvjBCcE1NwftCYc++gzVCUZA3w4XCW1DWfDNCFFFRRI8BwFK1xO2CaNJpO4eCtBXzO9nCDhZue9/CsBc2w7nCPJhowfXCTFiGv0ZChpingRqCOViTwGVCQUAugCyCu0CWfrkCVIEKQ0OCpoIwAxxCcEL4gbDCWEM6wWACXgNvwVdCngOLfw6CukQIAZeCkoUS/wgCngZxwVOCtcb+QXDCXEffwdWCqgfh/lFCnAkvQhjCqQmAAn0CQsofPjBCdYreQlPCtsy//lnCpE54fqXCQg7tgbeCkk8yPnMCgU96/flCao94vXICVk+3PScCcFBIRCCCrxGGxKXCnNLvu4OCaFMG+4cCUJV/hLfCRla+RDACZBa6PDbCGNfyPSHCkZftPWtCUsASP45CksBxwpLC5ME6/kaCmEHJA1XCicHaPlrCs4JwQuGC40JrvrPCrQKJAruCmIN2ARVCh0VmQVZCj8aMPtkCvMgiAc0Cg8kLvnSC9ckt/rPCgYpvgjCCpIrUvn3CUcxcghdCns0GvoLC5A2WAbxCQQ5+gVECro63wWDCsc67fonCq87FAclDC0+Ifc5DNQ/1fSYCapDRhE8C91Hme9cCnJRFBN1C3NRF+8BC+1WyhHQCllctPLQCYBfLwzYCiphjQePChliBgBpC1wAfAaZC/MAnf1rCxoBvQlnCyACVPvAC+AB3grxCroCMwy8C5kDQwzMC8EHGvqTC9EIDAxNC0ELvQcWC7sLzwVwC+IOIP3oCn0SkwWCC3IUQP3MC3waggScC1IdRAXcC4kaV/zNC0kg/QW8C9MfjfqaCxQj0wY9C/AsAggXC9ovN/qvCwAxnQa6CpQzEAeQCzwyg/r3CgQ9mAljC34/HQ2UCpJBIfLbCWBIyhKYC/tUCBIuDFdWUfCIC81dHA20Cl1g3wkFDfFe8wmDDC8BZP68C3IA0gBZDGkDCvu3C1sFnwy+C7IHbQyHCyMMbPwUC3AMBQXdC1wN1QODC5EQFAXuC8UNl/1RDGwUbP6hCw0VeQRdDAYiSPtyDCYnZ/uCC0Ulmge8C1MowAedC1ooEfr3Cxgu8fpRDEky9gX6CwE1XPqvCoA2PfrWDIY73QQBDL46LfvpC1k8Rga+DGRC8PLZCw5CKA8cCwJEyBC4Cy9MhBK/CnNL3xKwC0tUke8YDTxYlPEfC9ldVPRODexdYfabC5lglfmCCzphuPsvDN5g+wWHDCYCWfxHDPIEevoUDQMHGPvqDL4IZ/teDDAKygmZDJcLY/02DAUM8QO+DEEMYP5hDH0NCAOPDEAOx/5XDAgS/wOCDPAU/gKPDEUbhQN7DHMffvtrDBYkyAXBDFUr3PuTDPYutQWpDKAti/seDUcvYfvmDG4x4PqgCwM1XwbYCu85hgUsDYI7o/vhC+Q7AfvwDBM9qPq7Cxk+3QqNC6ZE3PDRDAhITREdDX5JR/DRC9JMNu89DdpXLxDjC2xh0v6+Da4BnQTeDJQB5wgXDS8BsQCbDb0B6QZxDMMCNQswDVEEhPsDDW4EfQvPDHYHpgtuDbQIKApoDPQITgsqDWMKQgfaDAULkATeDBoMcgLfDHcN0v/VDKUNkwESDTARcAHBDPUQIwPoDMAUKQHXDMEU9v+3DAMVXAJFDQkb9f75DNIb2AK+DLMaov1xDWcfFv3sDCsgbAQ7DdkghfwIDRskagTJDBQlbvwiDc8oSgV4DBgopAZvDUwq/vxKDIkrwgZADcMu5wRJDTotB/yRDXEwAwUKDqY4gQWbDn84mvofDdg64ATFDCI8JgXVDOJAZQ2fDe5DlfIODVhRxxE3DYhUOREXDI1ZHhDfDG1anvICDRtcDPTIDEheUAtDDXxfVvlpDT9gX/yGDAxhVwOkDaAB3QDqDPwAOwXGDT4CuP7pDdgCsgjHDSwDMv3wDRoFjvzuDfYECwqiDfMGowr1DYwHhfyrDYkJaAgaDoIJDQa7DcsJo/1XDb4LEwBIDbwLPgFmDawbbwEYDpofBwB6Da4bMwD5Ddgfsf7xDQMgwQF9DWcgXQPXDXEhIv6yDT0jQAJXDXElC/6lDTslLwCpDaUmaP+FDYAlswI2Ddom0QTdDa0pwAL6DSEq2v1RDQ8siwT6DY8rJAP0DYkt9APwDaMsiPwXDu4ujfvyDl8ymfroDpQ3kwV6Dbk3VfpfDps7KPyvDYY84ftwDQU9egXwDaE+1fj7DGA/gQvbDiZBjgsODv5BWfTBDRhDcA6PDmhGKPKqDfREnA+yDVFPPvAfD+RPSvG9DYtTmvDEDApbsA4QDQVdpwweDaNfPAiWDXBg8AF/DucCIgKDDvQD6AezDtgDfACbDS0D8QmADm8EXP50DtsGiQiwDpsGev5xDhMIH/6xDgwIJQYQDkIIGAl8DvYIev9UDlkJLgMgDiUhHgD2DaAoZQEEDsIoO/+YDrYptf+GDg4qBQGYDkErOALeDk0rXf3eDtgsZvzxDvIvFvt3Dv87zwMGD+08Sv3uDqQ97/wjDdM9aQh/D7dBWvapDRtHNPG7DrlKLPHnDdpKIhHIDdNOXxH+DiZUBxCMDr1Wog9CDp9b5Ay7D/JbFPfjDVVe4vdHDnRfFQZnDtJf1P6SDjAD6gXiDvIEmAHdDqkHywDgDiUF/gXhDuYGBgWgDigqbP5GD/EpdwA+D9wpx/5NDwwr5wFoD+8ttgOeDr0tswMbDtI1vgVWDxc8K/1rDsg80gNXD/k96QKpDtQ9iQSCDhc+X/vdDgNAs/c1D2xCdQx6DytFl/OJD6tL8Q/cDnFWLvL6DoBZ2fMbD2FbjPW9DhVdlgpfD2deLPv9D3JeKgI0EFYqyAHzD/0s0PsoD+swxAQYDhwzYgXKD2M48vqDDug6ZQSiD2k8QgLTD8U82f7ODw091gCqD6c9J/98D2o98QFVD34+s/z4D38+uv8XDy4/1QcRD+g/dwkbEehFIPXbDqpGaQ9LEGBIFfNqD55QHxBaENFRgvIYEJxUyfLZEKpWXPQ7EIldVfuUD65eQQS3EF8ot/9eEAYpc/7oD1IprP8dEFMqEv0VEHAsCAOKEdwt+gM7EsExoAQeEKU43gTBELY5+AMvEMQ5uvudD807AwNdEaU6WwJsED88pv+VEJA/oP6uEJtAnPriDw5JLg+LEDFPGg81ENRSLg80DwRZ9Q2MEMFYLvWrEOdZT/amD+ZcV/i5DzpdlAgHEJld0wYNEFZesv5AEb8nfQBDEHsp8AA5EdMo0gGVEQUpcfxmEuAxoPoQEfw44PvbEFw7C/6ZESA7VQBYEC48JgEgEAE/jQLYEOtCgApUEONDdPWAEF5GkA1UEtRH/vXyEKZI7g24EANL/fIjEY5NPPPSEMZVwQ05ENtZIQzXEUJZ8QmoEGBbuglTEXRcM/xLEVgok/0SEQkr1wIJERYrwfuQElUrsvoFEZUtGPt+Eo4uk/rXEcM09Pr9EHU4cgQAEkk5AwM6Etg59f3/EIRAqgUpEthCQgfwEGhBKghOEpxCgvsaEWhCQfgiEvpEjfddEF9EmwxTEnhLuAz3EMxLhA59EbBSvw0zEZlXXAyBEYZamviREZpbCwc3EdlbH/oEEv1bH/86EQRdMQMTEmZbUwUTEl4mpP/0EbcmKQGMEjImaP75ETwodgKYEhcpf/sREjwsuwP2E0AsNgQgEqw0fQQGE4c0fPugEas53PxdEtM50AGFEhQ6a/8QEn9BxP4bEpBB7QKaErVE7/gJEtNHKgwREu9KqvSaEXVO5A2AEg9QDPXfEfBTtvT7EeFXz/a3EphZAwcMEwkfgAMvE9YgSgX/EsAguAc0E34gXQgYE/of2AH1EkUhRQPwEm0jRAIxE2gjLwA2E7MjuQObEu0kMQGNEvolQAKbEqQnEgNUEuspUgMAFJ0qTvrwEiM2iAPgE4E0IvxxEhtFoQnXEk1HYwqLEwhHQ/l3E4pL/Pb6EolP3AuvEmZROAypEiBWvwqZEs5VpvbyEsNXzgjhEuVXy/iwEs1Z7/pzE2VZ9/6qEuda5AJ+Ez0dfAKsEwUdsAR8E0IeKwHBEzceQgZeEz0fxwWKEy4fSAiZE4whOAmiE2QfXQBgE0EiWwVAE1sirgcfFLoj3wdAE0ckLP/VE3cjtwU4E3klgwMGFMcjYf4oFNYmmgTvEzMm1fxzE1wp+AN1E3Ap4/oiFKksLvqnEnUvkvqzFDk04vzoFgAxOgHFEqJCjwKrE25EuP9kEzREpwRpE1BE9PxWEy5Ftvp5E9BFYQedE2ZJ/vdtE5pJPAq2E8tOUPd2E+VSN/fxEulSjgvOE6RVOwiYEwVWEfnZEjxa9fyhEyFYvwVBE6RZ9wNEFFUcCgERFO4bxwJ0FG0d0f/EFLEe8/4wFLcfnwkFFD4iDv8SFOIiIAl6FXIjX/3hE0klmwRcFYMmDvxiFNMoeQTgFNIo4vqFFBwv+wMkFO0ymQMTF2AxwP6lEtw5ggBAFLpGxvxhFIVGvAIqFAJH7wWhFGFHO/8nFABJ/QdEFAtJHfpPFK5LlQiBE9VLqwouFB5QKgltFP5MPPkDFCRRJvgeFD5SBQnRE3xXuvtZFOJWlv4yFJRXYAHPFPYafgPAFKkbpQVYFRYdCv9WFQweGQl1FIgeAAmxFH8hMAq1FNwjwQjsFGcl3AVfFa0pqwR/FRQrJvpqFcQvfwNoFNYv2fpUFAE1egIFFhIy6gEvFh0yX/3lFMpIVQO7FOpJHgbmFDBKQPxPFTdMHwMdFRJNSQU+FTRNWP3/FA9RxPuZFF9T4Ab8FLpQJwZiFGRTBPpDFe5R4P79FHBURABxFHNWpwOeFEJV3gSFFGFVV/zuFQoaYgO5FYQaTwGZFaoaUQVjFbwb9f+zFFMdSwdtFp8e0/0YFpMhjgqAFSwiuP14FVojwQkpFqIkGwjRFLEkdgYzFjYlFQdNFZAmgQVlFuYm0vsOF4MszAP6FRYtZ/o8FfxKJf9cFUtQWQIzFV9SFAORFugZ3QTDFgAbnP89Fh0bvAZBFg8dTwjOFRkfIQrVFXkgkgq2FnQnmgXgFl0refphE1suOgR2FzQtCfvlFZcw6PtLFnswigIYFzcxXQBbF2sZbQP2FsoZawFzFyYbbQf3Fo4cWv59F8cdBwmlF3Qf5QlEF5ggWQrIFskjWAmRF34mEfyNFk0p1fqBFnouEvv3FuEwYv1CGIMan/9VGK4bkv5bGOAc5/2UF20fUv1YF0Ej3fwUF7Il/gbuFisqhgT0FysqOPspGCgsQfvVF+0Z/QV5F50hPAoPGY0fIv3nFvUi/AlTGNIjoQiZF6wkBAgIGL4neQWNGBMoJ/xpGHMq3gPRGLQtxQGJGLEuKP3RGOsubv4zGWUuyP9PGcEt0gB1GGAZ4AESGesZaQDFGVUbuAetGB0cSwjTGP4eRQlaGcUgTgkRGV4iGwn+GR0kQgjVGC8kz/zSGXslIP1jGY8nTQUCGccogQQdGc4rM/yfGJIsuAK3GJ4tXfxMGmkZMQJAGTkZSQO0GFwZxAR7Gi0bH//oGIwaBwfvGa4d6AgQGq0cE/5SGXMlcAcAGukniwRsGXQox/yWGTssDv3QGRItff7JGlQaQQDKGusaFAcxGvkeX/1BG38l0ga2Gh8ojgMHGjIoZv17GWYqAQNsGuQpd/5fGokqMwETGlIsmf+GGnwZTgSyGnkcQAhjG60cdP7jGywf5P0iG2sg+gi1GvcgP/0xG0QjYQh4GtEkef0bG4glFP7TGm4pp/8aHCsaXAKSGu4ZwQW+Gz8aLAHNG6AdVAgYHNUdXf4iHPkhUAiKG50mDf8xHDMmzwR5G9UnSgLNG34nKwHmG/8ZIAQjHLcavgUcHMMbEAdYHB0fVwgiHKQh4v0RHfQiRweXHEkk3gbCHBIl1QUgHT0bowEWHWobcQURHeIaZAMJHZUcyQZGHN4bh/97HU0cmwAgHe4dJP8AHYgg4gciHUAgqv4YHRMitv7KHPojEf98HRkkJQB0HSUlIQTvG/omWABkHWklewK/HY0cowVnHcQdDwcVHvYgyv+5HXsh/wbmHVsixf8SHgUkfAG/HcQblwIKHjwcGgSkHr8dKQR7Hl8dRwKIHoAeLgG7HU0fEwf0HX8e7/9UHv8hxQVAHjQjAQGpHfEjswV2HncelwXZHvceXwLpHsQfOQSrHmIhKQFvHu4f+wXnHnEhpwPkHr8hbgKaHl8ixQRFHoYjlwRzHoYjEQMAAAMABQAAAAUACAAGAAAAAQABAAAACAALAAEACAADAAQAAgADAAIADgAFAAMADgAFAA4AGwAFABsAHAAAAAQAAwAGAAQAAAAHAAUAHAAIAAUABwAJAAgABwARAAYACgABAAoABgAVAAgACQAVAAsACAAYAAoAAQALABgAAQAdAAsAFQALAB0ADAANAA4AAgAOAA0AGwAPACAABAAEACAAAgAGABAADwAEAAYADwAGABIAEAAGABEAEgATAAkABwASABEAFAAJABcAFQAJABMAFwAKABYAEQAYABYACgAVABcAHQALABkAGAALAAwAGQACACAAGgACABoADQAaACEADQANACEAGwAbACEAIgAPABAAKgAiABwAGwAcACIALQAtAAcAHAAQABIAIwAjABIAFAATAAcALQARABYAFAAkABcAEwAXACYAHQAkACYAFwAYAB4AFgAMAB0AJwAZAAwAHwAnAB0AJgAgACkAKAAgACgAGgAaAD0AIQAxACEAPQAgACoAKQAxACIAIQAPACoAIAAQACMAKgAqACMAKwA0AC0AIgA1ABMALQA1ACQAEwAlABYAHgAmACQALwAYAB8AHgAZAB8AGABOACcAJgAoAD0AGgAqACsAKQAxAD8AIgAzACIAPwA0ACIAMwAjACwAKwAuACwAIwAtADQAQAAjADYALgAUADYAIwBAADUALQA1ADcAJAAWACUAFAA3AC8AJABDACYALwAlAB4AOQAMADwAHwAnADwADABOADwAJwAoADAAPQA+ACkAMgApAD4AKAApACsAMgBLAEAANAA1AEAANwAUACUANgAlADgANgBCAC8ANwAvAEIAQwA6ACYAQwBOACYAOgAlADkARQA7ADkAHgAeAB8AOwAfADwARgA7AB8ARgAwACgAUgBTAD0AMAAoAD4AUgA9AEgAMQA/ADEASAArAFYAMgAzAD8AVQBWACsALABJADMAVQBKAFYALAA0ADMASQBKACwALgBJAEsANAA2AEwALgBYADcAQAA2AEEATABCADcAWAA2ADgAQQBFAEQAJQAlAEQAOABnAE4AOgBHAEUAOQA7AEcAOQBOAF0APABPAEUARwA8AF0ARgBQADsARgBQAEcAOwBSAFMAMABTAEgAPQAyAFQAPgAyAFYAVABVAD8ASAAuAFcASgBjAEAASwBkAEAAYwBlAEAAZABlAFgAQABDAEIATQA4AEQAQQBNADoAQwBdAE4AZwBeAEQARQBPAF4ARQBGAF0AaQBGAGkAUABRAE8ARwBRAEcAUABTAGEASAB6AEsASQBjAEsAegAuAFkAVwBMAFkALgBYAFoAQgBMAEEAWwBEAFsAQQA6AE0AZwBEAFwAWwCBAF0AZwBeAFwARABpAF8AUABrAF4ATwBrAGAAXgBPAFEAawBQAGoAUQBQAF8AagBSAG0AUwBtAGEAUwA+AGIAUgA+AFQAYgBhAG4ASABvAEgAbgBVAEgAbwBWAHAAVABJAFUAbwBJAG8AhwBKAHAAVgBXAHAASgBxAGQAYwBMAHMAWQBMAGYAcwB+AEIAWgBbAGYATABNAEIAfgBNAH4AdACBAJIAXQBeAGgAXACSAGkAXQBoAF4AYABRAGwAawCWAGwAUQBRAGoAlgB4AG0AUgBhAG0AeQBiAHgAUgBUAIYAYgBwAIYAVAB6AEkAhwB8AHAAVwBjAHoAcQByAGQAcQBZAHwAVwByAGUAZAB9AFgAZQB9AGUAcgBzAHwAWQB0AH8ATQB/AGcATQBmAFsAgAB/AI8AZwCAAFsAXACPAIEAZwBcAGgAgAB1AGgAdgBgAHYAaACSAF8AaQCUAHYAYABrAJQAYABfAHcAagBfAJUAdwBsAIIAawBtAHgAeQB5AG4AYQBuAIUAbwB7AIYAcAB8AHsAcACJAHIAcQCKAHIAiQCKAH0AcgBYAJwAWgBYAH0AnABaAJwAfgBmAI4AcwCNAHQAfgChAI4AZgCAAKEAZgCTAF8AkgBrAIIAlACVAF8AkwBqAHcAlgB4AJcAeQBiAIMAeAB5AMEAbgCGAIQAYgBiAIQAgwBuAMEAhQCFAIcAbwCHAHEAegCaAHEAhwB8AIgAewCaAIkAcQCIAHwAjACLAH0AigBzAIwAfACcAH0AiwCOAIwAcwCcAI0AfgB0AI0AnQCdAJ8AdAB0AJ8AfwCPAH8AnwCAAJAAoQBoAJAAgACPAJEAgQB1AJAAaACRAJIAgQB1AHYArwCRAK4AkgCTAJIArgCvAHYAlAB3AJUAzQCiAHgAgwB4AKIAlwB5AJcAwQDBAKQAhQCYAIQAhgCFAKQAhwB7AJgAhgCkAJkAhwB7AIgAmACaAIcAmQCbAIkAmgCbAIoAiQCNAJwAqQCOAJ4AjACdAI0AqQChAKsAjgCgAI8AnwDKAI8AoADKAJEAjwB1AK8ArQCTAK4AsACVALAAzQCVAJMAsACUAOsAsQCCAOsAlADrAIIAbACEAKMAgwCDAKMAvwCDAL8AogCXAKIAwACXAMAAwQCYAKMAhAClAJkApACaAJkApQCaAKUAxADEAJsAmgCMAKYAiACbAKcAiwCKAJsAiwCoAKYAjACcAKcAxwCcAIsApwDHAKkAnACMAJ4AqADJAJ0AqQCdAMkAnwDJAKoAnwCeAI4AqwCqAKAAnwChAMsAqwDKAKAAqgCQAMsAoQCQAKwAywB1AKwAkADKAOkAkQCsAHUArQDpAK4AkQCvAJQAsQDMALAArgAMAesAbAC1ALQAsgC1ALIAswC3ALUAswC3ALMA0gC5ALQAtQC4ALcA0gC5ALoAtAC2ALkAtQC3ALYAtQC7ALcAuAC+ALoAuQC+ALkAtgC2ALcAuwDVALsAuADXALoAvgC9ALYAuwC+ALYA3ADcALYAvQC7ALwAvQDAAKIAvwDCAMEAwADCAKQAwQDFAKMAmACIAMUAmACkAMIAwwCkAMMApQDFAIgApgDDAMQApQDFAKYAxgDfAJsAxAAAAacA3wDfAKcAmwCoAMYApgDHAKcAAAHIAOEAqQDIAKkAxwCeAOMAqADhAMkAqQDhAOIAyQCqAMkA4gDpAAoBrgAKAcwArgCvALEA6gB3ADsBlgDNADsBdwDPAO4AzgCyAM8AzgCzAM4A0QDQAM8AsgCzALIAzgC0ANAAsgDRANIAswC6ANMAtAC0ANMA0AC4ANIA8wC6ANQA0wDVALgA8wDXANQAugDVALwAuwD3ANQA1wDWAPcA1wC+ANgA1wC8ANUAFgG8ABYB+ADWANcA2AC+ANwA2AC9ALwA3ADaANgA3AC8APgA+QDZANwAvADZALwA+QDbANoA3ADeAL8AowC/AN4A3QC/AN0AwADdAMIAwADeAKMAxQD9AMQAwwDGAAEBxQD9AN8AxADGAAQBAQHhAMgA4ADIAAIB4AACAccAAAEEAcYAqAACAcgAxwDjAB8BqACoAB8BBAEGAeIA4QAGAQcB4gDlAOMAngDkAOIABwGrAOUAngDkAKoA4gDmAOUAqwDLAOYAqwDkAMoAqgAgAcoA5ACsAAkBywCsAOcACQHpAMoAIAGsAOgA5wCtAOgArACtAK8AIQFUAcwACgHrAOoAsQBsAJYADAGwACMBzQAMAZYAOwHPAO0A7ADvAO4AJgHPAOwA7gDOAO4A7wDQAO0AzwDRAM4A7wDQAPAA7QDRAO8A8QDyABAB0ADQABAB8ADRAPEA0gDTAPIA0AARAdIA8QARAfMA0gDTAPQA8gDTANQA9AD1APMAEwH1ANUA8wD2ANUA9QD3ABUB1ADUABUB9AAWAdUA9gD3ANYAFwH4ABYBLgFIAdYA2ABIAdgA2gDcANkA2wAZAdkA+QDbANkAGQH6AN0A3gD6AMIA3QD6APsAwgD7APwAwgDDAMIA/ADFAAEB3gDeAP8A+gD6AP4A+wD8AP0AwwDeAAEB/wD/AAMB+gD6AAMB/gD7AP4A/AD8AAIB/QD/ABsBAwEDAeAA/gD+AOAAAgH+AAIB/AACAQAB/QAAAd8A/QABARsB/wDgAAMB4QAEARoBAQEaARsBAQEaAQQBBQEbAQYBAwEbAR0BBgEFAQQBHwEDAQYB4QBPAR8B4wDlAE8B4wDkAAcBCAEJAeYAywDkAAgBIAE1AekAIAE2AekANQGtAAsB6AA2AQoB6QALAa0ANwEhATcBrQDqACEBrwCwAMwAIwEMATkB6wDNACMBOwHsADwBJAHsAA0B7gDuAA0BJgHwAA4BPAHwADwB7QDtADwB7ADvACYBDwHwACcBDgHvAA8B8QAQAScB8ADxAA8BKAHxACgBEQEqAfMAEQH0ABIB8gAqARMB8wD1ABMBRAEVARQB9AAsAfUARQH1ACwB9gD3AC0BFQEsARYB9gAWASwBRgEXAS0B9wBIARcB1gD4AC4B+QAwARkB+QBhAfkALgEwAfkAYQEYAUgB2gDaANsAGAFMARoBBQEaAUwBHAEaARwBGwEbARwBHQFNAQUBHwEeAR0BHAEdAQcBBgEeAQcBHQHmAE8B5QAHAR4BMwEHATMBCAE0ASABCAHoAAsB5wBTAVQBCgEhAeoAIgHrACIB6gDMAFUBIwHrADkBIgHsACQBDQEmAQ0BJQEQAUEBJwEQASkBQQHyABIBEAEQARIBKQERASgBKgETASoBRAH0ABQBEgH1AEQBRQEVASsBFAFcASwBRQEVAV4BKwEVAS0BXgEsAVwBRgFGAS4BFgFHAS0BFwFIAS8BFwEwAWEBSQFKAUgBGAExARgB2wAZATIB2wDbADIBMQEyARkBMAEwAUkBMgFMAQUBZgFmAQUBTQFoARwBTAEcAWgBTgFOAR4BHAFNAR8BTwEeAU4BMwFQAU8B5gAIATMBNAFsAeYACQHnAGwBCQEgATQBNQELAVEB5wBvATYBNQE3AVIBCwFUAVUBzABVAXIBIwEjATgBOwFyATgBIwE5AQwBOgEMATsBOgE8AT0BJAEkASUBDQElAT8BJgFAAT4BDgEOAT4BPAE/AXkBJgEnAUABDgEmAXkBDwF5AVcBDwFBAUABJwEPAVcBWQEPAVkBKAESAUIBKQEoAXsBKgEqAXsBQwF9AUIBEgEqAUMBRAEUAX8BEgESAX8BfQEUAVsBfwErAVsBFAErAV4BWwFbAV4BXQEtAUcBXgFGAWABLgEXAS8BRwFgAWEBLgEvAWIBRwFhAYIBSQFIAUoBLwEYAUsBSgEyAUkBZAFLARgBZQExAWUBGAFkATEBMgFlATEBZAFmAWgBTAFuAWwB5wBRAW4B5wBvAQoBNgGiAQoBbwGiAVMBCgFwAVQBUwEhASIBcQFwAVUBVAE5AVYBIgFzAVYBOQFzATkBOgE7AXUBOgE7ATgBdQGTASUBdgEkAT0BdgEkAXYBJQE+AT0BPAElAXcBPwFYAUABQQFBASkBWAF7ASgBWQFDAVoBRAFaAUUBRAFFAVoBgAFcAUUBgAFGAVwBXwFfAWABRgFeAUcBgQFHAWIBsgFjAWIBLwFKAWMBLwFJAYIBgwFoAWYBZwFmAWoBZwFmAU0BagFoAWcBaQFoAYcBTgFpAYcBaAFqAU0BTwFQAWsBTwFPAWsBagGHATMBTgGHAYgBMwE0ATMBiAFsAVAB5gA1ATQBiAFtATUBiAFtAW8BNQELAYoBUQFSAYoBCwGLAVMBogGLAXABUwFxATcBIQFwAaMBVQGMAXEBIgEiAVYBjAGjAXIBVQGNATgBcgFzAToBdAE6AXUBdAGOAXUBOAGOATgBjQElAZMBdwE+AXgBPQF3AagBPwFAAXgBPgE/AagBeQFAAZYBeAFYAZYBQAFXAawBWQEpAXoBWAGsAXsBWQEpAXwBegF8ASkBQgFCAX0BfAF7Aa4BQwF/AX4BfQFbAZgBfwFcAYABsAGwAV8BXAFeAYEBXQGaAWABXwFHAbIBgQFgAYIBYQGCAWABmwGCAbQBgwGEAWMBSgFLAYUBSgFKAYUBhAFJAYMBZAFLAWUBhQFkAZwBZQHUAWQBgwFpAWcBhgFnAWoBhgFpAYYBhwGJAWsBUAFsAYkBUAFuAYkBbAFRAYoBbgFSATcB+QFxAfkBNwGkAXIBowGlAYwBVgGlAVYBcwGNAXIBpAF0AY8BcwF1AY4BdAGQAY8BdAGQAXQBkQGRAXQBjgGSAZABkQGVAZABkgF2AZUBkgF2AZIBkwGTAZIBlAE9AZUBdgF3AZMBlAGUAagBdwF4AZUBPQGoAakBeQGpAVcBeQH/AawBVwF6Aa0BWAHOAXsBrAHOAa4BewF9AZcBfAF9AX4BlwEAAkMBrgEAAloBQwFaAQACrwGYAX4BfwGvAYABWgFdAZgBWwGBAZkBXQFgAZoBmwFjAbMBYgGbAbQBggGDAbUB1AFlAbcBhQHUAZwBZAGGAWoBnQGdAZ4BhgFqAWsBoAFqAaABnQGeAYcBhgGeAZ8BhwGIAYcBnwGJAaABawHGAYgBnwGhAYkBbgHGAW0BiAFuAcgBoQFvAW0ByQGKAcgBbgHJAaIBbwH2AYsBogGLAfYBcAGjAXAB9gGMAfkBcQH6AYwBpQHLAY4BjQHLAY0BpAGlAXMBjwHLAfwBjgGmAZEBjgGmAY4B/AGVAacBkAGmAZIBkQGSAaYBlAF4AaoBpwF4AacBlQGWAaoBeAFYAasBlgFXAakB/wGtAasBWAF6AXwBrQEwAnwBlwEyAq8BAAKvAbABgAFdAdIBmAHSAV0BmQGwAdMBXwFfAdMBmgGyAbEBgQEFApsBmgGyAWIBswG1AYMBtAG3AbYBhQGcAbcBZQHUAbUBCALXAbsB1gG8AbgBugG6AbgBuQG6AbkBuwG9AboBuwG9AbsB1wG+AbwBugG+AboBvQHdAb0B1wHdAdcB2QG/Ab4BvQG+AdwBvAG/Ab0B3QG/AcABvgHDAb8B3QHCAdwBvgHCAb4BwAHBAcABvwHBAb8BwwHiAcIBwAHiAcAB5AHkAcABwQGeAcQB7wGeAZ0BxAHxAZ4B7wGdAaABxAGeAfEBnwHEAaABxQHzAZ8B8QGJAcUBoAHGAZ8B8wHHAcYB8wGhAcUBiQFtAcYBxwHJAW0BxwGiAckBYQL5AfcBUgH2AfgBowH5AYwBygH4AaQBowHMAfoBpQEpAssBpAGPAcwBpQH8AcsBKQKQAf0BzAGPAZABzAGmAfwBKgKnAf0BkAGUAaYBKgIrApQBKgKoAZQBKwIrAqkBqAGWAc0BqgGrAc0BlgEsAqwB/wEuAq0BfAHOAawBLwJ8Ac8BLgJ8ATACzwHOAWcCrgHQAZcBfgF+AdEB0AGYAdEBfgGYAdIB0QEyArABrwGwATMC0wGBAQMCmQHTAQUCmgEGArEBsgGzAQYCsgFqAgYCswGbAQcCtAE2ArMBYwG0ATUCtQE2AmMBhAEIArUBNQI3AoUBtgGcAdQBCQIJArcBnAHYAdUBuAG4AdUBuQG5AdUBCgK5AQoCCwILAtYBuQHWAQsCOwLWAbsBuQHXAdYBDgK8AdgBuAHXAQ4C2QG8AdoB2AHcAdoBvAHbAd0B2QHcAd4B2gHfAd0B2wHDAd0B3wHcAeMB3gHCAeMB3AHDAd8B4QHDAeABwQHDAeEB4AHiAeMBwgESAuIB5AHkAcEBEQIRAsEB4AETAuIBEgLoAeYB5QHoAeUBGQLoARkC5wHqAeYB6AHpAegB5wHrAeoB6AHsAegB6QHsAesB6AHsAekBHgLvAe4B7AHwAe4B7wHxAe8B7AHxAewB7QHEAfQB8AHEAfAB7wHxAe0B8gHzAfEB8gHFAfQBxAHyAccB8wGhAfQBxQGhAfUB9AHyASICxwH1AaEByAHJAccBIgIkAskBIgKKASMCyAEkAmECyQElAqIBYQJSAfcBigGMAfoBygEnAqQB+AEnAikCpAEqAvwBKQL9AfsBzAH9AacB/gGnAaoB/gGIAqkBKwKIAv8BqQGtAS4CqwEsAi8CrAFnAs4BLwIwApcB0AFnAgACrgFoAgACZwIBArABMgIzArABAQLSAZkBaQKZAQMCaQKxAQMCgQEEAgMCsQEFAjQCmwE0AgcCmwE1ArQBBwI2AoQBuAK4AoQBhQG4AoUBNwJsArYBtwEJAmwCtwFrAgkC1AE4AtUBDALVATgCCgLYAQ0CDALYAQwC1QE7Ag4C1gEOAj4C2QEPAg0C2gHaAQ0C2AHZAT8C2wHZAT4CPwLeAUIC2gHaAUICDwLbAT8CQwLfAdsBQwLeAeMBRgLfARAC4QHgAUUCEQJFAuAB4QETAuMB4gERAkcC5AFHAhIC5AEUAhMCEgIUAhICFQISAkcCFQIXAk0CUAIYAlACUQIaAk8CGAIaAhgCGQIZAhgCUQLmAVQCGgLlARoCGQLmARoC5QHmARsCVAJRAucBGQLnAVECVgJRAnwCVgLqARwC5gHmARwCGwIdAucBVgLpAecBHQLrARwC6gFXAhwC6wHsAe4B6wEeAukBHQIeAu0B7AFaAh4CHQLtAR4CWgIfAusB8AHwAesB7gHyAe0BWgL0AR8C8AHyAVoCWwIhAh8C9AEgAvIBWwL0AfUBIQIgAiIC8gH1ASMCIQIiAiACXgL1AcgBIwJgAiICXgJgAiQCIgKKAaoCIwIlAvYBogEmAvYBJQL3AYUCzQL5AYUC9wHKAYUC+QHKAfoBYwJjAswBKAJjAvoBzAH7ASgCzAErAioCrALNAWUC/gHNAf4BqgGKAv8BiAKKAiwC/wGrAS0CzQEuAmYCqwGuAi8CLAKMAi4CzwGMAs8BMAIvArACZwIyAgACaAIyAmgCjgLSAY8C0QECAo8C0gECAtIBaQIzArMC0wHTAZECBQIGAgQCsQE0AgUCkQLWAmoCswHWArMBNgI1ApMCCAIIAmsC1AG2AZUCNwK2AWwClQI4AjkCCgI5Am0CCgIKAm0CCwJtAjoCCwILAjoCOwI6AjwCOwI8Aj0COwI9Ag4COwI9Aj4CDgJwAj4CPQINAg8CcQJAAg8CQgJBAkMCPwLeAUYCQgJEAhAC3wFEAt8BQwLhAXQCRQLhARACdALjAUkCRgIRAkgCRwIRAnUCSAJ1AhECRQJJAuMBEwJHAkoCFQJ3AkcCSAJKAkcCdwJ2AkkCTAJMAkkCEwIUAkwCEwIXAhQCFQIXAhYCFAIVAk0CFwJNAhUCSgJNAkoCSwIWAkwCFAJ4Ak0CSwJPAkwCFgJOAkwCTwJQAhYCFwJSAlACTQJ6Ak0CeAJPAhYCUAJSAk0CegIYAk8CUAJQAlICUQJTAlICegIaAk4CTwJRAlICUwJUAk4CGgJ8AlECUwIbAlUCVAJ8An0CVgIcAlgCGwJ+AlYCfQJ+Ah0CVgJXAlgCHAJZAh0CfgJaAh0CWQJcAlcCHwLrAR8CVwJZAlsCWgIhAlwCHwIhAl0CXAJdAiECgwJeAiACWwKDAiECIwJeAl8CYAIjAqoCgwJhAiQCYAL3AaoCigFiAvYBJgL2AWIC+AFiAicC+AGHAikCJwIoAvsBZAKHAioCKQKHAqwCKgJkAv0B/gH9AWQC+wErAqwCiAL+AWUCqwItAmUCzQGrAWYCLQLuAjAC0AHQATEC7gJnAo0CaALQAdEBMQIyAo4CAQJpAhIDAgK0ApEC0wGSAmoC1gLzAjUCBwKTAjUC8wK4AtYCNgJrAggCkwKVArgCNwIJApQCbAJrApQCCQIMApYCOAI5AjgClgI8Am8CPQKaAm4CDQIMAg0CbgKZAj0CbwJxApoCDQKZAnACPQI+AnACugIPAkACcQK6Aj8CPgJBAj8CugJAAkICmwLcAkMCQQJCAkYCmwLcAnICQwKbAkYCcwJyAkQCQwJ0AhACRAJ2AkYCSQJIAnUCvgJ1AkUCdAK+AncCSAKdAkoCdwJMAp8CdgKhAp8CTAKdAksCSgKgAngCSwJ5AqECTAJ4AqACogJOAnkCTAJ4AqICegJOAlUCeQJUAlUCTgJ6AqICowJ6AqMCUwKjAqYCUwJTAqYCfAIbAnsCVQIbAqUCewJ9AnwCpgJYAqUCGwKlAlgCxQJXAoACWAJYAoACxQJZAn4CfwJcAoACVwJcAoECgAKnAlsCWQJcAl0CgQKnAoICWwJeAlsCggKCAl8CXgKDAqoChAJgAl8CywJhAmACywLLAiUCYQLpAmICJgJjAoUCygFjAoYChQInAmIC0ALRAicC0AKGAmMCKALRAocCJwL+AasCZAKJAooCiAKLAiwCigKuAiwCiwJmAi4CjAKwAi8CrgLuAowCMAKNAmcCsAKwAhADjQLRAbECMQLwAo4CaALxAgECjgICAhIDjwIBArICMwKzAjMCsgIDApACaQIDAgQCkAKzArQC0wHUAgQCBgKSAgYCagK2AgcCNALzAgcCtgK3AtYCuAKUApUCbAKWApcCOQI5ApcCbQKXAtkCbQJtAtkCOgKWAgwCmALZAjwCOgIMAm4CmALaAm8CPAK6AnACmQLcAkECugL9AkQCcgJzAkYCngJ0AkQCnAKcAkQC/QKeAkYCdgLfAncCvgJ3At8CnQKeAnYCnwKdAr8CSwK/AqACSwJVAqQCeQJ7AqQCVQLjAqMCwgKjAuMCpgKmAuUCfgJ9AqYCfgLlAn8CfgLlAsQCfwLGAoACgQKBAqgCxgKnAlkCfwJdAqgCgQKDAqkCXQJdAqkCqAKEAqkCgwKCAggDXwKqAugChAJfAggDywLLAukCJQLpAiYCJQLNAqoC9wHOAmIC6QLOAksDYgJiAksD0AIoAmQChgKJAogCDAOJAioDigJmAq0CLQKvAu0CZgKvAmYCjAKwAq4C0wIQA7AC0wJoAo0C8AKPArEC0QEBAvECsgKyAhMDswIUA7QCswKQAgQC1AK1ApECtAK1AjQCkQK2AjQCtQLUAgYCkgJrApMCFwP0ArcCuAL1ArgClQKUAtcClQJrAjgDlAIZAzwC2QIZA9oCPAKYAm4C+AJuApoC+AL4ApoCuQK7ApoCcQK6ApkC+QK7AnECQAKbArsCQAJzAt0CmwL7AnIC3ALdAnMCvAJzAp4CvAKeAt4CvAL+AnQCnAK+AnUCvQK9AnUCdAK9AnQC/gK/Ap0C3wKfAsACngKhAsACnwLgAqACvwKgAuAC4QJ5AsACoQJ5AsECwAICA6AC4QKgAgIDogKkAsECeQICA6MCogLCAqMCAgN7AqUCpAIFA6QCpQLjAgQDpgLFAsMCpQKAAsYCxQJ/AsQCxwLHAqcCfwLmAoICpwKpAskCqAKCAuYCCAPKAqkChALKAoQC6ALMAukCywKFAs8CzQKFAuoCzwLqAoUChgLQAusC0QKGAmQC0gJlA4cC0QJlA6wChwIMA6wCZQMMA4gCrAJlAi0CDgMOAy0CrQKLAooCKgPsAosCKgNmAu0CrQIPA68CjAIPA4wC7gIxArEC7gLwAvECjgKPAhIDLwMxAxIDaQJpApACMQMTAxQDswLWAtUCkgIXA5MC8wK4AvUC9AI4A2sCUwNTA2sCFwP1ApUC1wL2ApYCmAKWAtgClwLYAvcClwL3AtkClwIYAxkD2QJvAtoCHAOZAm8CHAOZAhwD+QK7ArkCmgK7AjoDuQL6AroC+QK6AvoC2wLbAtwCugKbAt0CuwLbAvsC3AJyAvsC/AL9AnIC/AKcAv0C/gK+AgAD3wIAA74CvQLAAt4CngJAA78C3wLgAr8CQAOkAgEDwQIgA8ICAgMgA+MCwgLkAuICpALjAiADAwOkAgUD5AIEA+MCAwPDAgUDpQIEA+UCpgIEA8QC5QLFAsYCwwKoAsgCxgLHAgYDpwKoAskCyALmAqcCBgPJAqkCygImA8sCCAMmA8wCywKqAs0C6ALMAs4C6QIJA84CzALOAgkDSwPSAuoChgLrAtACSwPrAmUD0QLSAmQCqwJlAg4DKQNlAikDqwINAyoDiQKLAuwCrgLTAq4C7AIuA7IC8QJQA5ACMgOQAtQCMgO0AhUDtQIzA7YCtQKSAjQD1AIWAzQDkgLVAhYDkgLyAvMCtgJRA9UC1gI2A/MC8gK3AlED1gI2AxcD8wI4A9cClAL2AtgClgL3AhgD2QL4AvYCmAI6A7sCVAPdArwCPQPeAj0DvALeAv8CPQP+Av0CPgMAA70CPwNAA98CAAPAAh8D3gIeA+EC4ALBAh8DwAJYA+ECHgPBAgEDHwNYAwID4QKkAuICAQNEAwMDIANGA+QCBQPDAiIDBQNFA8QCBANHA8QCRQPGAiIDwwIiA8YCIwPEAkcDSQNJA8cCxALGAsgCIwMGA8cCSQPJAgcDyAIkA+YCBgPnAgcDyQLKAucCyQIkAwgD5gLKAugCYQPoAs0CYQPPAmEDzQIKA+oC0gJlA+sCZAOrAikDCwMMAw0DiQKDA+wCKgNqAxAD0wLvAg8D7gKNAhADTgNOA/ACjQKxAhED7gJPA/ACTgOxAi0DEQOPAi0DsQIwAy8DEgMuAxMDsgIxAzADEgMUAxUDtAI0AzID1AIzA7UCFQMzA/ICtgJuA7cC9AJuA/QC9QLYAnED9wIaA/YC+AIbAxoD+AK5AhsD+ALdAlUDuwL7AtsCPAP8AvsCVgM+A/0C/AI+A5ID/gIdAwADPwP/At4CHwNAAx4D4AJDAwIDWAMgAwIDQwMhA+IC5AJdAwMDRAMhA+QCRgMEAwMDRQMiA0YDBQPIAn4DIwN+A8gCBwMkA2ADCAPKAiUD5wJgAyYDCAMmA2IDzAJKA2EDzwLqAkoDzwJLAycD6wInA2QD6wKrAgsDKAOrAigD0gKtAisDDgPsAoMDaAOlA9MC7AJqA9MCpQOvAg8DaQNpAw8DLANNAxADagNOAxADTQMRA+8C7gJPA/EC8AIvAy0DjwIxA5ACUAMTA2wDFAPyAjMDNQNSAxcDNgNTAxcDUgNuAzcDtwJwA24D9QLXAnAD9QLEA9cCOAP2AnED2AJxAzkD9wI5AxgD9wJzAxkDGAMZA3QD2gJ0AxwD2gJ0A/kCHAOvA/kCdAM6AxsDuQKNA/kCrwM7AzoDVAP5Ao0D+gJVA1QDuwI8A9sC+gI9A1UD3QKQA/sCPANWA/sCkAM+A/wCVgOSAz8DvQL+ApIDvQIdA0ADAAMfA0ED/wJXA0ADdwMeA0ADVwMfA0IDQQMfAwEDQgNXA1gDHgMBA1kDQgMBA1oDWQNbAyADQwMBA+ICIQNbA0QDIAMhA1wDWgNFAwMDXQMhA0YDXANGAyIDXgNHA0UDfANIAyIDIwNJA0cDfAMjA34DXwNJA30DBgMHA+cCfwNhAyUDygImA2ADYgNiAwkDzAJiA0sDCQMoAwoD0gIOA2cDKQMqAw0DgwMrA60CTAOtAu0CTANpA+0CrwKnAywDDwPvAqcDDwNPA6oD8QIvA74DLQMuA/ECqgMvAzADvgMwAzEDUAMyA4YDUAMyAzQDiAMVA4cDMwPVAjQDFgM2A/ICNQNRA7cCNwPDA3AD1wLEA8MD1wJvA8QDOANvAzgDUwMaA4oD9gJzA3QDGQNVAz0DkQORAz0D/wKRA/8CdgN3A0ADHQNBA3YD/wKZA0MDWANbA0MDmQMBAyEDWgOaA0QDWwNdA0QDmgObA0UDXQN7A0UDmwNeAyIDSAMjA18DSAN9A0kDfAOfAwYDfQMHA38DfgOfAyQDBgMlA38D5wKAA2ADJANhA4EDJQOgA2IDYANKA6EDYQPqAmMDSgOjA0sDYgMKA2MD6gKjAycDSwNjAwoDKANlA2YDDAPXA2YDZQMNAwwDZgNnAw4DKwNmA7oDDQODAw0DugNMA+0CaQOlA+wCaAPvAqgDpwPvAhEDqAO8A08DTgMtA2sDEQOqA08DqQOEAy4DqgMuA6sDEwMyA4gDhgOHA78DMwO/AzUDMwPlAzQD1QLlA9UCUQNSA20DUwNvA1MDbQOKA3ED9gKtAzkDcQM5A3IDGANyA3MDGAMaAxsDdQM7AxsDOgNUA44DOwOPA/oCjQM8A/oCjwM+A1YDyQOTAz8DkgMdAz8DkwNBA5UDdgNCA3gDQQOVA0EDeANXA3cDlgOXA1cDlgOXA1gDVwNZA5gDQgOXA5kDWANaA5gDWQNaA7UDmAPPA1sDmQNaA9EDtQOaA1sDzwNcA9EDWgPRA1wDegN5A10DmgNdA3kDmwNGA5wDXAN8A0UDewNfA54DSAOdA30DfAOAAyQDnwMlA7gDfwOgA2AD1QOBA2EDggOCA2EDoQOhA0oDYwOgA6MDYgOjA2QDJwPXA2UDZAPZAykDZwMpA9kDCwOmA2oDpQOmA00DagO8A04DTQMRA2sDqAO8A6kDTwMtA98DawO+A98DLQMeBIQDqgOEA6sDLgNQA4UDMANsAxMDqwNsAxUDFANSAzYDwAM2AzUDwAOsA20DUgNuA3ADwgPDA8IDcAOKA4kDcQOJA60DcQN1A4oDGgNzA64DdAOuA4wDdAOLA3UDGwN0A4wDrwOLAxsDOwNUA7EDjgNVA7EDVANWA5ADyQPJA5IDPgOUAx0DkwOUA8wDdwOUA3cDHQPNA5cDlgNCA5gDeAPQA5oDzwM1BJsDeQN6A1wDnAO2A3sDmwNeA5wDRgNIA54DXgNfA7cDngN+A7cDXwN+A9QDtwN+A38D1AO4A9QDfwOAA9UDYAO4AyUDgQOiA6EDYwOkA2MDKANkA6MD1wMoAwsDpAO6A2YDaQSDA9oDaAO7A0wDaQOlA2gD2gNNA9wDvAMwA4UDvgOFA1ADIQSGAyEEUAPgAxUDbAMBBIYDiAOHAxUD4APjA4gDNAO/A4cD4gPjAzQD5QPBA+UDUQPBA1EDNwPAA6wDUgMCBDcDbgOtA+YDOQPmA3IDOQOKA3UDxgOKA8YDiQNyA64DcwONA68DxwPHA48DjQOwAzwDjwORA7EDVQPIAzwDsAM8A8gDkAN2A7IDkQPJA5ADyAN2A8sDsgPtA8oDkwOTA5ID7QN2A5UDywOUA5MDygN3A8wDlgPNA5YDzAN4A7MDlQOYA7MDeAOYA/IDswPOA5cDzQPOA5kDlwOYA7QD8gPPA5kDzgO1A7QDmAPQA/UDmgN5A5oD9QP1A/cDeQPRA3oD0gP3AzUEeQOcA9IDegP7A5wDXgOdA3wDewP7A14DngP8A30DnQP9A30D/AP9A58DfQP9A4ADnwO4A4EDuQOBA4IDuQPVAxkEoAM5BKMDoAOkA6IDYwMLA9kDpAPXA2kEZgNnAysDAAQrA0wDAAS6A9oDgwPbA6UD2gO7A2kDLAPdAywDpwPcA00DpgPeA6oDqQMeBKoD3gOFA70DvgMgBOADbAOGAwEEIQThA4gD4wM1A78DwAMCBMEDNwMCBG4DwgMlBG8DbQNvBMIDwwPEAyYEwwMlBMQDbwPFA4kDxgOJA8UDrQPFA+YDrQPmA+cDcgPnA64DcgN1A4sDxgOMA64D6AOMA+gD6gOvA4wD6gPrA4sDOwOvA+oDxwOOA+sDOwOOA7ED6wOwA48DxwORA7IDsQPJA+wD7QPtA5IDyQOVA7MDywMLBJQDygOUAy4EzAPMAy4EDQTMAw0E8APwA80DzAPzA88DzgO1A/QDtAO1AxUE9APRAxUEtQP6A50DewM3BPwDnQO3A9MDngO3A/4D0wPUA/4DtwP9A2UEgANlBNUDgAPWA9QDuAM5BNcDowPXA9gDaQRnAwAEjwSmA6UD2wPdA6cDqAM8BN0DqAM9BLwD3AOpA7wDPQTfAxwEawO+A70D3wNrBIQDHgRrBKsDhAMgBGwDqwPhAwEEiAPgA+IDhwMiBMADvwMiBL8D5AMjBOUDwQOsAyUEbQNABMEDAgQmBG8EwwPGAwMExQPGA4sDBATnA+gDrgPpAwQEiwPrA+kDiwPHA+oDBgQGBLADxwMHBLEDsgOwAwYEyAOyAwgEBwTsA8kDyAPLAwgEsgPvAwgEywPKAwkE7gMLBMoD7gMJBMoD7QMuBJQDCwSzA+8DywOzA/ED7wOzAw8E8QPNA/ADMQTyAw8EswMxBBEEzQMRBM4DzQMSBM4DEQTyA7QDMwTzA84DEgT0AzMEtAPPA/MDFATQA88DFAQUBPUD0APRA/YDFQQWBNED0gObAzUEfgS2A5sDfgT4A3sDtgP5A5wD+wP4A/oDewM3BJ0D+gNlBP0D/ANlBIsE1QMZBNUDiwS5A9YDuAO5A4IDGgShA6IDggMbBKADGQQbBDkEoAOkA9kD/wOPBDoEZwO7AwAETAMsA6UEuwPbAzsEpgODBNwDpgODBD0E3ANrAxwEqAMfBKsDawQhBD4EhQM/BOADIAS/A+ID5ANuBCYExANuBMQDJQTFAwME5gMDBCcE5gPmAycE5wPGAwQEAwQnBEYE5wPoA+cDRgToA0YERwRHBCkE6gPoA0cE6gMFBOkD6wMpBEsE6gPqA0sEBgSxAwcE6wMFBOsDBwRPBMgDBgRPBOwDyAMJBO0DKwQrBO0D7AMMBAgE7wMKBAsE7gMKBC4ECwQMBO8D8QMNBC4EDgQOBDAEDQQwBPADDQTwAzAEMQQPBPIDEAQQBPIDXQRdBPIDMwQTBPMDEgTzAxMEFAT0AzQEMwR9BPYD0QP1A5oE9wMWBH0E0QOaBDUE9wOcAxcE0gP4A7YDfgT5AxcEnAMYBPkD+wMYBPsDngPTAxgEngM3BJwE/APWA2YE1AMaBDgEuQOCA6IDGgT/A6IDpAOzBNcDOQSzBNgD1wPZA2cDOgRpBJAEugOQBLQEugO0BNoDugNqBNsD2gOlBLUEuwPdA6UELAM7BIMEpgPeA6kD0QS9Ax0E3wOFAz4EvQOrAx8EIATjA6cE4QNsBOMD5QMjBGwE5QOTBMADIgQkBCMEwQMkBMEDQASsA8ADkwRtBCUErAOUBCYEbgQoBAMEBAQDBCgEJwREBEYEJwQEBEIEKARCBAQE6QNCBOkDKgQqBOkDBQRHBEsEKQRKBAYESwRRBAcECARKBE8EBgRPBCsE7ANRBAgEDARSBAkEKwRVBAoELAQsBAoE7gMsBO4DUgRSBO4DCQRTBAwELwQKBC0ELgTxAy8EDAQtBA4ELgRXBA4ELQQPBDIE8QMvBPEDMgQwBA4EVwQwBFoEMQRaBBEEMQQPBBAEMgRaBF4EEQReBBIEEQQTBBIEXgQzBDQEXQQTBGEEFAQVBDQE9AMVBPYDNARhBHwEFAT1AxQEfAQ1BJoENgQ2BH4ENQT6A/gDgATTA4EEGATTA2QEgQT+A2QE0wOJBGUE/AOKBGQE/gOKBP4D1APUA2YEigSLBBsEGQS5AzgE1gOiA4IEGgT/A9kDOgTYA44EaQTPBAAEpAQABLsDpASoAxwEPATRBKkDPQT1BB4E3gPhA6cEAQS8BOADPwTiA+ADvARsBKcE4wOsA5MEbQSqBAIEwgNvBKoEwgNBBG4EJQSUBG8EJgRDBCcEKARDBEQEJwRDBCgEQgRFBEYERAREBHAERQRFBEcERgRFBEgERwRCBCoESQRIBEsERwQqBEwESQRIBEoESwQFBEwEKgQHBFEEBQQFBFEETARRBE0ETAROBE8ESgRNBFEEdgROBFAEKwROBCsETwQsBFIEUARQBFIEKwRTBFEEDAR2BFEEUwR2BFMEVARUBFUELARTBFYEVARTBC8EVgRUBC0EVQRUBFYELQRVBC0ECgQvBFkEVgRWBFcELQQyBFkELwRWBFkEdwRWBHcEVwRaBDAEVwRXBFgEWgRbBFkEXAQyBFwEWQQyBBAEXARYBF4EWgRYBFsEXgRdBF8EEAQQBF8EXARbBFwEeAR4BFwEXwRbBHkEXgRfBF0EewR5BBMEXgRgBF0ENAR6BBMEeQQTBHoEYQT2A2IENAR8BJoE9QMXBBYE0gP4A34EfwQ3BPoDgASJBPwDnASeBGUEiQSeBIsEZQQ4BGYE1gMaBIIEOASiA2gEggQ5BBsEZwT/A2gEogOiBLMEOQSzBI4E2AOPBAAEzwS0BGoE2gO2BDsE2wPdAzwEkQQoBdEEPQTfAx0EHAQeBPUEawQ+BNIEvQMgBB8EKwWEBD4EIQSEBCEEAQRtBEEEJQSqBEAEAgRwBEMEQgRDBHAERARxBEgERQRCBEkEcARwBHIERQRFBHIEcQRJBHMEcARwBHMEcgRMBE0ESQRJBE0EcwRyBHMEdARyBHQEcQRxBEoESARxBHQESgRNBHUEcwRzBHUEdAR0BE4ESgR1BFAEdAR0BFAETgRNBHYEdQR1BCwEUARUBHUEdgR1BFQELAR3BFgEVwRbBHcEWQR3BFsEWAR4BHkEWwRfBHsEeAR4BHsEhQR4BIUEeQRgBHsEXQR6BHkEhQR6BIcEYQQ0BGIEYASHBHwEYQRiBPYDfQSxBDYEmgSABPgDfwQYBMwE+QOMBBsEiwQ4BKAEZgSMBGcEGwSgBDgEggQ5BGcEogSPBCMFOgQkBWkEjgS7A7UEpAS2BNsDagTdA5EEpQTzBIMEOwQoBT0EgwQcBLcEPAS9A6YEHQSSBB8EawSnBPcEAQS8BOQD4gNsBCME0wQkBNMEIwRtBL8EQQSqBL4EQASrBKoEbwSUBKsEbwSIBHsEYAR7BIgEhgR7BIYEhQSGBIcEegSFBIYEegRgBGIEiAR8BLAEmgR9BBYEyQQ2BJsEfgQWBBcEygSbBH8EfgT5A7IEFwQYBIEEzAScBDcEgASKBGYEnwShBGgE/wONBKEE/wP/AzoEjQRpBCQFkASQBGgFtAQdBLgEHATSBKYEvQMrBR8EkgSEBPYEPgQrBT8EIAT3BIQEAQS8BD8EuwRLBacEbASTBCIE5AOXBIYEiASVBIYElwSIBJYElwSGBJUEhwSVBJgEhwRiBJYEiASZBJYEYgSHBLAEfASYBLAEhwR9BJkEYgR9BMkEmQQXBLIEygR/BMsEgARkBGMEgQTNBIkEnASKBJ0EZAQeBZ4EiQQfBYsEngQfBYwEiwSCBGgEoASNBDoEIwWPBM8EowTwBLYEagQ8BLcEkQTzBCgFgwQpBdEEKAUpBd4D0QT1BN4DKQW5BJIEawS7BD8EKwVsBNMESwWTBOQDqARABL0EJASpBG4EQQRBBL8EqQSXBK0ErASXBKwElQSuBJUErAStBJYErwSWBK0ElwSYBJUErgSWBJkErwQXBbAEmASwBBkFmgSxBJoEGQXKBMkEFgSxBJsENgT5A8wE6wScBIAEywRkBJ0EYwQeBYkEzQRmBKAEnwTuBGcEjATOBLMEogSjBCMFjwSkBLUERAW0BPAEagS2BPMEOwS3BBwEuARrBPUEuQRLBfcEpwS9BNMEJAS9BPgE0wS+BL0EQASpBPkEbgSUBG4E+QTBBNUE/wTABNUEwQTABMEExATEBMEEwgTbBMQEwgTFBMMEwATFBMAExATGBMUExATGBMQE3ATcBMQE2wTdBMUExgSsBOgExwStBOgErATHBOkErASsBOkErgStBK8E6ASuBBcFmASvBJkEyASbBBsFfwT5A+sEsgQbBcsEfwSBBB0FzARjBB0FgQTsBM0EnASdBB0FYwSKBJ8EnQSfBKAE7QSMBKEF7gSgBGgEIAVnBO4EzgSiBGcEzgTOBEIFswRCBY4EswTPBKQERAW0BGgF8AS1BPEERAUlBbYE8AQlBSYFtgSlBNAEtQQ+BPYE0gT3BEgFhAQtBeQDvAQtBagE5ANtBJMELgX5BKsElAQvBf8E/QT+BNQE1QTVBNQE/QTVBP0E/wTXBP4E1QTBBP8E1gTXBNUEwATBBNYEwgTDBNcEwATYBMIE1gTaBNkE1wTaBNcEwwTbBMIE2ATFBNoEwwQGBdoExQTcBNsEBAXbBNgEBAXdBAYFxQTeBMYE3ATeBNwEBAXdBMYE3wTfBMYECAUIBcYE3gQLBQYF3QTfBAgFBwUMBQsF3QTdBN8EDAUQBeAE4gTjBOIE4QTjBOEEEQXlBBAF4gTkBOUE4gTkBOIE4wTmBOQE4wTjBBEFEwUUBeYE4wTHBOUE5ATHBOQE5gToBOUExwTHBOYE6QTpBOYEFAXoBBYF5wTpBBQFFQWvBBYF6ATpBBUFrgQXBa4EFQU9BcgEmQQXBWEFsASZBMkEPQViBRkFsATJBMoE6gQaBRsFmwScBMsE7ASGBc0E7ASHBZ4EHgWHBR8FngShBYwEHwXtBKAEIAVoBCIFIAWhBCIFaAQkBe8EkARoBZAE7wS1BNAE8QSRBPIEpQQnBSgF8wS4BPQEtwRtBfUEKQUdBG4FuAQdBKYEbgW6BCsFkgRIBfYEhARIBfcESQVKBfcESwWTBKgELgW+BJAFvQRMBb4EqgRMBaoEqwT6BPsE1ATUBPsE/QT+BPwE1ATUBPwE+gT/BC8FMAXWBP8EMAXWBDAFAQUABf4E1wQxBdYEAQXXBNkEAAUxBdgE1gQxBQIF2ATZBAUFAwXaBAUF2QRWBdgEAgUGBQUF2gTYBFYFBAUEBTQF3gQGBQoFBQUIBd4ENAULBQoFBgXfBAkFDAUJBd8EBwXgBAoFCwUOBQoF4ATgBAsFDAXgBAwFDQUNBQwFCQXiBOAEDQXiBA0F4QThBA0FDwUSBeAEEAUSBQ4F4AQPBREF4QQRBQ8FOAXlBBIFEAURBTgFEwXlBDsFEgUTBRQF4wToBOcE5QTlBOcEOwUUBRMFFQWvBBgFFgXIBBgFrwQVBV8FFwViBbAEYQVjBT0FyQQaBbEEnAWbBLEEGgXqBMoEsgTMBD4F6wQdBT4FzASfBGYFnQShBUAF7gQiBSEFIAWhBEEFIgWNBEEFoQSNBCMFiwWOBEIFJAXPBEQFuAXQBEUF8QSlBPIE0ARGBbYEJgVGBfMEtgS3BI0FkQRsBSgFJwX1BEcFuQTSBG8FpgT2BCoF0gS7BCsFpgW7BCwFvAQtBbwELAVwBUoFSwW/BG0ELgX6BE0F+wROBfwEdQX8BE4F+gRNBf0E+wT9BE0FLwX+BAAFdQX+BHUF/AQwBS8FUAUBBTAFUgXZBDIFAAVSBTEFAQXZBAMFMgUxBVIFdwUxBXcFAgUFBTMFAwUCBXcFVgVWBTUFBAU1BTQFBAUKBVkFBQUHBQgFNgU2BQgFNAV9BQkFBwUHBTYFfQU3BQkFfQUOBVkFCgU3BQ0FCQUNBTcFDwUPBTcFWwUSBTkFDgVbBTgFDwU4BVsFXAUSBToFOQU7BToFEgVdBRMFOAU4BVwFXQU6BTsFPAU8BTsF5wQWBTwF5wRdBRUFEwVeBTwFFgVdBV8FFQVeBRYFGAVhBRcFXwVjBckE6gSxBBkFnAWyBOsEZQUbBcsFywSFBcsEywWFBewEywQeBc0EhgWJBc4E7gSKBc4EiQWNBIsFQQVCBc4EjAUjBaMEQwVCBdQFJAXUBe8EJAWjBM8EuAXwBGkFJQWNBfIEkQRsBSkFKAX0BLgEbgVsBW0FKQVtBUcF9QRvBboFpgRHBbsFuQRvBdIEKgW5BLoEkgS6BKYFKwVKBUkF9wT4BEsF0wSQBfgEvQSoBZAFvgS/BC4FcgWpBJIF+QSrBN4FTAXeBasE+QROBXMF+gT6BHMFTQVNBXQFLwV1BU8FTgUvBXQFUAUABVEFdQVQBasFMAVSBTAFqwVUBVEFMgVRBQAFMgVVBVQFMgVVBTIFAwVSBVMFdwUDBTMFVQV3BXgFVgV6BTUFVgV4BXoFVgUzBQUFWQVXBTQFNQU2BVcFWAVXBTYFNAV9BTYFWAV+BTcFfQUOBVoFWQWYBTcFfgWYBVsFNwU5BVoFDgVbBYAFXAVgBV4FGAVhBV8FsgVgBRgFyAQ9BWAFyAScBRkFYgWcBWQFGgXqBLIEZQUbBRoFywUdBRwFPgU/BR0FnQSdBGYFPwWfBO0EZgWHBaEFHwUgBYgF7QSJBe4EQAUjBUMFiwVDBaMEZwWjBLgFZwVpBfAEaAXxBEUFRAXyBGoF0ARGBScF8wS3BNgFjQVrBWwFJwW7BUcFbQWmBLoFbgUqBfYEjgVJBb0FSAW7BI8FLAUtBSwF2wUtBdsFpwVLBfgEcAVxBS4FqAS/BJEFqQS/BHIFkQVMBagFvgSRBZIFqQTeBfkEkgVzBd8FTQVOBU8FcwV2BVAFdAWrBVAFdgVUBZUFUQWrBVMFUgVTBZYFdwUzBXkFVQV3BZYFeAV5BTMFewV6Ba0FNQUzBXwFewUzBVkFfAVXBTUFrQV9BVgFfgV8BVkFWgWABVsFmAV/BVoFgQU5BYEFWgVcBYAFmgU6BYEFOQWCBV0FmgWaBV0FXAWBBTwFXgU6BTwFgQWyBV0FggWyBV8FXQWDBWEFsgViBWEFgwWbBWAFPQW0BWIFgwVjBZsFPQW0BZwFYgVjBeoEZQXrBJ0FZQWEBcsFGgXrBJ4FnQU+BZ4F6wQcBcwFPgUDBuwEhQUDBoYF7AQdBT8FHAWgBR4FhgWgBYcFHgWhBbUFQAUgBSEFiAUhBSIFogWKBYwFzgRDBQkGiwVEBUUFuAUmBSUFRgWNBaQF8gRrBScFRgVIBmwFawX0BNgFtwTZBW0FbAVvBSoFpQW5BNoFugRIBY4F9gRIBb0FjgWmBY8FuwSPBdsFLAVKBdwFSQWnBagELQUQBvgEkAVPBakFcwVzBakF3wXfBaoFTQVNBaoFdAWqBXYFdAWTBXUFlAVPBXUFkwVRBZQFdQXiBasFdgWVBZQFUQXCBVMFqwVUBawFlQVVBawFVAV5BawFVQXCBZYFUwWWBXoFeAXFBVcFrQXEBVgFVwXEBVcFxQWXBX4FWAVaBbAFfAWXBZgFfgV/BbAFWgWABZgFrwWZBZoFgAVgBcgFXgXKBRoFZAWEBRoFygU+BcwFngWgBYYFAwY/BZ8FHAXqBaEFhwXQBWYF7QSIBdAF7QRABbUFBQYFBokFQAWJBQUG0gUGBokF0gUGBooFiQXtBYoFBgaLBaMFQQUJBqMFiwVCBYwF1AW4BdUFZwVoBe8E1gXWBWkFaAVFBdAEagXvBUYFJQXyBWsFRgXYBaQFjQVuBbkF9AS6BW8FpQXaBbkEuwW8BboE2gW8BaYFugRJBdwFvQXcBUoFvgW+BUoFcAWoBKcFcQUuBXEFcgWoBb8FkAXABagFTAXeBcAFTAWTBfUFTwX1BakFTwWqBeEFdgV2BeEF4gWUBZUFwQUaBpYFwgX3BZYFGgZ7BeQFeQWWBR0GegWtBXoFHQbFBa0FwwV7BXwFrgWuBXwFsAXEBZcFWAWvBZgFlwV/BeYFsAX6BYAFrwWBBeYFfwWABfoFmQWBBbEF5gWZBYIFmgXHBYIFmQVeBbEFgQXIBbEFXgXHBbIFggWzBcgFYAWbBbMFYAWdBZsFYwVlBZ0FYwWEBcoFAAaeBf8FnQWFBcsFAwYcBZ8FzAVmBdAFPwXqBYcFoAXqBbUFoQUhBaIFiAUiBdEFogUiBdMF0QVBBdMFIgWjBdMFQQUqBooF7QWKBSoGjAVnBdUFtwXUBS8G7wTvBC8G1gXVBbgF1wVpBdYFCwZFBfAFuAXyBKQFagXZBbsFbQVuBboFuQW+BXAF+ARxBacF8wX4BBAGvgWQBb8FEAbdBXIFcQURBr8FqAXfBeAFqgUWBvUFkwXBBRYGlAWTBZQFFgbjBcEFlQWrBeIF9gX2BcIFqwV5BeQFrAUdBpYF9wV7BfgF5AX4BXsFrgXDBa0FHQaxBcYF5gUhBrIFxwUhBoMFsgXJBZsFnQWcBcoFZAUABssFhAUBBgMGywU/Bc4FnwXQBc4FPwXPBeoFoAW1BeoFBQa2BdAFiAWIBesFtgWIBaIF6wUoBtEF0wUIBowFKgbuBQkGQwUIBi0GjAVDBWcF7gUtBtQFjAVnBbcF7gUlBWkF7wVqBfAFRQW5BdgF9ATZBWwFSAalBSoFDgaOBQ4GKgWmBbwFMwYzBo8FpgWPBTQG2wWnBdsFDwbzBacFDwZyBd0F9AX0BZEFcgVQBsAF3gVQBt4FkgVzBqkF9QVRBt8FqQUUBuEFqgWVBawF4wX4Ba4F+QWuBbAF+QXEBeUFlwWwBeYF+QXlBa8FlwUeBvoFrwXGBfsF5gXnBZkF+gXoBcYFsQWZBecF/AXIBegFsQX8BccFmQXIBbMF6AUhBscF/AX9BYMFIQabBckFswX9BbQFgwWcBbQF/gX+BcoFnAWdBf8FyQUBBssFAAbMBQIGngXNBcwFnwXPBaAFAwbQBekFzgWiBSYG6wXsBdIFBQaiBdEFJga4BfAF1wVqBfEF8AVqBaQF8QXvBfIFRgVIBmsF8gVtBtgFuQUxBroFpQUNBtoFuwUNBm4G2gWOBb0FSwa+BTUG3AXzBd0FcQXABREGqAVNBhIGkQWRBfQFTQZQBpIFEgYSBpIFkQU4BuAF3wXgBRQGqgXiBeEFFwYXBvYF4gVTBsIF9gUZBuMFrAWsBRsGGQY6BhoGwgXkBRsGrAX4BRsG5AXDBTsGxQUeBq8F5QXmBfsF+QX7BcYF6AWzBckFIgb9Bf4FtAUiBskF/wWeBQIG/wXNBQIGzAWfBc4FzQXPBQMGQQbPBQQG6gUEBgUG6gXQBbYF6QUGBtIF7AUoBiYG0QVDBikGBgbTBQcGKAajBQcG0wUJBgcGowW3BWgG7gUtBi4G1AXUBS4GLwbVBQoGtwUKBtUF1wUvBgsG1gULBu8FaQXwBfEFRgbyBe8FRwbYBTAGpAUMBtkFSAa6BTEGuQVtBrkFMQYNBrsF2QW8BdoFbgaOBUsGDgYzBjQGjwVwBksGvQW9BdwFcAbcBTUGcAZxBr4FEAbzBZIG3QVzBlEGqQVRBjgG3wU4BhMG4AUTBhQG4AUWBhUG9QUYBhYGwQU5BvYFFwYYBsEF4wXjBRkGGAY6BsIFUwb3BRoGdgZUBvcFdgYbBvgFHAYdBvcFVAb5BRwG+AXDBR0GeAY7BsQFxQU7BlUGxAXlBcQFVQb7BR8G+QVXBvoFHgY+BvoFVwY+BucF+gXoBUAG+wU+BiAG5wUgBvwF5wWzBUAG6AUhBvwFIAYiBkAGswX/BQIGIwZdBgAGygUABl0GJAYkBgEGAAbNBSUGAgZBBgEGJAYDBgEGQQYlBs0FzgVCBukFtgW2BesFQgYEBuwFBQYmBigGJwYpBu0FBgbtBSkGKgYJBisGBwaHBmUGCAYqBocGCAYsBgkG7gUJBiwGKwZlBi0GCAYKBmkGtwULBmoG7wVHBu8FjAakBTAG8QXyBUcGsQaxBkgG8gVJBjAG2AXZBY4GDQalBTIGMQalBQ4GMgYzBrwFbgZLBkoGDgYzBm8GNAY0Bg8G2wVxBjUGvgXzBQ8GkgY2BnEGEAa/BTYGEAYRBjcGvwVNBvQF3QXABTcGEQZPBhIGTQYVBnMG9QUUBnQG4QUWBhgGFQZ0BhcG4QUaBjoGdgYdBlQGeAYcBvkFPAblBVUGVgb5BT0GPAZWBh4G5QVWBlcGHgb5BR8GPQb7BT8GHwZABj8G+wVbBiEGIAZbBv0FIQb9BVsG/gUjBiIG/wXKBf4FXQYCBl4GIwYCBiUGXgYkBl8GQQbOBWEGJQbpBWEGzgViBs8FQQZiBgQGzwUEBoMG7AVjBiYGhAZDBgYG7AUmBicGhAaHBioGKQbuBWcGLAa3BWkGaAYuBkQGLwZEBkUGCwYvBkQGCwZFBmoGCwbXBfAFsAbwBUYGsAbvBWoGjAZrBrEGRwZtBkkG2AWxBgwGSAbTBgwGsQZtBmwGSQaOBtkFDAY0Bm8GTAY0BkwGDwY2BnIGcQa/BTcGNgZOBjcGwAVOBsAFUAZPBlAGEgaXBnQGFAYYBpgGFQYZBlIGGAY5BlMG9gUbBncGGQZ2BjoGUwYbBhwGdwZ4BnoGwwU7BsMFegaeBlUGOwYfBlgGPQZZBj4GVwY/BlgGHwZZBiAGPgZABloGPwZ8BiAGWQZABn0GWgZbBiAGfAYiBn0GQAYjBn0GIgb+BVsGXAb+BVwGXQYkBl0GfgZeBiUGfwZhBn8GJQZgBkEGXwZiBkEGgQZhBukFQgZiBoMGBAYmBmMG6wWDBqwG7AWsBkMG7AUnBigGywaFBikGQwYoBmQGywaFBoYGKQYHBmQGKAbwBikGhgYHBogGZAaHBikG8AYrBogGBwaJBi0GZQYsBmcGZgYtBokGrgbuBWgGZwYtBq4GLgbXBbAGCgYwBvUGRgbxBTAGRgaMBtEGRwYwBkkGjQb4BmwGbQYyBo8GMQaOBm4GDQYOBkoGMgZuBpAGMwbWBpEGNQZxBtYGNQZMBpIGDwbdBbUGTQa1Bt0FkgZPBk0GkwaUBk4GUAZzBrgGUQZRBpUGOAaVBhMGOAYTBpcGFAYXBnQGmgaYBhgGUgY5BhcGmgYZBnUGUgaaBlMGOQZ1BhkGdwY8BnkGHAZ5BjwGPQaeBp8GVQaeBjsGegZWBp8GvQZWBlUGnwZWBr0GewZ7BlcGVgZXBnsGWQY/BloGoAahBnwGWQZ9BiMGXganBl4GfwZ+Bl8GJAaBBkEGYAZCBoIGYQaBBqkGYgaDBmIGqQaqBkIG6wXrBWMGqgasBoUGQwYsBogGKwaHBokGZQZoBooGZwYuBq4G9Ab0BkQGLgYKBosGaQavBkUGRAawBosGCgZqBkUG0AZqBtEGjAawBkYG9QbRBmsGRwZJBmwGjQaOBgwG0wYxBo8GbQayBpAGbgaQBm8GMwZLBnAGSgY1BpEGcAa0BpIGTAZyBtYGcQbYBjYGNwaTBk0GtQbZBjcGTgaUBlAGTwaWBrgGcwa4BpUGUQYVBpYGcwaVBpcGEwaWBhUGmAZ0BpcGmQaZBpoGdAZTBpoGmwa6BlMGmwa6BnYGUwZ3BpwGdQa7BnYGuga7BlQGdgYcBpwGdwZUBrsGnQYcBnkGnAZ4BlQGnQY9BrwGeQagBrwGWAa8Bj0GWAa+Br8Gewa/BlkGewY/BqAGWAa/BqEGWQZaBqIGoAahBsIGfAbCBlsGfAZbBsIGowaiBloGpQZ9BqUGWgZbBqMGXAZcBqMGpAZeBqcGfQZ9BqcGpQakBl0GXAamBn4GXQamBl0GpAaoBn4GpgZ/BoAGpwaoBl8GfgbFBl8GqAaABn8GxwbFBmAGXwZhBscGfwbFBsYGYAZgBsYGgQaCBscGYQaqBsgGggZCBqoGggarBoMGqQatBqoGYwarBqwGgwaEBq0GYwbKBq0GhAbvBoUGrAYnBssGhAbLBsoGhAaGBoUG8AaIBs0GZAYsBvIGiAYhB4kGhwYsBmYG8gYhB84GiQbOBq4GiQZEBvQGrwZpBosGaAavBtAGRQbQBtEGagb2BrEGawaxBtIG0wbSBo4G0waPBvgGbQYkB44G0gbUBo8GMgayBm4GjgbUBjIGswZKBrMGMgZvBpAGJgeRBicHcAZvBiYHTAaSBrYGtQbYBjcG2QaTBtoGTwbZBk4G+gb6Bk4GlAYsB5QGTwaYBtsGlgaWBtsGtwaaBpkG/wZSBrkGmAaaBv8GmwZ1BrkGUga5BnUG3AZ1BpwG3AYEB98GeAZ4Bp0GBAd6BngG3wbfBp4GegafBgYH4QafBp4GBgfhBr0Gnwa+BnsGvQbhBr4GvQbABrwGoAa/Br4G4wblBqEGvwbBBqAGogblBsIGoQbnBqYGpAbDBqcGgAaABscGxAaCBsgGxwbGBqkGgQbGBhoHqQatBsgGqgbJBqwGqwbJBu8GrAZkBlEHywaFBh4H8AbwBswGhwbyBs0GiAbMBiEHhwZmBmcG8wZmBvMG8gZoBosGigb0BlYHrwbPBosGsAb1BiMHsAYjB88GsAaNBn0HMAYwBn0H9Qb2BtIGsQZcB/gGjwYkB7IGjgZKBtUGswZKBnAG1QbVBnAGJwdfB0wGJgfWBigHkQbXBtYGcga0BmAHKQdyBjYG1wYpB5IGtAYpB7YGkgZhB5MGtQYsB/oGlAYsB08G2gYuB5UGuAaWBrcGuAa4BrcG/Qa4Bv0GLgcuB/wGlQaVBvwGlwaXBvwGmQaZBvwG/waYBrkG2wabBv8GAQcAB7kG3AYBB7oGmwbdBtwGnAYCB7oGAQcCB7sGugbdBpwG3ga7BgIHnQYCBwQHnQZ5Bt4GnAa8Bt4GeQbgBt4GvAaeBt8GBQcGB54GBQfgBrwGwAbgBsAG4gYHB74G4QYHB+MGvgbiBsAG5AYLB78G4wbBBsAGoAbABsEG5AYLB+UGvwblBuYGwgaiBhEHwQbmBucGwgajBsIG5walBhEHogbnBqQGowanBugGpQYTB6YG5wbDBugGpwYTB6gGpgbpBqgGEwfpBhgHqAYYB8UGqAYYB+kGRwcYB8YGxQbHBuoGxAYYBxoHxgbHBsgG6gbqBsgG7AbrBqkGGgfrBqsGqQbtBuwGyAbtBsgGrQbtBq0G7gbJBqsG6wbKBu4GrQbLBlEHygaTB4UG7wZQBx4HhQZRB2QGzQbwBiAHzAbyBvEGzQbzBmcGigbOBlQHewd7B64GzgZ7B/QGrgZWByIHrwYiB9AGrwaLBs8GWAdbB9EG0AbRBlsH9gb2BmsG0QZsBvcGjQZ/B9IG9gZsBvgG9waAByQH0gZeB48G1AayBiQHJQeQBrIG+QaQBvkGJgeRBigHJwdgB7QGXwe0BkwGXwcqB9cGNgYqBzYG2AZhB7UGtgbYBtkGKwfaBpMGYQcrB9kG+gZiB/oGLAcuB/0GLQf+Bi4H+wb8Bi4H/gbbBi8Htwa3Bi8H/QYxBy8H2wZmB/8G/AYxB9sGuQYxB7kGAAcBB/8GZgcAB9wG3QY0BwIHAQcDBwQHAgc2B98GAwcDB98GBAc4B94G4AYFB98GNgc6BwcHBgcGBwcH4QbiBggHOQcIBwkHOQc5BwkHOgc6B+MGBwc6BwkH4wYIB+IG5AYIBwoHCQcLB+MGCQcJBwoHCwcIBw0HCgfkBg0HCAfBBg0H5AYKBw4HCwcNBwwHCgcKBwwHDgcLBw4H5gYLB+YG5QYRBw8HwQbBBg8HDQcNBz0HDAcOB+cG5gY9BzsHDAcMBzsHDgcPBz0HDQcQB+cGDgcOBzsHEAfoBhIHpQYSBxEHpQYQBxMH5wYTBxAHQAfoBhQHEgfDBhQH6AbDBhYHFAcVBxMHQAcVB+kGEweABhYHwwZHB+kGFQeABsQGFgdDBxYHGQdHBxcHGAfEBhkHFgcZB8QG6gYXBxoHGAdKBxoHFwfsBhwH6gYZB+oGHAdKB+sGGgcbB+sGSgccB+wG7QYdB+sGGwcdB8kG6wamB8kGHQemB+8GyQbvBqYHkwdRB80GHwceByAH8AbyBlMH8QbzBlMH8gbOBiEHVAfzBooGVQd7B1YH9AaLBpkHigYiB1kH0AZZB1sH0AZ9ByMH9Qb3Bn0HjQb4Bn4H9waAB9IGfwdeB1wHjwazBl4H1AYlB/kGsgadB7MG1QaDB2AHXwfWBtcGKAcqB4UH1wbYBisHKgf6BocHKwdiB4cH+gaGBywH2gYtB/0GLwctB/sGLgcwB/wG/gYwB2YH/AYABzIHMQdmBzMHAQfdBjIHAAfdBjUHMgc0BwEHMwc0B2wHAwcDBwIHNAfeBjUH3QY1B94GOAc2BwMHbAc3BwUHNgfiBjgH4AY6B24HOQc3BwYHBQduBwYHNwduBzoHBgc4B+IGOQcSBw8HEQc+Bw8HEgc9BzwHOwc+BzwHDwcPBzwHPQc7B0AHEAc7Bz8HQAc/BzsHPAcUB0EHEgcSB0EHPgc/B0IHQAdBBxQHFgdBB0QHbwdBB0MHRAdCBxUHQAdDB0EHFgdEB0YHQgdGBxUHQgdDB0UHRAdGB0cHFQdEB0UHcAdxB0MHGQdDB3EHRQdEB3AHRgdGB0gHRwdFB3EHcAdIBxcHRwdGB3AHSAcZB0kHcQdKBxcHSAdIB0sHSgdJBxkHTQccB00HGQdMBxsHSgdMB0oHSwccB04HTQftBk4HHAcbB0wHHQfuBk4H7QbuBncHTgd3B+4GTwfKBk8H7gbYB08HygbKBlEH2AeTB1AHhQbNBvEGHwcgB6gHzAaoB3gHzAZTB1IH8QbMBpUHIQfMBngHlQchB5UHVAfzBpgHUwdVB5gH8waxB1YHeweKBpkHVQdYB3wHiwaLBnwHmQdWB1cHIgdXB5oHIgciB5oHWQd9B1oHIwf2BlsHswf3Bn4HfQezB38H9gb4BlwHfgddB1wHXgezBp0HXgeCB/kGJQfNByYH+QZfByYHzQegB7YGKQeGB9oGYQdjBy0HLwdjB/sGLQeIB/4G+waIB/sGYweIBzAH/gZlBy8HMQcvB2UHYweIB2QHMAcxB2cHZQdkB2YHMAcyB2cHMQdkBzMHZgcyB2kHZwdkB2gHMwcyBzUHaQczB2gHNAc1B2oHaQdrB2wHaAdsBzQHaAc4B2oHNQdqBzgHbQdrB24HNwdrBzcHNgdrBzYHbAdtBzkHbgdtBzgHOQdvBzwHPgc8B28HPwdvBz4HQQdvB0IHPwdvB0QHQgdxB3MHcAdxB3IHcwdzB0gHcAeNB3EHSQdyB3EHjQdzB0sHSAd0B0sHcwd1B0kHTQeNB0kHdQd1B00Hdgd0B0wHSwdMB3QHkgd2B00HTgeSBx0HTAelBx0HkgelB6YHHQceB6gHIAd5B1IHUwd6B1MHmAd5B1MHegeVB5cHVAd7B1QHlwd7B5cHsAd7B7AHsQexB1cHVgfPBiMHWAckB4EHJQeCByUHgQeeB50H1Qb5BoIHzQcnB54H1QYoB54HJwfNB4MHXwefB54HKAfXBp8HKAegB2AHgwfQB4QH1waEB58H1waFB9AH1wagBykHYAeFByoHoQdhB7YG0QehByoHKwdiBywHuge6BywHhgeIB2MHZQdlB4kHiAeIB4kHiweIB4sHZAdnB2kHZQdlB2kHiQeLB2gHZAdpB4oHiQeKB4wHiQeJB4wHiweMB2sHiwdrB2gHiwdtB2kHagdpB20HigeMB4oHaweKB24HaweKB20HbgePB3IHjQePB44HcgdzB3IHjgd1B48HjQdzB5AHdAeOB5AHcwd0B5AHkQd0B5EHkgekB3YHTgekB04HdwelB5IHkQdRBx8H2AdQB8IHHgfCB6gHHgcfB/EGxAdSB8QH8QbFB3gHqAdSB3kHlAd4B8UHqQetB3gHqQetB5UHeAetB5YHlQeWB5cHlQeuB3oHmAdVB5kHmAeaB/oHWQcjB5sHWAdYB5sH3wf6B1sHWQf6B7MHWwdaB5sHIwd9B7QHWge0B30HfgfKB38HswecB38HygdcB10HfgecB4AHfwe1B4AHnAe1ByQHgAddB14Htge1B4EHJAe1B8wHgQe3B7YHXge3B14HnQfmB4MHzQeFB6EH0AfRB7YGoAeGB2EH0QehBysHhweiB4cHYgeiB2IHuge+B7wHjwePB7wHvQe9B44Hjwe9B9UHjgd1B74HjwfVB6MHjgejB5AHjgd2B74HdQekB74Hdge/B5AHoweRB5AHvwdPB9gHTAgfB8QHpwfCB8MHqAfEB1IHlAfDB8UHqAeqB5QHeQerB60HqQd6B6wHeQd5B6wHqgeqB6wHqwerB6wHrQesB3oHrgevB6wHrgesB68HrQetB68HlgeWB68H3QfdB5cHlgf0B7AHlwfJB64HmAeXB90H9AeYB5kHyQewB/YHsQffB3wHWAebB7IH3wfgB7MH+gdaB7QHmwd+B+MHtAe1B5wHywflB4IHgQflB80Hgge4B50HngefB84HngefB88HzgfoB6AH5gfmB6AHgwfQB6EHuQfSB4YH0QehB4cH0wfTB4cHoge6B4YH0ge8B7sHvQe9B7sH1Qe+B6QH7Ae/B6MH6wfAB5EHvwd3B+4HpAfAB6UHkQfuB3cHTwelB8EHpgeTB6YHwQfBB1AHkwcMCFAHwQenB/AHHwfxB1AHDAhQB/EHwgenB8QH2QfDB8YHxQeUB6oH2geqB8cH2gfcB6kHxQfHB6oHqwfHB6sH3AfcB6sHqQfdB68HyAfIB68Hrgf2B7AH9Af4B8kHmQd8B/gHmQexB/YH3gexB94HVwfeB5oHVwffB/gHfAfeB/oHmgeyB5sHtAfgB+IHswfiB8oHswf8B5wHygd+B+QH4wddB+QHfgfLB5wH/Ae2B+QHXQfLB8wHtQfMB+UHgQedB7gHtwf+B80H5QfOB7gHngeEB88HnwfoB9EHoAe5BwEI0AfSB9EHAAi5B6EH0wfUB9UHuwfVB9QH1gfXB+oHvge+B+oHvAfVB9YHowfsB9cHvgfWB+sHowekB+4H7Ae/B+sHCgjAB78HCghPB+8H7gdPB0wI7wenBw0I8AcNCKcH2QfCB/EHwwfEBw4I2QeUBw4IxAfaBw4IlAfcB8UHxgfbB8cH3AfIB64HyQfIBxEI3Qf4B98H+QfgB/oHFAiyB7QH4QfjBxUItAf8B8oH4gcWCMsH/Af9B8wHywcYCLYHtwflB8wH/Qe3B7gHGAj+B+YHzQfPB4QH/wfnB+gH5gfQB/8HhAcBCP8H0AcACNEH6AcBCLkH6QcDCNIHAAjpB7kH0wfpB9MHAggCCNMHogcCCKIHAwgDCKIHugcDCLoH0gfUB7sHBQjUBwUIBgi8B+oHBQi8BwUIuwcGCNYH1AcGCAgI1gfrB9YHCAgICCcI6wfrBycICgjuB+0H7Ae3CKUHwAelB7cIwQfDB/EH8gfyB8YHwwfaB/MHDggQCPMH2gfHBxAI2gfHB9sHEAjbB9wHDwgPCNwHxgfIB8kH9wcSCN0HEQgSCPQH3QfIB/cHEQj1B/YH9Af4B/cHyQcrCPYH9Qf2BysI3gf4B/kHEwgrCPoH3geyB/kH3wf5B7IH4QcUCPoHKwgUCOIH4AcVCOEHtAf7B+IHFAj7B/wH4gcVCOMH5AfkB7YHFwj9B8sHFggXCLYHGAgyCBgIuAcZCLgHzgcZCM4Hzwf+B+cH5gcZCM8H/wfnBwAI6AcECAMIAAgGCAUIJAgGCCQIJQjqBwcIBQjqB9cHBwglCAgIBgglCCYICAjsBwkI1wftBwkI7AdJCAoIJwjuB+8H7QcLCMAHCgi3CMAHCwgfB/AH2AcpCPEHDAgpCAwIbAjZByoIDQgOCCoI2QfyB/EHKQjbB24IEAgPCMYH8gduCNsHDwgSCBEITwgSCFEI9Af1B/QHUQj3B/gHEwgsCBQIKwguCOEHFQgWCPwH+wcXCBUI5Af7By8IFggwCBYILwgwCP0HFghZCP0HMAhZCOUH/QdZCDEI5QcZCDIIuAcxCP4H5QcxCOcH/gf/BzQIGQg0CP8HNQgaCAAI5wc1CP8HAQg1COkHXAgaCAQIAAg1CAEI6QdcCOkHAggCCAMINwg3CAMIBAg9CB4IHQggCB8IGwggCBsIHAhACCAIHAghCB8IIAgdCEEIHAgjCCAIQAghCCAIIwghCCIIHwgkCCIIIQgkCCEIJQhFCCEIIwgHCCIIBQgHCEMIIggFCCIIJAglCCEIRQgmCCUIRQjXBwkISAjXB0gIBwgmCCcICAgmCEkIJwhKCO0HKAgJCO0HSgjtB0sIKAjvB0sI7QfYB4kITAjwBw0I2AcOCE0IKghNCA4I8weKCPIHKQgPCPIHighSCBEI9wdPCBEIUAhRCBIITwhSCFAIEQgTCFMI9wdRCFQI9Qf3B1MIUghUCCsI9Qf5B+EHLQgTCPkHLQgtCOEHVQhWCBQILAjhBy4IVQhWCPsHFAh2CPsHVggVCBcILghXCC4IFwgXCFgIeQgYCFgIFwhYCBgIMgg0CDIIGQgzCOcHMQgzCBoI5wdeCAQIGghcCAIINggCCDcINgg2CDcIXgg3CAQIXgg4CGAIOQgbCDgIOQg8CDkIOwgfCDoIGwgbCDoIOAgbCDkIPAg8CDsIPQg8CBwIGwgcCDwIHQgdCDwIPQgeCD0IYwgfCD8IOgg+CB4IYwg+CB0IHghkCD8IHwhBCEAIHAgdCD4IQQgiCGQIHwhlCEEIPggiCEYIZAgjCEAIRAhCCEAIQQhECEAIQghCCEEIZQhDCEYIIggjCEQIZwhFCCMIZwgHCEYIQwhICEYIBwhHCEUIZwhHCCYIRQhJCCYIRwhICAkISghJCGkICwhJCAsICgjvB0wISwhrCMEHtwiICMEHawjYBw0IiQhsCAwIwQdsCMEHiAiMCE0I8wdOCA8IighOCG4IDwi7CG4ITggQCG0I8wdPCFAIUQhQCHAIUQgtCFMIEwhSCFMIbwhRCHEIVAhzCCwIKwhUCHMIKwgtCFUIdAhzCFYILAh2CC8I+wd2CHcILwhZCDAILwgvCHcIWQh5CFcIFwh3CHoIWQhaCDEIWQhaCFkIeggyCFsIWAg0CFsIMghaCDMIMQhaCF0IMwhbCDQINQhbCDUIewh7CFwINghdCBoIMwh7CDUIXAhdCF4IGgh9CDYIXgg5CH4IfwhgCH4IOQhfCGAIOAg6CF8IOAg5CH8IOwg7CH8IoAhhCF8IOghiCGEIPwg6CD8IYQigCD0IOwigCIIIPQg9CIIIYwg/CGQIYgiDCD4IYwiDCGUIPghlCIQIQghECEIIpghECKYIZwhICGYIRghnCKYIhQhnCIUIqAhnCKgIRwhpCEkIRwhoCEgISghqCGgISggoCGoISgiGCAsIaQhMCIkISwgNCLkIiQiKCCkIbAhvCFAIUghvCHIIUAhQCHIIcAhwCHEIUQhvCFMILQgtCHQIbwhwCI0IcQiOCHEIjQhxCHMIVAhvCHQIjwhzCHEIjgh1CFYIcwh4CFUILghVCHgIdAh1CHYIVgguCFcIeAh1CHcIdghXCHkIeAh5CFgIlghbCJYIWAiUCFoIegiWCFsImwiUCJoIWgibCFsIewibCHsIfAiaCF0IWgiZCF0Imgg2CHwIewh8CDYIfQh9CF4ImQiZCF4IXQidCF8InwhgCF8InQhgCJ0Ifgh+CJ4IfwhhCIAInwhfCGEInwhhCGIIgAiBCIIIoAiCCIEIswhjCIIIswi0CGMIswijCGIIZAi0CIMIYwhkCEYIowikCGUIgwhmCKMIRgikCIQIZQimCEIIhAhoCGYISAhHCIYIaQioCIYIRwgoCIcIaghLCIcIKAi3CAsIzgiJCKsISwirCIkIxggqCLkIDQi6CIoIbAiLCE4IigiPCHIIbwhyCI0IcAiPCKwIcghyCKwIjQisCJAIjQiNCJAIjgh4CI8IdAisCI8IkgiOCHUIcwiQCJEIjgiOCJEIdQiPCHgIkgiRCJUIdQh4CJMIkgiVCHcIdQh4CHkIkwiVCHoIdwh5CJYIkwiUCHoIlQiuCJoIlQiTCJsIlwiVCJoIlAiTCJYImwiXCJsImAiYCJkIrgiuCJkImgiYCJsIfAiYCHwIfQiYCH0ImQh+CJ0InAieCH4InAieCLEIfwixCKAIfwiyCKAIsQigCLIIgQihCIAIYghiCKMIoQiiCIMItAiiCKQIgwikCKUIhAimCIQIpQimCKcIhQinCKYIpQinCKgIhQhqCKkIaAhqCMUIqQiHCMUIagjOCAsIhghLCKsIhwhrCLcIqgjGCIkIuQi6CGwIiAhNCLkIKgiLCIoIuggQCG4IuwiSCK0IrAisCK0IkAiSCJcIrQiQCJUIkQitCJUIkAiTCJcIkgitCK4IlQiXCK4IrQiXCJgIrgivCJ4InAidCL0InAivCLEIngifCLAInQi/CLAInwi/CJ8IgAihCL8IgAiyCMAIgQjACLMIgQihCKMIZgjUCKQIogikCMMIpQikCNQIwwhoCMwIZgjNCKgIpwjNCLUIqAiGCKgItQiHCLYIxQirCLYIhwjOCKoItwi4CKsIxghrCKoIiAiICKoIughNCMcIuQjHCE0IjAjzB20IjAi9CLwInAicCLwIrwidCLAIvQjRCLEIrwjRCL4IsQi+CLIIsQjBCLMIwAjBCLQIswjCCLQIwQhmCMsIoQjCCKIItAjSCKIIwghmCMwIywjSCNQIogilCMMI1ginCKUIzQhoCKkIxAjFCMQIqQjXCIYItQjOCIYI1wirCLgItgiMCG0Ixwi6CE4IiwhtCBAIuwi8CL0I3wjwCK8IvAjRCK8I8Ai9CLAIyAjJCMgIsAiwCL8IyQjiCLIIvgjiCMAIsgihCMoIvwjLCMoIoQjBCMAI4wjVCMMI1AhoCMQIzAjVCNYIwwjWCM0IpQjNCNcItQjPCMQIxQjPCMUItgjOCNkIqgjPCLYI0Ai4CNAItgiqCNkI7AjsCLoIqgjGCO0IuAjGCLkI7QjHCNsIuQhOCLoI2gjfCO8IvAjvCPAIvAi9CMgI4AjfCL0I4AjRCPIIvgjiCL4I8gjJCL8IygjKCMsI0wjSCMIIwQjMCNMIywjMCOcI0wjSCOUI1AjUCOUI1QjECOcIzAj1CM0I1gjNCPUI1wjnCMQI2AjPCNgIxAjOCNcI6gjZCM4I6gjtCNAIuAjaCLoI7AjtCLkI2wjeCE4I2gjHCNwI2wjcCMcIbQjcCG0I3QjdCG0IuwjdCLsI3gjeCLsITgjhCOII8gjzCMAI4gjBCOMI5AjkCNIIwQjSCOQI5QjmCNUI5QjVCPUI1gjVCOYI9QjYCOgI5wjXCPUI6Qj3COgI2AjXCOkI6gjPCPcI2AjPCOsI9wjqCAAJ2QjQCOsIzwgACewI2QjtCOsI0AjuCO8I3wgECfAI7wjfCOAI7gjwCA8J0QjyCNEIDwngCMgI8QjICMkI8QjKCPEIyQjKCPQI8QjiCOEI8wjTCPQIygjTCPwI9AjzCOMIwAgICeMI8wjjCAgJ5AjTCAkJ/AjnCAkJ0wj2COoI6Qj2CAAJ6gj4CPcI6wgACdoI7AjtCPgI6wgDCd0I3gjtCNsI+Aj4CNsI+Qj5CN0IAwnbCNwI+Qj5CNwI3QjuCAQJ7wjwCAQJDwngCPoI7gjgCPEI+ggPCfsI8gjhCPII+wj7CAUJ4QgFCfMI4QgICeUI5AgKCeUICAnnCAsJCQnmCOUICgnoCAsJ5wjmCP0I9QjoCP8ICwnpCPUI/Qj3CP8I6AjpCP0I9gj+CAAJ9gj4CP8I9wj/CPgIAQkCCQAJ/ggBCfkIAwkCCdoIAAkBCfgI+QgCCd4I2ggCCQMJ3gj6CBAJ7gjuCBgJBAkGCfEI9Aj8CAYJ9AgRCfMIBQn8CAcJBgkICfMIEQn8CAkJBwkKCf0I5gj/CAwJCwkBCQwJ/wgMCQEJFAkUCQEJDQkXCQIJFgkWCQIJ/ggNCQEJAwkNCQMJAgkQCQ4J7ggOCRgJ7ggECRgJDwkYCRkJDwkPCRkJ+wgkCfoI8Qj6CCQJEAkZCRoJ+wgGCSQJ8QgFCfsIGgkaCREJBQkHCRIJBgkICREJGwkJCRwJBwkTCQoJCAkLCRwJCQkLCQwJHAn2CP0IFQkVCf4I9ggtCRQJDQktCQ0JFwkNCQIJFwkGCRIJJAkICRsJEwkqCRwJDAkKCRMJHQkdCR4JCgkeCf0ICgkUCSoJDAkfCf0IHgkVCf0IHwkWCf4IFQkgCQ4JEAkiCQ4JIAkiCRgJDgkhCRgJIgkZCRgJIQklCRAJJAklCSAJEAkhCRoJGQkhCSMJGgkjCREJGgkSCSYJJAkkCSYJJQkwCREJIwkwCRsJEQkHCSYJEgkHCSgJJgkcCSgJBwknCRMJGwkpCSgJHAkTCScJHQkqCSkJHAkUCSsJKgktCSsJFAksCRUJHwktCRcJLgkuCRcJFgkuCRYJLAksCRYJFQk1CSIJIAk2CSIJNQk2CSEJIgkgCSUJNQkvCSEJNgkvCSMJIQk7CSUJJgkwCSMJLwk6CRsJMAk7CSYJKAk6CScJGwkyCScJOgkxCSgJKQkxCSkJMwkyCR0JJwkqCTMJKQkrCTMJKgk+CR4JHQk+CR8JHgkrCS0JNAk0CS0JLgksCR8JPgklCTgJNQk1CTgJNgk3CS8JNgklCTsJOQk4CSUJOQk/CS8JNwk/CTAJLwk/CToJMAk/CUMJOgkxCTsJKAkyCToJQwlDCTwJMgkyCTwJHQkzCSsJPQlGCT4JPAlGCUcJPgk+CR0JPAk0CT0JKwk0CS4JSAlICS4JLAlICSwJRwlHCSwJPgk3CTYJOAk4CUAJNwk5CUAJOAk3CUEJPwlACUEJNwk/CUEJQwkxCTkJOwk5CUIJQAlACUUJQQkxCUIJOQlCCUUJQAlFCUQJQQlECUYJQQlBCTwJQwlBCUYJPAkzCUIJMQk9CUIJMwlCCT0JRQlFCUgJRAlECUgJRglFCT0JNAlFCTQJSAlICUcJRgk=";function Iw(s){const e=new ln,t=16064315,n=16774891;e.sweep([[0,.209,0,.439,.421,11996981],[0,.347,-.014,.409,.382,t],[.017,.469,-.03,.335,.326,t],[.083,.582,-.042,.266,.258,t],[.197,.654,-.046,.206,.197,t],[.34,.659,-.044,.154,.16,t],[.459,.603,-.035,.118,.126,14881584],[.536,.481,.004,.072,.073,13109546],[.552,.381,.035,.024,.026,t]],22,t,[0,0,1]);const i=[[.124,.399],[.138,.455],[.173,.49],[.25,.496],[.31,.47],[.327,.427],[.32,.378]];e.surface(i.length,88,(h,d)=>{const[p,g]=i[h],f=g+.005*be(22*d);return[f*be(d),p+.011*ve(3*d)+.007*ve(22*d),.95*f*ve(d),In(n,.9+.1*be(22*d))]}),e.leaf(-.18,.195,.44,2.94,.196,.114,.066,35923),e.leaf(-.18,.205,.438,2.03,.143,.17,.061,3784018);for(const[h,d,p]of[[-.207,.193,.457],[-.133,.207,.475],[-.181,.258,.465]])e.organic(h,d,p,.05,.05,.05,16722241,8,6,.02);const r=e.geometry(),o=[],a=[];for(let h=0;h<r.attributes.position.count;h++){const d=h<198?[0,0,.46,1.03,1.57,2.08,2.66,3.15,4][Math.floor(h/22)]:0,p=Math.floor(d),g=d-p;o.push(p,Math.min(p+1,4),0,0),a.push(1-g,g,0,0)}r.setAttribute("skinIndex",new zr(o,4)),r.setAttribute("skinWeight",new jt(a,4));const c=new Eh(r,ya);c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1;const l=[];for(const[h,d,p]of[[0,0,0],[0,.332,0],[.103,.246,-.042],[.259,.078,0],[.169,-.177,.046]]){const g=new Wa;g.name="Cap"+l.length,g.position.set(h,d,p),(l.at(-1)??c).add(g),l.push(g)}c.bind(new Vr(l)),c.position.y=.281,c.rotation.z=-.073,s.add(c),l[4].add(new ln().organic(.024,-.145,.05,.146,.148,.146,n,15,10,.093).mesh(ya));const u=new Float32Array(5),A=new Float32Array(5);return(h,d,p,g,f,m)=>{for(let v=1;v<=4;v++){const S=v/4,x=l[v],y=p-.58*v,C=.036*ve(3.7*d-v*.64)+g*(.062+.123*ve(y*2))+m*.176;for(let w=h;w>0;w-=1/120){const E=Math.min(.008333333333333333,w);A[v]+=E*((C-u[v])*(1120-120*v)-A[v]*28),u[v]+=A[v]*E}x.rotation.set(-g*(v===1?.34:.067)-.062*S*f+.042*ve(2.7*d-.63*v),g*.115*ve(y)+f*(.1+.12*S),u[v]+.064*g*ve(y)-f*.1)}}}function Rw(){const s=Uint8Array.from(atob(Tw.split(",")[1]),C=>C.charCodeAt(0)).buffer,e=new Uint16Array(s,0,1)[0],t=Float32Array.from(new Int16Array(s,2,3*e),C=>C/12e3),n=new Zn;n.setAttribute("position",new Dn(t,3)),n.setIndex(new Dn(new Uint16Array(s,2+e*6),1)),n.computeVertexNormals();const i=new Eh(n,Ri({color:16760329,rim:.48,gloss:.23,fragment:`
    outgoingLight.g*=.75+.25*smoothstep(.25,1.,outgoingLight.r);
    outgoingLight+=vec3(.15,.026,.003)+edge*vec3(.14,.11,.014);
  `}));i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1;const r=[];function o(C,w,E,P,I){const D=new Wa;return D.name=C,D.position.set(E,P,I),w.add(D),r.push(D),D}const a=o("Hips",i,0,.68,0),c=o("Chest",a,0,.27,0),l=o("Head",c,0,.446,0),u=[-1,1].map(C=>{const w=C<0?".R":".L",E=o("UpperArm"+w,c,C*.293,.218,0),P=o("Elbow"+w,E,C*.155,-.239,-.018),I=o("Thigh"+w,a,C*.158,-.016,0),D=o("Knee"+w,I,0,-.295,.026),G=o("Foot"+w,D,C*.014,-.219,-.035);return{s:C,arm:E,elbow:P,thigh:I,knee:D,foot:G}}),A=[],h=[];for(let C=0;C<t.length;C+=3){const w=Math.abs(t[C]),E=t[C+1],P=t[C]<0?3:8,I=wt(.246,.411,w)*wt(.48,.61,E)*(1-wt(1.2,1.36,E)),D=1-wt(.58,.807,E),G=wt(1.204,1.37,E),R=wt(.72,1.1,E),T=1-wt(.836,1.02,E),U=1-wt(.26,.48,E),L=1-wt(.103,.236,E),Q=(1-I)*(1-D),q=[[0,Q*(1-R)],[1,Q*R*(1-G)],[2,Q*G],[P,I*(1-T)],[P+1,I*T],[P+2,D*(1-I)*(1-U)],[P+3,D*(1-I)*U*(1-L)],[P+4,D*(1-I)*U*L]].sort((O,W)=>W[1]-O[1]);for(const[O,W]of q.slice(0,4))A.push(O),h.push(W)}n.setAttribute("skinIndex",new zr(A,4)),n.setAttribute("skinWeight",new jt(h,4)),i.normalizeSkinWeights(),i.bind(new Vr(r));const d=Iw(l),{damp:p}=es;let g=0,f=0,m=0,v=0,S=0,x=0;function y(C,w,E,P,I,D){const G=(E-S)/Math.max(.001,w);S=E,x=p(x,es.clamp(G*.14,-1,1),15,w),v=p(v,E,23,w),m=p(m,es.clamp(D*.074,-1,1),12,w),f=p(f,+P,17,w);const R=v*(1-I);g+=w*((6.5*Math.sqrt(v)+7.25*v)*(1-I)+I*(2+6*v));const T=ve(C*3.05),U=ve(g),L=-be(g*2-.31),Q=1-f,q=.016*T*(1-R)+(.061*L+.012)*R-.036*Math.abs(x)+I*.056*ve(C*4);a.position.set(-.046*R*be(g),.68+q,0),a.rotation.set(.023*R*L,-.154*U*R*(.4+.6*Q),.055*R*be(g)-.095*m),c.rotation.set(.022+.216*R-.129*f+.33*I+.123*x+.032*R*L,.36*ve(g-.21)*R*(.21+.79*Q)+.05*T*(1-R),-.105*be(g-.3)*R-.164*m+.024*T),l.rotation.set(-.076-.14*R-.17*I-.09*x+.045*R*ve(2*g-.92)+.028*ve(C*3.05+.6),.123*ve(C*1.48)*(1-R)-.177*U*R*Q+.24*m,.062*ve(C*1.91)*(1-R)+.064*R*be(g-.44)+.112*m),d(w,C,g,R,m,x);for(const{s:O,arm:W,elbow:Z,thigh:te,knee:Be,foot:J}of u){const oe=U*O*R,xe=Math.max(0,O*be(g-.08))*R,Te=Math.max(0,O*be(g+.36))*R,Ae=Math.max(0,-O*be(g))*R;te.rotation.x=-.82*oe-.65*xe-.168*Ae-.22*I,Be.rotation.x=.045+1.34*Te+.31*Ae+.45*I,J.rotation.x=-.04-.37*Te+.42*oe-.17*Ae;const Ue=O*ve(g-.18)*R;W.rotation.set((.88*Ue-.048+.21*R+.052*ve(C*3+O)*(1-R))*Q-1.053*f-.32*I,-O*(f*.16+R*Q*.14),O*(.038*T+.094*R*Q-.16*f+I*(.75+.48*U)*Q)),Z.rotation.x=-.12-(.57*R+.275*Math.max(0,-Ue))*Q-.6*f}return{wave:U*v,lift:q,step:g,turn:m}}return{body:i,animate:y}}const nu=Ws,kl=()=>Ri({rim:.15,gloss:.025,vertex:`
    float gust=sin(time*1.42+pos.x*.85+pos.z+modelMatrix[3].x);
    transformed.x+=.073*gust*smoothstep(.53,3.,pos.y);
    transformed.y+=.028*sin(2.3*time+pos.x*3.)*smoothstep(1.6,3.,pos.y);`});function Dw(s){const e=kl();e.transparent=!0,e.colorWrite=!1;const t=new ln,n=new ln,i=[],r=new Map,o=(A,h)=>{const d=Math.floor(A/5)+","+Math.floor(h/5);return r.has(d)||r.set(d,new ln),r.get(d)};function a(A,h,d,p,g,f=7){for(let m=0;m<f;m++){const v=Yt*(m+ct()*.4)/f;A.leaf(h,d,p,v,(.35+ct()*.72)*g,(.26+ct()*.74)*g,.2*g,[2991168,9427744,5752628,11987247][m%4])}}function c(A,h,d,p,g,f){for(let m=0;m<6;m++)A.leaf(h,d,p,m*Yt/6+.3,g,.38*g,.319*g,f);A.organic(h,d+g*.28,p,g*.39,g*.32,g*.39,16756234,7,4,.04)}function l(A,h,d,p){const g=new ln,f=g,m=12280124;ui(s,A,.007,h,1.96*d,1.41*d,.37),ui(s,A,.01,h,.79*d,.62*d,.51);const v=E=>f.sweep(E.map(([P,I,D,G])=>[A+P*d,I*d,h+D*d,G*d]),9,m);v([[0,-.06,0,.48],[0,.16,0,.34],[-.05,.53,0,.26],[0,.95,-.04,.208],[.135,1.93,0,.15]]);for(let E=0;E<4;E++){const P=E*1.57+.3;v([[.63*be(P),-.06,.63*ve(P),.088],[.34*be(P),.099,.34*ve(P),.159],[0,.42,0,.193]]),v([[0,.82+E*.09,0,.171],[.42*be(P),1.24+E*.09,.42*ve(P),.115],[.77*be(P),1.85,.77*ve(P),.087]]),a(g,A+be(P)*.7*d,0,h+ve(P)*.7*d,.55*d)}const S=p%3===1,x=S?[16224809,16757286,16741172,16031778,16762432]:[5355317,8441123,3188043,6080306,10870316];for(let E=0;E<9;E++){const P=E*2.399+.38*p,I=E>=5,D=E===8,G=D?.04:I?.524:.912,R=A+d*G*be(P),T=h+d*G*ve(P),U=d*(D?2.98:I?2.47+.17*ve(2*P):1.94+.15*be(3*P)),L=d*(D?.84:I?.79:.637+ct()*.19),Q=x[D?4:I?1+E%2*3:E%4],q=ct()*Yt;g.surface(8,15,(O,W)=>{const Z=(O/7-.5)*2.88,te=.092*be(W*5+q)+.08*ve(3*W+Z+.6),Be=L*be(Z)*(1+te*be(Z)),J=U+L*(.83*ve(Z)+te*.72);return[R+Be*be(W)+.13*L*ve(Z),J,T+Be*ve(W),In(Q,.49+.64*O/7+.05*be(W*5+q))]});for(let O=0;O<3;O++){const W=O*2.12+P,Z=R+.69*L*be(W),te=U+.53*L,Be=T+.69*L*ve(W);g.leaf(Z,te,Be,W+.67,.275*d,.161*d,.108*d,In(Q,1.27)),g.leaf(Z,te,Be,W-.5,.198*d,.208*d,.093*d,In(Q,1.47))}if(!D){const O=R+L*.93*be(P),W=U+.14*d,Z=T+L*.93*ve(P),te=S?15874114:16725568;g.surface(7,10,(Be,J)=>{const oe=(Be/6-.5)*2.84,xe=.183*d*be(oe)*(1+.17*ve(oe)+.043*be(5*J));return[O+xe*be(J),W+d*(.18*ve(oe)-(Be===6?.05:0)),Z+xe*ve(J),In(te,.58+Be*.111)]}),g.sweep([[O,W+.105*d,Z,.028*d],[O+.035*d,W+.24*d,Z,.016*d]],5,7684134),g.leaf(O,W+.191*d,Z,P+1.12,.193*d,.111*d,.087*d,8834610)}}const y=kl();y.transparent=!0;const C=g.mesh(y);C.name="Orchard tree "+p,C.geometry.translate(-A,0,-h),C.position.set(A,0,h),C.renderOrder=11;const w=u(C);s.add(C,w),i.push({mesh:C,nearest:w,s:d})}function u(A){const h=A.clone();return h.material=e,h.castShadow=!1,h.visible=!1,h.renderOrder=10,h}nu.forEach(([A,h,d],p)=>l(A,h,d,p));for(let A=0;A<1340;A++){const h=ct()*28-14,d=ct()*26-13,p=Os(h,d);if(Mw(h,d)<.09||p<1.11)continue;const g=o(h,d),f=.124+ct()**2*.36;a(g,h,0,d,f,4),A%4===0&&c(g,h,f*.52,d,.11+ct()*.11,[16776170,16737404,16768293][A/4%3])}for(let A=0;A<32;A++){const h=A*Yt/32+.028*ve(A*16);let d=1;for(let f=0;f<4;f++)d+=1.136-Os(Rt.x+Rt.w*d*be(h),Rt.z+Rt.h*d*ve(h));const p=Rt.x+Rt.w*d*be(h),g=Rt.z+Rt.h*d*ve(h);if(!(ve(h*4+.6)<.1)){for(let f=0;f<3;f++){const m=.164+ct()*.234;n.organic(p+ct()*.51-.26,.04,g+ct()*.6-.3,m,m*.74,m*.91,[12822187,16241322,10525613][f],8,5,.138)}a(t,p,0,g,.68),A%2===0&&c(t,p,.42,g,.219,16737665)}}for(const[A,h,d]of[[4.1,-2.04,.46],[4.87,-2.5,.3],[4.57,-1.28,.21],[6.34,2.82,.47],[5.58,2.66,.32],[7.81,-.52,.43],[3.97,1.79,.26]]){const p=A+Rt.x-6.12,g=ct()*Yt;if(n.surface(3,22,(f,m,v)=>{const S=g+m,x=d*(v===0?.19:1)*(f===0?.91:1);return[p+x*be(S),.023+f*.021,h+x*ve(S),f===2?8054082:1677393]}),ui(s,p,.012,h,d*1.33,d*1.33,.38),d>.4){c(n,p,.073,h,.295,16747694);for(let f=0;f<6;f++)n.leaf(p,.079,h,Yt*f/6,.147,.267,.079,16760788)}}for(const[A,h,,d,p]of Ws)for(const g of[.41,2.05,3.48]){const f=A+d*.66*be(g),m=h+p*.66*ve(g),v=o(A,h);v.organic(f,.162,m,.41,.423,.464,4304693,9,6,.147);for(let S=0;S<6;S++){const x=S*Yt/6;a(v,f+.31*be(x),.14,m+.31*ve(x),.52,4),S%2===0&&c(v,f+.317*be(x),.52,m+.316*ve(x),.17,S?16777190:16733316)}}s.add(t.mesh(Gl),n.mesh(ya));for(const A of r.values())s.add(A.mesh(Gl,!1));return(A,h,d)=>{for(const{mesh:p,nearest:g,s:f}of i){const m=p.position.x-A,v=p.position.z-h,S=(1-wt(1.12*f,1.98*f,Math.abs(m)))*wt(-.9,.5,v)*(1-wt(2.57*f,4.1*f,v));p.material.opacity+=(1-.84*S-p.material.opacity)*(1-Math.exp(-14*d)),g.visible=p.material.opacity<.998,p.castShadow=Math.abs(m)<9.8&&Math.abs(v)<9.5}}}function zl(s){return wt(0,.09,s)*(1-wt(.36,1,s))}function Pw(s){const e=new ln().organic(0,0,0,1,.83,1,16777215,7,5,.134),t=_w(new ln,0,0,0,1,16777215,4,.29),n=new ln().surface(2,44,(d,p)=>[(1-d*.073)*be(p),0,(1-d*.073)*ve(p),16777215],!1),i=[e,t,n].map(d=>{const p=d.geometry();p.setAttribute("fade",new Ba(new Float32Array(128),1));const g=new Va({side:Tn,transparent:!0,depthWrite:!1});g.forceSinglePass=!0,g.onBeforeCompile=m=>{m.vertexShader=`attribute float fade;varying float vFade;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFade=fade;`),m.fragmentShader=`varying float vFade;
`+m.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=vFade;
#include <opaque_fragment>`)};const f=new Mh(p,g,128);return f.renderOrder=3,f.frustumCulled=!1,s.add(f),f}),r=new Bt,o=new ke,a=[];function c(d,p,g,f,m,v,S=0,x=1){const y=i[d];y.count>=128||(r.position.set(p,g,f),r.rotation.set(d===1?1.02:0,S,0,"XYZ"),r.scale.setScalar(m),r.updateMatrix(),y.setMatrixAt(y.count,r.matrix),y.geometry.attributes.fade.setX(y.count,x),y.setColorAt(y.count++,o.set(v)))}function l(d,p,g=!1){a.push({type:2,x:d,z:p,y:g?.023:.028,t:0,life:g?.68:.89,r:g?1.88:1.08,c:g?16777215:12386303})}function u(d,p,g,f=!1){for(let m=0;m<(f?21:9);m++){const v=ct()*Yt,S=(.68+ct()*1.6)*(f?2:.81);a.push({type:1,x:d,y:p,z:g,dx:S*be(v),dz:S*ve(v),dy:2+ct()*(f?5:2),t:0,life:.43+ct()*.61,r:(f?.17:.104)*(.58+ct()),c:[16772969,16777215,16733047,9764823][m%4]})}f&&l(d,g,!0)}function A(d,p,g){g&&l(d,p);for(let f=0;f<5;f++)a.push({type:0,x:d,y:.056,z:p,dx:ct()-.5,dz:ct()-.5,dy:ct()*(g?2.5:.72),r:.045+ct()*.068,c:g?13565951:16112587,t:0,life:ct()*.24+.21})}function h(d,p,g){for(const f of i)f.count=0;for(let f=a.length-1;f>=0;f--){const m=a[f];m.t+=p;const v=m.t/m.life;if(v>1){a.splice(f,1);continue}if(m.type===2)c(2,m.x,m.y,m.z,m.r*(1-.86*(1-v)**2),m.c,0,zl(v)*.81);else{const S=m.y+m.dy*m.t-(m.type===1?6:1)*m.t*m.t,x=m.dy>0&&S<m.y?wt(0,Math.min(m.y,.32),S):1;S>0&&c(m.type,m.x+m.dx*m.t,S,m.z+m.dz*m.t,m.r*(1-.72*v*v),m.c,m.dx*v*3,zl(v)*x)}}for(const f of g)if(f.state==="free")for(let m=0;m<3;m++){const v=m*2.094+f.phase+d*.97,S=Math.max(0,ve(v*3.74))**5;S>.02&&c(1,f.x+.57*be(v),.69+.43*ve(v*2.74),f.z+.53*ve(v),S*.102,16775090,0,wt(0,.35,S))}for(let f=0;f<18;f++){const m=d*.77+f*11.2,v=.09*Math.max(0,ve(m))**4;v>.005&&c(1,Rt.x+2.6*ve(f*37),.069,.12+3.1*be(f*21+m*.07),v,16777215,0,wt(0,.05,v))}for(const f of i)f.geometry.attributes.fade.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0)}return{update:h,burst:u,footstep:A,ripple:l}}function Fw(s){const e=document.querySelector("#stick"),t=e.firstElementChild,n=new Set,i=/^(Key[WASD]|Arrow(Up|Down|Left|Right))$/;let r=null,o,a,c=0,l=0,u;function A(){r=null,c=l=0,e.classList.remove("active")}function h(){A(),n.clear()}addEventListener("keydown",g=>{!i.test(g.code)||g.ctrlKey||g.metaKey||g.altKey||(g.preventDefault(),n.add(g.code))}),addEventListener("keyup",g=>n.delete(g.code)),addEventListener("blur",h),addEventListener("resize",h),document.addEventListener("visibilitychange",h),s.addEventListener("contextmenu",g=>g.preventDefault()),s.addEventListener("pointerdown",g=>{r!==null||g.button!==0||(r=g.pointerId,s.setPointerCapture(r),u=Math.min(innerWidth,innerHeight)*(g.pointerType==="mouse"?.086:.13),o=g.clientX,a=g.clientY,e.style.setProperty("--size",u*2+"px"),e.classList.add("active"),d(g))});function d(g){if(r!==g.pointerId)return;const f=g.clientX-o,m=g.clientY-a,v=Math.hypot(f,m),S=1/Math.max(v,u*.77);c=f*S,l=m*S,v>u*1.5&&(o=g.clientX-c*u*1.5,a=g.clientY-l*u*1.5),e.style.left=o+"px",e.style.top=a+"px",t.style.transform="translate("+c*69+"%,"+l*69+"%)"}s.addEventListener("pointermove",d);for(const g of["lostpointercapture","pointerup","pointercancel"])s.addEventListener(g,f=>{r===f.pointerId&&A()});const p=(g,f)=>+(n.has("Key"+g)||n.has("Arrow"+f));return()=>{const g=p("D","Right")-p("A","Left"),f=p("S","Down")-p("W","Up");if(g||f){const S=Math.hypot(g,f);return[g/S,f/S]}const m=Math.hypot(c,l);if(m<.092)return[0,0];const v=(m-.092)/(.908*m);return[c*v,l*v]}}function Uw(){let s,e=!1,t=!1,n=!1,i=!1,r=!1,o=!1;function a(){if(!s||!e)return;i||(i=!0,s.ready());const c=t&&!r&&!o;c!==n&&(n=c,c?s.start():s.stop())}return{attach(c){s=c,a()},ready(){e=!0,a()},playing(){t||(t=!0,a())},focus(c){r=!c,a()},pause(c){o=c,a()},get suspended(){return o||r}}}function Lw(){const s=Uw();return addEventListener("blur",()=>s.focus(!1)),addEventListener("focus",()=>s.focus(!document.hidden)),addEventListener("pagehide",()=>s.focus(!1)),addEventListener("pageshow",()=>s.focus(!document.hidden)),document.addEventListener("visibilitychange",()=>s.focus(!document.hidden)),s}const ja=Lw(),Zi=document.querySelector("canvas"),Gs=new kg({canvas:Zi,alpha:!1,antialias:!0,powerPreference:"high-performance"});Gs.shadowMap.enabled=!0;Gs.shadowMap.type=Is;const _n=new Bd;_n.background=new ke(11392881);const ss=new mn(38,1,.18,84),hn=new Rh(16772541,2.46);hn.position.set(-6,10,4);hn.castShadow=!0;hn.shadow.mapSize.set(1024,1024);Object.assign(hn.shadow.camera,{left:-11,right:11,bottom:-11,top:11,near:.1,far:36});hn.shadow.normalBias=.021;hn.shadow.bias=-22e-5;hn.shadow.radius=2.16;_n.add(hn,hn.target,new Vd(16772601,16749758,1.92),new Rh(15386111,.59),Sw());const Nw=Dw(_n),Fr=Rw();_n.add(Fr.body);const Ta=ui(_n,0,.011,0,.69,.482,.55),Ia=xw(_n),oi=[],Bs=Pw(_n),Po=Ew(_n),Qw=Fw(Zi),iu=nu.map(([s,e,t])=>[s,e,.52*t+.24]);iu.push([qn.x,qn.z-.14,.92]);const Ow=bw(_n),Gw=gw(_n,Ta),{damp:Cr,clamp:Vl}=es;let Ra,su=245e4;function $a(){const s=innerWidth,e=innerHeight;ss.aspect=s/e,Ra=13.3*Math.max(1,Math.min(1.54,(1.19/ss.aspect)**.58)),ss.updateProjectionMatrix(),Gs.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(su/(s*e)))),Gs.setSize(s,e,!1)}$a();addEventListener("resize",$a);let mt=0,gt=0,Wt=-.47,Xi=0,qi=0,Ss=0,Cs=0,Yn=0,Fo=0,Uo=0;const Ji=an(),Wl=an(),Hw=an();function ru(s){Yn+=s,jh.value=Yn;const[e,t]=Qw(),n=Hl(mt,gt);(e||t)&&ja.playing();const i=4.56-n*1.93;Xi=Cr(Xi,i*e,16,s),qi=Cr(qi,i*t,16,s);const r=mt,o=gt;mt=Vl(mt+Xi*s,-11,11),gt=Vl(gt+qi*s,-10,10);for(const[p,g,f]of iu){const m=Math.hypot(p-mt,g-gt);if(m<f){const v=f/Math.max(.001,m);mt=p+(mt-p)*v,gt=g+(gt-g)*v}}const a=s>0?Math.min(1,Math.hypot(mt-r,gt-o)/(s*i)):Math.min(1,Math.hypot(Xi,qi)/i),c=Wt;if(a>.08){const p=Math.atan2(Xi,qi)-Wt;Wt+=Math.atan2(ve(p),be(p))*(1-Math.exp(-s*17))}const l=Math.hypot(mt-qn.x,gt-qn.z),u=Os(mt,gt),A=Hl(mt,gt),h=-.23*(1-wt(.77,1,u))-.76*A;Fr.body.position.set(mt,h,gt),Fr.body.rotation.y=Wt,Ta.position.set(mt,Math.max(.012,h+.014),gt),Ta.visible=u>=.98;const d=Fr.animate(Yn,s,a,oi.length>0,A,(Wt-c)/Math.max(.001,s));if(a>.25&&Math.floor(d.step/Math.PI)!==Fo){Fo=Math.floor(d.step/Math.PI);const p=Fo%2?.164:-.164;Bs.footstep(mt+p*be(Wt)-.18*ve(Wt),gt-p*ve(Wt)-.18*be(Wt),u<1)}Uo-=s,u<.97&&Uo<0&&(Bs.ripple(mt,gt),Uo=1.01);for(const p of Ia){p.timer+=s;const g=p.mesh,f=Math.hypot(mt-p.x,gt-p.z);if(p.state==="cooldown"&&p.timer>4&&f>1.58&&(p.state="free",p.timer=0),p.shadow.visible=p.aura.visible=g.visible=p.state==="free",p.state==="free")g.scale.setScalar(wt(0,.32,p.timer+.001)),g.position.set(p.x,.14+.048*ve(Yn*2.77+p.phase),p.z),g.rotation.set(0,(p.phase%1-.5)*1.04+.098*ve(Yn*1.5+p.phase),0),f<1.04&&oi.length<5&&l>qn.r&&(p.state="held",p.timer=0,oi.push(p),p.from=g.position.clone(),p.shadow.visible=p.aura.visible=!1,Bs.burst(p.x,.71,p.z));else if(p.state==="sending"){g.visible=!0;const m=Math.min(1,p.timer/p.flight);Ji.copy(p.slot.mesh.position),g.position.lerpVectors(p.from,Ji,m),g.position.y+=ve(Math.PI*m)*1.1,g.scale.setScalar(.86+(p.slot.size-.86)*m),g.rotation.y=p.initialYaw+(p.slot.mesh.rotation.y-p.initialYaw)*m,m===1&&(p.state="cooldown",p.timer=0,g.visible=!1,Po.land(p.slot,p.id),Bs.burst(Ji.x,.39,Ji.z,p.last))}}if(oi.forEach((p,g)=>{const f=p.mesh;f.visible=!0;const m=(.018+g*g*.009)*ve(Yn*4.1-g*.48)+d.wave*g*.017-d.turn*(.073+g*.052),v=wt(0,.255,p.timer);Ji.set(mt+(.648+.047*g)*ve(Wt)+m*be(Wt),h+1.012+d.lift+g*.598+.096*A,gt+(.648+.047*g)*be(Wt)-m*ve(Wt)),f.position.lerpVectors(p.from,Ji,v),f.position.y+=ve(Math.PI*v)*.27,f.rotation.set(.015*d.wave,Wt,-m*.45,"YXZ"),f.scale.setScalar(.86)}),oi.length&&l<qn.r){for(const[p,g]of oi.entries())g.slot=Po.reserve(),g.flight=.4+.108*p,g.last=p===oi.length-1,g.initialYaw=g.mesh.rotation.y%(Math.PI*2),g.state="sending",g.timer=0,g.from=g.mesh.position.clone();oi.length=0}Nw(mt,gt,s),Po.update(Yn,s),Ow.update(s,mt,gt),Gw(),Bs.update(Yn,s,Ia),Ss=Cr(Ss,mt+.114*Xi,7.4,s),Cs=Cr(Cs,gt+.114*qi,7.4,s),Wl.set(Ss,.72,Cs),ss.position.set(Ss,.72+Ra*.74,Cs+Ra*.673),ss.lookAt(Wl),hn.target.position.set(Math.round(Ss*32)/32,0,Math.round(Cs*32)/32),hn.position.copy(hn.target.position).add(Hw.set(-7,11,4)),Gs.render(_n,ss)}let Yl=performance.now(),Xl=0,Lo=0;function ou(s){const e=Math.max(0,Math.min(.06,(s-Yl)*.001));Yl=s,!document.hidden&&!ja.suspended&&(ru(e),e>0&&Yn>2&&(Lo+=e,++Xl===80&&(Lo>2.45&&Zi.width*Zi.height>68e4&&(su=Math.max(64e4,Math.floor(Zi.width*Zi.height*.72)),$a()),Xl=Lo=0))),requestAnimationFrame(ou)}Ia.forEach(s=>s.timer=1);ru(0);ja.ready();requestAnimationFrame(ou);

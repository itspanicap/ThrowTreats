(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Lo="187",au=0,vl=1,ou=2,Is=1,lu=2,Cs=3,Ui=0,Xt=1,Sn=2,ns=0,is=1,Ha=2,El=3,wl=4,cu=5,ts=100,fu=101,uu=102,du=103,hu=104,pu=200,Au=201,gu=202,mu=203,Qc=204,Oc=205,xu=206,Mu=207,vu=208,Eu=209,wu=210,_u=211,Bu=212,Su=213,Cu=214,Ga=0,ka=1,za=2,Ls=3,Va=4,Wa=5,Ya=6,Xa=7,No=0,bu=1,yu=2,Vn=0,Hc=1,Gc=2,kc=3,zc=4,Vc=5,Wc=6,Yc=7,_l="attached",Tu="detached",Xc=300,as=301,Ns=302,sa=303,ra=304,Nr=1e3,kn=1001,Ja=1002,It=1003,Iu=1004,js=1005,Yt=1006,aa=1007,oi=1008,jt=1009,Jc=1010,qc=1011,Qs=1012,Qo=1013,Dn=1014,on=1015,Rn=1016,Oo=1017,Ho=1018,os=1020,Zc=35902,Kc=35899,jc=1021,$c=1022,pn=1023,di=1026,li=1027,Go=1028,ko=1029,Li=1030,zo=1031,Vo=1033,Ir=33776,Dr=33777,Rr=33778,Pr=33779,qa=35840,Za=35841,Ka=35842,ja=35843,$a=36196,eo=37492,to=37496,no=37488,io=37489,Qr=37490,so=37491,ro=37808,ao=37809,oo=37810,lo=37811,co=37812,fo=37813,uo=37814,ho=37815,po=37816,Ao=37817,go=37818,mo=37819,xo=37820,Mo=37821,vo=36492,Eo=36494,wo=36495,_o=36283,Bo=36284,Or=36285,So=36286,Du=3200,Co=0,Ru=1,ai="",Wt="srgb",Hr="srgb-linear",Gr="linear",nt="srgb",oa=7680,Pu=519,Fu=512,Uu=513,Lu=514,ef=515,Nu=516,Qu=517,tf=518,nf=519,Ou=35044,Bl="300 es",An=2e3,Os=2001;function Hu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gu(){const i=kr("canvas");return i.style.display="block",i}const Sl={};function Cl(...i){const e="THREE."+i.shift();console.log(e,...i)}function sf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){i=sf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=sf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fr(...i){const e=i.join(" ");e in Sl||(Sl[e]=!0,Ie(...i))}function ku(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const zu={[Ga]:Ga,[za]:Ya,[Va]:Va,[Ls]:Wa,[ka]:ka,[Ya]:za,[Xa]:Xa,[Wa]:Ls};class Qi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bl=1234567;const Ds=Math.PI/180,Hs=180/Math.PI;function Oi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function Wo(i,e){return(i%e+e)%e}function Vu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Wu(i,e,t){return i!==e?(t-i)/(e-i):0}function Rs(i,e,t){return(1-t)*i+t*e}function Yu(i,e,t,n){return Rs(i,e,1-Math.exp(-t*n))}function Xu(i,e=1){return e-Math.abs(Wo(i,e*2)-e)}function Ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ku(i,e){return i+Math.random()*(e-i)}function ju(i){return i*(.5-Math.random())}function $u(i){i!==void 0&&(bl=i);let e=bl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ed(i){return i*Ds}function td(i){return i*Hs}function nd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function id(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sd(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),A=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*A,o*l);break;case"YZY":i.set(c*A,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*A,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*u,o*l);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(i,e){if(e.constructor===Float32Array)return i;const t=Yo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function of(i,e){if(e.constructor===Float32Array)return i;const t=Yo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Ri={DEG2RAD:Ds,RAD2DEG:Hs,generateUUID:Oi,clamp:Ye,euclideanModulo:Wo,mapLinear:Vu,inverseLerp:Wu,lerp:Rs,damp:Yu,pingpong:Xu,smoothstep:Ju,smootherstep:qu,randInt:Zu,randFloat:Ku,randFloatSpread:ju,seededRandom:$u,degToRad:ed,radToDeg:td,isPowerOfTwo:nd,ceilPowerOfTwo:id,floorPowerOfTwo:rf,setQuaternionFromProperEuler:sd,normalize:of,denormalize:af},rl=class rl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rl.prototype.isVector2=!0;let Je=rl;class bn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],A=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||c!==A||l!==p||u!==g){let d=c*A+l*p+u*g+h*x;d<0&&(A=-A,p=-p,g=-g,x=-x,d=-d);let f=1-o;if(d<.9995){const v=Math.acos(d),_=Math.sin(v);f=Math.sin(f*v)/_,o=Math.sin(o*v)/_,c=c*f+A*o,l=l*f+p*o,u=u*f+g*o,h=h*f+x*o}else{c=c*f+A*o,l=l*f+p*o,u=u*f+g*o,h=h*f+x*o;const v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],A=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*p-l*A,e[t+1]=c*g+u*A+l*h-o*p,e[t+2]=l*g+u*p+o*A-c*h,e[t+3]=u*g-o*h-c*A-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),A=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=A*u*h+l*p*g,this._y=l*p*h-A*u*g,this._z=l*u*g+A*p*h,this._w=l*u*h-A*p*g;break;case"YXZ":this._x=A*u*h+l*p*g,this._y=l*p*h-A*u*g,this._z=l*u*g-A*p*h,this._w=l*u*h+A*p*g;break;case"ZXY":this._x=A*u*h-l*p*g,this._y=l*p*h+A*u*g,this._z=l*u*g+A*p*h,this._w=l*u*h-A*p*g;break;case"ZYX":this._x=A*u*h-l*p*g,this._y=l*p*h+A*u*g,this._z=l*u*g-A*p*h,this._w=l*u*h+A*p*g;break;case"YZX":this._x=A*u*h+l*p*g,this._y=l*p*h+A*u*g,this._z=l*u*g-A*p*h,this._w=l*u*h-A*p*g;break;case"XZY":this._x=A*u*h-l*p*g,this._y=l*p*h-A*u*g,this._z=l*u*g+A*p*h,this._w=l*u*h+A*p*g;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],A=n+o+h;if(A>0){const p=.5/Math.sqrt(A+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const al=class al{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return la.copy(this).projectOnVector(e),this.sub(la)}reflect(e){return this.sub(la.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};al.prototype.isVector3=!0;let H=al;const la=new H,yl=new bn,ol=class ol{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],A=n[2],p=n[5],g=n[8],x=s[0],d=s[3],f=s[6],v=s[1],_=s[4],M=s[7],C=s[2],S=s[5],m=s[8];return r[0]=a*x+o*v+c*C,r[3]=a*d+o*_+c*S,r[6]=a*f+o*M+c*m,r[1]=l*x+u*v+h*C,r[4]=l*d+u*_+h*S,r[7]=l*f+u*M+h*m,r[2]=A*x+p*v+g*C,r[5]=A*d+p*_+g*S,r[8]=A*f+p*M+g*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,A=o*c-u*r,p=l*r-a*c,g=t*h+n*A+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=A*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ca.makeScale(e,t)),this}rotate(e){return Fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ca.makeRotation(-e)),this}translate(e,t){return Fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ol.prototype.isMatrix3=!0;let Fe=ol;const ca=new Fe,Tl=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rd(){const i={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nt&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hr]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:Tl,fromXYZ:Il,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:Tl,fromXYZ:Il,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}const Xe=rd();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Gi;class ad{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gi===void 0&&(Gi=kr("canvas")),Gi.width=e.width,Gi.height=e.height;const s=Gi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=kr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let od=0;class Xo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fa(s[a].image)):r.push(fa(s[a]))}else r=fa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ad.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let ld=0;const ua=new H;class Nt extends Qi{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=kn,s=kn,r=Yt,a=oi,o=pn,c=jt,l=Nt.DEFAULT_ANISOTROPY,u=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Oi(),this.name="",this.source=new Xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ua).x}get height(){return this.source.getSize(ua).y}get depth(){return this.source.getSize(ua).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nr:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nr:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Xc;Nt.DEFAULT_ANISOTROPY=1;const ll=class ll{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],A=c[1],p=c[5],g=c[9],x=c[2],d=c[6],f=c[10];if(Math.abs(u-A)<.01&&Math.abs(h-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+A)<.1&&Math.abs(h+x)<.1&&Math.abs(g+d)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,M=(p+1)/2,C=(f+1)/2,S=(u+A)/4,m=(h+x)/4,B=(g+d)/4;return _>M&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=m/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=B/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=m/r,s=B/r),this.set(n,s,r,t),this}let v=Math.sqrt((d-g)*(d-g)+(h-x)*(h-x)+(A-u)*(A-u));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(h-x)/v,this.z=(A-u)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ll.prototype.isVector4=!0;let st=ll;class cd extends Qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Nt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yn extends cd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class lf extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fd extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Jr=class Jr{constructor(e,t,n,s,r,a,o,c,l,u,h,A,p,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,A,p,g,x,d)}set(e,t,n,s,r,a,o,c,l,u,h,A,p,g,x,d){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=A,f[3]=p,f[7]=g,f[11]=x,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ki.setFromMatrixColumn(e,0).length(),r=1/ki.setFromMatrixColumn(e,1).length(),a=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const A=a*u,p=a*h,g=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=A-x*l,t[9]=-o*c,t[2]=x-A*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){const A=c*u,p=c*h,g=l*u,x=l*h;t[0]=A+x*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+A*o,t[10]=a*c}else if(e.order==="ZXY"){const A=c*u,p=c*h,g=l*u,x=l*h;t[0]=A-x*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-A*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const A=a*u,p=a*h,g=o*u,x=o*h;t[0]=c*u,t[4]=g*l-p,t[8]=A*l+x,t[1]=c*h,t[5]=x*l+A,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const A=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=x-A*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+g,t[10]=A-x*h}else if(e.order==="XZY"){const A=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=A*h+x,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=x*h+A}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ud,e,dd)}lookAt(e,t,n){const s=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Kn.crossVectors(n,Zt),Kn.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Kn.crossVectors(n,Zt)),Kn.normalize(),$s.crossVectors(Zt,Kn),s[0]=Kn.x,s[4]=$s.x,s[8]=Zt.x,s[1]=Kn.y,s[5]=$s.y,s[9]=Zt.y,s[2]=Kn.z,s[6]=$s.z,s[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],A=n[9],p=n[13],g=n[2],x=n[6],d=n[10],f=n[14],v=n[3],_=n[7],M=n[11],C=n[15],S=s[0],m=s[4],B=s[8],R=s[12],D=s[1],P=s[5],U=s[9],V=s[13],y=s[2],G=s[6],J=s[10],L=s[14],ee=s[3],k=s[7],K=s[11],$=s[15];return r[0]=a*S+o*D+c*y+l*ee,r[4]=a*m+o*P+c*G+l*k,r[8]=a*B+o*U+c*J+l*K,r[12]=a*R+o*V+c*L+l*$,r[1]=u*S+h*D+A*y+p*ee,r[5]=u*m+h*P+A*G+p*k,r[9]=u*B+h*U+A*J+p*K,r[13]=u*R+h*V+A*L+p*$,r[2]=g*S+x*D+d*y+f*ee,r[6]=g*m+x*P+d*G+f*k,r[10]=g*B+x*U+d*J+f*K,r[14]=g*R+x*V+d*L+f*$,r[3]=v*S+_*D+M*y+C*ee,r[7]=v*m+_*P+M*G+C*k,r[11]=v*B+_*U+M*J+C*K,r[15]=v*R+_*V+M*L+C*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],A=e[10],p=e[14],g=e[3],x=e[7],d=e[11],f=e[15],v=c*p-l*A,_=o*p-l*h,M=o*A-c*h,C=a*p-l*u,S=a*A-c*u,m=a*h-o*u;return t*(x*v-d*_+f*M)-n*(g*v-d*C+f*S)+s*(g*_-x*C+f*m)-r*(g*M-x*S+d*m)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],A=e[10],p=e[11],g=e[12],x=e[13],d=e[14],f=e[15],v=t*o-n*a,_=t*c-s*a,M=t*l-r*a,C=n*c-s*o,S=n*l-r*o,m=s*l-r*c,B=u*x-h*g,R=u*d-A*g,D=u*f-p*g,P=h*d-A*x,U=h*f-p*x,V=A*f-p*d,y=v*V-_*U+M*P+C*D-S*R+m*B;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/y;return e[0]=(o*V-c*U+l*P)*G,e[1]=(s*U-n*V-r*P)*G,e[2]=(x*m-d*S+f*C)*G,e[3]=(A*S-h*m-p*C)*G,e[4]=(c*D-a*V-l*R)*G,e[5]=(t*V-s*D+r*R)*G,e[6]=(d*M-g*m-f*_)*G,e[7]=(u*m-A*M+p*_)*G,e[8]=(a*U-o*D+l*B)*G,e[9]=(n*D-t*U-r*B)*G,e[10]=(g*S-x*M+f*v)*G,e[11]=(h*M-u*S-p*v)*G,e[12]=(o*R-a*P-c*B)*G,e[13]=(t*P-n*R+s*B)*G,e[14]=(x*_-g*C-d*v)*G,e[15]=(u*C-h*_+A*v)*G,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,A=r*l,p=r*u,g=r*h,x=a*u,d=a*h,f=o*h,v=c*l,_=c*u,M=c*h,C=n.x,S=n.y,m=n.z;return s[0]=(1-(x+f))*C,s[1]=(p+M)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(p-M)*S,s[5]=(1-(A+f))*S,s[6]=(d+v)*S,s[7]=0,s[8]=(g+_)*m,s[9]=(d-v)*m,s[10]=(1-(A+x))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ki.set(s[0],s[1],s[2]).length();const o=ki.set(s[4],s[5],s[6]).length(),c=ki.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);const l=1/a,u=1/o,h=1/c;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=h,cn.elements[9]*=h,cn.elements[10]*=h,t.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=An,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-s),A=(t+e)/(t-e),p=(n+s)/(n-s);let g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===An)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Os)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=A,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=An,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-s),A=-(t+e)/(t-e),p=-(n+s)/(n-s);let g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===An)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Os)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=A,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Jr.prototype.isMatrix4=!0;let ze=Jr;const ki=new H,cn=new ze,ud=new H(0,0,0),dd=new H(1,1,1),Kn=new H,$s=new H,Zt=new H,Dl=new ze,Rl=new bn;class Xn{constructor(e=0,t=0,n=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],A=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(A,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(A,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(A,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rl.setFromEuler(this),this.setFromQuaternion(Rl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class cf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hd=0;const Pl=new H,zi=new bn,Fn=new ze,er=new H,gs=new H,pd=new H,Ad=new bn,Fl=new H(1,0,0),Ul=new H(0,1,0),Ll=new H(0,0,1),Nl={type:"added"},gd={type:"removed"},Vi={type:"childadded",child:null},da={type:"childremoved",child:null};class xt extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new H,t=new Xn,n=new bn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new Fe}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.multiply(zi),this}rotateOnWorldAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.premultiply(zi),this}rotateX(e){return this.rotateOnAxis(Fl,e)}rotateY(e){return this.rotateOnAxis(Ul,e)}rotateZ(e){return this.rotateOnAxis(Ll,e)}translateOnAxis(e,t){return Pl.copy(e).applyQuaternion(this.quaternion),this.position.add(Pl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fl,e)}translateY(e){return this.translateOnAxis(Ul,e)}translateZ(e){return this.translateOnAxis(Ll,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?er.copy(e):er.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(gs,er,this.up):Fn.lookAt(er,gs,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Fn),this.quaternion.premultiply(zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nl),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gd),da.child=e,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nl),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,pd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),A=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),A.length>0&&(n.skeletons=A),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xt.DEFAULT_UP=new H(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ti extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const md={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const d=t.getJointPose(x,n),f=this._getHandJoint(l,x);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],A=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&A>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&A<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(md)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function pa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Xe.workingColorSpace){if(e=Wo(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pa(a,r,e+1/3),this.g=pa(a,r,e),this.b=pa(a,r,e-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const n=ff[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return Xe.workingToColorSpace(Ft.copy(this),e),Math.round(Ye(Ft.r*255,0,255))*65536+Math.round(Ye(Ft.g*255,0,255))*256+Math.round(Ye(Ft.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Ft.copy(this),t);const n=Ft.r,s=Ft.g,r=Ft.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Wt){Xe.workingToColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,s=Ft.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(tr);const n=Rs(jn.h,tr.h,t),s=Rs(jn.s,tr.s,t),r=Rs(jn.l,tr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new Qe;Qe.NAMES=ff;class Jo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=n}clone(){return new Jo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class xd extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const fn=new H,Un=new H,Aa=new H,Ln=new H,Wi=new H,Yi=new H,Ql=new H,ga=new H,ma=new H,xa=new H,Ma=new st,va=new st,Ea=new st;class hn{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fn.subVectors(e,t),s.cross(fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fn.subVectors(s,t),Un.subVectors(n,t),Aa.subVectors(e,t);const a=fn.dot(fn),o=fn.dot(Un),c=fn.dot(Aa),l=Un.dot(Un),u=Un.dot(Aa),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const A=1/h,p=(l*c-o*u)*A,g=(a*u-o*c)*A;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ln.x),c.addScaledVector(a,Ln.y),c.addScaledVector(o,Ln.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ma.setScalar(0),va.setScalar(0),Ea.setScalar(0),Ma.fromBufferAttribute(e,t),va.fromBufferAttribute(e,n),Ea.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ma,r.x),a.addScaledVector(va,r.y),a.addScaledVector(Ea,r.z),a}static isFrontFacing(e,t,n,s){return fn.subVectors(n,t),Un.subVectors(e,t),fn.cross(Un).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),fn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return hn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Wi.subVectors(s,n),Yi.subVectors(r,n),ga.subVectors(e,n);const c=Wi.dot(ga),l=Yi.dot(ga);if(c<=0&&l<=0)return t.copy(n);ma.subVectors(e,s);const u=Wi.dot(ma),h=Yi.dot(ma);if(u>=0&&h<=u)return t.copy(s);const A=c*h-u*l;if(A<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(Wi,a);xa.subVectors(e,r);const p=Wi.dot(xa),g=Yi.dot(xa);if(g>=0&&p<=g)return t.copy(r);const x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Yi,o);const d=u*g-p*h;if(d<=0&&h-u>=0&&p-g>=0)return Ql.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Ql,o);const f=1/(d+x+A);return a=x*f,o=A*f,t.copy(n).addScaledVector(Wi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Jn{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ms),ir.subVectors(this.max,ms),Xi.subVectors(e.a,ms),Ji.subVectors(e.b,ms),qi.subVectors(e.c,ms),$n.subVectors(Ji,Xi),ei.subVectors(qi,Ji),Ei.subVectors(Xi,qi);let t=[0,-$n.z,$n.y,0,-ei.z,ei.y,0,-Ei.z,Ei.y,$n.z,0,-$n.x,ei.z,0,-ei.x,Ei.z,0,-Ei.x,-$n.y,$n.x,0,-ei.y,ei.x,0,-Ei.y,Ei.x,0];return!wa(t,Xi,Ji,qi,ir)||(t=[1,0,0,0,1,0,0,0,1],!wa(t,Xi,Ji,qi,ir))?!1:(sr.crossVectors($n,ei),t=[sr.x,sr.y,sr.z],wa(t,Xi,Ji,qi,ir))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Nn=[new H,new H,new H,new H,new H,new H,new H,new H],un=new H,nr=new Jn,Xi=new H,Ji=new H,qi=new H,$n=new H,ei=new H,Ei=new H,ms=new H,ir=new H,sr=new H,wi=new H;function wa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){wi.fromArray(i,r);const o=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),c=e.dot(wi),l=t.dot(wi),u=n.dot(wi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const mt=new H,rr=new Je;let Md=0;class gn extends Qi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Md++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ou,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?Yo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXY(t,rr.x,rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):af(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.array)}}class qr extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class uf extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Jt extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const vd=new Jn,xs=new H,_a=new H;class mi{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):vd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);const t=xs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(_a)),this.expandByPoint(xs.copy(e.center).sub(_a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ed=0;const sn=new ze,Ba=new xt,Zi=new H,Kt=new Jn,Ms=new Jn,St=new H;class mn extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hu(e)?uf:qr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return Ba.lookAt(e),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Kt.min,Ms.min),Kt.expandByPoint(St),St.addVectors(Kt.max,Ms.max),Kt.expandByPoint(St)):(Kt.expandByPoint(Ms.min),Kt.expandByPoint(Ms.max))}Kt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)St.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(St));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)St.fromBufferAttribute(o,l),c&&(Zi.fromBufferAttribute(e,l),St.add(Zi)),s=Math.max(s,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new H,c[R]=new H;const u=new H,h=new H,A=new H,p=new Je,g=new Je,x=new Je,d=new H,f=new H;function v(R,D,P){l[R]=l[D]=l[P]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,D),A.fromBufferAttribute(n,P),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,D),x.fromBufferAttribute(r,P),h.sub(u),A.sub(u),g.sub(p),x.sub(p);const U=1/(g.x*x.y-x.x*g.y);isFinite(U)&&(d.copy(h).multiplyScalar(x.y).addScaledVector(A,-g.y).multiplyScalar(U),f.copy(A).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(U),o[R].add(d),o[D].add(d),o[P].add(d),c[R].add(f),c[D].add(f),c[P].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,D=_.length;R<D;++R){const P=_[R],U=P.start,V=P.count;for(let y=U,G=U+V;y<G;y+=3)v(e.getX(y+0),e.getX(y+1),e.getX(y+2))}const M=new H,C=new H,S=new H,m=new H;function B(R){S.fromBufferAttribute(s,R),m.copy(S);const D=o[R];M.copy(D),M.sub(S.multiplyScalar(S.dot(D))).normalize(),C.crossVectors(m,D);const U=C.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,U)}for(let R=0,D=n.count;R<D;++R)l[R]&&B(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let A=0,p=n.count;A<p;A++)n.setXYZ(A,0,0,0);const s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,u=new H,h=new H;if(e)for(let A=0,p=e.count;A<p;A+=3){const g=e.getX(A+0),x=e.getX(A+1),d=e.getX(A+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,d),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,d),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let A=0,p=t.count;A<p;A+=3)s.fromBufferAttribute(t,A+0),r.fromBufferAttribute(t,A+1),a.fromBufferAttribute(t,A+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(A+0,u.x,u.y,u.z),n.setXYZ(A+1,u.x,u.y,u.z),n.setXYZ(A+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,A=new l.constructor(c.length*u);let p=0,g=0;for(let x=0,d=c.length;x<d;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*u;for(let f=0;f<u;f++)A[g++]=l[p++]}return new gn(A,u,h)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new mn,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const A=l[u],p=e(A,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,A=l.length;h<A;h++){const p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let A=0,p=h.length;A<p;A++)u.push(h[A].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sa=new H,wd=new H,_d=new Fe;class si{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Sa.subVectors(n,t).cross(wd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Sa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||_d.getNormalMatrix(e),s=this.coplanarPoint(Sa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Bd=0;class hs extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=is,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=Oc,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Qn=new H,Ca=new H,ar=new H,or=new H;class qo{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ca.copy(e).add(t).multiplyScalar(.5),ar.copy(t).sub(e).normalize(),or.copy(this.origin).sub(Ca);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ar),o=or.dot(this.direction),c=-or.dot(ar),l=or.lengthSq(),u=Math.abs(1-a*a);let h,A,p,g;if(u>0)if(h=a*c-o,A=a*o-c,g=r*u,h>=0)if(A>=-g)if(A<=g){const x=1/u;h*=x,A*=x,p=h*(h+a*A+2*o)+A*(a*h+A+2*c)+l}else A=r,h=Math.max(0,-(a*A+o)),p=-h*h+A*(A+2*c)+l;else A=-r,h=Math.max(0,-(a*A+o)),p=-h*h+A*(A+2*c)+l;else A<=-g?(h=Math.max(0,-(-a*r+o)),A=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+A*(A+2*c)+l):A<=g?(h=0,A=Math.min(Math.max(-r,-c),r),p=A*(A+2*c)+l):(h=Math.max(0,-(a*r+o)),A=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+A*(A+2*c)+l);else A=a>0?-r:r,h=Math.max(0,-(a*A+o)),p=-h*h+A*(A+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ca).addScaledVector(ar,A),p}intersectSphere(e,t){if(e.radius<0)return null;Qn.subVectors(e.center,this.origin);const n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,A=this.origin;return l>=0?(n=(e.min.x-A.x)*l,s=(e.max.x-A.x)*l):(n=(e.max.x-A.x)*l,s=(e.min.x-A.x)*l),u>=0?(r=(e.min.y-A.y)*u,a=(e.max.y-A.y)*u):(r=(e.max.y-A.y)*u,a=(e.min.y-A.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-A.z)*h,c=(e.max.z-A.z)*h):(o=(e.max.z-A.z)*h,c=(e.min.z-A.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,A=e.y-a.y,p=e.z-a.z,g=t.x-a.x,x=t.y-a.y,d=t.z-a.z,f=n.x-a.x,v=n.y-a.y,_=n.z-a.z,M=Math.abs(c),C=Math.abs(l),S=Math.abs(u);let m,B,R,D,P,U,V,y,G,J,L,ee;if(M>=C&&M>=S?(R=c,U=h,G=g,ee=f,c>=0?(m=l,B=u,D=A,P=p,V=x,y=d,J=v,L=_):(m=u,B=l,D=p,P=A,V=d,y=x,J=_,L=v)):C>=S?(R=l,U=A,G=x,ee=v,l>=0?(m=u,B=c,D=p,P=h,V=d,y=g,J=_,L=f):(m=c,B=u,D=h,P=p,V=g,y=d,J=f,L=_)):(R=u,U=p,G=d,ee=_,u>=0?(m=c,B=l,D=h,P=A,V=g,y=x,J=f,L=v):(m=l,B=c,D=A,P=h,V=x,y=g,J=v,L=f)),R===0)return null;const k=m/R,K=B/R,$=1/R,xe=D-k*U,Ce=P-K*U,X=V-k*G,se=y-K*G,me=J-k*ee,Be=L-K*ee,he=me*se-Be*X,Re=xe*Be-Ce*me,dt=X*Ce-se*xe;if(s){if(he<0||Re<0||dt<0)return null}else if((he<0||Re<0||dt<0)&&(he>0||Re>0||dt>0))return null;const ye=he+Re+dt;if(ye===0)return null;const Ze=$*(he*U+Re*G+dt*ee);return(ye>0?Ze<0:Ze>0)?null:this.at(Ze/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zo extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ol=new ze,_i=new qo,lr=new mi,Hl=new H,cr=new H,fr=new H,ur=new H,ba=new H,dr=new H,Gl=new H,hr=new H;class zt extends xt{constructor(e=new mn,t=new Zo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(ba.fromBufferAttribute(h,e),a?dr.addScaledVector(ba,u):dr.addScaledVector(ba.sub(t),u))}t.add(dr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(lr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(lr,Hl)===null||_i.origin.distanceToSquared(Hl)>(e.far-e.near)**2))&&(Ol.copy(r).invert(),_i.copy(e.ray).applyMatrix4(Ol),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,A=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=A.length;g<x;g++){const d=A[g],f=a[d.materialIndex],v=Math.max(d.start,p.start),_=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,C=_;M<C;M+=3){const S=o.getX(M),m=o.getX(M+1),B=o.getX(M+2);s=pr(this,f,e,n,l,u,h,S,m,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=g,f=x;d<f;d+=3){const v=o.getX(d),_=o.getX(d+1),M=o.getX(d+2);s=pr(this,a,e,n,l,u,h,v,_,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=A.length;g<x;g++){const d=A[g],f=a[d.materialIndex],v=Math.max(d.start,p.start),_=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,C=_;M<C;M+=3){const S=M,m=M+1,B=M+2;s=pr(this,f,e,n,l,u,h,S,m,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let d=g,f=x;d<f;d+=3){const v=d,_=d+1,M=d+2;s=pr(this,a,e,n,l,u,h,v,_,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}}function Sd(i,e,t,n,s,r,a,o){let c;if(e.side===Xt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ui,o),c===null)return null;hr.copy(o),hr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(hr);return l<t.near||l>t.far?null:{distance:l,point:hr.clone(),object:i}}function pr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,cr),i.getVertexPosition(c,fr),i.getVertexPosition(l,ur);const u=Sd(i,e,t,n,cr,fr,ur,Gl);if(u){const h=new H;hn.getBarycoord(Gl,cr,fr,ur,h),s&&(u.uv=hn.getInterpolatedAttribute(s,o,c,l,h,new Je)),r&&(u.uv1=hn.getInterpolatedAttribute(r,o,c,l,h,new Je)),a&&(u.normal=hn.getInterpolatedAttribute(a,o,c,l,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const A={a:o,b:c,c:l,normal:new H,materialIndex:0};hn.getNormal(cr,fr,ur,A.normal),u.face=A,u.barycoord=h}return u}const vs=new st,kl=new st,zl=new st,Cd=new st,Vl=new ze,Ar=new H,ya=new mi,Wl=new ze,Ta=new qo;class df extends zt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_l,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ar),this.boundingBox.expandByPoint(Ar)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ar),this.boundingSphere.expandByPoint(Ar)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(s),e.ray.intersectsSphere(ya)!==!1&&(Wl.copy(s).invert(),Ta.copy(e.ray).applyMatrix4(Wl),!(this.boundingBox!==null&&Ta.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ta)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_l?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;kl.fromBufferAttribute(s.attributes.skinIndex,e),zl.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(vs.copy(t),t.set(0,0,0,0)):(vs.set(t.x,t.y,t.z,1),t.set(0,0,0)),vs.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=zl.getComponent(r);if(a!==0){const o=kl.getComponent(r);Vl.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Cd.copy(vs).applyMatrix4(Vl),a)}}return t.isVector4&&(t.w=vs.w),t.applyMatrix4(this.bindMatrixInverse)}}class Ko extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class jo extends Nt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=It,u=It,h,A){super(null,a,o,c,l,u,s,r,h,A),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Yl=new ze,bd=new ze;class Zr{constructor(e=[],t=[]){this.uuid=Oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:bd;Yl.multiplyMatrices(o,t[r]),Yl.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Zr(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new jo(t,e,e,pn,on);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ie("Skeleton: No bone found with UUID:",r),a=new Ko),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class bo extends gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ki=new ze,Xl=new ze,gr=[],Jl=new Jn,yd=new ze,Es=new zt,ws=new mi;class Td extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),Jl.copy(e.boundingBox).applyMatrix4(Ki),this.boundingBox.union(Jl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),ws.copy(e.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),e.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),Xl.multiplyMatrices(n,Ki),Es.matrixWorld=Xl,Es.raycast(e,gr);for(let a=0,o=gr.length;a<o;a++){const c=gr[a];c.instanceId=r,c.object=this,t.push(c)}gr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jo(new Float32Array(s*this.count),s,this.count,Go,on));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Bi=new mi,Id=new Je(.5,.5),mr=new H;class Gs{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],A=r[6],p=r[7],g=r[8],x=r[9],d=r[10],f=r[11],v=r[12],_=r[13],M=r[14],C=r[15];if(s[0].setComponents(l-a,p-u,f-g,C-v).normalize(),s[1].setComponents(l+a,p+u,f+g,C+v).normalize(),s[2].setComponents(l+o,p+h,f+x,C+_).normalize(),s[3].setComponents(l-o,p-h,f-x,C-_).normalize(),n)s[4].setComponents(c,A,d,M).normalize(),s[5].setComponents(l-c,p-A,f-d,C-M).normalize();else if(s[4].setComponents(l-c,p-A,f-d,C-M).normalize(),t===An)s[5].setComponents(l+c,p+A,f+d,C+M).normalize();else if(t===Os)s[5].setComponents(c,A,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){Bi.center.set(0,0,0);const t=Id.distanceTo(e.center);return Bi.radius=.7071067811865476+t,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(mr.x=s.normal.x>0?e.max.x:e.min.x,mr.y=s.normal.y>0?e.max.y:e.min.y,mr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ql=new ze;class $o{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];ql.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gs),n[s].setFromProjectionMatrix(ql,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Gs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new $o().copy(this)}}class hf extends hs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Zl=new ze,yo=new qo,xr=new mi,Mr=new H;class Dd extends xt{constructor(e=new mn,t=new hf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(s),xr.radius+=r,e.ray.intersectsSphere(xr)===!1)return;Zl.copy(s).invert(),yo.copy(e.ray).applyMatrix4(Zl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const A=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=A,x=p;g<x;g++){const d=l.getX(g);Mr.fromBufferAttribute(h,d),Kl(Mr,d,c,s,e,t,this)}}else{const A=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=A,x=p;g<x;g++)Mr.fromBufferAttribute(h,g),Kl(Mr,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Kl(i,e,t,n,s,r,a){const o=yo.distanceSqToPoint(i);if(o<t){const c=new H;yo.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class pf extends Nt{constructor(e=[],t=as,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Af extends Nt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ls extends Nt{constructor(e,t,n=Dn,s,r,a,o=It,c=It,l,u=di,h=1){if(u!==di&&u!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const A={width:e,height:t,depth:h};super(A,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class gf extends ls{constructor(e,t=Dn,n=as,s,r,a=It,o=It,c,l=di){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class mf extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Hi extends mn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let A=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2));function g(x,d,f,v,_,M,C,S,m,B,R){const D=M/m,P=C/B,U=M/2,V=C/2,y=S/2,G=m+1,J=B+1;let L=0,ee=0;const k=new H;for(let K=0;K<J;K++){const $=K*P-V;for(let xe=0;xe<G;xe++){const Ce=xe*D-U;k[x]=Ce*v,k[d]=$*_,k[f]=y,l.push(k.x,k.y,k.z),k[x]=0,k[d]=0,k[f]=S>0?1:-1,u.push(k.x,k.y,k.z),h.push(xe/m),h.push(1-K/B),L+=1}}for(let K=0;K<B;K++)for(let $=0;$<m;$++){const xe=A+$+G*K,Ce=A+$+G*(K+1),X=A+($+1)+G*(K+1),se=A+($+1)+G*K;c.push(xe,Ce,se),c.push(Ce,X,se),ee+=6}o.addGroup(p,ee,R),p+=ee,A+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hi extends mn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,A=t/c,p=[],g=[],x=[],d=[];for(let f=0;f<u;f++){const v=f*A-a;for(let _=0;_<l;_++){const M=_*h-r;g.push(M,-v,0),x.push(0,0,1),d.push(_/o),d.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){const _=v+l*f,M=v+l*(f+1),C=v+1+l*(f+1),S=v+1+l*f;p.push(_,M,S),p.push(M,C,S)}this.setIndex(p),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.width,e.height,e.widthSegments,e.heightSegments)}}function cs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(jl(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(jl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ht(i){const e={};for(let t=0;t<i.length;t++){const n=cs(i[t]);for(const s in n)e[s]=n[s]}return e}function jl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const Pd={clone:cs,merge:Ht};var Fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Rd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new st().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ld extends pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class To extends hs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=No,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nd extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Qd extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mf extends xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Od extends Mf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ia=new ze,$l=new H,ec=new H;class Hd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=jt,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;$l.setFromMatrixPosition(e.matrixWorld),t.position.copy($l),ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ec),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ia.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ia,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Os||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ia)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const vr=new H,Er=new bn,Mn=new H;class vf extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vr,Er,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vr,Er,Mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vr,Er,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vr,Er,Mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ti=new H,tc=new Je,nc=new Je;class dn extends vf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,tc,nc),t.subVectors(nc,tc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ef extends vf{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Gd extends Hd{constructor(){super(new Ef(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wf extends Mf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Gd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ji=-90,$i=1;class Io extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(ji,$i,e,t);s.layers=this.layers,this.add(s);const r=new dn(ji,$i,e,t);r.layers=this.layers,this.add(r);const a=new dn(ji,$i,e,t);a.layers=this.layers,this.add(a);const o=new dn(ji,$i,e,t);o.layers=this.layers,this.add(o);const c=new dn(ji,$i,e,t);c.layers=this.layers,this.add(c);const l=new dn(ji,$i,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),A=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,A,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class kd extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function ic(i,e,t,n){const s=zd(n);switch(t){case jc:return i*e;case Go:return i*e/s.components*s.byteLength;case ko:return i*e/s.components*s.byteLength;case Li:return i*e*2/s.components*s.byteLength;case zo:return i*e*2/s.components*s.byteLength;case $c:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case Vo:return i*e*4/s.components*s.byteLength;case Ir:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rr:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:case ja:return Math.max(i,16)*Math.max(e,8)/4;case qa:case Ka:return Math.max(i,8)*Math.max(e,8)/2;case $a:case eo:case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:case Qr:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vo:case Eo:case wo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _o:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Or:case So:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zd(i){switch(i){case jt:case Jc:return{byteLength:1,components:1};case Qs:case qc:case Rn:return{byteLength:2,components:1};case Oo:case Ho:return{byteLength:2,components:4};case Dn:case Qo:case on:return{byteLength:4,components:1};case Zc:case Kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lo}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lo);function _f(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vd(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,A=i.createBuffer();i.bindBuffer(c,A),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:A,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let A=0;for(let p=1;p<h.length;p++){const g=h[A],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++A,h[A]=x)}h.length=A+1;for(let p=0,g=h.length;p<g;p++){const x=h[p];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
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
#endif`,eh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,th=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ih=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sh=`#ifdef USE_IRIDESCENCE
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
#endif`,rh=`#ifdef USE_BUMPMAP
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
#endif`,ah=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ch=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ph=`#define PI 3.141592653589793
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
} // validated`,Ah=`vec3 transformedNormal = objectNormal;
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
#endif`,gh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wh=`#ifdef USE_ENVMAP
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
#endif`,_h=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bh=`#ifdef USE_ENVMAP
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
#endif`,Sh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ch=`#ifdef USE_ENVMAP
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
#endif`,bh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Th=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ih=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dh=`#ifdef USE_GRADIENTMAP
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
}`,Rh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ph=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lh=`#ifdef USE_ENVMAP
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
#endif`,Nh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Oh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gh=`PhysicalMaterial material;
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
#endif`,kh=`uniform sampler2D dfgLUT;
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
}`,zh=`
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
#endif`,Vh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$h=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ep=`#if defined( USE_POINTS_UV )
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
#endif`,tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sp=`#if defined( USE_MORPHCOLORS )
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
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hp=`#ifdef USE_NORMALMAP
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
#endif`,pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tp=`float getShadowMask() {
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform float backgroundBlurriness;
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`#include <common>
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
}`,Kp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,$p=`#define DISTANCE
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
}`,eA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nA=`uniform float scale;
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
}`,iA=`uniform vec3 diffuse;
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
}`,sA=`#include <common>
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
}`,rA=`uniform vec3 diffuse;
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
}`,aA=`#define LAMBERT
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
}`,oA=`#define LAMBERT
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
}`,lA=`#define MATCAP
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
}`,cA=`#define MATCAP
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
}`,fA=`#define NORMAL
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
}`,uA=`#define NORMAL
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
}`,dA=`#define PHONG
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
}`,hA=`#define PHONG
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
}`,pA=`#define STANDARD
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
}`,AA=`#define STANDARD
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
}`,gA=`#define TOON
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
}`,mA=`#define TOON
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
}`,xA=`uniform float size;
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
}`,MA=`uniform vec3 diffuse;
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
}`,vA=`#include <common>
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
}`,EA=`uniform vec3 color;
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
}`,wA=`uniform float rotation;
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
}`,_A=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Wd,alphahash_pars_fragment:Yd,alphamap_fragment:Xd,alphamap_pars_fragment:Jd,alphatest_fragment:qd,alphatest_pars_fragment:Zd,aomap_fragment:Kd,aomap_pars_fragment:jd,batching_pars_vertex:$d,batching_vertex:eh,begin_vertex:th,beginnormal_vertex:nh,bsdfs:ih,iridescence_fragment:sh,bumpmap_pars_fragment:rh,clipping_planes_fragment:ah,clipping_planes_pars_fragment:oh,clipping_planes_pars_vertex:lh,clipping_planes_vertex:ch,color_fragment:fh,color_pars_fragment:uh,color_pars_vertex:dh,color_vertex:hh,common:ph,defaultnormal_vertex:Ah,displacementmap_pars_vertex:gh,displacementmap_vertex:mh,emissivemap_fragment:xh,emissivemap_pars_fragment:Mh,colorspace_fragment:vh,colorspace_pars_fragment:Eh,envmap_fragment:wh,envmap_common_pars_fragment:_h,envmap_pars_fragment:Bh,envmap_pars_vertex:Sh,envmap_physical_pars_fragment:Lh,envmap_vertex:Ch,fog_vertex:bh,fog_pars_vertex:yh,fog_fragment:Th,fog_pars_fragment:Ih,gradientmap_pars_fragment:Dh,lightmap_pars_fragment:Rh,lights_lambert_fragment:Ph,lights_lambert_pars_fragment:Fh,lights_pars_begin:Uh,lights_toon_fragment:Nh,lights_toon_pars_fragment:Qh,lights_phong_fragment:Oh,lights_phong_pars_fragment:Hh,lights_physical_fragment:Gh,lights_physical_pars_fragment:kh,lights_fragment_begin:zh,lights_fragment_maps:Vh,lights_fragment_end:Wh,lightprobes_pars_fragment:Yh,logdepthbuf_fragment:Xh,logdepthbuf_pars_fragment:Jh,logdepthbuf_pars_vertex:qh,logdepthbuf_vertex:Zh,map_fragment:Kh,map_pars_fragment:jh,map_particle_fragment:$h,map_particle_pars_fragment:ep,metalnessmap_fragment:tp,metalnessmap_pars_fragment:np,morphinstance_vertex:ip,morphcolor_vertex:sp,morphnormal_vertex:rp,morphtarget_pars_vertex:ap,morphtarget_vertex:op,normal_fragment_begin:lp,normal_fragment_maps:cp,normal_pars_fragment:fp,normal_pars_vertex:up,normal_vertex:dp,normalmap_pars_fragment:hp,clearcoat_normal_fragment_begin:pp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:gp,iridescence_pars_fragment:mp,opaque_fragment:xp,packing:Mp,premultiplied_alpha_fragment:vp,project_vertex:Ep,dithering_fragment:wp,dithering_pars_fragment:_p,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:Cp,shadowmap_pars_vertex:bp,shadowmap_vertex:yp,shadowmask_pars_fragment:Tp,skinbase_vertex:Ip,skinning_pars_vertex:Dp,skinning_vertex:Rp,skinnormal_vertex:Pp,specularmap_fragment:Fp,specularmap_pars_fragment:Up,tonemapping_fragment:Lp,tonemapping_pars_fragment:Np,transmission_fragment:Qp,transmission_pars_fragment:Op,uv_pars_fragment:Hp,uv_pars_vertex:Gp,uv_vertex:kp,worldpos_vertex:zp,background_vert:Vp,background_frag:Wp,backgroundCube_vert:Yp,backgroundCube_frag:Xp,cube_vert:Jp,cube_frag:qp,depth_vert:Zp,depth_frag:Kp,distance_vert:jp,distance_frag:$p,equirect_vert:eA,equirect_frag:tA,linedashed_vert:nA,linedashed_frag:iA,meshbasic_vert:sA,meshbasic_frag:rA,meshlambert_vert:aA,meshlambert_frag:oA,meshmatcap_vert:lA,meshmatcap_frag:cA,meshnormal_vert:fA,meshnormal_frag:uA,meshphong_vert:dA,meshphong_frag:hA,meshphysical_vert:pA,meshphysical_frag:AA,meshtoon_vert:gA,meshtoon_frag:mA,points_vert:xA,points_frag:MA,shadow_vert:vA,shadow_frag:EA,sprite_vert:wA,sprite_frag:_A},Ae={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Bn={basic:{uniforms:Ht([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Ht([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Ht([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Ht([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Ht([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Ht([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Ht([Ae.points,Ae.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Ht([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Ht([Ae.common,Ae.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Ht([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Ht([Ae.sprite,Ae.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Ht([Ae.common,Ae.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Ht([Ae.lights,Ae.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Bn.physical={uniforms:Ht([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const wr={r:0,b:0,g:0},BA=new ze,Bf=new Fe;Bf.set(-1,0,0,0,1,0,0,0,1);function SA(i,e,t,n,s,r){const a=new Qe(0);let o=s===!0?0:1,c,l,u=null,h=0,A=null;function p(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){const M=v.backgroundBlurriness>0;_=e.get(_,M)}return _}function g(v){let _=!1;const M=p(v);M===null?d(a,o):M&&M.isColor&&(d(M,1),_=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,_){const M=p(_);M&&M.isCubeTexture?(l===void 0&&(l=new zt(new Hi(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:cs(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,S,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(BA.makeRotationFromEuler(_.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Bf),l.material.toneMapped=Xe.getTransfer(M.colorSpace)!==nt,(u!==M||h!==M.version||A!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,A=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new zt(new hi(2,2),new pi({name:"BackgroundMaterial",uniforms:cs(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(M.colorSpace)!==nt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||A!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,A=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,_){v.getRGB(wr,xf(i)),t.buffers.color.setClear(wr.r,wr.g,wr.b,_,r)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),o=_,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,d(a,o)},render:g,addToRenderList:x,dispose:f}}function CA(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=A(null);let r=s,a=!1;function o(P,U,V,y,G){let J=!1;const L=h(P,y,V,U);r!==L&&(r=L,l(r.object)),J=p(P,y,V,G),J&&g(P,y,V,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(P,U,V,y),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,U,V,y){const G=y.wireframe===!0;let J=n[U.id];J===void 0&&(J={},n[U.id]=J);const L=P.isInstancedMesh===!0?P.id:0;let ee=J[L];ee===void 0&&(ee={},J[L]=ee);let k=ee[V.id];k===void 0&&(k={},ee[V.id]=k);let K=k[G];return K===void 0&&(K=A(c()),k[G]=K),K}function A(P){const U=[],V=[],y=[];for(let G=0;G<t;G++)U[G]=0,V[G]=0,y[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:V,attributeDivisors:y,object:P,attributes:{},index:null}}function p(P,U,V,y){const G=r.attributes,J=U.attributes;let L=0;const ee=V.getAttributes();for(const k in ee)if(ee[k].location>=0){const $=G[k];let xe=J[k];if(xe===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(xe=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(xe=P.instanceColor)),$===void 0||$.attribute!==xe||xe&&$.data!==xe.data)return!0;L++}return r.attributesNum!==L||r.index!==y}function g(P,U,V,y){const G={},J=U.attributes;let L=0;const ee=V.getAttributes();for(const k in ee)if(ee[k].location>=0){let $=J[k];$===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&($=P.instanceColor));const xe={};xe.attribute=$,$&&$.data&&(xe.data=$.data),G[k]=xe,L++}r.attributes=G,r.attributesNum=L,r.index=y}function x(){const P=r.newAttributes;for(let U=0,V=P.length;U<V;U++)P[U]=0}function d(P){f(P,0)}function f(P,U){const V=r.newAttributes,y=r.enabledAttributes,G=r.attributeDivisors;V[P]=1,y[P]===0&&(i.enableVertexAttribArray(P),y[P]=1),G[P]!==U&&(i.vertexAttribDivisor(P,U),G[P]=U)}function v(){const P=r.newAttributes,U=r.enabledAttributes;for(let V=0,y=U.length;V<y;V++)U[V]!==P[V]&&(i.disableVertexAttribArray(V),U[V]=0)}function _(P,U,V,y,G,J,L){L===!0?i.vertexAttribIPointer(P,U,V,G,J):i.vertexAttribPointer(P,U,V,y,G,J)}function M(P,U,V,y){x();const G=y.attributes,J=V.getAttributes(),L=U.defaultAttributeValues;for(const ee in J){const k=J[ee];if(k.location>=0){let K=G[ee];if(K===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){const $=K.normalized,xe=K.itemSize,Ce=e.get(K);if(Ce===void 0)continue;const X=Ce.buffer,se=Ce.type,me=Ce.bytesPerElement,Be=se===i.INT||se===i.UNSIGNED_INT||K.gpuType===Qo;if(K.isInterleavedBufferAttribute){const he=K.data,Re=he.isInterleavedBuffer===!0?he.stride:he.itemSize,dt=K.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let ye=0;ye<k.locationSize;ye++)f(k.location+ye,he.meshPerAttribute);P.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ye=0;ye<k.locationSize;ye++)d(k.location+ye);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ye=0;ye<k.locationSize;ye++)_(k.location+ye,xe/k.locationSize,se,$,Re*me,(dt+xe/k.locationSize*ye)*me,Be)}else{if(K.isInstancedBufferAttribute){for(let he=0;he<k.locationSize;he++)f(k.location+he,K.meshPerAttribute);P.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let he=0;he<k.locationSize;he++)d(k.location+he);i.bindBuffer(i.ARRAY_BUFFER,X);for(let he=0;he<k.locationSize;he++)_(k.location+he,xe/k.locationSize,se,$,xe*me,xe/k.locationSize*he*me,Be)}}else if(L!==void 0){const $=L[ee];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(k.location,$);break;case 3:i.vertexAttrib3fv(k.location,$);break;case 4:i.vertexAttrib4fv(k.location,$);break;default:i.vertexAttrib1fv(k.location,$)}}}}v()}function C(){R();for(const P in n){const U=n[P];for(const V in U){const y=U[V];for(const G in y){const J=y[G];for(const L in J)u(J[L].object),delete J[L];delete y[G]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;const U=n[P.id];for(const V in U){const y=U[V];for(const G in y){const J=y[G];for(const L in J)u(J[L].object),delete J[L];delete y[G]}}delete n[P.id]}function m(P){for(const U in n){const V=n[U];for(const y in V){const G=V[y];if(G[P.id]===void 0)continue;const J=G[P.id];for(const L in J)u(J[L].object),delete J[L];delete G[P.id]}}}function B(P){for(const U in n){const V=n[U],y=P.isInstancedMesh===!0?P.id:0,G=V[y];if(G!==void 0){for(const J in G){const L=G[J];for(const ee in L)u(L[ee].object),delete L[ee];delete G[J]}delete V[y],Object.keys(V).length===0&&delete n[U]}}}function R(){D(),a=!0,r!==s&&(r=s,l(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:D,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfObject:B,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:d,disableUnusedAttributes:v}}function bA(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let A=0;for(let p=0;p<u;p++)A+=l[p];t.update(A,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yA(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==pn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){const B=m===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==jt&&m!==on&&!B&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Ie("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),A=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:A,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:C,samples:S}}function TA(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new si,o=new Fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,A){const p=h.length!==0||A||n!==0||s;return s=A,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,A){t=u(h,A,0)},this.setState=function(h,A,p){const g=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!d)r?u(null):l();else{const v=r?0:n,_=v*4;let M=f.clippingState||null;c.value=M,M=u(g,A,_,p);for(let C=0;C!==_;++C)M[C]=t[C];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,A,p,g){const x=h!==null?h.length:0;let d=null;if(x!==0){if(d=c.value,g!==!0||d===null){const f=p+x*4,v=A.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<f)&&(d=new Float32Array(f));for(let _=0,M=p;_!==x;++_,M+=4)a.copy(h[_]).applyMatrix4(v,o),a.normal.toArray(d,M),d[M+3]=a.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}class el extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hi(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:ns});r.uniforms.tEquirect.value=t;const a=new zt(s,r),o=t.minFilter;return t.minFilter===oi&&(t.minFilter=Yt),new Io(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const sc=256,IA=3,DA=20,Sf=256,Cf=16,RA=3,PA=new H,FA=new Qe;class zr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Io(1,10,null),this._boxMesh=new zt(new Hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=PA}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,A=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(FA));const d=new Io(n,s,u);return d.position.copy(o),d.update(c,e),c.autoClear=h,c.autoClearColor=A,c.autoClearDepth=p,c.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sc,rf(e))}_fromTexture(e,t){e.mapping===as||e.mapping===Ns?this._setSize(e.image.length===0?sc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=rc(e,!1,!1),n=Math.log2(e)-IA;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===as||e.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=oc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ac()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=UA(),this._integrationMaterial=LA());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Cf);for(let a=0;a<=n;a++){const o=zr.lodToRoughness(a,n);if(a>n-RA)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Sf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=NA());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function rc(i,e,t){return new el(i,{minFilter:oi,generateMipmaps:e,type:Rn,colorSpace:Hr,depthBuffer:t})}function Js(i,e,t){return new pi({name:i,uniforms:e,vertexShader:Ge.cube_vert,fragmentShader:t,side:Xt,blending:ns,depthTest:!1,depthWrite:!1})}function UA(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sf}u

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
	`)}function LA(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cf}},`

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
	`)}function NA(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${DA}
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
	`)}function ac(){return Js("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function oc(){return Js("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function QA(i){let e=new WeakMap,t=new WeakMap,n=null;function s(A,p=!1){return A==null?null:p?a(A):r(A)}function r(A){if(A&&A.isTexture){const p=A.mapping;if(p===sa||p===ra)if(e.has(A)){const g=e.get(A).texture;return o(g,A.mapping)}else{const g=A.image;if(g&&g.height>0){const x=new el(g.height);return x.fromEquirectangularTexture(i,A),e.set(A,x),A.addEventListener("dispose",l),o(x.texture,A.mapping)}else return null}}return A}function a(A){if(A&&A.isTexture&&A.isPMREMTexture!==!0){const p=A.mapping,g=p===sa||p===ra,x=p===as||p===Ns;if(g||x){let d=t.get(A);const f=d!==void 0?d.texture.pmremVersion:0;if(A.isRenderTargetTexture&&A.pmremVersion!==f)return n===null&&(n=new zr(i)),d=g?n.fromEquirectangular(A,d):n.fromCubemap(A,d),d.texture.pmremVersion=A.pmremVersion,t.set(A,d),d.texture;if(d!==void 0)return d.texture;{const v=A.image;return g&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new zr(i)),d=g?n.fromEquirectangular(A):n.fromCubemap(A),d.texture.pmremVersion=A.pmremVersion,t.set(A,d),A.addEventListener("dispose",u),d.texture):null}}}return A}function o(A,p){return p===sa?A.mapping=as:p===ra&&(A.mapping=Ns),A}function c(A){let p=0;const g=6;for(let x=0;x<g;x++)A[x]!==void 0&&p++;return p===g}function l(A){const p=A.target;p.removeEventListener("dispose",l);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(A){const p=A.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function OA(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Fr("WebGLRenderer: "+n+" extension not supported."),s}}}function HA(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){const x=g.attributes;for(const d in x)e.update(x[d],i.ARRAY_BUFFER)}function h(g){const x=g.index,d=g.attributes.position;let f=0;if(d===void 0)return;const v=x!==null?x.array.length:d.array.length/3-1,_=d.count>=65535?uf:qr,M=new _(Math.ceil(v/3)*6,1),C=M.array;if(x!==null){const m=x.array;f=x.version;for(let B=0,R=0;B<v;B+=3){const D=m[B+0],P=m[B+1],U=m[B+2];C[R++]=D,C[R++]=P,C[R++]=P,C[R++]=U,C[R++]=U,C[R++]=D}}else{f=d.version;for(let m=0,B=0;m<v;m+=3){const R=m+0,D=m+1,P=m+2;C[B++]=R,C[B++]=D,C[B++]=D,C[B++]=P,C[B++]=P,C[B++]=R}}M.version=f;const S=r.get(g);S&&e.remove(S),r.set(g,M)}function A(g){const x=r.get(g);if(x){const d=g.index;d!==null&&x.version<d.version&&h(g)}else h(g);return r.get(g)}function p(){for(const g in s){const x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:A,dispose:p}}function GA(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,A){i.drawElements(n,A,r,h*a),t.update(A,n,1)}function l(h,A,p){p!==0&&(i.drawElementsInstanced(n,A,r,h*a,p),t.update(A,n,p))}function u(h,A,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,A,0,r,h,0,p);let x=0;for(let d=0;d<p;d++)x+=A[d];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function kA(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zA(i,e,t){const n=new WeakMap,s=new st;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let A=n.get(o);if(A===void 0||A.count!==h){let D=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",D)};var p=D;A!==void 0&&A.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),d===!0&&(M=3);let C=o.attributes.position.count*M,S=1;C>e.maxTextureSize&&(S=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const m=new Float32Array(C*S*4*h),B=new lf(m,C,S,h);B.type=on,B.needsUpdate=!0;const R=M*4;for(let P=0;P<h;P++){const U=f[P],V=v[P],y=_[P],G=C*S*4*P;for(let J=0;J<U.count;J++){const L=J*R;g===!0&&(s.fromBufferAttribute(U,J),m[G+L+0]=s.x,m[G+L+1]=s.y,m[G+L+2]=s.z,m[G+L+3]=0),x===!0&&(s.fromBufferAttribute(V,J),m[G+L+4]=s.x,m[G+L+5]=s.y,m[G+L+6]=s.z,m[G+L+7]=0),d===!0&&(s.fromBufferAttribute(y,J),m[G+L+8]=s.x,m[G+L+9]=s.y,m[G+L+10]=s.z,m[G+L+11]=y.itemSize===4?s.w:1)}}A={count:h,texture:B,size:new Je(C,S)},n.set(o,A),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let d=0;d<l.length;d++)g+=l[d];const x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",A.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",A.size)}return{update:r}}function VA(i,e,t,n,s){let r=new WeakMap;function a(l){const u=s.render.frame,h=l.geometry,A=e.get(l,h);if(r.get(A)!==u&&(e.update(A),r.set(A,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return A}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const WA={[Hc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[kc]:"CINEON_TONE_MAPPING",[zc]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function YA(i,e,t,n,s,r){const a=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new mn;u.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Jt([0,2,0,0,2,0],2));const h=new Ld({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),A=new zt(u,h),p=new Ef(-1,1,1,-1,0,1);let g=null,x=null,d=!1,f,v=null,_=[],M=!1;this.setSize=function(C,S){a.setSize(C,S),o!==null&&o.setSize(C,S),c!==null&&c.setSize(C,S);for(let m=0;m<_.length;m++){const B=_[m];B.setSize&&B.setSize(C,S)}},this.setEffects=function(C){_=C,M=_.length>0&&_[0].isRenderPass===!0;const S=a.width,m=a.height;_.length>0&&o===null&&(o=new yn(S,m,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),c=new yn(S,m,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));const B=s===!0&&_.some(R=>R.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&l===null&&(l=new ls(S,m),r===!0&&(l.format=li,l.type=os)),a.dispose(),a.depthTexture=B?l:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let R=0;R<_.length;R++){const D=_[R];D.setSize&&D.setSize(S,m),B&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(C,S){if(d||C.toneMapping===Vn&&_.length===0)return!1;if(v=S,S!==null){const m=S.width,B=S.height;(a.width!==m||a.height!==B)&&this.setSize(m,B)}return M===!1&&C.setRenderTarget(a),f=C.toneMapping,C.toneMapping=Vn,!0},this.hasRenderPass=function(){return M},this.end=function(C,S){C.toneMapping=f,d=!0;let m=a,B=o;for(let R=0;R<_.length;R++){const D=_[R];D.enabled!==!1&&(D.render(C,B,m,S),D.needsSwap!==!1&&(m=B,B=B===o?c:o))}if(g!==C.outputColorSpace||x!==C.toneMapping){g=C.outputColorSpace,x=C.toneMapping,h.defines={},Xe.getTransfer(g)===nt&&(h.defines.SRGB_TRANSFER="");const R=WA[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=m.texture,C.setRenderTarget(v),C.render(A,p),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const bf=new Nt,yf=new ls(1,1),Tf=new gf(1),If=new lf,Df=new fd,Rf=new pf,lc=[],cc=[],fc=new Float32Array(16),uc=new Float32Array(9),dc=new Float32Array(4);function ps(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=lc[s];if(r===void 0&&(r=new Float32Array(s),lc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kr(i,e){let t=cc[e];t===void 0&&(t=new Int32Array(e),cc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function XA(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function JA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function qA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function ZA(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function KA(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(vt(t,n))return;dc.set(n),i.uniformMatrix2fv(this.addr,!1,dc),Et(t,n)}}function jA(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(vt(t,n))return;uc.set(n),i.uniformMatrix3fv(this.addr,!1,uc),Et(t,n)}}function $A(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(vt(t,n))return;fc.set(n),i.uniformMatrix4fv(this.addr,!1,fc),Et(t,n)}}function e0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function t0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function n0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function i0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function s0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function r0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function a0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function o0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function jr(i){return i.version===0&&(i.compareFunction=nf,i.needsUpdate=!0),i}function l0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jr(yf):r=bf,t.setTexture2D(e||r,s)}function c0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Df,s)}function f0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jr(Tf):r=Rf,t.setTextureCube(e||r,s)}function u0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||If,s)}function d0(i){switch(i){case 5126:return XA;case 35664:return JA;case 35665:return qA;case 35666:return ZA;case 35674:return KA;case 35675:return jA;case 35676:return $A;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return u0}}function h0(i,e){i.uniform1fv(this.addr,e)}function p0(i,e){const t=ps(e,this.size,2);i.uniform2fv(this.addr,t)}function A0(i,e){const t=ps(e,this.size,3);i.uniform3fv(this.addr,t)}function g0(i,e){const t=ps(e,this.size,4);i.uniform4fv(this.addr,t)}function m0(i,e){const t=ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function x0(i,e){const t=ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function M0(i,e){const t=ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function v0(i,e){i.uniform1iv(this.addr,e)}function E0(i,e){i.uniform2iv(this.addr,e)}function w0(i,e){i.uniform3iv(this.addr,e)}function _0(i,e){i.uniform4iv(this.addr,e)}function B0(i,e){i.uniform1uiv(this.addr,e)}function S0(i,e){i.uniform2uiv(this.addr,e)}function C0(i,e){i.uniform3uiv(this.addr,e)}function b0(i,e){i.uniform4uiv(this.addr,e)}function y0(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jr(yf):a=bf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function T0(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Df,r[a])}function I0(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jr(Tf):a=Rf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function D0(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||If,r[a])}function R0(i){switch(i){case 5126:return h0;case 35664:return p0;case 35665:return A0;case 35666:return g0;case 35674:return m0;case 35675:return x0;case 35676:return M0;case 5124:case 35670:return v0;case 35667:case 35671:return E0;case 35668:case 35672:return w0;case 35669:case 35673:return _0;case 5125:return B0;case 36294:return S0;case 36295:return C0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return I0;case 36289:case 36303:case 36311:case 36292:return D0}}class P0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d0(t.type)}}class F0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R0(t.type)}}class U0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Da=/(\w+)(\])?(\[|\.)?/g;function hc(i,e){i.seq.push(e),i.map[e.id]=e}function L0(i,e,t){const n=i.name,s=n.length;for(Da.lastIndex=0;;){const r=Da.exec(n),a=Da.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){hc(t,l===void 0?new P0(o,i,e):new F0(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new U0(o),hc(t,h)),t=h}}}class Ur{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);L0(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function pc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const N0=37297;let Q0=0;function O0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ac=new Fe;function H0(i){Xe._getMatrix(Ac,Xe.workingColorSpace,i);const e=`mat3( ${Ac.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+O0(i.getShaderSource(e),o)}else return r}function G0(i,e){const t=H0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const k0={[Hc]:"Linear",[Gc]:"Reinhard",[kc]:"Cineon",[zc]:"ACESFilmic",[Wc]:"AgX",[Yc]:"Neutral",[Vc]:"Custom"};function z0(i,e){const t=k0[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _r=new H;function V0(){Xe.getLuminanceCoefficients(_r);const i=_r.x.toFixed(4),e=_r.y.toFixed(4),t=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function Y0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function X0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function bs(i){return i!==""}function mc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const J0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Do(i){return i.replace(J0,q0)}function q0(i,e){const t=Ge[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Do(t)}const Z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mc(i){return i.replace(Z0,K0)}function K0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const j0={[Is]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function $0(i){return j0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const eg={[Ns]:"ENVMAP_MODE_REFRACTION"};function tg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":eg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ng={[No]:"ENVMAP_BLENDING_MULTIPLY",[bu]:"ENVMAP_BLENDING_MIX",[yu]:"ENVMAP_BLENDING_ADD"};function ig(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ng[i.combine]||"ENVMAP_BLENDING_NONE"}function sg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=$0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=tg(t),h=ig(t),A=W0(t),p=Y0(r),g=s.createProgram();let x,d,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(bs).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(bs).join(`
`),d.length>0&&(d+=`
`)):(x=[vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),d=[vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Vn?z0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,G0("linearToOutputTexel",t.outputColorSpace),V0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),a=Do(a),a=mc(a,t),a=xc(a,t),o=Do(o),o=mc(o,t),o=xc(o,t),a=Mc(a),o=Mc(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[A,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=f+x+a,_=f+d+o,M=pc(s,s.VERTEX_SHADER,v),C=pc(s,s.FRAGMENT_SHADER,_);s.attachShader(g,M),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(D){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(M)||"",V=s.getShaderInfoLog(C)||"",y=P.trim(),G=U.trim(),J=V.trim();let L=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,C);else{const k=gc(s,M,"vertex"),K=gc(s,C,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+y+`
`+k+`
`+K)}else y!==""?Ie("WebGLProgram: Program Info Log:",y):(G===""||J==="")&&(ee=!1);ee&&(D.diagnostics={runnable:L,programLog:y,vertexShader:{log:G,prefix:x},fragmentShader:{log:J,prefix:d}})}s.deleteShader(M),s.deleteShader(C),m=new Ur(s,g),B=X0(s,g)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let B;this.getAttributes=function(){return B===void 0&&S(this),B};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,N0)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=C,this}let rg=0;class ag{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new og(e),t.set(e,n)),n}}class og{constructor(e){this.id=rg++,this.code=e,this.usedTimes=0}}function lg(i){return i===Li||i===Qr||i===Or}function cg(i,e,t,n,s,r){const a=new cf,o=new ag,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return c.add(m),m===0?"uv":`uv${m}`}function g(m,B,R,D,P,U){const V=D.fog,y=P.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?D.environment:null,J=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,L=e.get(m.envMap||G,J),ee=A[m.type];let k=n.precision;m.precision!==null&&(k=n.getMaxPrecision(m.precision),k!==m.precision&&Ie("WebGLProgram.getParameters:",m.precision,"not supported, using",k,"instead."));const K=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,$=K!==void 0?K.length:0;let xe=0;y.morphAttributes.position!==void 0&&(xe=1),y.morphAttributes.normal!==void 0&&(xe=2),y.morphAttributes.color!==void 0&&(xe=3);let Ce,X,se,me;if(ee){const pe=Bn[ee];Ce=pe.vertexShader,X=pe.fragmentShader}else{Ce=m.vertexShader,X=m.fragmentShader;const pe=o.getVertexShaderStage(m),tt=o.getFragmentShaderStage(m);o.update(m,pe,tt),se=pe.id,me=tt.id}const Be=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Re=P.isInstancedMesh===!0,dt=P.isBatchedMesh===!0,ye=!!m.map,Ze=!!m.matcap,et=!!L,Oe=et&&L.isPMREMTexture===!0,At=!!m.aoMap,ht=!!m.lightMap,Ct=!!m.bumpMap&&m.wireframe===!1,lt=!!m.normalMap,xn=!!m.displacementMap,wt=!!m.emissiveMap,$t=!!m.metalnessMap,en=!!m.roughnessMap,tn=m.anisotropy>0,F=m.clearcoat>0,nn=m.diffuseRoughness>0,ct=m.dispersion>0,ft=m.retroreflectivity>0,de=m.iridescence>0,Mt=m.sheen>0,Te=m.transmission>0,Pe=tn&&!!m.anisotropyMap,b=F&&!!m.clearcoatMap,E=F&&!!m.clearcoatNormalMap,Q=F&&!!m.clearcoatRoughnessMap,te=nn&&!!m.diffuseRoughnessMap,j=de&&!!m.iridescenceMap,re=de&&!!m.iridescenceThicknessMap,fe=Mt&&!!m.sheenColorMap,Y=Mt&&!!m.sheenRoughnessMap,q=!!m.specularMap,oe=!!m.specularColorMap,T=!!m.specularIntensityMap,Z=Te&&!!m.transmissionMap,W=Te&&!!m.thicknessMap,le=!!m.gradientMap,ie=!!m.alphaMap,ae=m.alphaTest>0,Se=!!m.alphaHash,He=!!m.extensions;let ne=Vn;m.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(ne=i.toneMapping);const be=Oe?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Le={shaderID:ee,shaderType:m.type,shaderName:m.name,vertexShader:Ce,fragmentShader:X,defines:m.defines,customVertexShaderID:se,customFragmentShaderID:me,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:k,batching:dt,batchingColor:dt&&P._colorsTexture!==null,instancing:Re,instancingColor:Re&&P.instanceColor!==null,instancingMorph:Re&&P.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ye,matcap:Ze,envMap:et,envMapMode:et&&L.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?be.length-1:null,envMapSize:Oe?be[0].width:null,aoMap:At,lightMap:ht,bumpMap:Ct,normalMap:lt,displacementMap:xn,emissiveMap:wt,normalMapObjectSpace:lt&&m.normalMapType===Ru,normalMapTangentSpace:lt&&m.normalMapType===Co,packedNormalMap:lt&&m.normalMapType===Co&&lg(m.normalMap.format),metalnessMap:$t,roughnessMap:en,anisotropy:tn,anisotropyMap:Pe,clearcoat:F,clearcoatMap:b,clearcoatNormalMap:E,clearcoatRoughnessMap:Q,diffuseRoughness:nn,diffuseRoughnessMap:te,dispersion:ct,retroreflection:ft,iridescence:de,iridescenceMap:j,iridescenceThicknessMap:re,sheen:Mt,sheenColorMap:fe,sheenRoughnessMap:Y,specularMap:q,specularColorMap:oe,specularIntensityMap:T,transmission:Te,transmissionMap:Z,thicknessMap:W,gradientMap:le,opaque:m.transparent===!1&&m.blending===is&&m.alphaToCoverage===!1,alphaMap:ie,alphaTest:ae,alphaHash:Se,combine:m.combine,mapUv:ye&&p(m.map.channel),aoMapUv:At&&p(m.aoMap.channel),lightMapUv:ht&&p(m.lightMap.channel),bumpMapUv:Ct&&p(m.bumpMap.channel),normalMapUv:lt&&p(m.normalMap.channel),displacementMapUv:xn&&p(m.displacementMap.channel),emissiveMapUv:wt&&p(m.emissiveMap.channel),metalnessMapUv:$t&&p(m.metalnessMap.channel),roughnessMapUv:en&&p(m.roughnessMap.channel),anisotropyMapUv:Pe&&p(m.anisotropyMap.channel),clearcoatMapUv:b&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:re&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(m.sheenRoughnessMap.channel),specularMapUv:q&&p(m.specularMap.channel),specularColorMapUv:oe&&p(m.specularColorMap.channel),specularIntensityMapUv:T&&p(m.specularIntensityMap.channel),transmissionMapUv:Z&&p(m.transmissionMap.channel),thicknessMapUv:W&&p(m.thicknessMap.channel),alphaMapUv:ie&&p(m.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(lt||tn),vertexNormals:!!y.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!y.attributes.uv&&(ye||ie),fog:!!V,useFog:m.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||y.attributes.normal===void 0&&lt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:xe,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbes:B.numLightProbes,numLightProbeGrids:U.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:ye&&m.map.isVideoTexture===!0&&Xe.getTransfer(m.map.colorSpace)===nt,decodeVideoTextureEmissive:wt&&m.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(m.emissiveMap.colorSpace)===nt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Sn,flipSided:m.side===Xt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:He&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&m.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function x(m){const B=[];if(m.shaderID?B.push(m.shaderID):(B.push(m.customVertexShaderID),B.push(m.customFragmentShaderID)),m.defines!==void 0)for(const R in m.defines)B.push(R),B.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(d(B,m),f(B,m),B.push(i.outputColorSpace)),B.push(m.customProgramCacheKey),B.join()}function d(m,B){m.push(B.precision),m.push(B.outputColorSpace),m.push(B.envMapMode),m.push(B.envMapPMREM),m.push(B.envMapMaxLod),m.push(B.envMapSize),m.push(B.mapUv),m.push(B.alphaMapUv),m.push(B.lightMapUv),m.push(B.aoMapUv),m.push(B.bumpMapUv),m.push(B.normalMapUv),m.push(B.displacementMapUv),m.push(B.emissiveMapUv),m.push(B.metalnessMapUv),m.push(B.roughnessMapUv),m.push(B.anisotropyMapUv),m.push(B.clearcoatMapUv),m.push(B.clearcoatNormalMapUv),m.push(B.clearcoatRoughnessMapUv),m.push(B.diffuseRoughnessMapUv),m.push(B.iridescenceMapUv),m.push(B.iridescenceThicknessMapUv),m.push(B.sheenColorMapUv),m.push(B.sheenRoughnessMapUv),m.push(B.specularMapUv),m.push(B.specularColorMapUv),m.push(B.specularIntensityMapUv),m.push(B.transmissionMapUv),m.push(B.thicknessMapUv),m.push(B.combine),m.push(B.fogExp2),m.push(B.sizeAttenuation),m.push(B.morphTargetsCount),m.push(B.numSunLights),m.push(B.numDirLights),m.push(B.numPointLights),m.push(B.numSpotLights),m.push(B.numSpotLightMaps),m.push(B.numHemiLights),m.push(B.numRectAreaLights),m.push(B.numSunLightShadows),m.push(B.numDirLightShadows),m.push(B.numPointLightShadows),m.push(B.numSpotLightShadows),m.push(B.numSpotLightShadowsWithMaps),m.push(B.numLightProbes),m.push(B.numLightProbeGrids),m.push(B.shadowMapType),m.push(B.toneMapping),m.push(B.numClippingPlanes),m.push(B.numClipIntersection),m.push(B.depthPacking)}function f(m,B){a.disableAll(),B.instancing&&a.enable(0),B.instancingColor&&a.enable(1),B.instancingMorph&&a.enable(2),B.matcap&&a.enable(3),B.envMap&&a.enable(4),B.normalMapObjectSpace&&a.enable(5),B.normalMapTangentSpace&&a.enable(6),B.clearcoat&&a.enable(7),B.iridescence&&a.enable(8),B.alphaTest&&a.enable(9),B.vertexColors&&a.enable(10),B.vertexAlphas&&a.enable(11),B.vertexUv1s&&a.enable(12),B.vertexUv2s&&a.enable(13),B.vertexUv3s&&a.enable(14),B.vertexTangents&&a.enable(15),B.anisotropy&&a.enable(16),B.alphaHash&&a.enable(17),B.batching&&a.enable(18),B.dispersion&&a.enable(19),B.retroreflection&&a.enable(24),B.diffuseRoughness&&a.enable(25),B.batchingColor&&a.enable(20),B.gradientMap&&a.enable(21),B.packedNormalMap&&a.enable(22),B.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),B.fog&&a.enable(0),B.useFog&&a.enable(1),B.flatShading&&a.enable(2),B.logarithmicDepthBuffer&&a.enable(3),B.reversedDepthBuffer&&a.enable(4),B.skinning&&a.enable(5),B.morphTargets&&a.enable(6),B.morphNormals&&a.enable(7),B.morphColors&&a.enable(8),B.premultipliedAlpha&&a.enable(9),B.shadowMapEnabled&&a.enable(10),B.doubleSided&&a.enable(11),B.flipSided&&a.enable(12),B.useDepthPacking&&a.enable(13),B.dithering&&a.enable(14),B.transmission&&a.enable(15),B.sheen&&a.enable(16),B.opaque&&a.enable(17),B.pointsUvs&&a.enable(18),B.decodeVideoTexture&&a.enable(19),B.decodeVideoTextureEmissive&&a.enable(20),B.alphaToCoverage&&a.enable(21),B.numLightProbeGrids>0&&a.enable(22),B.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function v(m){const B=A[m.type];let R;if(B){const D=Bn[B];R=Pd.clone(D.uniforms)}else R=m.uniforms;return R}function _(m,B){let R=u.get(B);return R!==void 0?++R.usedTimes:(R=new sg(i,B,m,s),l.push(R),u.set(B,R)),R}function M(m){if(--m.usedTimes===0){const B=l.indexOf(m);l[B]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function C(m){o.remove(m)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:C,programs:l,dispose:S}}function fg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ug(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ec(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(A){let p=0;return A.isInstancedMesh&&(p+=2),A.isSkinnedMesh&&(p+=1),p}function o(A,p,g,x,d,f){let v=i[e];return v===void 0?(v={id:A.id,object:A,geometry:p,material:g,materialVariant:a(A),groupOrder:x,renderOrder:A.renderOrder,z:d,group:f},i[e]=v):(v.id=A.id,v.object=A,v.geometry=p,v.material=g,v.materialVariant=a(A),v.groupOrder=x,v.renderOrder=A.renderOrder,v.z=d,v.group=f),e++,v}function c(A,p,g,x,d,f,v){v.reversedDepth===!0&&(d=-d);const _=o(A,p,g,x,d,f);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function l(A,p,g,x,d,f){const v=o(A,p,g,x,d,f);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(A,p){t.length>1&&t.sort(A||ug),n.length>1&&n.sort(p||Ec),s.length>1&&s.sort(p||Ec)}function h(){for(let A=e,p=i.length;A<p;A++){const g=i[A];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function dg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new wc,i.set(n,[a])):s>=r.length?(a=new wc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function hg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Qe};break;case"SpotLight":t={position:new H,direction:new H,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function pg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ag=0;function gg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mg(i){const e=new hg,t=pg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);const s=new H,r=new ze,a=new ze;function o(l){let u=0,h=0,A=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,g=0,x=0,d=0,f=0,v=0,_=0,M=0,C=0,S=0,m=0,B=0,R=0,D=0;l.sort(gg);for(let U=0,V=l.length;U<V;U++){const y=l[U],G=y.color,J=y.intensity,L=y.distance;let ee=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Li?ee=y.shadow.map.texture:ee=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)u+=G.r*J,h+=G.g*J,A+=G.b*J;else if(y.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(y.sh.coefficients[k],J);D++}else if(y.isSunLight){const k=e.get(y);if(k.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const K=y.shadow,$=t.get(y);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=$,n.sunShadowMap[g]=ee;const xe=K.getViewportCount();for(let Ce=0;Ce<xe;Ce++)n.sunShadowMatrix[x+Ce]=K.getMatrix(Ce),n.sunShadowCascade[x+Ce]=K._cascadeData[Ce];x+=xe,g++}n.sun[p]=k,p++}else if(y.isDirectionalLight){const k=e.get(y);if(k.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const K=y.shadow,$=t.get(y);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=ee,n.directionalShadowMatrix[d]=y.shadow.matrix,C++}n.directional[d]=k,d++}else if(y.isSpotLight){const k=e.get(y);k.position.setFromMatrixPosition(y.matrixWorld),k.color.copy(G).multiplyScalar(J),k.distance=L,k.coneCos=Math.cos(y.angle),k.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),k.decay=y.decay,n.spot[v]=k;const K=y.shadow;if(y.map&&(n.spotLightMap[B]=y.map,B++,K.updateMatrices(y),y.castShadow&&R++),n.spotLightMatrix[v]=K.matrix,y.castShadow){const $=t.get(y);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=ee,m++}v++}else if(y.isRectAreaLight){const k=e.get(y);k.color.copy(G).multiplyScalar(J),k.halfWidth.set(y.width*.5,0,0),k.halfHeight.set(0,y.height*.5,0),n.rectArea[_]=k,_++}else if(y.isPointLight){const k=e.get(y);if(k.color.copy(y.color).multiplyScalar(y.intensity),k.distance=y.distance,k.decay=y.decay,y.castShadow){const K=y.shadow,$=t.get(y);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,$.shadowCameraNear=K.camera.near,$.shadowCameraFar=K.camera.far,n.pointShadow[f]=$,n.pointShadowMap[f]=ee,n.pointShadowMatrix[f]=y.shadow.matrix,S++}n.point[f]=k,f++}else if(y.isHemisphereLight){const k=e.get(y);k.skyColor.copy(y.color).multiplyScalar(J),k.groundColor.copy(y.groundColor).multiplyScalar(J),n.hemi[M]=k,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=A;const P=n.hash;(P.sunLength!==p||P.directionalLength!==d||P.pointLength!==f||P.spotLength!==v||P.rectAreaLength!==_||P.hemiLength!==M||P.numSunShadows!==g||P.numDirectionalShadows!==C||P.numPointShadows!==S||P.numSpotShadows!==m||P.numSpotMaps!==B||P.numLightProbes!==D)&&(n.sun.length=p,n.directional.length=d,n.spot.length=v,n.rectArea.length=_,n.point.length=f,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+B-R,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=D,P.sunLength=p,P.directionalLength=d,P.pointLength=f,P.spotLength=v,P.rectAreaLength=_,P.hemiLength=M,P.numSunShadows=g,P.numDirectionalShadows=C,P.numPointShadows=S,P.numSpotShadows=m,P.numSpotMaps=B,P.numLightProbes=D,n.version=Ag++)}function c(l,u){let h=0,A=0,p=0,g=0,x=0,d=0;const f=u.matrixWorldInverse;for(let v=0,_=l.length;v<_;v++){const M=l[v];if(M.isSunLight){const C=n.sun[h];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(f),h++}else if(M.isDirectionalLight){const C=n.directional[A];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),A++}else if(M.isSpotLight){const C=n.spot[g];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),g++}else if(M.isRectAreaLight){const C=n.rectArea[x];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const C=n.point[p];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const C=n.hemi[d];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(f),d++}}}return{setup:o,setupView:c,state:n}}function _c(i){const e=new mg(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,A)=>h.priority-A.priority||h.id-A.id)}function l(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function xg(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new _c(i),e.set(s,[o])):r>=a.length?(o=new _c(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vg=`uniform sampler2D shadow_pass;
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
}`,Eg=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],wg=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Bc=new ze,_s=new H,Ra=new H;function _g(i,e,t){let n=new Gs;const s=new Je,r=new Je,a=new st,o=new Nd,c=new Qd,l={},u=t.maxTextureSize,h={[Ui]:Xt,[Xt]:Ui,[Sn]:Sn},A=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Mg,fragmentShader:vg}),p=A.clone();p.defines.HORIZONTAL_PASS=1;const g=new mn;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new zt(g,A),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let f=this.type;this.render=function(S,m,B){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===lu&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);const R=i.getRenderTarget(),D=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ns),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const V=f!==this.type;V&&m.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(G=>G.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,G=S.length;y<G;y++){const J=S[y],L=J.shadow;if(L===void 0){Ie("WebGLShadowMap:",J,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const ee=L.getFrameExtents();s.multiply(ee),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,L.mapSize.y=r.y));const k=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=k,L.map===null||V===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Cs){if(J.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new yn(s.x,s.y,{format:Li,type:Rn,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),L.map.texture.name=J.name+".shadowMap",L.map.depthTexture=new ls(s.x,s.y,on),L.map.depthTexture.name=J.name+".shadowMapDepth",L.map.depthTexture.format=di,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=It,L.map.depthTexture.magFilter=It}else J.isPointLight?(L.map=new el(s.x),L.map.depthTexture=new gf(s.x,Dn)):(L.map=new yn(s.x,s.y),L.map.depthTexture=new ls(s.x,s.y,Dn)),L.map.depthTexture.name=J.name+".shadowMap",L.map.depthTexture.format=di,this.type===Is?(L.map.depthTexture.compareFunction=k?tf:ef,L.map.depthTexture.minFilter=Yt,L.map.depthTexture.magFilter=Yt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=It,L.map.depthTexture.magFilter=It);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);const K=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();J.isPointLight!==!0&&L.updateMatrices(J,B);const $=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:B.layers;for(let xe=0;xe<K;xe++){const Ce=L.getCamera(xe);if(J.isPointLight){const X=L.camera,se=L.matrix,me=J.distance||X.far;me!==X.far&&(X.far=me,X.updateProjectionMatrix()),_s.setFromMatrixPosition(J.matrixWorld),X.position.copy(_s),Ra.copy(X.position),Ra.add(Eg[xe]),X.up.copy(wg[xe]),X.lookAt(Ra),X.updateMatrixWorld(),se.makeTranslation(-_s.x,-_s.y,-_s.z),Bc.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Bc,X.coordinateSystem,X.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(L.map),i.clear());const X=L.getViewport(xe);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),U.viewport(a)}n=L.getFrustum(xe),M(m,B,Ce,J,$,this.type)}L.isPointLightShadow!==!0&&this.type===Cs&&v(L,B),L.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(R,D,P)};function v(S,m){const B=e.update(x);A.defines.VSM_SAMPLES!==S.blurSamples&&(A.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,A.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new yn(s.x,s.y,{format:Li,type:Rn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),A.uniforms.shadow_pass.value=S.map.depthTexture,A.uniforms.resolution.value.set(S.map.width,S.map.height),A.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(m,null,B,A,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(m,null,B,p,x,null)}function _(S,m,B,R){let D=null;const P=B.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)D=P;else if(D=B.isPointLight===!0?c:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const U=D.uuid,V=m.uuid;let y=l[U];y===void 0&&(y={},l[U]=y);let G=y[V];G===void 0&&(G=D.clone(),y[V]=G,m.addEventListener("dispose",C)),D=G}if(D.visible=m.visible,D.wireframe=m.wireframe,R===Cs?D.side=m.shadowSide!==null?m.shadowSide:m.side:D.side=m.shadowSide!==null?m.shadowSide:h[m.side],D.alphaMap=m.alphaMap,D.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,D.map=m.map,D.clipShadows=m.clipShadows,D.clippingPlanes=m.clippingPlanes,D.clipIntersection=m.clipIntersection,D.displacementMap=m.displacementMap,D.displacementScale=m.displacementScale,D.displacementBias=m.displacementBias,D.wireframeLinewidth=m.wireframeLinewidth,D.linewidth=m.linewidth,B.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const U=i.properties.get(D);U.light=B}return D}function M(S,m,B,R,D,P){if(S.visible===!1)return;if(S.layers.test(D)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Cs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld);const y=e.update(S),G=S.material;if(Array.isArray(G)){const J=y.groups;for(let L=0,ee=J.length;L<ee;L++){const k=J[L],K=G[k.materialIndex];if(K&&K.visible){const $=_(S,K,R,P);S.onBeforeShadow(i,S,m,B,y,$,k),i.renderBufferDirect(B,null,y,$,S,k),S.onAfterShadow(i,S,m,B,y,$,k)}}}else if(G.visible){const J=_(S,G,R,P);S.onBeforeShadow(i,S,m,B,y,J,null),i.renderBufferDirect(B,null,y,J,S,null),S.onAfterShadow(i,S,m,B,y,J,null)}}const V=S.children;for(let y=0,G=V.length;y<G;y++)M(V[y],m,B,R,D,P)}function C(S){S.target.removeEventListener("dispose",C);for(const B in l){const R=l[B],D=S.target.uuid;D in R&&(R[D].dispose(),delete R[D])}}}function Bg(i,e){function t(){let T=!1;const Z=new st;let W=null;const le=new st(0,0,0,0);return{setMask:function(ie){W!==ie&&!T&&(i.colorMask(ie,ie,ie,ie),W=ie)},setLocked:function(ie){T=ie},setClear:function(ie,ae,Se,He,ne){ne===!0&&(ie*=He,ae*=He,Se*=He),Z.set(ie,ae,Se,He),le.equals(Z)===!1&&(i.clearColor(ie,ae,Se,He),le.copy(Z))},reset:function(){T=!1,W=null,le.set(-1,0,0,0)}}}function n(){let T=!1,Z=!1,W=null,le=null,ie=null;return{setReversed:function(ae){if(Z!==ae){const Se=e.get("EXT_clip_control");ae?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),Z=ae;const He=ie;ie=null,this.setClear(He)}},getReversed:function(){return Z},setTest:function(ae){ae?he(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(ae){W!==ae&&!T&&(i.depthMask(ae),W=ae)},setFunc:function(ae){if(Z&&(ae=zu[ae]),le!==ae){switch(ae){case Ga:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case Va:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=ae}},setLocked:function(ae){T=ae},setClear:function(ae){ie!==ae&&(ie=ae,Z&&(ae=1-ae),i.clearDepth(ae))},reset:function(){T=!1,W=null,le=null,ie=null,Z=!1}}}function s(){let T=!1,Z=null,W=null,le=null,ie=null,ae=null,Se=null,He=null,ne=null;return{setTest:function(be){T||(be?he(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(be){Z!==be&&!T&&(i.stencilMask(be),Z=be)},setFunc:function(be,Le,pe){(W!==be||le!==Le||ie!==pe)&&(i.stencilFunc(be,Le,pe),W=be,le=Le,ie=pe)},setOp:function(be,Le,pe){(ae!==be||Se!==Le||He!==pe)&&(i.stencilOp(be,Le,pe),ae=be,Se=Le,He=pe)},setLocked:function(be){T=be},setClear:function(be){ne!==be&&(i.clearStencil(be),ne=be)},reset:function(){T=!1,Z=null,W=null,le=null,ie=null,ae=null,Se=null,He=null,ne=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let u={},h={},A={},p=new WeakMap,g=[],x=null,d=!1,f=null,v=null,_=null,M=null,C=null,S=null,m=null,B=new Qe(0,0,0),R=0,D=!1,P=null,U=null,V=null,y=null,G=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,ee=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(k)[1]),L=ee>=1):k.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),L=ee>=2);let K=null,$={};const xe=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),X=new st().fromArray(xe),se=new st().fromArray(Ce);function me(T,Z,W,le){const ie=new Uint8Array(4),ae=i.createTexture();i.bindTexture(T,ae),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<W;Se++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(Z+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return ae}const Be={};Be[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(Ls),Ct(!1),lt(vl),he(i.CULL_FACE),At(ns);function he(T){u[T]!==!0&&(i.enable(T),u[T]=!0)}function Re(T){u[T]!==!1&&(i.disable(T),u[T]=!1)}function dt(T,Z){return A[T]!==Z?(i.bindFramebuffer(T,Z),A[T]=Z,T===i.DRAW_FRAMEBUFFER&&(A[i.FRAMEBUFFER]=Z),T===i.FRAMEBUFFER&&(A[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function ye(T,Z){let W=g,le=!1;if(T){W=p.get(Z),W===void 0&&(W=[],p.set(Z,W));const ie=T.textures;if(W.length!==ie.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Se=ie.length;ae<Se;ae++)W[ae]=i.COLOR_ATTACHMENT0+ae;W.length=ie.length,le=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,le=!0);le&&i.drawBuffers(W)}function Ze(T){return x!==T?(i.useProgram(T),x=T,!0):!1}const et={[ts]:i.FUNC_ADD,[fu]:i.FUNC_SUBTRACT,[uu]:i.FUNC_REVERSE_SUBTRACT};et[du]=i.MIN,et[hu]=i.MAX;const Oe={[pu]:i.ZERO,[Au]:i.ONE,[gu]:i.SRC_COLOR,[Qc]:i.SRC_ALPHA,[wu]:i.SRC_ALPHA_SATURATE,[vu]:i.DST_COLOR,[xu]:i.DST_ALPHA,[mu]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[Mu]:i.ONE_MINUS_DST_ALPHA,[_u]:i.CONSTANT_COLOR,[Bu]:i.ONE_MINUS_CONSTANT_COLOR,[Su]:i.CONSTANT_ALPHA,[Cu]:i.ONE_MINUS_CONSTANT_ALPHA};function At(T,Z,W,le,ie,ae,Se,He,ne,be){if(T===ns){d===!0&&(Re(i.BLEND),d=!1);return}if(d===!1&&(he(i.BLEND),d=!0),T!==cu){if(T!==f||be!==D){if((v!==ts||C!==ts)&&(i.blendEquation(i.FUNC_ADD),v=ts,C=ts),be)switch(T){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ha:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",T);break}else switch(T){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ha:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case El:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",T);break}_=null,M=null,S=null,m=null,B.set(0,0,0),R=0,f=T,D=be}return}ie=ie||Z,ae=ae||W,Se=Se||le,(Z!==v||ie!==C)&&(i.blendEquationSeparate(et[Z],et[ie]),v=Z,C=ie),(W!==_||le!==M||ae!==S||Se!==m)&&(i.blendFuncSeparate(Oe[W],Oe[le],Oe[ae],Oe[Se]),_=W,M=le,S=ae,m=Se),(He.equals(B)===!1||ne!==R)&&(i.blendColor(He.r,He.g,He.b,ne),B.copy(He),R=ne),f=T,D=!1}function ht(T,Z){T.side===Sn?Re(i.CULL_FACE):he(i.CULL_FACE);let W=T.side===Xt;Z&&(W=!W),Ct(W),T.blending===is&&T.transparent===!1?At(ns):At(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);const le=T.stencilWrite;o.setTest(le),le&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),wt(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(T){P!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),P=T)}function lt(T){T!==au?(he(i.CULL_FACE),T!==U&&(T===vl?i.cullFace(i.BACK):T===ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),U=T}function xn(T){T!==V&&(L&&i.lineWidth(T),V=T)}function wt(T,Z,W){T?(he(i.POLYGON_OFFSET_FILL),(y!==Z||G!==W)&&(y=Z,G=W,a.getReversed()&&(Z=-Z,W=-W),i.polygonOffset(Z,W))):Re(i.POLYGON_OFFSET_FILL)}function $t(T){T?he(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function en(T){T===void 0&&(T=i.TEXTURE0+J-1),K!==T&&(i.activeTexture(T),K=T)}function tn(T,Z,W){W===void 0&&(K===null?W=i.TEXTURE0+J-1:W=K);let le=$[W];le===void 0&&(le={type:void 0,texture:void 0},$[W]=le),(le.type!==T||le.texture!==Z)&&(K!==W&&(i.activeTexture(W),K=W),i.bindTexture(T,Z||Be[T]),le.type=T,le.texture=Z)}function F(){const T=$[K];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function nn(){try{i.compressedTexImage2D(...arguments)}catch(T){$e("WebGLState:",T)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(T){$e("WebGLState:",T)}}function ft(){try{i.texSubImage2D(...arguments)}catch(T){$e("WebGLState:",T)}}function de(){try{i.texSubImage3D(...arguments)}catch(T){$e("WebGLState:",T)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(T){$e("WebGLState:",T)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(T){$e("WebGLState:",T)}}function Pe(){try{i.texStorage2D(...arguments)}catch(T){$e("WebGLState:",T)}}function b(){try{i.texStorage3D(...arguments)}catch(T){$e("WebGLState:",T)}}function E(){try{i.texImage2D(...arguments)}catch(T){$e("WebGLState:",T)}}function Q(){try{i.texImage3D(...arguments)}catch(T){$e("WebGLState:",T)}}function te(T){return h[T]!==void 0?h[T]:i.getParameter(T)}function j(T,Z){h[T]!==Z&&(i.pixelStorei(T,Z),h[T]=Z)}function re(T){X.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),X.copy(T))}function fe(T){se.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),se.copy(T))}function Y(T,Z){let W=l.get(Z);W===void 0&&(W=new WeakMap,l.set(Z,W));let le=W.get(T);le===void 0&&(le=i.getUniformBlockIndex(Z,T.name),i.uniformBlockBinding(Z,le,le),W.set(T,le))}function q(T,Z,W){const ie=l.get(Z).get(T);c[ie]!==W&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,W),c[ie]=W)}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,$={},A={},c={},p=new WeakMap,g=[],x=null,d=!1,f=null,v=null,_=null,M=null,C=null,S=null,m=null,B=new Qe(0,0,0),R=0,D=!1,P=null,U=null,V=null,y=null,G=null,X.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Re,bindFramebuffer:dt,drawBuffers:ye,useProgram:Ze,setBlending:At,setMaterial:ht,setFlipSided:Ct,setCullFace:lt,setLineWidth:xn,setPolygonOffset:wt,setScissorTest:$t,activeTexture:en,bindTexture:tn,unbindTexture:F,compressedTexImage2D:nn,compressedTexImage3D:ct,texImage2D:E,texImage3D:Q,pixelStorei:j,getParameter:te,updateUBOMapping:Y,uniformBlockBinding:q,texStorage2D:Pe,texStorage3D:b,texSubImage2D:ft,texSubImage3D:de,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Te,scissor:re,viewport:fe,reset:oe}}function Sg(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,u=new WeakMap,h=new Set;let A;const p=new WeakMap,g=new Set,x=new FinalizationRegistry(b=>g.delete(b));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,E){return d?new OffscreenCanvas(b,E):kr("canvas")}function v(b,E,Q){let te=1;const j=Pe(b);if((j.width>Q||j.height>Q)&&(te=Q/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const re=Math.floor(te*j.width),fe=Math.floor(te*j.height);A===void 0&&(A=f(re,fe));const Y=E?f(re,fe):A;return Y.width=re,Y.height=fe,Y.getContext("2d").drawImage(b,0,0,re,fe),Ie("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+re+"x"+fe+")."),Y}else return"data"in b&&Ie("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),b;return b}function _(b){return b.generateMipmaps}function M(b){i.generateMipmap(b)}function C(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(b,E,Q,te,j,re=!1){if(b!==null){if(i[b]!==void 0)return i[b];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let fe;te&&(fe=e.get("EXT_texture_norm16"),fe||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===i.RED&&(Q===i.FLOAT&&(Y=i.R32F),Q===i.HALF_FLOAT&&(Y=i.R16F),Q===i.UNSIGNED_BYTE&&(Y=i.R8),Q===i.UNSIGNED_SHORT&&fe&&(Y=fe.R16_EXT),Q===i.SHORT&&fe&&(Y=fe.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(Y=i.R8UI),Q===i.UNSIGNED_SHORT&&(Y=i.R16UI),Q===i.UNSIGNED_INT&&(Y=i.R32UI),Q===i.BYTE&&(Y=i.R8I),Q===i.SHORT&&(Y=i.R16I),Q===i.INT&&(Y=i.R32I)),E===i.RG&&(Q===i.FLOAT&&(Y=i.RG32F),Q===i.HALF_FLOAT&&(Y=i.RG16F),Q===i.UNSIGNED_BYTE&&(Y=i.RG8),Q===i.UNSIGNED_SHORT&&fe&&(Y=fe.RG16_EXT),Q===i.SHORT&&fe&&(Y=fe.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(Y=i.RG8UI),Q===i.UNSIGNED_SHORT&&(Y=i.RG16UI),Q===i.UNSIGNED_INT&&(Y=i.RG32UI),Q===i.BYTE&&(Y=i.RG8I),Q===i.SHORT&&(Y=i.RG16I),Q===i.INT&&(Y=i.RG32I)),E===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),Q===i.UNSIGNED_INT&&(Y=i.RGB32UI),Q===i.BYTE&&(Y=i.RGB8I),Q===i.SHORT&&(Y=i.RGB16I),Q===i.INT&&(Y=i.RGB32I)),E===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),Q===i.UNSIGNED_INT&&(Y=i.RGBA32UI),Q===i.BYTE&&(Y=i.RGBA8I),Q===i.SHORT&&(Y=i.RGBA16I),Q===i.INT&&(Y=i.RGBA32I)),E===i.RGB&&(Q===i.UNSIGNED_SHORT&&fe&&(Y=fe.RGB16_EXT),Q===i.SHORT&&fe&&(Y=fe.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),E===i.RGBA){const q=re?Gr:Xe.getTransfer(j);Q===i.FLOAT&&(Y=i.RGBA32F),Q===i.HALF_FLOAT&&(Y=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(Y=q===nt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&fe&&(Y=fe.RGBA16_EXT),Q===i.SHORT&&fe&&(Y=fe.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function m(b,E){let Q;return b?E===null||E===Dn||E===os?Q=i.DEPTH24_STENCIL8:E===on?Q=i.DEPTH32F_STENCIL8:E===Qs&&(Q=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Dn||E===os?Q=i.DEPTH_COMPONENT24:E===on?Q=i.DEPTH_COMPONENT32F:E===Qs&&(Q=i.DEPTH_COMPONENT16),Q}function B(b,E){return _(b)===!0||b.isFramebufferTexture&&b.minFilter!==It&&b.minFilter!==Yt?Math.log2(Math.max(E.width,E.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?E.mipmaps.length:1}function R(b){const E=new WeakRef(b);n.get(b).__ref=E,g.add(E),x.register(b,E,E)}function D(b){const E=n.get(b).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function P(b){V(b.target)}function U(b){y(b.target)}function V(b){b.removeEventListener("dispose",P),D(b),J(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&h.delete(b)}function y(b){b.removeEventListener("dispose",U),D(b),ee(b)}function G(){for(const b of g){const E=b.deref();E!==void 0&&(E.isRenderTarget===!0?y(E):V(E))}g.clear(),h.clear()}function J(b){const E=n.get(b);if(E.__webglInit===void 0)return;const Q=b.source,te=p.get(Q);if(te){const j=te[E.__cacheKey];j.usedTimes--,j.usedTimes===0&&L(b),Object.keys(te).length===0&&p.delete(Q)}n.remove(b)}function L(b){const E=n.get(b);i.deleteTexture(E.__webglTexture);const Q=b.source,te=p.get(Q);delete te[E.__cacheKey],a.memory.textures--}function ee(b){const E=n.get(b);E.__depthDisposeCallback&&E.__depthDisposeCallback();const Q=b.depthTexture;if(Q&&Q.renderTarget===b&&V(Q),b.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let re=0;re<E.__webglFramebuffer[j].length;re++)i.deleteFramebuffer(E.__webglFramebuffer[j][re]);else i.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)i.deleteFramebuffer(E.__webglFramebuffer[j]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const te=b.textures;for(let j=0,re=te.length;j<re;j++){const fe=n.get(te[j]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(b)}let k=0;function K(){k=0}function $(){return k}function xe(b){k=b}function Ce(){const b=k;return b>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,b}function X(b){const E=[];return E.push(b.wrapS),E.push(b.wrapT),E.push(b.wrapR||0),E.push(b.magFilter),E.push(b.minFilter),E.push(b.anisotropy),E.push(b.internalFormat),E.push(b.format),E.push(b.type),E.push(b.generateMipmaps),E.push(b.mipmapsAutoUpdate),E.push(b.premultiplyAlpha),E.push(b.flipY),E.push(b.unpackAlignment),E.push(b.colorSpace),E.join()}function se(b,E){const Q=n.get(b);if(b.isVideoTexture&&Mt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&Q.__version!==b.version){const te=b.image;if(te===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(Q,b,E);return}}else b.isExternalTexture&&(Q.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+E)}function me(b,E){const Q=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&Q.__version!==b.version){ht(Q,b,E);return}else b.isExternalTexture&&(Q.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+E)}function Be(b,E){const Q=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&Q.__version!==b.version){ht(Q,b,E);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+E)}function he(b,E){const Q=n.get(b);if(b.version>0&&Q.__version!==b.version){Ct(Q,b,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+E)}const Re={[Nr]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},dt={[It]:i.NEAREST,[Iu]:i.NEAREST_MIPMAP_NEAREST,[js]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[aa]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},ye={[Fu]:i.NEVER,[nf]:i.ALWAYS,[Uu]:i.LESS,[ef]:i.LEQUAL,[Lu]:i.EQUAL,[tf]:i.GEQUAL,[Nu]:i.GREATER,[Qu]:i.NOTEQUAL};function Ze(b,E){if(E.type===on&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Yt||E.magFilter===aa||E.magFilter===js||E.magFilter===oi||E.minFilter===Yt||E.minFilter===aa||E.minFilter===js||E.minFilter===oi)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,Re[E.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Re[E.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Re[E.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,dt[E.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,dt[E.minFilter]),E.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,ye[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===It||E.minFilter!==js&&E.minFilter!==oi||E.type===on&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function et(b,E){let Q=!1;b.__webglInit===void 0&&(b.__webglInit=!0,E.addEventListener("dispose",P),R(E));const te=E.source;let j=p.get(te);j===void 0&&(j={},p.set(te,j));const re=X(E);if(re!==b.__cacheKey){j[re]===void 0&&(j[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),j[re].usedTimes++;const fe=j[b.__cacheKey];fe!==void 0&&(j[b.__cacheKey].usedTimes--,fe.usedTimes===0&&L(E)),b.__cacheKey=re,b.__webglTexture=j[re].texture}return Q}function Oe(b,E,Q){return Math.floor(Math.floor(b/Q)/E)}function At(b,E,Q,te){const re=b.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Q,te,E.data);else{re.sort((T,Z)=>T.start-Z.start);let fe=0;for(let T=1;T<re.length;T++){const Z=re[fe],W=re[T],le=Z.start+Z.count,ie=Oe(W.start,E.width,4),ae=Oe(Z.start,E.width,4);W.start<=le+1&&ie===ae&&Oe(W.start+W.count-1,E.width,4)===ie?Z.count=Math.max(Z.count,W.start+W.count-Z.start):(++fe,re[fe]=W)}re.length=fe+1;const Y=t.getParameter(i.UNPACK_ROW_LENGTH),q=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let T=0,Z=re.length;T<Z;T++){const W=re[T],le=Math.floor(W.start/4),ie=Math.ceil(W.count/4),ae=le%E.width,Se=Math.floor(le/E.width),He=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,ae,Se,He,ne,Q,te,E.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,q),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function ht(b,E,Q){let te=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=i.TEXTURE_3D);const j=et(b,E),re=E.source;t.bindTexture(te,b.__webglTexture,i.TEXTURE0+Q);const fe=n.get(re);if(re.version!==fe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ne=Xe.getPrimaries(Xe.workingColorSpace),be=E.colorSpace===ai?null:Xe.getPrimaries(E.colorSpace),Le=E.colorSpace===ai||ne===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let q=v(E.image,!1,s.maxTextureSize);q=Te(E,q);const oe=r.convert(E.format,E.colorSpace),T=r.convert(E.type);let Z=S(E.internalFormat,oe,T,E.normalized,E.colorSpace,E.isVideoTexture);Ze(te,E);let W;const le=E.mipmaps,ie=E.isVideoTexture!==!0,ae=fe.__version===void 0||j===!0,Se=re.dataReady,He=B(E,q);if(E.isDepthTexture)Z=m(E.format===li,E.type),ae&&(ie?t.texStorage2D(i.TEXTURE_2D,1,Z,q.width,q.height):t.texImage2D(i.TEXTURE_2D,0,Z,q.width,q.height,0,oe,T,null));else if(E.isDataTexture)if(le.length>0){ie&&ae&&t.texStorage2D(i.TEXTURE_2D,He,Z,le[0].width,le[0].height);for(let ne=0,be=le.length;ne<be;ne++)W=le[ne],ie?Se&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,W.width,W.height,oe,T,W.data):t.texImage2D(i.TEXTURE_2D,ne,Z,W.width,W.height,0,oe,T,W.data);E.generateMipmaps=!1}else ie?(ae&&t.texStorage2D(i.TEXTURE_2D,He,Z,q.width,q.height),Se&&At(E,q,oe,T)):t.texImage2D(i.TEXTURE_2D,0,Z,q.width,q.height,0,oe,T,q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ie&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,Z,le[0].width,le[0].height,q.depth);for(let ne=0,be=le.length;ne<be;ne++)if(W=le[ne],E.format!==pn)if(oe!==null)if(ie){if(Se)if(E.layerUpdates.size>0){const Le=ic(W.width,W.height,E.format,E.type);for(const pe of E.layerUpdates){const tt=W.data.subarray(pe*Le/W.data.BYTES_PER_ELEMENT,(pe+1)*Le/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,pe,W.width,W.height,1,oe,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,W.width,W.height,q.depth,oe,W.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Z,W.width,W.height,q.depth,0,W.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,W.width,W.height,q.depth,oe,T,W.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Z,W.width,W.height,q.depth,0,oe,T,W.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ie&&ae&&t.texStorage2D(i.TEXTURE_2D,He,Z,le[0].width,le[0].height);for(let ne=0,be=le.length;ne<be;ne++)W=le[ne],E.format!==pn?oe!==null?ie?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,W.width,W.height,oe,W.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Z,W.width,W.height,0,W.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?Se&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,W.width,W.height,oe,T,W.data):t.texImage2D(i.TEXTURE_2D,ne,Z,W.width,W.height,0,oe,T,W.data)}else if(E.isDataArrayTexture)if(ie){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,Z,q.width,q.height,q.depth),Se)if(E.layerUpdates.size>0){const ne=ic(q.width,q.height,E.format,E.type);for(const be of E.layerUpdates){const Le=q.data.subarray(be*ne/q.data.BYTES_PER_ELEMENT,(be+1)*ne/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,q.width,q.height,1,oe,T,Le)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,oe,T,q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,q.width,q.height,q.depth,0,oe,T,q.data);else if(E.isData3DTexture)ie?(ae&&t.texStorage3D(i.TEXTURE_3D,He,Z,q.width,q.height,q.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,oe,T,q.data)):t.texImage3D(i.TEXTURE_3D,0,Z,q.width,q.height,q.depth,0,oe,T,q.data);else if(E.isFramebufferTexture){if(ae)if(ie)t.texStorage2D(i.TEXTURE_2D,He,Z,q.width,q.height);else{let ne=q.width,be=q.height;for(let Le=0;Le<He;Le++)t.texImage2D(i.TEXTURE_2D,Le,Z,ne,be,0,oe,T,null),ne>>=1,be>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){const ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),q.parentNode!==ne){ne.appendChild(q),h.add(E),ne.onpaint=be=>{const Le=be.changedElements;for(const pe of h)Le.includes(pe.image)&&(pe.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,q);else{const Le=i.RGBA,pe=i.RGBA,tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Le,pe,tt,q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(ie&&ae){const ne=Pe(le[0]);t.texStorage2D(i.TEXTURE_2D,He,Z,ne.width,ne.height)}for(let ne=0,be=le.length;ne<be;ne++)W=le[ne],ie?Se&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,oe,T,W):t.texImage2D(i.TEXTURE_2D,ne,Z,oe,T,W);E.generateMipmaps=!1}else if(ie){if(ae){const ne=Pe(q);t.texStorage2D(i.TEXTURE_2D,He,Z,ne.width,ne.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,T,q)}else t.texImage2D(i.TEXTURE_2D,0,Z,oe,T,q);_(E)&&E.mipmapsAutoUpdate===!0&&M(te),fe.__version=re.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function Ct(b,E,Q){if(E.image.length!==6)return;const te=et(b,E),j=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+Q);const re=n.get(j);if(j.version!==re.__version||te===!0){t.activeTexture(i.TEXTURE0+Q);const fe=Xe.getPrimaries(Xe.workingColorSpace),Y=E.colorSpace===ai?null:Xe.getPrimaries(E.colorSpace),q=E.colorSpace===ai||fe===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const oe=E.isCompressedTexture||E.image[0].isCompressedTexture,T=E.image[0]&&E.image[0].isDataTexture,Z=[];for(let pe=0;pe<6;pe++)!oe&&!T?Z[pe]=v(E.image[pe],!0,s.maxCubemapSize):Z[pe]=T?E.image[pe].image:E.image[pe],Z[pe]=Te(E,Z[pe]);const W=Z[0],le=r.convert(E.format,E.colorSpace),ie=r.convert(E.type);let ae=S(E.internalFormat,le,ie,E.normalized,E.colorSpace);const Se=E.isVideoTexture!==!0,He=re.__version===void 0||te===!0,ne=j.dataReady;let be=B(E,W);Ze(i.TEXTURE_CUBE_MAP,E);let Le;if(E.isDepthTexture){if(ae=m(E.format===li,E.type),He)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ae,W.width,W.height);else for(let pe=0;pe<6;pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ae,W.width,W.height,0,le,ie,null)}else if(oe){Se&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,ae,W.width,W.height);for(let pe=0;pe<6;pe++){Le=Z[pe].mipmaps;for(let tt=0;tt<Le.length;tt++){const _t=Le[tt];E.format!==pn?le!==null?Se?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt,0,0,_t.width,_t.height,le,_t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt,ae,_t.width,_t.height,0,_t.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt,0,0,_t.width,_t.height,le,ie,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt,ae,_t.width,_t.height,0,le,ie,_t.data)}}}else{if(Le=E.mipmaps,Se&&He){Le.length>0&&be++;const pe=Pe(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,ae,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(T){Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Z[pe].width,Z[pe].height,le,ie,Z[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ae,Z[pe].width,Z[pe].height,0,le,ie,Z[pe].data);for(let tt=0;tt<Le.length;tt++){const qn=Le[tt].image[pe].image;Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt+1,0,0,qn.width,qn.height,le,ie,qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt+1,ae,qn.width,qn.height,0,le,ie,qn.data)}}else{Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,le,ie,Z[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ae,le,ie,Z[pe]);for(let tt=0;tt<Le.length;tt++){const _t=Le[tt];Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt+1,0,0,le,ie,_t.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt+1,ae,le,ie,_t.image[pe])}}}_(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),re.__version=j.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function lt(b,E,Q,te,j,re){const fe=r.convert(Q.format,Q.colorSpace),Y=r.convert(Q.type),q=S(Q.internalFormat,fe,Y,Q.normalized,Q.colorSpace),oe=n.get(E),T=n.get(Q);if(T.__renderTarget=E,!oe.__hasExternalTextures){const Z=Math.max(1,E.width>>re),W=Math.max(1,E.height>>re);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,re,q,Z,W,E.depth,0,fe,Y,null):t.texImage2D(j,re,q,Z,W,0,fe,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,T.__webglTexture,0,ft(E)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,T.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xn(b,E,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,b),E.depthBuffer){const te=E.depthTexture,j=te&&te.isDepthTexture?te.type:null,re=m(E.stencilBuffer,j),fe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(E),re,E.width,E.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(E),re,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,re,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,b)}else{const te=E.textures;for(let j=0;j<te.length;j++){const re=te[j],fe=r.convert(re.format,re.colorSpace),Y=r.convert(re.type),q=S(re.internalFormat,fe,Y,re.normalized,re.colorSpace);de(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(E),q,E.width,E.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(E),q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(b,E,Q){const te=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(E.depthTexture);j.__renderTarget=E;const re=te?E.depthTexture.image[0]:E.depthTexture.image;(!j.__webglTexture||re.width!==E.width||re.height!==E.height)&&(re.width=E.width,re.height=E.height,E.depthTexture.needsUpdate=!0),te?he(E.depthTexture,0):se(E.depthTexture,0);const fe=j.__webglTexture,Y=ft(E),q=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,oe=E.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===di)de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,q,fe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,oe,q,fe,0);else if(E.depthTexture.format===li)de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,q,fe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,oe,q,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(b){const E=n.get(b),Q=b.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==b.depthTexture){const te=b.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){const j=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),E.__depthDisposeCallback=j}E.__boundDepthTexture=te}if(b.depthTexture&&!E.__autoAllocateDepthBuffer)if(Q)for(let te=0;te<6;te++)wt(E.__webglFramebuffer[te],b,te);else b.texture.mipmaps.length>0?wt(E.__webglFramebuffer[0],b,0):wt(E.__webglFramebuffer,b,0);else if(Q){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=i.createRenderbuffer(),xn(E.__webglDepthbuffer[te],b,!1);else{const j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=E.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,re)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),xn(E.__webglDepthbuffer,b,!1);else{const j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function en(b,E,Q){const te=n.get(b);E!==void 0&&lt(te.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&$t(b)}function tn(b){const E=b.texture,Q=n.get(b),te=n.get(E);b.addEventListener("dispose",U),R(b);const j=b.textures,re=b.isWebGLCubeRenderTarget===!0,fe=j.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=E.version,a.memory.textures++),re){Q.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){Q.__webglFramebuffer[Y]=[];for(let q=0;q<E.mipmaps.length;q++)Q.__webglFramebuffer[Y][q]=i.createFramebuffer()}else Q.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)Q.__webglFramebuffer[Y]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(fe)for(let Y=0,q=j.length;Y<q;Y++){const oe=n.get(j[Y]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&de(b)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){const q=j[Y];Q.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[Y]);const oe=r.convert(q.format,q.colorSpace),T=r.convert(q.type),Z=S(q.internalFormat,oe,T,q.normalized,q.colorSpace,b.isXRRenderTarget===!0),W=ft(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,Q.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),xn(Q.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let q=0;q<E.mipmaps.length;q++)lt(Q.__webglFramebuffer[Y][q],b,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,q);else lt(Q.__webglFramebuffer[Y],b,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);_(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Y=0,q=j.length;Y<q;Y++){const oe=j[Y],T=n.get(oe);let Z=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Z=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,T.__webglTexture),Ze(Z,oe),lt(Q.__webglFramebuffer,b,oe,i.COLOR_ATTACHMENT0+Y,Z,0),_(oe)&&M(Z)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Y=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,te.__webglTexture),Ze(Y,E),E.mipmaps.length>0)for(let q=0;q<E.mipmaps.length;q++)lt(Q.__webglFramebuffer[q],b,E,i.COLOR_ATTACHMENT0,Y,q);else lt(Q.__webglFramebuffer,b,E,i.COLOR_ATTACHMENT0,Y,0);_(E)?M(Y):E.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&$t(b)}function F(b){const E=b.textures;for(let Q=0,te=E.length;Q<te;Q++){const j=E[Q];if(_(j)&&j.mipmapsAutoUpdate===!0){const re=C(b),fe=n.get(j).__webglTexture;t.bindTexture(re,fe),M(re),t.unbindTexture()}}}const nn=[];function ct(b){if(b.samples>0){if(de(b)===!1){const E=b.textures,Q=b.width,te=b.height;let j=i.COLOR_BUFFER_BIT;const re=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(b),Y=E.length>1;if(Y)for(let oe=0;oe<E.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let oe=0;oe<E.length;oe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[oe]);const T=n.get(E[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0)}i.blitFramebuffer(0,0,Q,te,0,0,Q,te,j,i.NEAREST),c===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+oe),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&nn.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let oe=0;oe<E.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,fe.__webglColorRenderbuffer[oe]);const T=n.get(E[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,T,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){const E=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ft(b){return Math.min(s.maxSamples,b.samples)}function de(b){const E=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Mt(b){const E=a.render.frame;u.get(b)!==E&&(u.set(b,E),b.update())}function Te(b,E){const Q=b.colorSpace,te=b.format,j=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||Q!==Hr&&Q!==ai&&(Xe.getTransfer(Q)===nt?(te!==pn||j!==jt)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",Q)),E}function Pe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=Ce,this.resetTextureUnits=K,this.getTextureUnits=$,this.setTextureUnits=xe,this.setTexture2D=se,this.setTexture2DArray=me,this.setTexture3D=Be,this.setTextureCube=he,this.rebindTextures=en,this.setupRenderTarget=tn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=de,this.dispose=G}function Cg(i,e){function t(n,s=ai){let r;const a=Xe.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===Oo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jc)return i.BYTE;if(n===qc)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===$c)return i.RGB;if(n===pn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===Go)return i.RED;if(n===ko)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===Vo)return i.RGBA_INTEGER;if(n===Ir||n===Dr||n===Rr||n===Pr)if(a===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Za||n===Ka||n===ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===eo||n===to||n===no||n===io||n===Qr||n===so)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===eo)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===to)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===no)return r.COMPRESSED_R11_EAC;if(n===io)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qr)return r.COMPRESSED_RG11_EAC;if(n===so)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ro||n===ao||n===oo||n===lo||n===co||n===fo||n===uo||n===ho||n===po||n===Ao||n===go||n===mo||n===xo||n===Mo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ro)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ao)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===co)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ho)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===po)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===go)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vo||n===Eo||n===wo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vo)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_o||n===Bo||n===Or||n===So)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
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

}`;class Tg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new mf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new pi({vertexShader:bg,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ig extends Qi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,A=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",d=new Tg,f={},v=t.getContextAttributes();let _=null,M=null;const C=[],S=[],m=new Je;let B=null,R=null;const D=new dn;D.viewport=new st;const P=new dn;P.viewport=new st;const U=[D,P],V=new kd;let y=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let se=C[X];return se===void 0&&(se=new ha,C[X]=se),se.getTargetRaySpace()},this.getControllerGrip=function(X){let se=C[X];return se===void 0&&(se=new ha,C[X]=se),se.getGripSpace()},this.getHand=function(X){let se=C[X];return se===void 0&&(se=new ha,C[X]=se),se.getHandSpace()};function J(X){const se=S.indexOf(X.inputSource);if(se===-1)return;const me=C[se];me!==void 0&&(me.update(X.inputSource,X.frame,l||a),me.dispatchEvent({type:X.type,data:X.inputSource}))}function L(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",ee);for(let X=0;X<C.length;X++){const se=S[X];se!==null&&(S[X]=null,C[X].disconnect(se))}y=null,G=null,d.reset();for(const X in f)delete f[X];if(e.setRenderTarget(_),p=null,A=null,h=null,s=null,M=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(B),e.setSize(m.width,m.height,!1),R!==null){const X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return A!==null?A:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",L),s.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Be=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=v.stencil?li:di,Be=v.stencil?os:Dn);const Re={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),A=h.createProjectionLayer(Re),s.updateRenderState({layers:[A]}),e.setPixelRatio(1),e.setSize(A.textureWidth,A.textureHeight,!1),M=new yn(A.textureWidth,A.textureHeight,{format:pn,type:jt,depthTexture:new ls(A.textureWidth,A.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}else{const me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new yn(p.framebufferWidth,p.framebufferHeight,{format:pn,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ee(X){for(let se=0;se<X.removed.length;se++){const me=X.removed[se],Be=S.indexOf(me);Be>=0&&(S[Be]=null,C[Be].disconnect(me))}for(let se=0;se<X.added.length;se++){const me=X.added[se];let Be=S.indexOf(me);if(Be===-1){for(let Re=0;Re<C.length;Re++)if(Re>=S.length){S.push(me),Be=Re;break}else if(S[Re]===null){S[Re]=me,Be=Re;break}if(Be===-1)break}const he=C[Be];he&&he.connect(me)}}function k(X,se){se===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(se.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let se=X.near,me=X.far;d.texture!==null&&(d.depthNear>0&&(se=d.depthNear),d.depthFar>0&&(me=d.depthFar)),V.near=P.near=D.near=se,V.far=P.far=D.far=me,(y!==V.near||G!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),y=V.near,G=V.far),V.layers.mask=X.layers.mask|6,D.layers.mask=V.layers.mask&-5,P.layers.mask=V.layers.mask&-3;const Be=X.parent,he=V.cameras;k(V,Be);for(let Re=0;Re<he.length;Re++)k(he[Re],Be);V.projectionMatrix.copy(D.projectionMatrix),V.projectionMatrixInverse.copy(D.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),K(X,V,Be)};function K(X,se,me){me===null?X.matrix.copy(se.matrixWorld):(X.matrix.copy(me.matrixWorld),X.matrix.invert(),X.matrix.multiply(se.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(se.projectionMatrix),X.projectionMatrixInverse.copy(se.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Hs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(A===null&&p===null))return c},this.setFoveation=function(X){c=X,A!==null&&(A.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(V)},this.getCameraTexture=function(X){return f[X]};let $=null;function xe(X,se){if(u=se.getViewerPose(l||a),g=se,u!==null){const me=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Be=!1;me.length!==V.cameras.length&&(V.cameras.length=0,Be=!0);for(let ye=0;ye<me.length;ye++){const Ze=me[ye];let et=null;if(p!==null)et=p.getViewport(Ze);else{const At=h.getViewSubImage(A,Ze);et=At.viewport,ye===0&&(e.setRenderTargetTextures(M,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(M))}let Oe=U[ye];Oe===void 0&&(Oe=new dn,Oe.layers.enable(ye),Oe.viewport=new st,U[ye]=Oe),Oe.matrix.fromArray(Ze.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ze.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(et.x,et.y,et.width,et.height),ye===0&&(V.matrix.copy(Oe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Be===!0&&V.cameras.push(Oe)}const he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const ye=h.getDepthInformation(me[0]);ye&&ye.isValid&&ye.texture&&d.init(ye,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let ye=0;ye<me.length;ye++){const Ze=me[ye].camera;if(Ze){let et=f[Ze];et||(et=new mf,f[Ze]=et);const Oe=h.getCameraImage(Ze);et.sourceTexture=Oe}}}}for(let me=0;me<C.length;me++){const Be=S[me],he=C[me];Be!==null&&he!==void 0&&he.update(Be,se,l||a)}$&&$(X,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}const Ce=new _f;Ce.setAnimationLoop(xe),this.setAnimationLoop=function(X){$=X},this.dispose=function(){}}}const Dg=new ze,Pf=new Fe;Pf.set(-1,0,0,0,1,0,0,0,1);function Rg(i,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,xf(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,v,_,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(d,f):f.isMeshLambertMaterial?(r(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(d,f),h(d,f)):f.isMeshPhongMaterial?(r(d,f),u(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(d,f),A(d,f),f.isMeshPhysicalMaterial&&p(d,f,M)):f.isMeshMatcapMaterial?(r(d,f),g(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),x(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(a(d,f),f.isLineDashedMaterial&&o(d,f)):f.isPointsMaterial?c(d,f,v,_):f.isSpriteMaterial?l(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===Xt&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===Xt&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);const v=e.get(f),_=v.envMap,M=v.envMapRotation;_&&(d.envMap.value=_,d.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Pf),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function a(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function o(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function c(d,f,v,_){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*v,d.scale.value=_*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function l(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function u(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function h(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function A(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function p(d,f,v){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xt&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,f){f.matcap&&(d.matcap.value=f.matcap)}function x(d,f){const v=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pg(i,e,t,n){let s={},r={};function a(v,_){const M=_.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,_){let M=s[v.id];M===void 0&&(g(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",d));const C=_.program;n.updateUBOMapping(v,C);const S=e.render.frame;r[v.id]!==S&&(l(v),r[v.id]=S)}function c(v){const _=i.createBuffer(),M=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(v){const _=s[v.id],M=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,m=M.length;S<m;S++){const B=M[S];if(Array.isArray(B))for(let R=0,D=B.length;R<D;R++)u(B[R],S,R,C);else u(B,S,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,_,M,C){if(A(v,_,M,C)===!0){const S=v.__offset,m=v.value;if(Array.isArray(m)){let B=0;for(let R=0;R<m.length;R++){const D=m[R],P=x(D,!0);h(D,v.__data,B),B+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function h(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function A(v,_,M,C){const S=v.value,m=_+"_"+M;if(Array.isArray(S)){C[m]===void 0&&(C[m]=[]);const B=C[m];let R=!1;for(let D=0;D<S.length;D++)p(S[D],B,D)===!0&&(R=!0);return R}return p(S,C,m)}function p(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{const C=_[M];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function g(v){const _=v.uniforms;let M=0;const C=16;for(let m=0,B=_.length;m<B;m++){const R=Array.isArray(_[m])?_[m]:[_[m]];for(let D=0,P=R.length;D<P;D++){const U=R[D],V=Array.isArray(U.value)?U.value:[U.value],y=Array.isArray(_[m])||Array.isArray(U.value);let G=M;for(let L=0,ee=V.length;L<ee;L++){const k=V[L],K=x(k,y),$=M%C,xe=$%K.boundary,Ce=$+xe;M+=xe,Ce!==0&&C-Ce<K.storage&&(M+=C-Ce),L===0&&(G=M),M+=K.storage}const J=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new J((M-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}const S=M%C;return S>0&&(M+=C-S),v.__size=M,v.__cache={},this}function x(v,_){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(v){const _=v.target;_.removeEventListener("dispose",d),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}const Fg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vn=null;function Ug(){return vn===null&&(vn=new jo(Fg,16,16,Li,Rn),vn.name="DFG_LUT",vn.minFilter=Yt,vn.magFilter=Yt,vn.wrapS=kn,vn.wrapT=kn,vn.generateMipmaps=!1,vn.needsUpdate=!0),vn}class Lg{constructor(e={}){const{canvas:t=Gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:A=!1,outputBufferType:p=jt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const x=p,d=new Set([Vo,zo,ko]),f=new Set([jt,Dn,Qs,os,Oo,Ho]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let C=null,S=null;const m=[],B=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let P=!1,U=null,V=null,y=null,G=null;this._outputColorSpace=Wt;let J=0,L=0,ee=null,k=-1,K=null;const $=new st,xe=new st;let Ce=null;const X=new Qe(0);let se=0,me=t.width,Be=t.height,he=1,Re=null,dt=null;const ye=new st(0,0,me,Be),Ze=new st(0,0,me,Be);let et=!1;const Oe=new Gs,At=new $o;let ht=!1,Ct=!1;const lt=new ze,xn=new H,wt=new st,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let en=!1;function tn(){return ee===null?he:1}let F=n;function nn(w,I){return t.getContext(w,I)}let ct,ft,de,Mt,Te,Pe,b,E,Q,te,j,re,fe,Y,q,oe,T,Z,W,le,ie,ae,Se;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lo}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",pe,!1),F===null){const I="webgl2";if(F=nn(I,w),F===null)throw nn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(w){throw t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),$e("WebGLRenderer: "+w.message),w}function He(){ct=new OA(F),ct.init(),ie=new Cg(F,ct),ft=new yA(F,ct,e,ie),de=new Bg(F,ct),ft.reversedDepthBuffer&&A&&de.buffers.depth.setReversed(!0),V=F.createFramebuffer(),y=F.createFramebuffer(),G=F.createFramebuffer(),Mt=new kA(F),Te=new fg,Pe=new Sg(F,ct,de,Te,ft,ie,Mt),b=new QA(D),E=new Vd(F),ae=new CA(F,E),Q=new HA(F,E,Mt,ae),te=new VA(F,Q,E,ae,Mt),Z=new zA(F,ft,Pe),q=new TA(Te),j=new cg(D,b,ct,ft,ae,q),re=new Rg(D,Te),fe=new dg,Y=new xg(ct),T=new SA(D,b,de,te,g,c),oe=new _g(D,te,ft),Se=new Pg(F,Mt,ft,de),W=new bA(F,ct,Mt),le=new GA(F,ct,Mt),Mt.programs=j.programs,D.capabilities=ft,D.extensions=ct,D.properties=Te,D.renderLists=fe,D.shadowMap=oe,D.state=de,D.info=Mt}x!==jt&&(R=new YA(x,t.width,t.height,o,s,r));const ne=new Ig(D,F);this.xr=ne,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=ct.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ct.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(w){w!==void 0&&(he=w,this.setSize(me,Be,!1))},this.getSize=function(w){return w.set(me,Be)},this.setSize=function(w,I,z=!0){if(ne.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}me=w,Be=I,t.width=Math.floor(w*he),t.height=Math.floor(I*he),z===!0&&(t.style.width=w+"px",t.style.height=I+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,w,I)},this.getDrawingBufferSize=function(w){return w.set(me*he,Be*he).floor()},this.setDrawingBufferSize=function(w,I,z){me=w,Be=I,he=z,t.width=Math.floor(w*z),t.height=Math.floor(I*z),this.setViewport(0,0,w,I)},this.setEffects=function(w){if(x===jt){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let I=0;I<w.length;I++)if(w[I].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy($)},this.getViewport=function(w){return w.copy(ye)},this.setViewport=function(w,I,z,N){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,I,z,N),de.viewport($.copy(ye).multiplyScalar(tn()).round())},this.getScissor=function(w){return w.copy(Ze)},this.setScissor=function(w,I,z,N){w.isVector4?Ze.set(w.x,w.y,w.z,w.w):Ze.set(w,I,z,N),de.scissor(xe.copy(Ze).multiplyScalar(tn()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(w){de.setScissorTest(et=w)},this.setOpaqueSort=function(w){Re=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(w=!0,I=!0,z=!0){let N=0;if(w){let O=!1;if(ee!==null){const ue=ee.texture.format;O=d.has(ue)}if(O){const ue=ee.texture.type,Me=f.has(ue),ce=T.getClearColor(),ge=T.getClearAlpha(),_e=ce.r,Ue=ce.g,Ve=ce.b;Me?(v[0]=_e,v[1]=Ue,v[2]=Ve,v[3]=ge,F.clearBufferuiv(F.COLOR,0,v)):(_[0]=_e,_[1]=Ue,_[2]=Ve,_[3]=ge,F.clearBufferiv(F.COLOR,0,_))}else N|=F.COLOR_BUFFER_BIT}I&&(N|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(N|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&F.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),T.dispose(),fe.dispose(),Y.dispose(),Pe.dispose(),Te.dispose(),b.dispose(),te.dispose(),Q.dispose(),ae.dispose(),Se.dispose(),j.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",fl),ne.removeEventListener("sessionend",ul),xi.stop()};function be(w){w.preventDefault(),Cl("WebGLRenderer: Context Lost."),P=!0}function Le(){Cl("WebGLRenderer: Context Restored."),P=!1;const w=Mt.autoReset,I=oe.enabled,z=oe.autoUpdate,N=oe.needsUpdate,O=oe.type;He(),Mt.autoReset=w,oe.enabled=I,oe.autoUpdate=z,oe.needsUpdate=N,oe.type=O}function pe(w){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function tt(w){const I=w.target;I.removeEventListener("dispose",tt),_t(I)}function _t(w){qn(w),Te.remove(w)}function qn(w){const I=Te.get(w).programs;I!==void 0&&(I.forEach(function(z){j.releaseProgram(z)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,I,z,N,O,ue){I===null&&(I=$t);const Me=O.isMesh&&O.matrixWorld.determinantAffine()<0,ce=iu(w,I,z,N,O);de.setMaterial(N,Me);let ge=z.index,_e=1;if(N.wireframe===!0){if(ge=Q.getWireframeAttribute(z),ge===void 0)return;_e=2}const Ue=z.drawRange,Ve=z.attributes.position;let ve=Ue.start*_e,We=(Ue.start+Ue.count)*_e;ue!==null&&(ve=Math.max(ve,ue.start*_e),We=Math.min(We,(ue.start+ue.count)*_e)),ge!==null?(ve=Math.max(ve,0),We=Math.min(We,ge.count)):Ve!=null&&(ve=Math.max(ve,0),We=Math.min(We,Ve.count));const gt=We-ve;if(gt<0||gt===1/0)return;ae.setup(O,N,ce,z,ge);let ot,rt=W;if(ge!==null&&(ot=E.get(ge),rt=le,rt.setIndex(ot)),O.isMesh)N.wireframe===!0?(de.setLineWidth(N.wireframeLinewidth*tn()),rt.setMode(F.LINES)):rt.setMode(F.TRIANGLES);else if(O.isLine){let Dt=N.linewidth;Dt===void 0&&(Dt=1),de.setLineWidth(Dt*tn()),O.isLineSegments?rt.setMode(F.LINES):O.isLineLoop?rt.setMode(F.LINE_LOOP):rt.setMode(F.LINE_STRIP)}else O.isPoints?rt.setMode(F.POINTS):O.isSprite&&rt.setMode(F.TRIANGLES);if(O.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))rt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Dt=O._multiDrawStarts,Ee=O._multiDrawCounts,Ot=O._multiDrawCount,Ke=ge?E.get(ge).bytesPerElement:1,Mi=Te.get(N).currentProgram.getUniforms();for(let Rt=0;Rt<Ot;Rt++)Mi.setValue(F,"_gl_DrawID",Rt),rt.render(Dt[Rt]/Ke,Ee[Rt])}else if(O.isInstancedMesh)rt.renderInstances(ve,gt,O.count);else if(z.isInstancedBufferGeometry){const Dt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ee=Math.min(z.instanceCount,Dt);rt.renderInstances(ve,gt,Ee)}else rt.render(ve,gt)};function cl(w,I,z,N){U!==null&&w.isNodeMaterial&&U.setObject(N,w),ht===!0&&q.setState(w,z,!1),w.transparent===!0&&w.side===Sn&&w.forceSinglePass===!1?(w.side=Xt,w.needsUpdate=!0,As(w,I,N),w.side=Ui,w.needsUpdate=!0,As(w,I,N),w.side=Sn):As(w,I,N)}this.compile=function(w,I,z=null){z===null&&(z=w),U!==null&&U.renderStart(w,I,z),S=Y.get(z),S.init(I),B.push(S),z.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),w!==z&&w.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),Ct=this.localClippingEnabled,ht=q.init(this.clippingPlanes,Ct),ht===!0&&q.setGlobalState(this.clippingPlanes,I),U!==null&&oe.render(S.state.shadowsArray,z,I);const N=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ue=O.material;if(ue)if(Array.isArray(ue))for(let Me=0;Me<ue.length;Me++){const ce=ue[Me];cl(ce,z,I,O),N.add(ce)}else cl(ue,z,I,O),N.add(ue)}),S=B.pop(),U!==null&&U.renderEnd(),N},this.compileAsync=function(w,I,z=null){const N=this.compile(w,I,z);return new Promise(O=>{function ue(){if(N.forEach(function(Me){const ge=Te.get(Me).currentProgram;(ge===void 0||ge.isReady())&&N.delete(Me)}),N.size===0){O(w);return}setTimeout(ue,10)}ct.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let na=null;function tu(w){na&&na(w)}function fl(){xi.stop()}function ul(){xi.start()}const xi=new _f;xi.setAnimationLoop(tu),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(w){na=w,ne.setAnimationLoop(w),w===null?xi.stop():xi.start()},ne.addEventListener("sessionstart",fl),ne.addEventListener("sessionend",ul),this.render=function(w,I){if(I!==void 0&&I.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(w,I);const z=ne.enabled===!0&&ne.isPresenting===!0,N=R!==null&&(ee===null||z)&&R.begin(D,ee);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(I),I=ne.getCamera()),w.isScene===!0&&w.onBeforeRender(D,w,I,ee),S=Y.get(w,B.length),S.init(I),S.state.textureUnits=Pe.getTextureUnits(),B.push(S),lt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?At.setFromArrayCamera(I):Oe.setFromProjectionMatrix(lt,An,I.reversedDepth),Ct=this.localClippingEnabled,ht=q.init(this.clippingPlanes,Ct),C=fe.get(w,m.length),C.init(),m.push(C),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const Me=D.xr.getDepthSensingMesh();Me!==null&&ia(Me,I,-1/0,D.sortObjects)}ia(w,I,0,D.sortObjects),C.finish(),U!==null&&U.updateLights(S.state.lightsArray),D.sortObjects===!0&&C.sort(Re,dt),en=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,en&&T.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),ht===!0&&q.beginShadows();const O=S.state.shadowsArray;if(oe.render(O,w,I),ht===!0&&q.endShadows(),(N&&R.hasRenderPass())===!1){const Me=C.opaque,ce=C.transmissive;if(S.setupLights(),I.isArrayCamera){const ge=I.cameras;if(ce.length>0)for(let _e=0,Ue=ge.length;_e<Ue;_e++){const Ve=ge[_e];hl(Me,ce,w,Ve)}en&&T.render(w);for(let _e=0,Ue=ge.length;_e<Ue;_e++){const Ve=ge[_e];dl(C,w,Ve,Ve.viewport)}}else ce.length>0&&hl(Me,ce,w,I),en&&T.render(w),dl(C,w,I)}ee!==null&&L===0&&(Pe.updateMultisampleRenderTarget(ee),Pe.updateRenderTargetMipmap(ee)),N&&R.end(D),w.isScene===!0&&w.onAfterRender(D,w,I),ae.resetDefaultState(),k=-1,K=null,B.pop(),B.length>0?(S=B[B.length-1],Pe.setTextureUnits(S.state.textureUnits),ht===!0&&q.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,U!==null&&U.renderEnd()};function ia(w,I,z,N){if(w.visible===!1)return;if(w.layers.test(I.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(I);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){const Me=I.isArrayCamera?At:Oe;if(!w.frustumCulled||w.intersectsFrustum(Me)){N&&wt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(lt);const ce=te.update(w),ge=w.material;ge.visible&&C.push(w,ce,ge,z,wt.z,null,I)}}else if(w.isMesh||w.isLine||w.isPoints){const Me=I.isArrayCamera?At:Oe;if(!w.frustumCulled||w.intersectsFrustum(Me)){const ce=te.update(w),ge=w.material;if(N&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),wt.copy(w.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),wt.copy(ce.boundingSphere.center)),wt.applyMatrix4(w.matrixWorld).applyMatrix4(lt)),Array.isArray(ge)){const _e=ce.groups;for(let Ue=0,Ve=_e.length;Ue<Ve;Ue++){const ve=_e[Ue],We=ge[ve.materialIndex];We&&We.visible&&C.push(w,ce,We,z,wt.z,ve,I)}}else ge.visible&&C.push(w,ce,ge,z,wt.z,null,I)}}}const ue=w.children;for(let Me=0,ce=ue.length;Me<ce;Me++)ia(ue[Me],I,z,N)}function dl(w,I,z,N){const{opaque:O,transmissive:ue,transparent:Me}=w;S.setupLightsView(z),ht===!0&&q.setGlobalState(D.clippingPlanes,z),N&&de.viewport($.copy(N)),O.length>0&&Zs(O,I,z),ue.length>0&&Zs(ue,I,z),Me.length>0&&Zs(Me,I,z),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function hl(w,I,z,N){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[N.id]===void 0){const ve=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[N.id]=new yn(1,1,{generateMipmaps:!0,type:ve?Rn:jt,minFilter:oi,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}const ue=S.state.transmissionRenderTarget[N.id],Me=N.viewport||$;ue.setSize(Me.z*D.transmissionResolutionScale,Me.w*D.transmissionResolutionScale);const ce=D.getRenderTarget(),ge=D.getActiveCubeFace(),_e=D.getActiveMipmapLevel();D.setRenderTarget(ue),D.getClearColor(X),se=D.getClearAlpha(),se<1&&D.setClearColor(16777215,.5),D.clear(),en&&T.render(z);const Ue=D.toneMapping;D.toneMapping=Vn;const Ve=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),S.setupLightsView(N),ht===!0&&q.setGlobalState(D.clippingPlanes,N),Zs(w,z,N),Pe.updateMultisampleRenderTarget(ue),Pe.updateRenderTargetMipmap(ue),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let We=0,gt=I.length;We<gt;We++){const ot=I[We],{object:rt,geometry:Dt,material:Ee,group:Ot}=ot;if(Ee.side===Sn&&rt.layers.test(N.layers)){const Ke=Ee.side;Ee.side=Xt,Ee.needsUpdate=!0,pl(rt,z,N,Dt,Ee,Ot),Ee.side=Ke,Ee.needsUpdate=!0,ve=!0}}ve===!0&&(Pe.updateMultisampleRenderTarget(ue),Pe.updateRenderTargetMipmap(ue))}D.setRenderTarget(ce,ge,_e),D.setClearColor(X,se),Ve!==void 0&&(N.viewport=Ve),D.toneMapping=Ue}function Zs(w,I,z){const N=I.isScene===!0?I.overrideMaterial:null;for(let O=0,ue=w.length;O<ue;O++){const Me=w[O],{object:ce,geometry:ge,group:_e}=Me;let Ue=Me.material;Ue.allowOverride===!0&&N!==null&&(Ue=N),ce.layers.test(z.layers)&&pl(ce,I,z,ge,Ue,_e)}}function pl(w,I,z,N,O,ue){U!==null&&O.isNodeMaterial&&U.setObject(w,O),w.onBeforeRender(D,I,z,N,O,ue),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(D,I,z,N,w,ue),O.transparent===!0&&O.side===Sn&&O.forceSinglePass===!1?(O.side=Xt,O.needsUpdate=!0,D.renderBufferDirect(z,I,N,O,w,ue),O.side=Ui,O.needsUpdate=!0,D.renderBufferDirect(z,I,N,O,w,ue),O.side=Sn):D.renderBufferDirect(z,I,N,O,w,ue),w.onAfterRender(D,I,z,N,O,ue)}function Al(w){let I=0;for(const z of w)z.texture!==null&&I++;return I}function As(w,I,z){I.isScene!==!0&&(I=$t);const N=Te.get(w),O=S.state.lights,ue=S.state.shadowsArray,Me=O.state.version,ce=j.getParameters(w,O.state,ue,I,z,S.state.lightProbeGridArray),ge=j.getProgramCacheKey(ce);let _e=N.programs;N.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?I.environment:null,N.fog=I.fog;const Ue=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;N.envMap=b.get(w.envMap||N.environment,Ue),N.envMapRotation=N.environment!==null&&w.envMap===null?I.environmentRotation:w.envMapRotation,_e===void 0&&(w.addEventListener("dispose",tt),_e=new Map,N.programs=_e,N.programVariants=new Map);let Ve=_e.get(ge);if(Ve!==void 0){if(N.currentProgram===Ve&&N.lightsStateVersion===Me)return ml(w,ce),Ve}else ce.uniforms=j.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,z,ce),w.onBeforeCompile(ce,D),Ve=j.acquireProgram(ce,ge),_e.set(ge,Ve),N.uniforms=ce.uniforms;const ve=N.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ve.clippingPlanes=q.uniform),ml(w,ce),N.needsLights=ru(w),N.lightsStateVersion=Me,N.needsLights&&(ve.ambientLightColor.value=O.state.ambient,ve.lightProbe.value=O.state.probe,ve.sunLights.value=O.state.sun,ve.sunLightShadows.value=O.state.sunShadow,ve.directionalLights.value=O.state.directional,ve.directionalLightShadows.value=O.state.directionalShadow,ve.spotLights.value=O.state.spot,ve.spotLightShadows.value=O.state.spotShadow,ve.rectAreaLights.value=O.state.rectArea,ve.ltc_1.value=O.state.rectAreaLTC1,ve.ltc_2.value=O.state.rectAreaLTC2,ve.pointLights.value=O.state.point,ve.pointLightShadows.value=O.state.pointShadow,ve.hemisphereLights.value=O.state.hemi,ve.sunShadowMatrix.value=O.state.sunShadowMatrix,ve.sunShadowCascade.value=O.state.sunShadowCascade,ve.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ve.spotLightMatrix.value=O.state.spotLightMatrix,ve.spotLightMap.value=O.state.spotLightMap,ve.pointShadowMatrix.value=O.state.pointShadowMatrix),N.numLightProbeGrids=Al(S.state.lightProbeGridArray),N.currentProgram=Ve,N.uniformsList=null,Ve}function nu(w,I,z,N,O){const ue=Te.get(w),Me=ue.currentProgram.id+","+N+","+O;let ce=ue.programVariants.get(Me);return ce===void 0?(ce=As(w,I,z),ue.programVariants.set(Me,ce)):(ue.currentProgram=ce,ue.uniformsList=null,ue.outputColorSpace=N,ue.toneMapping=O),ce}function gl(w){if(w.uniformsList===null){const I=w.currentProgram.getUniforms();w.uniformsList=Ur.seqWithValue(I.seq,w.uniforms)}return w.uniformsList}function ml(w,I){const z=Te.get(w);z.outputColorSpace=I.outputColorSpace,z.batching=I.batching,z.batchingColor=I.batchingColor,z.instancing=I.instancing,z.instancingColor=I.instancingColor,z.instancingMorph=I.instancingMorph,z.skinning=I.skinning,z.morphTargets=I.morphTargets,z.morphNormals=I.morphNormals,z.morphColors=I.morphColors,z.morphTargetsCount=I.morphTargetsCount,z.numClippingPlanes=I.numClippingPlanes,z.numIntersection=I.numClipIntersection,z.vertexAlphas=I.vertexAlphas,z.vertexTangents=I.vertexTangents,z.toneMapping=I.toneMapping}function iu(w,I,z,N,O){I.isScene!==!0&&(I=$t),Pe.resetTextureUnits();const ue=I.fog,Me=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?I.environment:null,ce=ee===null?D.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Xe.workingColorSpace,ge=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,_e=b.get(N.envMap||Me,ge),Ue=N.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ve=!!z.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),ve=!!z.morphAttributes.position,We=!!z.morphAttributes.normal,gt=!!z.morphAttributes.color;let ot=Vn;N.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ot=D.toneMapping);const rt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Dt=rt!==void 0?rt.length:0,Ee=Te.get(N),Ot=S.state.lights;if(ht===!0&&(Ct===!0||w!==K)){const ut=w===K&&N.id===k;q.setState(N,w,ut)}let Ke=!1,Mi=!1;N.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Ot.state.version||O.isBatchedMesh&&Ee.batching===!1||!O.isBatchedMesh&&Ee.batching===!0||O.isBatchedMesh&&Ee.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Ee.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Ee.instancing===!1||!O.isInstancedMesh&&Ee.instancing===!0||O.isSkinnedMesh&&Ee.skinning===!1||!O.isSkinnedMesh&&Ee.skinning===!0||O.isInstancedMesh&&Ee.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ee.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ee.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ee.instancingMorph===!1&&O.morphTexture!==null||Ee.envMap!==_e||N.fog===!0&&Ee.fog!==ue||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==q.numPlanes||Ee.numIntersection!==q.numIntersection)||Ee.vertexAlphas!==Ue||Ee.vertexTangents!==Ve||Ee.morphTargets!==ve||Ee.morphNormals!==We||Ee.morphColors!==gt||Ee.morphTargetsCount!==Dt||Ee.numLightProbeGrids!==Al(S.state.lightProbeGridArray)?Ke=!0:(Ee.outputColorSpace!==ce||Ee.toneMapping!==ot)&&(Mi=!0):(Ke=!0,Ee.__version=N.version);let Rt=Ee.currentProgram;(Ke===!0||Mi===!0)&&(Rt=Mi===!0?nu(N,I,O,ce,ot):As(N,I,O),U&&N.isNodeMaterial&&U.onUpdateProgram(N,Rt,Ee));let Ks=!1,Zn=!1,vi=!1;const qe=Rt.getUniforms(),bt=Ee.uniforms;if(de.useProgram(Rt.program)&&(Ks=!0,Zn=!0,vi=!0),N.id!==k&&(k=N.id,Zn=!0),Ks||K!==w){de.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),qe.setValue(F,"projectionMatrix",w.projectionMatrix),qe.setValue(F,"viewMatrix",w.matrixWorldInverse);const Bt=qe.map.cameraPosition;Bt!==void 0&&Bt.setValue(F,xn.setFromMatrixPosition(w.matrixWorld)),ft.logarithmicDepthBuffer&&qe.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&qe.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,Zn=!0,vi=!0)}if(Ee.needsLights&&(Ot.state.sunShadowMap.length>0&&qe.setValue(F,"sunShadowMap",Ot.state.sunShadowMap,Pe),Ot.state.directionalShadowMap.length>0&&qe.setValue(F,"directionalShadowMap",Ot.state.directionalShadowMap,Pe),Ot.state.spotShadowMap.length>0&&qe.setValue(F,"spotShadowMap",Ot.state.spotShadowMap,Pe),Ot.state.pointShadowMap.length>0&&qe.setValue(F,"pointShadowMap",Ot.state.pointShadowMap,Pe)),O.isSkinnedMesh){qe.setOptional(F,O,"bindMatrix"),qe.setOptional(F,O,"bindMatrixInverse");const ut=O.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),qe.setValue(F,"boneTexture",ut.boneTexture,Pe))}O.isBatchedMesh&&(qe.setOptional(F,O,"batchingTexture"),qe.setValue(F,"batchingTexture",O._matricesTexture,Pe),qe.setOptional(F,O,"batchingIdTexture"),qe.setValue(F,"batchingIdTexture",O._indirectTexture,Pe),qe.setOptional(F,O,"batchingColorTexture"),O._colorsTexture!==null&&qe.setValue(F,"batchingColorTexture",O._colorsTexture,Pe));const ln=z.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&Z.update(O,z,Rt),(Zn||Ee.receiveShadow!==O.receiveShadow)&&(Ee.receiveShadow=O.receiveShadow,qe.setValue(F,"receiveShadow",O.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&I.environment!==null&&(bt.envMapIntensity.value=I.environmentIntensity),bt.dfgLUT!==void 0&&(bt.dfgLUT.value=Ug()),Zn){if(qe.setValue(F,"toneMappingExposure",D.toneMappingExposure),Ee.needsLights&&su(bt,vi),ue&&N.fog===!0&&re.refreshFogUniforms(bt,ue),re.refreshMaterialUniforms(bt,N,he,Be,S.state.transmissionRenderTarget[w.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const ut=M;let Bt=0;for(const Pn of S.state.lightProbeGridArray)Pn.texture!==null&&(ut.textures[Bt]=Pn.texture,ut.min[Bt]=Pn.boundingBox.min,ut.max[Bt]=Pn.boundingBox.max,ut.resolution[Bt]=Pn.resolution,Bt++);for(const Pn in ut)ut[Pn].length=Bt;bt.probesSH.value=ut.textures,bt.probesMin.value=ut.min,bt.probesMax.value=ut.max,bt.probesResolution.value=ut.resolution}Ur.upload(F,gl(Ee),bt,Pe)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(Ur.upload(F,gl(Ee),bt,Pe),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&qe.setValue(F,"center",O.center),qe.setValue(F,"modelViewMatrix",O.modelViewMatrix),qe.setValue(F,"normalMatrix",O.normalMatrix),qe.setValue(F,"modelMatrix",O.matrixWorld),N.uniformsGroups!==void 0){const ut=N.uniformsGroups;for(let Bt=0,Pn=ut.length;Bt<Pn;Bt++){const Ml=ut[Bt];Se.update(Ml,Rt),Se.bind(Ml,Rt)}}return Rt}function su(w,I){w.ambientLightColor.needsUpdate=I,w.lightProbe.needsUpdate=I,w.sunLights.needsUpdate=I,w.sunLightShadows.needsUpdate=I,w.directionalLights.needsUpdate=I,w.directionalLightShadows.needsUpdate=I,w.pointLights.needsUpdate=I,w.pointLightShadows.needsUpdate=I,w.spotLights.needsUpdate=I,w.spotLightShadows.needsUpdate=I,w.rectAreaLights.needsUpdate=I,w.hemisphereLights.needsUpdate=I}function ru(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(w,I,z){const N=Te.get(w);N.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),Te.get(w.texture).__webglTexture=I,Te.get(w.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:z,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,I){const z=Te.get(w);z.__webglFramebuffer=I,z.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(w,I=0,z=0){ee=w,J=I,L=z;let N=null,O=!1,ue=!1;if(w){const ce=Te.get(w);if(ce.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(F.FRAMEBUFFER,ce.__webglFramebuffer),$.copy(w.viewport),xe.copy(w.scissor),Ce=w.scissorTest,de.viewport($),de.scissor(xe),de.setScissorTest(Ce),k=-1;return}else if(ce.__webglFramebuffer===void 0)Pe.setupRenderTarget(w);else if(ce.__hasExternalTextures)Pe.rebindTextures(w,Te.get(w.texture).__webglTexture,Te.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ue=w.depthTexture;if(ce.__boundDepthTexture!==Ue){if(Ue!==null&&Te.has(Ue)&&(w.width!==Ue.image.width||w.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(w)}}const ge=w.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(ue=!0);const _e=Te.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(_e[I])?N=_e[I][z]:N=_e[I],O=!0):w.samples>0&&Pe.useMultisampledRTT(w)===!1?N=Te.get(w).__webglMultisampledFramebuffer:Array.isArray(_e)?N=_e[z]:N=_e,$.copy(w.viewport),xe.copy(w.scissor),Ce=w.scissorTest}else $.copy(ye).multiplyScalar(he).floor(),xe.copy(Ze).multiplyScalar(he).floor(),Ce=et;if(z!==0&&(N=V),de.bindFramebuffer(F.FRAMEBUFFER,N)&&de.drawBuffers(w,N),de.viewport($),de.scissor(xe),de.setScissorTest(Ce),O){const ce=Te.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,ce.__webglTexture,z)}else if(ue){const ce=I;for(let ge=0;ge<w.textures.length;ge++){const _e=Te.get(w.textures[ge]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ge,_e.__webglTexture,z,ce)}}else if(w!==null&&z!==0){const ce=Te.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ce.__webglTexture,z)}k=-1};function xl(w){const I=Te.get(w);return(I.__readFormat!==w.format||I.__readType!==w.type)&&(I.__readFormat=w.format,I.__readType=w.type,I.__formatReadable=ft.textureFormatReadable(w.format),I.__typeReadable=ft.textureTypeReadable(w.type)),I}this.readRenderTargetPixels=function(w,I,z,N,O,ue,Me,ce=0){if(!(w&&w.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(ge=ge[Me],Array.isArray(ge)&&(ge=ge[0])),ge){de.bindFramebuffer(F.FRAMEBUFFER,ge);try{const _e=w.textures[ce],Ue=_e.format,Ve=_e.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ce);const ve=xl(_e);if(ve.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=w.width-N&&z>=0&&z<=w.height-O&&F.readPixels(I,z,N,O,ie.convert(Ue),ie.convert(Ve),ue)}finally{const _e=ee!==null?Te.get(ee).__webglFramebuffer:null;de.bindFramebuffer(F.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(w,I,z,N,O,ue,Me,ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(ge=ge[Me],Array.isArray(ge)&&(ge=ge[0])),ge)if(I>=0&&I<=w.width-N&&z>=0&&z<=w.height-O){de.bindFramebuffer(F.FRAMEBUFFER,ge);const _e=w.textures[ce],Ue=_e.format,Ve=_e.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ce);const ve=xl(_e);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const We=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,We),F.bufferData(F.PIXEL_PACK_BUFFER,ue.byteLength,F.STREAM_READ),F.readPixels(I,z,N,O,ie.convert(Ue),ie.convert(Ve),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const gt=ee!==null?Te.get(ee).__webglFramebuffer:null;de.bindFramebuffer(F.FRAMEBUFFER,gt);const ot=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ku(F,ot,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,We),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ue),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(We),F.deleteSync(ot),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,I=null,z=0){const N=Math.pow(2,-z),O=Math.floor(w.image.width*N),ue=Math.floor(w.image.height*N),Me=I!==null?I.x:0,ce=I!==null?I.y:0;Pe.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,Me,ce,O,ue),de.unbindTexture()},this.copyTextureToTexture=function(w,I,z=null,N=null,O=0,ue=0){let Me,ce,ge,_e,Ue,Ve,ve,We,gt;const ot=w.isCompressedTexture?w.mipmaps[ue]:w.image;if(z!==null)Me=z.max.x-z.min.x,ce=z.max.y-z.min.y,ge=z.isBox3?z.max.z-z.min.z:1,_e=z.min.x,Ue=z.min.y,Ve=z.isBox3?z.min.z:0;else{const qe=Math.pow(2,-O);Me=Math.floor(ot.width*qe),ce=Math.floor(ot.height*qe),w.isDataArrayTexture?ge=ot.depth:w.isData3DTexture?ge=Math.floor(ot.depth*qe):ge=1,_e=0,Ue=0,Ve=0}N!==null?(ve=N.x,We=N.y,gt=N.z):(ve=0,We=0,gt=0);const rt=ie.convert(I.format),Dt=ie.convert(I.type);let Ee;I.isData3DTexture?(Pe.setTexture3D(I,0),Ee=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Pe.setTexture2DArray(I,0),Ee=F.TEXTURE_2D_ARRAY):(Pe.setTexture2D(I,0),Ee=F.TEXTURE_2D),de.activeTexture(F.TEXTURE0),de.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),de.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),de.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);const Ot=de.getParameter(F.UNPACK_ROW_LENGTH),Ke=de.getParameter(F.UNPACK_IMAGE_HEIGHT),Mi=de.getParameter(F.UNPACK_SKIP_PIXELS),Rt=de.getParameter(F.UNPACK_SKIP_ROWS),Ks=de.getParameter(F.UNPACK_SKIP_IMAGES);de.pixelStorei(F.UNPACK_ROW_LENGTH,ot.width),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ot.height),de.pixelStorei(F.UNPACK_SKIP_PIXELS,_e),de.pixelStorei(F.UNPACK_SKIP_ROWS,Ue),de.pixelStorei(F.UNPACK_SKIP_IMAGES,Ve);const Zn=w.isDataArrayTexture||w.isData3DTexture,vi=I.isDataArrayTexture||I.isData3DTexture;if(w.isDepthTexture){const qe=Te.get(w),bt=Te.get(I),ln=Te.get(qe.__renderTarget),ut=Te.get(bt.__renderTarget);de.bindFramebuffer(F.READ_FRAMEBUFFER,ln.__webglFramebuffer),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Bt=0;Bt<ge;Bt++)Zn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(w).__webglTexture,O,Ve+Bt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(I).__webglTexture,ue,gt+Bt)),F.blitFramebuffer(_e,Ue,_e+Me,Ue+ce,ve,We,ve+Me,We+ce,F.DEPTH_BUFFER_BIT,F.NEAREST);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||Te.has(w)){const qe=Te.get(w),bt=Te.get(I);de.bindFramebuffer(F.READ_FRAMEBUFFER,y),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let ln=0;ln<ge;ln++)Zn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.__webglTexture,O,Ve+ln):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qe.__webglTexture,O),vi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.__webglTexture,ue,gt+ln):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bt.__webglTexture,ue),O!==0?F.blitFramebuffer(_e,Ue,_e+Me,Ue+ce,ve,We,ve+Me,We+ce,F.COLOR_BUFFER_BIT,F.NEAREST):vi?F.copyTexSubImage3D(Ee,ue,ve,We,gt+ln,_e,Ue,Me,ce):F.copyTexSubImage2D(Ee,ue,ve,We,_e,Ue,Me,ce);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else vi?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ee,ue,ve,We,gt,Me,ce,ge,rt,Dt,ot.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(Ee,ue,ve,We,gt,Me,ce,ge,rt,ot.data):F.texSubImage3D(Ee,ue,ve,We,gt,Me,ce,ge,rt,Dt,ot):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ue,ve,We,Me,ce,rt,Dt,ot.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ue,ve,We,ot.width,ot.height,rt,ot.data):F.texSubImage2D(F.TEXTURE_2D,ue,ve,We,Me,ce,rt,Dt,ot);de.pixelStorei(F.UNPACK_ROW_LENGTH,Ot),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ke),de.pixelStorei(F.UNPACK_SKIP_PIXELS,Mi),de.pixelStorei(F.UNPACK_SKIP_ROWS,Rt),de.pixelStorei(F.UNPACK_SKIP_IMAGES,Ks),ue===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&F.generateMipmap(Ee),de.unbindTexture()},this.initRenderTarget=function(w){Te.get(w).__webglFramebuffer===void 0&&Pe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Pe.setTextureCube(w,0):w.isData3DTexture?Pe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Pe.setTexture2DArray(w,0):Pe.setTexture2D(w,0),de.unbindTexture()},this.resetState=function(){J=0,L=0,ee=null,de.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}const Ng="data:application/octet-stream;base64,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DAANAAcACwAPAAcADQANAB8ADwARABAACQAHABgACAAHAA8AGAAIABEACQARAAgAEgASAAgAGAATABsAFAAUABsAHAACABUAEwAUABwABAAMABUAAgAEABwAHgAMAA4AFgANAB4AHwAQACAADgAfABcADwARACAAEAARACcAIAAXABgADwAmABgAFwARABIAGQASABgAKAATABoAGwAbABoAIQAVAB0AGgAVABoAEwAjAB0ADAAMAB0AFQAcACIAHgAMABYAIwAOACUAFgAuAB8AHgAgACUADgAlACAAJwAkABcAHwAZACcAEQAmACgAGAAyABkAEgAyABIAKAAqABsAIQAqABwAGwAiABwAKwAeACIALgA1AB8ALgA1ACQAHwAkACYAFwA8ACYAJAAxABkAMgAhABoAMwAqACEAMwAsACkAHQAdACkAGgAcACoAKwAsAB0AIwBBACIAKwAtACIAQQAtAC4AIgAWAC8AIwAlAC8AFgA7ACQANQAnADAAJQA3ACcAGQAyAEQAMQAoAD0AMgA9ACgAJgBWADIAPQApADMAGgAzADkAKgA5ACsAKgBCACwAIwA0AEIAIwA0ACMALwBHAC4ALQBHADUALgA6ADsANQAvACUAMAA7ADwAJAAwACcANgA2ACcANwAZADEANwA9ACYAPAApADgAMwA4AEUAMwBFADkAMwApACwAPwBAACsAOQBBACsAQABCAD8ALABRAC0AQQBRAEcALQA6ADUARwA8ADsASgAxAEQAPgBEADIAVgBNADgAKQA/AE0AKQBOAEAAOQBlAEEAQABDAEIANAAvAEMANAAvAEkAQwAwAEkALwA7ADoASAA3AEsANgBUADwASgBUAD0APABFAE4AOQBGAE0APwBBAGUAUQBmAEcAUQBTADoARwA7AEgAWwBKADsAWwBLAFUANgA2AFUAMABfAFYAPQBfAD0AVAA3AFcASwAxAFcANwBEAGIAPgBEAFYAawBNAEwAOAA4AEwARQBMAFgARQBFAFgATgBPAGUAQABOAE8AQABGAD8AUABCAFAAPwBSAFAAQgBkAFEAZQBCAEMAUgBaAEcAZgBHAFoAUwBJAFwAQwBTAEgAOgAwAF4ASQBKAFsAXQBKAF0AcgBVAF4AMABUAEoAcgBhAFUASwBLAFcAYQAxAGIAVwAxAD4AYgBEAGsAYgBNAEYAWQBNAFkATABYAE8ATgBQAFkARgBRAGQAZgBDAGcAUgBcAGcAQwBTAFsASABqAGsAVgBqAFYAXwBVAGEAYABXAGIAYwBMAFkAbABMAGwAWABYAHoATwBlAG4AZABmAGQAbgB9AFMAWgBcAGgAZwB/AFsAUwBbAH8AcABJAGgAXABJAIEAaABwAF0AWwBeAIEASQBeAGkAgQByAF8AVABfAHIAggBeAFUAYAB3AGAAYQBXAHcAYQB5AHcAVwBXAGMAeQBiAHUAYwBiAGsAdgBsAHoAWAB6AHsATwBlAE8AewBQAG0AWQBlAHsAbgBSAG0AUABvAG0AUgBuAHwAZgBmAHwAiQBSAGcAbwCJAFoAZgB9AFoAiQCKAFMAfQCKAH8AUwBdAHEAcgBzAF4AYABfAIIAagBqAHYAawB3AHQAYABiAHYAdQBjAHgAeQCQAHgAYwCQAGMAdQCEAGwAWQBsAIQAhQBsAIUAegBZAIcAhAB6AIYAewBtAIcAWQB7AHwAbgCUAIoAfQBoAH4AZwCKAHAAfwCKAIsAcACAAHAAiwBdAHAAgABxAF0AgABxAIwAcgCMAIIAcgBpAF4AcwBzAGAAgwB0AIMAYACPAHQAdwB5AI8AdwCQAHUAdgB5AHgAjwCGAHoAhQCTAHsAhgB7AJMAiAB7AIgAfAB8AIgAiQBvAJUAbQCUAH0AiQBnAH4AbwCUAIsAigBpAKMAgQBzAJkAaQCNAIIAjAB0AI4AgwCPAI4AdACEAJsAhQCFAJEAhgCbAJEAhQBtAJIAhwCEAIcAkgCRAJMAhgCcAJMAkQCdAIgAkwCVAJIAbQCIAJ0AnwCfAIkAiACfAJQAiQCfAKAAlAB+AJUAbwCWAIsAoACLAJQAoABoAJgAfgCYAL0AfgCXAIAAiwCXAIsAlgBxAJcAogCXAHEAgACBAJgAaABxAKIAjACjAJgAgQCuAKMAaQCsAIwAogCZAK4AaQCsAI0AjACZAHMAgwCNAKUAggCCAKUAagC2AI4AjwC1AJAAdgCaAJEAmwCSAJ4AhACEAJ4AmwCaAJwAkQCdAJMAnACeAJIAlQCcAKYAnQCdAKYAnwCeAJUAtwCmAJwAoQCmAKAAnwB+AKkAlQC3AJUAqQChAJcApgCmAJcAlgCmAJYAoACiAJcAqgCyAKIAqgCyAKwAogCDAKQAmQCDALwApACDAI4AvAClAHYAagB2AKUAwQB2AMEAtQDKAI8AeACvAHgAkACnAJsAngCoAJoAmwCnAKgAmwCoAJwAmgCwAJ4AtwCoAKEAnACeALAApwCrAKgApwCoAJcAoQCrAKoAqACqAJcAqACYAKMArQCjAK4ArQCkAK4AmQC7AI0ArAC7AM4AjQDOAKUAjQC2ALQAjgDKALYAjwB4AK8AygCvAJAA7wDvAJAAtQC4AKcAsAC9ALEAfgB+ALEAqQCrAKcAuAC5AKoAqwC9AJgAugDIAKoAuQCyAKoAyACYAK0AugCuALMArQC7AKwAsgCOALQAvAClAMAAwQDDALAAtwDEALAAwwCwAMQAuADFAKsAuACpALEAwwCpAMMAtwDFALgAxAC5AKsAxQCzALoArQDIALsAsgDMALsAyACuAL4AswCkAL4ArgCkAL8AvgC8AL8ApADGAMgAuQDJAM4AuwC8AM8AvwDOAMAApQC0AM8AvADBAMIAtQC2AMoA0ACxAL0A1QDTAMUAxAC6ANUAvQDGAMUA0wDGALkAxQCzAMcAugC+AMsAswDJALsAzAC/AM0AvgDAAN0AwQC0ALYA0ADrAMQAwwCxANIAwwDEAOsA0wDHANUAugDTANQAxgDLAMcAswDMAMgA2gDPAM0AvwDOAO0AwADtAN0AwADdAMIAwQAnAbQA0ADvALUAwgDRANAAygAEAa8A7wDrAMMA0gDUANoAyADGANQAyADMANoA1gDWAMkAzAABAckA1gDNAMsAvgDNANcAywDbAM4AyQDPANgAzQDcANgAzwDbAO0AzgDPALQA3ADcALQA7gDCAGgB7wCxANUAEgHSALEA/wDSAP8A6wATAdMA6wCxABIB/wDTABMB1ADZANUAxwDLANkAxwDsANsAyQC0ACcB7gADAdAA0QDRAMoAfQF9AcoArwDhAOAA3gDhAN4A3wDjAOEA3wDjAN8A9ADlAOAA4QDkAOMA9ADlAOYA4ADiAOUA4QDjAOIA4QDnAOMA5ADqAOYA5QDqAOUA4gDiAOMA5wD3AOcA5AD5AOYA6gDpAOIA5wDqAOIA/gD+AOIA6QDnAOgA6QDrAAABEwETARQB1ADUABQB2gDWANoAFQHXANkAywDNANgA1wABAewAyQACAe0A2wADAScB0ADxAAYB8ADeAPEA8ADfAPAA8wDyAPEA3gDfAN4A8ADgAPIA3gDzAPQA3wDmAPUA4ADgAPUA8gDkAPQACwHmAPYA9QD3AOQACwH5APYA5gD3AOgA5wAPAfYA+QD4AA8B+QDqAPoA+QDoAPcAIgHoACIBEAH4APkA+gDqAP4A+gDpAOgA/gD8APoA/gDoABABEQH7AP4A6AD7AOgAEQH9APwA/gD/AAAB6wDZADYB1QDVADYBEgEVAQEB1gDYADgB1wA3AewAAQHsAAIB2wDtABcB3QACARcB7QCvAAQBfQHxABkBBQEHAQYBKQHxAAUBBgHwAAYBBwHyABkB8QDzAPAABwHyAAgBGQHzAAcBCQEKARwB8gDyABwBCAHzAAkB9AD1AAoB8gAdAfQACQEdAQsB9AD1AAwBCgH1APYADAENAQsBHwENAfcACwEOAfcADQEPASEB9gD2ACEBDAEiAfcADgEPAfgAIwEQASIBMQFEAfgA+gBEAfoA/AD+APsA/QAlAfsAEQH9APsAJQEVAdoAFAHXAGMB2QABARUBFgEWATcBAQHYACYBOAHcACYB2ADcAO4AZgE5ARcBAgFLAcIA3QBMAScBAwEFARkBKAEFARgBBgEGARgBKQEIARoBGQEHASkBGwEIASoBGgEHARsBCQEcASoBCAEJARsBKwEJASsBHQEtAQsBHQEMAR4BCgEtAR8BCwENAR8BQAEhASABDAEvAQ0BQQENAS8BDgEPATABIQEvASIBDgEiAS8BQgEjATABDwFEASMB+AAQATEBEQEzASUBEQFbAREBMQEzAREBWwEkAUQB/AD8AP0AJAESAWAB/wD/AGABSAEAAf8ASAEUARMBSQHZAGEBNgE4AWMB1wAmAdwAZgFLAd0AFwHRAEwBAwEZARoBKAEFASgBGAEcAT0BKgEcASwBPQEKAR4BHAEcAR4BLAEdASsBLQEfAS0BQAEMASABHgENAUABQQEhAS4BIAFWAS8BQQEhAVgBLgEhATABWAEvAVYBQgFCATEBIgFDATABIwFEATIBIwEzAVsBRQFGAUQBJAE0ASQB/QAlATUB/QD9ADUBNAE1ASUBMwEzAUUBNQFJARMBAAESATYBYAE3AQIB7ABKAQIBNwEEAe8AaAEoAU4BGAEYATsBKQE8AToBGgEaAToBKAE7AWoBKQEqATwBGgEpAWoBGwFqAVEBGwE9ATwBKgEbAVEBUwEbAVMBKwEeAT4BLAErAWsBLQEtAWsBPwFtAT4BHgEtAT8BQAEgAW8BHgEeAW8BbQEgAVUBbwEuAVUBIAEuAVgBVQFVAVgBVwEwAUMBWAFCAVoBMQEjATIBQwFaAVsBMQEyAVwBQwFbAXIBRQFEAUYBMgEkAUcBRgE1AUUBXgFHASQBXwE0AV8BJAFeATQBNQFfATQBXgFIAXcBAAEAAXcBSQE2AWEBYAFjAYoB2QDZAIoBYQFJAWIBFAEVARQBYgEWARUBYgGLATcBFgFmAWUBJgFKATkBAgG3ATkBSgG4ATkBtwHuACcBegF6AScBTAHCAEsBaAEoAU0BTgEYAU4BTwE6AU0BKAEYAU8BOwE6ATwBUAFSATwBPQE9ASwBUgFrASsBUwE/AVQBQAFUAUEBQAFBAVQBcAFWAUEBcAFCAVYBWQFZAVoBQgFYAUMBcQFDAVwBngFdAVwBMgFGAV0BMgFFAXIBcwFgAXYBSAFiAbQBFgG0AYsBFgEmAWQBOAGLAUoBNwFlAWQBJgFmAe4AjQG4ARcBOQGNAe4AegGPAUsBFwGPARcBuAHRAGcBTAFLAZABaAEEAXsBfQF8AXsBBAF8AQQBaAF8AWgBkAFNAcEBTgFQAWkBOgE6AWkBTQFPAYEBOwE7AYEBagE8AZYBUAFSAZYBPAFRAZcBUwEsAWwBUgGXAWsBUwFsASwBPgE+AW0BbAFrAZoBPwFvAW4BbQFVAYMBbwFWAXABnAGcAVkBVgFYAXEBVwGFAVoBWQFDAZ4BcQFaAXIBWwFyAVoBhgFyAaABcwF0AV0BRgFHAXUBRgFGAXUBdAFFAXMBXgFHAV8BdQFeAYcBXwHMAV4BcwFgAXgBdgF2AYgBSAGIAXcBSAFgAWEBeAGKAXkBYQFhAXkBeAE4AbUBYwFmAYwBZQGNAYwBZgFMAWcBegGPAZABSwF9AWcB0QB+AX0BewGRAX4BewGRAXsBfAF/AU4BwQFNAWkBwQFOAX8BTwFQAYABaQFPAcQBgQGBAVEBagH1AZcBUQFsAZgBUgHGAWsBlwHGAZoBawFtAYIBbAFtAW4BggH2AT8BmgH2AVQBPwFUAfYBmwGDAW4BbwGbAXABVAFXAYMBVQFxAYQBVwFaAYUBhgFdAZ8BXAGGAaABcgFzAaEBzAFfAaMBdQHMAYcBXgF3AYgBSQGIAbIBSQGyAbMBSQFJAbMBYgGJAXkBigGzAbQBYgG1AYoBYwFkAbUBOAFKAYsBHQIdArcBSgG5AY8BuAGNAXoBjgG7AXoBZwF9AbsBZwF+AbsBfQGRAXwBkAGRAZABkgF+AZMBvgGRAZMBfgHBAZMBfwFpAZQBwQFPAX8B8AGAAZQBaQGWAYABUAGVAVEBgQFRAZUB9QGYAZYBUgFsAZkBmAGCAZkBbAHHAZkBggEoApsB9gGbAZwBcAFXAcoBgwHKAVcBhAGcAcsBWQFZAcsBhQGeAZ0BcQH7AYYBhQGeAVwBnwGhAXMBoAGjAaIBdQGHAaMBXwHMAaEB/gHPAacBzgGoAaQBpgGmAaQBpQGmAaUBpwGpAaYBpwGpAacBzwGqAagBpgGqAaYBqQHVAakBzwHVAc8B0QGrAaoBqQGqAdQBqAGrAakB1QGrAawBqgGvAasB1QGuAdQBqgGuAaoBrAGtAawBqwGtAasBrwHaAa4BrAHaAawB3AHcAawBrQGxAbABiAF5AXYBeAF5AbEBdgGIAXYBsQGwAbIBiAG1AYkBigEeArgBtwG6AY4BegF6AbsBugGPASACkAGPAbkBIAKQASACIgK7AX4BvQGSAbwBkQGQAbwBkgEiArwBkAF+Ab4BvQHCAZEBvAGTAZEBwgG8Ab8BwgHAAb4BwQHBAb4BkwF/AZMBwgHwAX8BwgGUAcABwQGUAYABwwFPAfABWgJPAVoCxAHzAYEBxAGBAfMBlQGYAfQBlgHFAZgBmQHGAZcBqQKZAYcCxQHGAVwCmgHIAYIBbgFuAckByAGDAckBbgGDAcoByQEoApwBmwGcASkCywFxAfkBhAHLAfsBhQH8AZ0BngGfAfwBngFgAvwBnwGGAf0BoAEsAp8BXQGgASsCoQEsAl0BdAH+AaEBKwItAnUBogGHAcwB/wH/AaMBhwHQAc0BpAGkAc0BpQGlAc0BAAKlAQACAQIBAs4BpQHOAQECMQLOAacBpQHPAc4BBAKoAdABpAHPAQQC0QGoAdIB0AHUAdIBqAHTAdUB0QHUAdYB0gHXAdUB0wGvAdUB1wHUAdsB1gGuAdsB1AGvAdcB2QGvAdgBrQGvAdkB2AHaAdsBrgEIAtoB3AHcAa0BBwIHAq0B2AEJAtoBCALgAd4B3QHgAd0BDwLgAQ8C3wHiAd4B4AHhAeAB3wHkAeAB4QHjAeIB4AHlAeAB5AHlAeMB4AHmAeUB5AHnAeUB5gHnAeYBFwLoAecBFwLpAegBFwLqAegB6QHqAbEB6wGxAeoBsAHqAekBsAGwAekB7AHtAesBeQF5AesBsQGyAbAB7AGyAewBswGJAe0BeQHsAbQBswHuAbQB7AHuAYsBtAGLAe4BHQIdAhwCtwFlAbYBZAFlAaYCtgF+ArcBHAKMAaYCZQF+Ah4CtwEeArkBuAGOAe8BjQFXAiACuQEhAroBuwEhArsBvQG/AbwBIgK+AfIBvQHwAb8B8QHAAfIBvgHwAcIBvwFaAvAB8QHDAfIBlAGUAfIBwAFbAvMBxAGWASQCgAGYAcUB9AH1AakClwGpAiYCxgFcAsYBJgLHAYcCmQHHAYIByAFcAvYBmgFeAvYBXAL3AZwBKAIpApwB9wHKAYQBXwKEAfkBXwKdAfkBcQH6AfkBnQH7ASoChgEqAv0BhgErAqAB/QEsAnQBswKzAnQBdQGzAnUBLQJiAqIBowH/AWICowFhAv8BzAEuAs0BAgLNAS4CAALQAQMCAgLQAQICzQExAgQCzgEEAjQC0QEFAgMC0gHSAQMC0AHRATUC0wHRATQCNQLWATgC0gHSATgCBQLTATUCOQLXAdMBOQLWAdsBPALXAQYC2QHYATsCBwI7AtgB2QEJAtsB2gEHAj0C3AE9AggC3AEKAgkCCAIKAggCCwIIAj0CCwINAkMCRgIOAkYCRwIQAkUCDgIQAg4CDwIPAg4CRwLeAUoCEALdARACDwLeARAC3QHeARECSgJHAt8BDwLfAUcCTAJHAnICTALiARIC3gHeARICEQITAt8BTALhAd8BEwIUAhIC4gHjARQC4gEVAuEBEwLnAeMB5QHkAeEBFQIWAhQC4wEWAuMB5wEVAuYB5AFQAuYBFQJQAhcC5gHnAegBFgIYAhcCUAIaAhYCGQIZAhYC6AEYAukBFwLqARkC6AEZAusBGgLrARkC6gEYAuwB6QHtARoC6wEaAu0BGwLsARgCUwKJARsC7QFTAu4B7AFVAhsCiQG1AVUCiQEcAu4BUwIcAh0C7gFkAVUCtQFkAbYBVQLvAYwBjQGOAR8C7wFXArkBHgK6AR8CjgFYAiECvQFZAr8BIgLyAVgCvQFZAvEBvwFaAvEBWQJbAsQBWgKAASMCwwEkAiMCgAGoAvUBlQGnAqgClQH0ASQClgGpAvUBqALFASUC9AEmAqoCXAIoAvYBXgIoAl4CiQLKAYoCyQH4AYoCygH4AcoBXwIpAq4CywHLAYwC+wH8AfoBnQEqAvsBjALOAmACnwHOAp8BLAIrAo4C/gH+AWECzAGiAZACLQKiAWICkAIuAi8CAAIvAmMCAAIAAmMCAQJjAjACAQIBAjACMQIwAjICMQIyAjMCMQIzAgQCMQIzAjQCBAJmAjQCMwIDAgUCZwI2AgUCOAI3AjkCNQLWATwCOAI6AgYC1wE6AtcBOQLZAWoCOwLZAQYCagLbAT8CPAIHAj4CPQIHAmsCPgJrAgcCOwI/AtsBCQI9AkACCwJtAj0CPgJAAj0CbQJsAj8CQgJCAj8CCQIKAkICCQINAgoCCwINAgwCCgILAkMCDQJDAgsCQAJDAkACQQIMAkICCgJuAkMCQQJFAkICDAJEAkICRQJGAgwCDQJIAkYCQwJwAkMCbgJFAgwCRgJIAkMCcAIOAkUCRgJGAkgCRwJJAkgCcAIQAkQCRQJHAkgCSQJKAkQCEAJyAkcCSQIRAksCSgJyAnMCTAJ0AkwCcwJ0AhMCTAIUAk4CEgJNAhMCdAIVAhMCTQIWAk8CFAIUAk8CTgJNAlACFQJQAk0CdwIWAnoCTwJRAlACdwIaAnoCFgJSAlACUQJSAhgCUAIbAnkCGgJ7AhgCUgJTAhgCewJTAnsCHAJUAhwCewJ+AhwCVAJWAh4CfgJWAlcCHgKAAiACVwIgAscCIgKAAscCIALHAlkCIgJZAoMCWgIjAiQChQJbAoQC8wGEApUB8wH0AYYCJAL0ASUChgKHAiUCxQFdAscByAHIAScCXQJcAogCXgLIAckBJwIoAokC9wFfAg8D+AGvAowCywGNAmACzgLrAisC/QGOAisC6wKzAs4CLAJhAv4BjgKQArMCLQL/AY8CYgJhAo8C/wECApECLgIvAi4CkQIyAmUCMwKVAmQCAwICAgMCZAKUAjMCZQJnApUCAwKUAmYCMwI0AmYCtQIFAjYCZwK1AjUCNAI3AjUCtQI2AjgClgLUAjkCNwI4AjwClgLUAmgCOQKWAjwCaQJoAjoCOQJqAgYCOgJsAjwCPwI+AmsCuQJrAjsCagK5Am0CPgKYAkACbQJCApoCbAKcApoCQgKYAkECQAKbAm4CQQJvApwCQgJuApsCnQJEAm8CQgJuAp0CcAJEAksCbwJKAksCRAJwAp0CngJwAp4CSQKeAqACSQJJAqACcgIRAnECSwIRAqECcQJzAnICoAISAqECEQKhAhICdQJOAnUCEgJNAnQCdgJPAngCTgJOAngCdQJNAnYCdwKiAngCTwJ6AqICTwIaAnkCegJRAqQCUgKkAnsCUgJ5AhsCfAJVAnwCGwJ9AlQCewJVArYBfAK2AaYCfAJ9An4CVAKMAX8CpgLvAX8CjAG6ASECHwKCAoECWAKBAiECWAKDAlkCxwJYAvIBggLyAcMBggKDAlsCWgIjAskCwwEkAoYChQKnApUBhAKoAgwDqQLKAiYCqQKrAiUChwKqAiYCygJdAocCxwGIAlwCqgKqAg0DiALJAawCJwLoAokCXgLpAvcBiQL4AQ8DigL3Aa0CKQKuAikCrQL5AYsCXwL5AfoBiwKuAq8CywHMAvoB/AGNAvwBYAKxAv0BKgLrAv0BsQKyAs4CswKPApACYgKRApICLwIvApICYwKSAtECYwJjAtECMAKRAgICkwLRAjICMAICAmQCkwLSAmUCMgK1AmYClALUAjcCtQL1AjoCaAJpAjwCmQJqAjoClwKXAjoC9QKZAjwCbALXAm0CuQJtAtcCmAKZAmwCmgKYAroCQQK6ApsCQQJLAp8CbwJxAp8CSwLbAp4CvQKeAtsCoAKgAt0CdAJzAqACdALdAnYCdALdAr4CdgK/AncCdgKiAqMCeAK/AlECdwLAAlECvwJ6AqMCogJ5AqMCegJ5AsECowLAAqQCUQJ8AsECeQKkAn0CewKmAqUCfAJ9AuMCfgLjAlYCfgLDAlYC4wLvAR8CfwLDAlcCVgLDAoACVwIfAiECxQLFAiECgQLHAoACxgLDAckCggIjAoUCyQKEAlsCCAMLA4YCJQLKAqkCDAPLAqsChwINA6oCygJdAssChwLmAl0CJwJeAogC6AKKAqwCyQH3AekCrQKtAhADrgIRA68CrgKLAvoBzAKwAowCrwKwAioCjAKxAioCsALMAvwBjQJhAo4CFAPsArICswLtArMCkAKPAs8CkAJhAjEDjwIWAzIC0QIWA9ICMgKTAmQC8AJkApUC8ALwApUCtAK2ApUCZwK1ApQC8QK2AmcCNgKWArYCNgJpAtUClgLzAmgC1ALVAmkCtwJpApkCtwKZAtYCtwL2AmoClwK5AmsCuAK4AmsCagK4AmoC9gK6ApgC1wKaArsCmQKcArsCmgLYApsCugKbAtgC2QJvArsCnAJvArwCuwL6ApsC2QKbAvoCnQKfArwCbwL6Ap4CnQK9Ap4C+gJxAqECnwL9Ap8CoQLbAvwCoAJ1At4CoQJ4At4CdQJ2Ar4CvwKjAt8CeAK/Ah8DwALBAgEDowLhAqQCwAJ8AsICwQJ8AqUCwgLiAqQC4QLiAn0CpAKmAuQCpQKmAn8C5ALiAuMCfQLGAoACwwLEAh8CxQKBAoICyAKDAscCBwOCAskCyAIIA1sCgwILAwkDhgKFAoYCCQMKA6gCpwIKAwwDqAIlAiQDCwMkAyUCqwLmAssCXQInAqwC5gLoAukCiQKKAg8DKAMqAw8DXwJfAosCKgMQAxEDrgLOAs0CjQIUA44C6wKzAu0C7AIxA2ECTQNNA2ECFAPtApACzwLuApECkwKRAtACkgLQAu8CkgLvAtECkgIVAxYD0QJlAtICGQOUAmUCGQOUAhkD8QK2ArQClQK2AjMDtALyArUC8QK1AvIC0wLTAtQCtQKWAtUCtgLTAvMC1AJoAvMC9AL1AmgC9AKXAvUC9gK5AvgC1wL4ArkCuAK7AtYCmQI5A7oC1wLYAroCOQOfAvkCvAIdA70C+gIdA9sCvQLcAtoCnwLbAh0D+wKfAv0C3AL8AtsC+wLeAv0CoQL8At0CoAL8Ar4C3QJ4Av8C3gLfAv8CeALfAqMCAAPgAsACHwMBAwADowLCAgEDwQLgAuECwALCAqUC5ALiAgMD4wJ/AsQC5AIDA8MC4wIfAsQCfwIDA+UCwwLlAsYCwwKBAsgCIgOBAiIDxQLGAgcDxwKFAmIDyQIIA2MDhAJjA6cChAIMAyUDygInA60C6QJKA4sCKwOLAswCKwOvAhIDsAIsA7ECsAKNAi0DzAITAy0DjQLNAhMDjQLqAusCsQJLA80CzgIvA+sC6gKyAksDzgIvAxQD6wIxA88CjwLuAtACkQLvAhUD0QLwAu4CkwIzA7YCTgPVArcCNgPWAjYDtwLWAvcCNgP2AvUCNwP4ArgCOAM5A9cC+AK7AhwD1gIbA9kC2AK8AhwDuwJSA9kCGwO8AvkCHANSA/oC2QKfAtoC+QI9A/sCHQM/A9wC/QLeAv4C/QI+A74C/AJAA74CPgP+At4C/wK+AkADQQNBA78CvgJBAx8DvwIBA0UDAAPgAgID4QLCAlwDAQPkAiADwgIhA+IC4QIhAwMD4gLEAiAD5AIgA8QCBAMEA8QCBQMFA8QCxQIiAwUDxQJgA8YC5QIGA8YCYAMHA8YCBgMGA4MCBwMGAwgDgwJiA4UCIwOFAgkDIwNjA54DpwKeAwoDpwJkAw0DygLnAssC5gKIAg0DSANIA+gCiAKsAg4D5gJJA+gCSAOsAiYDDgOKAiYDrAIpAygDDwMnAxADrQIqAykDDwMRAxIDrwItAysDzAIsA7ACEgMsA+oCsQJoA7IC7AJoA+wC7QLQAmsD7wIXA+4C8AIYAxcD8AK0AhgD8ALVAk8DtgLzAtMCNQP0AvMCUAM3A/UC9AI3A4wD9gIaA/gCOAP3AtYCHAM5AxsD2AI8A/oCUgMdA/oCPAMeA9oC3AJXA/sCPQMeA9wCPwP8AvsCPgP+Aj8D/QLfAkMD/wJCAx8DQQMAA0MD3wIBA1wDRQMCA1sD4QJbAyED4QIDA14D5QJgA+UCXgPIAmEDeQPIAnkDIgPIAskCYgMLA3oDCQMMAwoDJQMkA6sCfAOfA8oCJQNkA8oCnwOrAssCfAN8A8sCfQNHAw0DZANIAw0DRwMOA+cC5gJJA+kC6AIoAyYDigIqA4sCSgMQA2YDEQPqAiwDLgNMAxQDLwNNAxQDTANoAzADsgJqA2gD7QLPAmoD7QLAA88CMQPuAmsD0AJrAzID7wIyAxUD7wJtAxYDFQMWA24D0gJuAxkD0gJuA/ECGQOoA/ECbgMzAxgDtAKHA/ECqAM0AzMDTgPxAocD8gJPA04DtgI1A9MC8gI2A08D1QKKA/MCNQNQA/MCigM3A/QCUAOMAzgDuAL2AowDuAIaAzkD+AIcAzoD9wJRAzkDcQMbAzkDUQMcAzsDOgMcA/kCOwNRA1IDGwP5AlMDOwP5AlQDUwNVAx0DPAP5AtoCHgNVAz0DHQMeA1YDVAM+A/sCVwMeAz8DVgM/A/4CWANAAz4DdgNZA/4C/wJBA0ADdgP/AkMDWQNEAx8DQgMAA0UDQwMfA0QD4ALgAlsDAgMgA1wDwgIgAwQDXQMhA14DAwPIAmIDYQPWAwgDBgPWA2MDCAN6AyMDCQN6AwsDRgMLAyQDRgOgA30DywLnAqADywJJA6MD6QIoA7oDJgMnA+kCowMoAykDugMpAyoDSgMrA4ADSgMrAy0DggMSA4EDLAPNAi0DEwMvA+oCLgNLA7ICMAO/A2oDzwLAA78DzwJpA8ADMQNpAzEDTQMXA4QD7gJtA24DFgNPAzYDiwOLAzYD9wKLA/cCcANxAzkDGgM6A3AD9wKTAzwDUgNVAzwDkwP5Ah4DVAOUAz0DVQNXAz0DlAOVAz4DVwN1Az4DlQNYA/4CWQOZA0EDdgOZA0IDQQN3A0QDQgNFA1oDQwNFA1wDWgNEA1sD4AIgA10DXANbA3gDIQMFA18DBAMEA18DXQMiA18DBQNfAyIDeQOdA9YDBgMlAwoDngNGAyQDfAPnAqEDoAPnAg4DoQO4A0kDSAMmA2UDDgOjA0kDogN+AycDowMnA6QDEAMrA4IDgAOBA7sDLAO7Ay4DLAPhAy0DzQLhA80CSwNMA2cDTQNpA00DZwOEA2sD7gKmAzIDawMyA2wDFQNsA20DFQMXAxgDbwM0AxgDMwNOA4gDNAOJA/IChwM1A/ICiQM3A1ADxQONAzgDjAMaAzgDjQM6A48DcAM7A3IDOgOPAzoDcgNRA3EDkAORA1EDkAORA1IDUQNTA5IDOwORA5MDUgNUA5IDUwNUA64DkgPLA1UDkwNUA80DrgOUA1UDywNWA80DVAPNA1YDdANzA1cDlANXA3MDlQM/A5YDVgN2Az4DdQOXA5kDdgNDA7EDWQOZA3cDQgNcA5oDWgObA1sDRANcA9EDswNcA10D0QO0AyEDeAO0A14DIQNgA14DtAPTA2ADtAPUAwYDYAPTA9QDYAPUA50DBgPVA2IDtQNiA9UDYQNiAyMDtQPWA54DYwN7AyUDngO3A2QDnwO3A0cDZAO4A0gDRwMOA2UDoQO4A6IDSQMmA9sDZQO6A9sDJgMbBH4DowN+A6QDJwNKA38DKQNmAxADpANmAxIDEQNMAy8DvAMvAy4DvAOlA2cDTANoA2oDvgO/A74DagOEA4MDawODA6YDawNvA4QDFwNtA6cDbgOnA4YDbgOFA28DGANuA4YDqAOFAxgDNANOA6oDiANPA6oDTgNQA4oDxQPFA4wDNwOOAxoDjQOOA8gDcQOOA3EDGgPJA5EDkAM7A5IDcgPMA5QDywMyBJUDcwN0A1YDlgOvA3UDlQNYA5YDPwNZA5gDWANZA7ADmAOxA7ADWQNaA7EDQwNaA5oDsgOzA5oDXAObA3gDWwPQA3gDmwPSA10DXwOcA18DeQN5A2EDnAPWA9cDngMjA3oDtQN7A2QEJQO2A0YDfAOfAyUDZAR9A/wDfANHA9gDuAMpA38DugN/A0oDHgSAAx4ESgPcAxIDZgP9A4ADggOBAxID3APfA4IDLQO7A4ED3gPfAy0D4QO9A+EDSwO9A0sDMAO8A6UDTAP+AzADaAOmA+IDMgPiA2wDMgOEA28DwgOEA8IDgwNsA6cDbQOHA6gDwwPDA4kDhwOpAzUDiQOLA6oDTwPEAzUDqQM1A8QDigNwA6sDiwPFA4oDxANwA8cDqwPpA8YDjQONA4wD6QNwA48DxwOOA40DxgNxA8gDkAPJA5ADyANyA6wDjwOSA6wDcgOSA+4DrAPKA5EDyQPKA5MDkQOSA60D7gPLA5MDygOuA60DkgPMA/EDlANzA5QD8QPxA/MDcwPNA3QDzgPzAzIEcwOWA84DdAP3A5YDWAOXA3YDdQP3A1gDmAP4A5kDlwP4A3cDmQNaA7IDsQPQA7QDeAOcA9IDXwPTA7QDYwRhA9UDnAO1A3oD+wN6A0YD+wPXA3sDngP8A7YDfAPZA30DoAPYA0cDtwPaA6MDogMbBKMD2gN/A7kDugMdBNwDZgOAA/0DHgTdA4ID3wMuA7sDvAP+A70DMAP+A2gDvgMiBGkDZwNpBL4DvwPAAyMEvwMiBMADaQPBA4MDwgODA8EDpgPBA+IDpgPiA+MDbAPjA6cDbANvA4UDwgOGA6cD5AOGA+QD5gOoA4YD5gPnA4UDNAOoA+YDwwOIA+cDNAOIA6oD5wOpA4kDwwOLA6sDqgPFA+gD6QPpA4wDxQOPA6wDxwMHBI4DxgOOAysEyAPIAysECQTIAwkE7APsA8kDyAPvA8sDygOuA/ADrQOuAxEE8APNAxEErgP2A5cDdQMUBPgDlwOwA88DmAOwA/kDzwOxA/kDsAOyA/kDsQN3AxYERAMXBEQDFgQXBJsDRAPQA5sDFwRdA9ID0QN/BNYDnQO1A/sDigS3A58DZAR9A9kD/APZA6ADoQM5BNkDoQM6BLgD2AOiA7gDOgTbAxkEZQO6A7kD2wNlBH4DGwRlBKQDfgMdBGYDpAPdA/0DggPcA94DgQMfBLwDuwMfBLsD4AMgBOEDvQOlAyIEZwM9BL0D/gMjBGkEvwPCA/8DwQPCA4UDAATjA+QDpwPlAwAEhQPnA+UDhQPDA+YDAgQCBKkDwwMDBKoDqwOpAwIExAOrAwQEAwToA8UDxAPHAwQEqwPrAwQExwPGAwUE6gMHBMYD6gMFBMYD6QMrBI4DBwSsA+sDxwOsA+0D6wOsAwsE7QPJA+wDLgTuAwsErAMuBA0EyQMNBMoDyQMOBMoDDQTuA60DMATvA8oDDgTwAzAErQPLA+8DEATMA8sDEAQQBPEDzAPNA/IDEQQSBM0DzgOVAzIEeASvA5UDeAT0A3UDrwP1A5YD9wP0A/YDdQMUBJcD9gM1BHcD+AOzA9EDGATSAxgE0QOIBLQD0AOIBGMEtAOcA9UD+gN/BJ0D1AOKBDgEtQN/BNcD1gO2A/sDRgOABLcDZAT8A6IEtgOBBNgDtwOBBDoE2ANlAxkEoQMcBKQDZQQeBDsEfwM8BNwDHQS7A94D4ANoBCMEwANoBMADIgTBA/8D4gP/AyQE4gPiAyQE4wPCAwAE/wMkBEME4wPkA+MDQwTkA0MERAREBCYE5gPkA0QE5gMBBOUD5wMmBEgE5gPmA0gEAgSqAwME5wMBBOcDAwRMBMQDAgRMBOgDxAMFBOkDKAQoBOkD6AMIBAQE6wMGBAcE6gMGBCsEBwQIBOsD7QMJBCsECgQKBC0ECQQtBOwDCQTsAy0ELgQLBO4DDAQMBO4DWgRaBO4DMAQPBO8DDgTvAw8EEATwAzEEMAR3BPIDzQPxA5cE8wMSBHcEzQOXBDIE8wOWAxMEzgP0A68DeAT1AxMElgMVBPUD9wMVBPcDmAPPAxUEmAM1BBYEdwOyA2EE+QOaA2EEsgM2BGEEmgOzAzcEmgN9BNADFwQYBDcEswN9BIgE0AP6AxgEnAOcAxgE0gN/BNQD0wPVA7UDOASfBIsE1wPXA4sEewOLBGQEewOiBLQEtgONBIEEtwPaA6ID0QS5AxoE2wN/AzsEuQOkAxwEHQTfA6QE3QNmBN8D4QMgBGYE4QOQBLwDHwQhBCAEvQMhBL0DPQSlA7wDkARnBCIEpQORBCMEaAQlBP8DAAT/AyUEJARBBEMEJAQABD8EJQQ/BAAE5QM/BOUDJwQnBOUDAQREBEgEJgRHBAIESAROBAMEBARHBEwEAgRMBCgE6ANOBAQECARPBAUEKARSBAYEKQQpBAYE6gMpBOoDTwRPBOoDBQRQBAgELAQGBCoEKwTtAywECAQqBAoEKwRUBAoEKgQLBC8E7QMsBO0DLwQtBAoEVAQtBFcELgRXBA0ELgQLBAwELwRXBFsEDQRbBA4EDQQPBA4EWwQwBDEEWgQPBF4EEAQRBDEE8AMRBPIDMQReBHYEEATxAxAEdgQyBJcEMwQzBHgEMgT2A/QDegQ0BBQE9gPPA3sEFQTPA2AEewT5A2AEzwOZBDUE+ANhBGAE+QOaAzcENgR9BBcEFgT6A9UDOAR/BJ4EnwR/BJ8E1wPPBPsDoQT7A7YDoQSNBLcDgAShAxkEOQTRBKIDOgTzBBsE2gPdA6QE/QO6BNwDPATeA9wDugRmBKQE3wOlA5AEZwSnBP4DvgNpBKcEvgM+BGgEIgSRBGkEIwRABCQEJQRABEEEJARABCUEPwRCBEMEQQRBBGoEQgRCBEQEQwRCBEUERAQ/BCcERgRFBEgERAQnBEkERgRFBEcESAQBBEkEJwQDBE4EAQQBBE4ESQROBEoESQRLBEwERwRKBE4EcARLBE0EKARLBCgETAQpBE8ETQRNBE8EKARQBE4ECARwBE4EUARwBFAEUQRRBFIEKQRQBFMEUQRQBCwEUwRRBCoEUgRRBFMEKgRSBCoEBgQsBFYEUwRTBFQEKgQvBFYELARTBFYEcQRTBHEEVARXBC0EVARUBFUEVwRYBFYEWQQvBFkEVgQvBAwEWQRVBFsEVwRVBFgEWwRaBFwEDAQMBFwEWQRYBFkEcgRyBFkEXARYBHMEWwRcBFoEdQRzBA8EWwRdBFoEMQR0BA8EcwQPBHQEXgTyA18EMQR2BJcE8QMTBBIEzgP0A3gEeQQ0BPYDegSZBPgDFASaBBYENQQ2BHwEYQQYBH4ENwQYBGIEfgT6A2IEGASdBNMDYwSdBH8E0wOKBPsDzwT8A9kDogTZAzkEjgQiBdEEOgTbAxoEGQQbBPMEZQQ7BNIEuQMdBBwEJQWCBDsEHgSCBB4E/QNnBD4EIgSnBD0E/gNqBEAEPwRABGoEQQRrBEUEQgQ/BEYEagRqBGwEQgRCBGwEawRGBG0EagRqBG0EbARJBEoERgRGBEoEbQRsBG0EbgRsBG4EawRrBEcERQRrBG4ERwRKBG8EbQRtBG8EbgRuBEsERwRvBE0EbgRuBE0ESwRKBHAEbwRvBCkETQRRBG8EcARvBFEEKQRxBFUEVARYBHEEVgRxBFgEVQRyBHMEWARcBHUEcgRyBHUEgwRyBIMEcwRdBHUEWgR0BHMEgwR0BIUEXgQxBF8EXQSFBHYEXgRfBPIDdwSuBDMElwR6BPQDeQQVBMoE9QM3BHwENgSaBH0EFgRjBIgE7QTtBJ0EYwSKBB8FOASLBIwEZAS2A7QEoQSMBIAEZATZA44EogTxBIEEjQQiBToEgQQZBLUEOQS5A6MEGgSPBBwEZQSkBPUE/QO6BOAD3gNmBCAE0wQhBNMEIARnBL0EPgSnBLwEPQSoBKcEaQSRBKgEaQSGBHUEXQR1BIYEhAR1BIQEgwSEBIUEdASDBIQEdARdBF8EhgR2BK0ElwR3BBIExwQzBJgEeAQSBBMEyASYBHkEeAT1A68EEwQVBHsEygTsBBQENAQbBZoENQSbBO0EiAScBGIE+gOJBJwE+gP6AzgEiQSdBJ4EfwRDBY0EgAQaBLYEGQTSBKMEuQMlBRwEjwSCBPQEOwQlBTwEHQT1BIIE/QO6BDwEuQRJBaQEZgSQBB8E4AOUBIQEhgSSBIQElASGBJMElASEBJIEhQSSBJUEhQRfBJMEhgSWBJMEXwSFBK0EdgSVBK0EhQR3BJYEXwR3BMcElgQTBK8EyAR5BMkEegRgBIcEewRhBLAEYASxBDUEmQR9BJoEzATNBIgEfQSbBIgEzQR+BGIENwSJBDgEHwWKBM8EoASfBLIEiwQ5BLUEjgTxBCIFgQQjBdEEIgUjBdoD0QTzBNoDIwW3BI8EZQS5BDwEJQVmBNMESQWQBOADpQQ9BLsEIQSmBGgEPgQ+BL0EpgSUBKoEqQSUBKkEkgSrBJIEqQSqBJMErASTBKoElASVBJIEqwSTBJYErAQVBa0ElQStBBcFlwSuBJcEFwXIBMcEEgSuBJgEMwT1A8oE6wQ0BHoEyQTsBJkEFAQbBTUEsQQbBcwEmgQ3BM4EfATNBH0EzARiBM4ENwQeBZ0E7QSgBB8FigSyBIwEiwShBLQEQQVDBfEEjQS1BBkEtgRlBPMEtwRJBfUEpAS7BNMEIQS7BPYE0wS8BLsEPQSmBPcEaASRBGgE9wS/BNUE/QS+BNUEvwS+BL8EwgTCBL8EwATbBMIEwATDBMEEvgTDBL4EwgTEBMMEwgTEBMIE3ATcBMIE2wTdBMMExASpBOgExQSqBOgEqQTFBOkEqQSpBOkEqwSqBKwE6ASrBBUFlQSsBJYExgSYBBkFeQT1A+sErwQZBckEeQR7BIcEygTJBOwENARgBMsEhwSxBJkE7ARgBLAEywRhBHwEsAR8BM4EOwUeBT4FnQSdBD4FngQ+BbIEngSfBJ4EsgSyBLMEjATPBKEEQQW0BO8EQQUgBYAEjAQgBUMFgASiBNAEtAQ7BPQE0gT1BEYFggQnBeADugQnBaUE4ANnBJAEKAX3BKgEkQQpBf0E+wT8BNQE1QTVBNQE+wTVBPsE/QTXBPwE1QS/BP0E1gTXBNUEvgS/BNYEwATBBNcEvgTYBMAE1gTaBNkE1wTaBNcEwQTbBMAE2ATDBNoEwQQEBdoEwwTcBNsEAgXbBNgEAgXdBAQFwwTeBMQE3ATeBNwEAgXdBMQE3wTfBMQEBgUGBcQE3gQJBQQF3QTfBAYFBQUKBQkF3QTdBN8ECgUOBeAE4gTjBOIE4QTjBOEEDwXlBA4F4gTkBOUE4gTkBOIE4wTmBOQE4wTjBA8FEQUSBeYE4wTFBOUE5ATFBOQE5gToBOUExQTFBOYE6QTpBOYEEgXoBBQF5wTpBBIFEwWsBBQF6ATpBBMFqwQVBasEEwU3BcYElgQVBV8FrQSWBMcENwVgBRcFrQTHBMgE6gQYBRkFmAQ5BbEE7AQ7BbAEfASDBc0EzARiBB0FzgScBB0FYgSbBM0E7QS0BNAE7wSOBPAEogQhBSIF8QS2BPIEtQRpBfMEIwUaBGoFtgQaBKMEagW4BCUFjwRGBfQEggRGBfUERwVIBfUESQWQBKUEKAW8BIwFuwRKBbwEpwRKBacEqAT4BPkE1ATUBPkE+wT8BPoE1ATUBPoE+AT9BCkFKgXWBP0EKgXWBCoF/wT+BPwE1wQrBdYE/wTXBNkE/gQrBdgE1gQrBQAF2ATZBAMFAQXaBAMF2QRUBdgEAAUEBQMF2gTYBFQFAgUCBS4F3gQEBQgFAwUGBd4ELgUJBQgFBAXfBAcFCgUHBd8EBQXgBAgFCQUMBQgF4ATgBAkFCgXgBAoFCwULBQoFBwXiBOAECwXiBAsF4QThBAsFDQUQBeAEDgUQBQwF4AQNBQ8F4QQPBQ0FMgXlBBAFDgUPBTIFEQXlBDUFEAURBRIF4wToBOcE5QTlBOcENQUSBREFEwWsBBYFFAXGBBYFrAQTBV0FFQVgBa0EXwVhBTcFxwQYBa4EmAWYBK4EGAXqBMgErwTKBDgF6wSHBDgFygSwBDoFywSCBRsFsQSDBTwFzQQdBRwFzgScBD0FHQWJBD0FnASJBB8FhwVABbIEPgXPBEEFuAWzBO4EjAQgBYwE7gTQBEIF7wSiBPAE0AS1BIkFjgRoBSIFIQXzBEUFtwTSBGsFowT0BCQF0gS5BCUFogW5BCYFugQnBboEJgVsBUgFSQW9BGcEKAX4BEsF+QRMBfoEcQX6BEwF+ARLBfsE+QT7BEsFKQX8BP4EcQX8BHEF+gQqBSkFTgX/BCoFUAXZBCwF/gRQBSsF/wTZBAEFLAUrBVAFcwUrBXMFAAUDBS0FAQUABXMFVAVUBS8FAgUvBS4FAgUIBVcFAwUFBQYFMAUwBQYFLgV5BQcFBQUFBTAFeQUxBQcFeQUMBVcFCAUxBQsFBwULBTEFDQUNBTEFWQUQBTMFDAVZBTIFDQUyBVkFWgUQBTQFMwU1BTQFEAVbBREFMgUyBVoFWwU0BTUFNgU2BTUF5wQUBTYF5wRbBRMFEQVcBTYFFAVbBV0FEwVcBRQFFgVfBRUFXQVhBccE6gSuBBcFmAWvBOsEYwUZBcsFyQSBBckEywWBBewEyQSCBbEEOQWwBGQFOgWDBRsFggWwBDsFZAWDBcwEGwXOBBwFOwWFBc0EPAWFBe0EzQSGBe0EhQWJBIcFPQXtBIYFHgU+BR4FiAUfBaAEPwWyBEAFnwWgBM8EuAWzBLIEnwVDBUQF8QSJBfAEjgRoBSMFIgXyBLYEagVoBWkFIwVpBUUF8wRrBboFowRFBbsFtwRrBdIEJAW3BLgEjwS4BKIFJQVIBUcF9QT2BEkF0wSMBfYEuwSkBYwFvAS9BCgFbgWmBI4F9wSoBNgFSgXYBagE9wRMBW8F+AT4BG8FSwVLBXAFKQVxBU0FTAUpBXAFTgX+BE8FcQVOBacFKgVQBSoFpwVSBU8FLAVPBf4ELAVTBVIFLAVTBSwFAQVQBVEFcwUBBS0FUwVzBXQFVAV2BS8FVAV0BXYFVAUtBQMFVwVVBS4FLwUwBVUFVgVVBTAFLgV5BTAFVgV6BTEFeQUMBVgFVwWUBTEFegWUBVkFMQUzBVgFDAVZBXwFWgVeBVwFFgVfBV0FrgVeBRYFxgQ3BV4FxgSYBRcFYAWYBWIFGAXqBK8EYwUZBRgFywWHBBoFOAWBBTkF7ATLBBoFhwQcBYQFOwUfBT8FhwU/BaAEZQWgBLgFZQXvBEIFQQXwBGYF0AREBSEF8QS1BNIFiQVnBWgFIQW7BUUFaQWjBLoFagUkBfQEigVHBb0FRgW5BIsFJgUnBSYF1QUnBdUFowVJBfYEbAVtBSgFpQS9BI0FpgS9BG4FjQVKBaQFvASNBY4FpgTYBfcEjgVvBdkFSwVMBU0FbwVyBU4FcAWnBU4FcgVSBZEFTwWnBVEFUAVRBZIFcwUtBXUFUwVzBZIFdAV1BS0FdwV2BakFLwUtBXgFdwUtBVcFeAVVBS8FqQV5BVYFegV4BVcFWAV8BVkFlAV7BVgFfQUzBX0FWAVaBXwFlgU0BX0FMwV+BVsFlgWWBVsFWgV9BTYFXAU0BTYFfQWuBVsFfgWuBV0FWwV/BV8FrgVgBV8FfwWXBV4FNwWwBWAFfwVhBZcFNwWwBZgFYAVhBeoEYwXrBJkFYwWABcsFGAXrBJoFmQU4BZoF6wQaBcwFOAX/BTkFgQXLBLIFGgU6BbIFywSDBbQFPAUcBR0FnAWGBYgFHgU+BYgFzgU+Bc4FQAWfBbcFswS3Be4EswRBBUIFuAWJBaAF8ARnBSEFRAVFBmgFZwXyBNIFtQTTBWkFaAVrBSQFoQW3BNQFuARGBYoF9ARGBb0FigWiBYsFuQSLBdUFJgVIBdYFRwWjBaUEJwUOBvYEjAVNBaUFbwVvBaUF2QXZBaYFSwVLBaYFcAWmBXIFcAWPBXEFkAVNBXEFjwVPBZAFcQXcBacFcgWRBZAFTwXCBVEFpwVSBagFkQVTBagFUgV1BagFUwXCBZIFUQWSBXYFdAXFBVUFqQXEBVYFVQXEBVUFxQWTBXoFVgVYBawFeAWTBZQFegV7BawFWAV8BZQFqwWVBZYFfAVeBcgFXAXKBRgFYgWABRgFygU4BcwFmgWbBTkF/wWbBYIFOQVkBbIFOgWbBYMFggWzBWQFOwWEBbMFOwU8BbQFAQYBBoUFPAWFBQEGAgadBYUFAgadBYYFhQWHBZ4FPQU/BZ4FhwW4Bc8FZQXuBLcF6wXrBSAF7gRCBdAEZgXRBUMFIAXuBWcFRAXSBaAFiQVqBbkF8gS6BWsFoQXUBbcEuwW8BbgE1AW8BaIFuARHBdYFvQXWBUgFvgW+BUgFbAWlBKMFbQUoBW0FbgWkBb8FjAXABaQFSgXYBcAFSgWPBfEFTQXxBaUFTQWmBdsFcgVyBdsF3AWQBZEFwQUYBpIFwgXzBZIFGAZ3Bd4FdQWSBRsGdgWpBXYFGwbFBakFwwV3BXgFqgWqBXgFrAXEBZMFVgWrBZQFkwV7BeAFrAX2BXwFqwV9BeAFewV8BfYFlQV9Ba0F4AWVBX4FlgXHBX4FlQVcBa0FfQXIBa0FXAXHBa4FfgWvBcgFXgWXBa8FXgWZBZcFYQVjBZkFYQWABcoF/AWaBfsFmQWBBcsF/wUaBbEFzAWyBbEFGgXkBYMFmwXkBbQFgwUcBZwFhAUdBecFnAU9BecFHQU9BQcG5wWeBQcGPQUGBoYFnQWGBQYGiAVlBc8FtgXPBbgF0AVCBewFuAVEBUMF0QXwBKAFZgXTBbsFaQVqBboFuQW+BWwF9gRtBaMF7wX2BA4GvgWMBb8FDgbXBW4FbQUPBr8FpAXZBdoFpgUUBvEFjwXBBRQGkAWPBZAFFAbdBcEFkQWnBdwF8gXyBcIFpwV1Bd4FqAUbBpIF8wV3BfQF3gX0BXcFqgXDBakFGwatBcYF4AUfBq4FxwUfBn8FrgXJBZcFmQWYBcoFYgX8BcsFgAX9Bf8FywVkBbMFsgXNBeQFmwW0BeQFAQa1BbMFhAWEBeUFtQWEBZwF5QXqBZ4FPwUGBs4FiAU/BWUF6gVlBbYF6gXOBSoGQAVABSoGnwVmBewFQgUgBesF0QW5BdIF8gTTBWgFRQahBSQFDAaKBQwGJAWiBbwFLgYuBosFogWLBS8G1QWjBdUFDQbvBaMFDQZuBdcF8AXwBY0FbgVNBsAF2AVNBtgFjgVzBqUF8QVOBtkFpQUSBtsFpgWRBagF3QX0BaoF9QWqBawF9QXEBd8FkwWsBeAF9QXfBasFkwUcBvYFqwXGBfcF4AXhBZUF9gXiBcYFrQWVBeEF+AXIBeIFrQX4BccFlQXIBa8F4gUfBscF+AX5BX8FHwaXBckFrwX5BbAFfwWYBbAF+gX6BcoFmAWZBfsFyQX9BcsF/AXMBf4FmgXNBZsF/wWxBbIF4wWyBbMF4wXmBQIGAQacBecF5QXoBecFBwadBQUGBgYGBggGzgW4BewF0AW3BUEG6wVmBe0F7AVmBaAF7QXRBe4FRAVFBmcF7gVtBtIFuQUsBroFoQULBtQFuwULBm4G1AWKBb0FSAa+BTAG1gXvBdcFbQXABQ8GpAVKBhAGjQWNBfAFSgZNBo4FEAYQBo4FjQUzBtoF2QXaBRIGpgXcBdsFFQYVBvIF3AVQBsIF8gUXBt0FqAWoBRkGFwY1BhgGwgXeBRkGqAX0BRkG3gXDBTYGxQUcBqsF3wXgBfcF9QX3BcYF4gWvBckFIAb5BfoFsAUgBskF+wWaBf4F+wWxBf4FzAXNBf8FPAbjBSQGsQXjBSUGJAazBT0G4wXNBQAG5AUABgEG5AWzBbUFPQYnBgIG5gXoBQMG5wUCBgQGnQUHBigG6AUFBp0FBAbqBekFngUIBioGzgXPBQkGtgUqBkAGnwUJBs8F0AVABkEGnwVBBrcFnwXsBe0FQwbRBesFjgbuBdEFRAbSBSsGoAUKBtMFRQa6BSwGuQVtBrkFLAYLBrsF0wW8BdQFbgaKBUgGDAYuBi8GiwVwBkgGvQW9BdYFcAbWBTAGcAZxBr4FDgbvBZQG1wVzBk4GpQVOBjMG2QUzBhEG2gURBhIG2gUUBhMG8QUWBhQGwQU0BvIFFQYWBsEF3QXdBRcGFgY1BsIFUAbzBRgGdgZRBvMFdgYZBvQFGgYbBvMFUQb1BRoG9AXDBRsGeAY2BsQFxQU2BlIGxAXfBcQFUgb3BR0G9QVUBvYFHAY5BvYFVAY5BuEF9gXiBTsG9wU5Bh4G4QUeBvgF4QWvBTsG4gUfBvgFHgYgBjsGrwX7Bf4FIQZaBvwFygX8BVoGIgYiBv0F/AWxBSMG/gU8Bv0FIgb/Bf0FPAYjBrEFJAY9BrUF5QUABuYFAQbnBSYG5QXnBQMGJgYnBgQGAgYFBgQGZAZkBj8GBQY/BgYGBQaeBSkGBwaeBekFKQY/BmcGBgZnBggGBgbpBeoFtgXSBkAGKgYJBmoGtgVBBkIG6wVEBtEFjgagBSsG7QXuBUQGtQa1BkUG7gVGBisG0gXTBZAGCwahBS0GLAahBQwGLQYuBrwFbgZIBkcGDAYuBm8GLwYvBg0G1QVxBjAGvgXvBQ0GlAYxBnEGDga/BTEGDgYPBjIGvwVKBvAF1wXABTIGDwZMBhAGSgYTBnMG8QUSBnQG2wUUBhYGEwZ0BhUG2wUYBjUGdgYbBlEGeAYaBvUFNwbfBVIGUwb1BTgGNwZTBhwG3wVTBlQGHAb1BR0GOAb3BToGHQY7BjoG9wVYBh8GHgZYBvkFHwb5BVgG+gUhBiAG+wXKBfoFWgb+BVsGIQb+BSMGWwYiBlwGPAZeBs0FPAbjBT0GJQY9Bl8GJQZeBgAGzQUmBj0G5QUABmAG5gUDBmEGJgYDBj4GYQYnBoYGBAaGBmMGBAboBT4GAwZkBgQGYwZkBosGPwYHBikGKAbSBioGCAbQBewFtAbsBUMGtAbrBUIGjgZrBrUGRAZtBkYG0gW1BgoGRQbXBgoGtQZtBmwGRgaQBtMFCgYvBm8GSQYvBkkGDQYxBnIGcQa/BTIGMQZLBjIGwAVLBsAFTQZMBk0GEAaZBnQGEgYWBpoGEwYXBk8GFgY0BlAG8gUZBncGFwZ2BjUGUAYZBhoGdwZ4BnoGwwU2BsMFegagBlIGNgYdBlUGOAZWBjkGVAY6BlUGHQZWBh4GOQY7BlcGOgZ8Bh4GVgY7Bn0GVwZYBh4GfAYgBn0GOwYhBn0GIAb6BVgGWQb6BVkGWgYiBloGfgZbBiMGfwYkBn8GIwZdBjwGXAZeBjwGggaDBiQGJQaDBiUGXwZeBmAGAAZgBicG5gWHBiYGYQauBmMGhgY+BugFYgboBWUGYgYoBmUG6AUpBmUGKAZmBj8GiwbpBbIGKQY/BmYGZwYIBmcG0gbpBbYFaAZpBkEGQAbQBbQGCQYrBvwGQwbtBSsGQwaOBtUGRAYrBkYGjwb/BmwGbQYtBpEGLAaQBm4GCwYMBkcGLQZuBpIGLgbaBpMGMAZxBtoGMAZJBpQGDQbXBbkGSga5BtcFlAZMBkoGlQaWBksGTQZzBrwGTgZOBpcGMwaXBhEGMwYRBpkGEgYVBnQGnAaaBhYGTwY0BhUGnAYXBnUGTwacBlAGNAZ1BhcGdwY3BnkGGgZ5BjcGOAagBqEGUgagBjYGegZTBqEGwQZTBlIGoQZTBsEGewZ7BlQGUwZUBnsGVgY6BlcGogajBnwGVgZ9BiEGWwapBlsGfwZ+BlwGIgaDBn8GJAaCBjwGXQaCBqsGXgZgBl4GqwY9BiYGXwYmBocGhQaGBicGYAaGBmAGrAY+BokGYQauBoYGiAY+BmIGiQauBooGYwaKBrAGYwZjBrAGZAZkBrAGiwZmBrMGZwbpBWgGsgZnBtAG0ga2BYwGaAa2BWoGjAYJBo0Gaga0Bo0GCQZCBtUGjga0BkMG/AbVBmsGRAZGBmwGjwaQBgoG1wYsBpEGbQa2BpIGbgaSBm8GLgZIBnAGRwYwBpMGcAa4BpQGSQZyBtoGcQbcBjEGMgaVBkoGuQbdBjIGSwaWBk0GTAaYBrwGcwa8BpcGTgYTBpgGcwaXBpkGEQaYBhMGmgZ0BpkGmwabBpwGdAZQBpwGnQa+BlAGnQa+BnYGUAZ3Bp4GdQa/BnYGvga/BlEGdgYaBp4GdwZRBr8GnwYaBnkGngZ4BlEGnwY4BsAGeQaiBsAGVQbABjgGVQbCBsMGewbDBlYGewY6BqIGVQbDBqMGVgZXBqQGogajBsYGfAbGBlgGfAZYBsYGpQakBlcGpwZ9BqcGVwZYBqUGWQZZBqUGpgZbBqkGfQZ9BqkGpwamBloGWQaoBn4GWgaoBloGpgaqBn4GqAZ/BoAGqQaqBlwGfgbJBlwGqgaABn8GgQbJBl0GXAaDBoEGfwZdBskGggaEBoEGgwbKBoEGhAZfBoQGgwZfBoUGhAasBmAGqwYmBoUGXwaHBq0GhQbMBoYGrAZhBq0GhwaIBoYGzAaKBq4GzgZlBq8GYgb1BosGsAYpBrEGZQb1BmYGiwbPBmYG9QayBvYGKQYpBvYGsQZmBs8GswazBtAGZwbSBmkGQAZBBmkG0wbTBkIGQQb9BrUGawa1BtYG1wbWBpAG1waRBv8GbQYuB5AG1gbYBpEGLQa2Bm4GkAbYBi0GtwZHBrcGLQZvBpIGMAeTBjEHcAZvBjAHSQaUBroGuQbcBjIG3QaVBt4GTAbdBksGAQcBB0sGlgY2B5YGTAaaBt8GmAaYBt8GuwacBpsGBgdPBr0GmgacBgYHnQZ1Br0GTwa9BnUG4AZ1Bp4G4AYLB+MGeAZ4Bp8GCwd6BngG4wbjBqAGegahBg0H5QahBqAGDQflBsEGoQbCBnsGwQblBsIGwQbEBsAGogbDBsIG5wbpBqMGwwbFBqIGpAbpBsYGowbrBqgGpgbHBqkGgAbIBscGgAaABoEGyAbuBoEGygbvBoIGyQbvBqsGggbvBqwGqwbKBoQGhQYiB6wG7waFBssGygaFBq0GywbMBqwGIgdhBvIGrQbNBogGzAaJBvIGYQbOBq4GiAbOBogGzQZiBvQGiQaKBrEHsAayBiwH9gbPBvgGswbRBrIGaAayBtEGLAf4Bl8HswZfB/kGswb5BtAGswZqBmIHjAbSBmEHaQaNBmIHagbUBo0GtAZCBmMH1Qb8Bi0HtAYtB9QGtAaPBogHKwYrBogH/Ab9BtYGtQZmB/8GkQYuB7YGkAZHBtkGtwZHBnAG2QbZBnAGMQdpB0kGMAfaBjIHkwbbBtoGcga4BmoHMwdyBjEG2wYzB5QGuAYzB7oGlAZrB5UGuQY2BwEHlgY2B0wG3gY4B5cGvAaYBrsGvAa8BrsGBAe8BgQHOAc4BwMHlwaXBgMHmQaZBgMHmwabBgMHBgeaBr0G3wadBgYHCAcHB70G4AYIB74GnQbhBuAGngYJB74GCAcJB78GvgbhBp4G4ga/BgkHnwYJBwsHnwZ5BuIGngbABuIGeQbkBuIGwAagBuMGDAcNB6AGDAfkBsAGxAbkBsQG5gYOB8IG5QYOB+cGwgbmBsQG6AYSB8MG5wbFBsQGogbEBsUG6AYSB+kGwwbpBuoGxgakBhgHxQbqBusGxgalBsYG6wanBhgHpAbrBqYGpQapBuwGpwYaB6gG6wbHBuwGqQYaB6oGqAbtBqoGGgftBh8HqgYfB8kGqgaBBu4GyAbvBskGHwfKBssGUwdTB8sG8AbLBvEG8AYjB8wGIgcjBycHzAatBvEGywbxBq0G8gbNBswGJweJBigH8gbzBs4GzQavBvQGYgZlBrEGrwaxB/UGsAb1Bl0Hzwb3Bs8GXQfPBvcG+AbRBmgGjAb7BtIG0AbSBvsGYQdhB9MGaQZCBtMGYwdlB9UGYwfVBmUH/Qb9BmsG1QZsBv4GjwaKB9YG/QZsBv8G/gaLBy4H1gZoB5EG2Aa2Bi4HLweSBrYGAAeSBgAHMAeTBjIHMQdqB7gGaQe4BkkGaQc0B9sGMQY0BzEG3AZrB7kGugbcBt0GNQfeBpUGawc1B90GAQdsBwEHNgc4BwQHNwcFBzgHAgcDBzgHBQffBjkHuwa7BjkHBAc7BzkH3wZwBwYHAwc7B98GvQY7B70GBwcIBwYHcAcHB+AG4QY+BwkHCAcKBwsHCQdAB+MGCgcKB+MGCwdCB+IG5AYMB+MGQAdEBw4HDQcNBw4H5QbmBg8HQwcPBxAHQwdDBxAHRAdEB+cGDgdEBxAH5wYPB+YG6AYPBxEHEAcSB+cGEAcQBxEHEgcPBxQHEQfoBhQHDwfFBhQH6AYRBxUHEgcUBxMHEQcRBxMHFQcSBxUH6gYSB+oG6QYYBxYHxQbFBhYHFAcUB0cHEwcVB+sG6gZHB0UHEwcTB0UHFQcWB0cHFAcXB+sGFQcVB0UHFwfsBhkHpwYZBxgHpwYXBxoH6wYaBxcHSgfsBhsHGQfHBhsH7AbHBh4HGwccBxoHSgccB+0GGgfIBh4HxwbIBu4GHgfuBiAHHgftBiEHHwchB+8GHwfuBsoGIAfKBlMHIAdPByIHIQchByIH7wZXByMHTwdPByMHIgdXByYHIwclB/AGJAclB1MH8AbxBiQH8AYnByYHfQcnByMHJgfyBigH8QYnB30HKQcpB80GJwfzBs0GKQeJBlsHKAeJBvQGWwexB4oGzgaAB/UGsQf1BoAHgQeBB10H9QaxBvYGggcqB/YGLAcrB/gG9wYrB18H+AbRBvoGLAfRBowG+gb5BvsG0AbUBmIHjQZhB6QH0wbTBqQHYweIBy0H/Ab+BogHjwb/BokH/gaLB9YGigdoB2YHkQa3BmgH2AYvBwAHtgapB7cG2QaOB2oHaQfaBtsGMgc0B5AH2wbcBjUHNAcBB5IHNQdsB5IHAQeRBzYH3gY3BwQHOQc3BwIHOAc6BwMHBQc6B3AHAwcHBzwHOwdwBz0HCAfhBjwHBwfhBj8HPAc+BwgHPQc+B3YHCgcKBwkHPgfiBj8H4QY/B+IGQgdABwoHdgdBBwwHQAfmBkIH5AZEB3gHQwdBBw0HDAd4Bw0HQQd4B0QHDQdCB+YGQwcZBxYHGAdIBxYHGQdHB0YHRQdIB0YHFgcWB0YHRwdFB0oHFwdFB0kHSgdJB0UHRgcbB0sHGQcZB0sHSAdJB0wHSgdLBxsHHgdLB00HeQdLBx0HTQdMBxwHSgcdB0sHHgdMB00HTgdOBxwHTAdNB1IHTgdOB08HHAdPB+0GHAcdB1AHTQdNB1AHUgdOB1IHTwdPByEH7QYdBx4HIAcdByAHUAdQB1EHUgcgB1QHUAcgB1MHVAdSB1cHTwdQB1QHUQdRB1cHUgdUB1UHUQdRB1UHVwdUByUHVgdUB1MHJQdUB1YHVQckB1gHJQclB1gHVgdVB1kHVwdXB1kHJgdaB1gHJAfxBloHJAcmB1kHfQcoB1oH8QZ9B5wHKQecB/MGKQevBvkH9AaxBlwHrwaxBoIHXAf2Bl4HggddB54H9wb2BioHXgcrB54Hgwf3Bp4HKweEByoHLAf6BmAHLAcsB2AHhAcrB6IHXwdfB6IH+Qa0B/sG+QaMBocH+gZiB4cHjAbUBqUHYgeIB2QHLQf9BmUHuAf+BokHiAe4B4oH/Qb/BmYHiQdnB2YHaAe3BqkHaAeNBwAHLwfLBzAHAAdpBzAHywesB7oGMweRB94GawdtBzcHOQdtBwIHNweTBwUHAgeTBwIHbQeTBzoHBQdvBzkHOwc5B28HbQeTB24HOgc7B3EHbwduB3AHOgc8B3EHOwduBz0HcAc8B3MHcQduB3IHPQc8Bz8Hcwc9B3IHPgc/B3QHcwd1B3YHcgd2Bz4HcgdCB3QHPwd0B0IHdwd1B3gHQQd1B0EHQAd1B0AHdgd3B0MHeAd3B0IHQwd5B0YHSAdGB3kHSQd5B0gHSwd5B0wHSQd5B00HTAeYB1YHewdVB5gHegdWB5gHVQdYB3sHVgd6B1kHVQdaB3sHWAd6B3wHWQdZB34HfQdZB3wHfgd/B1oHKAd9B34HnAdbB38HKAewB84G8waxB84GsAddB4EHngcqB4QHnweEB4UHnweGB4MHwgeGBysHgweEB2AHhQeiBysHhgdgB/oGxgeiB8UH+Qa2B4cHYgfUBi0HpQdjB6QHZQcuB4wHLweNBy8HjAeqB6kH2QYAB40HywcxB6oH2QYyB6oHMQfLB44HaQerB6oHMgfbBqsHMgesB2oHjgfOB48H2waPB6sH2waQB84H2wasBzMHageQBzQHrQdrB7oGzwetBzQHNQdsBzYHvwe/BzYHkQeTB20HbwdvB5QHkweTB5QHlgeTB5YHbgdxB3MHbwdvB3MHlAeWB3IHbgdzB5UHlAeVB5cHlAeUB5cHlgeXB3UHlgd1B3IHlgd3B3MHdAdzB3cHlQeXB5UHdQeVB3gHdQeVB3cHeAeYB3sHmQeYB68HegevB5oHegdaB5sHmQd7B1oHmQd6B5oHfAd/B5sHWgfzBpwHsAedB1wHggeCB14HnQefB14HKgfCB4MHngefB4UHoAeFB8IHsweFB4YHwgejB4UHYAeFB6MHoQeFB6EHhgeiB4YHoQejB2AHxgehB6MHwwehB8MHogfFB6IHwwfGB/oGhwfFB7QH+Qa1B2EH+wa0B7UH+wZiB6UHtgdhB7UHpActB6cHpQelB6cH3AemB2UHpAemB7gHZQdkB6cHLQeIB7kHZAe5B4gHiQfIB4oHuAeoB4oHyAdmB2cHiQeoB4sHige6B4sHqAe6By4HiwdnB2gHuwe6B4wHLge6B8oHjAe8B7sHaAe8B2gHqQfiB44HyweQB60HzgfPB7oGrAeRB2sHzwetBzUHkgeuB5IHbAeuB2wHvwf2B68HmAeZB8AHmAf2B5oHrweaB/gHfAd8B/gHfgfUB7AHnAevBvoH+QeBB4AHwQdeB7IHnQfBB0EIngeeB4EHwQefB7IHXgeeB0EIwgegB4UHswfEB6MHxgejB8QHwwfXB8UHwwelB9sHtge1B8cHpAfHB6YHpAenB7cH3AfqB7gHpgdkB7kHpweJB98HuQe6B6gHyQfhB40HjAfhB8sHjQe9B6kHqgerB8wHqgerB80HzAfkB6wH4gfiB6wHjgfOB60HvgfQB5EHzwetB5IH0QfRB5IHrge/B5EH0AeYB8AH0gfSB/YHmAfTB5oH9gfTB/gHmgfUB34H+Ad+B9QHnAcGCLEHsAeyBxsInQcbCPsHnQefB9YHsgegB9YHnwfCB+YHoAfmB8IHQQigB7MHwgfDB8QH5wfDB+cH1we2B8YHhwfbB8YHtgfFB9kHtAfZB7UHtAe1B9kHxwfcB9sHpQe3B6cHuQfqB94HuAfeB8gHuAfsB6gHyAeJB+AH3wdnB+AHiQfJB6gH7Ae7B+AHZwfJB8oHugfKB+EHjAepB70HvAfuB8sH4QfMB70HqgePB80HqwfkB88HrAe+B/EHzgfQB88H8Ae+B60H0Qf2B9IH9QebB/cHmQebB38HGQiAB7EHBgjVB8EHgAdfCNYHoAdfCKAH5gfoB8QHxgfYB8UH1wfZB8UH2Af8B8YH2wfaB8cH2QfbB9wH6QfqB6YHxwe3B7kH3QffB/8HuQfsB8gH3gcACMkH7AftB8oHyQcCCLsHvAfhB8oH7Qe8B70HAgjuB+IHywfNB48H7wfjB+QH4gfOB+8HjwfxB+8HzgfwB88H5AfxB74H5QfzB9AH8AflB74H0QflB9EH8gfyB9EHrgfyB64H8wfzB64HvwfzB78H0AfAB5kHPwgZCPcHmwdbBy8IfwcGCLAHGghcB50HMQgHCOYHQQjnB8QH6AcKCNcH5wfoB8YH/Af8BwgI6Af8B9sH6QfYB9oH2Qe3B+kH3AfaB+oHxwcOCOoH2gfpB7cH/Qf+B94H6gf/B90HuQfrB94H/gfrB+wH3gf/B98H4AfgB7sHAQjtB8kHAAgBCLsHAggRCAIIvQcECL0HzAcECMwHzQfuB+MH4gcECM0H7wfjB/AH5Af0B/MH8Ac/CJkHLAjABz8I0gfSBz8IFwiZB/cHLAjUB/gHUQj0Bi8IWwcaCLAH1AdcB/oHrwZcBzEI+gcGCNUHgAeyB0IIGwjWB0IIsgcKCNgH1wfnB+gHCggKCAsI2AcMCNoH2AfpBw0I/AcICPwHDQgMCA4I2gcfCOoHDgjdB/0HtwcfCP4H6gcPCN0H/wcACOwH6wcBCP8H4AfrByQIAAgkCO0HAAgQCO0HJAgQCOEH7QcQCAMI4QcECBEIvQcDCO4H4QcDCOMH7gfvBxMIBAgTCO8HFAgFCPAH4wcUCO8H8QcUCOUHKggFCPQH8AcUCPEH5QcqCOUH8gfyB/MHFggWCPMH9AfSBxcI9Qf1B9MH9gcZCBgI9wcuCPgH0wcvCBkIfwf0Bl4ILwjUBzAIGgj5B14I9AbVB0AIwQdBCMEHQAgJCOgHCAgJCAoI6AcLCBwI2AccCAwI2AcICA0IHQgNCOkH/QchCP4HHwj9B90HDwj9Bw8IIAghCOsH/gf/BwEIDwgjCA8IAQgQCCQIJQgBCCYIIwgCCCYIAQgmCAIIEQgTCBEIBAgSCOMHAwgSCAUI4wcrCPQHBQgqCPIHFQjyBxYIFQgVCBYIKwgWCPQHKwhQCPUHFwguCNMH9QcwCNQHUQj6B14I+QcaCFIIBghSCGYIBgidB1MIMQhaCEAI1QedB/sHUwhoCEEIQAhfCOYHbwhvCOYHBwgKCAkICwgICB0ICQgJCB0IMggJCEMICwgeCB0IDQgcCDMIDAj9Bx4IDQgzCA4IDAgzCB8IDggeCP0HIAgiCOsHIQgiCCQI6wclCCQIIgg5CBAIJQgnCAMIEAgnCBAIOQgRCCgIJggTCCgIEQgnCBIIAwgnCCkIEggoCBMIFAgoCBQIOwg7CCoIFQgpCAUIEgg7CBQIKggpCCsIBQg9CBUIKwgtCPUHUAgtCC4I9QdRCPgHLggGCFoI1QdDCAkIMggcCAsIQwg0CB0IHggdCDQIMghDCDMIHAgyCEUIQwhECB8IMwgeCDUINAhECDMIQwggCDUIHgghCB8IRAggCA8INQhECEcIIQgPCDYINQhHCCIIIQgPCCMINghHCCUIIghHCDcIJQgjCDgINgg3CDkIJQg4CCMIJggoCDgIJgg5CD4IJwg4CCgITwhPCCgIOwg+CCkIJwhPCDsIPAg6CCkIPggVCDwIOwg8CBUIPQg9CCsIOgg6CCsIKQgsCFsIPwg/CFkIFwgXCFkIUAgsCPcHWwgYCFwI9wdRCC4ILQhSCBoIMAhaCAYIZgj7B1QIUwgbCFQI+wc0CEYIMghFCDIIRghDCEUIRAg1CEkINAg0CEkIRghFCEgIRAhGCFUIRQhFCFYISAhICEcIRAhGCEkIVQg1CDYISQhICEsIRwg2CEoISQhKCEwISQhLCDcIRwg2CDgISgg5CDcISwhLCFgITQhKCE8ITAhKCDgITwhMCE8ITghLCD4IOQhLCE0IPghOCE8IPAhOCDwIPQhNCE4IPQhNCDoIPghNCD0IOgg/CFsIcgg/CHIIWQj3B1wIYQj3B2EIWwgZCFwIGAh1CGgIQAh1CEAIWghCCFQIGwgHCEEIaAhWCEUIVQhYCEgIVghVCFgIVghJCFcIVQhVCFcIWAhYCEsISAhJCEwIVwhXCE0IWAhMCE4IVwhXCE4ITQhQCFkIaQhQCGkILQhpCGIILQhjCFEILQhdCFwIGQgwCFEIYwgvCF0IGQhSCDAIZQj6BzEIXghmCHQIWghCCNYHfQhZCHIIYAhZCGAIaQhiCGMILQhlCDAIYwgvCG0IXQheCG0ILwhCCH0IVAhbCGEIbAhbCGwIcghpCGoIYghqCGsIYghhCFwIiQiJCFwIZAhrCGMIYghrCHMIYwhcCF0IZAheCHwIbQheCDEIfAhaCHQIdQhoCHUIZwhvCAcIZwhnCAcIaAjWB18Idgh2CF8IbwhgCHIIcAhgCHgIaQhhCIkIbAigCGUIYwhmCFIIZQhuCFMIVAh9CG4IVAh9CNYHdghqCHgIcQhgCHAIeAhpCHgIaghqCHEIeQhqCHkIawh5CIoIawiKCHMIawhkCIsIiQigCGMIcwhdCIwIZAirCGUIoAh7CGYIZQiQCDEIUwhxCH8Idwh4CHAIfwh4CH8IcQhyCGwIhQhyCIUIcAh3CHkIcQh5CHcIgwiDCIcIeQh5CIcIigh6CHMIigihCIsIZAihCGQIjAh6CKAIcwhdCKwIjAhtCKwIXQhtCI0IrAh7CGUIqwh8CI0IbQh8CDEIkAiPCHUIdAhTCG4IkAhuCH0IkQh/CJUIkwh3CJMIfgiDCH4IggiECIMIggh/CJMIdwh+CIMIdwiECIIIgAibCIMIhAiHCIMImwiGCIQIgAiGCIAImAiFCIEIcAhwCIEIfwibCIQIhgiJCJkIbAhsCJkIhQiHCJsIiAiKCIcIiAiICHoIigh8CI4IjQh7CK0IZghmCK0IdAh8CJAIjgitCI8IdAiRCJAIbgiiCGcIjwhnCHUIjwhnCJIIbwh9CLAIkQh+CKUIowh+CKMIlAiTCJUIpQiTCKUIfgh+CJQIggiCCJQIlwiACIIIlwiACJcIlgiACJYImAiYCJYIpwiBCJUIfwiYCKcIqAiaCJgIqAiFCJkIgQiYCJoIhgiGCJoIqQi4CJkIiQicCIgImwibCJ0InAieCJsIhgidCJsIngieCIYIqQiLCLgIiQiICJwInwifCHoIiAifCKAIegisCKEIjAitCHsIqwiSCGcIogiwCH0IdgilCMQIowiUCKMIpAiUCKQIxgiVCLEIpQiUCMYIpgiUCKYIlwiyCJcIpgiyCJYIlwiyCKcIlgiBCLMIlQiZCLMIgQi1CKgIpwi0CLMImQioCLUItgioCLYImgi4CLQImQiaCLYIqQi8CJ0IuwidCJ4Iuwi7CJ4IqQihCLgIiwi8CJwInQi9CJ8InAicCLwIvQi9CKAInwi9CKsIoAisCKoIoQiNCK4IrAivCI0IjgitCL8IjwiOCJAIrwiiCI8IvwjCCJAIkQiRCLAIwgiwCHYIkgiSCHYIbwjFCKMIxAikCKMIxQilCLEIwwilCMMIxAizCMcIsQiVCLMIsQi1CKcIsgjUCLYItQi3CLQIuAi2CLoIqQi6CLkIqQi5CLsIqQihCNYIuAihCKoI1gjMCKsIvQjXCKoIrgiuCKoIrAirCMwIrQiNCL4IrgiNCK8IvgiQCMAIrwjCCMAIkAjBCKIIvwjBCJIIogjQCMQIwwjFCMQI0AjSCLEIxwjRCKYIxgjRCMgIpgjJCMcIswjICLIIpgiyCMgI0wi1CLII0wjJCLMItAjUCLUI0wi0CLcIyQi8CLsIygi5CMoIuwjKCL0IvAi9CMoIywjLCMwIvQi+CNcIrgjNCK0IzAi/CK0I3gjOCL4IrwjACM4IrwjBCL8I3gjCCLAIzwjPCLAIkgjPCJII2gjaCJIIwQjFCOEIpAikCOEIxgjhCNEIxgixCNII2wjDCLEI2wjJCNIIxwjcCNMIyAjVCMkItwjWCNUItwjkCLYI1Ai4CNYItwjkCLoItgjdCLoI5Ai5CLoI3Qi5CO8IygiqCOUI1giqCNcI5QjNCMwIywjYCNcIvgjNCN4IrQjYCL4IzgjACMII2QjfCNoIwQjZCMIIzwjgCMUI0AjrCOEIxQjbCOAIwwjDCOAI0AjsCNEI4QjcCMgI0QjcCPcI0wjUCNMI4wjkCNQI4wjdCP0IuQjLCMoI8AjwCM0IywjNCPEI3gjYCM4I5wjnCM4IwAjnCMAI6AjfCMEI3gjoCMAI2QjqCNoI3wjPCNoI6gjgCOsIxQjsCO0I0QjbCNII4gjcCNEI7QjSCMkI4gjJCNUI+AjVCNYI+AjjCPkI5AjkCPwI3QjvCLkI/QjKCO8I/gjXCOYI5QjwCMoI/gjmCNcI2AjNCPAI8QjYCOcI/wjpCOgI2QjPCOkI2QjpCM8I6gjrCOwI4QjbCPQI4AgBCeAI9Aj0CNsI9QjbCOII9QjiCO4I9QjcCO0I9gjJCO4I4gj2CPcI3Aj4CO4IyQjjCNMI+Qj5CPoI5AjWCOUI+Aj8COQI+gj8CP0I3Qj/COYI2AjxCPAIBwkGCf8I5wjfCN4I8gjyCN4I8QjoCAYJ5wjpCAYJ6AjzCOoI3wgBCesI4AgJCewI6wjsCAIJ7QgCCfYI7QjTCPcI+QjlCPsI+Aj8CBYJ/QjlCOYIBQnvCP0IFgn+CO8IFgn+CAcJ8AjpCA0JBgkNCekIAAkACekI6ggACeoI8wjzCN8I8ggBCQkJ6wgJCRsJ7AgKCQEJ9AgbCQIJ7Aj0CPUICgkKCfUIAwnuCAMJ9QgDCe4IBAn3CPYICwkMCfcICwnuCPgIBAkMCfkI9wj4CPsIBAkMCfoI+QgUCfoIDAnlCAUJ+wgUCfwI+ggWCfwIIAkZCQAJ8wgICQkJAQn2CAIJEAkQCSQJ9ggkCQsJ9gj7CAUJEwkUCSAJ/AjmCP8IBQn/CBcJFQkGCRcJ/wgWCRgJ/ggYCQcJ/gjxCA4J8gjxCAcJDgkZCfMIGgkaCfMI8ggJCQgJDwkICQEJCgkJCQ8JGwkbCRAJAgkKCQMJEQkSCQMJBAkSCREJAwkLCSQJHAkMCQsJHAn7CBIJBAkeCQwJHAkeCRQJDAkUCR8JIAn/CBUJBQkqCRYJIAkqCRgJFgkACSsJDQkYCQ4JBwkaCfIIDgkICSEJDwkPCSIJGwkKCSMJCAkiCTAJGwkbCTAJEAkRCSMJCgkQCTAJJAn7CB0JEgkeCRwJJwkTCR0J+wgTCSgJHQkTCQUJKAkeCR8JFAkVCRcJBQkqCSAJHwkXCQYJKwkGCQ0JKwksCRgJKgkACRkJLQkaCS0JGQksCRoJDgkOCRgJLAkiCQ8JIQkjCS4JCAkICS4JIQkRCSUJIwkmCSUJEQkwCTEJJAkcCSQJMQkSCSYJEQknCRwJMQkdCSYJEgkeCSkJHwkXCSgJBQkyCSoJHwkACS0JKwkaCSwJNAktCRoJNAkvCSEJLgk/CSIJIQk/CSEJLwkiCT8JNQkiCTUJMAklCTcJIwk1CTEJMAkdCToJJgknCTEJOQkeCTkJPAkeCScJOQkoCToJHQkeCTwJKQkXCTsJKAkzCTsJFwkyCR8JKQkrCTMJFwkrCS0JMwk+CSoJMgksCT4JNAk+CSwJKgkuCSMJNwkuCTcJNgkuCTYJLwkvCTYJPwk3CSUJJgk3CSYJOAkxCTUJOQk4CSYJOgk8CTkJQQkoCTsJOgk9CTIJKQk9CSkJPAk9CT4JMgkzCS0JRAlECS0JNAlECTQJQwlDCTQJPgk2CTUJPwk2CUUJNQk3CUYJNgk3CTgJRglACTUJRQlACTkJNQlACUEJOQk7CTgJOgk4CTsJQglBCUMJPQk9CTwJQQkzCUIJOwlECUIJMwlDCT4JPQlGCUUJNglFCUYJRwlHCUAJRQlGCUgJRwk4CUIJRglGCUIJSAlHCUEJQAlCCUQJSAlICUMJRwlHCUMJQQlICUQJQwk=",Ut=32e3,Br=2*Math.PI,{sin:Qg,exp:Si}=Math,Og={step:.225,grass:.29,splash:.55,wood:.49,pickup:.84,land:.31,send:.43,chime:1.21};function Hg(i,e=0){const t=new Float32Array(Math.ceil(Og[i]*Ut));let n=(e+13)*6151+t.length;function s(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}function r(u,h,A,p,g=0,x=.002){const d=Math.round(u*Ut),f=Math.min(t.length,d+Math.ceil(p*6.4*Ut)),v=h*Br*.022*g;let _=A,M=1,C=1;const S=Si(-1/(Ut*p)),m=Si(-1/(Ut*x)),B=Si(-1/(Ut*.022));for(let R=d;R<f;R++)t[R]+=_*(1-M)*Qg((R-d)*Br*h/Ut+v*(1-C)),_*=S,M*=m,C*=B}function a(u,h,A,p,g,x){const d=Math.round(u*Ut),f=Math.min(t.length,d+Math.ceil(x*6.4*Ut)),v=1-Si(-Br*h/Ut),_=1-Si(-Br*A/Ut),M=Si(-1/(Ut*x)),C=Si(-1/(Ut*g));let S=0,m=0,B=p,R=1;for(let D=d;D<f;D++){const P=s()*2-1;S+=v*(P-S),m+=_*(P-m),t[D]+=(m-S)*B*(1-R),B*=M,R*=C}}function o(u,h,A,p){a(u,640,4800,.235*A,.001,.009),r(u,h*.5,.14*A,.074,.023),r(u,h,.52*A,p,.012,.003),r(u+.001,h*1.004,.21*A,p*.88,.01,.004),r(u,h*2.008,.138*A,p*.54,.004),r(u+.002,h*3.014,.092*A,p*.38),r(u,h*4.19,.083*A,.032),r(u,h*6.24,.042*A,.022)}const c=.943+s()*.12;if(i==="step"||i==="grass"){const u=i==="grass";r(0,109*c,.42,.029,.81),r(.003,233*c,.135,.026,.22),a(0,65,520,.94,.002,.028),a(.002,710,u?2900:4780,.33,.001,.013);const h=.034+s()*.016;if(r(h,149*c,.18,.02,.41),a(h,160,1070,.58,.007,.029),u)for(let A=0;A<19;A++)a(.006+s()*.106,1120,2300+s()*5640,.112,.003,.012);else a(h+.006,1600,4350,.098,.009,.022),r(.003,813*c,.048,.023,.04)}if(i==="splash"){r(0,95,.35,.055,.68),a(.001,110,1250,1.2,.006,.052),a(.016,1400,6900,.36,.017,.071);for(let u=0;u<44;u++){const h=.015+s()**1.65*.31,A=310+s()**2*2320;r(h,A,(.04+s()*.112)*(1-h*2.1),.009+s()*.027,-.43-s()*.29,.003),a(h,820,5400,.085,.001,.009)}}if(i==="wood"||i==="land"){const u=i==="wood",h=(u?124:178)*c;if([1,1.58,2.47,3.82,5.8,8.23,12.76,19.37].forEach((p,g)=>r(0,p*h,.52/(1+g*.53),(.065-g*.006)*(u?1:.55),g===0?.18:.008,9e-4)),a(0,150,1250,.88,8e-4,.026),a(.001,1350,6900,u?.4:.26,.001,.012),u){const p=.018+s()*.017;a(p,120,1900,.48,.001,.026),r(p,h*2.23,.21,.039,.016),r(p,843*c,.112,.027),r(.002,79*c,.315,.053,.21)}else a(.015,790,6300,.224,.012,.045)}if(i==="send"){for(let u=0;u<10;u++)a(.017*u,200+u*125,1050+u*432,.224,.019,.032);a(.104,130,660,.82,.024,.047)}if(i==="pickup"&&(a(0,720,4100,.235,.008,.042),r(0,350,.212,.046,-.49,.003),o(.019,659.255,.68,.135),o(.071,987.767,.39,.116)),i==="chime"){for(const[u,h]of[523.251,659.255,783.991,1046.502].entries())o(.083*u,h,[.56,.49,.51,.63][u],.192);o(.275,1567.982,.214,.171),a(.089,1700,7200,.047,.079,.145)}for(const[u,h]of[[17.4,.092],[27.3,.071],[43.7,.058],[61.1,.042]]){const A=Math.floor(u*Ut/1e3);for(let p=t.length-1;p>=A;p--)t[p]+=h*t[p-A]}let l=.001;for(const u of t)l=Math.max(l,Math.abs(u));for(let u=0;u<t.length;u++){const h=Math.min(1,(t.length-1-u)/(.033*Ut));t[u]=Math.tanh(t[u]*1.22/l)*h*h*(3-2*h)}return t}function Gg(i){const e=window.AudioContext||window.webkitAudioContext;let t,n,s=!1,r=!0,a=-1;const o=document.querySelector("#mute"),c=new Map,l=new Set,u={};function h(f,v){const _=f+v;if(!c.has(_)){const M=Hg(f,v),C=t.createBuffer(1,M.length,Ut);C.copyToChannel(M,0),c.set(_,C)}return c.get(_)}function A(){const f=["step","pickup","land","wood","chime","splash","send","grass"];for(let C=1;C<4;C++)f.push("step","wood","grass","splash");f.push("land");const v={},_=window.requestIdleCallback?.bind(window)??(C=>setTimeout(C,60));function M(){const C=f.shift(),S=v[C]??0;v[C]=S+1,h(C,S),f.length&&_(M)}_(M)}function p(){if(!(!e||s||!r)){if(!t){try{t=new e({latencyHint:"interactive"})}catch{return}A(),n=t.createGain(),n.gain.value=.76;const f=t.createDynamicsCompressor();f.threshold.value=-10,f.knee.value=9,f.ratio.value=5,f.attack.value=.003,f.release.value=.12,n.connect(f).connect(t.destination)}t.state!=="running"&&t.resume().catch(()=>{})}}function g(){const f=r&&!s;if(o.setAttribute("aria-pressed",String(!f)),o.setAttribute("aria-label",f?"Mute sound":"Enable sound"),o.disabled=!r,!!n&&(n.gain.setTargetAtTime(f?.76:0,t.currentTime,.012),!f))for(const v of l)v.stop(t.currentTime+.062)}o.addEventListener("click",()=>{s=!s,p(),g()}),i.addEventListener("pointerdown",p),i.addEventListener("pointerup",p),addEventListener("keydown",f=>{f.repeat||f.ctrlKey||f.altKey||f.metaKey||(f.code==="KeyM"&&(s=!s,g()),/^(Key[WASDM]|Space|Arrow)/.test(f.code)&&p())});function x(f,v,_=1,M=0,C=1){if(!t||!r||s||l.size>=22)return;u[f]=((u[f]??-1)+1)%C;const S=t.createBufferSource(),m=t.createGain();if(S.buffer=h(f,u[f]),S.playbackRate.value=_,m.gain.value=v,S.connect(m),M&&t.createStereoPanner){const B=t.createStereoPanner();B.pan.value=Math.max(-.82,Math.min(.82,M)),m.connect(B).connect(n)}else m.connect(n);l.add(S),S.onended=()=>l.delete(S),S.start()}const d=()=>.955+.09*Math.random();return{unlock:p,enable(f){r!==f&&(r=f,g())},foot(f,v,_){x(f,(f==="splash"?.285:.174)*(.44+.56*v),d(),_*.42,4)},impact(f,v,_){if(!t||f<1.05||t.currentTime-a<.066)return;const M=Math.hypot(v,_);M>9||(a=t.currentTime,x("wood",Math.min(.63,.12+.1*f)/(1+.066*M*M),d(),v/5,4))},pickup(f){x("pickup",.36,2**([0,3,5,7,10][f-1]/12))},send(){x("send",.176,d())},land(f){x("land",.25,d(),0,2),f&&x("chime",.394)}}}function kg(i,e){const t=i.shadow.camera,n=new H(-7,11,4).normalize(),s=new H().crossVectors(e.up,n).normalize(),r=new H().crossVectors(n,s),a=new Jn,o=new H,c=new H;let l,u,h;function A(){a.makeEmpty(),e.updateMatrixWorld();for(const p of[-1,1])for(const g of[-1,1]){c.set(p,g,0).unproject(e).sub(e.position).normalize();for(const x of[0,4.6])o.copy(e.position).addScaledVector(c,(x-e.position.y)/c.y),o.x-=e.position.x,o.z-=e.position.z,a.expandByPoint(new H(o.dot(s),o.dot(r),o.dot(n)))}a.expandByScalar(.46),h=a.max.z+6,Object.assign(t,{left:a.min.x,right:a.max.x,bottom:a.min.y,top:a.max.y,near:.1,far:h-a.min.z+3}),l=(t.right-t.left)/i.shadow.mapSize.x,u=(t.top-t.bottom)/i.shadow.mapSize.y,t.updateProjectionMatrix()}return function(g){g&&A(),o.set(e.position.x,0,e.position.z);const x=o.dot(s),d=o.dot(r);i.target.position.copy(o).addScaledVector(s,Math.round(x/l)*l-x).addScaledVector(r,Math.round(d/u)*u-d),i.position.copy(i.target.position).addScaledVector(n,h)}}const fs=Math.PI*2,{sin:we,cos:De,pow:zg,abs:Ff}=Math,Gn=(...i)=>new H(...i),Vt=(i,e,t)=>Ri.smoothstep(t,i,e),Uf={value:0};let Sc=1729;const Ne=()=>(Sc=Math.imul(Sc,1664525)+1013904223>>>0)/4294967296,ys=new Qe,Ai=(i,e)=>ys.set(i).multiplyScalar(e).clone(),Sr=(i,e)=>Math.sign(i)*zg(Ff(i),e);class ci{positions=[];colors=[];indices=[];point(e,t,n,s){return this.positions.push(e,t,n),ys.set(s),this.colors.push(ys.r,ys.g,ys.b),this.positions.length/3-1}surface(e,t,n,s=!0){const r=this.positions.length/3;for(let a=0;a<e;a++)for(let o=0;o<t;o++){const c=this.point(...n(a,fs*o/t,o)),l=o===t-1?c-t+1:c+1;a&&this.indices.push(c-t,c,l,l,l-t,c-t)}if(s){const a=r+(e-1)*t;for(let o=1;o<t-1;o++)this.indices.push(r,r+o,r+o+1,a,a+o+1,a+o)}return this}profile(e,t,n,s=1){return this.surface(e.length,t,(r,a)=>{const[o,c,l=c,u=0,h=0,A=n]=e[r];return[u+c*Sr(De(a),s),o,h+l*Sr(we(a),s),A]})}sweep(e,t,n,s=[1,0,0],r=1){let a=Gn(...s),o,c;return this.surface(e.length,t,(l,u,h)=>{const[A,p,g,x,d=x,f=n]=e[l];return h||(c=Gn(...e[Math.min(l+1,e.length-1)]).sub(Gn(...e[Math.max(0,l-1)])).normalize(),Ff(c.dot(a))>.999&&(a=Gn(0,1,0)),o=a.clone().cross(c).normalize(),a=c.clone().cross(o)),[...Gn(A,p,g).addScaledVector(a,x*Sr(De(u),r)).addScaledVector(o,d*Sr(we(u),r)).toArray(),f]})}organic(e,t,n,s,r,a,o,c=10,l=7,u=.1,h=0){const A=Ne()*fs;return this.surface(l,c,(p,g)=>{const x=p/(l-1),d=(x-.5)*2.86,f=De(d)*(1+u*(.6*we(3*g+A+x)+.35*De(g*5-2*x)+Ne()*.26));return[e+s*f*De(g)+h*we(d),t+r*(we(d)+u*f*.31*De(g*4+A)),n+a*f*we(g),Ai(o,.62+.54*x)]})}leaf(e,t,n,s,r,a,o,c){const l=De(s),u=we(s),h=(v,_,M,C)=>this.point(e+l*r*v-u*o*M,t+a*_,n+u*r*v+l*o*M,Ai(c,C)),A=h(0,0,0,.43),p=h(.46,.58,1,.92),g=h(.46,.58,-1,1.08),x=h(1,1,0,1.44),d=h(.49,.82,0,1.24),f=h(.49,.48,0,.67);return this.indices.push(A,p,d,d,p,x,A,d,g,g,d,x,A,f,p,f,x,p,A,g,f,g,x,f),this}geometry(){const e=new mn;return e.setAttribute("position",new Jt(this.positions,3)),e.setAttribute("color",new Jt(this.colors,3)),e.setIndex(this.indices),e.computeVertexNormals(),e}mesh(e,t=!0){const n=new zt(this.geometry(),e);return n.castShadow=t,n.receiveShadow=!0,n}}function Ni({color:i=16777215,rim:e=.12,gloss:t=.04,vertex:n="",fragment:s="",declarations:r="",uniforms:a={}}={}){const o=new To({vertexColors:i===16777215,color:i});return o.customProgramCacheKey=()=>[e,t,n,s,r].join("|"),o.onBeforeCompile=c=>{Object.assign(c.uniforms,{time:Uf},a);const l=`uniform float time; varying vec3 pos;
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
      #include <opaque_fragment>`)},o}const Pi=Ni({rim:.22,gloss:.105}),Lf=Ni({rim:.085,gloss:.015});Ni({rim:.13,gloss:.02,vertex:`
  transformed.x+=.058*sin(time*1.52+pos.z*1.67+pos.x)*smoothstep(.3,3.,pos.y);
`});const Vg=new hi(2,2).rotateX(-Math.PI/2),Pa=new Map;function $r(i,e,t,n,s,r,a=.45,o=2822206,c=!1){const l=[o,a,c].join();Pa.has(l)||Pa.set(l,new pi({uniforms:{tint:{value:new Qe(o)},alpha:{value:a}},vertexShader:`varying vec2 p;void main(){p=uv*2.-1.;vec4 loc=vec4(position,1.);
      #ifdef USE_INSTANCING
        loc=instanceMatrix*loc;
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*loc;}`,fragmentShader:`varying vec2 p;uniform vec3 tint;uniform float alpha;
      void main(){float f=max(1.-dot(p,p),0.);gl_FragColor=vec4(tint,alpha*f*f);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:c?Ha:is}));const u=new zt(Vg,Pa.get(l));return u.position.set(e,t,n),u.scale.set(s,1,r),i.add(u),u}const Nf=Ni({rim:.32,gloss:.022,fragment:`
  float grain=sin(pos.x*184.+pos.z*127.)*cos(pos.y*223.-pos.z*152.);
  outgoingLight*=1.+.052*grain*(1.-smoothstep(.005,.025,length(fwidth(pos))));
`}),Wg=Ni({rim:.2,gloss:.045,fragment:`
  float a=atan(pos.z,pos.x);
  vec2 stitch=vec2(a*6.366,pos.y*31.);
  float detail=1.-smoothstep(.28,.8,length(fwidth(stitch)));
  float line=fract(stitch.y+.83*abs(fract(stitch.x)-.5));
  outgoingLight*=1.+detail*(.14*cos(line*6.283)-.06);
`});function Yg(i){const e=new ci,t=16774632,n=[[.086,.373],[.097,.433],[.119,.471],[.158,.491],[.212,.504],[.26,.492],[.306,.464],[.324,.434],[.32,.353]];e.surface(n.length,112,(r,a)=>{const o=r/(n.length-1),[c,l]=n[r],u=15*a+.59*we(3*a)+.33*De(7*a),h=De(u+.43*we(4*a)+.7*o),A=.013*we(4*a+.6)+.014*De(7*a-.2)+.008*we(9*a),p=l+.016*h+.007*De(2*u)+.012*we(3*a+o),g=.013*we(2*a)+A+(2*o-1)*(.015*h+.006*De(22*a)),x=.82+.125*h+.105*o+.06*we(3*a);return[p*De(a),c+g,.958*p*we(a),Ai(t,x)]}),e.leaf(-.18,.195,.439,2.94,.196,.114,.066,35923),e.leaf(-.18,.205,.438,2.03,.143,.17,.061,3784018);for(const[r,a,o]of[[-.207,.193,.457],[-.133,.207,.475],[-.181,.258,.465]])e.organic(r,a,o,.05,.05,.05,16722241,8,6,.02);const s=e.mesh(Nf);return s.position.set(0,.281,.014),s.rotation.z=-.057,i.add(s),s}function Xg(i){const e=Yg(i),t=16194871,n=[[0,.17,0,.426,.426,12063282],[0,.277,0,.443,.443,14226482],[0,.342,0,.407,.407,t],[0,.426,0,.368,.368,t],[.023,.526,0,.31,.31,t],[.094,.624,0,.245,.249,t],[.217,.69,0,.192,.191,t],[.364,.676,0,.153,.152,t],[.489,.596,0,.116,.12,15406381],[.561,.469,0,.079,.082,13701418],[.578,.37,0,.038,.04,12785456]],s=32,r=new ci().sweep(n,s,t,[0,0,1]).geometry(),a=[],o=[],c=[0,0,0,.14,.65,1.15,1.67,2.2,2.76,3.45,4];for(let M=0;M<r.attributes.position.count;M++){const C=c[Math.floor(M/s)],S=Math.floor(C),m=C-S;a.push(S,Math.min(S+1,4),0,0),o.push(1-m,m,0,0)}r.setAttribute("skinIndex",new qr(a,4)),r.setAttribute("skinWeight",new Jt(o,4));const l=new df(r,Wg);l.name="Stocking",l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1;const u=[];for(const[M,C,S]of[[0,0,0],[0,.36,0],[.114,.26,0],[.251,.045,0],[.193,-.205,0]]){const m=new Ko;m.name="Cap"+u.length,m.position.set(M,C,S),(u.at(-1)??l).add(m),u.push(m)}l.bind(new Zr(u)),e.add(l);const h=new ci;h.surface(12,21,(M,C)=>{const S=(M/11-.5)*3.05,m=.156+.008*De(7*C+S*2)+.009*we(4*S+3*C)+.006*De(13*C-7*S);return[.024+m*De(C)*De(S),-.13+m*we(S),m*we(C)*De(S),Ai(16775663,.92+.11*De(C*7+S))]});const A=h.mesh(Nf);A.name="Pom",u[4].add(A);const p=new Float32Array(5),g=new Float32Array(5),x=Gn(),d=new bn;let f=0,v=0,_=0;return(M,C,S,m,B,R,D,P)=>{const U=Math.hypot(D,P);e.getWorldQuaternion(d),x.set(-D,0,-P).applyQuaternion(d.invert());const V=Math.atan2(-x.z,x.x);U>.39&&(f=V);for(let y=M;y>0;y-=1/120){const G=Math.min(.008333333333333333,y),J=f-v;_+=G*(Math.atan2(we(J),De(J))*184-_*21),v+=_*G;for(let L=1;L<=4;L++){const ee=S-.47*L,k=.012*we(C*2.4-L*.63)+m*(.081+.124*we(ee*2))+.162*R;g[L]+=G*((k-p[L])*(890-109*L)-g[L]*25),p[L]+=g[L]*G}}l.rotation.y=v;for(let y=1;y<=4;y++){const G=S-.47*y;u[y].rotation.set(.009*we(C*2.4-.6*y)+.066*m*we(G)+.053*B,.104*m*we(G)-.021*_,p[y]+.043*m*we(G)-.028*B)}}}function Jg(i,e=!1){const t=new Uint16Array(i,0,1)[0],n=Float32Array.from(new Int16Array(i,2,3*t),x=>x/12e3);for(let x=0;x<n.length;x+=3){const d=n[x+1];if(d<=1.811)continue;const f=Vt(1.811,2.13,d);n[x]*=1-.29*f,n[x+2]=.014+(n[x+2]-.014)*(1-.29*f),n[x+1]=1.811+.129*Math.tanh((d-1.811)/.129)}const s=new mn;s.setAttribute("position",new gn(n,3)),s.setIndex(new gn(new Uint16Array(i,2+t*6),1)),s.computeVertexNormals();const r=[],a=new df(s,Ni(e?{rim:.4,gloss:.18}:{color:16760329,rim:.48,gloss:.23,fragment:`
    outgoingLight.g*=.75+.25*smoothstep(.25,1.,outgoingLight.r);
    outgoingLight+=vec3(.15,.026,.003)+edge*vec3(.14,.11,.014);
  `}));a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1;const o=[];function c(x,d,f,v,_){const M=new Ko;return M.name=x,M.position.set(f,v,_),d.add(M),o.push(M),M}const l=c("Hips",a,0,.68,0),u=c("Chest",l,0,.27,0),h=c("Head",u,0,.446,0),A=[-1,1].map(x=>{const d=x<0?".R":".L",f=c("UpperArm"+d,u,x*.291,.217,0),v=c("Elbow"+d,f,x*.244,-.196,-.018),_=c("Thigh"+d,l,x*.158,-.016,0),M=c("Knee"+d,_,0,-.295,.026),C=c("Foot"+d,M,x*.014,-.219,-.035);return{s:x,arm:f,elbow:v,thigh:_,knee:M,foot:C}}),p=[],g=[];for(let x=0;x<n.length;x+=3){const d=Math.abs(n[x]),f=n[x+1],v=n[x]<0?3:8,_=f<.5?0:Vt(.306,.403,d)*(1-Vt(1.247,1.309,f));if(e){const U=new Qe(_>.5&&f<.882?16728104:1363428);r.push(U.r,U.g,U.b)}const M=1-Vt(.58,.807,f),C=Vt(1.204,1.37,f),S=Vt(.72,1.1,f),m=1-Vt(.878,.951,f)*(1-Vt(-.096,.095,(d-.535)*.63-(f-.971)*.78)),B=1-Vt(.26,.48,f),R=1-Vt(.103,.236,f),D=(1-_)*(1-M),P=[[0,D*(1-S)],[1,D*S*(1-C)],[2,D*C],[v,_*(1-m)],[v+1,_*m],[v+2,M*(1-_)*(1-B)],[v+3,M*(1-_)*B*(1-R)],[v+4,M*(1-_)*B*R]].sort((U,V)=>V[1]-U[1]);for(const[U,V]of P.slice(0,4))p.push(U),g.push(V)}return s.setAttribute("skinIndex",new qr(p,4)),s.setAttribute("skinWeight",new Jt(g,4)),e&&s.setAttribute("color",new Jt(r,3)),a.normalizeSkinWeights(),a.bind(new Zr(o)),{body:a,hips:l,spine:u,head:h,sides:A}}function qg(i){const{body:e,hips:t,spine:n,head:s,sides:r}=Jg(i),a=Xg(s),o=new bn,c=new bn,l=new bn,u=new H,h=new H;let A=0;const{damp:p}=Ri;let g=0,x=0,d=0,f=0,v=0,_=0;function M(C,S,m,B,R,D,P,U){const V=(m-v)/Math.max(.001,S);v=m,_=p(_,Ri.clamp(V*.14,-1,1),15,S),f=p(f,m,23,S),d=p(d,Ri.clamp(D*.074,-1,1),12,S),x=p(x,+B,17,S);const y=f*(1-R);g+=S*(6.5*Math.sqrt(f)+7.25*f)*(1-R),A+=S*(2.8+3.82*f)*R;const G=we(A),J=De(A),ee=R*(.34+.66*f)*(1-.74*x)*(.83+.064*J),k=(1-f)*(1-R),K=we(C*1.92),$=we(g),xe=-De(g*2-.31),Ce=1-x,X=(.061*xe+.012)*y-.036*Math.abs(_)+R*(.037*G+.017*we(C*2.6));t.position.set(-.046*y*De(g),.68+X,0),t.rotation.set(.023*y*xe+.72*ee,-.154*$*y*(.4+.6*Ce),.055*y*De(g)-.095*d),n.scale.set(1+.015*k*K,1+.016*k*K,1+.023*k*K),n.rotation.set(.022+.216*y-.129*x+.28*ee+.079*R+.123*_+.032*y*xe,.36*we(g-.21)*y*(.21+.79*Ce)+.011*k*K,-.105*De(g-.3)*y-.164*d+.006*k*K),s.rotation.set(-.076-.14*y-(ee+.11*R)-.09*_+.045*y*we(2*g-.92)+.009*k*we(C*1.92+.6),.019*we(C*.94)*k-.177*$*y*Ce+.24*d,.004*k*K+.064*y*De(g-.44)+.112*d),R>0&&l.copy(t.quaternion).multiply(n.quaternion).invert(),a(S,C,g,y,d,_,P,U);for(const{s:se,arm:me,elbow:Be,thigh:he,knee:Re,foot:dt}of r){const ye=$*se*y,Ze=Math.max(0,se*De(g-.08))*y,et=Math.max(0,se*De(g+.36))*y,Oe=Math.max(0,-se*De(g))*y;he.rotation.x=-.82*ye-.65*Ze-.168*Oe+R*(.19+se*.32*we(A*2)),Re.rotation.x=.045+1.34*et+.31*Oe+R*(.35+.29*se*De(A*2)),dt.rotation.x=-.04-.37*et+.42*ye-.17*Oe+.29*R;const At=se*we(g-.18)*y;if(me.rotation.set((.88*At-.048+.21*y+.011*k*K)*Ce-1.053*x-.25*R,-se*(x*.16+y*Ce*.14),se*(-.43+.008*k*K+.084*y*Ce-.12*x)),Be.rotation.y=Be.rotation.z=0,Be.rotation.x=-.12-(.57*y+.275*Math.max(0,-At))*Ce-.6*x,R>0){const ht=.5+.5*G,Ct=Math.max(0,-G),lt=.11+.28*Ct+.08*(1-J);h.set(se*(.38+.52*ht-.27*J),-lt,.19+.78*J).normalize().applyQuaternion(l),o.setFromUnitVectors(u.copy(Be.position).normalize(),h),h.set(se*(.71*G-.13),-.08+.19*Ct,.82+.11*J).normalize().applyQuaternion(l),h.applyQuaternion(c.copy(o).invert()),c.setFromUnitVectors(u.set(.147*se,-.232,.088).normalize(),h),me.quaternion.slerp(o,R*Ce),Be.quaternion.slerp(c,R*Ce)}}return{wave:$*y,lift:X,step:g,turn:d,stroke:A,reach:R*(.23+.14*f)}}return{body:e,animate:M}}const Zg=[[16527703,16766246],[447926,16766243],[10441471,16747468],[16756234,16134749]];function Kg([i,e]){const t=new ci;function n(s,r,a,o,c=s){t.profile([[a,s-.049,c-.049],[a+.009,s-.02,c-.02],[a+.043,s,c],[a+r-.043,s,c],[a+r-.012,s-.013,c-.013],[a+r,s-.052,c-.052]],16,o,.22)}n(.378,.479,.005,Ai(i,.89)),n(.416,.197,.45,i);for(const s of[-1,1]){for(const a of[!0,!1]){const o=[[.38,.01],[.384,.14],[.384,.438],[.411,.448],[.419,.47],[.419,.618],[.403,.645],[.38,.652],[.02,.652]].map(([c,l])=>a?[0,l,c*s,.078,.007]:[c*s,l,0,.078,.007]);t.sweep(o,5,e,a?[1,0,0]:[0,0,1],.3)}const r=[[.016,.704],[.103,.813],[.211,.87],[.293,.857],[.332,.795],[.307,.735],[.211,.709],[.046,.701]];t.sweep(r.map(([a,o])=>[s*a,o,-.058*s,.066,.022]),7,e,[0,0,1],.4),t.sweep([[0,.696,0,.064,.019],[.09*s,.721,.131,.068,.017],[.17*s,.681,.239,.078,.016],[.186*s,.672,.31,.073,.012]],6,e)}return t.organic(0,.735,0,.111,.094,.115,e,10,6,.018),t.geometry()}Zg.map(Kg);function Qf(i,e,t,n,s,r,a=5,o=.54){const c=[[.82,-.11],[1,-.036],[1,.026],[.89,.1],[.13,.22]];return i.surface(5,a*2,(l,u,h)=>{const[A,p]=c[l],g=(h%2?o:1)*s*A;return[e+g*we(u),t+p*s,n-g*De(u),Ai(r,l===2?.72:1.06)]})}function Cc(i){return Vt(0,.09,i)*(1-Vt(.36,1,i))}function jg(i){const e=new ci().organic(0,0,0,1,.83,1,16777215,7,5,.134),t=Qf(new ci,0,0,0,1,16777215,4,.29),n=new ci().surface(2,44,(p,g)=>[(1-p*.073)*De(g),0,(1-p*.073)*we(g),16777215],!1),s=[e,t,n].map(p=>{const g=p.geometry();g.setAttribute("fade",new bo(new Float32Array(128),1));const x=new Zo({side:Sn,transparent:!0,depthWrite:!1});x.forceSinglePass=!0,x.onBeforeCompile=f=>{f.vertexShader=`attribute float fade;varying float vFade;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vFade=fade;`),f.fragmentShader=`varying float vFade;
`+f.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=vFade;
#include <opaque_fragment>`)};const d=new Td(g,x,128);return d.renderOrder=3,d.frustumCulled=!1,i.add(d),d}),r=new xt,a=new Qe,o=[];function c(p,g,x,d,f,v,_=0,M=1){const C=s[p];C.count>=128||(r.position.set(g,x,d),r.rotation.set(p===1?1.02:0,_,0,"XYZ"),r.scale.setScalar(f),r.updateMatrix(),C.setMatrixAt(C.count,r.matrix),C.geometry.attributes.fade.setX(C.count,M),C.setColorAt(C.count++,a.set(v)))}function l(p,g,x=!1){o.push({type:2,x:p,z:g,y:x?.023:.028,t:0,life:x?.68:.89,r:x?1.88:1.08,c:x?16777215:12386303})}function u(p,g,x,d=!1){for(let f=0;f<(d?21:9);f++){const v=Ne()*fs,_=(.68+Ne()*1.6)*(d?2:.81);o.push({type:1,x:p,y:g,z:x,dx:_*De(v),dz:_*we(v),dy:2+Ne()*(d?5:2),t:0,life:.43+Ne()*.61,r:(d?.17:.104)*(.58+Ne()),c:[16772969,16777215,16733047,9764823][f%4]})}d&&l(p,x,!0)}function h(p,g,x){x&&l(p,g);for(let d=0;d<5;d++)o.push({type:0,x:p,y:.056,z:g,dx:Ne()-.5,dz:Ne()-.5,dy:Ne()*(x?2.5:.72),r:.045+Ne()*.068,c:x?13565951:16121855,t:0,life:Ne()*.24+.21})}function A(p,g,x){for(const d of s)d.count=0;for(let d=o.length-1;d>=0;d--){const f=o[d];f.t+=g;const v=f.t/f.life;if(v>1){o.splice(d,1);continue}if(f.type===2)c(2,f.x,f.y,f.z,f.r*(1-.86*(1-v)**2),f.c,0,Cc(v)*.81);else{const _=f.y+f.dy*f.t-(f.type===1?6:1)*f.t*f.t,M=f.dy>0&&_<f.y?Vt(0,Math.min(f.y,.32),_):1;_>0&&c(f.type,f.x+f.dx*f.t,_,f.z+f.dz*f.t,f.r*(1-.72*v*v),f.c,f.dx*v*3,Cc(v)*M)}}for(const d of x)if(d.state==="free")for(let f=0;f<3;f++){const v=f*2.094+d.phase+p*.97,_=Math.max(0,we(v*3.74))**5;_>.02&&c(1,d.x+.57*De(v),.69+.43*we(v*2.74),d.z+.53*we(v),_*.102,16775090,0,Vt(0,.35,_))}for(const d of s)d.geometry.attributes.fade.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}return{update:A,burst:u,footstep:h,ripple:l}}function $g(){const i=document.getElementById("fullscreen"),e=document.documentElement;function t(){e.classList.toggle("sideways",navigator.maxTouchPoints>0&&innerHeight>innerWidth)}if(t(),addEventListener("resize",t),location.hostname!=="itspanicap.github.io")return;let n=!1;async function s(){n=!0;try{document.fullscreenElement||await e.requestFullscreen?.({navigationUI:"hide"})}catch{}try{navigator.maxTouchPoints&&await screen.orientation?.lock?.("landscape")}catch{}}function r(a){n||a.type==="keydown"&&!/^(Key[WASD]|Arrow)/.test(a.code)||s()}document.querySelector("canvas").addEventListener("pointerup",r),addEventListener("keydown",r),i.hidden=!document.fullscreenEnabled,i.onclick=()=>document.fullscreenElement?document.exitFullscreen():s(),document.addEventListener("fullscreenchange",()=>{const a=!!document.fullscreenElement;i.setAttribute("aria-label",a?"Exit fullscreen":"Fullscreen"),i.setAttribute("aria-pressed",String(a)),a||screen.orientation?.unlock?.()})}function tl(){const i=document.documentElement.classList.contains("sideways");return i?{width:innerHeight,height:innerWidth,rotated:i}:{width:innerWidth,height:innerHeight,rotated:i}}function bc(i,e){return e.rotated?[i.clientY,e.height-i.clientX]:[i.clientX,i.clientY]}function em(i,e,t,n,s){const r=1.25*t,a=(o,c)=>Math.max(t+2,Math.min(c-t-2,o));return(o,c)=>{const l=o-i,u=c-e,h=Math.hypot(l,u),A=1/Math.max(h,t),p=l*A,g=u*A;h>r&&(i=o-p*r,e=c-g*r);const x=Math.min(1,h/t),d=x<.095?0:(x-.095)/(.905*x);return{left:a(i,n),top:a(e,s),knobX:p*t,knobY:g*t,x:p*d,z:g*d}}}function tm(i,e){const t=document.querySelector("#stick"),n=t.firstElementChild,s=new Set,r=/^(Key[WASD]|Arrow(Up|Down|Left|Right))$/;let a,o,c=null,l,u,h,A;function p(){c=null,A=l=null,t.classList.remove("active"),u=tl();const f=Math.min(u.width,u.height);h=Math.min(f*.13,Math.max(36,Math.min(70,f*.108))),t.style.setProperty("--size",h*2+"px")}p();function g(){p(),s.clear()}addEventListener("keydown",f=>{i.inert||!r.test(f.code)||f.ctrlKey||f.metaKey||f.altKey||(f.preventDefault(),s.add(f.code))}),addEventListener("keyup",f=>s.delete(f.code)),i.addEventListener("suspendinput",g),addEventListener("blur",g),addEventListener("resize",g),document.addEventListener("visibilitychange",g),i.addEventListener("contextmenu",f=>f.preventDefault()),i.addEventListener("pointerdown",f=>{if(i.inert||f.button!==0)return;if(c!==null){e(f);return}a=f,o=!1;const[v,_]=bc(f,u);c=f.pointerId,i.setPointerCapture(c),l=em(v,_,h,u.width,u.height),x(f)});function x(f){c===f.pointerId&&(Math.hypot(f.clientX-a.clientX,f.clientY-a.clientY)>8&&(o=!0),o&&(t.classList.add("active"),A=l(...bc(f,u)),t.style.left=A.left+"px",t.style.top=A.top+"px",n.style.transform="translate("+A.knobX+"px,"+A.knobY+"px)"))}i.addEventListener("pointermove",x);for(const f of["lostpointercapture","pointerup","pointercancel"])i.addEventListener(f,v=>{c===v.pointerId&&(p(),f==="pointerup"&&!o&&e(v))});const d=(f,v)=>+(s.has("Key"+f)||s.has("Arrow"+v));return()=>{const f=d("D","Right")-d("A","Left"),v=d("S","Down")-d("W","Up");if(f||v){const _=Math.hypot(f,v);return[f/_,v/_]}return A?[A.x,A.z]:[0,0]}}function nm(i=()=>{}){let e,t=!1,n=!1,s=!1,r=!1,a=!1,o=!1,c=!0;function l(){if(i(c&&!o&&!a),!e||!t)return;r||(r=!0,e.ready());const u=n&&!a&&!o;u!==s&&(s=u,u?e.start():e.stop())}return{attach(u){e=u,l()},ready(){t=!0,l()},playing(){n||(n=!0,l())},focus(u){a=!u,l()},audio(u){c=u,l()},pause(u){o=u,l()},get suspended(){return o||a}}}function im(i){const e=nm(i);return addEventListener("blur",()=>e.focus(!1)),addEventListener("focus",()=>e.focus(!document.hidden)),addEventListener("pagehide",()=>e.focus(!1)),addEventListener("pageshow",()=>e.focus(!document.hidden)),document.addEventListener("visibilitychange",()=>e.focus(!document.hidden)),e}const sm="data:font/woff2;base64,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",Ci="url(#gold)",rm="url(#blue)",am="url(#orange)",om="url(#ice)",Of={coin:`<ellipse cx="32" cy="34" rx="27" ry="27" fill="#ef7306"/><circle cx="32" cy="30" r="26.5" fill="${Ci}"/><circle cx="32" cy="30" r="19.5" fill="#ff950a" stroke="#c66506" stroke-width="2"/><path d="M32 13 37 23 48 25 40 33 42 44 32 39 22 44 24 33 16 25 27 23Z" stroke="#dd6400" stroke-width="1.8" fill="${Ci}"/><path d="M12 21Q16 12 26 9" stroke="white" fill="none"/>`,muscle:`<path fill="${am}" d="M10 27 18 10Q20 7 24 7L36 6Q40 6 41 10L44 18Q45 23 40 24L31 25 27 20 22 22 24 37Q32 24 46 29 59 31 60 45L55 54 38 58Q27 60 14 54L5 45Z"/><path d="M24 37Q28 45 22 48M30 24 33 18M36 48Q42 41 52 44" stroke-width="3" fill="none"/><path d="M14 28 20 14 24 12M34 35Q40 31 46 34" stroke="#fff6c4" fill="none"/>`,boot:`<path d="M8 19 24 24 30 13 43 19 39 34Q57 39 60 48L57 55H13L4 47 13 29Z" fill="${rm}"/><path fill="#fff" d="M5 42Q13 48 23 48H60V55L55 58H17L4 52Z"/><path d="M36 30 42 32M32 36 39 39" stroke="white"/><path d="M3 11 29 21 23 30 9 30 16 24 5 21Z" fill="${Ci}"/>`,gift:`<path d="M30 22C-11 10 25-11 31 17 38-10 76 10 34 22Z" fill="${Ci}"/><rect x="9" y="24" width="46" height="34" rx="4" fill="#ff325d"/><rect x="5" y="18" width="54" height="14" rx="4" fill="#ff694e"/><path d="M25 18H39V58H25Z" fill="${Ci}"/><path d="M11 23H19M14 38V44" stroke="#ffcdc2"/>`,map:`<path d="M5 18 22 11 42 18 58 12V47L41 55 23 49 5 56Z" fill="${Ci}"/><path d="M22 12 41 18V54L22 48Z" fill="#ffad24"/><path d="M11 31Q19 43 32 35" fill="none" stroke-dasharray="3 6"/><path d="M39 40Q12 12 33 5C55-2 63 22 39 40Z" fill="#ff4764"/><circle cx="39" cy="18" r="6" fill="white" stroke-width="3"/>`,sound:'<path d="M5 24H16L32 10V54L16 41H5Z" fill="white"/><path class="on" d="M42 22Q50 31 42 42M50 11Q67 32 50 53" fill="none" stroke="white" stroke-width="6"/><path class="off" d="M42 22 59 41M59 22 42 41" stroke="white" stroke-width="6"/>',full:'<path fill="none" stroke="white" stroke-width="7" d="M7 23V8H22M42 8H57V23M7 42V57H22M42 57H57V42"/>',roll:'<path d="M26 10C53-1 72 34 52 45L34 56 12 18Z" fill="#ffb05e"/><ellipse cx="23" cy="37" rx="19" ry="22" transform="rotate(-28 23 37)" fill="#fff2b5"/><path d="M34 48C18 62 4 30 18 26S37 46 24 42L20 37" fill="none" stroke="#d9753c"/><path d="M31 18 34 21M44 30 49 27" stroke="#fe4678"/><path d="M43 15 46 18" stroke="#38ffef"/>',home:'<path d="M10 30V56H26V39H38V56H54V30L32 9Z" fill="white"/><path d="M3 30 32 4 61 30 56 37 32 16 8 37Z" fill="#ff5446"/>',star:`<path d="M32 3 41 21 61 24 46 38 50 59 32 49 14 59 18 38 3 24 23 21Z" fill="${Ci}"/>`};for(let i=0;i<3;i++){const e=[om,"#fa3157","#ac56ff"][i],t=["#b87045","#ef3245","#7136dd"][i];Of["tool"+i]=`<g transform="rotate(39 32 32)"><path d="M28 13H36V47H28Z" fill="${t}"/><path d="M22 2Q18 14 29 18H35Q46 14 42 2Z" fill="${t}"/><path d="M28 8H36L34 12H30Z" stroke="none" fill="white"/>${i===2?'<path d="M17 51 1 27 19 34 22 25 32 42 43 24 45 36 62 28 49 53Z" fill="#32fffa"/>':""}<path d="M${15-i*2} 35Q32 31 ${49+i*2} 35L${53+i*2} 58Q32 65 ${11-i*2} 58Z" fill="${e}"/><path d="M15 54Q32 58 49 54" fill="none" stroke="${i===2?"cyan":"white"}"/><path d="M24 40 23 48M32 38V49M40 40 41 48" stroke="${i?"#ffe667":"#6382a7"}" stroke-width="3"/></g>`}function Ps(i){return'<svg aria-hidden="true" viewBox="0 0 64 64" stroke="#182346" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">'+Of[i]+"</svg>"}function lm(){const i=[["gold","#fff864","#ffb206"],["blue","#69fbff","#1380ff"],["ice","#efffff","#889bc1"],["orange","#ffdb70","#ff8225"]];document.querySelector("main").insertAdjacentHTML("beforeend",'<svg style="position:absolute;width:0;height:0"><defs>'+i.map(([e,t,n])=>`<linearGradient id="${e}" x2="0" y2="1"><stop stop-color="${t}"/><stop offset="1" stop-color="${n}"/></linearGradient>`).join("")+"</defs></svg>");for(const e of document.querySelectorAll("[data-icon]"))e.innerHTML=Ps(e.dataset.icon)}const qt=[{name:"Rusty Scoop",rarity:"Common",color:"#5795b8",price:0,capacity:60,width:1.65,power:0},{name:"Candy Plow",rarity:"Rare",color:"#1671ef",price:350,capacity:160,width:2.35,power:20},{name:"Aurora Nova",rarity:"Secret",color:"#972df6",price:5600,capacity:360,width:3.1,power:95}],it=[{name:"Vanilla Valley",flavor:"Vanilla",start:8,price:1,strength:0,color:14874623,stripe:6930431,trim:"#3895d9",emoji:"🍦"},{name:"Berry Bluffs",flavor:"Strawberry",start:36,price:4,strength:55,color:16750013,stripe:15480946,trim:"#e63575",emoji:"🍓"},{name:"Mint Aurora",flavor:"Mint chip",start:74,price:12,strength:240,color:7143385,stripe:1878424,trim:"#008a92",emoji:"🌿"}],yt=120,Ro=4.5,Vr=1.15,Ii=[55,145,350,800,1750,3800,8400,18e3,35e3,64e3],ks={shop:{x:-8.25,z:-5.4,angle:.43},speed:{x:8.25,z:-5.4,angle:-.43},sell:{x:8.94,z:2.46,angle:-1}};function yc({x:i,z:e,angle:t}){return{x:i+2.68*Math.sin(t),z:e+2.68*Math.cos(t),angle:t,w:3.65,d:2.4}}const Tn={shop:yc(ks.shop),speed:yc(ks.speed),sell:{x:5.48,z:3.5,w:3.75,d:2.55,angle:0}};function cm(i,e,t){const n=Math.cos(t.angle||0),s=Math.sin(t.angle||0);return{x:(i-t.x)*n-(e-t.z)*s,z:(i-t.x)*s+(e-t.z)*n}}function rs(i,e,t=0){const n=cm(i.x,i.z,e);return Math.abs(n.x)<=e.w/2+t&&Math.abs(n.z)<=e.d/2+t}const fm=[...Object.values(ks).map(i=>({...i,w:4.38,d:2.87})),{x:-8.31,z:4.26,w:5.14,d:3.05}];function Tc(i,e){return fm.some(t=>rs({x:i,z:e},t))}const qs=i=>it.findLastIndex(e=>-i>=e.start),an=i=>i.roll.reduce((e,t)=>e+t,0),nl=i=>i.roll.reduce((e,t,n)=>e+t*it[n].price,0),Po=i=>1+Math.floor(i.speed/2),Wr=i=>5.4+i.speed*.55,Yr=(i,e)=>i.strength>=it[e].strength&&i.owned[e],Ic=i=>it[i].strength+" strength + "+qt[i].name,yi=[["Sell your first roll","sales",1,30],["Reach 25 strength","strength",25,35],["Grab floating coins","coins",8,65],["Buy the Candy Plow","rare",1,100],["Reach Berry Bluffs","best",1,140],["Sell strawberry scoops","berry",650,425],["Train speed to Lv. 5","speed",5,550],["Reach Mint Aurora","best",2,1150],["Find the summit star","stars",1,1750],["Sell mint scoops","mint",3500,3800],["Reach 1,000 strength","strength",1e3,8e3],["Sell 100 rolls","sales",100,25e3],["Start a coin rush","rushes",1,125],["Start 10 coin rushes","rushes",10,1800]];function Dc(i={}){const e={cash:0,strength:0,speed:0,tool:0,best:0,coins:0,sales:0,stars:0,rushes:0,berry:0,mint:0,order:0,served:0};for(const t in e)Number.isSafeInteger(i?.[t])&&i[t]>=0&&(e[t]=i[t]);return e.speed=Math.min(Ii.length,e.speed),e.owned=qt.map((t,n)=>!n||i?.owned?.[n]===!0),e.rare=+e.owned[1],e.owned[e.tool]||(e.tool=0),e.best=Math.min(e.best,it.length-1),e.claimed=yi.map((t,n)=>i?.claimed?.[n]===!0),e.roll=it.map((t,n)=>Number.isInteger(i?.roll?.[n])?Math.max(0,i.roll[n]):0),an(e)>qt[e.tool].capacity&&e.roll.fill(0),e}function um(i,e){const t=qt[e];return!t||an(i)>t.capacity||!i.owned[e]&&i.cash<t.price?!1:(i.owned[e]||(i.cash-=t.price),i.owned[e]=!0,i.tool=e,i.rare=+i.owned[1],!0)}function dm(i){return i.cash>=Ii[i.speed]?(i.cash-=Ii[i.speed++],!0):!1}function hm(i,e){const t=yi[e];return!t||i.claimed[e]||i[t[1]]<t[2]?!1:(i.cash+=t[3],i.claimed[e]=!0,!0)}function pm(i,e,t){const n=qt[i.tool].capacity-an(i);let s=Math.min(n,t);for(let r=0;r<e&&s<t;r++){const a=Math.min(t-s,i.roll[r]);i.roll[r]-=a,s+=a}return i.roll[e]+=s,s}function Fo(i){const e=i.order%3;return{i:e,goal:[120,240,540][e],reward:[75,480,3200][e]}}function Am(i){const e=nl(i);if(!e)return;const{i:t,goal:n,reward:s}=Fo(i);i.served+=i.roll[t];const r=i.served>=n?s:0;return r&&(i.served=0,i.order++),i.berry+=i.roll[1],i.mint+=i.roll[2],i.sales++,i.cash+=e+r,i.roll.fill(0),{base:e,bonus:r}}function gm(i,e,t,n){return nl(i)&&rs(e,Tn.sell)?Math.min(Vr,t+n):0}function mm(i,e){const t=qs(e);if(t<0)return Wr(i);const n=it[t],s=i.strength+qt[i.tool].power,r=[18,125,495][t]+(-e-n.start)*[.9,2,6][t];return Wr(i)*Math.min(1.18,.48+.72*(s+8)/r)}function xm(i,e,t,n){const s=(l,u,h)=>Math.min(h,Math.max(u,l)),r=Ro-.42,a=-it[0].start+.69;let o=s(e.x+t,-12.12,12.12),c=s(e.z+n,-yt,7.26);e.z<a&&(o=s(o,-r,r)),Math.abs(o)>r&&(c=Math.max(c,a)),c>=a&&(Tc(o,e.z)&&(o=e.x),Tc(o,c)&&(c=e.z));for(let l=1;l<it.length;l++)!Yr(i,l)&&c<-it[l].start+2.57&&(c=-it[l].start+2.57);e.x=o,e.z=c}function Mm(){let i=0,e=0,t=0;function n(r){e=Math.max(0,e-r),t=Math.max(0,t-r),e||(i=0)}function s(){return t?2:(e=4,i++,i===5?(i=e=0,t=10,2):1)}return{update:n,pickup:s,get chain(){return i},get time(){return t},get remaining(){return e}}}const ke=i=>document.getElementById(i),Lr=i=>i.toLocaleString("en-US"),En=(i,e)=>{ke(i).textContent!==e&&(ke(i).textContent=e)},Cr=(i,e)=>{ke(i).dataset.value!==e&&(ke(i).dataset.value=e,ke(i).innerHTML=e)},es=i=>Ps("coin")+Lr(i);function vm(i,e,t){const n=new FontFace("Montserrat","url("+sm+")",{weight:"900"});document.fonts.add(n),n.load().catch(console.warn),lm();let s="",r,a;function o(d){En("message",d),ke("message").hidden=!1,clearTimeout(r),r=setTimeout(()=>ke("message").hidden=!0,1950)}function c(d,f,v="50%",_="47%"){const M=document.createElement("div");M.className="pop",M.style.left=v,M.style.top=_,M.innerHTML=Ps(f)+d,ke("hud").append(M),M.onanimationend=()=>M.remove()}function l(){ke("overlay").hidden=!0,s="",e.inert=ke("hud").inert=!1,a?.focus?.({preventScroll:!0})}function u(d){s||(a=document.activeElement),s=d,e.inert=ke("hud").inert=!0,e.dispatchEvent(new Event("suspendinput")),ke("overlay").hidden=!1,ke("items").scrollTop=0,h(),ke("close").focus({preventScroll:!0})}function h(){En("title",{shop:"Shovels",speed:"Speed training",quests:"Quests",map:"Travel"}[s]),Cr("wallet",es(i.cash));const d=ke("items"),f=d.scrollTop;d.replaceChildren();function v(M,C,S,m,B,R,D="#52caf5",P=!1){const U=document.createElement("div");U.className="row"+(P?" active":""),U.style.setProperty("--rarity",D),U.innerHTML=(B?'<div class="thumb">'+Ps(B)+"</div>":"")+'<div class="desc">'+(R?'<span class="tag">'+R+"</span>":"")+M+"<small>"+C+'</small></div><button class="btn">'+S+"</button>";const V=U.querySelector("button");V.disabled=!m,V.onclick=()=>{m()&&(t.success(),s&&h())},d.append(U)}let _="";if(s==="shop")qt.forEach((M,C)=>{const S=i.tool===C,m=an(i)>M.capacity,B=i.owned[C];v(M.name,M.capacity+" scoops · "+M.width+" m wide"+(M.power?" · +"+M.power+" push":""),S?"Equipped":m?"Sell first":B?"Equip":es(M.price),!S&&!m&&(B||i.cash>=M.price)&&(()=>um(i,C)),"tool"+C,M.rarity,M.color,S)}),_="Equipped shovels add push power in thick ice cream.";else if(s==="speed")v("Speed  ·  Lv. "+i.speed,Wr(i).toFixed(2)+" m/s"+(i.speed<Ii.length?"  →  "+(Wr(i)+.55).toFixed(2)+" m/s":""),i.speed===Ii.length?"Max":es(Ii[i.speed]),i.cash>=Ii[i.speed]&&(()=>dm(i)),"boot"),v("Strength","Every two speed levels add +1 per tap.","+"+Po(i)+" / tap",null,"muscle",null,"#ffa814"),_="Tap anywhere on the snow or press Space to train.";else if(s==="map")v("Frosty Plaza","Shovels, speed training and sales","Go",()=>(l(),t.travel(-1),!0),"home"),it.forEach((M,C)=>{const S=i.best>=C;v(M.name,M.flavor+" · "+M.price+" per scoop<br>"+(S?"Travel unlocked":Yr(i,C)?"Reach the gate to unlock travel":Ic(C)),S?"Go":"Locked",S&&(()=>(l(),t.travel(C),!0)),"roll","Area "+(C+1),M.trim)}),_="Walk to each new area once to unlock fast travel.";else{const M=Fo(i);v("Ice cream order","Sell "+it[M.i].flavor.toLowerCase()+" scoops · "+i.served+" / "+M.goal,"+"+es(M.reward),null,"roll","Auto bonus",it[M.i].trim);const C=([,S,m],B)=>i.claimed[B]?2:i[S]>=m?0:1;yi.map((S,m)=>m).sort((S,m)=>C(yi[S],S)-C(yi[m],m)).forEach(S=>{const[m,B,R,D]=yi[S],P=i[B]>=R&&!i.claimed[S];v(m,Math.min(R,i[B])+" / "+R+" · "+Lr(D)+" coins",i.claimed[S]?"Done":P?"Claim":"In progress",P&&(()=>hm(i,S)),null,null,void 0,P)}),_="Collect 5 coins less than 4 seconds apart for a 10-second coin rush!"}En("note",_),d.scrollTop=f}ke("tool").onclick=()=>u("shop"),ke("map").onclick=()=>u("map"),ke("quests").onclick=()=>u("quests"),ke("close").onclick=l,ke("overlay").onclick=d=>{d.target===ke("overlay")&&l()},ke("power").onclick=()=>t.tap(),ke("back").onclick=()=>t.travel(-2);for(const d of["power","back"])ke(d).addEventListener("pointerdown",f=>f.preventDefault());addEventListener("keydown",d=>{if(s){d.code==="Escape"&&l();return}d.code==="Space"&&!d.altKey&&!d.ctrlKey&&!d.metaKey&&(d.preventDefault(),d.repeat||t.tap()),d.code==="KeyQ"&&!d.repeat&&u("quests"),d.code==="KeyR"&&!d.repeat&&an(i)&&t.travel(-2)});let A=-1,p;function g(d){if(d===A)return;A=d;const f=ke("location");p?.cancel(),f.hidden=d<0,!(d<0)&&(f.textContent=it[d].emoji+"  "+it[d].name,p=f.animate([{opacity:0},{opacity:1,offset:.09},{opacity:1,offset:.72},{opacity:0}],{duration:2800,easing:"linear"}),p.onfinish=()=>{f.hidden=!0})}function x(d,f,v){const _=qt[i.tool],M=an(i),C=nl(i),S=qs(d.z);En("cash",Lr(i.cash)),En("strength",Lr(i.strength)),En("gain","+"+Po(i)+" / tap"),En("load",M+" / "+_.capacity),ke("tool").style.setProperty("--rarity",_.color),ke("tool").title=_.name,Cr("tool",Ps("tool"+i.tool)+"<span>"+_.rarity+"</span>"),ke("fill").style.width=M/_.capacity*100+"%",ke("badge").hidden=!yi.some((U,V)=>!i.claimed[V]&&i[U[1]]>=U[2]);const m=rs(d,Tn.sell,1.14),B=f>0,R=Fo(i),D=i.served+i.roll[R.i]>=R.goal?R.reward:0;ke("back").hidden=!M||m,ke("offer").hidden=!m,ke("hold").hidden=!B,ke("meter").hidden=B,m&&Cr("offer",C?"Sell for "+es(C+D):"Roll is empty"),M&&!m&&Cr("back",(M===_.capacity?"Full! ":"")+"Return to sell "+es(C+D)),ke("bar").style.width=f/Vr*100+"%",g(S),ke("chain").hidden=!v.chain&&!v.time,v.time?En("chain","2× coins  ·  "+Math.ceil(v.time)+"s"):v.chain&&En("chain",v.chain+" / 5 for rush  ·  "+Math.ceil(v.remaining)+"s");let P="";if(S>=0){const U=it[S+1];U&&U.start+d.z<7&&!Yr(i,S+1)?P="Need "+Ic(S+1):M||(P="Move over fresh ice cream")}else m&&M&&!B?P="Stand on SELL":!M&&!i.sales&&!m&&(P=navigator.maxTouchPoints?"Tap for strength  ·  Drag to scoop":i.strength?"Drag or use WASD to scoop":"Tap for strength   ·   Drag or WASD to move");ke("hint").hidden=!P,P&&(En("hint",P),ke("hint").style.bottom=m||M?"calc(var(--bottom) + 2.34rem)":"")}return{get open(){return!!s},show:u,toast:o,popup:c,update:x}}const Bs=new H;function rn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Bs.copy(e),Bs[n]=0,Bs.normalize();const l=.5*a/(a+o),u=1-Bs.angleTo(i)/c;return Math.sign(Bs[t])===1?u*l:o/(a+o)+l+l*(1-u)}class il extends Hi{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new H,l=new H,u=new H(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,A=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,x=new H,d=.5/a;for(let f=0,v=0;f<h.length;f+=3,v+=2)switch(c.fromArray(h,f),l.copy(c),l.x-=Math.sign(l.x)*d,l.y-=Math.sign(l.y)*d,l.z-=Math.sign(l.z)*d,l.normalize(),h[f+0]=u.x*Math.sign(c.x)+l.x*r,h[f+1]=u.y*Math.sign(c.y)+l.y*r,h[f+2]=u.z*Math.sign(c.z)+l.z*r,A[f+0]=l.x,A[f+1]=l.y,A[f+2]=l.z,Math.floor(f/g)){case 0:x.set(1,0,0),p[v+0]=rn(x,l,"z","y",r,n),p[v+1]=1-rn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),p[v+0]=1-rn(x,l,"z","y",r,n),p[v+1]=1-rn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),p[v+0]=1-rn(x,l,"x","z",r,e),p[v+1]=rn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[v+0]=1-rn(x,l,"x","z",r,e),p[v+1]=1-rn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[v+0]=1-rn(x,l,"x","y",r,e),p[v+1]=1-rn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),p[v+0]=rn(x,l,"x","y",r,e),p[v+1]=1-rn(x,l,"y","x",r,t);break}}static fromJSON(e){return new il(e.width,e.height,e.depth,e.segments,e.radius)}}const br=new Map,at=16186879,pt=16757779,kt=15014971,Lt=2697301,Em=[16726361,16759826,3331545,16740018,11032317];class Qt extends ci{box(e,t,n,s,r,a,o,c=.06,l=0,u=0,h=0){c=c<.044||Math.min(s,r,a)<.154?0:Math.min(s*.49,r*.49,a*.49,c);const A=[s,r,a,c].join();br.has(A)||br.set(A,c?new il(s,r,a,1,c):new Hi(s,r,a).toNonIndexed());const p=br.get(A).attributes.position,g=new ze().makeRotationFromEuler(new Xn(l,u,h,"YXZ")).setPosition(e,t,n),x=Gn(),d=Gn(),f=br.get(A).attributes.normal,v=this.positions.length/3;this.custom??=[];for(let _=0;_<p.count;_++)x.fromBufferAttribute(p,_).applyMatrix4(g),d.fromBufferAttribute(f,_).transformDirection(g),this.indices.push(this.point(x.x,x.y,x.z,o)),this.custom.push(v+_,d.x,d.y,d.z);return this}geometry(){const e=super.geometry(),t=this.custom??[];for(let n=0;n<t.length;n+=4)e.attributes.normal.setXYZ(t[n],t[n+1],t[n+2],t[n+3]);return e}ball(e,t,n,s,r,a=s,o=s,c=9){return c=Math.min(c,s<.12?6:s<.3?7:14),this.organic(e,t,n,s,a,o,r,c,Math.ceil(c*.59),.013)}line(e,t,n,s,r=6){return this.sweep([[...e,n],[...t,n]],r,s)}post(e,t,n,s,r,a,o=s,c=9){return this.profile([[t,s,s,e,n],[t+r,o,o,e,n]],c,a)}attach(e,t=0,n=0,s=0,r=0,a=Pi){const o=this.mesh(a);return o.position.set(t,n,s),o.rotation.y=r,e.add(o),o}}function Di(i,e,t,n,s,r=pt){const a=i.positions.length;Qf(i,0,0,0,s,r,5,.58);for(let o=a;o<i.positions.length;o+=3){const c=i.positions[o+1],l=i.positions[o+2];i.positions[o]+=e,i.positions[o+1]=t-l,i.positions[o+2]=n+c}}function Cn(i,e,t,n,s=!1){i.post(e,0,t,.18*n,.88*n,8798527);for(let r=0;r<3;r++){const a=(.52+r*.83)*n,o=(1.1-r*.19)*n,c=(1.55-r*.1)*n;for(let l=0;l<2;l++){const u=l*.31*n,h=l?at:[357233,235392,1095817][r];i.surface(6,12,(A,p)=>{const g=[.42,.96,1,.88,.23,.03][A]*o*(1-.05*l),x=[.05,0,.07,.26,.81,1][A];return[e+De(p)*g,a+u+x*c+.068*n*(1-x)*De(p*6+l),t+we(p)*g,Ai(h,.69+x*.33+(A>2?.1:0))]})}if(s)for(let l=0;l<10;l++){const u=l*fs/10+r*.35;i.ball(e+o*.95*De(u),a+n*(.19+.12*De(3*u)),t+o*.95*we(u),n*.119,[kt,pt,703231,16732825,pt][l%5])}}s&&Di(i,e,n*3.78,t,n*.41)}function Xr(i,e,t,n,s,r){i.box(e,n*.43,t,n,n*.86,n,s).box(e,n*.79,t,n*1.08,n*.23,n*1.08,s),i.box(e,n*.46,t,n*.2,.93*n,1.1*n,r,.025).box(e,n*.46,t,1.1*n,n*.93,n*.2,r,.025);for(const a of[-1,1])i.sweep([[e,n*.94,t,.055],[e+a*n*.23,n*1.12,t,.065],[e+a*n*.3,n*.99,t,.055],[e,n*.94,t,.05]],7,r)}function wm(i,e,t){i.ball(e,.65,t,.79,at,.72,.77,16).ball(e,1.61,t,.586,at,.56,.586,16),i.post(e,1.12,t,.54,.21,kt,.55,24),i.box(e-.25,.933,t+.595,.213,.62,.12,kt,.05,-.41,0,-.26);for(const n of[-1,1])i.ball(e+.21*n,1.72,t+.532,.067,Lt),i.ball(e+.35*n,1.58,t+.47,.09,16746647,.055,.03),i.line([e+n*.61,.85,t],[e+n*1.13,1.4,t],.055,8533314),i.ball(e+n*1.12,1.4,t,.166,kt,.2);for(let n=0;n<2;n++)i.ball(e,.47+.3*n,t+.754,.075,Lt);i.sweep([[e,1.57,t+.55,.106],[e+.21,1.51,t+.94,.01]],10,16740385),i.post(e,2,t,.66,.1,Lt,.66,20).post(e,2.05,t,.41,.53,Lt,.47,18).post(e,2.1,t,.44,.15,kt,.46,18),i.ball(e,2.58,t,.46,at,.09,.46)}function Uo(i,e,t,n,s){for(let r=0;r<16;r++){const a=o=>[e+s*.38*n*(1-De(Math.max(0,o-10)*.56)),(.2*Math.min(10,o)+.38*we(Math.max(0,o-10)*.56))*n,t];i.line(a(r),a(r+1),.125*n,r%2?kt:at)}}function Hf(i,e,t,n,s,r,a){const o=[];for(let c=0;c<=a;c++){const l=e+(t-e)*c/a,u=n-r*we(Math.PI*c/a);o.push([l,u,s,.029]),i.post(l,u-.118,s,.044,.12,Lt),i.ball(l,u-.18,s,.093,[16721719,16763398,323324,16730279,6815540][c%5],.123)}i.sweep(o,5,Lt)}function Gf(i,e,t,n,s,r){i.ball(e,t,n,s,r,s*.88,s,13);for(let a=0;a<8;a++)i.ball(e+s*.81*De(a*.785),t-s*.32,n+s*.81*we(a*.785),s*.26,r)}function yr(i,e,t,n,s){i.post(e,0,t,.16*n,1.78*n,14256446,.68*n);for(let r=0;r<6;r++)i.post(e,(.34+.25*r)*n,t,(.3+.073*r)*n,.06*n,16758103,(.32+.073*r)*n);Gf(i,e,n*2,t,n*.84,s),i.ball(e,2.79*n,t,.21*n,kt)}function _m(i,e,t,n){i.post(e,0,t,.081*n,2.45*n,at),i.ball(e,2.47*n,t,.79*n,16720987,.79*n,.2*n,18);const s=[];for(let r=0;r<60;r++){const a=.0116*r;s.push([e+a*n*De(r*.24),n*(2.47+a*we(r*.24)),t+n*.17*Math.sqrt(1-a*a),.073*n])}i.sweep(s,7,at)}function kf(i,e,t,n){for(const s of[0,-1,1]){const r=n*(s?1.8:3.2);i.sweep([[e,0,t,.43*n],[e+s*n*.69,r*.72,t,.38*n],[e+s*n,r,t,.01]],5,s?8612351:59895)}}function ea(i,e,t,n,s,r,a,o=0){const c=document.createElement("canvas");c.width=640,c.height=Math.round(640*t/e);const l=c.getContext("2d"),u=new Af(c);u.colorSpace=Wt,u.anisotropy=4;const h=new zt(new hi(e,t),new Zo({map:u,transparent:!0,depthWrite:!1}));h.position.set(n,s,r),h.rotation.x=o,i.add(h);function A(){l.clearRect(0,0,c.width,c.height),l.save(),a(l,c.width,c.height),l.restore(),u.needsUpdate=!0}return A(),document.fonts.ready.then(A),h}function zf(i,e,t,n,s,r,a,o=.9,c=-.27){return ea(i,n,o,s,r,a,(l,u,h)=>{l.fillStyle="#232245",l.beginPath(),l.roundRect(0,0,u,h,h*.31),l.fill(),l.fillStyle=t,l.beginPath(),l.roundRect(9,7,u-18,h-20,h*.27),l.fill(),l.strokeStyle="#ffffff73",l.lineWidth=4,l.stroke(),l.font="900 "+Math.min(h*.67,u/(e.length*.8))+"px Montserrat, sans-serif",l.lineJoin="round",l.textBaseline="middle",l.textAlign="center",l.strokeStyle="#241836",l.lineWidth=h*.067,l.strokeText(e,u/2,h*.516,u*.9),l.fillStyle="white",l.fillText(e,u/2,h*.5,u*.9)},c)}function Bm(i,e){const t=new Qt,n=[8557739,15672654,7876607][i],s=[12967661,at,3800319][i],r=[10375463,kt,Lt][i];t.line([-.58,1.16,.54],[.58,1.16,.54],.086,r);for(const a of[-1,1])t.line([.48*a,1.16,.54],[.48*a,1.06,.63],.068,r),t.line([.48*a,1.06,.63],[a*.34,.29,1.23],.065,r),t.line([.39*a,.54,.99],[a*.34,.29,1.23],.081,s),t.box(a*(e/2-.06),.32,1.51,.115,.46,.74,n,.05,.27);t.box(0,.325,1.26,e,.63,.155,n,.07,-.27).box(0,.105,1.57,e,.12,.72,n),t.box(0,.115,1.92,e+.04,.102,.14,s,.044);for(let a=-2;a<=2;a++)t.box(e*a*.166,.349,1.175,.066,.455,.075,i?s:5858943,.03,-.27),t.ball(e*a*.166,.24,1.35,.042,i?pt:Lt);if(i===0)for(let a=0;a<13;a++)t.ball(Ne()*1.35-.675,.17,1.5+.31*Ne(),.019+Ne()*.052,11756082,.009,.034);if(i===1)for(let a of[-1,1])for(let o=0;o<4;o++)t.box((o+.5)*a*.25,.167,1.71,.1,.026,.32,at,.008,0,.41);if(i===2)for(const a of[-1,1]){for(let o=0;o<3;o++)t.sweep([[a*(1.34-.16*o),.34,1.23,.16],[a*(1.95-.24*o),.96-.19*o,1.11,.016]],5,o%2?pt:s);t.ball(a*1.4,.58,1.22,.125,pt)}return t.mesh(Pi)}function Sm(i){const e=new Ti,t=new Qt;t.sweep([[-1,0,0,.84],[-.96,0,0,.97],[-.88,0,0,1],[.88,0,0,1],[.96,0,0,.97],[1,0,0,.84]],32,i.color,[0,1,0]);for(const n of[-1,1]){const s=[];for(let r=0;r<78;r++){const a=r*.2,o=.045+a*.058;s.push([n*(1.01-.074*o**14),o*De(a),o*we(a),.057])}t.sweep(s,7,i.stripe)}for(let n=0;n<65;n++){const s=Ne()*fs;t.ball(Ne()*1.81-.905,De(s),we(s),.046,Em[n%5],.039,.056,6)}return t.attach(e,0,0,0,0,Lf),e}function Vf(){const i=Pi.clone();return i.onBeforeCompile=Pi.onBeforeCompile,i.customProgramCacheKey=Pi.customProgramCacheKey,i}function Fa(i,e,t,n,s,r,a){const{x:o,z:c,angle:l}=ks[e],u=new Ti,h=new Qt;u.position.set(o,0,c),u.rotation.y=l,i.add(u);const A=e==="sell";h.box(0,.21,0,3.65,.42,2.15,s,.11);for(let p=0;p<6;p++)h.box(0,.51+p*.33,-.78,3.23,.315,.22,p%2?11494734:12086609);for(const p of[-1,1]){for(const g of[-1,1])h.post(p*1.52,.14,.78*g,.151,2.58,s);h.post(p*1.52,.27,.78,.17,1.84,t);for(let g=0;g<5;g++)h.post(p*1.52,.64+g*.36,.78,.174,.17,at);h.box(p*1.35,.74,.1,.4,1,1.4,t)}h.box(0,.74,.7,3.1,.96,.46,t),h.box(0,1.19,.72,3.56,.2,.74,pt),h.box(0,1.285,.93,3.54,.1,.38,at),h.box(0,.76,.987,2.7,.53,.08,s);for(let p=-1;p<=1;p++)Di(h,p*.62,.765,1.055,p?.19:.258,pt);h.box(0,2.535,0,3.86,.23,2.17,s,.1),h.box(0,2.55,1.33,3.93,.13,.24,pt,.055);for(let p=-4;p<=4;p++){const g=p%2?n:t;h.box(p*.43,2.79,.48,.435,.23,2.31,g,.05,.305),h.ball(p*.43,2.39,1.54,.218,g,.21,.139),h.ball(p*.435,3.08+Ne()*.045,.07,.307,at,.116,.235)}h.box(0,3,-.51,3.96,.34,2.01,at,.16,.146),h.box(0,3.56,-.13,3.55,1.04,.35,s,.15),h.box(0,4.12,-.13,3.69,.19,.53,at,.094);for(const p of[-1,1])h.box(p*1.48,.77,.974,.086,.84,.086,pt),h.post(p*1.55,2.01,1.29,.118,.24,16770439),h.post(p*1.55,2.24,1.29,.15,.09,s),h.post(p*1.55,1.98,1.29,.14,.065,s),h.box(p*1.59,1.15,0,.16,.125,1.63,n);if(A){for(let p=-2;p<=2;p++)Gf(h,p*.464,1.46,.77,.237,[16241028,16734088,4390859,9523507,16774623][p+2]);for(const p of[-1,1])h.box(p*1.18,3.16,.36,.34,.32,.33,pt)}else if(e==="shop")for(let p=-1;p<=1;p++){const g=p*.79;h.line([g-.14,1.33,.46],[g+.13,2.18,.43],.05,6895658),h.box(g+.13,2.13,.43,.38,.14,.14,pt,.04,0,0,-.25),h.box(g-.14,1.58,.67,.596,.53,.18,[7771054,kt,10437375][p+1],.08,0,0,-.21),h.box(g-.18,1.36,.69,.614,.11,.22,at,.05,0,0,-.21)}else{for(const p of[-1,1])h.line([.94*p,1.67,1.18],[.94*p,.17,1.96],.08,Lt),h.line([.94*p,1.39,1.35],[.94*p,1.17,2.02],.092,pt),h.ball(.94*p,1.17,2.02,.1,Lt);h.box(0,1.61,1.14,2.09,.57,.19,Lt,.086,-.36),h.box(0,1.61,1.26,1.71,.37,.08,4913914,.04,-.36);for(let p=0;p<6;p++)h.box(-.6+p*.242,1.55+p*.018,1.32,.154,.066+p*.035,.065,164017,.018)}h.attach(u,0,0,0,0,Vf()),u.userData.occluder={x:o,z:c},A&&u.scale.setScalar(.94),zf(u,r,a,3.46,0,3.6,.24,.966)}function Ua(i,e,t){const{x:n,z:s,w:r,d:a}=Tn[e],o=new Qt;if(o.box(0,.022,0,r+.17,.066,a+.17,at,.031).box(0,.063,0,r,.068,a,t,.032),e==="speed"){o.box(0,.097,0,1.99,.095,a,Lt);for(let l=0;l<11;l++)o.box(0,.151,-1.02+l*.2,1.82,.013,.158,5330805,.005)}const c=new Ti;c.position.set(n,0,s),c.rotation.y=Tn[e].angle,i.add(c),o.attach(c),ea(c,r,a,0,.167,0,(l,u,h)=>{if(l.strokeStyle="white",l.lineJoin="round",l.lineWidth=9,l.setLineDash([36,19]),l.beginPath(),l.roundRect(13,13,u-26,h-26,36),l.stroke(),l.setLineDash([]),l.fillStyle="#fff",e==="sell")l.font="900 145px Montserrat, sans-serif",l.textAlign="center",l.textBaseline="middle",l.strokeStyle="#06885b",l.strokeText("SELL",u/2,h*.525),l.fillText("SELL",u/2,h*.51);else for(let A=0;A<2;A++)l.beginPath(),l.lineWidth=32,l.lineCap="round",l.moveTo(u/2-92,h*.483+A*91),l.lineTo(u/2,h*.336+A*91),l.lineTo(u/2+92,h*.483+A*91),l.stroke()},-Math.PI/2)}function Cm(i){const e=new Qt;e.box(0,-.42,0,55,.65,42,11983348,0);for(let r=-7;r<=6;r++)for(let a=-11;a<=11;a++){const o=a*1.367+r%2*.6835,c=r*1.23+1.228;e.box(o,-.109,c,1.365,.217,1.228,Ai(Math.abs(o)<3.46?14545919:13429503,.935+.062*Ne()),.066)}e.attach(i,0,0,0,0,Lf),Fa(i,"shop",4347637,5560831,2503022,"SHOVELS","#3771ec"),Fa(i,"speed",15871556,16750658,9446455,"TRAIN","#ec3d33"),Fa(i,"sell",305794,7664829,1068643,"SELL","#00ac72"),Ua(i,"shop",3640568),Ua(i,"speed",16739646),Ua(i,"sell",1695625);const t=new Qt;for(const r of[-1,1]){for(let a=0;a<9;a++){const o=a*2.06-7.92;t.box(r*14.05,.87,o,2.37,2.05,2.1,8898286,.14),t.ball(r*14,1.89,o,1.38,at,.38,1.56),a%3===1&&Cn(t,r*14.5,o,1.02+Ne()*.35)}for(let a=0;a<6;a++){const o=r*(5.38+a*1.68);t.box(o,.8,-8.91,1.76,1.99,1.74,9095408,.13),t.ball(o,1.79,-8.88,1.17,at,.34,1.02)}Cn(t,r*11.4,-7.55,1.32,!0),Cn(t,r*6.12,-8.91,1.12),Uo(t,r*11.8,-4.95,.97,-r);for(let a=0;a<10;a++){const o=r*(a+.48)*1.46;t.ball(o,.35,8.74+Ne()*.23,1.24,at,.59,1.02),t.box(o,.14,9.06,1.49,.98,1.49,7976942)}}const n=new Qt;n.ball(-8.54,.05,4.41,2.62,at,.32,1.55),Cn(n,-9.46,4.12,1.15,!0),wm(n,-6.72,4.1),Xr(n,-8.39,4.99,.94,kt,pt),Xr(n,-7.51,5.29,.68,4747242,pt);const s=n.attach(i,0,0,0,0,Vf());s.userData.occluder={x:-8.63,z:4.28},Cn(t,12.78,5.93,1.26,!0);for(let r=0;r<150;r++){const a=Ne()*25-12.5,o=Ne()*15-7.71,c=.016+.045*Ne();t.ball(a,.012,o,c,Ne()>.43?16777215:11917817,.012,c,6)}t.attach(i);for(const{x:r,z:a}of[...Object.values(ks),{x:-8.26,z:4.25}])$r(i,r,.013,a,3.55,2.42,.39,3425670);for(const[r,a,o]of[[-3.92,3.14,1.89],[3.64,-2.34,1.44],[.78,5.89,1.14],[-3.95,-4.64,1.09],[1.81,1.01,.61]])ea(i,o,o,r,.01,a,(c,l,u)=>{c.translate(l/2,u/2),c.strokeStyle="#ffffffb0",c.lineCap="round",c.lineWidth=35;for(let h=0;h<6;h++)c.rotate(Math.PI/3),c.beginPath(),c.moveTo(0,0),c.lineTo(0,264),c.moveTo(-79,213),c.lineTo(0,142),c.lineTo(79,213),c.stroke()},-Math.PI/2)}function bm(i,e){const t=it[e].start,n=it[e+1]?.start??yt+7;for(let s=t;s<n;s+=9){const r=new Qt;for(const o of[-1,1])for(let c=0;c<5&&!(s+c*1.8>=n);c++){const l=-s-c*1.8-.9,u=2.93+Ne()*2.7;if(r.box(o*(8.13+Ne()*.43),u*.5-1,l,3.2,u+1.6,2.35,[6469107,11632086,5464254][e],.24),r.ball(o*8,u-.22,l,1.89,at,.61,1.54),r.box(o*5.71,.05,l,2.48,.88,2.12,[8834047,16745919,2474961][e],.16),r.ball(o*5.64,.47,l,1.164,at,.34,1.27),c%2===0){const h=.81+Ne()*.49,A=[[Cn,yr,Uo],[_m,yr,Cn],[kf,Cn,yr]][e][(c/2+(o>0?1:0)+Math.floor(s/9))%3],p=A===Uo?-o:A===yr?it[e].color:Ne()>.47;A(r,o*5.84,l,h,p)}else for(let h=0;h<3;h++)r.ball(o*(4.92+Ne()*.68),.61,l+h*.28,.28+Ne()*.19,it[e].color);c%2&&Cn(r,o*8.91,l,1.79)}const a=r.attach(i);a.userData.section=-s-4.5}}function ym(i,e,t){const n=-e.start,s=new Qt;for(const l of[-1,1]){const u=l*4.56;s.post(u,0,n,.4,.57,Lt);for(let h=0;h<10;h++)s.post(u,.51+h*.352,n,.235,.353,h%2?at:kt);s.post(u,3.93,n,.318,.18,pt),s.ball(u,4.29,n,.31,pt),Di(s,u,4.63,n,.43),s.ball(u,.14,n,.72,at,.3,.63)}const r=new Qt;Hf(r,-4.57,4.57,4.14,n,.83,21);const a=r.attach(i);if(a.material=Pi.clone(),a.material.transparent=!0,a.userData.gate=n,s.attach(i),!t)return;const o=new Qt;for(let l=-11;l<=11;l++)o.box(l*.39,1,0,.39,.24,.2,l%2?at:kt,.02);const c=o.attach(i,0,0,n);return zf(c,e.strength+" STR + "+qt[t].name,"#623ab5",4.91,0,1.21,.195,.71),c}function Tm(i){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,512,512);for(let s=0;s<12;s++){const r=s*512/12,a=t.createLinearGradient(0,r,0,r+43);a.addColorStop(0,i?"#e8d4dc":"#b4d8f4"),a.addColorStop(.19,"#fff"),a.addColorStop(.8,i?"#fffaf4":"#f6fdff"),a.addColorStop(1,i?"#eddce9":"#c6eaff"),t.fillStyle=a,t.fillRect(0,r,512,43)}for(let s=0;s<170;s++){const r=Ne()*512,a=Ne()*512;t.save(),t.translate(r,a),t.rotate(Ne()*fs),t.fillStyle=["#eb3665","#ffffff","#6aaaea","#ac542b","#ff8541","#46dfcd"][Math.floor(Ne()*6)],i||(t.fillStyle=["#2ba9ed","#ffffff","#62cfed","#ff74a2","#7072ff"][s%5]),i===2&&s%2===0&&(t.fillStyle="#5e3247"),t.beginPath(),t.roundRect(-2,-4,4.22,9+Ne()*5,2),t.fill(),t.restore()}const n=new Af(e);return n.wrapT=n.wrapS=Nr,n.colorSpace=Wt,n.anisotropy=4,n}function Im(i){const e=[],n=it[0].start;for(let h=0;h<it.length;h++){const A=it[h],p=it[h+1]?.start??yt+7,g=(p-A.start)*4,x=new hi(Ro*2,g/4,36,g).rotateX(-Math.PI/2),d=Tm(h);d.repeat.set(1,g/36);const f=new zt(x,new To({map:d,color:A.color}));f.position.z=-(A.start+p)/2,f.receiveShadow=!0,i.add(f);const v=x.attributes.position,_=x.attributes.uv;for(let C=0;C<=g;C++){const S=(p-n)*4-C;for(let m=0;m<=36;m++){const B=C*37+m,R={pos:v,k:B,g:x,i:h,until:0,h:.234+.015*we(S*2.094)+.019*we(m*.77+S*.17)+Ne()*.016};v.setY(B,R.h),_.setX(B,_.getX(B)+we(C*.2)*.012),_.setY(B,_.getY(B)+.48/g*we(m*.41+C*.095)),e[S*37+m]=R}}x.computeVertexNormals();const M=new zt(new hi(9.2,g/4+.13).rotateX(-Math.PI/2),new To({color:[9753338,16571370,12386290][h]}));M.receiveShadow=!0,M.position.set(0,-.018,f.position.z),i.add(M)}const s=new Set,r=new Set;function a(h,A){h.pos.setY(h.k,A),r.add(h.g)}let o=0,c=-1;function l(h,A,p,g,x){const d=qs(p);if(d<0)return 0;d!==c&&(c=d,o=0);let f=0;const v=qt[h.tool].width,_=De(g),M=-we(g);for(let C=-v/2;C<=v/2;C+=.15)for(let S=.24;S<=1.47;S+=.18){const m=Math.round((A+C*_-S*M+Ro)*4),B=Math.round((-p-C*M-S*_-n)*4);if(m<0||m>36||B<0)continue;const R=e[B*37+m];!R||R.i!==d||R.until||(R.until=x+18,s.add(R),a(R,-.036),o++,o>=4&&(f+=pm(h,d,1),o=0))}return f}function u(h,A=!1){A&&(o=0);for(const p of s)(A||h>=p.until)&&(p.until=0,a(p,p.h),s.delete(p));for(const p of r)p.attributes.position.needsUpdate=!0,p.computeVertexNormals();r.clear()}return{cut:l,update:u}}function Dm(i){const e=new Float32Array(930);for(let s=0;s<e.length;s+=3)e[s]=Ne()*30-15,e[s+1]=Ne()*13,e[s+2]=Ne()*30-22;const t=new mn;t.setAttribute("position",new gn(e,3));const n=new Dd(t,new hf({color:16777215,size:.088,transparent:!0,opacity:.87,depthWrite:!1}));return n.frustumCulled=!1,i.add(n),function(s,r,a){for(let o=0;o<e.length;o+=3)e[o]+=.23*we(a+o)*s,e[o+1]-=s*(.63+.13*(o%5)),e[o+1]<0&&(e[o+1]=12),e[o+2]=r+((e[o+2]-r+22)%30+30)%30-22;t.attributes.position.needsUpdate=!0}}function Rm(i){Cm(i);const e=ea(i,1.48,1.68,0,.08,-4.13,(g,x,d)=>{g.lineJoin="round",g.lineCap="round";for(let f=0;f<2;f++){g.beginPath(),g.moveTo(x*.19,d*(.4+.345*f)),g.lineTo(x*.5,d*(.184+.345*f)),g.lineTo(x*.81,d*(.4+.345*f));for(const[v,_]of[["#283966",131],["#ffffff",104],["#ffbc09",76]])g.strokeStyle=v,g.lineWidth=_,g.stroke()}},-Math.PI/2),t=it.map((g,x)=>(bm(i,x),ym(i,g,x))),n=Im(i),s=Dm(i),r=new Qt;for(let g=-4;g<=4;g++)Cn(r,g*2.23,-yt-9.2,1.65+Ne()*.8,!0),r.ball(g*1.36,.27,-yt-6.6,1.51,at,.93,1.63),r.box(g*1.36,.25,-yt-6.8,1.68,1.23,2,8832506);for(const g of[-1,1]){const x=g*3.94;kf(r,x,-yt-4.65,1.32),r.post(x,.08,-yt-3.9,.32,3.69,Lt);for(let d=0;d<9;d++)r.post(x,d*.419+.14,-yt-3.9,.33,.21,d%2?at:pt);Di(r,x,4.25,-yt-3.9,.64),Xr(r,x-g*.79,-yt-4,.96,kt,pt),Xr(r,x-g*1.61,-yt-4.35,.76,9316577,pt)}Hf(r,-3.94,3.94,3.77,-yt-3.9,.86,19),Di(r,0,3.32,-yt-3.72,.61),r.attach(i);const a=[],o=new Qt;o.sweep([[0,0,-.08,.298],[0,0,-.06,.345],[0,0,.057,.345],[0,0,.09,.307]],20,pt),o.sweep([[0,0,.081,.28],[0,0,.101,.269]],20,16351232),Di(o,0,0,.11,.222,16772169);const c=o.mesh(Pi);for(let g=11;g<yt-2;g+=3.5){const x=c.clone(),d=2.72*we((g-9)*.37);i.add(x);const f=$r(i,d,.29,-g,.51,.34,.41,10441273);a.push({mesh:x,x:d,z:-g,shadow:f,phase:g,state:"free",until:0})}const l=new Qt;Di(l,0,0,0,1.23),a.push({mesh:l.attach(i,0,1,-yt+1.3),x:0,z:-yt+1.3,phase:1,state:"free",summit:!0,until:0});const u=i.children.filter(g=>g.userData.occluder),h=i.children.filter(g=>g.userData.section!==void 0),A=i.children.filter(g=>g.userData.gate!==void 0);function p(g,x,d,f,v){for(const _ of u){const{x:M,z:C}=_.userData.occluder,S=Math.abs(x.x-M)<2.32&&C-x.z>.45&&C-x.z<5.7;S!==_.userData.faded&&(_.userData.faded=S,_.traverse(m=>{m.isMesh&&(m.material.transparent=S||!!m.material.map,m.material.opacity=S?.22:1,m.material.needsUpdate=!0)}))}for(const _ of h)_.visible=x.z-_.userData.section<23&&x.z-_.userData.section>-14;for(const _ of A)_.material.opacity=Ri.smoothstep(x.z-_.userData.gate,-1.1,.9),_.visible=_.material.opacity>0;e.visible=x.z>-2.8&&!g.roll.some(Boolean),e.position.z=-5.05+.105*we(4*d),s(f,x.z,d),n.update(d),t.forEach((_,M)=>{_&&(_.visible=!Yr(g,M))});for(const _ of a){const M=Math.hypot(x.x-_.x,x.z-_.z);_.until&&d>_.until&&M>3&&(_.until=0),!_.until&&M<1.14&&(_.until=d+(_.summit?75:19),v(_)),_.state=_.until?"cooldown":"free",_.mesh.visible=!_.until&&Math.abs(_.z-x.z)<20,_.shadow&&(_.shadow.visible=_.mesh.visible),_.mesh.position.set(_.x,(_.summit?1.83:1.04)+.133*we(3*d+_.phase),_.z),_.mesh.rotation.set(-.35,.79*we(2*d+_.phase),.12*we(d+_.phase))}}return{road:n,update:p,pickups:a}}$g();const zn=document.querySelector("canvas"),Gt=Gg(zn),zs=im(Gt.enable),Vs=new Lg({canvas:zn,alpha:!1,antialias:!0,powerPreference:"high-performance"});Vs.shadowMap.enabled=!0;Vs.shadowMap.type=Is;const In=new xd,fi=new dn(39,1,.18,63);In.background=new Qe(12576767);In.fog=new Jo(11985919,21,44);const gi=new wf(16773845,1.76);gi.castShadow=!0;gi.shadow.mapSize.set(1024,1024);gi.shadow.normalBias=.021;gi.shadow.bias=-22e-5;gi.shadow.radius=2.16;const Pm=kg(gi,fi);In.add(gi,gi.target,new Od(16119551,10268671,1.72),new wf(16767999,.39));const Wf="snow-roll-simulator.v1";let je,us=!1;try{je=Dc(JSON.parse(localStorage.getItem(Wf)))}catch{je=Dc()}function ds(){try{localStorage.setItem(Wf,JSON.stringify(je)),us=!1}catch{us=!1}}addEventListener("pagehide",ds);document.addEventListener("visibilitychange",()=>{document.hidden&&ds()});setInterval(()=>{us&&ds()},2200);const Fi=Mm(),Yn=vm(je,zn,{travel:Nm,tap:Kf,success(){Gt.unlock(),Gt.land(!0),ds()}}),Tr=Rm(In),Fm=Uint8Array.from(atob(Ng.split(",")[1]),i=>i.charCodeAt(0)).buffer,Yf=qg(Fm),ui=Yf.body;In.add(ui);const Fs=new Qt;for(const i of[-1,1])Fs.ball(i*.135,.222,.436,.043,Lt,.071,.036),Fs.ball(i*.135-.008,.244,.468,.013,16777215),Fs.ball(i*.225,.156,.394,.06,16742460,.027,.018);Fs.sweep([[-.073,.148,.435,.014],[0,.114,.436,.016],[.073,.148,.435,.014]],7,Lt);Fs.attach(ui.skeleton.bones[2]);const ta=new Qt;ta.profile([[.29,.29,.281],[.32,.375,.35],[.462,.364,.334],[.478,.28,.259]],22,kt);ta.box(-.19,.178,-.29,.185,.47,.107,kt,.042,-.14,0,-.28);ta.box(-.232,.033,-.323,.19,.069,.113,16773070,.016,-.14,0,-.28);ta.attach(ui.skeleton.bones[1]);const Xf=qt.map((i,e)=>Bm(e,i.width)),Jf=it.map(Sm);ui.add(...Xf,...Jf);const Um=$r(In,0,.014,0,.79,.561,.64,2629716),La=$r(ui,0,.019,1.99,1.4,.88,.45,3810923),ri=jg(In),Lm=tm(zn,Kf),{damp:bi,clamp:Ws}=Ri,Tt={x:0,z:.16};let wn=-.48,Ys=0,Xs=0,ni=0,ii=0,_n=0,Na=0,Hn=0,Rc="",Ts=0,Pc=0,On=0,Fc=0,Ss=0,qf,Uc,Us=!0,Zf=245e4;function sl(){const{width:i,height:e}=tl();fi.aspect=i/e,qf=22.25*Math.max(1,Math.min(1.54,(1.72/fi.aspect)**.84)),fi.updateProjectionMatrix(),Vs.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(Zf/(i*e)))),Vs.setSize(i,e,!1),Us=!0}sl();addEventListener("resize",sl);function Kf(i){if(Yn.open||zs.suspended)return;zs.playing(),Gt.unlock();const e=Po(je);je.strength+=e,us=!0,Ts=1,Gt.pickup(1+je.strength%3);const t=tl(),n=i?t.rotated?i.clientY:i.clientX:t.width*.53,s=i?t.rotated?t.height-i.clientX:i.clientY:t.height*.47;Yn.popup("+"+e,"muscle",Ws(n,57,t.width-57)+"px",Ws(s,95,t.height-30)+"px")}function Nm(i){i>=0&&i>je.best||(Gt.unlock(),Gt.send(),Fi.update(10),Tt.x=i===-2?Tn.sell.x-Tn.sell.w/2-1.04:0,Tt.z=i===-2?Tn.sell.z:i===-1?0:-it[i].start-2.45,wn=i===-2?-.64:Math.PI,ni=ii=Hn=0,Ys=Tt.x,Xs=Tt.z,zn.dispatchEvent(new Event("suspendinput")),ri.burst(Tt.x,1,Tt.z,!0))}function Qm(i){const e=Fi.time>0,t=i.summit?1500:[5,18,60][qs(i.z)]*Fi.pickup();!e&&Fi.time&&(je.rushes++,Yn.toast("Coin rush! Double coins + speed"),Gt.land(!0)),je.cash+=t,us=!0,i.summit?(je.stars++,Yn.toast("Summit star! +1,500 coins"),Gt.land(!0)):(je.coins++,Gt.pickup(4),Yn.popup("+"+t,"coin")),ri.burst(i.x,1,i.z,i.summit)}function jf(i){_n+=i,Uf.value=_n,Fi.update(Tt.z>-it[0].start+1?10:i);const[e,t]=Lm(),n=mm(je,Tt.z)*(Fi.time?1.25:1);(e||t)&&zs.playing(),ni=bi(ni,n*e,17,i),ii=bi(ii,n*t,17,i);const{x:s,z:r}=Tt;xm(je,Tt,ni*i,ii*i);const{x:a,z:o}=Tt,c=qs(o),l=Math.hypot(a-s,o-r),u=i?Math.min(1,l/(i*n)):0,h=wn;if(u>.06){const M=Math.atan2(ni,ii)-wn;wn+=Math.atan2(we(M),De(M))*(1-Math.exp(-i*18))}c>je.best&&(je.best=c,ds(),Gt.land(!0),ri.burst(a,1,o,!0));const A=rs(Tt,Tn.shop)?"shop":rs(Tt,Tn.speed)?"speed":"";if(A&&A!==Rc&&(Yn.show(A),ni=ii=0,Hn=0),Rc=A,u>.07&&c>=0){const M=an(je);Tr.road.cut(je,a,o,wn,_n)&&(us=!0,an(je)===qt[je.tool].capacity&&M<an(je)?(Gt.land(!0),ri.burst(a,1,o,!0)):_n>Fc&&(Gt.pickup(1+Math.floor(an(je)/qt[je.tool].capacity*4)),Fc=_n+.51),ri.footstep(a+we(wn)*1.3,o+De(wn)*1.3,!1))}if(Hn=gm(je,Tt,Hn,i),Hn>=Vr){On=0;const M=Am(je);Hn=0,ds(),Gt.land(!0),ri.burst(a,1,o,!0),Yn.toast("Sold! +"+M.base+(M.bonus?"  +"+M.bonus+" order bonus":" coins")),Tr.road.update(_n,!0)}Tr.update(je,Tt,_n,i,Qm);const p=c>=0?.074:A||rs(Tt,Tn.sell)?.14:0;ui.position.set(a,p+Ts*.091,o),ui.rotation.y=wn,Um.position.set(a,c>=0?.294:p+.018,o);const g=Yf.animate(_n,i,u,!0,0,(wn-h)/Math.max(.001,i),ni,ii);ui.skeleton.bones[2].rotation.x-=.217*(1-u),Ts=bi(Ts,0,11,i),u>.2&&Math.floor(g.step/Math.PI)!==Na&&(Na=Math.floor(g.step/Math.PI),Gt.foot("grass",u,Na%2?.16:-.16),ri.footstep(a,o,!1));const x=qt[je.tool];Ss=bi(Ss,Hn/Vr,13,i);const f=1-.35*(c<0&&a>5&&o>1?Math.max(0,we(wn))*Ws((a-5)/3,0,1):0);Xf.forEach((M,C)=>{M.visible=C===je.tool,M.position.y=g.lift*.57,M.rotation.x=-Ts*.145-.21*Ss,M.scale.z=f}),On=bi(On,an(je)?.21+.89*Math.sqrt(an(je)/x.capacity):0,14,i),Pc+=l/Math.max(.23,On);const v=je.roll.findLastIndex(M=>M>0);Jf.forEach((M,C)=>{M.visible=C===v,M.visible&&(M.position.set(0,.137+On+.48*Ss,(1.51+On*.82)*f),M.scale.set(x.width*.49,On,On).multiplyScalar(1-.78*Ss),M.rotation.x=Pc,La.position.set(0,c>=0?.219:.022,M.position.z),La.scale.set(x.width*.83,1,On*1.64))}),La.visible=v>=0,Yn.update(Tt,Hn,Fi),ri.update(_n,i,Tr.pickups);const _=Ws((1.5-fi.aspect)*.8,.32,1);Ys=bi(Ys,a*_+ni*.05,7,i),Xs=bi(Xs,Math.min(o,5.8)+ii*.09,8,i),$f()}const Qa=Gn();function $f(){Qa.set(Ys,.68,Xs-1.46);const i=qf*(1-.17*Ri.smoothstep(-Xs,2,12));i!==Uc&&(Us=!0,Uc=i,In.fog.near=i+4,In.fog.far=i+21),fi.position.set(Ys,.68+i*.606,Qa.z+i*.795),fi.lookAt(Qa),Pm(Us),Us=!1,Vs.render(In,fi)}let Lc=performance.now(),Nc=0,Oa=0;function eu(i){const e=Ws((i-Lc)/1e3,0,.08);Lc=i,!document.hidden&&!zs.suspended&&(Yn.open?(Hn=0,Us&&$f()):(jf(e),e>0&&_n>2&&(Oa+=e,++Nc===80&&(Oa>2.45&&zn.width*zn.height>68e4&&(Zf=Math.max(64e4,Math.floor(zn.width*zn.height*.72)),sl()),Nc=Oa=0)))),requestAnimationFrame(eu)}jf(0);zs.ready();requestAnimationFrame(eu);

(()=>{var vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zd=0,sh=1,Kd=2;var Us=1,Jd=2,Aa=3,xs=0,yn=1,yt=2,Bs=0,Ca=1,zt=2,ah=3,rh=4,Qd=5;var Fs=100,ef=101,tf=102,nf=103,sf=104,af=200,rf=201,of=202,lf=203,oh=204,lh=205,cf=206,hf=207,uf=208,df=209,ff=210,pf=211,mf=212,gf=213,vf=214,Lo=0,Io=1,Do=2,da=3,No=4,ko=5,Uo=6,Bo=7,ch=0,yf=1,xf=2,Ti=0,hh=1,uh=2,dh=3,fh=4,ph=5,mh=6,gh=7;var vh=300,Os=301,Ra=302,cl=303,hl=304,Fo=1e3,bi=1001,Oo=1002,tn=1003,_f=1004;var Tr=1005;var gn=1006,ul=1007;var qi=1008;var Mn=1009,yh=1010,xh=1011,Pa=1012,dl=1013,si=1014,Wn=1015,ai=1016,fl=1017,pl=1018,zs=1020,_h=35902,bh=35899,wh=1021,Mh=1022,ri=1023,Gi=1026,Xi=1027,ml=1028,gl=1029,_s=1030,vl=1031;var yl=1033,Er=33776,Ar=33777,Cr=33778,Rr=33779,xl=35840,_l=35841,bl=35842,wl=35843,Ml=36196,Sl=37492,Tl=37496,El=37488,Al=37489,Pr=37490,Cl=37491,Rl=37808,Pl=37809,Ll=37810,Il=37811,Dl=37812,Nl=37813,kl=37814,Ul=37815,Bl=37816,Fl=37817,Ol=37818,zl=37819,Gl=37820,Hl=37821,Vl=36492,Wl=36494,$l=36495,ql=36283,Xl=36284,Lr=36285,Yl=36286;var ir=2300,zo=2301,Ro=2302,jc=2303,Zc=2400,Kc=2401,Jc=2402;var bf=3200;var jl=0,wf=1,Yi="",$t="srgb",sr="srgb-linear",ar="linear",gt="srgb";var Po=7680;var Mf=519,Sf=512,Tf=513,Ef=514,Sh=515,Af=516,Cf=517,Th=518,Eh=519,Rf=35044;var Ah="300 es",Gn=2e3,fa=2001;function Cg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Rg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function rr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pf(){let n=rr("canvas");return n.style.display="block",n}var yd={},pa=null;function Ch(...n){let e="THREE."+n.shift();pa?pa("log",e,...n):console.log(e,...n)}function Lf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Be(...n){n=Lf(n);let e="THREE."+n.shift();if(pa)pa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ze(...n){n=Lf(n);let e="THREE."+n.shift();if(pa)pa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function er(...n){let e=n.join(" ");e in yd||(yd[e]=!0,Be(...n))}function If(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var Df={[Lo]:Lo,[Do]:Uo,[No]:No,[da]:ko,[Io]:Io,[Uo]:Do,[Bo]:Bo,[ko]:da},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xd=1234567,tr=Math.PI/180,ma=180/Math.PI;function La(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Rh(n,e){return(n%e+e)%e}function Pg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Lg(n,e,t){return n!==e?(t-n)/(e-n):0}function nr(n,e,t){return(1-t)*n+t*e}function Ig(n,e,t,i){return nr(n,e,1-Math.exp(-t*i))}function Dg(n,e=1){return e-Math.abs(Rh(n,e*2)-e)}function Ng(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function kg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ug(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Bg(n,e){return n+Math.random()*(e-n)}function Fg(n){return n*(.5-Math.random())}function Og(n){n!==void 0&&(xd=n);let e=xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zg(n){return n*tr}function Gg(n){return n*ma}function Hg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Vg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ph(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Wg(n,e,t,i,s){let a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+i)/2),u=r((e+i)/2),p=a((e-i)/2),d=r((e-i)/2),m=a((i-e)/2),h=r((i-e)/2);switch(s){case"XYX":n.set(o*u,l*p,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*p,o*c);break;case"ZXZ":n.set(l*p,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*h,l*m,o*c);break;case"YXY":n.set(l*m,o*u,l*h,o*c);break;case"ZYZ":n.set(l*h,l*m,o*u,o*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Lh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nf(n,e){if(e.constructor===Float32Array)return n;let t=Lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function kf(n,e){if(e.constructor===Float32Array)return n;let t=Lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var oi={DEG2RAD:tr,RAD2DEG:ma,generateUUID:La,clamp:Qe,euclideanModulo:Rh,mapLinear:Pg,inverseLerp:Lg,lerp:nr,damp:Ig,pingpong:Dg,smoothstep:Ng,smootherstep:kg,randInt:Ug,randFloat:Bg,randFloatSpread:Fg,seededRandom:Og,degToRad:zg,radToDeg:Gg,isPowerOfTwo:Hg,ceilPowerOfTwo:Vg,floorPowerOfTwo:Ph,setQuaternionFromProperEuler:Wg,normalize:kf,denormalize:Nf},Uh=class Uh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uh.prototype.isVector2=!0;var Ce=Uh,Pn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],d=a[r+0],m=a[r+1],h=a[r+2],v=a[r+3];if(p!==v||l!==d||c!==m||u!==h){let f=l*d+c*m+u*h+p*v;f<0&&(d=-d,m=-m,h=-h,v=-v,f=-f);let g=1-o;if(f<.9995){let x=Math.acos(f),S=Math.sin(x);g=Math.sin(g*x)/S,o=Math.sin(o*x)/S,l=l*g+d*o,c=c*g+m*o,u=u*g+h*o,p=p*g+v*o}else{l=l*g+d*o,c=c*g+m*o,u=u*g+h*o,p=p*g+v*o;let x=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=x,c*=x,u*=x,p*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=a[r],d=a[r+1],m=a[r+2],h=a[r+3];return e[t]=o*h+u*p+l*m-c*d,e[t+1]=l*h+u*d+c*p-o*m,e[t+2]=c*h+u*m+o*d-l*p,e[t+3]=u*h-o*p-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),p=o(a/2),d=l(i/2),m=l(s/2),h=l(a/2);switch(r){case"XYZ":this._x=d*u*p+c*m*h,this._y=c*m*p-d*u*h,this._z=c*u*h+d*m*p,this._w=c*u*p-d*m*h;break;case"YXZ":this._x=d*u*p+c*m*h,this._y=c*m*p-d*u*h,this._z=c*u*h-d*m*p,this._w=c*u*p+d*m*h;break;case"ZXY":this._x=d*u*p-c*m*h,this._y=c*m*p+d*u*h,this._z=c*u*h+d*m*p,this._w=c*u*p-d*m*h;break;case"ZYX":this._x=d*u*p-c*m*h,this._y=c*m*p+d*u*h,this._z=c*u*h-d*m*p,this._w=c*u*p+d*m*h;break;case"YZX":this._x=d*u*p+c*m*h,this._y=c*m*p+d*u*h,this._z=c*u*h-d*m*p,this._w=c*u*p-d*m*h;break;case"XZY":this._x=d*u*p-c*m*h,this._y=c*m*p-d*u*h,this._z=c*u*h+d*m*p,this._w=c*u*p+d*m*h;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10],d=i+o+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(a-c)*m,this._z=(r-s)*m}else if(i>o&&i>p){let m=2*Math.sqrt(1+i-o-p);this._w=(u-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(a+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-i-p);this._w=(a-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+p-i-o);this._w=(r-s)/m,this._x=(a+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bh=class Bh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),u=2*(o*t-a*s),p=2*(a*i-r*t);return this.x=t+l*c+r*p-o*u,this.y=i+l*u+o*c-a*p,this.z=s+l*p+a*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cc.copy(this).projectOnVector(e),this.sub(Cc)}reflect(e){return this.sub(Cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bh.prototype.isVector3=!0;var U=Bh,Cc=new U,_d=new Pn,Fh=class Fh{constructor(e,t,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],p=i[7],d=i[2],m=i[5],h=i[8],v=s[0],f=s[3],g=s[6],x=s[1],S=s[4],M=s[7],R=s[2],E=s[5],y=s[8];return a[0]=r*v+o*x+l*R,a[3]=r*f+o*S+l*E,a[6]=r*g+o*M+l*y,a[1]=c*v+u*x+p*R,a[4]=c*f+u*S+p*E,a[7]=c*g+u*M+p*y,a[2]=d*v+m*x+h*R,a[5]=d*f+m*S+h*E,a[8]=d*g+m*M+h*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*r-o*c,d=o*l-u*a,m=c*a-r*l,h=t*p+i*d+s*m;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/h;return e[0]=p*v,e[1]=(s*c-u*i)*v,e[2]=(o*i-s*r)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*a-o*t)*v,e[6]=m*v,e[7]=(i*l-c*t)*v,e[8]=(r*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fh.prototype.isMatrix3=!0;var Ve=Fh,Rc=new Ve,bd=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $g(){let n={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===gt&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===gt&&(s.r=ua(s.r),s.g=ua(s.g),s.b=ua(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sr]:{primaries:e,whitePoint:i,transfer:ar,toXYZ:bd,fromXYZ:wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:bd,fromXYZ:wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),n}var ot=$g();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ua(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ks,Go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ks===void 0&&(Ks=rr("canvas")),Ks.width=e.width,Ks.height=e.height;let s=Ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ks}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=zi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qg=0,ga=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=La(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Pc(s[r].image)):a.push(Pc(s[r]))}else a=Pc(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function Pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Go.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Xg=0,Lc=new U,vn=class n extends ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=bi,s=bi,a=gn,r=qi,o=ri,l=Mn,c=n.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=La(),this.name="",this.source=new ga(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fo:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fo:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=vh;vn.DEFAULT_ANISOTROPY=1;var Oh=class Oh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,l=e.elements,c=l[0],u=l[4],p=l[8],d=l[1],m=l[5],h=l[9],v=l[2],f=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(p-v)<.01&&Math.abs(h-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+v)<.1&&Math.abs(h+f)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(m+1)/2,R=(g+1)/2,E=(u+d)/4,y=(p+v)/4,T=(h+f)/4;return S>M&&S>R?S<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(S),s=E/i,a=y/i):M>R?M<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),i=E/s,a=T/s):R<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(R),i=y/a,s=T/a),this.set(i,s,a,t),this}let x=Math.sqrt((f-h)*(f-h)+(p-v)*(p-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(f-h)/x,this.y=(p-v)/x,this.z=(d-u)/x,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oh.prototype.isVector4=!0;var Lt=Oh,Ho=class extends ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new vn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ga(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Ho{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},or=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ll=class ll{constructor(e,t,i,s,a,r,o,l,c,u,p,d,m,h,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,u,p,d,m,h,v,f)}set(e,t,i,s,a,r,o,l,c,u,p,d,m,h,v,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=p,g[14]=d,g[3]=m,g[7]=h,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ll().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),a=1/Js.setFromMatrixColumn(e,1).length(),r=1/Js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let d=r*u,m=r*p,h=o*u,v=o*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=m+h*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=h+m*c,t[10]=r*l}else if(e.order==="YXZ"){let d=l*u,m=l*p,h=c*u,v=c*p;t[0]=d+v*o,t[4]=h*o-m,t[8]=r*c,t[1]=r*p,t[5]=r*u,t[9]=-o,t[2]=m*o-h,t[6]=v+d*o,t[10]=r*l}else if(e.order==="ZXY"){let d=l*u,m=l*p,h=c*u,v=c*p;t[0]=d-v*o,t[4]=-r*p,t[8]=h+m*o,t[1]=m+h*o,t[5]=r*u,t[9]=v-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let d=r*u,m=r*p,h=o*u,v=o*p;t[0]=l*u,t[4]=h*c-m,t[8]=d*c+v,t[1]=l*p,t[5]=v*c+d,t[9]=m*c-h,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,m=r*c,h=o*l,v=o*c;t[0]=l*u,t[4]=v-d*p,t[8]=h*p+m,t[1]=p,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*p+h,t[10]=d-v*p}else if(e.order==="XZY"){let d=r*l,m=r*c,h=o*l,v=o*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=d*p+v,t[5]=r*u,t[9]=m*p-h,t[2]=h*p-m,t[6]=o*u,t[10]=v*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yg,e,jg)}lookAt(e,t,i){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),ss.crossVectors(i,Cn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),ss.crossVectors(i,Cn)),ss.normalize(),io.crossVectors(Cn,ss),s[0]=ss.x,s[4]=io.x,s[8]=Cn.x,s[1]=ss.y,s[5]=io.y,s[9]=Cn.y,s[2]=ss.z,s[6]=io.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],p=i[5],d=i[9],m=i[13],h=i[2],v=i[6],f=i[10],g=i[14],x=i[3],S=i[7],M=i[11],R=i[15],E=s[0],y=s[4],T=s[8],z=s[12],N=s[1],F=s[5],V=s[9],O=s[13],P=s[2],q=s[6],Z=s[10],X=s[14],ae=s[3],Y=s[7],ne=s[11],se=s[15];return a[0]=r*E+o*N+l*P+c*ae,a[4]=r*y+o*F+l*q+c*Y,a[8]=r*T+o*V+l*Z+c*ne,a[12]=r*z+o*O+l*X+c*se,a[1]=u*E+p*N+d*P+m*ae,a[5]=u*y+p*F+d*q+m*Y,a[9]=u*T+p*V+d*Z+m*ne,a[13]=u*z+p*O+d*X+m*se,a[2]=h*E+v*N+f*P+g*ae,a[6]=h*y+v*F+f*q+g*Y,a[10]=h*T+v*V+f*Z+g*ne,a[14]=h*z+v*O+f*X+g*se,a[3]=x*E+S*N+M*P+R*ae,a[7]=x*y+S*F+M*q+R*Y,a[11]=x*T+S*V+M*Z+R*ne,a[15]=x*z+S*O+M*X+R*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],d=e[10],m=e[14],h=e[3],v=e[7],f=e[11],g=e[15],x=l*m-c*d,S=o*m-c*p,M=o*d-l*p,R=r*m-c*u,E=r*d-l*u,y=r*p-o*u;return t*(v*x-f*S+g*M)-i*(h*x-f*R+g*E)+s*(h*S-v*R+g*y)-a*(h*M-v*E+f*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-o*c)-i*(a*u-o*l)+s*(a*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],d=e[10],m=e[11],h=e[12],v=e[13],f=e[14],g=e[15],x=t*o-i*r,S=t*l-s*r,M=t*c-a*r,R=i*l-s*o,E=i*c-a*o,y=s*c-a*l,T=u*v-p*h,z=u*f-d*h,N=u*g-m*h,F=p*f-d*v,V=p*g-m*v,O=d*g-m*f,P=x*O-S*V+M*F+R*N-E*z+y*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/P;return e[0]=(o*O-l*V+c*F)*q,e[1]=(s*V-i*O-a*F)*q,e[2]=(v*y-f*E+g*R)*q,e[3]=(d*E-p*y-m*R)*q,e[4]=(l*N-r*O-c*z)*q,e[5]=(t*O-s*N+a*z)*q,e[6]=(f*M-h*y-g*S)*q,e[7]=(u*y-d*M+m*S)*q,e[8]=(r*V-o*N+c*T)*q,e[9]=(i*N-t*V-a*T)*q,e[10]=(h*E-v*M+g*x)*q,e[11]=(p*M-u*E-m*x)*q,e[12]=(o*z-r*F-l*T)*q,e[13]=(t*F-i*z+s*T)*q,e[14]=(v*S-h*R-f*x)*q,e[15]=(u*R-p*S+d*x)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,u=r+r,p=o+o,d=a*c,m=a*u,h=a*p,v=r*u,f=r*p,g=o*p,x=l*c,S=l*u,M=l*p,R=i.x,E=i.y,y=i.z;return s[0]=(1-(v+g))*R,s[1]=(m+M)*R,s[2]=(h-S)*R,s[3]=0,s[4]=(m-M)*E,s[5]=(1-(d+g))*E,s[6]=(f+x)*E,s[7]=0,s[8]=(h+S)*y,s[9]=(f-x)*y,s[10]=(1-(d+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Jn.copy(this);let c=1/r,u=1/o,p=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=p,Jn.elements[9]*=p,Jn.elements[10]*=p,t.setFromRotationMatrix(Jn),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=Gn,l=!1){let c=this.elements,u=2*a/(t-e),p=2*a/(i-s),d=(t+e)/(t-e),m=(i+s)/(i-s),h,v;if(l)h=a/(r-a),v=r*a/(r-a);else if(o===Gn)h=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===fa)h=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=Gn,l=!1){let c=this.elements,u=2/(t-e),p=2/(i-s),d=-(t+e)/(t-e),m=-(i+s)/(i-s),h,v;if(l)h=1/(r-a),v=r/(r-a);else if(o===Gn)h=-2/(r-a),v=-(r+a)/(r-a);else if(o===fa)h=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=h,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ll.prototype.isMatrix4=!0;var vt=ll,Js=new U,Jn=new vt,Yg=new U(0,0,0),jg=new U(1,1,1),ss=new U,io=new U,Cn=new U,Md=new vt,Sd=new Pn,Hi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Qe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Md,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zg=0,Td=new U,Qs=new Pn,ki=new vt,so=new U,Xa=new U,Kg=new U,Jg=new Pn,Ed=new U(1,0,0),Ad=new U(0,1,0),Cd=new U(0,0,1),Rd={type:"added"},Qg={type:"removed"},ea={type:"childadded",child:null},Ic={type:"childremoved",child:null},Ut=class n extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=La(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Hi,i=new Pn,s=new U(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new Ve}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Ed,e)}rotateY(e){return this.rotateOnAxis(Ad,e)}rotateZ(e){return this.rotateOnAxis(Cd,e)}translateOnAxis(e,t){return Td.copy(e).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ed,e)}translateY(e){return this.translateOnAxis(Ad,e)}translateZ(e){return this.translateOnAxis(Cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?so.copy(e):so.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Xa,so,this.up):ki.lookAt(so,Xa,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(ki),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),ea.child=e,this.dispatchEvent(ea),ea.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qg),Ic.child=e,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),ea.child=e,this.dispatchEvent(ea),ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,e,Kg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,Jg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];a(e.shapes,p)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),p=r(e.shapes),d=r(e.skeletons),m=r(e.animations),h=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),h.length>0&&(i.nodes=h)}return i.object=s,i;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ut.DEFAULT_UP=new U(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var lt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},e0={type:"move"},ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),g=this._getHandJoint(c,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=u.position.distanceTo(p.position),m=.02,h=.005;c.inputState.pinching&&d>m+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Dc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=Rh(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Dc(r,a,e+1/3),this.g=Dc(r,a,e),this.b=Dc(r,a,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function i(a){a!==void 0&&parseFloat(a)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let i=Uf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return ot.workingToColorSpace(un.copy(this),e),Math.round(Qe(un.r*255,0,255))*65536+Math.round(Qe(un.g*255,0,255))*256+Math.round(Qe(un.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(un.copy(this),t);let i=un.r,s=un.g,a=un.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=u<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=$t){ot.workingToColorSpace(un.copy(this),e);let t=un.r,i=un.g,s=un.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(ao);let i=nr(as.h,ao.h,t),s=nr(as.s,ao.s,t),a=nr(as.l,ao.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new $e;$e.NAMES=Uf;var lr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xa=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new U,Ui=new U,Nc=new U,Bi=new U,ta=new U,na=new U,Pd=new U,kc=new U,Uc=new U,Bc=new U,Fc=new Lt,Oc=new Lt,zc=new Lt,cs=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Qn.subVectors(e,t),s.cross(Qn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Qn.subVectors(s,t),Ui.subVectors(i,t),Nc.subVectors(e,t);let r=Qn.dot(Qn),o=Qn.dot(Ui),l=Qn.dot(Nc),c=Ui.dot(Ui),u=Ui.dot(Nc),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let d=1/p,m=(c*l-o*u)*d,h=(r*u-o*l)*d;return a.set(1-m-h,h,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Bi.x),l.addScaledVector(r,Bi.y),l.addScaledVector(o,Bi.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Fc.setScalar(0),Oc.setScalar(0),zc.setScalar(0),Fc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,i),zc.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Fc,a.x),r.addScaledVector(Oc,a.y),r.addScaledVector(zc,a.z),r}static isFrontFacing(e,t,i,s){return Qn.subVectors(i,t),Ui.subVectors(e,t),Qn.cross(Ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),Qn.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;ta.subVectors(s,i),na.subVectors(a,i),kc.subVectors(e,i);let l=ta.dot(kc),c=na.dot(kc);if(l<=0&&c<=0)return t.copy(i);Uc.subVectors(e,s);let u=ta.dot(Uc),p=na.dot(Uc);if(u>=0&&p<=u)return t.copy(s);let d=l*p-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),t.copy(i).addScaledVector(ta,r);Bc.subVectors(e,a);let m=ta.dot(Bc),h=na.dot(Bc);if(h>=0&&m<=h)return t.copy(a);let v=m*c-l*h;if(v<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(na,o);let f=u*h-m*p;if(f<=0&&p-u>=0&&m-h>=0)return Pd.subVectors(a,s),o=(p-u)/(p-u+(m-h)),t.copy(s).addScaledVector(Pd,o);let g=1/(f+v+d);return r=v*g,o=d*g,t.copy(i).addScaledVector(ta,r).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ei):ei.fromBufferAttribute(a,r),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ro.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ro.copy(i.boundingBox)),ro.applyMatrix4(e.matrixWorld),this.union(ro)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ya),oo.subVectors(this.max,Ya),ia.subVectors(e.a,Ya),sa.subVectors(e.b,Ya),aa.subVectors(e.c,Ya),rs.subVectors(sa,ia),os.subVectors(aa,sa),Is.subVectors(ia,aa);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Is.z,Is.y,rs.z,0,-rs.x,os.z,0,-os.x,Is.z,0,-Is.x,-rs.y,rs.x,0,-os.y,os.x,0,-Is.y,Is.x,0];return!Gc(t,ia,sa,aa,oo)||(t=[1,0,0,0,1,0,0,0,1],!Gc(t,ia,sa,aa,oo))?!1:(lo.crossVectors(rs,os),t=[lo.x,lo.y,lo.z],Gc(t,ia,sa,aa,oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new U,new U,new U,new U,new U,new U,new U,new U],ei=new U,ro=new Hn,ia=new U,sa=new U,aa=new U,rs=new U,os=new U,Is=new U,Ya=new U,oo=new U,lo=new U,Ds=new U;function Gc(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Ds.fromArray(n,a);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),u=i.dot(Ds);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ot=new U,co=new Ce,t0=0,ti=class extends ni{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rf,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?Lh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kf(e,this.array)}};var cr=class extends ti{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var hr=class extends ti{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var dt=class extends ti{constructor(e,t,i){super(new Float32Array(e),t,i)}},n0=new Hn,ja=new U,Hc=new U,wi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):n0.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);let t=ja.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ja,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(Hc)),this.expandByPoint(ja.copy(e.center).sub(Hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},i0=0,zn=new vt,Vc=new Ut,ra=new U,Rn=new Hn,Za=new Hn,en=new U,qt=class n extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=La(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cg(e)?hr:cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ve().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return Vc.lookAt(e),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new dt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];Rn.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Za.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Rn.min,Za.min),Rn.expandByPoint(en),en.addVectors(Rn.max,Za.max),Rn.expandByPoint(en)):(Rn.expandByPoint(Za.min),Rn.expandByPoint(Za.max))}Rn.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)en.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(en));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)en.fromBufferAttribute(o,c),l&&(ra.fromBufferAttribute(e,c),en.add(ra)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new ti(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new U,l[z]=new U;let u=new U,p=new U,d=new U,m=new Ce,h=new Ce,v=new Ce,f=new U,g=new U;function x(z,N,F){c[z]=c[N]=c[F]=1,u.fromBufferAttribute(i,z),p.fromBufferAttribute(i,N),d.fromBufferAttribute(i,F),m.fromBufferAttribute(a,z),h.fromBufferAttribute(a,N),v.fromBufferAttribute(a,F),p.sub(u),d.sub(u),h.sub(m),v.sub(m);let V=1/(h.x*v.y-v.x*h.y);isFinite(V)&&(f.copy(p).multiplyScalar(v.y).addScaledVector(d,-h.y).multiplyScalar(V),g.copy(d).multiplyScalar(h.x).addScaledVector(p,-v.x).multiplyScalar(V),o[z].add(f),o[N].add(f),o[F].add(f),l[z].add(g),l[N].add(g),l[F].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let z=0,N=S.length;z<N;++z){let F=S[z],V=F.start,O=F.count;for(let P=V,q=V+O;P<q;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new U,R=new U,E=new U,y=new U;function T(z){E.fromBufferAttribute(s,z),y.copy(E);let N=o[z];M.copy(N),M.sub(E.multiplyScalar(E.dot(N))).normalize(),R.crossVectors(y,N);let V=R.dot(l[z])<0?-1:1;r.setXYZW(z,M.x,M.y,M.z,V)}for(let z=0,N=i.count;z<N;++z)c[z]&&T(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ti(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new U,a=new U,r=new U,o=new U,l=new U,c=new U,u=new U,p=new U;if(e)for(let d=0,m=e.count;d<m;d+=3){let h=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,h),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,f),u.subVectors(r,a),p.subVectors(s,a),u.cross(p),o.fromBufferAttribute(i,h),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(h,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),u.subVectors(r,a),p.subVectors(s,a),u.cross(p),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,p=o.normalized,d=new c.constructor(l.length*u),m=0,h=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*u;for(let g=0;g<u;g++)d[h++]=c[m++]}return new ti(d,u,p)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,p=c.length;u<p;u++){let d=c[u],m=e(d,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,d=c.length;p<d;p++){let m=c[p];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],p=a[c];for(let d=0,m=p.length;d<m;d++)u.push(p[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,u=r.length;c<u;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wc=new U,s0=new U,a0=new Ve,mn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Wc.subVectors(i,t).cross(s0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Wc),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||a0.getNormalMatrix(e),s=this.coplanarPoint(Wc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},r0=0,Mi=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=La(),this.name="",this.type="Material",this.blending=Ca,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=lh,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Oi=new U,$c=new U,ho=new U,uo=new U,Vi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){$c.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),uo.copy(this.origin).sub($c);let a=e.distanceTo(t)*.5,r=-this.direction.dot(ho),o=uo.dot(this.direction),l=-uo.dot(ho),c=uo.lengthSq(),u=Math.abs(1-r*r),p,d,m,h;if(u>0)if(p=r*l-o,d=r*o-l,h=a*u,p>=0)if(d>=-h)if(d<=h){let v=1/u;p*=v,d*=v,m=p*(p+r*d+2*o)+d*(r*p+d+2*l)+c}else d=a,p=Math.max(0,-(r*d+o)),m=-p*p+d*(d+2*l)+c;else d=-a,p=Math.max(0,-(r*d+o)),m=-p*p+d*(d+2*l)+c;else d<=-h?(p=Math.max(0,-(-r*a+o)),d=p>0?-a:Math.min(Math.max(-a,-l),a),m=-p*p+d*(d+2*l)+c):d<=h?(p=0,d=Math.min(Math.max(-a,-l),a),m=d*(d+2*l)+c):(p=Math.max(0,-(r*a+o)),d=p>0?a:Math.min(Math.max(-a,-l),a),m=-p*p+d*(d+2*l)+c);else d=r>0?-a:a,p=Math.max(0,-(r*d+o)),m=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy($c).addScaledVector(ho,d),m}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(a=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-r.x,d=e.y-r.y,m=e.z-r.z,h=t.x-r.x,v=t.y-r.y,f=t.z-r.z,g=i.x-r.x,x=i.y-r.y,S=i.z-r.z,M=Math.abs(l),R=Math.abs(c),E=Math.abs(u),y,T,z,N,F,V,O,P,q,Z,X,ae;if(M>=R&&M>=E?(z=l,V=p,q=h,ae=g,l>=0?(y=c,T=u,N=d,F=m,O=v,P=f,Z=x,X=S):(y=u,T=c,N=m,F=d,O=f,P=v,Z=S,X=x)):R>=E?(z=c,V=d,q=v,ae=x,c>=0?(y=u,T=l,N=m,F=p,O=f,P=h,Z=S,X=g):(y=l,T=u,N=p,F=m,O=h,P=f,Z=g,X=S)):(z=u,V=m,q=f,ae=S,u>=0?(y=l,T=c,N=p,F=d,O=h,P=v,Z=g,X=x):(y=c,T=l,N=d,F=p,O=v,P=h,Z=x,X=g)),z===0)return null;let Y=y/z,ne=T/z,se=1/z,Ee=N-Y*V,He=F-ne*V,K=O-Y*q,ve=P-ne*q,Me=Z-Y*ae,ke=X-ne*ae,_e=Me*ve-ke*K,Xe=Ee*ke-He*Me,Bt=K*He-ve*Ee;if(s){if(_e<0||Xe<0||Bt<0)return null}else if((_e<0||Xe<0||Bt<0)&&(_e>0||Xe>0||Bt>0))return null;let Fe=_e+Xe+Bt;if(Fe===0)return null;let xt=se*(_e*V+Xe*q+Bt*ae);return(Fe>0?xt<0:xt>0)?null:this.at(xt/Fe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ld=new vt,Ns=new Vi,fo=new wi,Id=new U,po=new U,mo=new U,go=new U,qc=new U,vo=new U,Dd=new U,yo=new U,G=class extends Ut{constructor(e=new qt,t=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){vo.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],p=a[l];u!==0&&(qc.fromBufferAttribute(p,e),r?vo.addScaledVector(qc,u):vo.addScaledVector(qc.sub(t),u))}t.add(vo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(a),Ns.copy(e.ray).recast(e.near),!(fo.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(fo,Id)===null||Ns.origin.distanceToSquared(Id)>(e.far-e.near)**2))&&(Ld.copy(a).invert(),Ns.copy(e.ray).applyMatrix4(Ld),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,p=a.attributes.normal,d=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let h=0,v=d.length;h<v;h++){let f=d[h],g=r[f.materialIndex],x=Math.max(f.start,m.start),S=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let M=x,R=S;M<R;M+=3){let E=o.getX(M),y=o.getX(M+1),T=o.getX(M+2);s=xo(this,g,e,i,c,u,p,E,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let h=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let f=h,g=v;f<g;f+=3){let x=o.getX(f),S=o.getX(f+1),M=o.getX(f+2);s=xo(this,r,e,i,c,u,p,x,S,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let h=0,v=d.length;h<v;h++){let f=d[h],g=r[f.materialIndex],x=Math.max(f.start,m.start),S=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let M=x,R=S;M<R;M+=3){let E=M,y=M+1,T=M+2;s=xo(this,g,e,i,c,u,p,E,y,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let h=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let f=h,g=v;f<g;f+=3){let x=f,S=f+1,M=f+2;s=xo(this,r,e,i,c,u,p,x,S,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function o0(n,e,t,i,s,a,r,o){let l;if(e.side===yn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===xs,o),l===null)return null;yo.copy(o),yo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(yo);return c<t.near||c>t.far?null:{distance:c,point:yo.clone(),object:n}}function xo(n,e,t,i,s,a,r,o,l,c){n.getVertexPosition(o,po),n.getVertexPosition(l,mo),n.getVertexPosition(c,go);let u=o0(n,e,t,i,po,mo,go,Dd);if(u){let p=new U;cs.getBarycoord(Dd,po,mo,go,p),s&&(u.uv=cs.getInterpolatedAttribute(s,o,l,c,p,new Ce)),a&&(u.uv1=cs.getInterpolatedAttribute(a,o,l,c,p,new Ce)),r&&(u.normal=cs.getInterpolatedAttribute(r,o,l,c,p,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};cs.getNormal(po,mo,go,d.normal),u.face=d,u.barycoord=p}return u}var ur=class extends vn{constructor(e=null,t=1,i=1,s,a,r,o,l,c=tn,u=tn,p,d){super(null,r,o,l,c,u,s,a,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class extends ti{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oa=new vt,Nd=new vt,_o=[],kd=new Hn,l0=new vt,Ka=new G,Ja=new wi,hs=class extends G{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,l0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oa),kd.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,oa),Ja.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(Ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ja.copy(this.boundingSphere),Ja.applyMatrix4(i),e.ray.intersectsSphere(Ja)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,oa),Nd.multiplyMatrices(i,oa),Ka.matrixWorld=Nd,Ka.raycast(e,_o);for(let r=0,o=_o.length;r<o;r++){let l=_o[r];l.instanceId=a,l.object=this,t.push(l)}_o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(s*this.count),s,this.count,ml,Wn));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ks=new wi,c0=new Ce(.5,.5),bo=new U,us=class{constructor(e=new mn,t=new mn,i=new mn,s=new mn,a=new mn,r=new mn){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gn,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],p=a[5],d=a[6],m=a[7],h=a[8],v=a[9],f=a[10],g=a[11],x=a[12],S=a[13],M=a[14],R=a[15];if(s[0].setComponents(c-r,m-u,g-h,R-x).normalize(),s[1].setComponents(c+r,m+u,g+h,R+x).normalize(),s[2].setComponents(c+o,m+p,g+v,R+S).normalize(),s[3].setComponents(c-o,m-p,g-v,R-S).normalize(),i)s[4].setComponents(l,d,f,M).normalize(),s[5].setComponents(c-l,m-d,g-f,R-M).normalize();else if(s[4].setComponents(c-l,m-d,g-f,R-M).normalize(),t===Gn)s[5].setComponents(c+l,m+d,g+f,R+M).normalize();else if(t===fa)s[5].setComponents(l,d,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=c0.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(bo.x=s.normal.x>0?e.max.x:e.min.x,bo.y=s.normal.y>0?e.max.y:e.min.y,bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ud=new vt,Wo=class n{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];Ud.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new us),i[s].setFromProjectionMatrix(Ud,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new us),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var _a=class extends Mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$o=new U,qo=new U,Bd=new vt,Qa=new Vi,wo=new wi,Xc=new U,Fd=new U,fr=class extends Ut{constructor(e=new qt,t=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)$o.fromBufferAttribute(t,s-1),qo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=$o.distanceTo(qo);e.setAttribute("lineDistance",new dt(i,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(s),wo.radius+=a,e.ray.intersectsSphere(wo)===!1)return;Bd.copy(s).invert(),Qa.copy(e.ray).applyMatrix4(Bd);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let m=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let v=m,f=h-1;v<f;v+=c){let g=u.getX(v),x=u.getX(v+1),S=Mo(this,e,Qa,l,g,x,v);S&&t.push(S)}if(this.isLineLoop){let v=u.getX(h-1),f=u.getX(m),g=Mo(this,e,Qa,l,v,f,h-1);g&&t.push(g)}}else{let m=Math.max(0,r.start),h=Math.min(d.count,r.start+r.count);for(let v=m,f=h-1;v<f;v+=c){let g=Mo(this,e,Qa,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Mo(this,e,Qa,l,h-1,m,h-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Mo(n,e,t,i,s,a,r){let o=n.geometry.attributes.position;if($o.fromBufferAttribute(o,s),qo.fromBufferAttribute(o,a),t.distanceSqToSegment($o,qo,Xc,Fd)>i)return;Xc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Xc);if(!(c<e.near||c>e.far))return{distance:c,point:Fd.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var ba=class extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Od=new vt,Qc=new Vi,So=new wi,To=new U,pr=class extends Ut{constructor(e=new qt,t=new ba){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(s),So.radius+=a,e.ray.intersectsSphere(So)===!1)return;Od.copy(s).invert(),Qc.copy(e.ray).applyMatrix4(Od);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let d=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let h=d,v=m;h<v;h++){let f=c.getX(h);To.fromBufferAttribute(p,f),zd(To,f,l,s,e,t,this)}}else{let d=Math.max(0,r.start),m=Math.min(p.count,r.start+r.count);for(let h=d,v=m;h<v;h++)To.fromBufferAttribute(p,h),zd(To,h,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function zd(n,e,t,i,s,a,r){let o=Qc.distanceSqToPoint(n);if(o<t){let l=new U;Qc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var mr=class extends vn{constructor(e=[],t=Os,i,s,a,r,o,l,c,u){super(e,t,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ds=class extends vn{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wi=class extends vn{constructor(e,t,i=si,s,a,r,o=tn,l=tn,c,u=Gi,p=1){if(u!==Gi&&u!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ga(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gr=class extends Wi{constructor(e,t=si,i=Os,s,a,r=tn,o=tn,l,c=Gi){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vr=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ze=class n extends qt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],p=[],d=0,m=0;h("z","y","x",-1,-1,i,t,e,r,a,0),h("z","y","x",1,-1,i,t,-e,r,a,1),h("x","z","y",1,1,e,i,t,s,r,2),h("x","z","y",1,-1,e,i,-t,s,r,3),h("x","y","z",1,-1,e,t,i,s,a,4),h("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(p,2));function h(v,f,g,x,S,M,R,E,y,T,z){let N=M/y,F=R/T,V=M/2,O=R/2,P=E/2,q=y+1,Z=T+1,X=0,ae=0,Y=new U;for(let ne=0;ne<Z;ne++){let se=ne*F-O;for(let Ee=0;Ee<q;Ee++){let He=Ee*N-V;Y[v]=He*x,Y[f]=se*S,Y[g]=P,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[f]=0,Y[g]=E>0?1:-1,u.push(Y.x,Y.y,Y.z),p.push(Ee/y),p.push(1-ne/T),X+=1}}for(let ne=0;ne<T;ne++)for(let se=0;se<y;se++){let Ee=d+se+q*ne,He=d+se+q*(ne+1),K=d+(se+1)+q*(ne+1),ve=d+(se+1)+q*ne;l.push(Ee,He,ve),l.push(He,K,ve),ae+=6}o.addGroup(m,ae,z),m+=ae,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var fs=class n extends qt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let a=[],r=[],o=[],l=[],c=new U,u=new Ce;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let m=i+p/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[d]/e+1)/2,u.y=(r[d+1]/e+1)/2,l.push(u.x,u.y)}for(let p=1;p<=t;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},et=class n extends qt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let u=[],p=[],d=[],m=[],h=0,v=[],f=i/2,g=0;x(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(m,2));function x(){let M=new U,R=new U,E=0,y=(t-e)/i;for(let T=0;T<=a;T++){let z=[],N=T/a,F=N*(t-e)+e;for(let V=0;V<=s;V++){let O=V/s,P=O*l+o,q=Math.sin(P),Z=Math.cos(P);R.x=F*q,R.y=-N*i+f,R.z=F*Z,p.push(R.x,R.y,R.z),M.set(q,y,Z).normalize(),d.push(M.x,M.y,M.z),m.push(O,1-N),z.push(h++)}v.push(z)}for(let T=0;T<s;T++)for(let z=0;z<a;z++){let N=v[z][T],F=v[z+1][T],V=v[z+1][T+1],O=v[z][T+1];(e>0||z!==0)&&(u.push(N,F,O),E+=3),(t>0||z!==a-1)&&(u.push(F,V,O),E+=3)}c.addGroup(g,E,0),g+=E}function S(M){let R=h,E=new Ce,y=new U,T=0,z=M===!0?e:t,N=M===!0?1:-1;for(let V=1;V<=s;V++)p.push(0,f*N,0),d.push(0,N,0),m.push(.5,.5),h++;let F=h;for(let V=0;V<=s;V++){let P=V/s*l+o,q=Math.cos(P),Z=Math.sin(P);y.x=z*Z,y.y=f*N,y.z=z*q,p.push(y.x,y.y,y.z),d.push(0,N,0),E.x=q*.5+.5,E.y=Z*.5*N+.5,m.push(E.x,E.y),h++}for(let V=0;V<s;V++){let O=R+V,P=F+V;M===!0?u.push(P,P+1,O):u.push(P+1,P,O),T+=3}c.addGroup(g,T,M===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ii=class n extends et{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yr=class n extends qt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);let a=[],r=[],o=[],l=[],c=[],u=1/t,p=new U,d=new Ce,m=new U,h=new U,v=new U,f=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:f=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,m.x=g*1,m.y=-f,m.z=g*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:f=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,m.x=g*1,m.y=-f,m.z=g*0,h.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(h)}for(let x=0;x<=t;x++){let S=i+x*u*s,M=Math.sin(S),R=Math.cos(S);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*M,p.y=e[E].y,p.z=e[E].x*R,r.push(p.x,p.y,p.z),d.x=x/t,d.y=E/(e.length-1),o.push(d.x,d.y);let y=l[3*E+0]*M,T=l[3*E+1],z=l[3*E+0]*R;c.push(y,T,z)}}for(let x=0;x<t;x++)for(let S=0;S<e.length-1;S++){let M=S+x*e.length,R=M,E=M+e.length,y=M+e.length+1,T=M+1;a.push(R,E,T),a.push(y,T,E)}this.setIndex(a),this.setAttribute("position",new dt(r,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var $i=class n extends qt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,p=e/o,d=t/l,m=[],h=[],v=[],f=[];for(let g=0;g<u;g++){let x=g*d-r;for(let S=0;S<c;S++){let M=S*p-a;h.push(M,-x,0),v.push(0,0,1),f.push(S/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let S=x+c*g,M=x+c*(g+1),R=x+1+c*(g+1),E=x+1+c*g;m.push(S,M,E),m.push(M,R,E)}this.setIndex(m),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},In=class n extends qt{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],p=e,d=(t-e)/s,m=new U,h=new Ce;for(let v=0;v<=s;v++){for(let f=0;f<=i;f++){let g=a+f/i*r;m.x=p*Math.cos(g),m.y=p*Math.sin(g),l.push(m.x,m.y,m.z),c.push(0,0,1),h.x=(m.x/t+1)/2,h.y=(m.y/t+1)/2,u.push(h.x,h.y)}p+=d}for(let v=0;v<s;v++){let f=v*(i+1);for(let g=0;g<i;g++){let x=g+f,S=x,M=x+i+1,R=x+i+2,E=x+1;o.push(S,M,E),o.push(M,R,E)}}this.setIndex(o),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ge=class n extends qt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,u=[],p=new U,d=new U,m=[],h=[],v=[],f=[];for(let g=0;g<=i;g++){let x=[],S=g/i,M=r+S*o,R=e*Math.cos(M),E=Math.sqrt(e*e-R*R),y=0;g===0&&r===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let z=T/t,N=s+z*a;p.x=-E*Math.cos(N),p.y=R,p.z=E*Math.sin(N),h.push(p.x,p.y,p.z),d.copy(p).normalize(),v.push(d.x,d.y,d.z),f.push(z+y,1-S),x.push(c++)}u.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let S=u[g][x+1],M=u[g][x],R=u[g+1][x],E=u[g+1][x+1];(g!==0||r>0)&&m.push(S,M,E),(g!==i-1||l<Math.PI)&&m.push(M,R,E)}this.setIndex(m),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vn=class n extends qt{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],p=[],d=new U,m=new U,h=new U;for(let v=0;v<=i;v++){let f=r+v/i*o;for(let g=0;g<=s;g++){let x=g/s*a;m.x=(e+t*Math.cos(f))*Math.cos(x),m.y=(e+t*Math.cos(f))*Math.sin(x),m.z=t*Math.sin(f),c.push(m.x,m.y,m.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),h.subVectors(m,d).normalize(),u.push(h.x,h.y,h.z),p.push(g/s),p.push(v/i)}}for(let v=1;v<=i;v++)for(let f=1;f<=s;f++){let g=(s+1)*v+f-1,x=(s+1)*(v-1)+f-1,S=(s+1)*(v-1)+f,M=(s+1)*v+f;l.push(g,x,M),l.push(x,S,M)}this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Gs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Gd(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Gd(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function fn(n){let e={};for(let t=0;t<n.length;t++){let i=Gs(n[t]);for(let s in i)e[s]=i[s]}return e}function Gd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function h0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ih(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Bf={clone:Gs,merge:fn},u0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=h0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xo=class extends Si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nn=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yo=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jo=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function la(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Eo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break n}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zo=class extends ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Kc:a=e,o=2*t-i;break;case Jc:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kc:r=e,l=2*i-t;break;case Jc:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,h=(i-t)/(s-t),v=h*h,f=v*h,g=-d*f+2*d*v-d*h,x=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*h+1,S=(-1-m)*f+(1.5+m)*v+.5*h,M=m*f-m*v;for(let R=0;R!==o;++R)a[R]=g*r[u+R]+x*r[c+R]+S*r[l+R]+M*r[p+R];return a}},Ko=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),p=1-u;for(let d=0;d!==o;++d)a[d]=r[c+d]*p+r[l+d]*u;return a}},Jo=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qo=class extends ps{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let h=(i-t)/(s-t),v=1-h;for(let f=0;f!==o;++f)a[f]=r[c+f]*v+r[l+f]*h;return a}let d=o*2,m=e-1;for(let h=0;h!==o;++h){let v=r[c+h],f=r[l+h],g=m*d+h*2,x=p[g],S=p[g+1],M=e*d+h*2,R=u[M],E=u[M+1],y=p0(i,t,x,R,s);a[h]=Ff(y,v,S,E,f)}return a}};function Ff(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function f0(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function p0(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let o=Ff(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=f0(a,e,t,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Eo(e.settings)&&(i.settings={inTangents:la(e.settings.inTangents,Array),outTangents:la(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case zo:t=this.InterpolantFactoryMethodLinear;break;case Ro:t=this.InterpolantFactoryMethodSmooth;break;case jc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Be("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Eo(this.settings)&&(Hd(this.settings.inTangents,e),Hd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Eo(this.settings)&&(Vd(this.settings.inTangents,e),Vd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){ze("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&Rg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ro,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,d=p-i,m=p+i;for(let h=0;h!==i;++h){let v=t[p+h];if(v!==t[d+h]||v!==t[m+h]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*i,d=r*i;for(let m=0;m!==i;++m)t[d+m]=t[p+m]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Vd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=zo;var ms=class extends Dn{constructor(e,t,i){super(e,t,i)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ir;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};el.prototype.ValueTypeName="color";var tl=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};tl.prototype.ValueTypeName="number";var nl=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Pn.slerpFlat(a,0,r,c-o,r,c,l);return a}},xr=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Dn{constructor(e,t,i){super(e,t,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ir;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=c.length;p<d;p+=2){let m=c[p],h=c[p+1];if(m.global&&(m.lastIndex=0),m.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new sl,al=class{constructor(e){this.manager=e!==void 0?e:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=class extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ma=class extends wa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yc=new vt,Wd=new U,$d=new U,rl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wd),$d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Yc,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===fa||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ao=new U,Co=new Pn,_i=new U,_r=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ao,Co,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,Co,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ao,Co,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,Co,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new U,qd=new Ce,Xd=new Ce,dn=class extends _r{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,qd,Xd),t.subVectors(Xd,qd)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var br=class extends _r{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eh=class extends rl{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends wa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},wr=class extends wa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ca=-90,ha=1,Ta=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(ca,ha,e,t);s.layers=this.layers,this.add(s);let a=new dn(ca,ha,e,t);a.layers=this.layers,this.add(a);let r=new dn(ca,ha,e,t);r.layers=this.layers,this.add(r);let o=new dn(ca,ha,e,t);o.layers=this.layers,this.add(o);let l=new dn(ca,ha,e,t);l.layers=this.layers,this.add(l);let c=new dn(ca,ha,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,d,m),e.xr.enabled=h,i.texture.needsPMREMUpdate=!0}},ol=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dh="\\[\\]\\.:\\/",m0=new RegExp("["+Dh+"]","g"),Nh="[^"+Dh+"]",g0="[^"+Dh.replace("\\.","")+"]",v0=/((?:WC+[\/:])*)/.source.replace("WC",Nh),y0=/(WCOD+)?/.source.replace("WCOD",g0),x0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),b0=new RegExp("^"+v0+y0+x0+_0+"$"),w0=["material","materials","bones","map"],th=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m0,"")}static parseTrackName(e){let t=b0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);w0.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=th;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eM=new Float32Array(1);var Yd=new vt,Mr=class{constructor(e,t,i=0,s=1/0){this.ray=new Vi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yd),this}intersectObject(e,t=!0,i=[]){return nh(e,this,i,t),i.sort(jd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)nh(e[s],this,i,t);return i.sort(jd),i}};function jd(n,e){return n.distance-e.distance}function nh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let a=n.children;for(let r=0,o=a.length;r<o;r++)nh(a[r],e,t,!0)}}var Ea=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var zh=class zh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};zh.prototype.isMatrix2=!0;var ih=zh;var Sr=class extends ni{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function kh(n,e,t,i){let s=M0(i);switch(t){case wh:return n*e;case ml:return n*e/s.components*s.byteLength;case gl:return n*e/s.components*s.byteLength;case _s:return n*e*2/s.components*s.byteLength;case vl:return n*e*2/s.components*s.byteLength;case Mh:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case yl:return n*e*4/s.components*s.byteLength;case Er:case Ar:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Rr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:case wl:return Math.max(n,16)*Math.max(e,8)/4;case xl:case bl:return Math.max(n,8)*Math.max(e,8)/2;case Ml:case Sl:case El:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tl:case Pr:case Cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vl:case Wl:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ql:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Lr:case Yl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function M0(n){switch(n){case Mn:case yh:return{byteLength:1,components:1};case Pa:case xh:case ai:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case si:case dl:case Wn:return{byteLength:4,components:1};case _h:case bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function op(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function T0(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,p=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let u=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,u);else{p.sort((m,h)=>m.start-h.start);let d=0;for(let m=1;m<p.length;m++){let h=p[d],v=p[m];v.start<=h.start+h.count+1?h.count=Math.max(h.count,v.start+v.count-h.start):(++d,p[d]=v)}p.length=d+1;for(let m=0,h=p.length;m<h;m++){let v=p[m];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,C0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I0=`#ifdef USE_AOMAP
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
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N0=`#ifdef USE_BATCHING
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
#endif`,k0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O0=`#ifdef USE_IRIDESCENCE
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
#endif`,z0=`#ifdef USE_BUMPMAP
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,j0=`#define PI 3.141592653589793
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
} // validated`,Z0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",nv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iv=`#ifdef USE_ENVMAP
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
#endif`,sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,av=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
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
#endif`,lv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dv=`#ifdef USE_GRADIENTMAP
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
}`,fv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vv=`#ifdef USE_ENVMAP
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
#endif`,yv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wv=`PhysicalMaterial material;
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
#endif`,Mv=`uniform sampler2D dfgLUT;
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
}`,Sv=`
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
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Av=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kv=`#if defined( USE_POINTS_UV )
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
#endif`,Uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ov=`#if defined( USE_MORPHCOLORS )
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
#endif`,zv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gv=`#ifdef USE_MORPHTARGETS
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
#endif`,Hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yv=`#ifdef USE_NORMALMAP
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
#endif`,jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ey=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ty=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ry=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hy=`float getShadowMask() {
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
}`,uy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dy=`#ifdef USE_SKINNING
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
#endif`,fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,_y=`#ifdef USE_TRANSMISSION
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ey=`uniform sampler2D t2D;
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`uniform float backgroundBlurriness;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`#include <common>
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
}`,Iy=`#if DEPTH_PACKING == 3200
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
}`,Dy=`#define DISTANCE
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
}`,Ny=`#define DISTANCE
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
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`uniform float scale;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Oy=`#include <common>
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
}`,zy=`uniform vec3 diffuse;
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
}`,Gy=`#define LAMBERT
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
}`,Hy=`#define LAMBERT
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
}`,Vy=`#define MATCAP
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
}`,Wy=`#define MATCAP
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
}`,$y=`#define NORMAL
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
}`,qy=`#define NORMAL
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
}`,Xy=`#define PHONG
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
}`,Yy=`#define PHONG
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
}`,jy=`#define STANDARD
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
}`,Zy=`#define STANDARD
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
}`,Ky=`#define TOON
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
}`,Jy=`#define TOON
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
}`,Qy=`uniform float size;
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:E0,alphahash_pars_fragment:A0,alphamap_fragment:C0,alphamap_pars_fragment:R0,alphatest_fragment:P0,alphatest_pars_fragment:L0,aomap_fragment:I0,aomap_pars_fragment:D0,batching_pars_vertex:N0,batching_vertex:k0,begin_vertex:U0,beginnormal_vertex:B0,bsdfs:F0,iridescence_fragment:O0,bumpmap_pars_fragment:z0,clipping_planes_fragment:G0,clipping_planes_pars_fragment:H0,clipping_planes_pars_vertex:V0,clipping_planes_vertex:W0,color_fragment:$0,color_pars_fragment:q0,color_pars_vertex:X0,color_vertex:Y0,common:j0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:K0,displacementmap_vertex:J0,emissivemap_fragment:Q0,emissivemap_pars_fragment:ev,colorspace_fragment:tv,colorspace_pars_fragment:nv,envmap_fragment:iv,envmap_common_pars_fragment:sv,envmap_pars_fragment:av,envmap_pars_vertex:rv,envmap_physical_pars_fragment:vv,envmap_vertex:ov,fog_vertex:lv,fog_pars_vertex:cv,fog_fragment:hv,fog_pars_fragment:uv,gradientmap_pars_fragment:dv,lightmap_pars_fragment:fv,lights_lambert_fragment:pv,lights_lambert_pars_fragment:mv,lights_pars_begin:gv,lights_toon_fragment:yv,lights_toon_pars_fragment:xv,lights_phong_fragment:_v,lights_phong_pars_fragment:bv,lights_physical_fragment:wv,lights_physical_pars_fragment:Mv,lights_fragment_begin:Sv,lights_fragment_maps:Tv,lights_fragment_end:Ev,lightprobes_pars_fragment:Av,logdepthbuf_fragment:Cv,logdepthbuf_pars_fragment:Rv,logdepthbuf_pars_vertex:Pv,logdepthbuf_vertex:Lv,map_fragment:Iv,map_pars_fragment:Dv,map_particle_fragment:Nv,map_particle_pars_fragment:kv,metalnessmap_fragment:Uv,metalnessmap_pars_fragment:Bv,morphinstance_vertex:Fv,morphcolor_vertex:Ov,morphnormal_vertex:zv,morphtarget_pars_vertex:Gv,morphtarget_vertex:Hv,normal_fragment_begin:Vv,normal_fragment_maps:Wv,normal_pars_fragment:$v,normal_pars_vertex:qv,normal_vertex:Xv,normalmap_pars_fragment:Yv,clearcoat_normal_fragment_begin:jv,clearcoat_normal_fragment_maps:Zv,clearcoat_pars_fragment:Kv,iridescence_pars_fragment:Jv,opaque_fragment:Qv,packing:ey,premultiplied_alpha_fragment:ty,project_vertex:ny,dithering_fragment:iy,dithering_pars_fragment:sy,roughnessmap_fragment:ay,roughnessmap_pars_fragment:ry,shadowmap_pars_fragment:oy,shadowmap_pars_vertex:ly,shadowmap_vertex:cy,shadowmask_pars_fragment:hy,skinbase_vertex:uy,skinning_pars_vertex:dy,skinning_vertex:fy,skinnormal_vertex:py,specularmap_fragment:my,specularmap_pars_fragment:gy,tonemapping_fragment:vy,tonemapping_pars_fragment:yy,transmission_fragment:xy,transmission_pars_fragment:_y,uv_pars_fragment:by,uv_pars_vertex:wy,uv_vertex:My,worldpos_vertex:Sy,background_vert:Ty,background_frag:Ey,backgroundCube_vert:Ay,backgroundCube_frag:Cy,cube_vert:Ry,cube_frag:Py,depth_vert:Ly,depth_frag:Iy,distance_vert:Dy,distance_frag:Ny,equirect_vert:ky,equirect_frag:Uy,linedashed_vert:By,linedashed_frag:Fy,meshbasic_vert:Oy,meshbasic_frag:zy,meshlambert_vert:Gy,meshlambert_frag:Hy,meshmatcap_vert:Vy,meshmatcap_frag:Wy,meshnormal_vert:$y,meshnormal_frag:qy,meshphong_vert:Xy,meshphong_frag:Yy,meshphysical_vert:jy,meshphysical_frag:Zy,meshtoon_vert:Ky,meshtoon_frag:Jy,points_vert:Qy,points_frag:ex,shadow_vert:tx,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},xe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Ai={basic:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:fn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:fn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:fn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:fn([xe.points,xe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:fn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:fn([xe.common,xe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:fn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:fn([xe.sprite,xe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:fn([xe.common,xe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:fn([xe.lights,xe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ai.physical={uniforms:fn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Zl={r:0,b:0,g:0},ax=new vt,lp=new Ve;lp.set(-1,0,0,0,1,0,0,0,1);function rx(n,e,t,i,s,a){let r=new $e(0),o=s===!0?0:1,l,c,u=null,p=0,d=null;function m(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let M=x.backgroundBlurriness>0;S=e.get(S,M)}return S}function h(x){let S=!1,M=m(x);M===null?f(r,o):M&&M.isColor&&(f(M,1),S=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,S){let M=m(S);M&&M.isCubeTexture?(c===void 0&&(c=new G(new Ze(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:Gs(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ax.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lp),c.material.toneMapped=ot.getTransfer(M.colorSpace)!==gt,(u!==M||p!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,p=M.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new G(new $i(2,2),new Si({name:"BackgroundMaterial",uniforms:Gs(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ot.getTransfer(M.colorSpace)!==gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||p!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,p=M.version,d=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,S){x.getRGB(Zl,Ih(n)),t.buffers.color.setClear(Zl.r,Zl.g,Zl.b,S,a)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,S=1){r.set(x),o=S,f(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,f(r,o)},render:h,addToRenderList:v,dispose:g}}function ox(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),a=s,r=!1;function o(F,V,O,P,q){let Z=!1,X=p(F,P,O,V);a!==X&&(a=X,c(a.object)),Z=m(F,P,O,q),Z&&h(F,P,O,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,M(F,V,O,P),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function p(F,V,O,P){let q=P.wireframe===!0,Z=i[V.id];Z===void 0&&(Z={},i[V.id]=Z);let X=F.isInstancedMesh===!0?F.id:0,ae=Z[X];ae===void 0&&(ae={},Z[X]=ae);let Y=ae[O.id];Y===void 0&&(Y={},ae[O.id]=Y);let ne=Y[q];return ne===void 0&&(ne=d(l()),Y[q]=ne),ne}function d(F){let V=[],O=[],P=[];for(let q=0;q<t;q++)V[q]=0,O[q]=0,P[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:O,attributeDivisors:P,object:F,attributes:{},index:null}}function m(F,V,O,P){let q=a.attributes,Z=V.attributes,X=0,ae=O.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let se=q[Y],Ee=Z[Y];if(Ee===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(Ee=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(Ee=F.instanceColor)),se===void 0||se.attribute!==Ee||Ee&&se.data!==Ee.data)return!0;X++}return a.attributesNum!==X||a.index!==P}function h(F,V,O,P){let q={},Z=V.attributes,X=0,ae=O.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let se=Z[Y];se===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(se=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(se=F.instanceColor));let Ee={};Ee.attribute=se,se&&se.data&&(Ee.data=se.data),q[Y]=Ee,X++}a.attributes=q,a.attributesNum=X,a.index=P}function v(){let F=a.newAttributes;for(let V=0,O=F.length;V<O;V++)F[V]=0}function f(F){g(F,0)}function g(F,V){let O=a.newAttributes,P=a.enabledAttributes,q=a.attributeDivisors;O[F]=1,P[F]===0&&(n.enableVertexAttribArray(F),P[F]=1),q[F]!==V&&(n.vertexAttribDivisor(F,V),q[F]=V)}function x(){let F=a.newAttributes,V=a.enabledAttributes;for(let O=0,P=V.length;O<P;O++)V[O]!==F[O]&&(n.disableVertexAttribArray(O),V[O]=0)}function S(F,V,O,P,q,Z,X){X===!0?n.vertexAttribIPointer(F,V,O,q,Z):n.vertexAttribPointer(F,V,O,P,q,Z)}function M(F,V,O,P){v();let q=P.attributes,Z=O.getAttributes(),X=V.defaultAttributeValues;for(let ae in Z){let Y=Z[ae];if(Y.location>=0){let ne=q[ae];if(ne===void 0&&(ae==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),ae==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor)),ne!==void 0){let se=ne.normalized,Ee=ne.itemSize,He=e.get(ne);if(He===void 0)continue;let K=He.buffer,ve=He.type,Me=He.bytesPerElement,ke=ve===n.INT||ve===n.UNSIGNED_INT||ne.gpuType===dl;if(ne.isInterleavedBufferAttribute){let _e=ne.data,Xe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Bt=ne.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Fe=0;Fe<Y.locationSize;Fe++)g(Y.location+Fe,_e.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Fe=0;Fe<Y.locationSize;Fe++)f(Y.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Fe=0;Fe<Y.locationSize;Fe++)S(Y.location+Fe,Ee/Y.locationSize,ve,se,Xe*Me,(Bt+Ee/Y.locationSize*Fe)*Me,ke)}else{if(ne.isInstancedBufferAttribute){for(let _e=0;_e<Y.locationSize;_e++)g(Y.location+_e,ne.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let _e=0;_e<Y.locationSize;_e++)f(Y.location+_e);n.bindBuffer(n.ARRAY_BUFFER,K);for(let _e=0;_e<Y.locationSize;_e++)S(Y.location+_e,Ee/Y.locationSize,ve,se,Ee*Me,Ee/Y.locationSize*_e*Me,ke)}}else if(X!==void 0){let se=X[ae];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(Y.location,se);break;case 3:n.vertexAttrib3fv(Y.location,se);break;case 4:n.vertexAttrib4fv(Y.location,se);break;default:n.vertexAttrib1fv(Y.location,se)}}}}x()}function R(){z();for(let F in i){let V=i[F];for(let O in V){let P=V[O];for(let q in P){let Z=P[q];for(let X in Z)u(Z[X].object),delete Z[X];delete P[q]}}delete i[F]}}function E(F){if(i[F.id]===void 0)return;let V=i[F.id];for(let O in V){let P=V[O];for(let q in P){let Z=P[q];for(let X in Z)u(Z[X].object),delete Z[X];delete P[q]}}delete i[F.id]}function y(F){for(let V in i){let O=i[V];for(let P in O){let q=O[P];if(q[F.id]===void 0)continue;let Z=q[F.id];for(let X in Z)u(Z[X].object),delete Z[X];delete q[F.id]}}}function T(F){for(let V in i){let O=i[V],P=F.isInstancedMesh===!0?F.id:0,q=O[P];if(q!==void 0){for(let Z in q){let X=q[Z];for(let ae in X)u(X[ae].object),delete X[ae];delete q[Z]}delete O[P],Object.keys(O).length===0&&delete i[V]}}}function z(){N(),r=!0,a!==s&&(a=s,c(a.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:N,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:f,disableUnusedAttributes:x}}function lx(n,e,t){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let m=0;m<u;m++)d+=c[m];t.update(d,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function cx(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(y){return!(y!==ri&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Mn&&y!==Wn&&!T&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Be("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:h,maxTextureSize:v,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,maxSamples:R,samples:E}}function hx(n){let e=this,t=null,i=0,s=!1,a=!1,r=new mn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||i!==0||s;return s=d,i=p.length,m},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,d){t=u(p,d,0)},this.setState=function(p,d,m){let h=p.clippingPlanes,v=p.clipIntersection,f=p.clipShadows,g=n.get(p);if(!s||h===null||h.length===0||a&&!f)a?u(null):c();else{let x=a?0:i,S=x*4,M=g.clippingState||null;l.value=M,M=u(h,d,S,m);for(let R=0;R!==S;++R)M[R]=t[R];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,d,m,h){let v=p!==null?p.length:0,f=null;if(v!==0){if(f=l.value,h!==!0||f===null){let g=m+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<g)&&(f=new Float32Array(g));for(let S=0,M=m;S!==v;++S,M+=4)r.copy(p[S]).applyMatrix4(x,o),r.normal.toArray(f,M),f[M+3]=r.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}var Nr=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new mr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),a=new Si({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Bs});a.uniforms.tEquirect.value=t;let r=new G(s,a),o=t.minFilter;return t.minFilter===qi&&(t.minFilter=gn),new Ta(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},zf=256,ux=3,dx=20,cp=256,hp=16,fx=3,px=new U,mx=new $e,Jl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ta(1,10,null),this._boxMesh=new G(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:o=px}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,h=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(mx));let f=new Ta(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=h,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zf,Ph(e))}_fromTexture(e,t){e.mapping===Os||e.mapping===Ra?this._setSize(e.image.length===0?zf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Gf(e,!1,!1),i=Math.log2(e)-ux;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Gf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Os||e.mapping===Ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gx(),this._integrationMaterial=vx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/hp);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-fx)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(cp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yx());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(a,0,i)}};function Gf(n,e,t){return new Nr(n,{minFilter:qi,generateMipmaps:e,type:ai,colorSpace:sr,depthBuffer:t})}function Ur(n,e,t){return new Si({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:yn,blending:Bs,depthTest:!1,depthWrite:!1})}function gx(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cp}u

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
	`)}function vx(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hp}},`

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
	`)}function yx(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dx}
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
	`)}function Hf(){return Ur("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vf(){return Ur("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xx(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,m=!1){return d==null?null:m?r(d):a(d)}function a(d){if(d&&d.isTexture){let m=d.mapping;if(m===cl||m===hl)if(e.has(d)){let h=e.get(d).texture;return o(h,d.mapping)}else{let h=d.image;if(h&&h.height>0){let v=new Nr(h.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,h=m===cl||m===hl,v=m===Os||m===Ra;if(h||v){let f=t.get(d),g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Jl(n)),f=h?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let x=d.image;return h&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Jl(n)),f=h?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,m){return m===cl?d.mapping=Os:m===hl&&(d.mapping=Ra),d}function l(d){let m=0,h=6;for(let v=0;v<h;v++)d[v]!==void 0&&m++;return m===h}function c(d){let m=d.target;m.removeEventListener("dispose",c);let h=e.get(m);h!==void 0&&(e.delete(m),h.dispose())}function u(d){let m=d.target;m.removeEventListener("dispose",u);let h=t.get(m);h!==void 0&&(t.delete(m),h.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function _x(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&er("WebGLRenderer: "+i+" extension not supported."),s}}}function bx(n,e,t,i){let s={},a=new WeakMap,r=new FinalizationRegistry(h=>delete s[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let f in h.attributes)e.remove(h.attributes[f]);h.removeEventListener("dispose",o),delete s[h.id],r.unregister(h);let v=a.get(h);v&&(e.remove(v),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function u(h){let v=h.attributes;for(let f in v)e.update(v[f],n.ARRAY_BUFFER)}function p(h){let v=h.index,f=h.attributes.position,g=0;if(f===void 0)return;let x=v!==null?v.array.length:f.array.length/3-1,S=f.count>=65535?hr:cr,M=new S(Math.ceil(x/3)*6,1),R=M.array;if(v!==null){let y=v.array;g=v.version;for(let T=0,z=0;T<x;T+=3){let N=y[T+0],F=y[T+1],V=y[T+2];R[z++]=N,R[z++]=F,R[z++]=F,R[z++]=V,R[z++]=V,R[z++]=N}}else{g=f.version;for(let y=0,T=0;y<x;y+=3){let z=y+0,N=y+1,F=y+2;R[T++]=z,R[T++]=N,R[T++]=N,R[T++]=F,R[T++]=F,R[T++]=z}}M.version=g;let E=a.get(h);E&&e.remove(E),a.set(h,M)}function d(h){let v=a.get(h);if(v){let f=h.index;f!==null&&v.version<f.version&&p(h)}else p(h);return a.get(h)}function m(){for(let h in s){let v=s[h].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:m}}function wx(n,e,t){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,d){n.drawElements(i,d,a,p*r),t.update(d,i,1)}function c(p,d,m){m!==0&&(n.drawElementsInstanced(i,d,a,p*r,m),t.update(d,i,m))}function u(p,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,p,0,m);let v=0;for(let f=0;f<m;f++)v+=d[f];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Mx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:ze("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Sx(n,e,t){let i=new WeakMap,s=new Lt;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==p){let z=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,h=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;m===!0&&(S=1),h===!0&&(S=2),v===!0&&(S=3);let M=o.attributes.position.count*S,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*R*4*p),y=new or(E,M,R,p);y.type=Wn,y.needsUpdate=!0;let T=S*4;for(let N=0;N<p;N++){let F=f[N],V=g[N],O=x[N],P=M*R*4*N;for(let q=0;q<F.count;q++){let Z=q*T;m===!0&&(s.fromBufferAttribute(F,q),E[P+Z+0]=s.x,E[P+Z+1]=s.y,E[P+Z+2]=s.z,E[P+Z+3]=0),h===!0&&(s.fromBufferAttribute(V,q),E[P+Z+4]=s.x,E[P+Z+5]=s.y,E[P+Z+6]=s.z,E[P+Z+7]=0),v===!0&&(s.fromBufferAttribute(O,q),E[P+Z+8]=s.x,E[P+Z+9]=s.y,E[P+Z+10]=s.z,E[P+Z+11]=O.itemSize===4?s.w:1)}}d={count:p,texture:y,size:new Ce(M,R)},i.set(o,d),o.addEventListener("dispose",z)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let h=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",h),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function Tx(n,e,t,i,s){let a=new WeakMap;function r(c){let u=s.render.frame,p=c.geometry,d=e.get(c,p);if(a.get(d)!==u&&(e.update(d),a.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;a.get(m)!==u&&(m.update(),a.set(m,u))}return d}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}var Ex={[hh]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[fh]:"ACES_FILMIC_TONE_MAPPING",[mh]:"AGX_TONE_MAPPING",[gh]:"NEUTRAL_TONE_MAPPING",[ph]:"CUSTOM_TONE_MAPPING"};function Ax(n,e,t,i,s,a){let r=new Ln(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new qt;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));let p=new Xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new G(u,p),m=new br(-1,1,1,-1,0,1),h=null,v=null,f=!1,g,x=null,S=[],M=!1;this.setSize=function(R,E){r.setSize(R,E),o!==null&&o.setSize(R,E),l!==null&&l.setSize(R,E);for(let y=0;y<S.length;y++){let T=S[y];T.setSize&&T.setSize(R,E)}},this.setEffects=function(R){S=R,M=S.length>0&&S[0].isRenderPass===!0;let E=r.width,y=r.height;S.length>0&&o===null&&(o=new Ln(E,y,{type:ai,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(E,y,{type:ai,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(z=>z.needsDepthTexture===!0);T!==(r.depthTexture!==null)&&(T===!0&&c===null&&(c=new Wi(E,y),a===!0&&(c.format=Xi,c.type=zs)),r.dispose(),r.depthTexture=T?c:null,r.resolveDepthBuffer=T,r.storeMultisampledDepthBuffer=T);for(let z=0;z<S.length;z++){let N=S[z];N.setSize&&N.setSize(E,y),T&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(R,E){if(f||R.toneMapping===Ti&&S.length===0)return!1;if(x=E,E!==null){let y=E.width,T=E.height;(r.width!==y||r.height!==T)&&this.setSize(y,T)}return M===!1&&R.setRenderTarget(r),g=R.toneMapping,R.toneMapping=Ti,!0},this.hasRenderPass=function(){return M},this.end=function(R,E){R.toneMapping=g,f=!0;let y=r,T=o;for(let z=0;z<S.length;z++){let N=S[z];N.enabled!==!1&&(N.render(R,T,y,E),N.needsSwap!==!1&&(y=T,T=T===o?l:o))}if(h!==R.outputColorSpace||v!==R.toneMapping){h=R.outputColorSpace,v=R.toneMapping,p.defines={},ot.getTransfer(h)===gt&&(p.defines.SRGB_TRANSFER="");let z=Ex[v];z&&(p.defines[z]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,R.setRenderTarget(x),R.render(d,m),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var up=new vn,dp=new Wi(1,1),fp=new gr(1),pp=new or,mp=new Vo,gp=new mr,Wf=[],$f=[],qf=new Float32Array(16),Xf=new Float32Array(9),Yf=new Float32Array(4);function Da(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=Wf[s];if(a===void 0&&(a=new Float32Array(s),Wf[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ql(n,e){let t=$f[e];t===void 0&&(t=new Int32Array(e),$f[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function Px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function Lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function Ix(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Yf.set(i),n.uniformMatrix2fv(this.addr,!1,Yf),Yt(t,i)}}function Dx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Xf.set(i),n.uniformMatrix3fv(this.addr,!1,Xf),Yt(t,i)}}function Nx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;qf.set(i),n.uniformMatrix4fv(this.addr,!1,qf),Yt(t,i)}}function kx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function Bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function Fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function Ox(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function Gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function Hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function ec(n){return n.version===0&&(n.compareFunction=Eh,n.needsUpdate=!0),n}function Vx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=ec(dp):a=up,t.setTexture2D(e||a,s)}function Wx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||mp,s)}function $x(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ec(fp):a=gp,t.setTextureCube(e||a,s)}function qx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||pp,s)}function Xx(n){switch(n){case 5126:return Cx;case 35664:return Rx;case 35665:return Px;case 35666:return Lx;case 35674:return Ix;case 35675:return Dx;case 35676:return Nx;case 5124:case 35670:return kx;case 35667:case 35671:return Ux;case 35668:case 35672:return Bx;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return zx;case 36295:return Gx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return qx}}function Yx(n,e){n.uniform1fv(this.addr,e)}function jx(n,e){let t=Da(e,this.size,2);n.uniform2fv(this.addr,t)}function Zx(n,e){let t=Da(e,this.size,3);n.uniform3fv(this.addr,t)}function Kx(n,e){let t=Da(e,this.size,4);n.uniform4fv(this.addr,t)}function Jx(n,e){let t=Da(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Qx(n,e){let t=Da(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function e_(n,e){let t=Da(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function t_(n,e){n.uniform1iv(this.addr,e)}function n_(n,e){n.uniform2iv(this.addr,e)}function i_(n,e){n.uniform3iv(this.addr,e)}function s_(n,e){n.uniform4iv(this.addr,e)}function a_(n,e){n.uniform1uiv(this.addr,e)}function r_(n,e){n.uniform2uiv(this.addr,e)}function o_(n,e){n.uniform3uiv(this.addr,e)}function l_(n,e){n.uniform4uiv(this.addr,e)}function c_(n,e,t){let i=this.cache,s=e.length,a=Ql(t,s);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=ec(dp):r=up;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function h_(n,e,t){let i=this.cache,s=e.length,a=Ql(t,s);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||mp,a[r])}function u_(n,e,t){let i=this.cache,s=e.length,a=Ql(t,s);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ec(fp):r=gp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function d_(n,e,t){let i=this.cache,s=e.length,a=Ql(t,s);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||pp,a[r])}function f_(n){switch(n){case 5126:return Yx;case 35664:return jx;case 35665:return Zx;case 35666:return Kx;case 35674:return Jx;case 35675:return Qx;case 35676:return e_;case 5124:case 35670:return t_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return a_;case 36294:return r_;case 36295:return o_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}var Vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xx(t.type)}},Wh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f_(t.type)}},$h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function jf(n,e){n.seq.push(e),n.map[e.id]=e}function p_(n,e,t){let i=n.name,s=i.length;for(Gh.lastIndex=0;;){let a=Gh.exec(i),r=Gh.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){jf(t,c===void 0?new Vh(o,n,e):new Wh(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new $h(o),jf(t,p)),t=p}}}var Ia=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);p_(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function Zf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var m_=37297,g_=0;function v_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var Kf=new Ve;function y_(n){ot._getMatrix(Kf,ot.workingColorSpace,n);let e=`mat3( ${Kf.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case ar:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+v_(n.getShaderSource(e),o)}else return a}function x_(n,e){let t=y_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var __={[hh]:"Linear",[uh]:"Reinhard",[dh]:"Cineon",[fh]:"ACESFilmic",[mh]:"AgX",[gh]:"Neutral",[ph]:"Custom"};function b_(n,e){let t=__[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kl=new U;function w_(){ot.getLuminanceCoefficients(Kl);let n=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function S_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function T_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Dr(n){return n!==""}function Qf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ep(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(n){return n.replace(E_,A_)}function A_(n,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qh(t)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(n){return n.replace(C_,R_)}function R_(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function np(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var P_={[Us]:"SHADOWMAP_TYPE_PCF",[Aa]:"SHADOWMAP_TYPE_VSM"};function L_(n){return P_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var I_={[Ra]:"ENVMAP_MODE_REFRACTION"};function D_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":I_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N_={[ch]:"ENVMAP_BLENDING_MULTIPLY",[yf]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function k_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":N_[n.combine]||"ENVMAP_BLENDING_NONE"}function U_(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=L_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=D_(t),p=k_(t),d=M_(t),m=S_(a),h=s.createProgram(),v,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Dr).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Dr).join(`
`),f.length>0&&(f+=`
`)):(v=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),f=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ti?b_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,x_("linearToOutputTexel",t.outputColorSpace),w_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dr).join(`
`)),r=qh(r),r=Qf(r,t),r=ep(r,t),o=qh(o),o=Qf(o,t),o=ep(o,t),r=tp(r),o=tp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",t.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=g+v+r,S=g+f+o,M=Zf(s,s.VERTEX_SHADER,x),R=Zf(s,s.FRAGMENT_SHADER,S);s.attachShader(h,M),s.attachShader(h,R),t.index0AttributeName!==void 0?s.bindAttribLocation(h,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(h,0,"position"),s.linkProgram(h);function E(N){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(h)||"",V=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(R)||"",P=F.trim(),q=V.trim(),Z=O.trim(),X=!0,ae=!0;if(s.getProgramParameter(h,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,h,M,R);else{let Y=Jf(s,M,"vertex"),ne=Jf(s,R,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(h,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+P+`
`+Y+`
`+ne)}else P!==""?Be("WebGLProgram: Program Info Log:",P):(q===""||Z==="")&&(ae=!1);ae&&(N.diagnostics={runnable:X,programLog:P,vertexShader:{log:q,prefix:v},fragmentShader:{log:Z,prefix:f}})}s.deleteShader(M),s.deleteShader(R),y=new Ia(s,h),T=T_(s,h)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(h,m_)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(h),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g_++,this.cacheKey=e,this.usedTimes=1,this.program=h,this.vertexShader=M,this.fragmentShader=R,this}var B_=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yh(e),t.set(e,i)),i}},Yh=class{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}};function F_(n){return n===_s||n===Pr||n===Lr}function O_(n,e,t,i,s,a){let r=new va,o=new Xh,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function h(y,T,z,N,F,V){let O=N.fog,P=F.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||q,Z),ae=d[y.type],Y=i.precision;y.precision!==null&&(Y=i.getMaxPrecision(y.precision),Y!==y.precision&&Be("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead."));let ne=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,se=ne!==void 0?ne.length:0,Ee=0;P.morphAttributes.position!==void 0&&(Ee=1),P.morphAttributes.normal!==void 0&&(Ee=2),P.morphAttributes.color!==void 0&&(Ee=3);let He,K,ve,Me;if(ae){let ye=Ai[ae];He=ye.vertexShader,K=ye.fragmentShader}else{He=y.vertexShader,K=y.fragmentShader;let ye=o.getVertexShaderStage(y),_t=o.getFragmentShaderStage(y);o.update(y,ye,_t),ve=ye.id,Me=_t.id}let ke=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Xe=F.isInstancedMesh===!0,Bt=F.isBatchedMesh===!0,Fe=!!y.map,xt=!!y.matcap,Tt=!!X,st=Tt&&X.isPMREMTexture===!0,an=!!y.aoMap,Vt=!!y.lightMap,wn=!!y.bumpMap&&y.wireframe===!1,Dt=!!y.normalMap,xi=!!y.displacementMap,Kt=!!y.emissiveMap,Un=!!y.metalnessMap,Bn=!!y.roughnessMap,Fn=y.anisotropy>0,B=y.clearcoat>0,On=y.diffuseRoughness>0,Rt=y.dispersion>0,Pt=y.retroreflectivity>0,ge=y.iridescence>0,Wt=y.sheen>0,Ue=y.transmission>0,We=Fn&&!!y.anisotropyMap,C=B&&!!y.clearcoatMap,_=B&&!!y.clearcoatNormalMap,W=B&&!!y.clearcoatRoughnessMap,re=On&&!!y.diffuseRoughnessMap,ie=ge&&!!y.iridescenceMap,ce=ge&&!!y.iridescenceThicknessMap,pe=Wt&&!!y.sheenColorMap,Q=Wt&&!!y.sheenRoughnessMap,ee=!!y.specularMap,ue=!!y.specularColorMap,L=!!y.specularIntensityMap,te=Ue&&!!y.transmissionMap,J=Ue&&!!y.thicknessMap,de=!!y.gradientMap,le=!!y.alphaMap,he=y.alphaTest>0,Re=!!y.alphaHash,je=!!y.extensions,oe=Ti;y.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(oe=n.toneMapping);let De=st?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ye={shaderID:ae,shaderType:y.type,shaderName:y.name,vertexShader:He,fragmentShader:K,defines:y.defines,customVertexShaderID:ve,customFragmentShaderID:Me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:Bt,batchingColor:Bt&&F._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&F.instanceColor!==null,instancingMorph:Xe&&F.morphTexture!==null,outputColorSpace:ke===null?n.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Fe,matcap:xt,envMap:Tt,envMapMode:Tt&&X.mapping,envMapPMREM:st,envMapMaxLod:st?De.length-1:null,envMapSize:st?De[0].width:null,aoMap:an,lightMap:Vt,bumpMap:wn,normalMap:Dt,displacementMap:xi,emissiveMap:Kt,normalMapObjectSpace:Dt&&y.normalMapType===wf,normalMapTangentSpace:Dt&&y.normalMapType===jl,packedNormalMap:Dt&&y.normalMapType===jl&&F_(y.normalMap.format),metalnessMap:Un,roughnessMap:Bn,anisotropy:Fn,anisotropyMap:We,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:_,clearcoatRoughnessMap:W,diffuseRoughness:On,diffuseRoughnessMap:re,dispersion:Rt,retroreflection:Pt,iridescence:ge,iridescenceMap:ie,iridescenceThicknessMap:ce,sheen:Wt,sheenColorMap:pe,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:ue,specularIntensityMap:L,transmission:Ue,transmissionMap:te,thicknessMap:J,gradientMap:de,opaque:y.transparent===!1&&y.blending===Ca&&y.alphaToCoverage===!1,alphaMap:le,alphaTest:he,alphaHash:Re,combine:y.combine,mapUv:Fe&&m(y.map.channel),aoMapUv:an&&m(y.aoMap.channel),lightMapUv:Vt&&m(y.lightMap.channel),bumpMapUv:wn&&m(y.bumpMap.channel),normalMapUv:Dt&&m(y.normalMap.channel),displacementMapUv:xi&&m(y.displacementMap.channel),emissiveMapUv:Kt&&m(y.emissiveMap.channel),metalnessMapUv:Un&&m(y.metalnessMap.channel),roughnessMapUv:Bn&&m(y.roughnessMap.channel),anisotropyMapUv:We&&m(y.anisotropyMap.channel),clearcoatMapUv:C&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:_&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(y.sheenRoughnessMap.channel),specularMapUv:ee&&m(y.specularMap.channel),specularColorMapUv:ue&&m(y.specularColorMap.channel),specularIntensityMapUv:L&&m(y.specularIntensityMap.channel),transmissionMapUv:te&&m(y.transmissionMap.channel),thicknessMapUv:J&&m(y.thicknessMap.channel),alphaMapUv:le&&m(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Dt||Fn),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(Fe||le),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&Dt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:_e,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ee,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:V.filter(ye=>ye.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Fe&&y.map.isVideoTexture===!0&&ot.getTransfer(y.map.colorSpace)===gt,decodeVideoTextureEmissive:Kt&&y.emissiveMap.isVideoTexture===!0&&ot.getTransfer(y.emissiveMap.colorSpace)===gt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===yt,flipSided:y.side===yn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:je&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&y.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function v(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)T.push(z),T.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(f(T,y),g(T,y),T.push(n.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function f(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function g(y,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function x(y){let T=d[y.type],z;if(T){let N=Ai[T];z=Bf.clone(N.uniforms)}else z=y.uniforms;return z}function S(y,T){let z=u.get(T);return z!==void 0?++z.usedTimes:(z=new U_(n,T,y,s),c.push(z),u.set(T,z)),z}function M(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function R(y){o.remove(y)}function E(){o.dispose()}return{getParameters:h,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:E}}function z_(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function G_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ip(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sp(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,h,v,f,g){let x=n[e];return x===void 0?(x={id:d.id,object:d,geometry:m,material:h,materialVariant:r(d),groupOrder:v,renderOrder:d.renderOrder,z:f,group:g},n[e]=x):(x.id=d.id,x.object=d,x.geometry=m,x.material=h,x.materialVariant=r(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=f,x.group=g),e++,x}function l(d,m,h,v,f,g,x){x.reversedDepth===!0&&(f=-f);let S=o(d,m,h,v,f,g);h.transmission>0?i.push(S):h.transparent===!0?s.push(S):t.push(S)}function c(d,m,h,v,f,g){let x=o(d,m,h,v,f,g);h.transmission>0?i.unshift(x):h.transparent===!0?s.unshift(x):t.unshift(x)}function u(d,m){t.length>1&&t.sort(d||G_),i.length>1&&i.sort(m||ip),s.length>1&&s.sort(m||ip)}function p(){for(let d=e,m=n.length;d<m;d++){let h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:u}}function H_(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new sp,n.set(i,[r])):s>=a.length?(r=new sp,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function V_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new $e};break;case"SpotLight":t={position:new U,direction:new U,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function W_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $_=0;function q_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function X_(n){let e=new V_,t=W_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,a=new vt,r=new vt;function o(c){let u=0,p=0,d=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let m=0,h=0,v=0,f=0,g=0,x=0,S=0,M=0,R=0,E=0,y=0,T=0,z=0,N=0;c.sort(q_);for(let V=0,O=c.length;V<O;V++){let P=c[V],q=P.color,Z=P.intensity,X=P.distance,ae=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===_s?ae=P.shadow.map.texture:ae=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=q.r*Z,p+=q.g*Z,d+=q.b*Z;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(P.sh.coefficients[Y],Z);N++}else if(P.isSunLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[h]=se,i.sunShadowMap[h]=ae;let Ee=ne.getViewportCount();for(let He=0;He<Ee;He++)i.sunShadowMatrix[v+He]=ne.getMatrix(He),i.sunShadowCascade[v+He]=ne._cascadeData[He];v+=Ee,h++}i.sun[m]=Y,m++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,i.directionalShadow[f]=se,i.directionalShadowMap[f]=ae,i.directionalShadowMatrix[f]=P.shadow.matrix,R++}i.directional[f]=Y,f++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(q).multiplyScalar(Z),Y.distance=X,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[x]=Y;let ne=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,ne.updateMatrices(P),P.castShadow&&z++),i.spotLightMatrix[x]=ne.matrix,P.castShadow){let se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,i.spotShadow[x]=se,i.spotShadowMap[x]=ae,y++}x++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(q).multiplyScalar(Z),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=Y,S++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,se.shadowCameraNear=ne.camera.near,se.shadowCameraFar=ne.camera.far,i.pointShadow[g]=se,i.pointShadowMap[g]=ae,i.pointShadowMatrix[g]=P.shadow.matrix,E++}i.point[g]=Y,g++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(Z),Y.groundColor.copy(P.groundColor).multiplyScalar(Z),i.hemi[M]=Y,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=d;let F=i.hash;(F.sunLength!==m||F.directionalLength!==f||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==S||F.hemiLength!==M||F.numSunShadows!==h||F.numDirectionalShadows!==R||F.numPointShadows!==E||F.numSpotShadows!==y||F.numSpotMaps!==T||F.numLightProbes!==N)&&(i.sun.length=m,i.directional.length=f,i.spot.length=x,i.rectArea.length=S,i.point.length=g,i.hemi.length=M,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-z,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=N,F.sunLength=m,F.directionalLength=f,F.pointLength=g,F.spotLength=x,F.rectAreaLength=S,F.hemiLength=M,F.numSunShadows=h,F.numDirectionalShadows=R,F.numPointShadows=E,F.numSpotShadows=y,F.numSpotMaps=T,F.numLightProbes=N,i.version=$_++)}function l(c,u){let p=0,d=0,m=0,h=0,v=0,f=0,g=u.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let M=c[x];if(M.isSunLight){let R=i.sun[p];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),p++}else if(M.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(M.isSpotLight){let R=i.spot[h];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),h++}else if(M.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),r.identity(),a.copy(M.matrixWorld),a.premultiply(g),r.extractRotation(a),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(r),R.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){let R=i.point[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),m++}else if(M.isHemisphereLight){let R=i.hemi[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:i}}function ap(n){let e=new X_(n),t=[],i=[],s=[];function a(p){u.camera=p,t.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function Y_(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new ap(n),e.set(s,[o])):a>=r.length?(o=new ap(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
}`,K_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],J_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],rp=new vt,Ir=new U,Hh=new U;function Q_(n,e,t){let i=new us,s=new Ce,a=new Ce,r=new Lt,o=new Yo,l=new jo,c={},u=t.maxTextureSize,p={[xs]:yn,[yn]:xs,[yt]:yt},d=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:j_,fragmentShader:Z_}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let h=new qt;h.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new G(h,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let g=this.type;this.render=function(E,y,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===Jd&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let z=n.getRenderTarget(),N=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Bs),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=g!==this.type;O&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(q=>q.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,q=E.length;P<q;P++){let Z=E[P],X=Z.shadow;if(X===void 0){Be("WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ae=X.getFrameExtents();s.multiply(ae),a.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/ae.x),s.x=a.x*ae.x,X.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/ae.y),s.y=a.y*ae.y,X.mapSize.y=a.y));let Y=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||O===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Aa){if(Z.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Ln(s.x,s.y,{format:_s,type:ai,minFilter:gn,magFilter:gn,generateMipmaps:!1}),X.map.texture.name=Z.name+".shadowMap",X.map.depthTexture=new Wi(s.x,s.y,Wn),X.map.depthTexture.name=Z.name+".shadowMapDepth",X.map.depthTexture.format=Gi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=tn,X.map.depthTexture.magFilter=tn}else Z.isPointLight?(X.map=new Nr(s.x),X.map.depthTexture=new gr(s.x,si)):(X.map=new Ln(s.x,s.y),X.map.depthTexture=new Wi(s.x,s.y,si)),X.map.depthTexture.name=Z.name+".shadowMap",X.map.depthTexture.format=Gi,this.type===Us?(X.map.depthTexture.compareFunction=Y?Th:Sh,X.map.depthTexture.minFilter=gn,X.map.depthTexture.magFilter=gn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=tn,X.map.depthTexture.magFilter=tn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ne=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Z.isPointLight!==!0&&X.updateMatrices(Z,T);let se=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:T.layers;for(let Ee=0;Ee<ne;Ee++){let He=X.getCamera(Ee);if(Z.isPointLight){let K=X.camera,ve=X.matrix,Me=Z.distance||K.far;Me!==K.far&&(K.far=Me,K.updateProjectionMatrix()),Ir.setFromMatrixPosition(Z.matrixWorld),K.position.copy(Ir),Hh.copy(K.position),Hh.add(K_[Ee]),K.up.copy(J_[Ee]),K.lookAt(Hh),K.updateMatrixWorld(),ve.makeTranslation(-Ir.x,-Ir.y,-Ir.z),rp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X._frustum.setFromProjectionMatrix(rp,K.coordinateSystem,K.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(X.map),n.clear());let K=X.getViewport(Ee);r.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),V.viewport(r)}i=X.getFrustum(Ee),M(y,T,He,Z,se,this.type)}X.isPointLightShadow!==!0&&this.type===Aa&&x(X,T),X.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(z,N,F)};function x(E,y){let T=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ln(s.x,s.y,{format:_s,type:ai}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(y,null,T,d,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(y,null,T,m,v,null)}function S(E,y,T,z){let N=null,F=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)N=F;else if(N=T.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let V=N.uuid,O=y.uuid,P=c[V];P===void 0&&(P={},c[V]=P);let q=P[O];q===void 0&&(q=N.clone(),P[O]=q,y.addEventListener("dispose",R)),N=q}if(N.visible=y.visible,N.wireframe=y.wireframe,z===Aa?N.side=y.shadowSide!==null?y.shadowSide:y.side:N.side=y.shadowSide!==null?y.shadowSide:p[y.side],N.alphaMap=y.alphaMap,N.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,N.map=y.map,N.clipShadows=y.clipShadows,N.clippingPlanes=y.clippingPlanes,N.clipIntersection=y.clipIntersection,N.displacementMap=y.displacementMap,N.displacementScale=y.displacementScale,N.displacementBias=y.displacementBias,N.wireframeLinewidth=y.wireframeLinewidth,N.linewidth=y.linewidth,T.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let V=n.properties.get(N);V.light=T}return N}function M(E,y,T,z,N,F){if(E.visible===!1)return;if(E.layers.test(N)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Aa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let P=e.update(E),q=E.material;if(Array.isArray(q)){let Z=P.groups;for(let X=0,ae=Z.length;X<ae;X++){let Y=Z[X],ne=q[Y.materialIndex];if(ne&&ne.visible){let se=S(E,ne,z,F);E.onBeforeShadow(n,E,y,T,P,se,Y),n.renderBufferDirect(T,null,P,se,E,Y),E.onAfterShadow(n,E,y,T,P,se,Y)}}}else if(q.visible){let Z=S(E,q,z,F);E.onBeforeShadow(n,E,y,T,P,Z,null),n.renderBufferDirect(T,null,P,Z,E,null),E.onAfterShadow(n,E,y,T,P,Z,null)}}let O=E.children;for(let P=0,q=O.length;P<q;P++)M(O[P],y,T,z,N,F)}function R(E){E.target.removeEventListener("dispose",R);for(let T in c){let z=c[T],N=E.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function eb(n,e){function t(){let L=!1,te=new Lt,J=null,de=new Lt(0,0,0,0);return{setMask:function(le){J!==le&&!L&&(n.colorMask(le,le,le,le),J=le)},setLocked:function(le){L=le},setClear:function(le,he,Re,je,oe){oe===!0&&(le*=je,he*=je,Re*=je),te.set(le,he,Re,je),de.equals(te)===!1&&(n.clearColor(le,he,Re,je),de.copy(te))},reset:function(){L=!1,J=null,de.set(-1,0,0,0)}}}function i(){let L=!1,te=!1,J=null,de=null,le=null;return{setReversed:function(he){if(te!==he){let Re=e.get("EXT_clip_control");he?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),te=he;let je=le;le=null,this.setClear(je)}},getReversed:function(){return te},setTest:function(he){he?_e(n.DEPTH_TEST):Xe(n.DEPTH_TEST)},setMask:function(he){J!==he&&!L&&(n.depthMask(he),J=he)},setFunc:function(he){if(te&&(he=Df[he]),de!==he){switch(he){case Lo:n.depthFunc(n.NEVER);break;case Io:n.depthFunc(n.ALWAYS);break;case Do:n.depthFunc(n.LESS);break;case da:n.depthFunc(n.LEQUAL);break;case No:n.depthFunc(n.EQUAL);break;case ko:n.depthFunc(n.GEQUAL);break;case Uo:n.depthFunc(n.GREATER);break;case Bo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=he}},setLocked:function(he){L=he},setClear:function(he){le!==he&&(le=he,te&&(he=1-he),n.clearDepth(he))},reset:function(){L=!1,J=null,de=null,le=null,te=!1}}}function s(){let L=!1,te=null,J=null,de=null,le=null,he=null,Re=null,je=null,oe=null;return{setTest:function(De){L||(De?_e(n.STENCIL_TEST):Xe(n.STENCIL_TEST))},setMask:function(De){te!==De&&!L&&(n.stencilMask(De),te=De)},setFunc:function(De,Ye,ye){(J!==De||de!==Ye||le!==ye)&&(n.stencilFunc(De,Ye,ye),J=De,de=Ye,le=ye)},setOp:function(De,Ye,ye){(he!==De||Re!==Ye||je!==ye)&&(n.stencilOp(De,Ye,ye),he=De,Re=Ye,je=ye)},setLocked:function(De){L=De},setClear:function(De){oe!==De&&(n.clearStencil(De),oe=De)},reset:function(){L=!1,te=null,J=null,de=null,le=null,he=null,Re=null,je=null,oe=null}}}let a=new t,r=new i,o=new s,l={},c=new WeakMap,u={},p={},d={},m=new WeakMap,h=[],v=null,f=!1,g=null,x=null,S=null,M=null,R=null,E=null,y=null,T=new $e(0,0,0),z=0,N=!1,F=null,V=null,O=null,P=null,q=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ae=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=ae>=1):Y.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=ae>=2);let ne=null,se={},Ee=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),K=new Lt().fromArray(Ee),ve=new Lt().fromArray(He);function Me(L,te,J,de){let le=new Uint8Array(4),he=n.createTexture();n.bindTexture(L,he),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<J;Re++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(te+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return he}let ke={};ke[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),r.setFunc(da),wn(!1),Dt(sh),_e(n.CULL_FACE),an(Bs);function _e(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Xe(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Bt(L,te){return d[L]!==te?(n.bindFramebuffer(L,te),d[L]=te,L===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=te),L===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Fe(L,te){let J=h,de=!1;if(L){J=m.get(te),J===void 0&&(J=[],m.set(te,J));let le=L.textures;if(J.length!==le.length||J[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Re=le.length;he<Re;he++)J[he]=n.COLOR_ATTACHMENT0+he;J.length=le.length,de=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,de=!0);de&&n.drawBuffers(J)}function xt(L){return v!==L?(n.useProgram(L),v=L,!0):!1}let Tt={[Fs]:n.FUNC_ADD,[ef]:n.FUNC_SUBTRACT,[tf]:n.FUNC_REVERSE_SUBTRACT};Tt[nf]=n.MIN,Tt[sf]=n.MAX;let st={[af]:n.ZERO,[rf]:n.ONE,[of]:n.SRC_COLOR,[oh]:n.SRC_ALPHA,[ff]:n.SRC_ALPHA_SATURATE,[uf]:n.DST_COLOR,[cf]:n.DST_ALPHA,[lf]:n.ONE_MINUS_SRC_COLOR,[lh]:n.ONE_MINUS_SRC_ALPHA,[df]:n.ONE_MINUS_DST_COLOR,[hf]:n.ONE_MINUS_DST_ALPHA,[pf]:n.CONSTANT_COLOR,[mf]:n.ONE_MINUS_CONSTANT_COLOR,[gf]:n.CONSTANT_ALPHA,[vf]:n.ONE_MINUS_CONSTANT_ALPHA};function an(L,te,J,de,le,he,Re,je,oe,De){if(L===Bs){f===!0&&(Xe(n.BLEND),f=!1);return}if(f===!1&&(_e(n.BLEND),f=!0),L!==Qd){if(L!==g||De!==N){if((x!==Fs||R!==Fs)&&(n.blendEquation(n.FUNC_ADD),x=Fs,R=Fs),De)switch(L){case Ca:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zt:n.blendFunc(n.ONE,n.ONE);break;case ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ze("WebGLState: Invalid blending: ",L);break}else switch(L){case Ca:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zt:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ah:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",L);break}S=null,M=null,E=null,y=null,T.set(0,0,0),z=0,g=L,N=De}return}le=le||te,he=he||J,Re=Re||de,(te!==x||le!==R)&&(n.blendEquationSeparate(Tt[te],Tt[le]),x=te,R=le),(J!==S||de!==M||he!==E||Re!==y)&&(n.blendFuncSeparate(st[J],st[de],st[he],st[Re]),S=J,M=de,E=he,y=Re),(je.equals(T)===!1||oe!==z)&&(n.blendColor(je.r,je.g,je.b,oe),T.copy(je),z=oe),g=L,N=!1}function Vt(L,te){L.side===yt?Xe(n.CULL_FACE):_e(n.CULL_FACE);let J=L.side===yn;te&&(J=!J),wn(J),L.blending===Ca&&L.transparent===!1?an(Bs):an(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);let de=L.stencilWrite;o.setTest(de),de&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Kt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function wn(L){F!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),F=L)}function Dt(L){L!==Zd?(_e(n.CULL_FACE),L!==V&&(L===sh?n.cullFace(n.BACK):L===Kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xe(n.CULL_FACE),V=L}function xi(L){L!==O&&(X&&n.lineWidth(L),O=L)}function Kt(L,te,J){L?(_e(n.POLYGON_OFFSET_FILL),(P!==te||q!==J)&&(P=te,q=J,r.getReversed()&&(te=-te,J=-J),n.polygonOffset(te,J))):Xe(n.POLYGON_OFFSET_FILL)}function Un(L){L?_e(n.SCISSOR_TEST):Xe(n.SCISSOR_TEST)}function Bn(L){L===void 0&&(L=n.TEXTURE0+Z-1),ne!==L&&(n.activeTexture(L),ne=L)}function Fn(L,te,J){J===void 0&&(ne===null?J=n.TEXTURE0+Z-1:J=ne);let de=se[J];de===void 0&&(de={type:void 0,texture:void 0},se[J]=de),(de.type!==L||de.texture!==te)&&(ne!==J&&(n.activeTexture(J),ne=J),n.bindTexture(L,te||ke[L]),de.type=L,de.texture=te)}function B(){let L=se[ne];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function On(){try{n.compressedTexImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function Rt(){try{n.compressedTexImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function Pt(){try{n.texSubImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function ge(){try{n.texSubImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function We(){try{n.texStorage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function C(){try{n.texStorage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function _(){try{n.texImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function W(){try{n.texImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function re(L){return p[L]!==void 0?p[L]:n.getParameter(L)}function ie(L,te){p[L]!==te&&(n.pixelStorei(L,te),p[L]=te)}function ce(L){K.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function pe(L){ve.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ve.copy(L))}function Q(L,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let de=J.get(L);de===void 0&&(de=n.getUniformBlockIndex(te,L.name),n.uniformBlockBinding(te,de,de),J.set(L,de))}function ee(L,te,J){let le=c.get(te).get(L);l[le]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,J),l[le]=J)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},ne=null,se={},d={},l={},m=new WeakMap,h=[],v=null,f=!1,g=null,x=null,S=null,M=null,R=null,E=null,y=null,T=new $e(0,0,0),z=0,N=!1,F=null,V=null,O=null,P=null,q=null,K.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:_e,disable:Xe,bindFramebuffer:Bt,drawBuffers:Fe,useProgram:xt,setBlending:an,setMaterial:Vt,setFlipSided:wn,setCullFace:Dt,setLineWidth:xi,setPolygonOffset:Kt,setScissorTest:Un,activeTexture:Bn,bindTexture:Fn,unbindTexture:B,compressedTexImage2D:On,compressedTexImage3D:Rt,texImage2D:_,texImage3D:W,pixelStorei:ie,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:We,texStorage3D:C,texSubImage2D:Pt,texSubImage3D:ge,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Ue,scissor:ce,viewport:pe,reset:ue}}function tb(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,u=new WeakMap,p=new Set,d,m=new WeakMap,h=new Set,v=new FinalizationRegistry(C=>h.delete(C)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,_){return f?new OffscreenCanvas(C,_):rr("canvas")}function x(C,_,W){let re=1,ie=We(C);if((ie.width>W||ie.height>W)&&(re=W/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ce=Math.floor(re*ie.width),pe=Math.floor(re*ie.height);d===void 0&&(d=g(ce,pe));let Q=_?g(ce,pe):d;return Q.width=ce,Q.height=pe,Q.getContext("2d").drawImage(C,0,0,ce,pe),Be("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ce+"x"+pe+")."),Q}else return"data"in C&&Be("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function S(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(C,_,W,re,ie,ce=!1){if(C!==null){if(n[C]!==void 0)return n[C];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pe;re&&(pe=e.get("EXT_texture_norm16"),pe||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=_;if(_===n.RED&&(W===n.FLOAT&&(Q=n.R32F),W===n.HALF_FLOAT&&(Q=n.R16F),W===n.UNSIGNED_BYTE&&(Q=n.R8),W===n.UNSIGNED_SHORT&&pe&&(Q=pe.R16_EXT),W===n.SHORT&&pe&&(Q=pe.R16_SNORM_EXT)),_===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.R8UI),W===n.UNSIGNED_SHORT&&(Q=n.R16UI),W===n.UNSIGNED_INT&&(Q=n.R32UI),W===n.BYTE&&(Q=n.R8I),W===n.SHORT&&(Q=n.R16I),W===n.INT&&(Q=n.R32I)),_===n.RG&&(W===n.FLOAT&&(Q=n.RG32F),W===n.HALF_FLOAT&&(Q=n.RG16F),W===n.UNSIGNED_BYTE&&(Q=n.RG8),W===n.UNSIGNED_SHORT&&pe&&(Q=pe.RG16_EXT),W===n.SHORT&&pe&&(Q=pe.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RG8UI),W===n.UNSIGNED_SHORT&&(Q=n.RG16UI),W===n.UNSIGNED_INT&&(Q=n.RG32UI),W===n.BYTE&&(Q=n.RG8I),W===n.SHORT&&(Q=n.RG16I),W===n.INT&&(Q=n.RG32I)),_===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),W===n.UNSIGNED_INT&&(Q=n.RGB32UI),W===n.BYTE&&(Q=n.RGB8I),W===n.SHORT&&(Q=n.RGB16I),W===n.INT&&(Q=n.RGB32I)),_===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),W===n.UNSIGNED_INT&&(Q=n.RGBA32UI),W===n.BYTE&&(Q=n.RGBA8I),W===n.SHORT&&(Q=n.RGBA16I),W===n.INT&&(Q=n.RGBA32I)),_===n.RGB&&(W===n.UNSIGNED_SHORT&&pe&&(Q=pe.RGB16_EXT),W===n.SHORT&&pe&&(Q=pe.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),_===n.RGBA){let ee=ce?ar:ot.getTransfer(ie);W===n.FLOAT&&(Q=n.RGBA32F),W===n.HALF_FLOAT&&(Q=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Q=ee===gt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&pe&&(Q=pe.RGBA16_EXT),W===n.SHORT&&pe&&(Q=pe.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(C,_){let W;return C?_===null||_===si||_===zs?W=n.DEPTH24_STENCIL8:_===Wn?W=n.DEPTH32F_STENCIL8:_===Pa&&(W=n.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===si||_===zs?W=n.DEPTH_COMPONENT24:_===Wn?W=n.DEPTH_COMPONENT32F:_===Pa&&(W=n.DEPTH_COMPONENT16),W}function T(C,_){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==tn&&C.minFilter!==gn?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function z(C){let _=new WeakRef(C);i.get(C).__ref=_,h.add(_),v.register(C,_,_)}function N(C){let _=i.get(C).__ref;_!==void 0&&(h.delete(_),v.unregister(_))}function F(C){O(C.target)}function V(C){P(C.target)}function O(C){C.removeEventListener("dispose",F),N(C),Z(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&p.delete(C)}function P(C){C.removeEventListener("dispose",V),N(C),ae(C)}function q(){for(let C of h){let _=C.deref();_!==void 0&&(_.isRenderTarget===!0?P(_):O(_))}h.clear(),p.clear()}function Z(C){let _=i.get(C);if(_.__webglInit===void 0)return;let W=C.source,re=m.get(W);if(re){let ie=re[_.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&X(C),Object.keys(re).length===0&&m.delete(W)}i.remove(C)}function X(C){let _=i.get(C);n.deleteTexture(_.__webglTexture);let W=C.source,re=m.get(W);delete re[_.__cacheKey],r.memory.textures--}function ae(C){let _=i.get(C);_.__depthDisposeCallback&&_.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&O(W),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(_.__webglFramebuffer[ie]))for(let ce=0;ce<_.__webglFramebuffer[ie].length;ce++)n.deleteFramebuffer(_.__webglFramebuffer[ie][ce]);else n.deleteFramebuffer(_.__webglFramebuffer[ie]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[ie])}else{if(Array.isArray(_.__webglFramebuffer))for(let ie=0;ie<_.__webglFramebuffer.length;ie++)n.deleteFramebuffer(_.__webglFramebuffer[ie]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ie=0;ie<_.__webglColorRenderbuffer.length;ie++)_.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[ie]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let re=C.textures;for(let ie=0,ce=re.length;ie<ce;ie++){let pe=i.get(re[ie]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),r.memory.textures--),i.remove(re[ie])}i.remove(C)}let Y=0;function ne(){Y=0}function se(){return Y}function Ee(C){Y=C}function He(){let C=Y;return C>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function K(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.mipmapsAutoUpdate),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function ve(C,_){let W=i.get(C);if(C.isVideoTexture&&Wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let re=C.image;if(re===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(W,C,_);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+_)}function Me(C,_){let W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Vt(W,C,_);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+_)}function ke(C,_){let W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Vt(W,C,_);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+_)}function _e(C,_){let W=i.get(C);if(C.version>0&&W.__version!==C.version){wn(W,C,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+_)}let Xe={[Fo]:n.REPEAT,[bi]:n.CLAMP_TO_EDGE,[Oo]:n.MIRRORED_REPEAT},Bt={[tn]:n.NEAREST,[_f]:n.NEAREST_MIPMAP_NEAREST,[Tr]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[ul]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},Fe={[Sf]:n.NEVER,[Eh]:n.ALWAYS,[Tf]:n.LESS,[Sh]:n.LEQUAL,[Ef]:n.EQUAL,[Th]:n.GEQUAL,[Af]:n.GREATER,[Cf]:n.NOTEQUAL};function xt(C,_){if(_.type===Wn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===gn||_.magFilter===ul||_.magFilter===Tr||_.magFilter===qi||_.minFilter===gn||_.minFilter===ul||_.minFilter===Tr||_.minFilter===qi)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Xe[_.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Xe[_.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Xe[_.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Bt[_.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Bt[_.minFilter]),_.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Fe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===tn||_.minFilter!==Tr&&_.minFilter!==qi||_.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Tt(C,_){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",F),z(_));let re=_.source,ie=m.get(re);ie===void 0&&(ie={},m.set(re,ie));let ce=K(_);if(ce!==C.__cacheKey){ie[ce]===void 0&&(ie[ce]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,W=!0),ie[ce].usedTimes++;let pe=ie[C.__cacheKey];pe!==void 0&&(ie[C.__cacheKey].usedTimes--,pe.usedTimes===0&&X(_)),C.__cacheKey=ce,C.__webglTexture=ie[ce].texture}return W}function st(C,_,W){return Math.floor(Math.floor(C/W)/_)}function an(C,_,W,re){let ce=C.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,W,re,_.data);else{ce.sort((L,te)=>L.start-te.start);let pe=0;for(let L=1;L<ce.length;L++){let te=ce[pe],J=ce[L],de=te.start+te.count,le=st(J.start,_.width,4),he=st(te.start,_.width,4);J.start<=de+1&&le===he&&st(J.start+J.count-1,_.width,4)===le?te.count=Math.max(te.count,J.start+J.count-te.start):(++pe,ce[pe]=J)}ce.length=pe+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let L=0,te=ce.length;L<te;L++){let J=ce[L],de=Math.floor(J.start/4),le=Math.ceil(J.count/4),he=de%_.width,Re=Math.floor(de/_.width),je=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,he,Re,je,oe,W,re,_.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Vt(C,_,W){let re=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(re=n.TEXTURE_3D);let ie=Tt(C,_),ce=_.source;t.bindTexture(re,C.__webglTexture,n.TEXTURE0+W);let pe=i.get(ce);if(ce.version!==pe.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let oe=ot.getPrimaries(ot.workingColorSpace),De=_.colorSpace===Yi?null:ot.getPrimaries(_.colorSpace),Ye=_.colorSpace===Yi||oe===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let ee=x(_.image,!1,s.maxTextureSize);ee=Ue(_,ee);let ue=a.convert(_.format,_.colorSpace),L=a.convert(_.type),te=E(_.internalFormat,ue,L,_.normalized,_.colorSpace,_.isVideoTexture);xt(re,_);let J,de=_.mipmaps,le=_.isVideoTexture!==!0,he=pe.__version===void 0||ie===!0,Re=ce.dataReady,je=T(_,ee);if(_.isDepthTexture)te=y(_.format===Xi,_.type),he&&(le?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,ue,L,null));else if(_.isDataTexture)if(de.length>0){le&&he&&t.texStorage2D(n.TEXTURE_2D,je,te,de[0].width,de[0].height);for(let oe=0,De=de.length;oe<De;oe++)J=de[oe],le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,L,J.data):t.texImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,ue,L,J.data);_.generateMipmaps=!1}else le?(he&&t.texStorage2D(n.TEXTURE_2D,je,te,ee.width,ee.height),Re&&an(_,ee,ue,L)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,ue,L,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){le&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,te,de[0].width,de[0].height,ee.depth);for(let oe=0,De=de.length;oe<De;oe++)if(J=de[oe],_.format!==ri)if(ue!==null)if(le){if(Re)if(_.layerUpdates.size>0){let Ye=kh(J.width,J.height,_.format,_.type);for(let ye of _.layerUpdates){let _t=J.data.subarray(ye*Ye/J.data.BYTES_PER_ELEMENT,(ye+1)*Ye/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ye,J.width,J.height,1,ue,_t)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,ue,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,te,J.width,J.height,ee.depth,0,J.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,ue,L,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,te,J.width,J.height,ee.depth,0,ue,L,J.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{le&&he&&t.texStorage2D(n.TEXTURE_2D,je,te,de[0].width,de[0].height);for(let oe=0,De=de.length;oe<De;oe++)J=de[oe],_.format!==ri?ue!==null?le?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,J.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,J.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,L,J.data):t.texImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,ue,L,J.data)}else if(_.isDataArrayTexture)if(le){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,te,ee.width,ee.height,ee.depth),Re)if(_.layerUpdates.size>0){let oe=kh(ee.width,ee.height,_.format,_.type);for(let De of _.layerUpdates){let Ye=ee.data.subarray(De*oe/ee.data.BYTES_PER_ELEMENT,(De+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,ee.width,ee.height,1,ue,L,Ye)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,L,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,ue,L,ee.data);else if(_.isData3DTexture)le?(he&&t.texStorage3D(n.TEXTURE_3D,je,te,ee.width,ee.height,ee.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,L,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,ue,L,ee.data);else if(_.isFramebufferTexture){if(he)if(le)t.texStorage2D(n.TEXTURE_2D,je,te,ee.width,ee.height);else{let oe=ee.width,De=ee.height;for(let Ye=0;Ye<je;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,te,oe,De,0,ue,L,null),oe>>=1,De>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),ee.parentNode!==oe){oe.appendChild(ee),p.add(_),oe.onpaint=De=>{let Ye=De.changedElements;for(let ye of p)Ye.includes(ye.image)&&(ye.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let Ye=n.RGBA,ye=n.RGBA,_t=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,ye,_t,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(le&&he){let oe=We(de[0]);t.texStorage2D(n.TEXTURE_2D,je,te,oe.width,oe.height)}for(let oe=0,De=de.length;oe<De;oe++)J=de[oe],le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue,L,J):t.texImage2D(n.TEXTURE_2D,oe,te,ue,L,J);_.generateMipmaps=!1}else if(le){if(he){let oe=We(ee);t.texStorage2D(n.TEXTURE_2D,je,te,oe.width,oe.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,L,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,ue,L,ee);S(_)&&_.mipmapsAutoUpdate===!0&&M(re),pe.__version=ce.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function wn(C,_,W){if(_.image.length!==6)return;let re=Tt(C,_),ie=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+W);let ce=i.get(ie);if(ie.version!==ce.__version||re===!0){t.activeTexture(n.TEXTURE0+W);let pe=ot.getPrimaries(ot.workingColorSpace),Q=_.colorSpace===Yi?null:ot.getPrimaries(_.colorSpace),ee=_.colorSpace===Yi||pe===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ue=_.isCompressedTexture||_.image[0].isCompressedTexture,L=_.image[0]&&_.image[0].isDataTexture,te=[];for(let ye=0;ye<6;ye++)!ue&&!L?te[ye]=x(_.image[ye],!0,s.maxCubemapSize):te[ye]=L?_.image[ye].image:_.image[ye],te[ye]=Ue(_,te[ye]);let J=te[0],de=a.convert(_.format,_.colorSpace),le=a.convert(_.type),he=E(_.internalFormat,de,le,_.normalized,_.colorSpace),Re=_.isVideoTexture!==!0,je=ce.__version===void 0||re===!0,oe=ie.dataReady,De=T(_,J);xt(n.TEXTURE_CUBE_MAP,_);let Ye;if(_.isDepthTexture){if(he=y(_.format===Xi,_.type),je)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,J.width,J.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,J.width,J.height,0,de,le,null)}else if(ue){Re&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,he,J.width,J.height);for(let ye=0;ye<6;ye++){Ye=te[ye].mipmaps;for(let _t=0;_t<Ye.length;_t++){let Jt=Ye[_t];_.format!==ri?de!==null?Re?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_t,0,0,Jt.width,Jt.height,de,Jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_t,he,Jt.width,Jt.height,0,Jt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_t,0,0,Jt.width,Jt.height,de,le,Jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_t,he,Jt.width,Jt.height,0,de,le,Jt.data)}}}else{if(Ye=_.mipmaps,Re&&je){Ye.length>0&&De++;let ye=We(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,he,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(L){Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,te[ye].width,te[ye].height,de,le,te[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,te[ye].width,te[ye].height,0,de,le,te[ye].data);for(let _t=0;_t<Ye.length;_t++){let ns=Ye[_t].image[ye].image;Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_t+1,0,0,ns.width,ns.height,de,le,ns.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_t+1,he,ns.width,ns.height,0,de,le,ns.data)}}else{Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,de,le,te[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,de,le,te[ye]);for(let _t=0;_t<Ye.length;_t++){let Jt=Ye[_t];Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_t+1,0,0,de,le,Jt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,_t+1,he,de,le,Jt.image[ye])}}}S(_)&&_.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ce.__version=ie.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Dt(C,_,W,re,ie,ce){let pe=a.convert(W.format,W.colorSpace),Q=a.convert(W.type),ee=E(W.internalFormat,pe,Q,W.normalized,W.colorSpace),ue=i.get(_),L=i.get(W);if(L.__renderTarget=_,!ue.__hasExternalTextures){let te=Math.max(1,_.width>>ce),J=Math.max(1,_.height>>ce);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ce,ee,te,J,_.depth,0,pe,Q,null):t.texImage2D(ie,ce,ee,te,J,0,pe,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ie,L.__webglTexture,0,Pt(_)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ie,L.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xi(C,_,W){if(n.bindRenderbuffer(n.RENDERBUFFER,C),_.depthBuffer){let re=_.depthTexture,ie=re&&re.isDepthTexture?re.type:null,ce=y(_.stencilBuffer,ie),pe=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt(_),ce,_.width,_.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt(_),ce,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ce,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,C)}else{let re=_.textures;for(let ie=0;ie<re.length;ie++){let ce=re[ie],pe=a.convert(ce.format,ce.colorSpace),Q=a.convert(ce.type),ee=E(ce.internalFormat,pe,Q,ce.normalized,ce.colorSpace);ge(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt(_),ee,_.width,_.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt(_),ee,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ee,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Kt(C,_,W){let re=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(_.depthTexture);ie.__renderTarget=_;let ce=re?_.depthTexture.image[0]:_.depthTexture.image;(!ie.__webglTexture||ce.width!==_.width||ce.height!==_.height)&&(ce.width=_.width,ce.height=_.height,_.depthTexture.needsUpdate=!0),re?_e(_.depthTexture,0):ve(_.depthTexture,0);let pe=ie.__webglTexture,Q=Pt(_),ee=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ue=_.depthTexture.format===Xi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Gi)ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ee,pe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ee,pe,0);else if(_.depthTexture.format===Xi)ge(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ee,pe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ee,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Un(C){let _=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),re){let ie=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),_.__depthDisposeCallback=ie}_.__boundDepthTexture=re}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)Kt(_.__webglFramebuffer[re],C,re);else C.texture.mipmaps.length>0?Kt(_.__webglFramebuffer[0],C,0):Kt(_.__webglFramebuffer,C,0);else if(W){_.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[re]),_.__webglDepthbuffer[re]===void 0)_.__webglDepthbuffer[re]=n.createRenderbuffer(),xi(_.__webglDepthbuffer[re],C,!1);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=_.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ce)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),xi(_.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Bn(C,_,W){let re=i.get(C);_!==void 0&&Dt(re.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Un(C)}function Fn(C){let _=C.texture,W=i.get(C),re=i.get(_);C.addEventListener("dispose",V),z(C);let ie=C.textures,ce=C.isWebGLCubeRenderTarget===!0,pe=ie.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=_.version,r.memory.textures++),ce){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let ee=0;ee<_.mipmaps.length;ee++)W.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else W.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(_.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<_.mipmaps.length;Q++)W.__webglFramebuffer[Q]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(pe)for(let Q=0,ee=ie.length;Q<ee;Q++){let ue=i.get(ie[Q]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&ge(C)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];W.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let ue=a.convert(ee.format,ee.colorSpace),L=a.convert(ee.type),te=E(ee.internalFormat,ue,L,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),J=Pt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,te,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),xi(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),xt(n.TEXTURE_CUBE_MAP,_);for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)Dt(W.__webglFramebuffer[Q][ee],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else Dt(W.__webglFramebuffer[Q],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(_)?M(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Q=0,ee=ie.length;Q<ee;Q++){let ue=ie[Q],L=i.get(ue),te=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,L.__webglTexture),xt(te,ue),Dt(W.__webglFramebuffer,C,ue,n.COLOR_ATTACHMENT0+Q,te,0),S(ue)&&M(te)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,re.__webglTexture),xt(Q,_),_.mipmaps.length>0)for(let ee=0;ee<_.mipmaps.length;ee++)Dt(W.__webglFramebuffer[ee],C,_,n.COLOR_ATTACHMENT0,Q,ee);else Dt(W.__webglFramebuffer,C,_,n.COLOR_ATTACHMENT0,Q,0);S(_)?M(Q):_.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Un(C)}function B(C){let _=C.textures;for(let W=0,re=_.length;W<re;W++){let ie=_[W];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let ce=R(C),pe=i.get(ie).__webglTexture;t.bindTexture(ce,pe),M(ce),t.unbindTexture()}}}let On=[];function Rt(C){if(C.samples>0){if(ge(C)===!1){let _=C.textures,W=C.width,re=C.height,ie=n.COLOR_BUFFER_BIT,ce=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(C),Q=_.length>1;if(Q)for(let ue=0;ue<_.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<_.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let L=i.get(_[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,W,re,0,0,W,re,ie,n.NEAREST),l===!0&&(On.length=0,On.push(n.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&On.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,On))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ue=0;ue<_.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let L=i.get(_[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let _=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Pt(C){return Math.min(s.maxSamples,C.samples)}function ge(C){let _=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Wt(C){let _=r.render.frame;u.get(C)!==_&&(u.set(C,_),C.update())}function Ue(C,_){let W=C.colorSpace,re=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==sr&&W!==Yi&&(ot.getTransfer(W)===gt?(re!==ri||ie!==Mn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",W)),_}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=ne,this.getTextureUnits=se,this.setTextureUnits=Ee,this.setTexture2D=ve,this.setTexture2DArray=Me,this.setTexture3D=ke,this.setTextureCube=_e,this.rebindTextures=Bn,this.setupRenderTarget=Fn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Un,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=ge,this.dispose=q}function nb(n,e){function t(i,s=Yi){let a,r=ot.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yh)return n.BYTE;if(i===xh)return n.SHORT;if(i===Pa)return n.UNSIGNED_SHORT;if(i===dl)return n.INT;if(i===si)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===ai)return n.HALF_FLOAT;if(i===wh)return n.ALPHA;if(i===Mh)return n.RGB;if(i===ri)return n.RGBA;if(i===Gi)return n.DEPTH_COMPONENT;if(i===Xi)return n.DEPTH_STENCIL;if(i===ml)return n.RED;if(i===gl)return n.RED_INTEGER;if(i===_s)return n.RG;if(i===vl)return n.RG_INTEGER;if(i===yl)return n.RGBA_INTEGER;if(i===Er||i===Ar||i===Cr||i===Rr)if(r===gt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Er)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Er)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ar)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xl||i===_l||i===bl||i===wl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===xl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_l)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ml||i===Sl||i===Tl||i===El||i===Al||i===Pr||i===Cl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ml||i===Sl)return r===gt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Tl)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===El)return a.COMPRESSED_R11_EAC;if(i===Al)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Pr)return a.COMPRESSED_RG11_EAC;if(i===Cl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rl||i===Pl||i===Ll||i===Il||i===Dl||i===Nl||i===kl||i===Ul||i===Bl||i===Fl||i===Ol||i===zl||i===Gl||i===Hl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Rl)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pl)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ll)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Il)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dl)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nl)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kl)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ul)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bl)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fl)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ol)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hl)return r===gt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vl||i===Wl||i===$l)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Vl)return r===gt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ql||i===Xl||i===Lr||i===Yl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ql)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Xl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ib=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sb=`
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

}`,jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Si({vertexShader:ib,fragmentShader:sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new $i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends ni{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,p=null,d=null,m=null,h=null,v=typeof XRWebGLBinding<"u",f=new jh,g={},x=t.getContextAttributes(),S=null,M=null,R=[],E=[],y=new Ce,T=null,z=null,N=new dn;N.viewport=new Lt;let F=new dn;F.viewport=new Lt;let V=[N,F],O=new ol,P=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ve=R[K];return ve===void 0&&(ve=new ya,R[K]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(K){let ve=R[K];return ve===void 0&&(ve=new ya,R[K]=ve),ve.getGripSpace()},this.getHand=function(K){let ve=R[K];return ve===void 0&&(ve=new ya,R[K]=ve),ve.getHandSpace()};function Z(K){let ve=E.indexOf(K.inputSource);if(ve===-1)return;let Me=R[ve];Me!==void 0&&(Me.update(K.inputSource,K.frame,c||r),Me.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ae);for(let K=0;K<R.length;K++){let ve=E[K];ve!==null&&(E[K]=null,R[K].disconnect(ve))}P=null,q=null,f.reset();for(let K in g)delete g[K];if(e.setRenderTarget(S),m=null,d=null,p=null,s=null,M=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),z!==null){let K=z.camera;K.fov=z.fov,K.zoom=z.zoom,K.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ae),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,ke=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=x.stencil?Xi:Gi,ke=x.stencil?zs:si);let Xe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:a};p=this.getBinding(),d=p.createProjectionLayer(Xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ln(d.textureWidth,d.textureHeight,{format:ri,type:Mn,depthTexture:new Wi(d.textureWidth,d.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Ln(m.framebufferWidth,m.framebufferHeight,{format:ri,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ae(K){for(let ve=0;ve<K.removed.length;ve++){let Me=K.removed[ve],ke=E.indexOf(Me);ke>=0&&(E[ke]=null,R[ke].disconnect(Me))}for(let ve=0;ve<K.added.length;ve++){let Me=K.added[ve],ke=E.indexOf(Me);if(ke===-1){for(let Xe=0;Xe<R.length;Xe++)if(Xe>=E.length){E.push(Me),ke=Xe;break}else if(E[Xe]===null){E[Xe]=Me,ke=Xe;break}if(ke===-1)break}let _e=R[ke];_e&&_e.connect(Me)}}function Y(K,ve){ve===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ve.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ve=K.near,Me=K.far;f.texture!==null&&(f.depthNear>0&&(ve=f.depthNear),f.depthFar>0&&(Me=f.depthFar)),O.near=F.near=N.near=ve,O.far=F.far=N.far=Me,(P!==O.near||q!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,q=O.far),O.layers.mask=K.layers.mask|6,N.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;let ke=K.parent,_e=O.cameras;Y(O,ke);for(let Xe=0;Xe<_e.length;Xe++)Y(_e[Xe],ke);O.projectionMatrix.copy(N.projectionMatrix),O.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&K.isPerspectiveCamera&&(z={camera:K,fov:K.fov,zoom:K.zoom}),ne(K,O,ke)};function ne(K,ve,Me){Me===null?K.matrix.copy(ve.matrixWorld):(K.matrix.copy(Me.matrixWorld),K.matrix.invert(),K.matrix.multiply(ve.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ve.projectionMatrix),K.projectionMatrixInverse.copy(ve.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ma*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(K){return g[K]};let se=null;function Ee(K,ve){if(u=ve.getViewerPose(c||r),h=ve,u!==null){let Me=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let ke=!1;Me.length!==O.cameras.length&&(O.cameras.length=0,ke=!0);for(let Fe=0;Fe<Me.length;Fe++){let xt=Me[Fe],Tt=null;if(m!==null)Tt=m.getViewport(xt);else{let an=p.getViewSubImage(d,xt);Tt=an.viewport,Fe===0&&(e.setRenderTargetTextures(M,an.colorTexture,an.depthStencilTexture),e.setRenderTarget(M))}let st=V[Fe];st===void 0&&(st=new dn,st.layers.enable(Fe),st.viewport=new Lt,V[Fe]=st),st.matrix.fromArray(xt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(xt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),Fe===0&&(O.matrix.copy(st.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ke===!0&&O.cameras.push(st)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=i.getBinding();let Fe=p.getDepthInformation(Me[0]);Fe&&Fe.isValid&&Fe.texture&&f.init(Fe,s.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),p=i.getBinding();for(let Fe=0;Fe<Me.length;Fe++){let xt=Me[Fe].camera;if(xt){let Tt=g[xt];Tt||(Tt=new vr,g[xt]=Tt);let st=p.getCameraImage(xt);Tt.sourceTexture=st}}}}for(let Me=0;Me<R.length;Me++){let ke=E[Me],_e=R[Me];ke!==null&&_e!==void 0&&_e.update(ke,ve,c||r)}se&&se(K,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),h=null}let He=new op;He.setAnimationLoop(Ee),this.setAnimationLoop=function(K){se=K},this.dispose=function(){}}},ab=new vt,vp=new Ve;vp.set(-1,0,0,0,1,0,0,0,1);function rb(n,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function i(f,g){g.color.getRGB(f.fogColor.value,Ih(n)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,x,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(f,g):g.isMeshLambertMaterial?(a(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(f,g),p(f,g)):g.isMeshPhongMaterial?(a(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(f,g),d(f,g),g.isMeshPhysicalMaterial&&m(f,g,M)):g.isMeshMatcapMaterial?(a(f,g),h(f,g)):g.isMeshDepthMaterial?a(f,g):g.isMeshDistanceMaterial?(a(f,g),v(f,g)):g.isMeshNormalMaterial?a(f,g):g.isLineBasicMaterial?(r(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,x,S):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===yn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===yn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let x=e.get(g),S=x.envMap,M=x.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(ab.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(vp),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function r(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,x,S){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*x,f.scale.value=S*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function p(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function d(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function m(f,g,x){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function h(f,g){g.matcap&&(f.matcap.value=g.matcap)}function v(f,g){let x=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ob(n,e,t,i){let s={},a={};function r(x,S){let M=S.program;i.uniformBlockBinding(x,M,s[x.id])}function o(x,S){let M=s[x.id];M===void 0&&(h(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",f));let R=S.program;i.updateUBOMapping(x,R);let E=e.render.frame;a[x.id]!==E&&(c(x),a[x.id]=E)}function l(x){let S=n.createBuffer(),M=x.__size,R=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],M=x.uniforms,R=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let E=0,y=M.length;E<y;E++){let T=M[E];if(Array.isArray(T))for(let z=0,N=T.length;z<N;z++)u(T[z],E,z,R);else u(T,E,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,S,M,R){if(d(x,S,M,R)===!0){let E=x.__offset,y=x.value;if(Array.isArray(y)){let T=0;for(let z=0;z<y.length;z++){let N=y[z],F=v(N,!0);p(N,x.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,x.__data)}}function p(x,S,M){typeof x=="number"||typeof x=="boolean"?S[M]=x:x.isMatrix3?(S[M]=x.elements[0],S[M+1]=x.elements[1],S[M+2]=x.elements[2],S[M+3]=0,S[M+4]=x.elements[3],S[M+5]=x.elements[4],S[M+6]=x.elements[5],S[M+7]=0,S[M+8]=x.elements[6],S[M+9]=x.elements[7],S[M+10]=x.elements[8],S[M+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-M),M):x.toArray(S,M)}function d(x,S,M,R){let E=x.value,y=S+"_"+M;if(Array.isArray(E)){R[y]===void 0&&(R[y]=[]);let T=R[y],z=!1;for(let N=0;N<E.length;N++)m(E[N],T,N)===!0&&(z=!0);return z}return m(E,R,y)}function m(x,S,M){if(S[M]===void 0)return typeof x=="number"||typeof x=="boolean"?S[M]=x:ArrayBuffer.isView(x)?S[M]=x.slice():S[M]=x.clone(),!0;{let R=S[M];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return S[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function h(x){let S=x.uniforms,M=0,R=16;for(let y=0,T=S.length;y<T;y++){let z=Array.isArray(S[y])?S[y]:[S[y]];for(let N=0,F=z.length;N<F;N++){let V=z[N],O=Array.isArray(V.value)?V.value:[V.value],P=Array.isArray(S[y])||Array.isArray(V.value),q=M;for(let X=0,ae=O.length;X<ae;X++){let Y=O[X],ne=v(Y,P),se=M%R,Ee=se%ne.boundary,He=se+Ee;M+=Ee,He!==0&&R-He<ne.storage&&(M+=R-He),X===0&&(q=M),M+=ne.storage}let Z=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Z((M-q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=q}}let E=M%R;return E>0&&(M+=R-E),x.__size=M,x.__cache={},this}function v(x,S){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(x){let S=x.target;S.removeEventListener("dispose",f),n.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},a={}}return{bind:r,update:o,dispose:g}}var lb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function cb(){return Ei===null&&(Ei=new ur(lb,16,16,_s,ai),Ei.name="DFG_LUT",Ei.minFilter=gn,Ei.magFilter=gn,Ei.wrapS=bi,Ei.wrapT=bi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var kr=class{constructor(e={}){let{canvas:t=Pf(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Mn}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=r;let v=m,f=new Set([yl,vl,gl]),g=new Set([Mn,si,Pa,zs,fl,pl]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,E=null,y=[],T=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,F=!1,V=null,O=null,P=null,q=null;this._outputColorSpace=$t;let Z=0,X=0,ae=null,Y=-1,ne=null,se=new Lt,Ee=new Lt,He=null,K=new $e(0),ve=0,Me=t.width,ke=t.height,_e=1,Xe=null,Bt=null,Fe=new Lt(0,0,Me,ke),xt=new Lt(0,0,Me,ke),Tt=!1,st=new us,an=new Wo,Vt=!1,wn=!1,Dt=new vt,xi=new U,Kt=new Lt,Un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bn=!1;function Fn(){return ae===null?_e:1}let B=i;function On(b,k){return t.getContext(b,k)}let Rt,Pt,ge,Wt,Ue,We,C,_,W,re,ie,ce,pe,Q,ee,ue,L,te,J,de,le,he,Re;try{let b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",ye,!1),B===null){let k="webgl2";if(B=On(k,b),B===null)throw On(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(b){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ze("WebGLRenderer: "+b.message),b}function je(){Rt=new _x(B),Rt.init(),le=new nb(B,Rt),Pt=new cx(B,Rt,e,le),ge=new eb(B,Rt),Pt.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),O=B.createFramebuffer(),P=B.createFramebuffer(),q=B.createFramebuffer(),Wt=new Mx(B),Ue=new z_,We=new tb(B,Rt,ge,Ue,Pt,le,Wt),C=new xx(N),_=new T0(B),he=new ox(B,_),W=new bx(B,_,Wt,he),re=new Tx(B,W,_,he,Wt),te=new Sx(B,Pt,We),ee=new hx(Ue),ie=new O_(N,C,Rt,Pt,he,ee),ce=new rb(N,Ue),pe=new H_,Q=new Y_(Rt),L=new rx(N,C,ge,re,h,l),ue=new Q_(N,re,Pt),Re=new ob(B,Wt,Pt,ge),J=new lx(B,Rt,Wt),de=new wx(B,Rt,Wt),Wt.programs=ie.programs,N.capabilities=Pt,N.extensions=Rt,N.properties=Ue,N.renderLists=pe,N.shadowMap=ue,N.state=ge,N.info=Wt}v!==Mn&&(z=new Ax(v,t.width,t.height,o,s,a));let oe=new Zh(N,B);this.xr=oe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=Rt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Rt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(b){b!==void 0&&(_e=b,this.setSize(Me,ke,!1))},this.getSize=function(b){return b.set(Me,ke)},this.setSize=function(b,k,j=!0){if(oe.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=b,ke=k,t.width=Math.floor(b*_e),t.height=Math.floor(k*_e),j===!0&&(t.style.width=b+"px",t.style.height=k+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(Me*_e,ke*_e).floor()},this.setDrawingBufferSize=function(b,k,j){Me=b,ke=k,_e=j,t.width=Math.floor(b*j),t.height=Math.floor(k*j),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(v===Mn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(se)},this.getViewport=function(b){return b.copy(Fe)},this.setViewport=function(b,k,j,H){b.isVector4?Fe.set(b.x,b.y,b.z,b.w):Fe.set(b,k,j,H),ge.viewport(se.copy(Fe).multiplyScalar(Fn()).round())},this.getScissor=function(b){return b.copy(xt)},this.setScissor=function(b,k,j,H){b.isVector4?xt.set(b.x,b.y,b.z,b.w):xt.set(b,k,j,H),ge.scissor(Ee.copy(xt).multiplyScalar(Fn()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(b){ge.setScissorTest(Tt=b)},this.setOpaqueSort=function(b){Xe=b},this.setTransparentSort=function(b){Bt=b},this.getClearColor=function(b){return b.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,j=!0){let H=0;if(b){let $=!1;if(ae!==null){let me=ae.texture.format;$=f.has(me)}if($){let me=ae.texture.type,we=g.has(me),fe=L.getClearColor(),be=L.getClearAlpha(),Ae=fe.r,qe=fe.g,at=fe.b;we?(x[0]=Ae,x[1]=qe,x[2]=at,x[3]=be,B.clearBufferuiv(B.COLOR,0,x)):(S[0]=Ae,S[1]=qe,S[2]=at,S[3]=be,B.clearBufferiv(B.COLOR,0,S))}else H|=B.COLOR_BUFFER_BIT}k&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),V=b},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),L.dispose(),pe.dispose(),Q.dispose(),We.dispose(),Ue.dispose(),C.dispose(),re.dispose(),W.dispose(),he.dispose(),Re.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ld),oe.removeEventListener("sessionend",cd),Rs.stop()};function De(b){b.preventDefault(),Ch("WebGLRenderer: Context Lost."),F=!0}function Ye(){Ch("WebGLRenderer: Context Restored."),F=!1;let b=Wt.autoReset,k=ue.enabled,j=ue.autoUpdate,H=ue.needsUpdate,$=ue.type;je(),Wt.autoReset=b,ue.enabled=k,ue.autoUpdate=j,ue.needsUpdate=H,ue.type=$}function ye(b){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function _t(b){let k=b.target;k.removeEventListener("dispose",_t),Jt(k)}function Jt(b){ns(b),Ue.remove(b)}function ns(b){let k=Ue.get(b).programs;k!==void 0&&(k.forEach(function(j){ie.releaseProgram(j)}),b.isShaderMaterial&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,j,H,$,me){k===null&&(k=Un);let we=$.isMesh&&$.matrixWorld.determinantAffine()<0,fe=Tg(b,k,j,H,$);ge.setMaterial(H,we);let be=j.index,Ae=1;if(H.wireframe===!0){if(be=W.getWireframeAttribute(j),be===void 0)return;Ae=2}let qe=j.drawRange,at=j.attributes.position,Se=qe.start*Ae,rt=(qe.start+qe.count)*Ae;me!==null&&(Se=Math.max(Se,me.start*Ae),rt=Math.min(rt,(me.start+me.count)*Ae)),be!==null?(Se=Math.max(Se,0),rt=Math.min(rt,be.count)):at!=null&&(Se=Math.max(Se,0),rt=Math.min(rt,at.count));let Ft=rt-Se;if(Ft<0||Ft===1/0)return;he.setup($,H,fe,j,be);let At,Et=J;if(be!==null&&(At=_.get(be),Et=de,Et.setIndex(At)),$.isMesh)H.wireframe===!0?(ge.setLineWidth(H.wireframeLinewidth*Fn()),Et.setMode(B.LINES)):Et.setMode(B.TRIANGLES);else if($.isLine){let ln=H.linewidth;ln===void 0&&(ln=1),ge.setLineWidth(ln*Fn()),$.isLineSegments?Et.setMode(B.LINES):$.isLineLoop?Et.setMode(B.LINE_LOOP):Et.setMode(B.LINE_STRIP)}else $.isPoints?Et.setMode(B.POINTS):$.isSprite&&Et.setMode(B.TRIANGLES);if($.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))Et.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ln=$._multiDrawStarts,Te=$._multiDrawCounts,pn=$._multiDrawCount,pt=be?_.get(be).bytesPerElement:1,Ps=Ue.get(H).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)Ps.setValue(B,"_gl_DrawID",cn),Et.render(ln[cn]/pt,Te[cn])}else if($.isInstancedMesh)Et.renderInstances(Se,Ft,$.count);else if(j.isInstancedBufferGeometry){let ln=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Te=Math.min(j.instanceCount,ln);Et.renderInstances(Se,Ft,Te)}else Et.render(Se,Ft)};function od(b,k,j,H){V!==null&&b.isNodeMaterial&&V.setObject(H,b),Vt===!0&&ee.setState(b,j,!1),b.transparent===!0&&b.side===yt&&b.forceSinglePass===!1?(b.side=yn,b.needsUpdate=!0,qa(b,k,H),b.side=xs,b.needsUpdate=!0,qa(b,k,H),b.side=yt):qa(b,k,H)}this.compile=function(b,k,j=null){j===null&&(j=b),V!==null&&V.renderStart(b,k,j),E=Q.get(j),E.init(k),T.push(E),j.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),b!==j&&b.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),E.setupLights(),V!==null&&V.updateLights(E.state.lightsArray),wn=this.localClippingEnabled,Vt=ee.init(this.clippingPlanes,wn),Vt===!0&&ee.setGlobalState(this.clippingPlanes,k),V!==null&&ue.render(E.state.shadowsArray,j,k);let H=new Set;return b.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let me=$.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){let fe=me[we];od(fe,j,k,$),H.add(fe)}else od(me,j,k,$),H.add(me)}),E=T.pop(),V!==null&&V.renderEnd(),H},this.compileAsync=function(b,k,j=null){let H=this.compile(b,k,j);return new Promise($=>{function me(){if(H.forEach(function(we){let be=Ue.get(we).currentProgram;(be===void 0||be.isReady())&&H.delete(we)}),H.size===0){$(b);return}setTimeout(me,10)}Rt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Ec=null;function Mg(b){Ec&&Ec(b)}function ld(){Rs.stop()}function cd(){Rs.start()}let Rs=new op;Rs.setAnimationLoop(Mg),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(b){Ec=b,oe.setAnimationLoop(b),b===null?Rs.stop():Rs.start()},oe.addEventListener("sessionstart",ld),oe.addEventListener("sessionend",cd),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;V!==null&&V.renderStart(b,k);let j=oe.enabled===!0&&oe.isPresenting===!0,H=z!==null&&(ae===null||j)&&z.begin(N,ae);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(k),k=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(N,b,k,ae),E=Q.get(b,T.length),E.init(k),E.state.textureUnits=We.getTextureUnits(),T.push(E),Dt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?an.setFromArrayCamera(k):st.setFromProjectionMatrix(Dt,Gn,k.reversedDepth),wn=this.localClippingEnabled,Vt=ee.init(this.clippingPlanes,wn),R=pe.get(b,y.length),R.init(),y.push(R),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let we=N.xr.getDepthSensingMesh();we!==null&&Ac(we,k,-1/0,N.sortObjects)}Ac(b,k,0,N.sortObjects),R.finish(),V!==null&&V.updateLights(E.state.lightsArray),N.sortObjects===!0&&R.sort(Xe,Bt),Bn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Bn&&L.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&ee.beginShadows();let $=E.state.shadowsArray;if(ue.render($,b,k),Vt===!0&&ee.endShadows(),(H&&z.hasRenderPass())===!1){let we=R.opaque,fe=R.transmissive;if(E.setupLights(),k.isArrayCamera){let be=k.cameras;if(fe.length>0)for(let Ae=0,qe=be.length;Ae<qe;Ae++){let at=be[Ae];ud(we,fe,b,at)}Bn&&L.render(b);for(let Ae=0,qe=be.length;Ae<qe;Ae++){let at=be[Ae];hd(R,b,at,at.viewport)}}else fe.length>0&&ud(we,fe,b,k),Bn&&L.render(b),hd(R,b,k)}ae!==null&&X===0&&(We.updateMultisampleRenderTarget(ae),We.updateRenderTargetMipmap(ae)),H&&z.end(N),b.isScene===!0&&b.onAfterRender(N,b,k),he.resetDefaultState(),Y=-1,ne=null,T.pop(),T.length>0?(E=T[T.length-1],We.setTextureUnits(E.state.textureUnits),Vt===!0&&ee.setGlobalState(N.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,V!==null&&V.renderEnd()};function Ac(b,k,j,H){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let we=k.isArrayCamera?an:st;if(!b.frustumCulled||b.intersectsFrustum(we)){H&&Kt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Dt);let fe=re.update(b),be=b.material;be.visible&&R.push(b,fe,be,j,Kt.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){let we=k.isArrayCamera?an:st;if(!b.frustumCulled||b.intersectsFrustum(we)){let fe=re.update(b),be=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Kt.copy(b.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Kt.copy(fe.boundingSphere.center)),Kt.applyMatrix4(b.matrixWorld).applyMatrix4(Dt)),Array.isArray(be)){let Ae=fe.groups;for(let qe=0,at=Ae.length;qe<at;qe++){let Se=Ae[qe],rt=be[Se.materialIndex];rt&&rt.visible&&R.push(b,fe,rt,j,Kt.z,Se,k)}}else be.visible&&R.push(b,fe,be,j,Kt.z,null,k)}}}let me=b.children;for(let we=0,fe=me.length;we<fe;we++)Ac(me[we],k,j,H)}function hd(b,k,j,H){let{opaque:$,transmissive:me,transparent:we}=b;E.setupLightsView(j),Vt===!0&&ee.setGlobalState(N.clippingPlanes,j),H&&ge.viewport(se.copy(H)),$.length>0&&to($,k,j),me.length>0&&to(me,k,j),we.length>0&&to(we,k,j),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ud(b,k,j,H){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let Se=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new Ln(1,1,{generateMipmaps:!0,type:Se?ai:Mn,minFilter:qi,samples:Math.max(4,Pt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let me=E.state.transmissionRenderTarget[H.id],we=H.viewport||se;me.setSize(we.z*N.transmissionResolutionScale,we.w*N.transmissionResolutionScale);let fe=N.getRenderTarget(),be=N.getActiveCubeFace(),Ae=N.getActiveMipmapLevel();N.setRenderTarget(me),N.getClearColor(K),ve=N.getClearAlpha(),ve<1&&N.setClearColor(16777215,.5),N.clear(),Bn&&L.render(j);let qe=N.toneMapping;N.toneMapping=Ti;let at=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),Vt===!0&&ee.setGlobalState(N.clippingPlanes,H),to(b,j,H),We.updateMultisampleRenderTarget(me),We.updateRenderTargetMipmap(me),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let rt=0,Ft=k.length;rt<Ft;rt++){let At=k[rt],{object:Et,geometry:ln,material:Te,group:pn}=At;if(Te.side===yt&&Et.layers.test(H.layers)){let pt=Te.side;Te.side=yn,Te.needsUpdate=!0,dd(Et,j,H,ln,Te,pn),Te.side=pt,Te.needsUpdate=!0,Se=!0}}Se===!0&&(We.updateMultisampleRenderTarget(me),We.updateRenderTargetMipmap(me))}N.setRenderTarget(fe,be,Ae),N.setClearColor(K,ve),at!==void 0&&(H.viewport=at),N.toneMapping=qe}function to(b,k,j){let H=k.isScene===!0?k.overrideMaterial:null;for(let $=0,me=b.length;$<me;$++){let we=b[$],{object:fe,geometry:be,group:Ae}=we,qe=we.material;qe.allowOverride===!0&&H!==null&&(qe=H),fe.layers.test(j.layers)&&dd(fe,k,j,be,qe,Ae)}}function dd(b,k,j,H,$,me){V!==null&&$.isNodeMaterial&&V.setObject(b,$),b.onBeforeRender(N,k,j,H,$,me),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),$.onBeforeRender(N,k,j,H,b,me),$.transparent===!0&&$.side===yt&&$.forceSinglePass===!1?($.side=yn,$.needsUpdate=!0,N.renderBufferDirect(j,k,H,$,b,me),$.side=xs,$.needsUpdate=!0,N.renderBufferDirect(j,k,H,$,b,me),$.side=yt):N.renderBufferDirect(j,k,H,$,b,me),b.onAfterRender(N,k,j,H,$,me)}function fd(b){let k=0;for(let j of b)j.texture!==null&&k++;return k}function qa(b,k,j){k.isScene!==!0&&(k=Un);let H=Ue.get(b),$=E.state.lights,me=E.state.shadowsArray,we=$.state.version,fe=ie.getParameters(b,$.state,me,k,j,E.state.lightProbeGridArray),be=ie.getProgramCacheKey(fe),Ae=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,H.fog=k.fog;let qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=C.get(b.envMap||H.environment,qe),H.envMapRotation=H.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Ae===void 0&&(b.addEventListener("dispose",_t),Ae=new Map,H.programs=Ae,H.programVariants=new Map);let at=Ae.get(be);if(at!==void 0){if(H.currentProgram===at&&H.lightsStateVersion===we)return md(b,fe),at}else fe.uniforms=ie.getUniforms(b),V!==null&&b.isNodeMaterial&&V.build(b,j,fe),b.onBeforeCompile(fe,N),at=ie.acquireProgram(fe,be),Ae.set(be,at),H.uniforms=fe.uniforms;let Se=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Se.clippingPlanes=ee.uniform),md(b,fe),H.needsLights=Ag(b),H.lightsStateVersion=we,H.needsLights&&(Se.ambientLightColor.value=$.state.ambient,Se.lightProbe.value=$.state.probe,Se.sunLights.value=$.state.sun,Se.sunLightShadows.value=$.state.sunShadow,Se.directionalLights.value=$.state.directional,Se.directionalLightShadows.value=$.state.directionalShadow,Se.spotLights.value=$.state.spot,Se.spotLightShadows.value=$.state.spotShadow,Se.rectAreaLights.value=$.state.rectArea,Se.ltc_1.value=$.state.rectAreaLTC1,Se.ltc_2.value=$.state.rectAreaLTC2,Se.pointLights.value=$.state.point,Se.pointLightShadows.value=$.state.pointShadow,Se.hemisphereLights.value=$.state.hemi,Se.sunShadowMatrix.value=$.state.sunShadowMatrix,Se.sunShadowCascade.value=$.state.sunShadowCascade,Se.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Se.spotLightMatrix.value=$.state.spotLightMatrix,Se.spotLightMap.value=$.state.spotLightMap,Se.pointShadowMatrix.value=$.state.pointShadowMatrix),H.numLightProbeGrids=fd(E.state.lightProbeGridArray),H.currentProgram=at,H.uniformsList=null,at}function Sg(b,k,j,H,$){let me=Ue.get(b),we=me.currentProgram.id+","+H+","+$,fe=me.programVariants.get(we);return fe===void 0?(fe=qa(b,k,j),me.programVariants.set(we,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=H,me.toneMapping=$),fe}function pd(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=Ia.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function md(b,k){let j=Ue.get(b);j.outputColorSpace=k.outputColorSpace,j.batching=k.batching,j.batchingColor=k.batchingColor,j.instancing=k.instancing,j.instancingColor=k.instancingColor,j.instancingMorph=k.instancingMorph,j.skinning=k.skinning,j.morphTargets=k.morphTargets,j.morphNormals=k.morphNormals,j.morphColors=k.morphColors,j.morphTargetsCount=k.morphTargetsCount,j.numClippingPlanes=k.numClippingPlanes,j.numIntersection=k.numClipIntersection,j.vertexAlphas=k.vertexAlphas,j.vertexTangents=k.vertexTangents,j.toneMapping=k.toneMapping}function Tg(b,k,j,H,$){k.isScene!==!0&&(k=Un),We.resetTextureUnits();let me=k.fog,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?k.environment:null,fe=ae===null?N.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ot.workingColorSpace,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ae=C.get(H.envMap||we,be),qe=H.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,at=!!j.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Se=!!j.morphAttributes.position,rt=!!j.morphAttributes.normal,Ft=!!j.morphAttributes.color,At=Ti;H.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(At=N.toneMapping);let Et=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ln=Et!==void 0?Et.length:0,Te=Ue.get(H),pn=E.state.lights;if(Vt===!0&&(wn===!0||b!==ne)){let Nt=b===ne&&H.id===Y;ee.setState(H,b,Nt)}let pt=!1,Ps=!1;H.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==pn.state.version||$.isBatchedMesh&&Te.batching===!1||!$.isBatchedMesh&&Te.batching===!0||$.isBatchedMesh&&Te.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Te.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Te.instancing===!1||!$.isInstancedMesh&&Te.instancing===!0||$.isSkinnedMesh&&Te.skinning===!1||!$.isSkinnedMesh&&Te.skinning===!0||$.isInstancedMesh&&Te.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Te.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Te.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Te.instancingMorph===!1&&$.morphTexture!==null||Te.envMap!==Ae||H.fog===!0&&Te.fog!==me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ee.numPlanes||Te.numIntersection!==ee.numIntersection)||Te.vertexAlphas!==qe||Te.vertexTangents!==at||Te.morphTargets!==Se||Te.morphNormals!==rt||Te.morphColors!==Ft||Te.morphTargetsCount!==ln||Te.numLightProbeGrids!==fd(E.state.lightProbeGridArray)?pt=!0:(Te.outputColorSpace!==fe||Te.toneMapping!==At)&&(Ps=!0):(pt=!0,Te.__version=H.version);let cn=Te.currentProgram;(pt===!0||Ps===!0)&&(cn=Ps===!0?Sg(H,k,$,fe,At):qa(H,k,$),V&&H.isNodeMaterial&&V.onUpdateProgram(H,cn,Te));let no=!1,is=!1,Ls=!1,ft=cn.getUniforms(),rn=Te.uniforms;if(ge.useProgram(cn.program)&&(no=!0,is=!0,Ls=!0),H.id!==Y&&(Y=H.id,is=!0),no||ne!==b){ge.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ft.setValue(B,"projectionMatrix",b.projectionMatrix),ft.setValue(B,"viewMatrix",b.matrixWorldInverse);let Qt=ft.map.cameraPosition;Qt!==void 0&&Qt.setValue(B,xi.setFromMatrixPosition(b.matrixWorld)),Pt.logarithmicDepthBuffer&&ft.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ft.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),ne!==b&&(ne=b,is=!0,Ls=!0)}if(Te.needsLights&&(pn.state.sunShadowMap.length>0&&ft.setValue(B,"sunShadowMap",pn.state.sunShadowMap,We),pn.state.directionalShadowMap.length>0&&ft.setValue(B,"directionalShadowMap",pn.state.directionalShadowMap,We),pn.state.spotShadowMap.length>0&&ft.setValue(B,"spotShadowMap",pn.state.spotShadowMap,We),pn.state.pointShadowMap.length>0&&ft.setValue(B,"pointShadowMap",pn.state.pointShadowMap,We)),$.isSkinnedMesh){ft.setOptional(B,$,"bindMatrix"),ft.setOptional(B,$,"bindMatrixInverse");let Nt=$.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),ft.setValue(B,"boneTexture",Nt.boneTexture,We))}$.isBatchedMesh&&(ft.setOptional(B,$,"batchingTexture"),ft.setValue(B,"batchingTexture",$._matricesTexture,We),ft.setOptional(B,$,"batchingIdTexture"),ft.setValue(B,"batchingIdTexture",$._indirectTexture,We),ft.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&ft.setValue(B,"batchingColorTexture",$._colorsTexture,We));let Kn=j.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&te.update($,j,cn),(is||Te.receiveShadow!==$.receiveShadow)&&(Te.receiveShadow=$.receiveShadow,ft.setValue(B,"receiveShadow",$.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&k.environment!==null&&(rn.envMapIntensity.value=k.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=cb()),is){if(ft.setValue(B,"toneMappingExposure",N.toneMappingExposure),Te.needsLights&&Eg(rn,Ls),me&&H.fog===!0&&ce.refreshFogUniforms(rn,me),ce.refreshMaterialUniforms(rn,H,_e,ke,E.state.transmissionRenderTarget[b.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Nt=M,Qt=0;for(let Ni of E.state.lightProbeGridArray)Ni.texture!==null&&(Nt.textures[Qt]=Ni.texture,Nt.min[Qt]=Ni.boundingBox.min,Nt.max[Qt]=Ni.boundingBox.max,Nt.resolution[Qt]=Ni.resolution,Qt++);for(let Ni in Nt)Nt[Ni].length=Qt;rn.probesSH.value=Nt.textures,rn.probesMin.value=Nt.min,rn.probesMax.value=Nt.max,rn.probesResolution.value=Nt.resolution}Ia.upload(B,pd(Te),rn,We)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ia.upload(B,pd(Te),rn,We),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ft.setValue(B,"center",$.center),ft.setValue(B,"modelViewMatrix",$.modelViewMatrix),ft.setValue(B,"normalMatrix",$.normalMatrix),ft.setValue(B,"modelMatrix",$.matrixWorld),H.uniformsGroups!==void 0){let Nt=H.uniformsGroups;for(let Qt=0,Ni=Nt.length;Qt<Ni;Qt++){let vd=Nt[Qt];Re.update(vd,cn),Re.bind(vd,cn)}}return cn}function Eg(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function Ag(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(b,k,j){let H=Ue.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ue.get(b.texture).__webglTexture=k,Ue.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:j,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let j=Ue.get(b);j.__webglFramebuffer=k,j.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,j=0){ae=b,Z=k,X=j;let H=null,$=!1,me=!1;if(b){let fe=Ue.get(b);if(fe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(B.FRAMEBUFFER,fe.__webglFramebuffer),se.copy(b.viewport),Ee.copy(b.scissor),He=b.scissorTest,ge.viewport(se),ge.scissor(Ee),ge.setScissorTest(He),Y=-1;return}else if(fe.__webglFramebuffer===void 0)We.setupRenderTarget(b);else if(fe.__hasExternalTextures)We.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let qe=b.depthTexture;if(fe.__boundDepthTexture!==qe){if(qe!==null&&Ue.has(qe)&&(b.width!==qe.image.width||b.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(b)}}let be=b.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let Ae=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ae[k])?H=Ae[k][j]:H=Ae[k],$=!0):b.samples>0&&We.useMultisampledRTT(b)===!1?H=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Ae)?H=Ae[j]:H=Ae,se.copy(b.viewport),Ee.copy(b.scissor),He=b.scissorTest}else se.copy(Fe).multiplyScalar(_e).floor(),Ee.copy(xt).multiplyScalar(_e).floor(),He=Tt;if(j!==0&&(H=O),ge.bindFramebuffer(B.FRAMEBUFFER,H)&&ge.drawBuffers(b,H),ge.viewport(se),ge.scissor(Ee),ge.setScissorTest(He),$){let fe=Ue.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,fe.__webglTexture,j)}else if(me){let fe=k;for(let be=0;be<b.textures.length;be++){let Ae=Ue.get(b.textures[be]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+be,Ae.__webglTexture,j,fe)}}else if(b!==null&&j!==0){let fe=Ue.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fe.__webglTexture,j)}Y=-1};function gd(b){let k=Ue.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=Pt.textureFormatReadable(b.format),k.__typeReadable=Pt.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,j,H,$,me,we,fe=0){if(!(b&&b.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(be=be[we],Array.isArray(be)&&(be=be[0])),be){ge.bindFramebuffer(B.FRAMEBUFFER,be);try{let Ae=b.textures[fe],qe=Ae.format,at=Ae.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+fe);let Se=gd(Ae);if(Se.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-H&&j>=0&&j<=b.height-$&&B.readPixels(k,j,H,$,le.convert(qe),le.convert(at),me)}finally{let Ae=ae!==null?Ue.get(ae).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(b,k,j,H,$,me,we,fe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(be=be[we],Array.isArray(be)&&(be=be[0])),be)if(k>=0&&k<=b.width-H&&j>=0&&j<=b.height-$){ge.bindFramebuffer(B.FRAMEBUFFER,be);let Ae=b.textures[fe],qe=Ae.format,at=Ae.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+fe);let Se=gd(Ae);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,rt),B.bufferData(B.PIXEL_PACK_BUFFER,me.byteLength,B.STREAM_READ),B.readPixels(k,j,H,$,le.convert(qe),le.convert(at),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ft=ae!==null?Ue.get(ae).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,Ft);let At=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await If(B,At,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,rt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(rt),B.deleteSync(At),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,j=0){let H=Math.pow(2,-j),$=Math.floor(b.image.width*H),me=Math.floor(b.image.height*H),we=k!==null?k.x:0,fe=k!==null?k.y:0;We.setTexture2D(b,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,we,fe,$,me),ge.unbindTexture()},this.copyTextureToTexture=function(b,k,j=null,H=null,$=0,me=0){let we,fe,be,Ae,qe,at,Se,rt,Ft,At=b.isCompressedTexture?b.mipmaps[me]:b.image;if(j!==null)we=j.max.x-j.min.x,fe=j.max.y-j.min.y,be=j.isBox3?j.max.z-j.min.z:1,Ae=j.min.x,qe=j.min.y,at=j.isBox3?j.min.z:0;else{let ft=Math.pow(2,-$);we=Math.floor(At.width*ft),fe=Math.floor(At.height*ft),b.isDataArrayTexture?be=At.depth:b.isData3DTexture?be=Math.floor(At.depth*ft):be=1,Ae=0,qe=0,at=0}H!==null?(Se=H.x,rt=H.y,Ft=H.z):(Se=0,rt=0,Ft=0);let Et=le.convert(k.format),ln=le.convert(k.type),Te;k.isData3DTexture?(We.setTexture3D(k,0),Te=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(We.setTexture2DArray(k,0),Te=B.TEXTURE_2D_ARRAY):(We.setTexture2D(k,0),Te=B.TEXTURE_2D),ge.activeTexture(B.TEXTURE0),ge.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),ge.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ge.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let pn=ge.getParameter(B.UNPACK_ROW_LENGTH),pt=ge.getParameter(B.UNPACK_IMAGE_HEIGHT),Ps=ge.getParameter(B.UNPACK_SKIP_PIXELS),cn=ge.getParameter(B.UNPACK_SKIP_ROWS),no=ge.getParameter(B.UNPACK_SKIP_IMAGES);ge.pixelStorei(B.UNPACK_ROW_LENGTH,At.width),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,At.height),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,Ae),ge.pixelStorei(B.UNPACK_SKIP_ROWS,qe),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,at);let is=b.isDataArrayTexture||b.isData3DTexture,Ls=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let ft=Ue.get(b),rn=Ue.get(k),Kn=Ue.get(ft.__renderTarget),Nt=Ue.get(rn.__renderTarget);ge.bindFramebuffer(B.READ_FRAMEBUFFER,Kn.__webglFramebuffer),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Qt=0;Qt<be;Qt++)is&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.get(b).__webglTexture,$,at+Qt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.get(k).__webglTexture,me,Ft+Qt)),B.blitFramebuffer(Ae,qe,Ae+we,qe+fe,Se,rt,Se+we,rt+fe,B.DEPTH_BUFFER_BIT,B.NEAREST);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||b.isRenderTargetTexture||Ue.has(b)){let ft=Ue.get(b),rn=Ue.get(k);ge.bindFramebuffer(B.READ_FRAMEBUFFER,P),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Kn=0;Kn<be;Kn++)is?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ft.__webglTexture,$,at+Kn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ft.__webglTexture,$),Ls?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rn.__webglTexture,me,Ft+Kn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rn.__webglTexture,me),$!==0?B.blitFramebuffer(Ae,qe,Ae+we,qe+fe,Se,rt,Se+we,rt+fe,B.COLOR_BUFFER_BIT,B.NEAREST):Ls?B.copyTexSubImage3D(Te,me,Se,rt,Ft+Kn,Ae,qe,we,fe):B.copyTexSubImage2D(Te,me,Se,rt,Ae,qe,we,fe);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ls?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(Te,me,Se,rt,Ft,we,fe,be,Et,ln,At.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Te,me,Se,rt,Ft,we,fe,be,Et,At.data):B.texSubImage3D(Te,me,Se,rt,Ft,we,fe,be,Et,ln,At):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,me,Se,rt,we,fe,Et,ln,At.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,me,Se,rt,At.width,At.height,Et,At.data):B.texSubImage2D(B.TEXTURE_2D,me,Se,rt,we,fe,Et,ln,At);ge.pixelStorei(B.UNPACK_ROW_LENGTH,pn),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pt),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,Ps),ge.pixelStorei(B.UNPACK_SKIP_ROWS,cn),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,no),me===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Te),ge.unbindTexture()},this.initRenderTarget=function(b){Ue.get(b).__webglFramebuffer===void 0&&We.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?We.setTextureCube(b,0):b.isData3DTexture?We.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?We.setTexture2DArray(b,0):We.setTexture2D(b,0),ge.unbindTexture()},this.resetState=function(){Z=0,X=0,ae=null,ge.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var yp={type:"change"},Jh={type:"start"},_p={type:"end"},tc=new Vi,xp=new mn,hb=Math.cos(70*oi.DEG2RAD),jt=new U,Sn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kh=1e-6,nc=class extends Sr{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vs.ROTATE,MIDDLE:vs.DOLLY,RIGHT:vs.PAN},this.touches={ONE:ys.ROTATE,TWO:ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Pn,this._lastTargetPosition=new U,this._quat=new Pn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ea,this._sphericalDelta=new Ea,this._scale=1,this._panOffset=new U,this._rotateStart=new Ce,this._rotateEnd=new Ce,this._rotateDelta=new Ce,this._panStart=new Ce,this._panEnd=new Ce,this._panDelta=new Ce,this._dollyStart=new Ce,this._dollyEnd=new Ce,this._dollyDelta=new Ce,this._dollyDirection=new U,this._mouse=new Ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=db.bind(this),this._onPointerDown=ub.bind(this),this._onPointerUp=fb.bind(this),this._onContextMenu=_b.bind(this),this._onMouseWheel=gb.bind(this),this._onKeyDown=vb.bind(this),this._onTouchStart=yb.bind(this),this._onTouchMove=xb.bind(this),this._onMouseDown=pb.bind(this),this._onMouseMove=mb.bind(this),this._interceptControlDown=bb.bind(this),this._interceptControlUp=wb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yp),this.update(),this.state=mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Sn:i>Math.PI&&(i-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=jt.length();r=this._clampDistance(o*this._scale);let l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(tc.origin.copy(this.object.position),tc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tc.direction))<hb?this.object.lookAt(this.target):(xp.setFromNormalAndCoplanarPoint(this.object.up,this.target),tc.intersectPlane(xp,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kh||this._lastTargetPosition.distanceToSquared(this.target)>Kh?(this.dispatchEvent(yp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Sn/60*this.autoRotateSpeed*e:Sn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;jt.copy(s).sub(this.target);let a=jt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,a=t-i.top,r=i.width,o=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function ub(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function db(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function fb(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_p),this.state=mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function pb(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=mt.DOLLY;break;case vs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=mt.ROTATE}break;case vs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Jh)}function mb(n){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function gb(n){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(n.preventDefault(),this.dispatchEvent(Jh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(_p))}function vb(n){this.enabled!==!1&&this._handleKeyDown(n)}function yb(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ys.ROTATE:if(this.enableRotate===!1){this.state=mt.NONE;break}this._handleTouchStartRotate(n),this.state=mt.TOUCH_ROTATE;break;case ys.PAN:if(this.enablePan===!1){this.state=mt.NONE;break}this._handleTouchStartPan(n),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=mt.TOUCH_DOLLY_PAN;break;case ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Jh)}function xb(n){switch(this._trackPointer(n),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=mt.NONE}}function _b(n){this.enabled!==!1&&n.preventDefault()}function bb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $n(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var ji=0,Cp=1,Mb=2,Sb=3,ci=4,bp=["socken","waesche","decke","korb","buecher","schuhe"];function Qh(n,e,t,i,s,a){let r=n*e,o=new Float64Array(r).fill(1/0),l=new Int32Array(r).fill(-1),c=[];for(let p of t)o[p]=0,c.push(p);let u=new Uint8Array(r);for(;c.length;){let p=0;for(let v=1;v<c.length;v++)o[c[v]]<o[c[p]]&&(p=v);let d=c.splice(p,1)[0];if(u[d])continue;if(u[d]=1,i(d)){let v=[];for(let f=d;f!==-1;f=l[f])v.push(f);return v.reverse()}let m=d%n,h=d/n|0;for(let[v,f]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=m+v,x=h+f;if(g<0||x<0||g>=n||x>=e)continue;let S=x*n+g;if(u[S]||s(S)&&!i(S))continue;let M=o[d]+a(d,S);M<o[S]&&(o[S]=M,l[S]=d,c.push(S))}}return null}function Tb(n,e){let t=0,i=1;return n>=3&&e()<Math.min(.5,.1+.05*n)&&(t=1),n>=8&&e()<Math.min(.4,.03*n)&&t++,n>=5&&e()<Math.min(.4,.03*n)&&(i=2),n>=14&&e()<.25&&(i=3),{alts:t,spawns:i}}function Eb(n,e){for(let t=0;t<60;t++){let i=Ab(n,e+t*7919);if(i)return i}throw new Error("Keine Karte gefunden")}function Ab(n,e){let t=$n(e),i=7+Math.min(4,Math.floor(n/3)),s=5+Math.min(2,Math.floor(n/4)),a=2*i+1,r=2*s+1,o=Tb(n,t),l=(O,P)=>P*i+O,c=new Set,u=new Map,p=(O,P)=>{let q=O<P?O*9999+P:P*9999+O;return u.has(q)||u.set(q,1+t()*5),u.get(q)},d=Math.floor(t()*s),m=Math.floor(t()*s),h=[l(0,d)],v=2+Math.floor(t()*2)+(i>=9?1:0);for(let O=0;O<v;O++){let P=(O+1)/(v+1),q=Math.max(1,Math.min(i-2,Math.round(P*(i-1)+(t()-.5)*2))),Z=O%2===0==d<s/2?s-1-Math.floor(t()*2):Math.floor(t()*2);h.push(l(q,Z))}h.push(l(i-1,m));let f=[h[0]];for(let O=1;O<h.length;O++){let P=new Set(f),q=h[O];if(P.has(q))return null;let Z=Qh(i,s,[f[f.length-1]],X=>X===q,X=>P.has(X),p);if(!Z)return null;f=f.concat(Z.slice(1))}if(f.indexOf(l(i-1,m))!==f.length-1||f.length<i+3)return null;f.forEach(O=>c.add(O));let g=[[0,2*d+1]],x=[a-1,2*m+1],S=[{spawn:0,nodes:f}],M=0;for(let O=0;O<30&&M<o.alts;O++){let P=Math.floor(t()*(f.length-4)),q=P+3+Math.floor(t()*Math.min(8,f.length-P-3));if(q>=f.length)continue;let Z=f[P],X=f[q],ae=Qh(i,s,[Z],Y=>Y===X,Y=>c.has(Y)&&Y!==Z,p);if(!(!ae||ae.length<4||ae.length>(q-P+1)*2.2+2)){ae.slice(1,-1).forEach(Y=>c.add(Y));for(let Y of S.slice()){let ne=Y.nodes.indexOf(Z),se=Y.nodes.indexOf(X);ne>=0&&se>ne&&S.push({spawn:Y.spawn,nodes:[...Y.nodes.slice(0,ne),...ae,...Y.nodes.slice(se+1)]})}M++}}let R=1;for(let O=0;O<30&&R<o.spawns;O++){let P=t()<.5,q=1+Math.floor(t()*(i-3)),Z=P?0:s-1,X=l(q,Z);if(c.has(X))continue;let ae=[2*q+1,P?0:r-1];if(g.some(K=>K[0]===ae[0]&&K[1]===ae[1]))continue;let Y=new Set(f),ne=new Set(f.slice(1,Math.floor(f.length*.75))),se=Qh(i,s,[X],K=>ne.has(K),K=>c.has(K),p);if(!se||se.length<3)continue;se.slice(0,-1).forEach(K=>c.add(K));let Ee=se[se.length-1],He=g.length;g.push(ae);for(let K of S.slice()){if(K.spawn!==0)continue;let ve=K.nodes.indexOf(Ee);ve>=0&&S.push({spawn:He,nodes:[...se.slice(0,-1),...K.nodes.slice(ve)]})}R++}let E=new Uint8Array(a*r),y=(O,P)=>P*a+O,T=O=>{let P=[g[O.spawn]],q=O.nodes[0],Z=2*(q%i)+1,X=2*Math.floor(q/i)+1;P.push([Z,X]);for(let ae=1;ae<O.nodes.length;ae++){let Y=O.nodes[ae],ne=2*(Y%i)+1,se=2*Math.floor(Y/i)+1;P.push([(Z+ne)/2,(X+se)/2],[ne,se]),Z=ne,X=se}return P.push(x),P},z=S.map(T);for(let O of z)for(let[P,q]of O)E[y(P,q)]=Cp;g.forEach(([O,P])=>E[y(O,P)]=Mb),E[y(x[0],x[1])]=Sb;let N=[],F=.1+t()*.05;for(let O=0;O<a*r;O++)E[O]!==ji||t()>=F||(E[O]=ci,N.push({x:O%a,y:Math.floor(O/a),kind:bp[Math.floor(t()*bp.length)],rot:t()*Math.PI*2,v:t()}));let V=new Set(z.map(O=>O.map(P=>P.join(",")).join(";"))).size;return{night:n,seed:e,W:a,H:r,grid:E,clutter:N,spawns:g,goal:x,routes:S.map((O,P)=>({spawn:O.spawn,tiles:z[P],len:z[P].length})),branches:V}}var Ht={licht:{name:"Licht",color:"#ffd27a"},funken:{name:"Funken",color:"#ff9ad5"},waerme:{name:"W\xE4rme",color:"#ff8a4c"}},tt={nachtlicht:{name:"Nachtlicht",cost:50,dtype:"licht",dmg:10,rate:1.3,range:2.6,kind:"bolt",color:16765562,desc:"Kleines warmes Licht. Schie\xDFt schnell auf einen Geist.",paths:{a:{name:"Geschwisterlicht",desc:"Schie\xDFt auf 2 Geister gleichzeitig, auf Stufe IV auf 3. Daf\xFCr 30 % weniger Schaden pro Treffer.",price:1.1},b:{name:"Nachgl\xFChen",desc:"Treffer brennen 3 s lang stark nach. Daf\xFCr schie\xDFt es 25 % langsamer.",price:.9}}},lampe:{name:"Taschenlampe",cost:120,dtype:"licht",dmg:46,rate:.42,range:4.6,kind:"beam",color:16774864,desc:"Starker Strahl, gro\xDFe Reichweite, langsam. Zielt auf den st\xE4rksten Geist.",paths:{a:{name:"Unterm Bett nachsehen",desc:"Schaden \xD72,5, gegen Albtr\xE4ume noch einmal \xD71,5. Daf\xFCr 30 % langsamer und 15 % weniger Reichweite.",price:1.2},b:{name:"R\xF6ntgenblick",desc:"Der Strahl geht durch und trifft alles auf seiner Linie, 20 % mehr Reichweite. Daf\xFCr 30 % weniger Schaden.",price:1}}},kette:{name:"Lichterkette",cost:90,dtype:"funken",dmg:12,rate:.9,range:2.8,kind:"chain",chain:3,color:16751317,desc:"Funken springen von Geist zu Geist. Brechen Schilde doppelt so schnell.",paths:{a:{name:"Ganzer Weihnachtsbaum",desc:"Springt zu 2 Geistern mehr, auf Stufe IV zu 4 mehr, und macht 30 % mehr Schaden. Daf\xFCr 15 % weniger Reichweite.",price:1},b:{name:"Sicherung raus",desc:"Vierfacher Schaden an Schilden, bet\xE4ubt kurz. Daf\xFCr springt sie einmal weniger.",price:.9}}},atem:{name:"Ruhiger Atem",cost:65,dtype:null,dmg:0,rate:.25,range:2.1,kind:"aura",slow:.2,color:8378568,desc:"Macht keinen Schaden, bremst aber Geister in der N\xE4he um 20 %.",paths:{a:{name:"Bauchatmung",desc:"40 % mehr Reichweite. Daf\xFCr bremst er 5 Prozentpunkte weniger.",price:1},b:{name:"Luft anhalten",desc:"H\xE4lt alle 4 s den st\xE4rksten Geist in Reichweite kurz ganz an. Daf\xFCr 20 % weniger Reichweite.",price:1.1}}},waerme:{name:"W\xE4rmflasche",cost:85,dtype:"waerme",dmg:11,rate:.8,range:1.6,kind:"splash",color:16747084,desc:"Kurze Reichweite, w\xE4rmt alle Geister rundherum. Gut gegen Gruppen.",paths:{a:{name:"Kuschelh\xF6hle",desc:"35 % gr\xF6\xDFerer Bereich. Daf\xFCr 15 % weniger Schaden.",price:1},b:{name:"Frisch aufgebr\xFCht",desc:"60 % mehr Schaden. Daf\xFCr 15 % kleinerer Bereich.",price:1.1}}},tagebuch:{name:"Tagebuch",cost:75,dtype:null,dmg:0,rate:0,range:2.4,kind:"support",mark:.25,color:13215999,desc:"Deckt unsichtbare Geister auf. Geister in Reichweite nehmen 25 % mehr Schaden.",paths:{a:{name:"Gedankenkarte",desc:"50 % mehr Reichweite. Daf\xFCr w\xE4chst der Zusatzschaden nicht mehr mit.",price:.9},b:{name:"Schwarz auf Wei\xDF",desc:"Geister nehmen noch mehr Schaden (+20 Punkte). Daf\xFCr 20 % weniger Reichweite.",price:1.1}}},leuchtturm:{name:"Leuchtturm",cost:140,dtype:"licht",dmg:90,rate:.28,range:99,minRange:2,kind:"snipe",color:12577023,desc:"Sieht das ganze Zimmer au\xDFer 2 Feldern direkt davor, aber nicht durch herumliegenden Kram. Langsam, trifft sehr hart.",paths:{a:{name:"Nebelhorn",desc:"Der Treffer bet\xE4ubt kurz und trifft Geister daneben mit 40 % Schaden. Daf\xFCr 25 % weniger Schaden.",price:1},b:{name:"Fresnel-Linse",desc:"Geister unter 35 % Leben l\xF6sen sich nach dem Treffer sofort auf (au\xDFer Bosse). Daf\xFCr 20 % langsamer.",price:1.1}}},spieluhr:{name:"Spieluhr",cost:80,dtype:null,dmg:0,rate:.2,range:2.2,kind:"sleep",color:12110079,desc:"Spielt alle 5 s eine Melodie: Geister in Reichweite schlafen kurz ein und bleiben stehen. Bosse schlafen nicht.",paths:{a:{name:"Schlaflied",desc:"Geister schlafen 60 % l\xE4nger, 15 % mehr Reichweite. Daf\xFCr spielt sie 25 % seltener.",price:1},b:{name:"Karussell",desc:"Spielt doppelt so oft. Daf\xFCr 30 % k\xFCrzerer Schlaf und 10 % weniger Reichweite.",price:1}}},kerze:{name:"Kerze",cost:60,dtype:"waerme",dmg:5,rate:.8,range:2.3,kind:"ignite",color:16757594,desc:"Billig. Z\xFCndet Geister an: jeder Treffer legt eine Glut dazu, die 4 s lang brennt. Gluten stapeln sich.",paths:{a:{name:"Duftkerze",desc:"Jeder Treffer legt auch bei 2 Geistern daneben eine Glut, auf Stufe IV bei 3. Daf\xFCr brennt jede Glut 20 % schw\xE4cher.",price:1},b:{name:"Kerzenreihe",desc:"4 Gluten mehr pro Geist, jede brennt 30 % st\xE4rker. Daf\xFCr 20 % weniger Reichweite.",price:.9}}},lavalampe:{name:"Lavalampe",cost:100,dtype:"waerme",dmg:40,rate:.3,range:2.5,kind:"mine",color:16734842,desc:"Schie\xDFt nicht. Legt Wachsblasen auf den Weg, die platzen, wenn ein Geist dr\xFCberl\xE4uft. Fliegende Geister l\xF6sen sie nicht aus.",paths:{a:{name:"Klebewachs",desc:"Blasen kleben: 3 s lang 50 % langsamer und 20 % mehr Schaden nehmen. Daf\xFCr 25 % weniger Schaden.",price:.9},b:{name:"Gro\xDFer Blubb",desc:"80 % mehr Schaden und gr\xF6\xDFere Explosion. Daf\xFCr 2 Blasen weniger und legt 25 % langsamer.",price:1.1}}},projektor:{name:"Sternenprojektor",cost:110,dtype:"licht",dmg:5,rate:1,range:2,kind:"zone",slow:.12,mark:.1,color:10467583,desc:"Wirft Sterne auf den Boden: Geister darin werden langsamer, nehmen mehr Schaden und leichte Licht-Sch\xE4den. Fliegende Geister st\xFCrzen kurz ab.",paths:{a:{name:"Milchstra\xDFe",desc:"40 % gr\xF6\xDFerer Sternenhimmel. Daf\xFCr bremst und markiert er 30 % schw\xE4cher.",price:1},b:{name:"Sternschnuppe",desc:"Alle 3 s trifft eine Sternschnuppe den st\xE4rksten Geist im Himmel hart. Daf\xFCr 20 % kleinerer Himmel.",price:1.2}}},kuscheltier:{name:"Kuscheltier",cost:80,dtype:null,dmg:0,rate:0,range:1.5,kind:"buff",color:14262906,desc:"Macht selbst nichts, aber Lichter direkt daneben machen 15 % mehr Schaden.",paths:{a:{name:"Kuschelbande",desc:"Lichter daneben machen noch einmal 15 Punkte mehr Schaden. Schneller werden sie nicht.",price:1},b:{name:"Gute-Nacht-Kuss",desc:"Lichter daneben feuern 20 % schneller, auf Stufe IV 30 %. Daf\xFCr 10 Punkte weniger Schaden-Bonus.",price:1.1}}},wecker:{name:"Wecker",cost:130,dtype:"funken",dmg:38,rate:.2,range:3,kind:"charge",color:16769126,desc:"L\xE4dt sich 5 s auf und klingelt dann: Blitze treffen bis zu 5 Geister in Reichweite und bet\xE4uben kurz.",paths:{a:{name:"Schlummertaste",desc:"Klingelt doppelt so oft. Daf\xFCr 40 % weniger Schaden und halb so lange bet\xE4ubt.",price:1},b:{name:"Doppelglocke",desc:"Mehr als doppelt so stark und trifft 4 Geister mehr. Daf\xFCr klingelt er 40 % seltener.",price:1.2}}},traumfaenger:{name:"Traumf\xE4nger",cost:120,dtype:null,dmg:0,rate:0,range:1.8,kind:"catch",color:14725375,desc:"F\xE4ngt pro Welle den st\xE4rksten Geist in Reichweite ganz weg, ohne dass er zerf\xE4llt. Ab Stufe III zwei. Bosse nicht.",paths:{a:{name:"Gro\xDFes Netz",desc:"F\xE4ngt einen Geist mehr pro Welle (Stufe IV: zwei), 20 % mehr Reichweite. Gibt keine Ruhe zur\xFCck.",price:1.1},b:{name:"Gute Tr\xE4ume",desc:"Jeder gefangene Geist gibt 1 Ruhe zur\xFCck. Daf\xFCr nur 1 Fang pro Welle.",price:1}}},plasma:{name:"Plasmakugel",cost:115,dtype:"funken",dmg:7,rate:0,range:2.4,kind:"plasma",color:13662975,desc:"H\xE4lt Dauerblitze auf bis zu 3 Geister. Je l\xE4nger ein Blitz auf demselben Geist bleibt, desto st\xE4rker wird er (bis doppelt so stark).",paths:{a:{name:"Hand auf der Kugel",desc:"Alle Blitze auf einen Geist: 60 % mehr Schaden, l\xE4dt schneller und bis 3,5-fach auf. Daf\xFCr nur noch ein Ziel.",price:1.1},b:{name:"Gewitterkugel",desc:"Blitze auf 5 Geister, auf Stufe IV auf 6. Daf\xFCr laden sie sich nicht mehr auf.",price:.9}}},wunderkerze:{name:"Wunderkerze",cost:60,dtype:"funken",dmg:5,rate:2.2,range:1.9,kind:"cone",cone:.8,color:16743136,desc:"Billig, kurze Reichweite. Spr\xFCht schnell Funken in einen F\xE4cher und trifft alle Geister darin.",paths:{a:{name:"Feuerwerk",desc:"Von jedem getroffenen Geist springt ein Funke auf einen Geist daneben (halber Schaden). Daf\xFCr 15 % weniger Reichweite.",price:1},b:{name:"Bengalisches Feuer",desc:"Getroffene Geister spr\xFChen 2 s lang weiter Funken (Funken-Schaden \xFCber Zeit). Daf\xFCr spr\xFCht sie 30 % langsamer.",price:.9}}},drohne:{name:"W\xE4rme-Drohne",cost:105,dtype:"waerme",dmg:16,rate:2,range:2.1,kind:"drone",color:16751194,desc:"Eine kleine Drohne kreist um das Licht und w\xE4rmt alles, was sie streift. Fliegende Geister trifft sie doppelt.",paths:{a:{name:"Schwarm",desc:"Eine zweite Drohne kreist gegen\xFCber, beide machen 20 % weniger Schaden. Ein Geist wird pro Treffer nur einmal getroffen. Stark gegen Fliegende, gegen normale Geister schw\xE4cher als Turbo.",price:1.1},b:{name:"Turbo",desc:"Kreist schneller, 35 % mehr Schaden, gr\xF6\xDFerer W\xE4rmebereich. St\xE4rker gegen normale Geister, trifft Fliegende aber nicht mehr doppelt.",price:1}}}},Or=["nachtlicht","atem","kette","waerme","lampe","tagebuch","leuchtturm","kerze","spieluhr","lavalampe","projektor","kuscheltier","wecker","plasma","wunderkerze","traumfaenger","drohne"],Zi=4;function Br(n,e,t=null){let i=tt[n],s=e-1,a={dtype:i.dtype,dmg:i.dmg*Math.pow(1.5,s),rate:i.rate*(1+.1*s),range:i.range*(1+.08*s),slow:i.slow?Math.min(.35,i.slow+.05*s):0,chain:i.chain||0,mark:i.mark?i.mark+.05*s:0,targets:1,burn:0,bossMul:1,pierce:!1,shieldMul:n==="kette"?2:1,stun:0,pause:0,minRange:i.minRange||0,splash:0,execute:0,ramp:0,rampT:0,cone:0,jump:0,spark:0,sleep:0,heat:0,stacks:0,spread:0,mines:0,blast:0,glue:0,ground:0,star:0,buffDmg:0,buffRate:0,charges:0,heal:0,drones:0,hitR:0,spin:1,stunAll:0};i.range>=50&&(a.range=i.range);let r=e>=3?t:null,o=e>=4;return n==="nachtlicht"&&r==="a"&&(a.targets=o?3:2,a.dmg*=.7),n==="nachtlicht"&&r==="b"&&(a.burn=a.dmg*(o?.9:.7),a.rate*=.75),n==="lampe"&&r==="a"&&(a.dmg*=2.5,a.bossMul=1.5,a.rate*=.7,a.range*=.85),n==="lampe"&&r==="b"&&(a.pierce=!0,a.range*=1.2,a.dmg*=.7),n==="kette"&&r==="a"&&(a.chain+=o?4:2,a.dmg*=1.3,a.range*=.85),n==="kette"&&r==="b"&&(a.shieldMul=4,a.stun=o?.5:.3,a.chain-=1),n==="atem"&&r==="a"&&(a.range*=1.4,a.slow-=.05),n==="atem"&&r==="b"&&(a.pause=o?1.5:1,a.range*=.8),n==="waerme"&&r==="a"&&(a.range*=1.35,a.dmg*=.85),n==="waerme"&&r==="b"&&(a.dmg*=1.6,a.range*=.85),n==="tagebuch"&&r==="a"&&(a.range*=1.5,a.mark=i.mark+.05),n==="tagebuch"&&r==="b"&&(a.mark+=.2,a.range*=.8),n==="leuchtturm"&&r==="a"&&(a.stun=o?1.5:1,a.splash=.4,a.dmg*=.75),n==="leuchtturm"&&r==="b"&&(a.execute=o?.45:.35,a.rate*=.8),n==="spieluhr"&&(a.sleep=1.5+.15*s,r==="a"&&(a.sleep*=1.6,a.range*=1.15,a.rate*=.75),r==="b"&&(a.rate*=2,a.sleep*=.7,a.range*=.9)),n==="kerze"&&(a.heat=4*Math.pow(1.5,s),a.stacks=4+s,r==="a"&&(a.spread=o?3:2,a.heat*=.8),r==="b"&&(a.stacks+=4,a.heat*=1.3,a.range*=.8)),n==="lavalampe"&&(a.mines=3+s,a.blast=.9,r==="a"&&(a.dmg*=.75,a.glue=o?4:3,a.blast=1.1),r==="b"&&(a.dmg*=1.8,a.blast=o?1.5:1.3,a.mines-=2,a.rate*=.75)),n==="projektor"&&(a.ground=1.2,r==="a"&&(a.range*=1.4,a.slow*=.7,a.mark*=.7),r==="b"&&(a.star=a.dmg*(o?19.2:14.4),a.range*=.8)),n==="kuscheltier"&&(a.buffDmg=.15+.05*s,r==="a"&&(a.buffDmg+=.15),r==="b"&&(a.buffRate=o?.3:.2,a.buffDmg-=.1)),n==="wecker"&&(a.targets=5,a.stunAll=.3,r==="a"&&(a.rate*=2,a.dmg*=.6,a.stunAll=.15),r==="b"&&(a.rate*=.6,a.dmg*=2.2,a.targets+=4)),n==="traumfaenger"&&(a.charges=s>=2?2:1,r==="a"&&(a.charges+=o?2:1,a.range*=1.2),r==="b"&&(a.heal=1,a.charges=1)),n==="plasma"&&(a.targets=3,a.ramp=1,a.rampT=3,r==="a"&&(a.targets=1,a.dmg*=1.6,a.ramp=2.5,a.rampT=2),r==="b"&&(a.targets=o?6:5,a.ramp=0)),n==="wunderkerze"&&(a.cone=i.cone,r==="a"&&(a.jump=.5,a.range*=.85),r==="b"&&(a.spark=a.dmg*(o?1.2:1),a.rate*=.7)),n==="drohne"&&(a.drones=1,a.hitR=1,a.orbit=1,a.flyMul=2,r==="a"&&(a.drones=2,a.dmg*=.8),r==="b"&&(a.dmg*=1.35,a.hitR=1.2,a.spin=1.6,a.flyMul=1)),a}var Cb=[.8,1.3,1.9],Rb=(n,e,t=null)=>Math.round(tt[n].cost*Cb[e-1]*(e>=2&&t&&tt[n].paths[t].price||1)),nu=n=>Math.round(n*.7),Le={gruebel:{name:"Gr\xFCbelgeist",hp:32,speed:1,reward:4,harm:1,size:.42,color:15659775,res:{},info:"Ganz normaler Geist."},fluester:{name:"Fl\xFCstern",hp:16,speed:1.9,reward:2,harm:1,size:.3,color:12179455,res:{licht:1.6,funken:.7},info:"Klein und schnell."},zweifel:{name:"Zweifel",hp:46,speed:1.05,reward:5,harm:1,size:.45,color:13234360,res:{funken:1.6,waerme:.4},splits:2,info:"Teilt sich beim Aufl\xF6sen in zwei Fl\xFCstern."},schatten:{name:"Schatten",hp:120,speed:.62,reward:9,harm:2,size:.55,color:3812693,res:{waerme:1.7,licht:.35},slowRes:.5,info:"Z\xE4h und schwer zu bremsen. Kostet 2 Ruhe."},wolke:{name:"Sorgenwolke",hp:170,speed:.55,reward:8,harm:2,size:.7,color:9147320,res:{licht:1.6,funken:.4},burst:5,info:"Gro\xDF und langsam. Platzt beim Aufl\xF6sen in 5 Fl\xFCstern."},abwehr:{name:"Abwehr",hp:60,speed:.9,reward:7,harm:1,size:.48,color:10470360,res:{funken:1.5,waerme:.45},shield:.8,info:"Tr\xE4gt einen Schild, den Funken schneller brechen."},schleife:{name:"Gr\xFCbelschleife",hp:70,speed:.85,reward:8,harm:1,size:.46,color:8380592,res:{funken:1.6,waerme:.4},heal:.06,info:"Heilt Geister in ihrer N\xE4he."},verdraengt:{name:"Verdr\xE4ngung",hp:55,speed:1.1,reward:7,harm:1,size:.44,color:14341887,res:{waerme:1.6,licht:.4},invisible:!0,info:"Unsichtbar. Nur in Reichweite eines Tagebuchs angreifbar."},flug:{name:"Gedankensprung",hp:30,speed:.85,reward:5,harm:1,size:.38,color:16757726,res:{licht:1.6,funken:.4},flies:!0,info:"Fliegt in Luftlinie vom Schrank zum Bett, \xFCber alles hinweg."},grossalb:{name:"Der gro\xDFe Albtraum",hp:650,speed:.4,reward:200,harm:10,size:1.3,color:3803158,res:{licht:.8},slowRes:1,boss:!0,summon:!0,summonAt:[.75,.5,.25],info:"Endgegner der letzten Nacht. Ruft dreimal Verst\xE4rkung. Kostet 10 Ruhe."},gold:{name:"Guter Gedanke",hp:34,speed:2.5,reward:0,harm:0,size:.36,color:16767050,res:{},gold:!0,info:"Selten und schnell. Erwischst du ihn, gibt es viel Mut. Sonst ist er einfach weg."},albtraum:{name:"Albtraum",hp:650,speed:.48,reward:40,harm:5,size:.85,color:5902368,res:{licht:.8},slowRes:1,boss:!0,summon:!0,info:"Boss. L\xE4sst sich nicht bremsen und ruft Geister herbei. Kostet 5 Ruhe."}},Ua=["Hab ich den Herd ausgemacht?","Was, wenn alle \xFCber mich reden?","Morgen wird schrecklich.","Das war so peinlich damals.","Du schaffst das eh nicht.","Warum hast du das gesagt?","Was war das f\xFCr ein Ger\xE4usch?","Noch 4 Stunden Schlaf. Noch 3 \u2026","Die Mail klang irgendwie sauer.","Und wenn es doch was Schlimmes ist?","Alle anderen haben es im Griff.","Hast du abgeschlossen?","Hast du die Rechnung bezahlt?","Was, wenn du verschl\xE4fst?","Die haben bestimmt ohne dich geplant.","Du h\xE4ttest anrufen sollen.","Was denken eigentlich die Nachbarn?","Ist das Fenster wirklich zu?","Hast du den Termin vergessen?","Du bist zu sp\xE4t dran. Mit allem.","Warum schreibt keiner zur\xFCck?","Morgen musst du fr\xFCh raus.","War der Fleck am Arm gestern schon da?","Was, wenn das Geld nicht reicht?","Du hast heute schon wieder nichts geschafft.","Wei\xDFt du noch, die f\xFCnfte Klasse?","Gleich klingelt der Wecker.","L\xE4dt das Handy \xFCberhaupt?","Die anderen sind alle schon weiter.","Psst. Bist du noch wach?"],Ba={gruebel:["Warum eigentlich \u2026?","Lass uns das nochmal durchgehen.","Was h\xE4ttest du anders machen k\xF6nnen?","Moment, da war doch noch was."],fluester:["Psst \u2026","Nur ganz kurz \u2026","Hast du das geh\xF6rt?","Ich sag ja nur \u2026"],zweifel:["Bist du dir sicher?","Das kannst du doch gar nicht.","Vielleicht war es doch falsch.","Und wenn du dich irrst?"],schatten:["Ich war schon immer hier.","Was ist da unterm Bett?","Mach blo\xDF kein Licht an \u2026","Im Dunkeln sieht alles gr\xF6\xDFer aus."],wolke:["Was, wenn \u2026 und dann \u2026 und dann?","Das wird alles zu viel.","Da braut sich was zusammen.","Die Sorgen werden mehr, nicht weniger."],abwehr:["Mir geht\u2019s gut. Wirklich.","Dar\xFCber reden wir nicht.","Ist doch alles halb so wild.","Lass mich einfach in Ruhe."],schleife:["Und nochmal von vorne.","Herd aus? Herd aus? Herd aus?","Immer dasselbe, immer dasselbe.","Nur noch eine Runde."],verdraengt:["Daran denkst du jetzt nicht.","Das hast du doch vergessen, oder?","Ich bin gar nicht da.","Sp\xE4ter. Irgendwann."],flug:["Ach, und \xFCbrigens \u2026","Ganz anderes Thema!","Wei\xDFt du noch, damals?","Zack, schon bin ich da."],albtraum:["Was, wenn es nie aufh\xF6rt?","Du kannst nicht weglaufen.","Ich komme jede Nacht wieder.","Hier endet jeder Gedanke."],grossalb:["Du warst nie gut genug. Du wirst es nie sein.","Alles, wovor du Angst hast, bin ich.","Diese Nacht geh\xF6rt mir.","Jetzt sind nur noch wir zwei da."],gold:["Heute war eigentlich gar nicht so schlecht.","Du hast heute jemandem geholfen.","Morgen ist ein neuer Tag.","Du hast es bis hierhin geschafft."]},hi={klar:{name:"Klare Nacht",info:"Nichts Besonderes."},vollmond:{name:"Vollmond",info:"Lichter mit Licht-Schaden reichen 15 % weiter."},gewitter:{name:"Gewitter",info:"Funken springen einmal mehr."},regen:{name:"Regen",info:"Alles ist ruhiger: Geister 8 % langsamer."},nebel:{name:"Nebel",info:"Alle Lichter reichen 8 % weniger weit, daf\xFCr gibt es 15 % mehr Mut pro Geist."}},Gt={msg:{name:"Nachricht",info:"Geister in der N\xE4he werden 6 s lang 40 % schneller.",fx:"+40 % Tempo",color:7321855,dur:6,every:3.5,from:2,w:3},call:{name:"Anruf",info:"Geister in der N\xE4he bekommen 10 s lang ein Schild von 30 % ihrer Leben.",fx:"+30 % Schild",color:7332e3,dur:10,every:5,from:3,w:2},feed:{name:"Feed",info:"Geister in der N\xE4he werden 8 s lang unsichtbar. Das Tagebuch deckt sie auf.",fx:"unsichtbar",color:16747216,dur:8,every:5,from:4,w:2},news:{name:"Push-News",info:"Heilt Geister in der N\xE4he um 20 % und gibt ihnen 6 s lang 30 % weniger Schaden.",fx:"+20 % Leben, +30 % Panzer",color:16738906,dur:6,every:4.5,from:5,w:2},alarm:{name:"Wecker",info:"Klingelt laut: Alle Geister auf dem Feld werden 12 s lang 25 % schneller.",fx:"+25 % Tempo (alle)",color:16765530,dur:12,every:9,from:8,w:1.5,global:!0}},ka=2.5;function Pb(n,e){if(n<=1)return"klar";let t=$n(e^5369127)();return t<.4?"klar":t<.55?"vollmond":t<.7?"gewitter":t<.85?"regen":"nebel"}var Ci={klopf:{name:"Ein Gedanke klopft an",info:"Lass ihn rein: +{mut} Mut, aber bis zum Ende der Nacht kommen in jeder Welle 2 Schatten mehr.",mut:n=>30+6*n},tee:{name:"Tee kochen",info:"Kurz aufstehen und Tee machen: +2 Ruhe f\xFCr {cost} Mut.",cost:n=>20+4*n},fenster:{name:"Fenster auf",info:"Frische Luft: Die n\xE4chste Welle ist 15 % langsamer. Kostet {cost} Mut.",cost:n=>15+3*n},fotos:{name:"Alte Fotos",info:"Sch\xF6ne Erinnerungen: Alle Lichter machen in der n\xE4chsten Welle 20 % mehr Schaden. Kostet 1 Ruhe."},gruebeln:{name:"Lieber gr\xFCbeln",info:"Statt zu schlafen nachdenken: +{mut} Mut, aber die n\xE4chste Welle hat 20 % mehr Leben.",mut:n=>50+8*n}},wp=["klopf","tee","fenster","fotos","gruebeln"],Lb=(n,e)=>({mut:Ci[n].mut?Ci[n].mut(e):0,cost:Ci[n].cost?Ci[n].cost(e):0}),ui={kissen:{name:"Kuschelkissen",info:"Nachtlichter reichen 12 % weiter."},sterne:{name:"Leuchtsterne",info:"Licht macht 10 % mehr Schaden."},socken:{name:"Kuschelsocken",info:"W\xE4rme macht 15 % mehr Schaden."},spieluhr:{name:"Sch\xE4fchen z\xE4hlen",info:"Ruhiger Atem bremst 5 Prozentpunkte mehr."},kerze:{name:"Teelicht",info:"Lichterketten springen einmal mehr."},lesezeichen:{name:"Lesezeichen",info:"Tageb\xFCcher reichen 15 % weiter."},teddy:{name:"Teddy",info:"Die erste Welle jeder Nacht ist 20 % langsamer."},kakao:{name:"Kakao",info:"Jede Nacht startest du mit 2 Ruhe mehr."},stein:{name:"Gl\xFCcksstein",info:"Geister geben 15 % mehr Mut."},werkzeug:{name:"Schraubenzieher",info:"Verbessern kostet 10 % weniger."},spardose:{name:"Spardose",info:"Jede Nacht startest du mit 30 Mut mehr."}};function Rp(n,e,t=[]){let i=$n(e^31249^n*131),s=[],a={};for(let r of t)a[r]=(a[r]||0)+1;for(;s.length<3;){let r=Object.keys(ui).filter(u=>!s.includes(u)),o=r.map(u=>Math.pow(1/3,a[u]||0)),l=i()*o.reduce((u,p)=>u+p,0),c=r[r.length-1];for(let u=0;u<r.length;u++)if(l-=o[u],l<=0){c=r[u];break}s.push(c)}return s}function Ib(n){let e={},t={};for(let i of n)e[i]=(e[i]||0)+1;for(let i in e)t[i]=2*(1-Math.pow(.5,e[i]));return t}var iu=6;function Pp(n){let e=2166136261;for(let t of"nachtlicht-"+n)e^=t.charCodeAt(0),e=Math.imul(e,16777619);return e>>>0}var qn=15;function Lp(n){return 5+Math.min(5,Math.floor(n/2))}var Db=n=>110+20*Math.min(n-1,12),Ip=n=>Math.round(.2*(n.mut+n.towers.reduce((e,t)=>e+t.spent,0)));var su=n=>10+4*n,Dp=[["gruebel",1,1,5],["fluester",1,2,3],["zweifel",2,1,2],["schatten",2,3,1.5],["wolke",4,2,.8],["abwehr",3,2,1.2],["schleife",5,2,1],["verdraengt",5,3,1],["flug",5,1,1]],Mp={hpNight:1.12,hpWave:.2},tu={dunkel:{name:"Dunkle Ecken",good:"waerme",bad:"licht",ghosts:["schatten","verdraengt"]},karussell:{name:"Gedankenkarussell",good:"funken",bad:"waerme",ghosts:["zweifel","schleife","abwehr"]},sturm:{name:"Sorgensturm",good:"licht",bad:"funken",ghosts:["fluester","wolke","flug"]}},eu=["dunkel","karussell","sturm"],Sp={easy:[11,99],normal:[8,13],hard:[6,11],nightmare:[4,8]};function Nb(n,e,t="normal",i=[],s=!1){if(n===1)return["sturm"];if(n===2&&!s)return["karussell"];if(n>=qn)return eu.slice();let a=$n(e^32314^n*7919),r=h=>{h=h.slice();for(let v=h.length-1;v>0;v--){let f=Math.floor(a()*(v+1));[h[v],h[f]]=[h[f],h[v]]}return h},[o,l]=Sp[t]||Sp.normal,c=s?1:n>=l?3:n>=o?2:1;if(c===3)return eu.slice();let u=i.length?i[i.length-1]:[],p=new Set(i.slice(1).flat()),d=r(eu);if(c===1){let h=d.filter(f=>!p.has(f)&&!u.includes(f));return n<=4&&h.length?[h[0]]:[d.filter(f=>!(u.length===1&&u[0]===f))[0]||d[0]]}let m=d.slice(0,2);return u.length===2&&m.every(h=>u.includes(h))&&(m=[d[2],d[0]]),m}function kb(n){let e=new Set(n.map(i=>tu[i].good)),t=new Set(n.map(i=>tu[i].bad));for(let i of[...e])t.has(i)&&(e.delete(i),t.delete(i));return{good:[...e],bad:[...t]}}function ic(n,e){if(n===1)return["fluester"];let t=e.map(s=>tu[s].ghosts),i=[];for(let s=0;s<3;s++)for(let a of t)a[s]&&i.push(a[s]);return i}function Ub(n,e,t,i=1,s=1,a=[],r=null){let o=Lp(n),l=Math.pow(Mp.hpNight,n-1)*(1+Mp.hpWave*(e-1)),c=Math.max(3,Math.round((6+2*e+Math.floor(n*.8))*s)),u=Math.max(3,Math.round(c*i)),p;if(r){let f=ic(n,r),g=n===1?e>=2?1:0:Math.min(f.length,e+Math.max(0,r.length-1)),x=f.slice(0,g).filter(S=>!a.includes(S));p=[["gruebel",x.length?Math.max(1,4-x.length):5],...x.map((S,M)=>[S,M===x.length-1?3:2])]}else p=Dp.filter(([f,g,x])=>(n>g||n===g&&e>=x)&&!a.includes(f)).map(([f,,,g])=>[f,g]);let d=p.reduce((f,g)=>f+g[1],0),m=[],h=0,v=t()<.35;for(let f=0;f<u;f++){let g=t()*d,x=p[0][0];for(let[M,R]of p)if((g-=R)<0){x=M;break}m.push(f<c?[h,x,l]:[h,x,l,1]);let S=Le[x].hp>100?1.2:0;h+=S+(v?f%5===4?3.2:.35:Math.max(.45,1.1-n*.03-e*.02))}return e===o&&n===qn?(m.push([h+2,"albtraum",l*(.7+n*.08)]),m.push([h+14,"grossalb",l*(.7+n*.08)*2.6])):e===o&&m.push([h+2,"albtraum",l*(n===1?.45:.7+n*.08)]),m}var xn={easy:{name:"Einfach",info:"Weniger Geister, keine mitwachsenden Wellen, schw\xE4chere und k\xFCrzere Handy-Buffs, 20 % mehr Mut, besondere Felder meist gut, 25 Ruhe.",lvl:0,count:.75,adapt:!1,max:1,buff:.7,dur:.5,ruhe:25,mut:1.2,tileGood:.75,tileBuff:1.15,tileBad:.7,gUp:1,gDown:2,gUpMul:.6,gDownMul:1.3},normal:{name:"Normal",info:"Wellen wachsen mit, bis 1,8-fach. Handy-Buffs wie gewohnt, 20 Ruhe.",lvl:1,count:1,adapt:!0,max:1.8,buff:1,dur:1,ruhe:20,mut:1,tileGood:.6,tileBuff:1,tileBad:1,gUp:1,gDown:1,gUpMul:1,gDownMul:1},hard:{name:"Hart",info:"25 % mehr Geister, Wellen wachsen bis 2,5-fach, Handy-Buffs 30 % st\xE4rker, 10 % weniger Mut, mehr schlechte Felder, jede Nacht ein Licht teurer und eines billiger, selten eines gesperrt, 20 Ruhe.",lvl:2,count:1.25,adapt:!0,max:2.5,buff:1.3,dur:1,ruhe:20,mut:.9,tileGood:.45,tileBuff:.85,tileBad:1.25,towerUp:1.3,towerDown:.85,lock:.25,gUp:2,gDown:1,gUpMul:1.3,gDownMul:.8},nightmare:{name:"Nightmare",info:"50 % mehr Geister, Wellen wachsen bis 3-fach und werden nie kleiner, Handy-Buffs 30 % st\xE4rker und dauerhaft, 20 % weniger Mut, meist schlechte Felder, Lichter teurer und manchmal eines gesperrt, 15 Ruhe.",lvl:3,count:1.5,adapt:!0,max:3,noDown:!0,buff:1.3,dur:1,perm:!0,ruhe:15,mut:.8,tileGood:.3,tileBuff:.7,tileBad:1.5,towerUp:1.5,towerDown:.85,lock:.5,gUp:2,gDown:1,gUpMul:1.6,gDownMul:.6}},zr=["easy","normal","hard","nightmare"],Tp=5,li=[{id:"common",name:"Gew\xF6hnlich",w:60,color:14212328},{id:"rare",name:"Selten",w:25,color:5941503},{id:"epic",name:"Episch",w:11,color:11563263},{id:"legendary",name:"Legend\xE4r",w:4,color:16761402}],bs={power:{name:"St\xE4rke",vals:[.15,.3,.5,.8]},range:{name:"Reichweite",vals:[.1,.2,.3,.45]},speed:{name:"Tempo",vals:[.12,.25,.4,.6]}};function Bb(n,e,t,i){if(e<Tp)return[];let s=$n(t^463333^e*977),a=n.W,r=n.H,o=[];for(let m of n.routes)for(let[h,v]of m.tiles)o.push([h,v]);let l=[];for(let m=0;m<r;m++)for(let h=0;h<a;h++){if(n.grid[m*a+h]!==ji)continue;let v=0;for(let[f,g]of o)(f-h)**2+(g-m)**2<=6.25&&v++;v&&l.push({x:h,y:m,v})}l.sort((m,h)=>h.v-m.v);let c=l.slice(0,Math.max(8,Math.round(l.length*.25))),u=Math.min(6,2+Math.floor((e-Tp)/3)),p=[],d=li.reduce((m,h)=>m+h.w,0);for(let m=0;m<u&&c.length;m++){let h=c.splice(Math.floor(s()*c.length),1)[0],v=s()<i.tileGood,f=s()*d,g=0;for(let E=0;E<li.length;E++)if(f-=li[E].w,f<=0){g=E;break}let x=Object.keys(bs),S=x[Math.floor(s()*x.length)],M=bs[S].vals[g],R=v?M*i.tileBuff:-Math.min(.7,M*.8*i.tileBad);p.push({x:h.x,y:h.y,good:v,rar:g,stat:S,v:Math.round(R*100)/100})}return p}var Ep={hp:.25,speed:.15,dmg:.2};function Fb(n,e,t,i=null){if(n<2)return[];let s=$n(e^24663^n*6151),a=i?["gruebel",...ic(n,i)]:Dp.filter(([,c])=>n>=c).map(([c])=>c),r=[],o=new Set,l=c=>{let u=s()<.25?"*":a[Math.floor(s()*a.length)],p=Object.keys(Ep),d=p[Math.floor(s()*p.length)];o.has(u+d)&&(u="*"),o.add(u+d);let m=Ep[d]*(c?t.gUpMul:t.gDownMul)*(u==="*"?.5:1),h=(c?1:-1)*(d==="dmg"?-1:1);r.push({type:u,stat:d,v:Math.round(h*Math.min(.6,m)*100)/100,up:c})};for(let c=0;c<(t.gUp||0);c++)l(!0);for(let c=0;c<(t.gDown||0);c++)l(!1);return r}function Ob(n,e,t){let i={cost:{},locked:null};if(!t.towerUp||n<2)return i;let s=$n(e^28899^n*4099),a=Or.filter(o=>o!=="nachtlicht"),r=()=>a.splice(Math.floor(s()*a.length),1)[0];return i.cost[r()]=t.towerUp,i.cost[r()]=t.towerDown,t.lock&&s()<t.lock&&(i.locked=r()),i}function Ap(n,e,t=1){if(!n||!n.length)return;let i=Math.max(1,Math.round(e*t)),s=n[n.length-1][0],a=n[0][2];for(let r=0;r<i;r++)n.push([s*(r+1)/(i+1)+.2,"schatten",a,1]);n.sort((r,o)=>r[0]-o[0])}var Na={target:.5,gain:2,step:.5,min:.7,max:2.5},Fr=class{constructor(e,t,i=0,s={}){this.night=e,this.seed=t,this.daily=!!s.daily,this.diffId=this.daily||!xn[s.diff]?"normal":s.diff,this.diff=xn[this.diffId],this.towerMods=Ob(e,t,this.diff),this.themes=Nb(e,t,this.diffId,s.themeHist||[],this.daily),this.advice=kb(this.themes),this.ghostMods=Fb(e,t,this.diff,this.themes),this.charms=s.charms||[],this.cc=Ib(this.charms),this.weather=Pb(e,t),this.level=Eb(e,t),this.r=$n(t^2654435769),this.mut=Db(e)+i+30*(this.cc.spardose||0),this.maxRuhe=this.diff.ruhe+Math.round(2*(this.cc.kakao||0)),this.ruhe=this.maxRuhe,this.light={used:!1,t:0},this.phones=[],this.cleared=[],this.offer=null,this.nextMods={slow:0,dmg:0},this.waveMods={slow:0,dmg:0},this.wave=0,this.waves=Lp(e),this.towers=[],this.mines=[],this.mineR=$n(t^14970),this.ghosts=[],this.queue=[],this.waveTime=0,this.state="build",this.events=[],this.nextId=1,this.stats={killed:0,leaked:0,built:0,gold:0,cleared:0,light:0,phones:0},this.routesBySpawn=this.level.spawns.map((a,r)=>this.level.routes.filter(o=>o.spawn===r)),this.occupied=new Set,this.seen=new Set,this.scale=this.diff.adapt?Math.min(this.diff.max,Math.max(Na.min,s.scale||1)):1,this.prog=[],this.lastProg=null,this.extraShadows=0,this.preview=this.makeWave(1),this.tileMods=Bb(this.level,e,t,this.diff)}tileModAt(e,t){return this.tileMods.find(i=>i.x===e&&i.y===t)}costOf(e){return Math.round(tt[e].cost*(this.towerMods.cost[e]||1))}isLocked(e){return this.towerMods.locked===e}gmod(e,t){let i=0;for(let s of this.ghostMods)s.stat===t&&(s.type==="*"||s.type===e)&&!Le[e].gold&&(i+=s.v);return i}tileAt(e,t){let i=this.level;return e<0||t<0||e>=i.W||t>=i.H?-1:i.grid[t*i.W+e]}canBuild(e,t){return this.tileAt(e,t)===ji&&!this.occupied.has(e+","+t)}towerAt(e,t){return this.towers.find(i=>i.x===e&&i.y===t)}stats_(e){return this.statsFor(e.type,e.level,e.path,e.x,e.y)}statsFor(e,t,i,s,a){let r=Br(e,t,i),o=this.cc,l=this.weather,c=s!==void 0&&this.tileModAt(s,a);if(c){let u=1+c.v;c.stat==="power"?(r.dmg*=u,r.burn*=u,r.spark*=u,r.slow&&(r.slow=Math.min(.5,r.slow*u)),r.mark&&(r.mark*=u)):c.stat==="range"?r.range<50&&(r.range*=u):r.rate*=u}if(l==="vollmond"&&r.dtype==="licht"&&(r.range*=1.15),l==="nebel"&&(r.range*=.92),l==="gewitter"&&r.chain&&(r.chain+=1),e==="nachtlicht"&&o.kissen&&(r.range*=Math.pow(1.12,o.kissen)),r.dtype==="licht"&&o.sterne&&(r.dmg*=Math.pow(1.1,o.sterne),r.burn*=Math.pow(1.1,o.sterne)),r.dtype==="waerme"&&o.socken&&(r.dmg*=Math.pow(1.15,o.socken)),r.slow&&o.spieluhr&&(r.slow=Math.min(.45,r.slow+.05*o.spieluhr)),r.chain&&o.kerze&&(r.chain+=Math.round(o.kerze)),e==="tagebuch"&&o.lesezeichen&&(r.range*=Math.pow(1.15,o.lesezeichen)),s!==void 0&&e!=="kuscheltier"){let u=this.buffAt(s,a);u.dmg&&(r.dmg*=1+u.dmg,r.burn*=1+u.dmg,r.heat*=1+u.dmg,r.star*=1+u.dmg,r.spark*=1+u.dmg),u.rate&&(r.rate*=1+u.rate)}return this.state==="wave"&&this.waveMods.dmg&&(r.dmg*=1+this.waveMods.dmg,r.burn*=1+this.waveMods.dmg,r.heat*=1+this.waveMods.dmg,r.star*=1+this.waveMods.dmg,r.spark*=1+this.waveMods.dmg),r}buffAt(e,t){let i={dmg:0,rate:0};for(let s of this.towers){if(s.type!=="kuscheltier"||s.x===e&&s.y===t)continue;let a=Br(s.type,s.level,s.path);(s.x-e)**2+(s.y-t)**2>a.range*a.range||(i.dmg=Math.max(i.dmg,a.buffDmg),i.rate=Math.max(i.rate,a.buffRate))}return i}upCost(e,t=null){let i=t||e.path;return!i&&e.level===2?Math.min(this.upCost(e,"a"),this.upCost(e,"b")):Math.round(Rb(e.type,e.level,i)*(this.towerMods.cost[e.type]||1)*Math.pow(.9,this.cc.werkzeug||0))}clearCost(){return 25+5*this.night}clearClutter(e,t){let i=this.clearCost();return this.tileAt(e,t)!==ci||this.mut<i||this.state==="won"||this.state==="lost"?!1:(this.mut-=i,this.level.grid[t*this.level.W+e]=ji,this.cleared.push([e,t]),this.stats.cleared++,!0)}canLight(){return this.state==="wave"&&this.wave>=3&&!this.light.used}useLight(){return this.canLight()?(this.light.used=!0,this.light.t=5,this.stats.light++,this.events.push({t:"light"}),!0):!1}phoneAt(e,t){return this.phones.find(i=>i.x===e&&i.y===t)}dismissPhone(e){return this.phones.includes(e)?(this.phones=this.phones.filter(t=>t!==e),this.stats.phones++,this.events.push({t:"phoneOff",p:e}),!0):!1}waveRng(e,t){return $n((this.seed^t)+e*7919)}rollOffer(){if(this.offer=null,this.night<2||this.wave>=this.waves)return;let e=this.waveRng(this.wave,65509);if(e()>.4)return;let t=wp[Math.floor(e()*wp.length)];this.offer={id:t,...Lb(t,this.night)}}canTakeOffer(){let e=this.offer;return!(!e||this.state!=="build"||e.cost&&this.mut<e.cost||e.id==="fotos"&&this.ruhe<=1)}answerOffer(e){let t=this.offer;if(!t||e&&!this.canTakeOffer())return!1;if(this.offer=null,!e)return!0;if(t.id==="klopf")this.mut+=t.mut,this.extraShadows+=2,Ap(this.preview,2,this.scale);else if(t.id==="tee")this.mut-=t.cost,this.ruhe=Math.min(this.maxRuhe,this.ruhe+2);else if(t.id==="fenster")this.mut-=t.cost,this.nextMods.slow=.15;else if(t.id==="fotos")this.ruhe-=1,this.nextMods.dmg=.2;else if(t.id==="gruebeln"){this.mut+=t.mut;for(let i of this.preview)i[2]*=1.2}return!0}build(e,t,i){let s=this.costOf(e);if(this.isLocked(e)||!this.canBuild(t,i)||this.mut<s||this.state==="won"||this.state==="lost")return null;this.mut-=s;let a={id:this.nextId++,type:e,x:t,y:i,level:1,path:null,spent:s,cd:0,cd2:0,target:"first",aim:null};return this.towers.push(a),this.occupied.add(t+","+i),this.stats.built++,a}needsPath(e){return e.level===2&&!e.path}upgrade(e,t){if(e.level>=Zi||this.needsPath(e)&&t!=="a"&&t!=="b")return!1;let i=this.upCost(e,t);return this.mut<i?!1:(this.needsPath(e)&&(e.path=t),this.mut-=i,e.spent+=i,e.level++,!0)}sell(e){this.mut+=nu(e.spent),this.towers=this.towers.filter(t=>t!==e),this.occupied.delete(e.x+","+e.y),this.mines=this.mines.filter(t=>t.owner!==e.x+","+e.y)}startWave(){if(this.state!=="build")return!1;this.wave++,this.offer=null,this.waveMods=this.nextMods,this.nextMods={slow:0,dmg:0},this.wave===1&&this.cc.teddy&&(this.waveMods.slow=Math.min(.5,this.waveMods.slow+.2*this.cc.teddy)),this.queue=this.preview||[];let e=this.waveRng(this.wave,24605),t=this.queue.length?this.queue[this.queue.length-1][0]:10;this.night>=2&&e()<.18&&(this.queue=this.queue.concat([[2+e()*Math.max(1,t-2),"gold",1]]).sort((i,s)=>i[0]-s[0])),this.phonePlan=[],this.night>=2&&e()<.5&&this.phonePlan.push([3+e()*Math.max(2,t*.6),this.pickPhone(e)]),this.night>=8&&e()<.35&&this.phonePlan.push([6+e()*Math.max(2,t*.7),this.pickPhone(e)]),this.phonePlan.sort((i,s)=>i[0]-s[0]),this.phoneR=this.waveRng(this.wave,51729),this.prog=[],this.waveTime=0;for(let i of this.towers)i.type==="traumfaenger"&&(i.charges=Br(i.type,i.level,i.path).charges);return this.state="wave",!0}spawnGhost(e,t,i,s){let a=Le[e],r,o=0;if(i)r=i.route,o=i.d;else{let p=Math.floor(this.r()*this.level.spawns.length),d=this.routesBySpawn[p];r=a.flies?this.flyRoute(p):d[Math.floor(this.r()*d.length)]}let l=Math.round(a.hp*t*(1+this.gmod(e,"hp"))),c={id:this.nextId++,type:e,hp:l,max:l,route:r,d:o,extra:!!s,slow:0,stun:0,burn:0,burnDps:0,mark:0,visible:!a.invisible,shield:a.shield?Math.round(l*a.shield):0,shieldMax:a.shield?Math.round(l*a.shield):0,speed:a.speed*(.92+this.r()*.16)*(1+Math.min(.2,.01*(this.night-1)))*(1+this.gmod(e,"speed")),hpMul:t,x:0,y:0,alive:!0,summoned:0};this.place(c),this.ghosts.push(c);let u=!i&&!this.seen.has(e);return this.seen.add(e),this.events.push({t:i?"split":"spawn",g:c,isNew:u}),c}place(e){let t=e.route.tiles,i=Math.min(t.length-2,Math.floor(e.d)),s=Math.min(1,e.d-i),a=t[i],r=t[i+1];e.x=a[0]+(r[0]-a[0])*s,e.y=a[1]+(r[1]-a[1])*s,e.left=t.length-1-e.d}hurt(e,t,i,s={}){if(!e.alive||t<=0)return 0;let a=Le[e.type],r=t*(i?a.res[i]??1:1)*(1+e.mark+(e.glueT>0?e.glueMark:0))*(1+this.gmod(e.type,"dmg"));if(s.dot||(e.lastHit=this.waveTime),a.boss&&s.bossMul&&(r*=s.bossMul),e.bf&&e.bf.news>0&&(r*=1-Math.min(.6,.3*this.diff.buff)),e.tsh>0){let o=Math.min(e.tsh,r);e.tsh-=o,r-=o}if(e.shield>0){let o=s.shieldMul||1,l=Math.min(e.shield,r*o);e.shield-=l,r-=l/o,e.shield<=0&&this.events.push({t:"shieldBreak",g:e})}return e.hp-=r,e.hp<=0&&this.kill(e),r}kill(e,t=!1){e.alive=!1;let i=Le[e.type],s=(i.gold?40+8*this.night:i.reward*this.diff.mut)*(e.extra?0:1);i.gold||this.prog.push(e.d/(e.route.tiles.length-1)),this.mut+=Math.round(s*(this.weather==="nebel"?1.15:1)*Math.pow(1.15,this.cc.stein||0)),i.gold?this.stats.gold++:this.stats.killed++,this.events.push({t:"die",g:e});let a=t?0:i.splits||i.burst||0;for(let r=0;r<a;r++)this.spawnGhost("fluester",e.hpMul*(i.burst?.5:.8),{route:e.route,d:Math.max(0,e.d-.18*r)},e.extra)}inRange(e,t,i=!0){let s=[];for(let a of this.ghosts)a.alive&&(!i||a.visible)&&(a.x-e.x)**2+(a.y-e.y)**2<=t*t&&s.push(a);return s}sortFor(e,t){let i=e.type==="lampe"&&e.target==="first"&&!e.userSet?"strong":e.target,s=i==="strong"?a=>-(a.hp+a.shield):i==="last"?a=>-a.left:a=>a.left;return t.slice().sort((a,r)=>s(a)-s(r))}step(e){if(this.state==="wave"){for(this.waveTime+=e;this.queue.length&&this.queue[0][0]<=this.waveTime;){let[,t,i,s]=this.queue.shift();this.spawnGhost(t,i,null,s)}for(;this.phonePlan&&this.phonePlan.length&&this.phonePlan[0][0]<=this.waveTime;){let[,t]=this.phonePlan.shift(),i=this.placePhone(t);i&&(this.phones.push(i),this.events.push({t:"phone",p:i}))}this.stepPhones(e),this.light.t>0&&(this.light.t=Math.max(0,this.light.t-e));for(let t of this.ghosts)t.slow=0,t.mark=0,t.visible=!Le[t.type].invisible&&!(t.bf&&t.bf.feed>0)||this.light.t>0;for(let t of this.towers){let i=this.stats_(t),s=tt[t.type].kind;if(s==="aura"){for(let a of this.inRange(t,i.range,!1))a.slow=Math.max(a.slow,i.slow*(1-(Le[a.type].slowRes||0)));if(i.pause&&(t.cd2-=e,t.cd2<=0)){let a=this.sortFor({type:"x",target:"strong"},this.inRange(t,i.range).filter(r=>!Le[r.type].boss))[0];a&&(a.stun=Math.max(a.stun,i.pause),t.cd2=4,this.events.push({t:"pause",tower:t,g:a}))}t.pulseCd=(t.pulseCd||0)-e,t.pulseCd<=0&&(t.pulseCd=2.5,this.events.push({t:"pulse",tower:t,range:i.range}))}else if(s==="support")for(let a of this.inRange(t,i.range,!1))a.visible=!0,a.mark=Math.max(a.mark,i.mark);else if(s==="zone"){let a=this.inRange(t,i.range,!1);for(let r of a)r.slow=Math.max(r.slow,i.slow*(1-(Le[r.type].slowRes||0))),r.mark=Math.max(r.mark,i.mark),this.hurt(r,i.dmg*e,i.dtype,{dot:!0}),r.alive&&Le[r.type].flies&&!r.grounded&&(r.grounded=!0,r.stun=Math.max(r.stun,i.ground),this.events.push({t:"ground",tower:t,g:r}));if(i.star&&(t.cd2-=e,t.cd2<=0)){let r=this.sortFor({type:"x",target:"strong"},a.filter(o=>o.alive))[0];r&&(t.cd2=3,t.aim=r,this.hurt(r,i.star,i.dtype,{}),this.events.push({t:"star",tower:t,to:{x:r.x,y:r.y},g:r}))}}else if(s==="catch"&&t.charges>0){let a=this.sortFor({type:"x",target:"strong"},this.inRange(t,i.range,!1).filter(r=>!Le[r.type].boss&&!Le[r.type].gold))[0];a&&(t.charges--,this.events.push({t:"catch",tower:t,g:a,to:{x:a.x,y:a.y}}),this.kill(a,!0),i.heal&&(this.ruhe=Math.min(this.maxRuhe,this.ruhe+i.heal)))}}for(let t of this.towers){let i=this.stats_(t),s=tt[t.type];if(s.kind==="aura"||s.kind==="support"||s.kind==="zone"||s.kind==="catch"||s.kind==="buff")continue;if(s.kind==="plasma"){let o=this.inRange(t,i.range),l=t.beams||[],c=l.filter(p=>p.g.alive&&o.includes(p.g)).slice(0,i.targets);for(let p of this.sortFor(t,o)){if(c.length>=i.targets)break;c.some(d=>d.g===p)||c.push({g:p,time:0})}t.beams=c,t.aim=c[0]?c[0].g:null;let u={bossMul:i.bossMul,shieldMul:i.shieldMul,dot:!0};for(let p of c){p.time+=e;let d=1+(i.ramp&&i.rampT?i.ramp*Math.min(1,p.time/i.rampT):0);p.k=d,p.g.lastHit=this.waveTime,this.hurt(p.g,i.dmg*d*e,i.dtype,u)}continue}if(t.cd-=e,t.cd>0)continue;if(s.kind==="mine"){let o=t.x+","+t.y;if(this.mines.filter(c=>c.owner===o).length<i.mines){let c=this.pathTilesNear(t,i.range).filter(([u,p])=>!this.mines.some(d=>d.x===u&&d.y===p));if(c.length){let[u,p]=c[Math.floor(this.mineR()*c.length)],d={x:u,y:p,owner:o};this.mines.push(d),this.events.push({t:"mine",tower:t,m:d}),t.cd=1/i.rate;continue}}t.cd=.3;continue}if(s.kind==="sleep"){let o=this.inRange(t,i.range,!1).filter(l=>Le[l.type].slowRes!==1&&!(l.sleepImm>0));if(!o.length){t.cd=.2;continue}t.cd=1/i.rate;for(let l of o)l.stun=Math.max(l.stun,i.sleep),l.sleepImm=i.sleep+2.5;this.events.push({t:"sleep",tower:t,range:i.range,n:o.length});continue}if(s.kind==="drone"){let o=this.dronePos(t,i),l=new Set;for(let c of o)for(let u of this.ghosts)u.alive&&u.visible&&!l.has(u)&&(u.x-c.x)**2+(u.y-c.y)**2<=i.hitR*i.hitR&&l.add(u);if(!l.size){t.cd=.08,t.aim=null;continue}t.cd=1/i.rate;for(let c of l)this.hurt(c,i.dmg*(Le[c.type].flies?i.flyMul:1),i.dtype,{});t.aim=[...l][0],this.events.push({t:"drone",tower:t,pos:o});continue}let a=this.inRange(t,i.range);if(!a.length){t.aim=null;continue}t.cd=1/i.rate;let r={bossMul:i.bossMul,shieldMul:i.shieldMul};if(s.kind==="splash"){for(let o of a)this.hurt(o,i.dmg,i.dtype,r);this.events.push({t:"splash",tower:t,range:i.range})}else if(s.kind==="chain"){let o=this.sortFor(t,a)[0],l=[],c={x:t.x,y:t.y};for(let u=0;u<i.chain&&o;u++){l.push(o),this.events.push({t:"chain",tower:t,from:{...c},to:{x:o.x,y:o.y},first:u===0}),this.hurt(o,i.dmg*Math.pow(.88,u),i.dtype,r),i.stun&&Le[o.type].slowRes!==1&&(o.stun=Math.max(o.stun,i.stun)),c={x:o.x,y:o.y};let p=o;o=this.ghosts.filter(d=>d.alive&&d.visible&&!l.includes(d)&&(d.x-p.x)**2+(d.y-p.y)**2<2.6).sort((d,m)=>(d.x-p.x)**2+(d.y-p.y)**2-((m.x-p.x)**2+(m.y-p.y)**2))[0]}t.aim=l[0]}else if(s.kind==="snipe"){let o=a.filter(c=>(c.x-t.x)**2+(c.y-t.y)**2>=i.minRange*i.minRange&&this.clearSight(t,c));if(!o.length){t.aim=null,t.cd=.2;continue}let l=this.sortFor(t,o)[0];if(t.aim=l,this.hurt(l,i.dmg,i.dtype,r),i.stun&&l.alive&&Le[l.type].slowRes!==1&&(l.stun=Math.max(l.stun,i.stun)),i.splash)for(let c of this.ghosts)c!==l&&c.alive&&(c.x-l.x)**2+(c.y-l.y)**2<1.44&&this.hurt(c,i.dmg*i.splash,i.dtype,r);i.execute&&l.alive&&!Le[l.type].boss&&l.hp/l.max<i.execute&&(l.hp=0,this.kill(l)),this.events.push({t:"snipe",tower:t,to:{x:l.x,y:l.y},g:l})}else if(s.kind==="beam"){let o=this.sortFor(t,a)[0];if(t.aim=o,i.pierce){let l=o.x-t.x,c=o.y-t.y,u=Math.hypot(l,c)||1,p=l/u,d=c/u;for(let m of this.ghosts){if(!m.alive||!m.visible)continue;let h=m.x-t.x,v=m.y-t.y,f=h*p+v*d;f<0||f>i.range||Math.abs(h*d-v*p)<.45&&this.hurt(m,i.dmg,i.dtype,r)}this.events.push({t:"beam",tower:t,to:{x:t.x+p*i.range,y:t.y+d*i.range},wide:!0})}else this.hurt(o,i.dmg,i.dtype,r),this.events.push({t:"beam",tower:t,to:{x:o.x,y:o.y},g:o})}else if(s.kind==="ignite"){let o=this.sortFor(t,a)[0];t.aim=o,this.hurt(o,i.dmg,i.dtype,r);let l=c=>{c.alive&&(c.heatMax=Math.max(c.heatMax||0,i.stacks),c.heat=Math.min(c.heatMax,(c.heat||0)+1),c.heatT=4,c.heatDps=Math.max(c.heatDps||0,i.heat))};l(o),i.spread&&this.ghosts.filter(c=>c!==o&&c.alive&&(c.x-o.x)**2+(c.y-o.y)**2<1.44).slice(0,i.spread).forEach(l),this.events.push({t:"shot",tower:t,to:{x:o.x,y:o.y},g:o})}else if(s.kind==="cone"){let o=this.sortFor(t,a)[0],l=o.x-t.x,c=o.y-t.y,u=Math.hypot(l,c)||1,p=l/u,d=c/u,m=a.filter(h=>{let v=h.x-t.x,f=h.y-t.y,g=Math.hypot(v,f);return g<.35||(v*p+f*d)/g>=i.cone});t.aim=o;for(let h of m)if(this.hurt(h,i.dmg,i.dtype,r),i.spark&&h.alive&&(h.sparkT=2,h.sparkDps=Math.max(h.sparkDps||0,i.spark)),i.jump){let v=this.ghosts.filter(f=>f!==h&&f.alive&&f.visible&&!m.includes(f)&&(f.x-h.x)**2+(f.y-h.y)**2<1.7).sort((f,g)=>(f.x-h.x)**2+(f.y-h.y)**2-((g.x-h.x)**2+(g.y-h.y)**2))[0];v&&(this.hurt(v,i.dmg*i.jump,i.dtype,r),this.events.push({t:"chain",tower:t,from:{x:h.x,y:h.y},to:{x:v.x,y:v.y},first:!1}))}this.events.push({t:"cone",tower:t,dir:Math.atan2(d,p),range:i.range,cone:i.cone})}else if(s.kind==="charge"){let o=this.sortFor(t,a).slice(0,i.targets);t.aim=o[0];for(let l of o)this.hurt(l,i.dmg,i.dtype,r),l.alive&&Le[l.type].slowRes!==1&&(l.stun=Math.max(l.stun,i.stunAll)),this.events.push({t:"chain",tower:t,from:{x:t.x,y:t.y},to:{x:l.x,y:l.y},first:l===o[0]});this.events.push({t:"ring",tower:t,range:i.range})}else{let o=this.sortFor(t,a).slice(0,i.targets);t.aim=o[0];for(let l of o)this.hurt(l,i.dmg,i.dtype,r),i.burn&&l.alive&&(l.burn=3,l.burnDps=Math.max(l.burnDps,i.burn)),this.events.push({t:"shot",tower:t,to:{x:l.x,y:l.y},g:l})}}for(let t of this.ghosts){if(!t.alive)continue;let i=Le[t.type];if(t.burn>0){if(t.burn-=e,this.hurt(t,t.burnDps*e,"licht",{dot:!0}),!t.alive)continue;t.burn<=0&&(t.burnDps=0)}if(t.heatT>0){if(t.heatT-=e,this.hurt(t,t.heat*t.heatDps*e,"waerme",{dot:!0}),!t.alive)continue;t.heatT<=0&&(t.heat=0,t.heatDps=0)}if(t.sparkT>0){if(t.sparkT-=e,this.hurt(t,t.sparkDps*e,"funken",{dot:!0}),!t.alive)continue;t.sparkT<=0&&(t.sparkDps=0)}if(t.glueT>0&&(t.glueT-=e),t.sleepImm>0&&(t.sleepImm-=e),i.heal&&(t.healCd=(t.healCd||0)-e,t.healCd<=0)){t.healCd=1;for(let s of this.ghosts)s!==t&&s.alive&&!Le[s.type].boss&&(s.x-t.x)**2+(s.y-t.y)**2<2.25&&(s.hp=Math.min(s.max,s.hp+s.max*i.heal));this.events.push({t:"heal",g:t})}if(i.summon){let s=t.hp/t.max,a=i.summonAt||[.5,.25];if(t.summoned<a.length&&s<a[t.summoned]){t.summoned++;let r=t.hpMul/(.7+this.night*.08)*1.1*(i.summonAt?1/2.6:1),o=i.summonAt?8:5;for(let l=0;l<o;l++)this.spawnGhost(l<3?"gruebel":"fluester",r,{route:t.route,d:Math.max(0,t.d-.5-l*.3)},t.extra);this.events.push({t:"summon",g:t})}}if(t.stun>0){t.stun-=e;continue}if(t.d+=t.speed*this.speedMul(t)*e,t.d>=t.route.tiles.length-1){t.alive=!1;let s=i.harm;if(i.gold){this.events.push({t:"goldGone",g:t});continue}this.ruhe=Math.max(0,this.ruhe-s),this.prog.push(1),this.stats.leaked++,(this.leakTypes||(this.leakTypes={}))[t.type]=(this.leakTypes[t.type]||0)+1,this.events.push({t:"leak",g:t,harm:s});continue}this.place(t),this.mines.length&&!i.flies&&this.checkMines(t)}if(this.ghosts=this.ghosts.filter(t=>t.alive),this.ruhe<=0){this.state="lost";return}!this.queue.length&&!this.ghosts.length&&(this.mut+=su(this.wave),this.phones=[],this.phonePlan=[],this.light.t=0,this.waveMods={slow:0,dmg:0},this.adapt(),this.preview=this.wave<this.waves?this.makeWave(this.wave+1):null,this.preview&&this.extraShadows&&Ap(this.preview,this.extraShadows,this.scale),this.wave>=this.waves?this.state="won":(this.state="build",this.rollOffer()),this.events.push({t:"waveEnd",wave:this.wave}))}}speedMul(e){let t=1-e.slow;if(e.glueT>0&&(t*=.5),this.light.t>0&&(t*=.5),this.weather==="regen"&&(t*=.92),this.waveMods.slow&&(t*=1-this.waveMods.slow),e.bf){let i=this.diff.buff;e.bf.msg>0&&(t*=1+.4*i),e.bf.alarm>0&&(t*=1+.25*i)}return t}pathTilesNear(e,t){let i=[],s=this.level,a=Math.ceil(t);for(let r=e.y-a;r<=e.y+a;r++)for(let o=e.x-a;o<=e.x+a;o++){if((o-e.x)**2+(r-e.y)**2>t*t)continue;this.tileAt(o,r)===Cp&&i.push([o,r])}return i}checkMines(e){for(let t=0;t<this.mines.length;t++){let i=this.mines[t];if((e.x-i.x)**2+(e.y-i.y)**2>.2)continue;let[s,a]=i.owner.split(",").map(Number),r=this.towerAt(s,a);if(this.mines.splice(t,1),!r)return;let o=this.stats_(r);for(let l of this.ghosts)!l.alive||Le[l.type].flies||(l.x-i.x)**2+(l.y-i.y)**2>o.blast*o.blast||(this.hurt(l,o.dmg,o.dtype,{}),o.glue&&l.alive&&(l.glueT=o.glue,l.glueMark=.2));this.events.push({t:"boom",tower:r,m:i,blast:o.blast,glue:!!o.glue});return}}dronePos(e,t){let i=[],s=(this.waveTime||0)*1.6*t.spin+e.id;for(let a=0;a<t.drones;a++){let r=s+a*Math.PI*2/t.drones;i.push({x:e.x+Math.cos(r)*t.orbit,y:e.y+Math.sin(r)*t.orbit})}return i}clearSight(e,t){let i=t.x-e.x,s=t.y-e.y,a=Math.ceil(Math.hypot(i,s)*4);for(let r=1;r<a;r++){let o=Math.round(e.x+i*r/a),l=Math.round(e.y+s*r/a);if((o!==e.x||l!==e.y)&&this.tileAt(o,l)===ci)return!1}return!0}sightShare(e,t,i=0){let s=0,a=0;for(let r of this.level.routes)for(let[o,l]of r.tiles)(o-e)**2+(l-t)**2<i*i||(s++,this.clearSight({x:e,y:t},{x:o,y:l})&&a++);return s?a/s:0}flyRoute(e){var t;return(t=this.flyRoutes||(this.flyRoutes=[]))[e]||(t[e]=(()=>{let[i,s]=this.level.spawns[e],[a,r]=this.level.goal,o=Math.max(2,Math.ceil(Math.hypot(a-i,r-s)*2)),l=[];for(let c=0;c<=o;c++)l.push([i+(a-i)*c/o,s+(r-s)*c/o]);return{spawn:e,tiles:l,len:l.length,fly:!0}})()),this.flyRoutes[e]}adapt(){if(!this.prog.length)return;let e=this.prog.reduce((i,s)=>i+s,0)/this.prog.length;if(this.lastProg=e,!this.diff.adapt)return;let t=Math.max(-Na.step,Math.min(Na.step,(Na.target-e)*Na.gain));this.diff.noDown&&(t=Math.max(0,t)),this.scale=Math.min(this.diff.max,Math.max(Na.min,this.scale+t))}makeWave(e){return Ub(this.night,e,this.r,this.scale,this.diff.count,this.isLocked("tagebuch")?["verdraengt"]:[],this.themes)}pickPhone(e){let t=Object.entries(Gt).filter(([r,o])=>this.night>=o.from&&!(r==="feed"&&this.isLocked("tagebuch"))),i=(this.wave-1)/Math.max(1,this.waves-1),s=t.map(([r,o],l)=>o.w*(1+i*l*.5)),a=e()*s.reduce((r,o)=>r+o,0);for(let r=0;r<t.length;r++)if(a-=s[r],a<=0)return t[r][0];return t[t.length-1][0]}stepPhones(e){for(let t of this.phones){let i=Gt[t.kind];if(t.cd-=e,t.cd>0)continue;t.cd=i.every;let s=this.ghosts.filter(a=>a.alive&&(i.global||(t.x-a.x)**2+(t.y-a.y)**2<ka*ka));for(let a of s)this.buff(a,t.kind);this.events.push({t:"ping",p:t,n:s.length})}for(let t of this.ghosts)if(t.bf)for(let i in t.bf)t.bf[i]<=0||(t.bf[i]-=e,t.bf[i]<=0&&(t.bf[i]=0,i==="call"&&(t.tsh=0)))}buff(e,t){let i=Gt[t],s=e.bf||(e.bf={}),a=this.diff;s[t]=a.perm?1/0:Math.max(s[t]||0,i.dur*a.dur*(Le[e.type].boss?.5:1)),t==="call"&&(e.tshMax=Math.round(e.max*.3*a.buff),e.tsh=Math.max(e.tsh||0,e.tshMax)),t==="news"&&(e.hp=Math.min(e.max,e.hp+e.max*.2*a.buff))}activeBuffs(){let e={};for(let t of this.ghosts)if(t.alive&&t.bf){for(let i in t.bf)if(t.bf[i]>0){let s=e[i]||(e[i]={n:0,t:0});s.n++,s.t=Math.max(s.t,t.bf[i])}}return e}placePhone(e="msg"){let t=this.level,i=this.phoneR||Math.random,s=[];for(let o of t.routes)for(let[l,c]of o.tiles.slice(2,-2))for(let[u,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=l+u,m=c+p;this.tileAt(d,m)===ji&&!this.occupied.has(d+","+m)&&!this.phoneAt(d,m)&&s.push([d,m])}if(!s.length)return null;let[a,r]=s[Math.floor(i()*s.length)];return{x:a,y:r,id:this.nextId++,kind:e,cd:1.5}}};var di=null,Fa=null,sc=!1;try{sc=localStorage.getItem("nachtlicht-mute")==="1"}catch{}var Np={};function zb(){if(!di){let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;di=new n,Fa=di.createGain(),Fa.gain.value=.25,Fa.connect(di.destination)}return di.state==="suspended"&&di.resume(),di}function Je(n,e,{type:t="sine",vol:i=.3,slide:s=0,delay:a=0}={}){let r=zb();if(!r)return;let o=r.currentTime+a,l=r.createOscillator(),c=r.createGain();l.type=t,l.frequency.setValueAtTime(n,o),s&&l.frequency.exponentialRampToValueAtTime(Math.max(30,n*s),o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(Fa),l.start(o),l.stop(o+e+.02)}var Gb={shot:()=>Je(880+Math.random()*120,.06,{type:"triangle",vol:.05}),beam:()=>Je(1300,.18,{type:"sawtooth",vol:.04,slide:.5}),chain:()=>Je(1600+Math.random()*300,.08,{type:"square",vol:.025}),pop:()=>Je(520+Math.random()*200,.16,{vol:.08,slide:2.2}),leak:()=>{Je(110,.5,{type:"sawtooth",vol:.12,slide:.6}),Je(70,.35,{vol:.2,delay:.05})},build:()=>{Je(440,.08,{type:"triangle",vol:.1}),Je(660,.12,{type:"triangle",vol:.1,delay:.06})},sell:()=>Je(660,.18,{type:"triangle",vol:.08,slide:.5}),no:()=>Je(160,.12,{type:"square",vol:.05}),start:()=>{Je(220,.5,{vol:.08,slide:1.5})},wave:()=>[523,659,784].forEach((n,e)=>Je(n,.25,{type:"triangle",vol:.07,delay:e*.09})),boss:()=>{Je(55,1.4,{type:"sawtooth",vol:.12,slide:.8}),Je(58,1.4,{type:"sawtooth",vol:.1,slide:.8})},win:()=>[392,523,659,784,1046].forEach((n,e)=>Je(n,.5,{type:"triangle",vol:.08,delay:e*.12})),phone:()=>{Je(1320,.07,{type:"square",vol:.04}),Je(1320,.07,{type:"square",vol:.04,delay:.12})},ping:()=>{Je(1760,.05,{type:"sine",vol:.035}),Je(2200,.06,{type:"sine",vol:.03,delay:.07})},alarm:()=>{for(let n=0;n<4;n++)Je(n%2?1046:1318,.09,{type:"square",vol:.035,delay:n*.11})},phoneOff:()=>Je(500,.08,{type:"triangle",vol:.06,slide:.6}),light:()=>{Je(1800,.03,{type:"square",vol:.06}),Je(260,.6,{vol:.08,slide:1.4,delay:.03})},gold:()=>[784,988,1175,1568].forEach((n,e)=>Je(n,.18,{type:"triangle",vol:.07,delay:e*.05})),heart:()=>{Je(60,.12,{vol:.25,slide:.7}),Je(55,.12,{vol:.18,slide:.7,delay:.18})},thunder:()=>{Je(45,1.6,{type:"sawtooth",vol:.06,slide:.6}),Je(70,.9,{type:"square",vol:.03,slide:.5,delay:.1})},charm:()=>[659,784,1046].forEach((n,e)=>Je(n,.3,{type:"sine",vol:.08,delay:e*.08})),ach:()=>[523,784,1046,1318].forEach((n,e)=>Je(n,.22,{type:"triangle",vol:.07,delay:e*.07})),clear:()=>Je(300,.2,{type:"triangle",vol:.08,slide:1.8}),lullaby:()=>[784,659,587,523].forEach((n,e)=>Je(n,.22,{type:"sine",vol:.05,delay:e*.13})),ring:()=>{for(let n=0;n<6;n++)Je(n%2?2093:2349,.05,{type:"square",vol:.025,delay:n*.05})},boom:()=>{Je(90+Math.random()*30,.25,{type:"sawtooth",vol:.07,slide:.4}),Je(400,.08,{vol:.05,slide:.3})},blub:()=>Je(240+Math.random()*60,.12,{vol:.05,slide:1.8}),catch:()=>[523,698,880].forEach((n,e)=>Je(n,.2,{type:"sine",vol:.06,delay:e*.06})),star:()=>Je(2600,.3,{type:"sine",vol:.04,slide:.3}),buzz:()=>Je(180+Math.random()*40,.08,{type:"sawtooth",vol:.02}),lose:()=>[300,240,190,150].forEach((n,e)=>Je(n,.45,{type:"sawtooth",vol:.06,delay:e*.18}))};function Oe(n){if(sc)return;let e=performance.now();if(!(e-(Np[n]||0)<45)){Np[n]=e;try{Gb[n]?.()}catch{}}}function Up(n){sc=n;try{localStorage.setItem("nachtlicht-mute",n?"1":"0")}catch{}}var au=()=>sc,Hs=null,kp=!1;function ru(n){n===kp||!di||(kp=n,Hs||(Hs=di.createBiquadFilter(),Hs.type="lowpass",Hs.frequency.value=2e4,Fa.disconnect(),Fa.connect(Hs),Hs.connect(di.destination)),Hs.frequency.setTargetAtTime(n?900:2e4,di.currentTime,.4))}var Gr={de:"Deutsch",en:"English",es:"Espa\xF1ol",fr:"Fran\xE7ais"},Hb={de:"de-DE",en:"en-US",es:"es-ES",fr:"fr-FR"};function Fp(){let n=typeof navigator<"u"&&(navigator.languages||[navigator.language])||[];for(let e of n){let t=String(e||"").slice(0,2).toLowerCase();if(Gr[t])return t}return"de"}var Bp={de:{sNight:"Nacht",sWave:"Welle",sRuhe:"Ruhe",sMut:"Mut",locked:"gesperrt",nightMods:"Preise der Lichter heute Nacht:",ghostMods:"Geister heute Nacht:",fSight:"Sieht vom Weg",allGhosts:"Alle",gHp:"Leben",gSpeed:"Tempo",gArmor:"Panzer",gPrice:"Preis",gDmgLess:"nehmen {p} % weniger Schaden",gDmgMore:"nehmen {p} % mehr Schaden",ghostModsBanner:"Die Geister haben heute eigene St\xE4rken und Schw\xE4chen, siehe oben links.",lockedTip:"{name} ist heute Nacht gesperrt.",tileGood:"Buff",tileBad:"Debuff",tileTip:"Besonderes Feld \xB7 {k} ({r}): {v} {s} f\xFCr das Licht hier.",tileHere:"{v} {s} auf diesem Feld.",tilesBanner:"{n} besondere Felder leuchten heute Nacht.",towerUpBanner:"{name} kostet heute {p} % mehr.",towerDownBanner:"{name} kostet heute {p} % weniger.",towerLockBanner:"{name} ist heute gesperrt.",sWege:"Wege",sRoom:"Zimmer",tRuhe:"Kommt ein Geist bis zum Bett, verlierst du Ruhe. Bei 0: Panikattacke.",tMut:"Mut bekommst du f\xFCr jeden aufgel\xF6sten Geist und jede geschaffte Welle.",tWege:"Wie viele verschiedene Wege zum Bett f\xFChren",tRoom:"Kennung dieses Zimmers. Bleibt gleich, bis die Nacht geschafft ist, auch nach Neuladen.",autoLong:"automatisch",autoShort:"Auto",tAuto:"Automatisch: Die n\xE4chste Welle startet nach 4 s von selbst. Der Ring zeigt, wann.",info:"Beschreibungen",tInfo:"Beschreibungen unter den Lichtern ein- und ausblenden (I)",pause:"Pause",resume:"Weiter",speed:"Tempo \xD7{s}",gfxFull:"Grafik: voll",gfxLow:"Grafik: einfach",tGfx:"Einfache Grafik: ohne Schatten, weniger Effekte, l\xE4uft fl\xFCssiger auf schwachen Ger\xE4ten",gfxHint:"Ruckelt es? Im \u2699-Men\xFC gibt es eine einfache Grafik, die fl\xFCssiger l\xE4uft.",soundOn:"Ton an",soundOff:"Ton aus",tPlay:"Spielen",tMore:"Mehr",tHow:"So geht\u2019s",newRunT:"Neuer Durchlauf",subCont:({d:n,c:e})=>`Dein Durchlauf \xB7 ${n}${e?` \xB7 ${e} Talisman${e>1?"e":""}`:""}`,subNew:"Ab Nacht 1, Schwierigkeit w\xE4hlen",subNewWarn:"Ab Nacht 1, ersetzt deinen jetzigen Durchlauf",subDaily:"{d} \xB7 ein Zimmer f\xFCr alle, eigene Bestenliste",themeLbl:"Thema",theme_dunkel:"Dunkle Ecken",theme_karussell:"Gedankenkarussell",theme_sturm:"Sorgensturm",goodVs:"gut dagegen",badVs:"wirkt kaum",badVsMild:"wirkt etwas schw\xE4cher",newGhosts:"Neu in dieser Nacht",newGhostsGo:"Verstanden",tRecGood:"Heute Nacht empfohlen",tRecBad:"Heute Nacht schwach",weakTonight:"schwach heute Nacht",introOn:"Geister-\xDCbersicht zum Nachtstart: an",introOff:"Geister-\xDCbersicht zum Nachtstart: aus",ovNote:"Neue Geister kommen Welle f\xFCr Welle dazu. Fahr sp\xE4ter \xFCber einen Geist in der Wellenliste, um diese Karte wiederzusehen.",phoneTap:"Antippen schaltet es stumm.",invisT:"Ein unsichtbarer Geist war am Bett",invisText:"Manche Geister sind unsichtbar, deine Lichter k\xF6nnen sie dann nicht treffen. Stell ein {t} an den Weg: Es deckt Geister in seiner N\xE4he auf, dann k\xF6nnen alle Lichter sie treffen. Der Lichtschalter macht sie kurz f\xFCr alle sichtbar.",news:"Neuigkeiten",tipsReset:"Tipps nochmal zeigen",tipsDone:"Tipps kommen wieder",tut_build:"Benutze deinen Mut, um Lichter zu kaufen, und stell sie an den Weg, damit die Geister nicht bis zu deinem Bett kommen.",tut_start:"Gut! Stell noch mehr Lichter, wenn du magst. Bist du bereit, starte die erste Welle.",tut_upgrade:"Geschafft! Klick ein Licht an, um es mit Mut aufzuwerten. Ab Stufe III w\xE4hlst du einen von zwei Wegen. Mit \u201EAuto\u201C starten die Wellen von selbst.",tut_leak:"Ein Geist hat dein Bett erreicht und dich Ruhe gekostet. Ist deine Ruhe aufgebraucht, kommt die Panikattacke.",tutOk:"Verstanden",startWave:"Welle {n} starten",waveRunning:"Welle l\xE4uft \u2026",waveLeft:"Diese Welle noch:",nextWave:"N\xE4chste Welle:",lastWaveDone:"Letzte Welle geschafft, gleich ist Morgen.",invisible:"(unsichtbar)",resLbl:"Schaden",tVer:"Live-Version",local:"(lokal)",updTitle:"Neue Version da",updText:"Es gibt eine neuere Version von Nachtlicht. Neu laden? Dein Spielstand bleibt erhalten, es geht mit der n\xE4chsten Welle weiter.",updLater:"Sp\xE4ter",updNow:"Neu laden",lang:"Sprache",bossBig:"Der gro\xDFe Albtraum ist da. Halt durch bis zum Morgen.",boss:"Ein Albtraum kommt.",newGhost:"Neu: {name}. {info}",summon:"Der Albtraum ruft Verst\xE4rkung.",waveDone:"Welle {w} geschafft \xB7 +{b} Mut",whisperBig:"Du warst nie gut genug. Du wirst es nie sein.",whisperBoss:"Was, wenn es nie aufh\xF6rt?",tapAgain:"Nochmal tippen zum Bauen.",cantBuild:"Hier kann man nicht bauen.",tapNext:"{name}: Tippe auf das n\xE4chste Feld.",tapFree:"Tippe auf ein freies Feld.",noMut:"Nicht genug Mut.",wege:({n,sp:e})=>n===1?"Ein Weg f\xFChrt zu deinem Bett.":`${n} Wege f\xFChren zu deinem Bett${e>1?`, aus ${e} Schr\xE4nken`:""}. Du musst entscheiden, was du sch\xFCtzt.`,lastNight:"Die letzte Nacht. {wege} Am Ende wartet der gro\xDFe Albtraum.",nightBanner:({n,endless:e,wege:t})=>`Nacht ${n}${e?" (endlos)":""} \xB7 ${t}`,tFirst:"Vorderster",tLast:"Hinterster",tStrong:"St\xE4rkster",close:"Schlie\xDFen",level:"Stufe",path:"Pfad",pathHint:"Ab Stufe III w\xE4hlst du einen Pfad. Das gilt bis zum Verkaufen.",fDtype:"Schadensart",fDmg:"Schaden",fRate:"pro Sekunde",fRange:"Reichweite",fSlow:"Bremst",fChain:"Spr\xFCnge",fRamp:"Aufladen bis",fJump:"Funke springt",fSpark:"Spr\xFChen/s",fStun:"Bet\xE4ubt",fSplash:"Schaden daneben",fExecute:"L\xF6st auf unter",fShield:"Gegen Schilde",fBoss:"Gegen Bosse",fPierce:"Trifft alle in Linie",yes:"ja",no:"nein",fSleep:"Schlaf",fEvery:"Alle",fHeat:"Glut/s",fStacks:"Max. Gluten",fSpread:"Gluten daneben",fMines:"Blasen",fBlast:"Explosion",fGlue:"Kleben",fStar:"Sternschnuppe",fBuffDmg:"Schaden daneben",fBuffRate:"Tempo daneben",fCharges:"F\xE4nge/Welle",fHeal:"Ruhe je Fang",fDrones:"Drohnen",fTargets:"Ziele",fBurn:"Brennen/s",fMark:"Mehr Schaden",fPause:"Anhalten",aim:"Ziel:",upgrade:"Verbessern",maxLevel:"H\xF6chste Stufe",sell:"Verkaufen",intro:"Es ist sp\xE4t, und du kannst nicht schlafen. Aus dem Schrank kriechen Gr\xFCbelgeister, Zweifel und Schatten und wollen zu deinem Bett. Stell Lichter auf, atme ruhig und halt sie auf, bis es Morgen wird.",introNote:"F\xFCnfzehn N\xE4chte bis zum Morgen, danach geht es auf Wunsch endlos weiter. Jede Nacht ist ein neues, zuf\xE4lliges Zimmer. Sp\xE4ter gibt es \xF6fter mehrere Wege zum Bett: Dann reicht dein Mut nicht f\xFCr alles, und du musst w\xE4hlen.",hBuild:"<b>Bauen:</b> Licht unten w\xE4hlen (oder 1\u20136), dann auf ein freies Feld klicken. Mit Umschalt mehrere bauen.",hTower:"<b>Licht anklicken:</b> verbessern (U), verkaufen (V), Ziel w\xE4hlen. Ab Stufe III w\xE4hlst du einen von zwei Pfaden.",hDtypes:"<b>Schadensarten:</b> Licht, Funken, W\xE4rme. Manche Geister halten eine Art besser aus.",hDtypesTouch:"Tippe auf die Geister in der Vorschau oben.",hDtypesMouse:"Fahr \xFCber die Geister in der Vorschau oben links.",hMobile:"<b>Handy:</b> Licht unten w\xE4hlen, Feld antippen (zeigt die Reichweite), nochmal tippen baut. Ein Finger dreht, zwei Finger zoomen und schieben.",hCamera:"<b>Kamera:</b> ziehen dreht, Mausrad zoomt, rechte Taste schiebt.",hKeys:"<b>Leertaste</b> pausiert, <b>Enter</b> startet die n\xE4chste Welle, <b>F</b> \xE4ndert das Tempo, <b>I</b> blendet die Beschreibungen ein und aus.",cont:({n,w:e})=>`Weiter bei Nacht ${n}${e?`, Welle ${e}`:""}`,newRun:"Nacht 1 beginnen",board:"Bestenliste",best:"L\xE4ngste \xFCberstandene Nacht: {n}",bestDone:" \xB7 Du hast den Morgen schon einmal erreicht.",boardNote:"Sortiert nach \xFCberstandenen N\xE4chten, dann Welle, dann wenig verlorener Ruhe. \u2600 = den Morgen erreicht.",lbLabel:"In die Bestenliste eintragen:",lbPh:"Dein Name",lbSend:"Eintragen",lbNeedName:"Gib einen Namen ein.",lbSending:"Wird eingetragen \u2026",lbDone:"Eingetragen.",lbLoading:"Bestenliste wird geladen \u2026",lbEmpty:"Noch niemand eingetragen.",cName:"Name",cDiff:"Stufe",diffTitle:"Schwierigkeit",diffNote:"Eine andere Stufe startet einen neuen Durchlauf ab Nacht 1. Zur\xFCck \xE4ndert nichts.",menuDiff:"Schwierigkeit: {d}",cNights:"N\xE4chte",cWave:"Welle",cLeaked:"Ruhe verloren",morning:"Den Morgen erreicht",back:"Zur\xFCck",lbUnreachable:"Bestenliste nicht erreichbar",lbWait:"Bitte kurz warten.",lbFailed:"Eintragen hat nicht geklappt.",mTitle:"Morgen.",mText1:"Die Sonne kommt durchs Fenster. Die Geister sind nicht f\xFCr immer weg, das sind sie nie. Aber du wei\xDFt jetzt, wie man das Licht anl\xE4sst.",mText2:"F\xFCnfzehn N\xE4chte. {k} Geister aufgel\xF6st, {l} kamen bis zum Bett, und du bist trotzdem aufgestanden.",mNote:"Du kannst hier aufh\xF6ren. Oder weiter wach bleiben: Ab jetzt wird jede Nacht ein bisschen dunkler, ohne Ende.",endless:"Endlos weiterspielen",restart:"Von vorn",menu:"Men\xFC",wTitle:"Die Nacht ist vorbei.",wText:({k:n,l:e})=>`Drau\xDFen wird es hell. ${n} Geister hast du aufgel\xF6st${e?`, ${e} sind bis zum Bett gekommen`:", keiner kam bis zum Bett"}.`,wCarry:"Du nimmst <b>{b} Mut</b> in die n\xE4chste Nacht mit. Sie wird dunkler.",wLast:"Die n\xE4chste Nacht ist die letzte.",nightBtn:"Nacht {n}",lTitle:"Panikattacke.",lText:"Zu viele Gedanken auf einmal. Du hast Nacht {n} bis Welle {w} durchgehalten und {k} Geister aufgel\xF6st.",lNote:"Das ist okay. Atme. Versuch es nochmal im gleichen Zimmer, oder fang von vorn an.",retry:"Nacht {n} nochmal",settings:"Men\xFC",shop:"Lichter",tShop:"Kaufmen\xFC auf- und zuklappen",catHelp:"Hilfe",descShort:"Texte",bpBtn:"\u23F8 beim Bauen",tBp:"Spiel pausiert, solange du baust",bpNote:"Solange das Fach offen ist oder du ein Licht setzt, pausiert das Spiel. Mit \u201E\u23F8 beim Bauen\u201C schaltest du das jederzeit ab.",bpKeep:"Passt so",bpOff:"Nicht pausieren",infoList:"Welle & Nacht",tInfoList:"Was noch kommt, Buffs und Preise dieser Nacht ein- und ausblenden",tInfoPin:"Anheften: Liste bleibt immer sichtbar",sWeather:"Wetter",sCharms:"Talismane",light:"Licht",tLight:"Lichtschalter: einmal pro Nacht ab Welle 3. 5 s lang sind alle Geister halb so schnell und sichtbar (L).",lightOn:"Licht an!",lightLater:"Der Lichtschalter geht ab Welle 3, einmal pro Nacht.",tonight:"heute Nacht",weatherNote:"Das Wetter wechselt jede Nacht zuf\xE4llig. Die erste Nacht ist immer klar.",phonePaused:"In der Pause geht das nicht.",phoneMsg:"Ein Handy leuchtet auf und gibt Geistern in der N\xE4he Buffs. Antippen schaltet es stumm.",buffsLbl:"Buffs:",scaleTip:"Geisterzahl passt sich an: Je weniger weit die Geister kommen, desto mehr kommen in der n\xE4chsten Welle. Zus\xE4tzliche Geister geben keinen Mut.",scaleLast:"Letzte Welle kamen sie im Schnitt {p} % weit.",k_socken:"Dreckige Socken",k_waesche:"Kleiderhaufen",k_decke:"Bettw\xE4sche",k_korb:"W\xE4schekorb",k_buecher:"B\xFCcherstapel",k_schuhe:"Schuhe",clutterDesc:"Hier kann man nicht bauen. R\xE4um auf, dann ist das Feld frei.",clearBtn:"Wegr\xE4umen",offerAuto:"Ohne Antwort startet die Welle in {s} s.",quit:"Beenden",restartNight:"Nacht neu starten",restartDaily:"Zimmer neu starten",sure:"Wirklich? Nochmal klicken",toRun:"Zum normalen Durchlauf",saveCode:"Spielstand-Code",codeInfo:"Mit diesem Code l\xE4dst du deinen Spielstand in einem anderen Browser. Er bleibt immer gleich und wird nach jeder \xC4nderung automatisch gesichert. Wer den Code kennt, kann den Spielstand laden.",codeSynced:"Zuletzt gesichert: {t}",codeSaving:"Wird gesichert \u2026",copy:"Kopieren",copied:"Kopiert",codeLoadLbl:"Code aus einem anderen Browser laden:",loadBtn:"Laden",codeBad:"Der Code hat 8 Zeichen.",codeWarn:"Der Spielstand in diesem Browser wird ersetzt.",codeNone:"Zu diesem Code gibt es keinen Spielstand.",offerTitle:"Zwischendurch",take:"Annehmen",skip:"Lieber nicht",weatherBanner:"{name}: {info}",charmTitle:"Such dir einen Talisman aus",charmEff:"wirkt {e}\xD7",charmNote:"Talismane gelten bis zum Ende dieses Durchlaufs und lassen sich stapeln. Jeder weitere gleiche wirkt nur halb so stark, und was du schon hast, kommt seltener. Du kannst bis zum Start der n\xE4chsten Nacht umw\xE4hlen.",charmNone:"Noch keine Talismane.",charmPicked:"Mitgenommen: {name}",daily:"T\xE4gliches Zimmer",dailyNote:"Ein Zimmer pro Tag, f\xFCr alle gleich: Nacht {n} ohne Mitgebrachtes. Pro Name z\xE4hlt dein bester Versuch.",dailyBanner:"T\xE4gliches Zimmer {day} \xB7 {wege}",dailyWon:"Zimmer geschafft!",dailyLost:"Vorbei.",dailyText:"Welle {w} von {n}, {r} Ruhe \xFCbrig, {k} Geister aufgel\xF6st.",dailyAgain:"Nochmal versuchen",dailyTomorrow:"Morgen gibt es ein neues Zimmer.",boardAll:"Gesamt",lbAllLvl:"Alle",liveTag:"live",liveTip:"Dieser Run l\xE4uft gerade, der Stand wird nach jeder Welle aktualisiert.",liveName:"Name f\xFCr die Bestenliste (optional): Dein Run steht dann live drin und wird nach jeder Welle aktualisiert.",boardToday:"Heute",cRuhe:"Ruhe",achTitle:"Errungenschaften",achUnlocked:"Errungenschaft: {name}",hNew:"<b>Nachts:</b> Lichtschalter (L) einmal pro Nacht, Kram anklicken zum Wegr\xE4umen, leuchtende Handys antippen. Zwischen den Wellen gibt es manchmal Angebote, nach jeder Nacht einen Talisman."},en:{sNight:"Night",sWave:"Wave",sRuhe:"Calm",sMut:"Courage",locked:"locked",nightMods:"Light prices tonight:",ghostMods:"Ghosts tonight:",fSight:"Path in sight",allGhosts:"All",gHp:"life",gSpeed:"speed",gArmor:"armor",gPrice:"price",gDmgLess:"take {p} % less damage",gDmgMore:"take {p} % more damage",ghostModsBanner:"Tonight the ghosts have their own strengths and weaknesses, see top left.",lockedTip:"{name} is locked tonight.",tileGood:"buff",tileBad:"debuff",tileTip:"Special tile \xB7 {k} ({r}): {v} {s} for the light here.",tileHere:"{v} {s} on this tile.",tilesBanner:"{n} special tiles glow tonight.",towerUpBanner:"{name} costs {p} % more tonight.",towerDownBanner:"{name} costs {p} % less tonight.",towerLockBanner:"{name} is locked tonight.",sWege:"Paths",sRoom:"Room",tRuhe:"When a ghost reaches your bed, you lose calm. At 0: panic attack.",tMut:"You earn courage for every ghost you dissolve and every wave you survive.",tWege:"How many different paths lead to the bed",tRoom:"ID of this room. Stays the same until you finish the night, even after reloading.",autoLong:"automatic",autoShort:"Auto",tAuto:"Automatic: the next wave starts by itself after 4 s. The ring shows when.",info:"Descriptions",tInfo:"Show or hide descriptions under the lights (I)",pause:"Pause",resume:"Resume",speed:"Speed \xD7{s}",gfxFull:"Graphics: full",gfxLow:"Graphics: simple",tGfx:"Simple graphics: no shadows, fewer effects, runs smoother on weak devices",gfxHint:"Choppy? The \u2699 menu has simple graphics that run smoother.",soundOn:"Sound on",soundOff:"Sound off",tPlay:"Play",tMore:"More",tHow:"How to play",newRunT:"New run",subCont:({d:n,c:e})=>`Your run \xB7 ${n}${e?` \xB7 ${e} charm${e>1?"s":""}`:""}`,subNew:"From night 1, pick a difficulty",subNewWarn:"From night 1, replaces your current run",subDaily:"{d} \xB7 one room for everyone, own leaderboard",themeLbl:"Theme",theme_dunkel:"Dark Corners",theme_karussell:"Thought Carousel",theme_sturm:"Worry Storm",goodVs:"good against it",badVs:"barely works",badVsMild:"works a bit less",newGhosts:"New tonight",newGhostsGo:"Got it",tRecGood:"Recommended tonight",tRecBad:"Weak tonight",weakTonight:"weak tonight",introOn:"Ghost overview at night start: on",introOff:"Ghost overview at night start: off",ovNote:"New ghosts join wave by wave. Later, hover a ghost in the wave list to see this card again.",phoneTap:"Tap it to silence it.",invisT:"An invisible ghost reached your bed",invisText:"Some ghosts are invisible, and your lights can\u2019t hit them. Place a {t} by the path: it reveals ghosts nearby so all lights can hit them. The light switch briefly makes them visible to everyone.",news:"What\u2019s new",tipsReset:"Show tips again",tipsDone:"Tips will show again",tut_build:"Use your courage to buy lights and place them along the path so the ghosts never reach your bed.",tut_start:"Nice! Place more lights if you like. When you are ready, start the first wave.",tut_upgrade:"Made it! Click a light to upgrade it with courage. From level III you pick one of two paths. With \u201CAuto\u201D waves start by themselves.",tut_leak:"A ghost reached your bed and cost you calm. When your calm runs out, the panic attack comes.",tutOk:"Got it",startWave:"Start wave {n}",waveRunning:"Wave running \u2026",waveLeft:"Left this wave:",nextWave:"Next wave:",lastWaveDone:"Last wave done, morning is almost here.",invisible:"(invisible)",resLbl:"Damage",tVer:"Live version",local:"(local)",updTitle:"New version available",updText:"There is a newer version of Nachtlicht. Reload? Your progress is kept and you continue with the next wave.",updLater:"Later",updNow:"Reload",lang:"Language",bossBig:"The Great Nightmare is here. Hold on until morning.",boss:"A nightmare is coming.",newGhost:"New: {name}. {info}",summon:"The nightmare calls for backup.",waveDone:"Wave {w} done \xB7 +{b} courage",whisperBig:"You were never good enough. You never will be.",whisperBoss:"What if it never stops?",tapAgain:"Tap again to build.",cantBuild:"You can\u2019t build here.",tapNext:"{name}: tap the next tile.",tapFree:"Tap a free tile.",noMut:"Not enough courage.",wege:({n,sp:e})=>n===1?"One path leads to your bed.":`${n} paths lead to your bed${e>1?`, from ${e} closets`:""}. You have to decide what to protect.`,lastNight:"The last night. {wege} The Great Nightmare waits at the end.",nightBanner:({n,endless:e,wege:t})=>`Night ${n}${e?" (endless)":""} \xB7 ${t}`,tFirst:"First",tLast:"Last",tStrong:"Strongest",close:"Close",level:"Level",path:"Path",pathHint:"From level III you pick a path. It stays until you sell.",fDtype:"Damage type",fDmg:"Damage",fRate:"per second",fRange:"Range",fSlow:"Slows",fChain:"Jumps",fRamp:"Charges up to",fJump:"Spark jumps",fSpark:"Sparkle/s",fStun:"Stun",fSplash:"Splash damage",fExecute:"Dissolves below",fShield:"Vs. shields",fBoss:"Vs. bosses",fPierce:"Hits whole line",yes:"yes",no:"no",fSleep:"Sleep",fEvery:"Every",fHeat:"Ember/s",fStacks:"Max embers",fSpread:"Embers nearby",fMines:"Bubbles",fBlast:"Blast",fGlue:"Sticky",fStar:"Shooting star",fBuffDmg:"Damage nearby",fBuffRate:"Speed nearby",fCharges:"Catches/wave",fHeal:"Calm per catch",fDrones:"Drones",fTargets:"Targets",fBurn:"Burn/s",fMark:"Extra damage",fPause:"Freeze",aim:"Target:",upgrade:"Upgrade",maxLevel:"Max level",sell:"Sell",intro:"It\u2019s late and you can\u2019t sleep. Brooding ghosts, doubts and shadows crawl out of the closet and head for your bed. Set up lights, breathe calmly and hold them off until morning.",introNote:"Fifteen nights until morning, then you can keep going endlessly if you like. Every night is a new, random room. Later there are more often several paths to the bed: your courage won\u2019t cover everything, and you have to choose.",hBuild:"<b>Build:</b> pick a light below (or 1\u20136), then click a free tile. Hold Shift to build several.",hTower:"<b>Click a light:</b> upgrade (U), sell (V), choose a target. From level III you pick one of two paths.",hDtypes:"<b>Damage types:</b> light, sparks, warmth. Some ghosts resist one type better.",hDtypesTouch:"Tap the ghosts in the preview at the top.",hDtypesMouse:"Hover the ghosts in the preview at the top left.",hMobile:"<b>Phone:</b> pick a light below, tap a tile (shows the range), tap again to build. One finger rotates, two fingers zoom and pan.",hCamera:"<b>Camera:</b> drag rotates, mouse wheel zooms, right button pans.",hKeys:"<b>Space</b> pauses, <b>Enter</b> starts the next wave, <b>F</b> changes speed, <b>I</b> shows or hides descriptions.",cont:({n,w:e})=>`Continue at night ${n}${e?`, wave ${e}`:""}`,newRun:"Begin night 1",board:"Leaderboard",best:"Longest night survived: {n}",bestDone:" \xB7 You have reached the morning before.",boardNote:"Sorted by nights survived, then wave, then least calm lost. \u2600 = reached the morning.",lbLabel:"Add to the leaderboard:",lbPh:"Your name",lbSend:"Submit",lbNeedName:"Enter a name.",lbSending:"Submitting \u2026",lbDone:"Submitted.",lbLoading:"Loading leaderboard \u2026",lbEmpty:"Nobody here yet.",cName:"Name",cDiff:"Level",diffTitle:"Difficulty",diffNote:"Picking a difficulty starts a new run from night 1. Back changes nothing.",menuDiff:"Difficulty: {d}",cNights:"Nights",cWave:"Wave",cLeaked:"Calm lost",morning:"Reached the morning",back:"Back",lbUnreachable:"Leaderboard unreachable",lbWait:"Please wait a moment.",lbFailed:"Submitting didn\u2019t work.",mTitle:"Morning.",mText1:"The sun comes through the window. The ghosts aren\u2019t gone forever, they never are. But now you know how to keep the light on.",mText2:"Fifteen nights. {k} ghosts dissolved, {l} reached the bed, and you got up anyway.",mNote:"You can stop here. Or stay awake: from now on every night gets a little darker, without end.",endless:"Keep playing endlessly",restart:"Start over",menu:"Menu",wTitle:"The night is over.",wText:({k:n,l:e})=>`It\u2019s getting light outside. You dissolved ${n} ghosts${e?`, ${e} made it to the bed`:", none made it to the bed"}.`,wCarry:"You take <b>{b} courage</b> into the next night. It will be darker.",wLast:"The next night is the last one.",nightBtn:"Night {n}",lTitle:"Panic attack.",lText:"Too many thoughts at once. You held out in night {n} until wave {w} and dissolved {k} ghosts.",lNote:"That\u2019s okay. Breathe. Try again in the same room, or start over.",retry:"Night {n} again",settings:"Menu",shop:"Lights",tShop:"Expand or collapse the shop",catHelp:"Support",descShort:"Texts",bpBtn:"\u23F8 while building",tBp:"The game pauses while you build",bpNote:"While this drawer is open or you are placing a light, the game pauses. Turn it off any time with \u201C\u23F8 while building\u201D.",bpKeep:"Fine",bpOff:"Don\u2019t pause",infoList:"Wave & night",tInfoList:"Show or hide what is coming, buffs and prices of this night",tInfoPin:"Pin: list always stays visible",sWeather:"Weather",sCharms:"Charms",light:"Light",tLight:"Light switch: once per night from wave 3. For 5 s all ghosts are half as fast and visible (L).",lightOn:"Lights on!",lightLater:"The light switch works from wave 3, once per night.",tonight:"tonight",weatherNote:"The weather changes randomly every night. The first night is always clear.",phonePaused:"Not while paused.",phoneMsg:"A phone lights up and buffs nearby ghosts. Tap it to silence it.",buffsLbl:"Buffs:",scaleTip:"The ghost count adapts: the less far ghosts get, the more come next wave. Extra ghosts give no courage.",scaleLast:"Last wave they got {p} % of the way on average.",k_socken:"Dirty socks",k_waesche:"Pile of clothes",k_decke:"Bedding",k_korb:"Laundry basket",k_buecher:"Stack of books",k_schuhe:"Shoes",clutterDesc:"You can\u2019t build here. Tidy up and the tile is free.",clearBtn:"Tidy up",offerAuto:"Without an answer the wave starts in {s} s.",quit:"Quit",restartNight:"Restart night",restartDaily:"Restart room",sure:"Sure? Click again",toRun:"Back to the regular run",saveCode:"Save code",codeInfo:"Use this code to load your progress in another browser. It never changes and is saved automatically after every change. Anyone who knows the code can load the save.",codeSynced:"Last saved: {t}",codeSaving:"Saving \u2026",copy:"Copy",copied:"Copied",codeLoadLbl:"Load a code from another browser:",loadBtn:"Load",codeBad:"The code has 8 characters.",codeWarn:"The progress in this browser will be replaced.",codeNone:"There is no save for this code.",offerTitle:"Meanwhile",take:"Accept",skip:"Rather not",weatherBanner:"{name}: {info}",charmTitle:"Pick a charm",charmEff:"counts {e}\xD7",charmNote:"Charms last until the end of this run and stack. Each extra copy works only half as well, and charms you already have show up less often. You can change your pick until the next night starts.",charmNone:"No charms yet.",charmPicked:"Taken: {name}",daily:"Daily room",dailyNote:"One room per day, the same for everyone: night {n} with nothing carried over. Your best attempt per name counts.",dailyBanner:"Daily room {day} \xB7 {wege}",dailyWon:"Room cleared!",dailyLost:"It\u2019s over.",dailyText:"Wave {w} of {n}, {r} calm left, {k} ghosts dissolved.",dailyAgain:"Try again",dailyTomorrow:"There\u2019s a new room tomorrow.",boardAll:"All time",lbAllLvl:"All",liveTag:"live",liveTip:"This run is in progress; it updates after every wave.",liveName:"Name for the leaderboard (optional): your run shows up live and updates after every wave.",boardToday:"Today",cRuhe:"Calm",achTitle:"Achievements",achUnlocked:"Achievement: {name}",hNew:"<b>At night:</b> light switch (L) once per night, click clutter to tidy it up, tap glowing phones. Between waves there are sometimes offers, after each night a charm."},es:{sNight:"Noche",sWave:"Oleada",sRuhe:"Calma",sMut:"Valor",locked:"bloqueada",nightMods:"Precios de las luces esta noche:",ghostMods:"Fantasmas esta noche:",fSight:"Camino a la vista",allGhosts:"Todos",gHp:"vida",gSpeed:"velocidad",gArmor:"armadura",gPrice:"precio",gDmgLess:"reciben un {p} % menos de da\xF1o",gDmgMore:"reciben un {p} % m\xE1s de da\xF1o",ghostModsBanner:"Esta noche los fantasmas tienen sus propias fuerzas y debilidades, mira arriba a la izquierda.",lockedTip:"{name} est\xE1 bloqueada esta noche.",tileGood:"mejora",tileBad:"penalizaci\xF3n",tileTip:"Casilla especial \xB7 {k} ({r}): {v} {s} para la luz de aqu\xED.",tileHere:"{v} {s} en esta casilla.",tilesBanner:"{n} casillas especiales brillan esta noche.",towerUpBanner:"{name} cuesta un {p} % m\xE1s esta noche.",towerDownBanner:"{name} cuesta un {p} % menos esta noche.",towerLockBanner:"{name} est\xE1 bloqueada esta noche.",sWege:"Caminos",sRoom:"Cuarto",tRuhe:"Si un fantasma llega a tu cama, pierdes calma. Con 0: ataque de p\xE1nico.",tMut:"Ganas valor por cada fantasma que disuelves y cada oleada que superas.",tWege:"Cu\xE1ntos caminos distintos llevan a la cama",tRoom:"C\xF3digo de este cuarto. No cambia hasta que superes la noche, aunque recargues.",autoLong:"autom\xE1tico",autoShort:"Auto",tAuto:"Autom\xE1tico: la siguiente oleada empieza sola tras 4 s. El anillo muestra cu\xE1ndo.",info:"Descripciones",tInfo:"Mostrar u ocultar las descripciones de las luces (I)",pause:"Pausa",resume:"Seguir",speed:"Velocidad \xD7{s}",gfxFull:"Gr\xE1ficos: completos",gfxLow:"Gr\xE1ficos: simples",tGfx:"Gr\xE1ficos simples: sin sombras, menos efectos, va m\xE1s fluido en equipos lentos",gfxHint:"\xBFVa a tirones? En el men\xFA \u2699 hay gr\xE1ficos simples m\xE1s fluidos.",soundOn:"Sonido s\xED",soundOff:"Sonido no",tPlay:"Jugar",tMore:"M\xE1s",tHow:"C\xF3mo se juega",newRunT:"Nueva partida",subCont:({d:n,c:e})=>`Tu partida \xB7 ${n}${e?` \xB7 ${e} amuleto${e>1?"s":""}`:""}`,subNew:"Desde la noche 1, elige la dificultad",subNewWarn:"Desde la noche 1, sustituye tu partida actual",subDaily:"{d} \xB7 un cuarto para todos, clasificaci\xF3n propia",themeLbl:"Tema",theme_dunkel:"Rincones oscuros",theme_karussell:"Carrusel de ideas",theme_sturm:"Tormenta de preocupaciones",goodVs:"eficaz contra \xE9l",badVs:"apenas funciona",badVsMild:"funciona algo peor",newGhosts:"Nuevo esta noche",newGhostsGo:"Entendido",tRecGood:"Recomendado esta noche",tRecBad:"D\xE9bil esta noche",weakTonight:"d\xE9bil esta noche",introOn:"Resumen de fantasmas al empezar la noche: s\xED",introOff:"Resumen de fantasmas al empezar la noche: no",ovNote:"Los fantasmas nuevos llegan oleada a oleada. Luego pasa el rat\xF3n sobre un fantasma en la lista para volver a ver esta tarjeta.",phoneTap:"T\xF3calo para silenciarlo.",invisT:"Un fantasma invisible lleg\xF3 a tu cama",invisText:"Algunos fantasmas son invisibles y tus luces no pueden darles. Coloca un {t} junto al camino: descubre a los fantasmas cercanos para que todas las luces puedan darles. El interruptor los hace visibles un momento.",news:"Novedades",tipsReset:"Mostrar consejos otra vez",tipsDone:"Los consejos volver\xE1n",tut_build:"Usa tu valor para comprar luces y col\xF3calas junto al camino para que los fantasmas no lleguen a tu cama.",tut_start:"\xA1Bien! Coloca m\xE1s luces si quieres. Cuando est\xE9s listo, empieza la primera oleada.",tut_upgrade:"\xA1Lo lograste! Haz clic en una luz para mejorarla con valor. Desde el nivel III eliges uno de dos caminos. Con \xABAuto\xBB las oleadas empiezan solas.",tut_leak:"Un fantasma lleg\xF3 a tu cama y te cost\xF3 calma. Si se acaba la calma, llega el ataque de p\xE1nico.",tutOk:"Entendido",startWave:"Empezar oleada {n}",waveRunning:"Oleada en curso \u2026",waveLeft:"Quedan en esta oleada:",nextWave:"Siguiente oleada:",lastWaveDone:"\xDAltima oleada superada, ya casi amanece.",invisible:"(invisible)",resLbl:"Da\xF1o",tVer:"Versi\xF3n publicada",local:"(local)",updTitle:"Nueva versi\xF3n",updText:"Hay una versi\xF3n m\xE1s nueva de Nachtlicht. \xBFRecargar? Tu partida se guarda y sigues con la siguiente oleada.",updLater:"M\xE1s tarde",updNow:"Recargar",lang:"Idioma",bossBig:"La Gran Pesadilla est\xE1 aqu\xED. Aguanta hasta el amanecer.",boss:"Se acerca una pesadilla.",newGhost:"Nuevo: {name}. {info}",summon:"La pesadilla pide refuerzos.",waveDone:"Oleada {w} superada \xB7 +{b} de valor",whisperBig:"Nunca fuiste suficiente. Nunca lo ser\xE1s.",whisperBoss:"\xBFY si nunca termina?",tapAgain:"Toca otra vez para construir.",cantBuild:"Aqu\xED no se puede construir.",tapNext:"{name}: toca la siguiente casilla.",tapFree:"Toca una casilla libre.",noMut:"No tienes suficiente valor.",wege:({n,sp:e})=>n===1?"Un camino lleva a tu cama.":`${n} caminos llevan a tu cama${e>1?`, desde ${e} armarios`:""}. Tienes que decidir qu\xE9 proteges.`,lastNight:"La \xFAltima noche. {wege} Al final espera la Gran Pesadilla.",nightBanner:({n,endless:e,wege:t})=>`Noche ${n}${e?" (sin fin)":""} \xB7 ${t}`,tFirst:"Primero",tLast:"\xDAltimo",tStrong:"M\xE1s fuerte",close:"Cerrar",level:"Nivel",path:"Rama",pathHint:"Desde el nivel III eliges una rama. Se mantiene hasta que lo vendas.",fDtype:"Tipo de da\xF1o",fDmg:"Da\xF1o",fRate:"por segundo",fRange:"Alcance",fSlow:"Frena",fChain:"Saltos",fRamp:"Carga hasta",fJump:"Chispa salta",fSpark:"Chispas/s",fStun:"Aturde",fSplash:"Da\xF1o alrededor",fExecute:"Disuelve bajo",fShield:"Contra escudos",fBoss:"Contra jefes",fPierce:"Atraviesa la l\xEDnea",yes:"s\xED",no:"no",fSleep:"Sue\xF1o",fEvery:"Cada",fHeat:"Brasa/s",fStacks:"Brasas m\xE1x.",fSpread:"Brasas al lado",fMines:"Burbujas",fBlast:"Explosi\xF3n",fGlue:"Pegajoso",fStar:"Estrella fugaz",fBuffDmg:"Da\xF1o al lado",fBuffRate:"Ritmo al lado",fCharges:"Capturas/oleada",fHeal:"Calma por captura",fDrones:"Drones",fTargets:"Objetivos",fBurn:"Quemadura/s",fMark:"Da\xF1o extra",fPause:"Detener",aim:"Objetivo:",upgrade:"Mejorar",maxLevel:"Nivel m\xE1ximo",sell:"Vender",intro:"Es tarde y no puedes dormir. Del armario salen fantasmas rumiantes, dudas y sombras que quieren llegar a tu cama. Pon luces, respira con calma y detenlos hasta que amanezca.",introNote:"Quince noches hasta el amanecer; despu\xE9s, si quieres, sigues sin fin. Cada noche es un cuarto nuevo y aleatorio. M\xE1s adelante suele haber varios caminos a la cama: tu valor no alcanza para todo y tendr\xE1s que elegir.",hBuild:"<b>Construir:</b> elige una luz abajo (o 1\u20136) y haz clic en una casilla libre. Con May\xFAs construyes varias.",hTower:"<b>Clic en una luz:</b> mejorar (U), vender (V), elegir objetivo. Desde el nivel III eliges una de dos ramas.",hDtypes:"<b>Tipos de da\xF1o:</b> luz, chispas, calor. Algunos fantasmas resisten mejor un tipo.",hDtypesTouch:"Toca los fantasmas en la vista previa de arriba.",hDtypesMouse:"Pasa el rat\xF3n por los fantasmas en la vista previa arriba a la izquierda.",hMobile:"<b>M\xF3vil:</b> elige una luz abajo, toca una casilla (muestra el alcance) y vuelve a tocar para construir. Un dedo gira, dos dedos hacen zoom y desplazan.",hCamera:"<b>C\xE1mara:</b> arrastrar gira, la rueda hace zoom, el bot\xF3n derecho desplaza.",hKeys:"<b>Espacio</b> pausa, <b>Intro</b> empieza la siguiente oleada, <b>F</b> cambia la velocidad, <b>I</b> muestra u oculta las descripciones.",cont:({n,w:e})=>`Seguir en la noche ${n}${e?`, oleada ${e}`:""}`,newRun:"Empezar la noche 1",board:"Clasificaci\xF3n",best:"Noche m\xE1s larga superada: {n}",bestDone:" \xB7 Ya llegaste al amanecer una vez.",boardNote:"Ordenado por noches superadas, luego oleada, luego menos calma perdida. \u2600 = lleg\xF3 al amanecer.",lbLabel:"Apuntarse en la clasificaci\xF3n:",lbPh:"Tu nombre",lbSend:"Apuntar",lbNeedName:"Escribe un nombre.",lbSending:"Apuntando \u2026",lbDone:"Listo.",lbLoading:"Cargando clasificaci\xF3n \u2026",lbEmpty:"Todav\xEDa no hay nadie.",cName:"Nombre",cDiff:"Nivel",diffTitle:"Dificultad",diffNote:"Elegir una dificultad empieza una partida nueva desde la noche 1. Volver no cambia nada.",menuDiff:"Dificultad: {d}",cNights:"Noches",cWave:"Oleada",cLeaked:"Calma perdida",morning:"Lleg\xF3 al amanecer",back:"Volver",lbUnreachable:"No se puede acceder a la clasificaci\xF3n",lbWait:"Espera un momento.",lbFailed:"No se pudo apuntar.",mTitle:"Amanece.",mText1:"El sol entra por la ventana. Los fantasmas no se han ido para siempre, nunca se van. Pero ahora sabes c\xF3mo dejar la luz encendida.",mText2:"Quince noches. {k} fantasmas disueltos, {l} llegaron a la cama, y aun as\xED te levantaste.",mNote:"Puedes parar aqu\xED. O seguir en vela: a partir de ahora cada noche es un poco m\xE1s oscura, sin fin.",endless:"Seguir sin fin",restart:"Empezar de nuevo",menu:"Men\xFA",wTitle:"La noche ha terminado.",wText:({k:n,l:e})=>`Fuera empieza a clarear. Has disuelto ${n} fantasmas${e?`, ${e} llegaron a la cama`:", ninguno lleg\xF3 a la cama"}.`,wCarry:"Te llevas <b>{b} de valor</b> a la siguiente noche. Ser\xE1 m\xE1s oscura.",wLast:"La pr\xF3xima noche es la \xFAltima.",nightBtn:"Noche {n}",lTitle:"Ataque de p\xE1nico.",lText:"Demasiados pensamientos a la vez. Aguantaste la noche {n} hasta la oleada {w} y disolviste {k} fantasmas.",lNote:"No pasa nada. Respira. Int\xE9ntalo otra vez en el mismo cuarto o empieza de nuevo.",retry:"Repetir noche {n}",settings:"Men\xFA",shop:"Luces",tShop:"Abrir o cerrar la tienda",catHelp:"Apoyo",descShort:"Textos",bpBtn:"\u23F8 al construir",tBp:"El juego se pausa mientras construyes",bpNote:"Mientras este caj\xF3n est\xE1 abierto o colocas una luz, el juego se pausa. Desact\xEDvalo cuando quieras con \xAB\u23F8 al construir\xBB.",bpKeep:"Vale",bpOff:"No pausar",infoList:"Oleada y noche",tInfoList:"Mostrar u ocultar lo que viene, mejoras y precios de esta noche",tInfoPin:"Fijar: la lista siempre visible",sWeather:"Tiempo",sCharms:"Amuletos",light:"Luz",tLight:"Interruptor: una vez por noche desde la oleada 3. Durante 5 s todos los fantasmas van a mitad de velocidad y se ven (L).",lightOn:"\xA1Luz!",lightLater:"El interruptor funciona desde la oleada 3, una vez por noche.",tonight:"esta noche",weatherNote:"El tiempo cambia al azar cada noche. La primera noche siempre est\xE1 despejada.",phonePaused:"No se puede durante la pausa.",phoneMsg:"Un m\xF3vil se ilumina y potencia a los fantasmas cercanos. T\xF3calo para silenciarlo.",buffsLbl:"Mejoras:",scaleTip:"El n\xFAmero de fantasmas se adapta: cuanto menos avanzan, m\xE1s vienen en la siguiente oleada. Los fantasmas extra no dan valor.",scaleLast:"En la \xFAltima oleada avanzaron de media un {p} %.",k_socken:"Calcetines sucios",k_waesche:"Mont\xF3n de ropa",k_decke:"Ropa de cama",k_korb:"Cesto de ropa",k_buecher:"Pila de libros",k_schuhe:"Zapatos",clutterDesc:"Aqu\xED no se puede construir. Ordena y la casilla queda libre.",clearBtn:"Recoger",offerAuto:"Sin respuesta, la oleada empieza en {s} s.",quit:"Salir",restartNight:"Reiniciar noche",restartDaily:"Reiniciar cuarto",sure:"\xBFSeguro? Pulsa otra vez",toRun:"Volver a la partida normal",saveCode:"C\xF3digo de partida",codeInfo:"Con este c\xF3digo cargas tu partida en otro navegador. Nunca cambia y se guarda solo tras cada cambio. Quien conozca el c\xF3digo puede cargar la partida.",codeSynced:"Guardado por \xFAltima vez: {t}",codeSaving:"Guardando \u2026",copy:"Copiar",copied:"Copiado",codeLoadLbl:"Cargar un c\xF3digo de otro navegador:",loadBtn:"Cargar",codeBad:"El c\xF3digo tiene 8 caracteres.",codeWarn:"Se reemplazar\xE1 la partida de este navegador.",codeNone:"No hay ninguna partida con este c\xF3digo.",offerTitle:"Mientras tanto",take:"Aceptar",skip:"Mejor no",weatherBanner:"{name}: {info}",charmTitle:"Elige un amuleto",charmEff:"cuenta {e}\xD7",charmNote:"Los amuletos duran hasta el final de esta partida y se acumulan. Cada copia extra funciona solo la mitad, y los que ya tienes salen menos. Puedes cambiar tu elecci\xF3n hasta que empiece la pr\xF3xima noche.",charmNone:"A\xFAn no tienes amuletos.",charmPicked:"Te llevas: {name}",daily:"Cuarto del d\xEDa",dailyNote:"Un cuarto al d\xEDa, igual para todos: noche {n} sin nada acumulado. Cuenta tu mejor intento por nombre.",dailyBanner:"Cuarto del d\xEDa {day} \xB7 {wege}",dailyWon:"\xA1Cuarto superado!",dailyLost:"Se acab\xF3.",dailyText:"Oleada {w} de {n}, {r} de calma restante, {k} fantasmas disueltos.",dailyAgain:"Intentar otra vez",dailyTomorrow:"Ma\xF1ana habr\xE1 un cuarto nuevo.",boardAll:"General",lbAllLvl:"Todas",liveTag:"en vivo",liveTip:"Esta partida est\xE1 en curso; se actualiza tras cada oleada.",liveName:"Nombre para la clasificaci\xF3n (opcional): tu partida aparece en vivo y se actualiza tras cada oleada.",boardToday:"Hoy",cRuhe:"Calma",achTitle:"Logros",achUnlocked:"Logro: {name}",hNew:"<b>De noche:</b> interruptor de luz (L) una vez por noche, haz clic en los trastos para recogerlos, toca los m\xF3viles que brillan. Entre oleadas a veces hay ofertas, tras cada noche un amuleto."},fr:{sNight:"Nuit",sWave:"Vague",sRuhe:"Calme",sMut:"Courage",locked:"bloqu\xE9e",nightMods:"Prix des lumi\xE8res cette nuit :",ghostMods:"Fant\xF4mes cette nuit :",fSight:"Chemin en vue",allGhosts:"Tous",gHp:"vie",gSpeed:"vitesse",gArmor:"armure",gPrice:"prix",gDmgLess:"subissent {p} % de d\xE9g\xE2ts en moins",gDmgMore:"subissent {p} % de d\xE9g\xE2ts en plus",ghostModsBanner:"Cette nuit, les fant\xF4mes ont leurs propres forces et faiblesses, voir en haut \xE0 gauche.",lockedTip:"{name} est bloqu\xE9e cette nuit.",tileGood:"bonus",tileBad:"malus",tileTip:"Case sp\xE9ciale \xB7 {k} ({r}) : {v} {s} pour la lumi\xE8re ici.",tileHere:"{v} {s} sur cette case.",tilesBanner:"{n} cases sp\xE9ciales brillent cette nuit.",towerUpBanner:"{name} co\xFBte {p} % de plus cette nuit.",towerDownBanner:"{name} co\xFBte {p} % de moins cette nuit.",towerLockBanner:"{name} est bloqu\xE9e cette nuit.",sWege:"Chemins",sRoom:"Chambre",tRuhe:"Quand un fant\xF4me atteint ton lit, tu perds du calme. \xC0 0 : crise de panique.",tMut:"Tu gagnes du courage pour chaque fant\xF4me dissip\xE9 et chaque vague tenue.",tWege:"Combien de chemins diff\xE9rents m\xE8nent au lit",tRoom:"Code de cette chambre. Il reste le m\xEAme jusqu\u2019\xE0 la fin de la nuit, m\xEAme apr\xE8s rechargement.",autoLong:"automatique",autoShort:"Auto",tAuto:"Automatique : la vague suivante d\xE9marre seule apr\xE8s 4 s. L\u2019anneau indique quand.",info:"Descriptions",tInfo:"Afficher ou masquer les descriptions sous les lumi\xE8res (I)",pause:"Pause",resume:"Reprendre",speed:"Vitesse \xD7{s}",gfxFull:"Graphismes : complets",gfxLow:"Graphismes : simples",tGfx:"Graphismes simples : sans ombres, moins d\u2019effets, plus fluide sur les appareils lents",gfxHint:"\xC7a saccade ? Le menu \u2699 propose des graphismes simples plus fluides.",soundOn:"Son activ\xE9",soundOff:"Son coup\xE9",tPlay:"Jouer",tMore:"Plus",tHow:"Comment jouer",newRunT:"Nouvelle partie",subCont:({d:n,c:e})=>`Ta partie \xB7 ${n}${e?` \xB7 ${e} porte-bonheur`:""}`,subNew:"D\xE8s la nuit 1, choisis la difficult\xE9",subNewWarn:"D\xE8s la nuit 1, remplace ta partie en cours",subDaily:"{d} \xB7 une chambre pour tous, classement \xE0 part",themeLbl:"Th\xE8me",theme_dunkel:"Coins sombres",theme_karussell:"Man\xE8ge des pens\xE9es",theme_sturm:"Temp\xEAte de soucis",goodVs:"efficace contre lui",badVs:"peu efficace",badVsMild:"un peu moins efficace",newGhosts:"Nouveau cette nuit",newGhostsGo:"Compris",tRecGood:"Recommand\xE9 cette nuit",tRecBad:"Faible cette nuit",weakTonight:"faible cette nuit",introOn:"Aper\xE7u des fant\xF4mes en d\xE9but de nuit : oui",introOff:"Aper\xE7u des fant\xF4mes en d\xE9but de nuit : non",ovNote:"Les nouveaux fant\xF4mes arrivent vague apr\xE8s vague. Plus tard, survole un fant\xF4me dans la liste pour revoir cette carte.",phoneTap:"Touche-le pour le faire taire.",invisT:"Un fant\xF4me invisible a atteint ton lit",invisText:"Certains fant\xF4mes sont invisibles et tes lumi\xE8res ne peuvent pas les toucher. Place un {t} pr\xE8s du chemin : il r\xE9v\xE8le les fant\xF4mes proches pour que toutes les lumi\xE8res puissent les toucher. L\u2019interrupteur les rend visibles un court instant.",news:"Nouveaut\xE9s",tipsReset:"Revoir les conseils",tipsDone:"Les conseils reviendront",tut_build:"Utilise ton courage pour acheter des lumi\xE8res et place-les le long du chemin pour que les fant\xF4mes n\u2019atteignent pas ton lit.",tut_start:"Bien ! Place d\u2019autres lumi\xE8res si tu veux. Quand tu es pr\xEAt, lance la premi\xE8re vague.",tut_upgrade:"R\xE9ussi ! Clique sur une lumi\xE8re pour l\u2019am\xE9liorer avec du courage. D\xE8s le niveau III, tu choisis l\u2019une de deux voies. Avec \xAB Auto \xBB, les vagues d\xE9marrent toutes seules.",tut_leak:"Un fant\xF4me a atteint ton lit et t\u2019a co\xFBt\xE9 du calme. Quand ton calme est \xE9puis\xE9, c\u2019est la crise de panique.",tutOk:"Compris",startWave:"Lancer la vague {n}",waveRunning:"Vague en cours \u2026",waveLeft:"Encore dans cette vague :",nextWave:"Vague suivante :",lastWaveDone:"Derni\xE8re vague tenue, le matin arrive.",invisible:"(invisible)",resLbl:"D\xE9g\xE2ts",tVer:"Version en ligne",local:"(local)",updTitle:"Nouvelle version",updText:"Une version plus r\xE9cente de Nachtlicht est disponible. Recharger ? Ta partie est gard\xE9e et tu reprends \xE0 la vague suivante.",updLater:"Plus tard",updNow:"Recharger",lang:"Langue",bossBig:"Le Grand Cauchemar est l\xE0. Tiens bon jusqu\u2019au matin.",boss:"Un cauchemar arrive.",newGhost:"Nouveau : {name}. {info}",summon:"Le cauchemar appelle des renforts.",waveDone:"Vague {w} tenue \xB7 +{b} courage",whisperBig:"Tu n\u2019as jamais \xE9t\xE9 \xE0 la hauteur. Tu ne le seras jamais.",whisperBoss:"Et si \xE7a ne s\u2019arr\xEAtait jamais ?",tapAgain:"Touche encore pour construire.",cantBuild:"Impossible de construire ici.",tapNext:"{name} : touche la case suivante.",tapFree:"Touche une case libre.",noMut:"Pas assez de courage.",wege:({n,sp:e})=>n===1?"Un chemin m\xE8ne \xE0 ton lit.":`${n} chemins m\xE8nent \xE0 ton lit${e>1?`, depuis ${e} placards`:""}. Tu dois choisir ce que tu prot\xE8ges.`,lastNight:"La derni\xE8re nuit. {wege} Le Grand Cauchemar attend \xE0 la fin.",nightBanner:({n,endless:e,wege:t})=>`Nuit ${n}${e?" (sans fin)":""} \xB7 ${t}`,tFirst:"Premier",tLast:"Dernier",tStrong:"Plus fort",close:"Fermer",level:"Niveau",path:"Voie",pathHint:"Au niveau III tu choisis une voie. Elle reste jusqu\u2019\xE0 la vente.",fDtype:"Type de d\xE9g\xE2ts",fDmg:"D\xE9g\xE2ts",fRate:"par seconde",fRange:"Port\xE9e",fSlow:"Ralentit",fChain:"Rebonds",fRamp:"Charge jusqu\u2019\xE0",fJump:"L\u2019\xE9tincelle saute",fSpark:"\xC9tincelles/s",fStun:"\xC9tourdit",fSplash:"D\xE9g\xE2ts autour",fExecute:"Dissout sous",fShield:"Contre boucliers",fBoss:"Contre boss",fPierce:"Traverse la ligne",yes:"oui",no:"non",fSleep:"Sommeil",fEvery:"Toutes les",fHeat:"Braise/s",fStacks:"Braises max",fSpread:"Braises \xE0 c\xF4t\xE9",fMines:"Bulles",fBlast:"Explosion",fGlue:"Collant",fStar:"\xC9toile filante",fBuffDmg:"D\xE9g\xE2ts \xE0 c\xF4t\xE9",fBuffRate:"Cadence \xE0 c\xF4t\xE9",fCharges:"Captures/vague",fHeal:"Calme par capture",fDrones:"Drones",fTargets:"Cibles",fBurn:"Br\xFBlure/s",fMark:"D\xE9g\xE2ts en plus",fPause:"Immobilise",aim:"Cible :",upgrade:"Am\xE9liorer",maxLevel:"Niveau max",sell:"Vendre",intro:"Il est tard et tu n\u2019arrives pas \xE0 dormir. Du placard sortent des fant\xF4mes ruminants, des doutes et des ombres qui veulent atteindre ton lit. Installe des lumi\xE8res, respire calmement et retiens-les jusqu\u2019au matin.",introNote:"Quinze nuits jusqu\u2019au matin, ensuite tu peux continuer sans fin si tu veux. Chaque nuit est une nouvelle chambre al\xE9atoire. Plus tard, il y a plus souvent plusieurs chemins vers le lit : ton courage ne suffit pas pour tout, et tu dois choisir.",hBuild:"<b>Construire :</b> choisis une lumi\xE8re en bas (ou 1\u20136), puis clique sur une case libre. Avec Maj, construis-en plusieurs.",hTower:"<b>Clic sur une lumi\xE8re :</b> am\xE9liorer (U), vendre (V), choisir la cible. Au niveau III tu choisis une voie parmi deux.",hDtypes:"<b>Types de d\xE9g\xE2ts :</b> lumi\xE8re, \xE9tincelles, chaleur. Certains fant\xF4mes r\xE9sistent mieux \xE0 un type.",hDtypesTouch:"Touche les fant\xF4mes dans l\u2019aper\xE7u en haut.",hDtypesMouse:"Survole les fant\xF4mes dans l\u2019aper\xE7u en haut \xE0 gauche.",hMobile:"<b>Mobile :</b> choisis une lumi\xE8re en bas, touche une case (montre la port\xE9e), touche encore pour construire. Un doigt fait pivoter, deux doigts zooment et d\xE9placent.",hCamera:"<b>Cam\xE9ra :</b> glisser fait pivoter, la molette zoome, le bouton droit d\xE9place.",hKeys:"<b>Espace</b> met en pause, <b>Entr\xE9e</b> lance la vague suivante, <b>F</b> change la vitesse, <b>I</b> affiche ou masque les descriptions.",cont:({n,w:e})=>`Reprendre \xE0 la nuit ${n}${e?`, vague ${e}`:""}`,newRun:"Commencer la nuit 1",board:"Classement",best:"Plus longue nuit tenue : {n}",bestDone:" \xB7 Tu as d\xE9j\xE0 atteint le matin une fois.",boardNote:"Tri\xE9 par nuits tenues, puis vague, puis le moins de calme perdu. \u2600 = a atteint le matin.",lbLabel:"S\u2019inscrire au classement :",lbPh:"Ton nom",lbSend:"Inscrire",lbNeedName:"Entre un nom.",lbSending:"Inscription \u2026",lbDone:"C\u2019est fait.",lbLoading:"Chargement du classement \u2026",lbEmpty:"Personne pour l\u2019instant.",cName:"Nom",cDiff:"Niveau",diffTitle:"Difficult\xE9",diffNote:"Choisir une difficult\xE9 lance une nouvelle partie depuis la nuit 1. Retour ne change rien.",menuDiff:"Difficult\xE9 : {d}",cNights:"Nuits",cWave:"Vague",cLeaked:"Calme perdu",morning:"A atteint le matin",back:"Retour",lbUnreachable:"Classement inaccessible",lbWait:"Attends un instant.",lbFailed:"L\u2019inscription n\u2019a pas march\xE9.",mTitle:"Le matin.",mText1:"Le soleil entre par la fen\xEAtre. Les fant\xF4mes ne sont pas partis pour toujours, ils ne le sont jamais. Mais maintenant tu sais comment laisser la lumi\xE8re allum\xE9e.",mText2:"Quinze nuits. {k} fant\xF4mes dissip\xE9s, {l} sont arriv\xE9s jusqu\u2019au lit, et pourtant, te voil\xE0 debout.",mNote:"Tu peux t\u2019arr\xEAter ici. Ou continuer \xE0 veiller : d\xE9sormais chaque nuit devient un peu plus sombre, sans fin.",endless:"Continuer sans fin",restart:"Recommencer",menu:"Menu",wTitle:"La nuit est finie.",wText:({k:n,l:e})=>`Dehors, le jour se l\xE8ve. Tu as dissip\xE9 ${n} fant\xF4mes${e?`, ${e} sont arriv\xE9s jusqu\u2019au lit`:", aucun n\u2019est arriv\xE9 jusqu\u2019au lit"}.`,wCarry:"Tu emportes <b>{b} courage</b> dans la nuit suivante. Elle sera plus sombre.",wLast:"La prochaine nuit est la derni\xE8re.",nightBtn:"Nuit {n}",lTitle:"Crise de panique.",lText:"Trop de pens\xE9es \xE0 la fois. Tu as tenu la nuit {n} jusqu\u2019\xE0 la vague {w} et dissip\xE9 {k} fant\xF4mes.",lNote:"Ce n\u2019est pas grave. Respire. R\xE9essaie dans la m\xEAme chambre, ou recommence.",retry:"Rejouer la nuit {n}",settings:"Menu",shop:"Lumi\xE8res",tShop:"Ouvrir ou fermer la boutique",catHelp:"Soutien",descShort:"Textes",bpBtn:"\u23F8 en construisant",tBp:"Le jeu se met en pause pendant que tu construis",bpNote:"Tant que ce tiroir est ouvert ou que tu poses une lumi\xE8re, le jeu est en pause. D\xE9sactive-le quand tu veux avec \xAB \u23F8 en construisant \xBB.",bpKeep:"\xC7a me va",bpOff:"Pas de pause",infoList:"Vague et nuit",tInfoList:"Afficher ou masquer ce qui arrive, les bonus et les prix de cette nuit",tInfoPin:"\xC9pingler : la liste reste toujours visible",sWeather:"M\xE9t\xE9o",sCharms:"Porte-bonheur",light:"Lumi\xE8re",tLight:"Interrupteur : une fois par nuit d\xE8s la vague 3. Pendant 5 s, tous les fant\xF4mes vont deux fois moins vite et sont visibles (L).",lightOn:"Lumi\xE8re !",lightLater:"L\u2019interrupteur marche d\xE8s la vague 3, une fois par nuit.",tonight:"cette nuit",weatherNote:"La m\xE9t\xE9o change au hasard chaque nuit. La premi\xE8re nuit est toujours claire.",phonePaused:"Pas pendant la pause.",phoneMsg:"Un t\xE9l\xE9phone s\u2019allume et renforce les fant\xF4mes proches. Touche-le pour le faire taire.",buffsLbl:"Bonus :",scaleTip:"Le nombre de fant\xF4mes s\u2019adapte : moins ils avancent, plus il en vient \xE0 la vague suivante. Les fant\xF4mes en plus ne donnent pas de courage.",scaleLast:"\xC0 la derni\xE8re vague, ils ont fait en moyenne {p} % du chemin.",k_socken:"Chaussettes sales",k_waesche:"Tas de v\xEAtements",k_decke:"Draps",k_korb:"Panier \xE0 linge",k_buecher:"Pile de livres",k_schuhe:"Chaussures",clutterDesc:"Impossible de construire ici. Range, et la case est libre.",clearBtn:"Ranger",offerAuto:"Sans r\xE9ponse, la vague d\xE9marre dans {s} s.",quit:"Quitter",restartNight:"Recommencer la nuit",restartDaily:"Recommencer la chambre",sure:"S\xFBr ? Clique encore",toRun:"Retour \xE0 la partie normale",saveCode:"Code de sauvegarde",codeInfo:"Avec ce code, tu charges ta partie dans un autre navigateur. Il ne change jamais et la sauvegarde se fait seule apr\xE8s chaque changement. Toute personne qui conna\xEEt le code peut charger la partie.",codeSynced:"Derni\xE8re sauvegarde : {t}",codeSaving:"Sauvegarde \u2026",copy:"Copier",copied:"Copi\xE9",codeLoadLbl:"Charger un code d\u2019un autre navigateur :",loadBtn:"Charger",codeBad:"Le code fait 8 caract\xE8res.",codeWarn:"La partie de ce navigateur sera remplac\xE9e.",codeNone:"Aucune sauvegarde pour ce code.",offerTitle:"Entre-temps",take:"Accepter",skip:"Plut\xF4t pas",weatherBanner:"{name} : {info}",charmTitle:"Choisis un porte-bonheur",charmEff:"compte {e}\xD7",charmNote:"Les porte-bonheur durent jusqu\u2019\xE0 la fin de cette partie et se cumulent. Chaque exemplaire en plus ne compte qu\u2019\xE0 moiti\xE9, et ceux que tu as d\xE9j\xE0 sortent moins souvent. Tu peux changer ton choix jusqu\u2019au d\xE9but de la nuit suivante.",charmNone:"Pas encore de porte-bonheur.",charmPicked:"Emport\xE9 : {name}",daily:"Chambre du jour",dailyNote:"Une chambre par jour, la m\xEAme pour tous : nuit {n} sans rien d\u2019avant. Ton meilleur essai par nom compte.",dailyBanner:"Chambre du jour {day} \xB7 {wege}",dailyWon:"Chambre r\xE9ussie !",dailyLost:"C\u2019est fini.",dailyText:"Vague {w} sur {n}, {r} de calme restant, {k} fant\xF4mes dissip\xE9s.",dailyAgain:"R\xE9essayer",dailyTomorrow:"Demain, il y aura une nouvelle chambre.",boardAll:"G\xE9n\xE9ral",lbAllLvl:"Tous",liveTag:"en direct",liveTip:"Cette partie est en cours ; elle se met \xE0 jour apr\xE8s chaque vague.",liveName:"Nom pour le classement (facultatif) : ta partie appara\xEEt en direct et se met \xE0 jour apr\xE8s chaque vague.",boardToday:"Aujourd\u2019hui",cRuhe:"Calme",achTitle:"Succ\xE8s",achUnlocked:"Succ\xE8s : {name}",hNew:"<b>La nuit :</b> interrupteur (L) une fois par nuit, clique sur le bazar pour le ranger, touche les t\xE9l\xE9phones qui brillent. Entre les vagues il y a parfois des offres, apr\xE8s chaque nuit un porte-bonheur."}},ac={en:{dtypes:{licht:"Light",funken:"Sparks",waerme:"Warmth"},towers:{nachtlicht:["Night Light","Small warm light. Fires quickly at one ghost.",["Sibling Lights","Hits 2 ghosts at once, 3 at level IV. But 30 % less damage per hit."],["Afterglow","Hits keep burning hard for 3 s. But fires 25 % slower."]],lampe:["Flashlight","Strong beam, long range, slow. Aims at the strongest ghost.",["Check Under the Bed","Damage \xD72.5, another \xD71.5 against nightmares. But 30 % slower and 15 % less range."],["X-Ray Vision","The beam goes through and hits everything in its line, 20 % more range. But 30 % less damage."]],kette:["Fairy Lights","Sparks jump from ghost to ghost. Break shields twice as fast.",["Whole Christmas Tree","Jumps to 2 more ghosts, 4 more at level IV, and deals 30 % more damage. But 15 % less range."],["Blown Fuse","Four times the damage to shields, stuns briefly. But jumps once less."]],atem:["Calm Breath","Deals no damage, but slows nearby ghosts by 20 %.",["Belly Breathing","40 % more range. But slows 5 percentage points less."],["Hold Your Breath","Every 4 s, briefly stops the strongest ghost in range. But 20 % less range."]],waerme:["Hot Water Bottle","Short range, warms every ghost around it. Good against groups.",["Blanket Fort","35 % larger area. But 15 % less damage."],["Freshly Boiled","60 % more damage. But 15 % smaller area."]],tagebuch:["Diary","Reveals invisible ghosts. Ghosts in range take 25 % more damage.",["Mind Map","50 % more range. But the extra damage stops growing."],["In Black and White","Ghosts take even more damage (+20 points). But 20 % less range."]],leuchtturm:["Lighthouse","Sees the whole room except 2 tiles right in front, but not through clutter. Slow, hits very hard.",["Foghorn","The hit stuns briefly and deals 40 % damage to ghosts next to it. But 25 % less damage."],["Fresnel Lens","Ghosts below 35 % health dissolve right after the hit (not bosses). But 20 % slower."]],spieluhr:["Music Box","Plays a tune every 5 s: ghosts in range fall asleep briefly and stand still. Bosses stay awake.",["Lullaby","Ghosts sleep 60 % longer, 15 % more range. But plays 25 % less often."],["Carousel","Plays twice as often. But 30 % shorter sleep and 10 % less range."]],kerze:["Candle","Cheap. Sets ghosts alight: each hit adds an ember that burns for 4 s. Embers stack.",["Scented Candle","Each hit also adds an ember to 2 ghosts nearby, 3 at level IV. But each ember burns 20 % weaker."],["Row of Candles","4 more embers per ghost, each burns 30 % hotter. But 20 % less range."]],lavalampe:["Lava Lamp","Does not shoot. Lays wax bubbles on the path that burst when a ghost walks over them. Flying ghosts don\u2019t trigger them.",["Sticky Wax","Bubbles stick: 50 % slower and 20 % more damage taken for 3 s. But 25 % less damage."],["Big Blob","80 % more damage and a bigger blast. But 2 fewer bubbles, laid 25 % slower."]],projektor:["Star Projector","Casts stars on the floor: ghosts inside are slowed, take more damage and light damage. Flying ghosts crash briefly.",["Milky Way","40 % larger starry sky. But slows and marks 30 % less."],["Shooting Star","Every 3 s a shooting star hits the strongest ghost in the sky hard. But 20 % smaller sky."]],kuscheltier:["Teddy Bear","Does nothing itself, but lights right next to it deal 15 % more damage.",["Cuddle Gang","Lights nearby deal another 15 points more damage. They don\u2019t get faster."],["Goodnight Kiss","Lights nearby fire 20 % faster, 30 % at level IV. But 10 points less damage bonus."]],wecker:["Alarm Clock","Charges for 5 s, then rings: lightning hits up to 5 ghosts in range and stuns briefly.",["Snooze Button","Rings twice as often. But 40 % less damage and half as long stun."],["Twin Bells","More than twice as strong and hits 4 more ghosts. But rings 40 % less often."]],traumfaenger:["Dreamcatcher","Catches the strongest ghost in range each wave, completely, without it splitting. Two from level III. Not bosses.",["Big Net","Catches one more ghost per wave (two at level IV), 20 % more range. Gives no calm back."],["Sweet Dreams","Each caught ghost gives 1 calm back. But only 1 catch per wave."]],plasma:["Plasma Ball","Holds lasting bolts on up to 3 ghosts. The longer a bolt stays on the same ghost, the stronger it gets (up to twice as strong).",["Hand on the Ball","All bolts on one ghost: 60 % more damage, charges faster and up to 3.5 times. But only one target."],["Storm Ball","Bolts on 5 ghosts, 6 at level IV. But they no longer charge up."]],wunderkerze:["Sparkler","Cheap, short range. Quickly sprays sparks in a fan and hits every ghost in it.",["Fireworks","From every ghost hit, a spark jumps to a ghost next to it (half damage). But 15 % less range."],["Bengal Fire","Ghosts hit keep sparkling for 2 s (spark damage over time). But sprays 30 % slower."]],drohne:["Warm Drone","A little drone circles the light and warms everything it brushes. Hits flying ghosts twice as hard.",["Swarm","A second drone circles opposite, both deal 20 % less damage. A ghost is only hit once per strike. Strong against flyers, weaker than Turbo against normal ghosts."],["Turbo","Circles faster, 35 % more damage, larger warm area. Stronger against normal ghosts, but no longer hits flyers twice."]]},ghosts:{gruebel:["Brooding Ghost","A perfectly ordinary ghost."],fluester:["Whisper","Small and fast."],zweifel:["Doubt","Splits into two whispers when dissolved."],schatten:["Shadow","Tough and hard to slow. Costs 2 calm."],wolke:["Worry Cloud","Big and slow. Bursts into 5 whispers when dissolved."],abwehr:["Armour","Carries a shield. Sparks break it faster."],schleife:["Rumination Loop","Heals ghosts nearby."],verdraengt:["Repression","Invisible. Can only be attacked within a diary\u2019s range."],flug:["Leap of Thought","Flies in a straight line from the wardrobe to the bed, over everything."],grossalb:["The Great Nightmare","Final boss of the last night. Calls for backup three times. Costs 10 calm."],albtraum:["Nightmare","Boss. Can\u2019t be slowed and summons ghosts. Costs 5 calm."]},whispers:["Did I turn off the stove?","What if everyone is talking about me?","Tomorrow will be awful.","That was so embarrassing back then.","You won\u2019t manage anyway.","Why did you say that?","What was that noise?","4 more hours of sleep. 3 more \u2026","That email sounded kind of angry.","What if it really is something bad?","Everyone else has it together.","Did you lock the door?","Did you pay that bill?","What if you oversleep?","They probably made plans without you.","You should have called.","What do the neighbours think?","Is the window really closed?","Did you forget the appointment?","You\u2019re late. With everything.","Why is nobody texting back?","You have to get up early tomorrow.","Was that spot on your arm there yesterday?","What if the money isn\u2019t enough?","You got nothing done again today.","Remember fifth grade?","The alarm goes off soon.","Is your phone even charging?","Everyone else is further along.","Psst. Are you still awake?"],gwhispers:{gruebel:["Why, though \u2026?","Let\u2019s go over it one more time.","What could you have done differently?","Wait, there was something else."],fluester:["Psst \u2026","Just a quick one \u2026","Did you hear that?","I\u2019m just saying \u2026"],zweifel:["Are you sure?","You can\u2019t do that anyway.","Maybe it was wrong after all.","And what if you\u2019re wrong?"],schatten:["I\u2019ve always been here.","What\u2019s under the bed?","Don\u2019t you dare turn on the light \u2026","Everything looks bigger in the dark."],wolke:["What if \u2026 and then \u2026 and then?","It\u2019s all getting too much.","Something\u2019s brewing.","The worries grow, they never shrink."],abwehr:["I\u2019m fine. Really.","We don\u2019t talk about that.","It\u2019s not that bad.","Just leave me alone."],schleife:["And once more from the top.","Stove off? Stove off? Stove off?","Same thing, same thing, same thing.","Just one more lap."],verdraengt:["You\u2019re not thinking about that now.","You forgot about that, right?","I\u2019m not even here.","Later. Some day."],flug:["Oh, and by the way \u2026","Completely different topic!","Remember back then?","Whoosh, here I am."],albtraum:["What if it never stops?","You can\u2019t run away.","I come back every night.","Every thought ends here."],grossalb:["You were never good enough. You never will be.","Everything you fear is me.","This night belongs to me.","Now it\u2019s just the two of us."],gold:["Today wasn\u2019t actually that bad.","You helped someone today.","Tomorrow is a new day.","You made it this far."]},weather:{klar:["Clear night","Nothing special."],vollmond:["Full moon","Lights with light damage reach 15 % farther."],gewitter:["Thunderstorm","Sparks jump one more time."],regen:["Rain","Everything is calmer: ghosts 8 % slower."],nebel:["Fog","All lights reach 8 % less far, but each ghost gives 15 % more courage."]},phones:{msg:["Message","Nearby ghosts get 40 % faster for 6 s.","+40 % speed"],call:["Call","Nearby ghosts get a shield worth 30 % of their life for 10 s.","+30 % shield"],feed:["Feed","Nearby ghosts turn invisible for 8 s. The diary reveals them.","invisible"],news:["Push news","Heals nearby ghosts by 20 % and makes them take 30 % less damage for 6 s.","+20 % life, +30 % armor"],alarm:["Alarm clock","Rings loudly: all ghosts on the board get 25 % faster for 12 s.","+25 % speed (all)"]},rarity:{0:["Common"],1:["Rare"],2:["Epic"],3:["Legendary"]},tstats:{power:["power"],range:["range"],speed:["speed"]},diffs:{easy:["Easy","Fewer ghosts, no growing waves, weaker and shorter phone buffs, 20 % more courage, special tiles mostly good, 25 calm."],normal:["Normal","Waves grow up to 1.8\xD7. Phone buffs as usual, 20 calm."],hard:["Hard","25 % more ghosts, waves grow up to 2.5\xD7, phone buffs 30 % stronger, 10 % less courage, more bad tiles, each night one light costs more and one less, 20 calm."],nightmare:["Nightmare","50 % more ghosts, waves grow up to 3\xD7 and never shrink, phone buffs 30 % stronger and permanent, 20 % less courage, mostly bad tiles, lights cost more and sometimes one is locked, 15 calm."]},events:{klopf:["A thought knocks","Let it in: +{mut} courage, but every wave until the end of the night brings 2 more shadows."],tee:["Make tea","Get up briefly and make tea: +2 calm for {cost} courage."],fenster:["Open the window","Fresh air: the next wave is 15 % slower. Costs {cost} courage."],fotos:["Old photos","Good memories: all lights deal 20 % more damage next wave. Costs 1 calm."],gruebeln:["Overthink instead","Think instead of sleeping: +{mut} courage, but the next wave has 20 % more health."]},charms:{kissen:["Cuddly pillow","Night lights reach 12 % farther."],sterne:["Glow stars","Light deals 10 % more damage."],socken:["Fluffy socks","Warmth deals 15 % more damage."],spieluhr:["Counting sheep","Calm breath slows 5 percentage points more."],kerze:["Tea light","Fairy lights jump one more time."],lesezeichen:["Bookmark","Diaries reach 15 % farther."],teddy:["Teddy bear","The first wave of every night is 20 % slower."],kakao:["Hot cocoa","You start every night with 2 more calm."],stein:["Lucky stone","Ghosts give 15 % more courage."],werkzeug:["Screwdriver","Upgrading costs 10 % less."],spardose:["Piggy bank","You start every night with 30 more courage."]},gold:["Good Thought","Rare and fast. Catch it for lots of courage. Otherwise it\u2019s simply gone."],ach:{night1:["First night","Survive night 1."],night5:["Halfway tired","Survive night 5."],night10:["Night owl","Survive night 10."],morning:["Morning","Survive all 15 nights."],night20:["Sleepless","Survive night 20 in endless mode."],perfect:["Calm night","Survive a night from night 3 on without losing calm."],purist:["Night lights only","Survive a night from night 3 on with only night lights."],closecall:["Close call","Survive a night with exactly 1 calm left."],gold:["Good thought","Catch a good thought."],gold10:["Optimist","Catch 10 good thoughts."],light:["Lights on","Use the light switch."],tidy:["Tidy room","Tidy up 5 tiles in one night."],phone10:["Do not disturb","Silence 10 phones."],maxed:["Fully charged","Bring a light to level IV."],charms5:["Collector","Have 5 charms in one run."],daily:["Daily guest","Clear a daily room."],hunter:["Ghost hunter","Dissolve 2,000 ghosts in total."]}},es:{dtypes:{licht:"Luz",funken:"Chispas",waerme:"Calor"},towers:{nachtlicht:["Lamparita","Peque\xF1a luz c\xE1lida. Dispara r\xE1pido a un fantasma.",["Luces hermanas","Dispara a 2 fantasmas a la vez, a 3 en el nivel IV. Pero 30 % menos da\xF1o por impacto."],["Resplandor","Los impactos queman fuerte durante 3 s. Pero dispara un 25 % m\xE1s lento."]],lampe:["Linterna","Haz potente, gran alcance, lenta. Apunta al fantasma m\xE1s fuerte.",["Mirar bajo la cama","Da\xF1o \xD72,5, y otra vez \xD71,5 contra pesadillas. Pero un 30 % m\xE1s lenta y 15 % menos alcance."],["Visi\xF3n de rayos X","El haz atraviesa y golpea todo en su l\xEDnea, 20 % m\xE1s alcance. Pero 30 % menos da\xF1o."]],kette:["Guirnalda","Las chispas saltan de fantasma en fantasma. Rompen escudos el doble de r\xE1pido.",["\xC1rbol de Navidad entero","Salta a 2 fantasmas m\xE1s, a 4 m\xE1s en el nivel IV, y hace un 30 % m\xE1s de da\xF1o. Pero 15 % menos alcance."],["Fusible fundido","Cu\xE1druple da\xF1o a escudos, aturde un momento. Pero salta una vez menos."]],atem:["Respiraci\xF3n tranquila","No hace da\xF1o, pero frena un 20 % a los fantasmas cercanos.",["Respiraci\xF3n abdominal","40 % m\xE1s alcance. Pero frena 5 puntos menos."],["Contener el aliento","Cada 4 s detiene un momento al fantasma m\xE1s fuerte en alcance. Pero 20 % menos alcance."]],waerme:["Bolsa de agua caliente","Alcance corto, calienta a todos los fantasmas alrededor. Buena contra grupos.",["Fuerte de mantas","Zona un 35 % mayor. Pero 15 % menos da\xF1o."],["Reci\xE9n hervida","60 % m\xE1s da\xF1o. Pero zona un 15 % menor."]],tagebuch:["Diario","Revela fantasmas invisibles. Los fantasmas en alcance reciben un 25 % m\xE1s de da\xF1o.",["Mapa mental","50 % m\xE1s alcance. Pero el da\xF1o extra deja de crecer."],["Negro sobre blanco","Los fantasmas reciben a\xFAn m\xE1s da\xF1o (+20 puntos). Pero 20 % menos alcance."]],leuchtturm:["Faro","Ve todo el cuarto salvo 2 casillas justo delante, pero no a trav\xE9s de los trastos. Lento, golpea muy fuerte.",["Sirena de niebla","El impacto aturde un momento y hace un 40 % de da\xF1o a los fantasmas de al lado. Pero 25 % menos da\xF1o."],["Lente de Fresnel","Los fantasmas con menos del 35 % de vida se disuelven al instante (no los jefes). Pero un 20 % m\xE1s lento."]],spieluhr:["Caja de m\xFAsica","Toca una melod\xEDa cada 5 s: los fantasmas en alcance se duermen un rato y se quedan quietos. Los jefes no.",["Nana","Los fantasmas duermen un 60 % m\xE1s, 15 % m\xE1s alcance. Pero toca un 25 % menos a menudo."],["Carrusel","Toca el doble de veces. Pero sue\xF1o un 30 % m\xE1s corto y 10 % menos alcance."]],kerze:["Vela","Barata. Prende a los fantasmas: cada golpe a\xF1ade una brasa que arde 4 s. Las brasas se acumulan.",["Vela arom\xE1tica","Cada impacto pone tambi\xE9n una brasa a 2 fantasmas cercanos, 3 en el nivel IV. Pero cada brasa quema un 20 % menos."],["Fila de velas","4 brasas m\xE1s por fantasma, cada una quema un 30 % m\xE1s. Pero 20 % menos alcance."]],lavalampe:["L\xE1mpara de lava","No dispara. Pone burbujas de cera en el camino que estallan cuando un fantasma pasa por encima. Los voladores no las activan.",["Cera pegajosa","Las burbujas pegan: 3 s un 50 % m\xE1s lentos y reciben un 20 % m\xE1s de da\xF1o. Pero 25 % menos da\xF1o."],["Gran blub","80 % m\xE1s da\xF1o y una explosi\xF3n mayor. Pero 2 burbujas menos y las pone un 25 % m\xE1s lento."]],projektor:["Proyector de estrellas","Proyecta estrellas en el suelo: los fantasmas dentro van m\xE1s lentos, reciben m\xE1s da\xF1o y algo de luz. Los voladores caen un momento.",["V\xEDa L\xE1ctea","Cielo estrellado un 40 % mayor. Pero frena y marca un 30 % menos."],["Estrella fugaz","Cada 3 s una estrella fugaz golpea fuerte al fantasma m\xE1s fuerte del cielo. Pero cielo un 20 % menor."]],kuscheltier:["Peluche","No hace nada, pero las luces justo al lado hacen un 15 % m\xE1s de da\xF1o.",["Pandilla de peluches","Las luces de al lado hacen otros 15 puntos m\xE1s de da\xF1o. No se vuelven m\xE1s r\xE1pidas."],["Beso de buenas noches","Las luces de al lado disparan un 20 % m\xE1s r\xE1pido, un 30 % en el nivel IV. Pero 10 puntos menos de bonus de da\xF1o."]],wecker:["Despertador","Se carga 5 s y suena: rayos golpean hasta 5 fantasmas en alcance y los aturden un momento.",["Bot\xF3n de repetici\xF3n","Suena el doble de veces. Pero 40 % menos da\xF1o y aturde la mitad."],["Doble campana","M\xE1s del doble de fuerte y alcanza a 4 fantasmas m\xE1s. Pero suena un 40 % menos."]],traumfaenger:["Atrapasue\xF1os","Atrapa cada oleada al fantasma m\xE1s fuerte en alcance, entero y sin que se divida. Dos desde el nivel III. Jefes no.",["Red grande","Atrapa un fantasma m\xE1s por oleada (dos en el nivel IV), 20 % m\xE1s alcance. No devuelve calma."],["Dulces sue\xF1os","Cada fantasma atrapado devuelve 1 de calma. Pero solo 1 captura por oleada."]],plasma:["Bola de plasma","Mantiene rayos continuos en hasta 3 fantasmas. Cuanto m\xE1s tiempo sigue un rayo en el mismo fantasma, m\xE1s fuerte se vuelve (hasta el doble).",["Mano en la bola","Todos los rayos a un fantasma: 60 % m\xE1s da\xF1o, carga m\xE1s r\xE1pido y hasta 3,5 veces. Pero solo un objetivo."],["Bola de tormenta","Rayos a 5 fantasmas, 6 en el nivel IV. Pero ya no se cargan."]],wunderkerze:["Bengala","Barata, poco alcance. Lanza chispas r\xE1pido en abanico y alcanza a todos los fantasmas en \xE9l.",["Fuegos artificiales","De cada fantasma alcanzado salta una chispa a uno de al lado (mitad de da\xF1o). Pero 15 % menos alcance."],["Fuego de bengala","Los fantasmas alcanzados siguen chispeando 2 s (da\xF1o de chispas con el tiempo). Pero lanza un 30 % m\xE1s lento."]],drohne:["Dron c\xE1lido","Un peque\xF1o dron gira alrededor de la luz y calienta todo lo que roza. A los voladores les hace el doble.",["Enjambre","Un segundo dron gira enfrente, ambos hacen un 20 % menos de da\xF1o. Cada fantasma recibe solo un golpe por ataque. Fuerte contra voladores, m\xE1s d\xE9bil que Turbo contra fantasmas normales."],["Turbo","Gira m\xE1s r\xE1pido, 35 % m\xE1s da\xF1o, zona de calor mayor. M\xE1s fuerte contra fantasmas normales, pero ya no golpea doble a los voladores."]]},ghosts:{gruebel:["Fantasma rumiante","Un fantasma de lo m\xE1s normal."],fluester:["Susurro","Peque\xF1o y r\xE1pido."],zweifel:["Duda","Al disolverse se divide en dos susurros."],schatten:["Sombra","Resistente y dif\xEDcil de frenar. Cuesta 2 de calma."],wolke:["Nube de preocupaci\xF3n","Grande y lenta. Al disolverse estalla en 5 susurros."],abwehr:["Coraza","Lleva un escudo. Las chispas lo rompen m\xE1s r\xE1pido."],schleife:["Bucle de rumiaci\xF3n","Cura a los fantasmas cercanos."],verdraengt:["Represi\xF3n","Invisible. Solo se le puede atacar dentro del alcance de un diario."],flug:["Salto de idea","Vuela en l\xEDnea recta del armario a la cama, por encima de todo."],grossalb:["La Gran Pesadilla","Jefe final de la \xFAltima noche. Pide refuerzos tres veces. Cuesta 10 de calma."],albtraum:["Pesadilla","Jefe. No se puede frenar e invoca fantasmas. Cuesta 5 de calma."]},whispers:["\xBFApagu\xE9 el fuego?","\xBFY si todos hablan de m\xED?","Ma\xF1ana ser\xE1 horrible.","Aquello fue tan vergonzoso.","Total, no lo vas a conseguir.","\xBFPor qu\xE9 dijiste eso?","\xBFQu\xE9 fue ese ruido?","Quedan 4 horas de sue\xF1o. Quedan 3 \u2026","Ese correo sonaba algo enfadado.","\xBFY si de verdad es algo grave?","Todos los dem\xE1s lo tienen controlado.","\xBFCerraste con llave?","\xBFPagaste esa factura?","\xBFY si te quedas dormido?","Seguro que hicieron planes sin ti.","Deber\xEDas haber llamado.","\xBFQu\xE9 pensar\xE1n los vecinos?","\xBFSeguro que la ventana est\xE1 cerrada?","\xBFSe te olvid\xF3 la cita?","Llegas tarde. A todo.","\xBFPor qu\xE9 nadie contesta?","Ma\xF1ana tienes que madrugar.","\xBFEsa mancha del brazo estaba ayer?","\xBFY si no llega el dinero?","Hoy tampoco has hecho nada.","\xBFTe acuerdas de quinto de primaria?","El despertador suena enseguida.","\xBFSe est\xE1 cargando el m\xF3vil?","Todos los dem\xE1s van m\xE1s adelantados.","Psst. \xBFSigues despierto?"],gwhispers:{gruebel:["Pero \xBFpor qu\xE9 \u2026?","Repas\xE9moslo otra vez.","\xBFQu\xE9 podr\xEDas haber hecho distinto?","Espera, hab\xEDa algo m\xE1s."],fluester:["Psst \u2026","Solo un momento \u2026","\xBFHas o\xEDdo eso?","Yo solo digo \u2026"],zweifel:["\xBFEst\xE1s seguro?","Si t\xFA no sabes hacer eso.","Quiz\xE1s s\xED estuvo mal.","\xBFY si te equivocas?"],schatten:["Siempre he estado aqu\xED.","\xBFQu\xE9 hay debajo de la cama?","Ni se te ocurra encender la luz \u2026","En la oscuridad todo parece m\xE1s grande."],wolke:["\xBFY si \u2026 y luego \u2026 y luego?","Todo esto es demasiado.","Algo se est\xE1 gestando.","Las preocupaciones crecen, nunca menguan."],abwehr:["Estoy bien. De verdad.","De eso no se habla.","No es para tanto.","D\xE9jame en paz."],schleife:["Y otra vez desde el principio.","\xBFCocina apagada? \xBFCocina apagada? \xBFCocina apagada?","Siempre lo mismo, siempre lo mismo.","Solo una vuelta m\xE1s."],verdraengt:["Ahora no piensas en eso.","Eso ya lo olvidaste, \xBFno?","Ni siquiera estoy aqu\xED.","Luego. Alg\xFAn d\xEDa."],flug:["Ah, y por cierto \u2026","\xA1Cambio total de tema!","\xBFTe acuerdas de aquella vez?","Zas, ya estoy aqu\xED."],albtraum:["\xBFY si nunca termina?","No puedes huir.","Vuelvo cada noche.","Aqu\xED termina todo pensamiento."],grossalb:["Nunca fuiste suficiente. Nunca lo ser\xE1s.","Todo lo que temes soy yo.","Esta noche es m\xEDa.","Ahora solo quedamos t\xFA y yo."],gold:["Hoy no ha estado tan mal.","Hoy has ayudado a alguien.","Ma\xF1ana es otro d\xEDa.","Has llegado hasta aqu\xED."]},weather:{klar:["Noche despejada","Nada especial."],vollmond:["Luna llena","Las luces con da\xF1o de luz llegan un 15 % m\xE1s lejos."],gewitter:["Tormenta","Las chispas saltan una vez m\xE1s."],regen:["Lluvia","Todo est\xE1 m\xE1s tranquilo: fantasmas un 8 % m\xE1s lentos."],nebel:["Niebla","Todas las luces llegan un 8 % menos lejos, pero cada fantasma da un 15 % m\xE1s de valor."]},phones:{msg:["Mensaje","Los fantasmas cercanos van un 40 % m\xE1s r\xE1pido durante 6 s.","+40 % velocidad"],call:["Llamada","Los fantasmas cercanos reciben un escudo del 30 % de su vida durante 10 s.","+30 % escudo"],feed:["Feed","Los fantasmas cercanos se vuelven invisibles durante 8 s. El diario los descubre.","invisibles"],news:["Noticia","Cura un 20 % a los fantasmas cercanos y reciben un 30 % menos de da\xF1o durante 6 s.","+20 % vida, +30 % armadura"],alarm:["Despertador","Suena fuerte: todos los fantasmas del tablero van un 25 % m\xE1s r\xE1pido durante 12 s.","+25 % velocidad (todos)"]},rarity:{0:["Com\xFAn"],1:["Rara"],2:["\xC9pica"],3:["Legendaria"]},tstats:{power:["de fuerza"],range:["de alcance"],speed:["de velocidad"]},diffs:{easy:["F\xE1cil","Menos fantasmas, sin oleadas crecientes, mejoras de m\xF3vil m\xE1s d\xE9biles y cortas, 20 % m\xE1s valor, casillas especiales casi siempre buenas, 25 de calma."],normal:["Normal","Las oleadas crecen hasta 1,8\xD7. Mejoras de m\xF3vil como siempre, 20 de calma."],hard:["Dif\xEDcil","25 % m\xE1s fantasmas, las oleadas crecen hasta 2,5\xD7, mejoras de m\xF3vil un 30 % m\xE1s fuertes, 10 % menos valor, m\xE1s casillas malas, cada noche una luz cuesta m\xE1s y otra menos, rara vez una bloqueada, 20 de calma."],nightmare:["Pesadilla","50 % m\xE1s fantasmas, las oleadas crecen hasta 3\xD7 y nunca bajan, mejoras de m\xF3vil un 30 % m\xE1s fuertes y permanentes, 20 % menos valor, casillas casi siempre malas, luces m\xE1s caras y a veces una bloqueada, 15 de calma."]},events:{klopf:["Un pensamiento llama","D\xE9jalo entrar: +{mut} de valor, pero hasta el final de la noche cada oleada trae 2 sombras m\xE1s."],tee:["Preparar t\xE9","Levantarse un momento a hacer t\xE9: +2 de calma por {cost} de valor."],fenster:["Abrir la ventana","Aire fresco: la siguiente oleada es un 15 % m\xE1s lenta. Cuesta {cost} de valor."],fotos:["Fotos antiguas","Buenos recuerdos: todas las luces hacen un 20 % m\xE1s de da\xF1o en la siguiente oleada. Cuesta 1 de calma."],gruebeln:["Mejor darle vueltas","Pensar en vez de dormir: +{mut} de valor, pero la siguiente oleada tiene un 20 % m\xE1s de vida."]},charms:{kissen:["Coj\xEDn de peluche","Las lamparitas llegan un 12 % m\xE1s lejos."],sterne:["Estrellas fosforescentes","La luz hace un 10 % m\xE1s de da\xF1o."],socken:["Calcetines suaves","El calor hace un 15 % m\xE1s de da\xF1o."],spieluhr:["Contar ovejas","La respiraci\xF3n tranquila frena 5 puntos m\xE1s."],kerze:["Vela","Las guirnaldas saltan una vez m\xE1s."],lesezeichen:["Marcap\xE1ginas","Los diarios llegan un 15 % m\xE1s lejos."],teddy:["Osito","La primera oleada de cada noche es un 20 % m\xE1s lenta."],kakao:["Cacao","Empiezas cada noche con 2 de calma m\xE1s."],stein:["Piedra de la suerte","Los fantasmas dan un 15 % m\xE1s de valor."],werkzeug:["Destornillador","Mejorar cuesta un 10 % menos."],spardose:["Hucha","Empiezas cada noche con 30 de valor m\xE1s."]},gold:["Buen pensamiento","Raro y r\xE1pido. Si lo atrapas, da mucho valor. Si no, simplemente se va."],ach:{night1:["Primera noche","Supera la noche 1."],night5:["Ojos pesados","Supera la noche 5."],night10:["Ave nocturna","Supera la noche 10."],morning:["Amanecer","Supera las 15 noches."],night20:["Insomnio","Supera la noche 20 en modo sin fin."],perfect:["Noche tranquila","Supera una noche desde la 3 sin perder calma."],purist:["Solo lamparitas","Supera una noche desde la 3 solo con lamparitas."],closecall:["Por los pelos","Supera una noche con exactamente 1 de calma."],gold:["Buen pensamiento","Atrapa un buen pensamiento."],gold10:["Optimista","Atrapa 10 buenos pensamientos."],light:["Luz","Usa el interruptor."],tidy:["Cuarto ordenado","Recoge 5 casillas en una noche."],phone10:["No molestar","Silencia 10 m\xF3viles."],maxed:["A tope","Lleva una luz al nivel IV."],charms5:["Coleccionista","Ten 5 amuletos en una partida."],daily:["Visita diaria","Supera un cuarto del d\xEDa."],hunter:["Cazafantasmas","Disuelve 2000 fantasmas en total."]}},fr:{dtypes:{licht:"Lumi\xE8re",funken:"\xC9tincelles",waerme:"Chaleur"},towers:{nachtlicht:["Veilleuse","Petite lumi\xE8re chaude. Tire vite sur un fant\xF4me.",["Lumi\xE8res s\u0153urs","Tire sur 2 fant\xF4mes \xE0 la fois, 3 au niveau IV. Mais 30 % de d\xE9g\xE2ts en moins par tir."],["R\xE9manence","Les tirs br\xFBlent fort pendant 3 s. Mais tire 25 % plus lentement."]],lampe:["Lampe torche","Faisceau puissant, grande port\xE9e, lente. Vise le fant\xF4me le plus fort.",["Regarder sous le lit","D\xE9g\xE2ts \xD72,5, et encore \xD71,5 contre les cauchemars. Mais 30 % plus lente et 15 % de port\xE9e en moins."],["Vision rayons X","Le faisceau traverse et touche tout sur sa ligne, 20 % de port\xE9e en plus. Mais 30 % de d\xE9g\xE2ts en moins."]],kette:["Guirlande","Les \xE9tincelles sautent de fant\xF4me en fant\xF4me. Brisent les boucliers deux fois plus vite.",["Sapin de No\xEBl entier","Saute vers 2 fant\xF4mes de plus, 4 de plus au niveau IV, et fait 30 % de d\xE9g\xE2ts en plus. Mais 15 % de port\xE9e en moins."],["Plombs qui sautent","D\xE9g\xE2ts quadrupl\xE9s aux boucliers, \xE9tourdit bri\xE8vement. Mais saute une fois de moins."]],atem:["Souffle calme","Ne fait pas de d\xE9g\xE2ts, mais ralentit de 20 % les fant\xF4mes proches.",["Respiration ventrale","40 % de port\xE9e en plus. Mais ralentit de 5 points de moins."],["Retenir son souffle","Toutes les 4 s, arr\xEAte bri\xE8vement le fant\xF4me le plus fort \xE0 port\xE9e. Mais 20 % de port\xE9e en moins."]],waerme:["Bouillotte","Courte port\xE9e, r\xE9chauffe tous les fant\xF4mes autour. Bonne contre les groupes.",["Cabane de couettes","Zone 35 % plus grande. Mais 15 % de d\xE9g\xE2ts en moins."],["Tout juste bouillie","60 % de d\xE9g\xE2ts en plus. Mais zone 15 % plus petite."]],tagebuch:["Journal intime","R\xE9v\xE8le les fant\xF4mes invisibles. Les fant\xF4mes \xE0 port\xE9e subissent 25 % de d\xE9g\xE2ts en plus.",["Carte mentale","50 % de port\xE9e en plus. Mais les d\xE9g\xE2ts en plus ne grandissent plus."],["Noir sur blanc","Les fant\xF4mes prennent encore plus de d\xE9g\xE2ts (+20 points). Mais 20 % de port\xE9e en moins."]],leuchtturm:["Phare","Voit toute la chambre sauf 2 cases juste devant, mais pas \xE0 travers le bazar. Lent, frappe tr\xE8s fort.",["Corne de brume","Le tir \xE9tourdit bri\xE8vement et inflige 40 % des d\xE9g\xE2ts aux fant\xF4mes voisins. Mais 25 % de d\xE9g\xE2ts en moins."],["Lentille de Fresnel","Les fant\xF4mes sous 35 % de vie se dissolvent aussit\xF4t (sauf les boss). Mais 20 % plus lent."]],spieluhr:["Bo\xEEte \xE0 musique","Joue une m\xE9lodie toutes les 5 s : les fant\xF4mes \xE0 port\xE9e s\u2019endorment un instant et s\u2019arr\xEAtent. Pas les boss.",["Berceuse","Les fant\xF4mes dorment 60 % plus longtemps, 15 % de port\xE9e en plus. Mais joue 25 % moins souvent."],["Carrousel","Joue deux fois plus souvent. Mais sommeil 30 % plus court et 10 % de port\xE9e en moins."]],kerze:["Bougie","Pas ch\xE8re. Enflamme les fant\xF4mes : chaque coup ajoute une braise qui br\xFBle 4 s. Les braises s\u2019additionnent.",["Bougie parfum\xE9e","Chaque coup ajoute aussi une braise \xE0 2 fant\xF4mes voisins, 3 au niveau IV. Mais chaque braise br\xFBle 20 % moins fort."],["Rang\xE9e de bougies","4 braises de plus par fant\xF4me, chacune br\xFBle 30 % plus fort. Mais 20 % de port\xE9e en moins."]],lavalampe:["Lampe \xE0 lave","Ne tire pas. Pose des bulles de cire sur le chemin qui \xE9clatent quand un fant\xF4me marche dessus. Les fant\xF4mes volants ne les d\xE9clenchent pas.",["Cire collante","Les bulles collent : 50 % plus lents et 20 % de d\xE9g\xE2ts subis en plus pendant 3 s. Mais 25 % de d\xE9g\xE2ts en moins."],["Gros blob","80 % de d\xE9g\xE2ts en plus et une plus grosse explosion. Mais 2 bulles de moins, pos\xE9es 25 % plus lentement."]],projektor:["Projecteur d\u2019\xE9toiles","Projette des \xE9toiles au sol : les fant\xF4mes dedans ralentissent, subissent plus de d\xE9g\xE2ts et un peu de lumi\xE8re. Les volants tombent un instant.",["Voie lact\xE9e","Ciel \xE9toil\xE9 40 % plus grand. Mais ralentit et marque 30 % moins."],["\xC9toile filante","Toutes les 3 s, une \xE9toile filante frappe fort le fant\xF4me le plus fort du ciel. Mais ciel 20 % plus petit."]],kuscheltier:["Doudou","Ne fait rien lui-m\xEAme, mais les lumi\xE8res juste \xE0 c\xF4t\xE9 font 15 % de d\xE9g\xE2ts en plus.",["Bande de doudous","Les lumi\xE8res voisines font encore 15 points de d\xE9g\xE2ts en plus. Elles ne deviennent pas plus rapides."],["Bisou du soir","Les lumi\xE8res voisines tirent 20 % plus vite, 30 % au niveau IV. Mais 10 points de bonus de d\xE9g\xE2ts en moins."]],wecker:["R\xE9veil","Se charge 5 s puis sonne : des \xE9clairs frappent jusqu\u2019\xE0 5 fant\xF4mes \xE0 port\xE9e et les \xE9tourdissent un instant.",["Bouton snooze","Sonne deux fois plus souvent. Mais 40 % de d\xE9g\xE2ts en moins et \xE9tourdit moiti\xE9 moins longtemps."],["Double cloche","Plus de deux fois plus fort et touche 4 fant\xF4mes de plus. Mais sonne 40 % moins souvent."]],traumfaenger:["Attrape-r\xEAves","Attrape \xE0 chaque vague le fant\xF4me le plus fort \xE0 port\xE9e, enti\xE8rement, sans qu\u2019il se divise. Deux d\xE8s le niveau III. Pas les boss.",["Grand filet","Attrape un fant\xF4me de plus par vague (deux au niveau IV), 20 % de port\xE9e en plus. Ne rend pas de calme."],["Beaux r\xEAves","Chaque fant\xF4me attrap\xE9 rend 1 de calme. Mais seulement 1 capture par vague."]],plasma:["Boule plasma","Maintient des \xE9clairs continus sur jusqu\u2019\xE0 3 fant\xF4mes. Plus un \xE9clair reste sur le m\xEAme fant\xF4me, plus il devient fort (jusqu\u2019au double).",["Main sur la boule","Tous les \xE9clairs sur un fant\xF4me : 60 % de d\xE9g\xE2ts en plus, se charge plus vite et jusqu\u2019\xE0 3,5 fois. Mais une seule cible."],["Boule d\u2019orage","\xC9clairs sur 5 fant\xF4mes, 6 au niveau IV. Mais ils ne se chargent plus."]],wunderkerze:["Cierge magique","Pas cher, courte port\xE9e. Projette vite des \xE9tincelles en \xE9ventail et touche tous les fant\xF4mes dedans.",["Feu d\u2019artifice","De chaque fant\xF4me touch\xE9, une \xE9tincelle saute sur un voisin (moiti\xE9 des d\xE9g\xE2ts). Mais 15 % de port\xE9e en moins."],["Feu de Bengale","Les fant\xF4mes touch\xE9s continuent d\u2019\xE9tinceler 2 s (d\xE9g\xE2ts d\u2019\xE9tincelles dans le temps). Mais projette 30 % plus lentement."]],drohne:["Drone chaud","Un petit drone tourne autour de la lumi\xE8re et r\xE9chauffe tout ce qu\u2019il fr\xF4le. Touche les volants deux fois plus fort.",["Essaim","Un second drone tourne en face, les deux font 20 % de d\xE9g\xE2ts en moins. Un fant\xF4me n\u2019est touch\xE9 qu\u2019une fois par frappe. Fort contre les volants, plus faible que Turbo contre les fant\xF4mes normaux."],["Turbo","Tourne plus vite, 35 % de d\xE9g\xE2ts en plus, zone chaude plus grande. Plus fort contre les fant\xF4mes normaux, mais ne touche plus les volants deux fois."]]},ghosts:{gruebel:["Fant\xF4me ruminant","Un fant\xF4me tout \xE0 fait ordinaire."],fluester:["Murmure","Petit et rapide."],zweifel:["Doute","Se divise en deux murmures quand il est dissip\xE9."],schatten:["Ombre","Coriace et difficile \xE0 ralentir. Co\xFBte 2 de calme."],wolke:["Nuage de soucis","Grand et lent. \xC9clate en 5 murmures quand il est dissip\xE9."],abwehr:["Carapace","Porte un bouclier. Les \xE9tincelles le brisent plus vite."],schleife:["Boucle de rumination","Soigne les fant\xF4mes proches."],verdraengt:["Refoulement","Invisible. Ne peut \xEAtre attaqu\xE9 qu\u2019\xE0 port\xE9e d\u2019un journal intime."],flug:["Coq-\xE0-l\u2019\xE2ne","Vole en ligne droite de l\u2019armoire au lit, par-dessus tout."],grossalb:["Le Grand Cauchemar","Boss final de la derni\xE8re nuit. Appelle des renforts trois fois. Co\xFBte 10 de calme."],albtraum:["Cauchemar","Boss. Impossible \xE0 ralentir, invoque des fant\xF4mes. Co\xFBte 5 de calme."]},whispers:["J\u2019ai bien \xE9teint la plaque ?","Et si tout le monde parlait de moi ?","Demain sera horrible.","C\u2019\xE9tait tellement g\xEAnant, cette fois-l\xE0.","De toute fa\xE7on tu n\u2019y arriveras pas.","Pourquoi tu as dit \xE7a ?","C\u2019\xE9tait quoi, ce bruit ?","Encore 4 heures de sommeil. Encore 3 \u2026","Ce mail avait l\u2019air un peu f\xE2ch\xE9.","Et si c\u2019\xE9tait vraiment grave ?","Tous les autres s\u2019en sortent.","Tu as ferm\xE9 \xE0 cl\xE9 ?","Tu as pay\xE9 cette facture ?","Et si tu ne te r\xE9veilles pas ?","Ils ont s\xFBrement fait des plans sans toi.","Tu aurais d\xFB appeler.","Qu\u2019est-ce que pensent les voisins ?","La fen\xEAtre est vraiment ferm\xE9e ?","Tu as oubli\xE9 le rendez-vous ?","Tu es en retard. Pour tout.","Pourquoi personne ne r\xE9pond ?","Demain tu dois te lever t\xF4t.","Cette tache sur le bras, elle \xE9tait l\xE0 hier ?","Et si l\u2019argent ne suffit pas ?","Tu n\u2019as encore rien fait aujourd\u2019hui.","Tu te souviens du CM2 ?","Le r\xE9veil va bient\xF4t sonner.","Ton t\xE9l\xE9phone charge, au moins ?","Les autres sont tous plus avanc\xE9s.","Psst. Tu ne dors pas encore ?"],gwhispers:{gruebel:["Mais pourquoi \u2026?","On repasse tout une fois de plus.","Qu\u2019aurais-tu pu faire autrement ?","Attends, il y avait autre chose."],fluester:["Psst \u2026","Juste une seconde \u2026","Tu as entendu ?","Je dis \xE7a, je dis rien \u2026"],zweifel:["Tu es s\xFBr ?","Tu n\u2019y arriveras pas de toute fa\xE7on.","C\u2019\xE9tait peut-\xEAtre une erreur.","Et si tu te trompes ?"],schatten:["J\u2019ai toujours \xE9t\xE9 l\xE0.","Qu\u2019y a-t-il sous le lit ?","N\u2019allume surtout pas \u2026","Dans le noir, tout para\xEEt plus grand."],wolke:["Et si \u2026 et puis \u2026 et puis ?","Tout \xE7a devient trop.","Quelque chose se pr\xE9pare.","Les soucis grandissent, jamais l\u2019inverse."],abwehr:["Je vais bien. Vraiment.","On n\u2019en parle pas.","Ce n\u2019est pas si grave.","Laisse-moi tranquille."],schleife:["Et on recommence.","Plaque \xE9teinte ? Plaque \xE9teinte ? Plaque \xE9teinte ?","Toujours pareil, toujours pareil.","Encore un tour."],verdraengt:["Tu n\u2019y penses pas maintenant.","Tu avais oubli\xE9 \xE7a, non ?","Je ne suis m\xEAme pas l\xE0.","Plus tard. Un jour."],flug:["Ah, et au fait \u2026","Rien \xE0 voir !","Tu te souviens, \xE0 l\u2019\xE9poque ?","Hop, me voil\xE0."],albtraum:["Et si \xE7a ne s\u2019arr\xEAtait jamais ?","Tu ne peux pas fuir.","Je reviens chaque nuit.","Toute pens\xE9e finit ici."],grossalb:["Tu n\u2019as jamais \xE9t\xE9 \xE0 la hauteur. Tu ne le seras jamais.","Tout ce qui te fait peur, c\u2019est moi.","Cette nuit m\u2019appartient.","Maintenant, il n\u2019y a plus que nous deux."],gold:["Aujourd\u2019hui n\u2019\xE9tait pas si mal.","Tu as aid\xE9 quelqu\u2019un aujourd\u2019hui.","Demain est un autre jour.","Tu es arriv\xE9 jusqu\u2019ici."]},weather:{klar:["Nuit claire","Rien de sp\xE9cial."],vollmond:["Pleine lune","Les lumi\xE8res \xE0 d\xE9g\xE2ts de lumi\xE8re portent 15 % plus loin."],gewitter:["Orage","Les \xE9tincelles rebondissent une fois de plus."],regen:["Pluie","Tout est plus calme : fant\xF4mes 8 % plus lents."],nebel:["Brouillard","Toutes les lumi\xE8res portent 8 % moins loin, mais chaque fant\xF4me rapporte 15 % de courage en plus."]},phones:{msg:["Message","Les fant\xF4mes proches vont 40 % plus vite pendant 6 s.","+40 % vitesse"],call:["Appel","Les fant\xF4mes proches re\xE7oivent un bouclier de 30 % de leur vie pendant 10 s.","+30 % bouclier"],feed:["Fil d\u2019actu","Les fant\xF4mes proches deviennent invisibles pendant 8 s. Le journal les r\xE9v\xE8le.","invisibles"],news:["Alerte info","Soigne les fant\xF4mes proches de 20 % et r\xE9duit leurs d\xE9g\xE2ts subis de 30 % pendant 6 s.","+20 % vie, +30 % armure"],alarm:["R\xE9veil","Sonne fort : tous les fant\xF4mes du plateau vont 25 % plus vite pendant 12 s.","+25 % vitesse (tous)"]},rarity:{0:["Commune"],1:["Rare"],2:["\xC9pique"],3:["L\xE9gendaire"]},tstats:{power:["de puissance"],range:["de port\xE9e"],speed:["de cadence"]},diffs:{easy:["Facile","Moins de fant\xF4mes, pas de vagues qui grandissent, bonus de t\xE9l\xE9phone plus faibles et plus courts, 20 % de courage en plus, cases sp\xE9ciales surtout bonnes, 25 de calme."],normal:["Normal","Les vagues grandissent jusqu\u2019\xE0 1,8\xD7. Bonus de t\xE9l\xE9phone habituels, 20 de calme."],hard:["Difficile","25 % de fant\xF4mes en plus, vagues jusqu\u2019\xE0 2,5\xD7, bonus de t\xE9l\xE9phone 30 % plus forts, 10 % de courage en moins, plus de mauvaises cases, chaque nuit une lumi\xE8re co\xFBte plus et une autre moins, rarement une bloqu\xE9e, 20 de calme."],nightmare:["Cauchemar","50 % de fant\xF4mes en plus, vagues jusqu\u2019\xE0 3\xD7 qui ne diminuent jamais, bonus de t\xE9l\xE9phone 30 % plus forts et permanents, 20 % de courage en moins, cases surtout mauvaises, lumi\xE8res plus ch\xE8res et parfois une bloqu\xE9e, 15 de calme."]},events:{klopf:["Une pens\xE9e frappe","Laisse-la entrer : +{mut} courage, mais jusqu\u2019\xE0 la fin de la nuit chaque vague am\xE8ne 2 ombres de plus."],tee:["Faire du th\xE9","Se lever un instant pour faire du th\xE9 : +2 calme pour {cost} courage."],fenster:["Ouvrir la fen\xEAtre","De l\u2019air frais : la vague suivante est 15 % plus lente. Co\xFBte {cost} courage."],fotos:["Vieilles photos","De beaux souvenirs : toutes les lumi\xE8res font 20 % de d\xE9g\xE2ts en plus \xE0 la vague suivante. Co\xFBte 1 de calme."],gruebeln:["Ruminer plut\xF4t","R\xE9fl\xE9chir au lieu de dormir : +{mut} courage, mais la vague suivante a 20 % de vie en plus."]},charms:{kissen:["Coussin doudou","Les veilleuses portent 12 % plus loin."],sterne:["\xC9toiles phosphorescentes","La lumi\xE8re fait 10 % de d\xE9g\xE2ts en plus."],socken:["Chaussettes douillettes","La chaleur fait 15 % de d\xE9g\xE2ts en plus."],spieluhr:["Compter les moutons","Le souffle calme ralentit de 5 points de plus."],kerze:["Bougie chauffe-plat","Les guirlandes rebondissent une fois de plus."],lesezeichen:["Marque-page","Les journaux intimes portent 15 % plus loin."],teddy:["Nounours","La premi\xE8re vague de chaque nuit est 20 % plus lente."],kakao:["Chocolat chaud","Tu commences chaque nuit avec 2 de calme en plus."],stein:["Pierre porte-bonheur","Les fant\xF4mes rapportent 15 % de courage en plus."],werkzeug:["Tournevis","Am\xE9liorer co\xFBte 10 % de moins."],spardose:["Tirelire","Tu commences chaque nuit avec 30 de courage en plus."]},gold:["Bonne pens\xE9e","Rare et rapide. Attrape-la pour beaucoup de courage. Sinon, elle repart."],ach:{night1:["Premi\xE8re nuit","Tenir la nuit 1."],night5:["Paupi\xE8res lourdes","Tenir la nuit 5."],night10:["Oiseau de nuit","Tenir la nuit 10."],morning:["Le matin","Tenir les 15 nuits."],night20:["Insomnie","Tenir la nuit 20 en mode sans fin."],perfect:["Nuit calme","Tenir une nuit d\xE8s la 3 sans perdre de calme."],purist:["Que des veilleuses","Tenir une nuit d\xE8s la 3 avec seulement des veilleuses."],closecall:["De justesse","Tenir une nuit avec exactement 1 de calme."],gold:["Bonne pens\xE9e","Attraper une bonne pens\xE9e."],gold10:["Optimiste","Attraper 10 bonnes pens\xE9es."],light:["Lumi\xE8re","Utiliser l\u2019interrupteur."],tidy:["Chambre rang\xE9e","Ranger 5 cases en une nuit."],phone10:["Ne pas d\xE9ranger","Faire taire 10 t\xE9l\xE9phones."],maxed:["\xC0 fond","Amener une lumi\xE8re au niveau IV."],charms5:["Collection","Avoir 5 porte-bonheur dans une partie."],daily:["Visite du jour","R\xE9ussir une chambre du jour."],hunter:["Chasseur de fant\xF4mes","Dissiper 2 000 fant\xF4mes au total."]}}},Op={night1:["Erste Nacht","\xDCberstehe Nacht 1."],night5:["Halb m\xFCde","\xDCberstehe Nacht 5."],night10:["Nachteule","\xDCberstehe Nacht 10."],morning:["Morgen","\xDCberstehe alle 15 N\xE4chte."],night20:["Schlaflos","\xDCberstehe Nacht 20 im Endlosmodus."],perfect:["Ruhige Nacht","\xDCberstehe ab Nacht 3 eine Nacht ohne Ruheverlust."],purist:["Nur Nachtlichter","\xDCberstehe ab Nacht 3 eine Nacht nur mit Nachtlichtern."],closecall:["Knapp","\xDCberstehe eine Nacht mit genau 1 Ruhe."],gold:["Guter Gedanke","Erwische einen guten Gedanken."],gold10:["Optimist","Erwische 10 gute Gedanken."],light:["Licht an","Benutze den Lichtschalter."],tidy:["Aufger\xE4umt","R\xE4um in einer Nacht 5 Felder auf."],phone10:["Nicht st\xF6ren","Schalte 10 Handys stumm."],maxed:["Voll aufgeladen","Bring ein Licht auf Stufe IV."],charms5:["Sammlerherz","Hab 5 Talismane in einem Durchlauf."],daily:["Tagesgast","Schaffe ein t\xE4gliches Zimmer."],hunter:["Geisterj\xE4ger","L\xF6se insgesamt 2.000 Geister auf."]},Ws=Object.keys(Op),rc=n=>{let e=(ac[Vs].ach||{})[n]||Op[n];return{name:e[0],desc:e[1]}};ac.de={weather:Object.fromEntries(Object.entries(hi).map(([n,e])=>[n,[e.name,e.info]])),phones:Object.fromEntries(Object.entries(Gt).map(([n,e])=>[n,[e.name,e.info,e.fx]])),diffs:Object.fromEntries(Object.entries(xn).map(([n,e])=>[n,[e.name,e.info]])),rarity:Object.fromEntries(Object.entries(li).map(([n,e])=>[n,[e.name]])),tstats:Object.fromEntries(Object.entries(bs).map(([n,e])=>[n,[e.name]])),events:Object.fromEntries(Object.entries(Ci).map(([n,e])=>[n,[e.name,e.info]])),charms:Object.fromEntries(Object.entries(ui).map(([n,e])=>[n,[e.name,e.info]])),dtypes:Object.fromEntries(Object.entries(Ht).map(([n,e])=>[n,e.name])),towers:Object.fromEntries(Object.entries(tt).map(([n,e])=>[n,[e.name,e.desc,[e.paths.a.name,e.paths.a.desc],[e.paths.b.name,e.paths.b.desc]]])),ghosts:Object.fromEntries(Object.entries(Le).map(([n,e])=>[n,[e.name,e.info]])),whispers:Ua.slice(),gwhispers:Object.fromEntries(Object.entries(Ba).map(([n,e])=>[n,e.slice()]))};var Vs="de",Oa=()=>Vs,ou=()=>Hb[Vs];function lu(n){Vs=Gr[n]?n:"de";let e=ac[Vs],t=ac.de;for(let i in Ht)Ht[i].name=e.dtypes[i]||t.dtypes[i];for(let i in tt){let[s,a,r,o]=e.towers[i]||t.towers[i],l=tt[i];l.name=s,l.desc=a,l.paths.a.name=r[0],l.paths.a.desc=r[1],l.paths.b.name=o[0],l.paths.b.desc=o[1]}for(let i in Le){let[s,a]=(i==="gold"?e.gold:e.ghosts[i])||t.ghosts[i];Le[i].name=s,Le[i].info=a}for(let[i,s]of[[hi,"weather"],[Gt,"phones"],[xn,"diffs"],[li,"rarity"],[bs,"tstats"],[Ci,"events"],[ui,"charms"]])for(let a in i){let[r,o,l]=(e[s]||{})[a]||t[s][a];i[a].name=r,o!==void 0&&(i[a].info=o),l&&(i[a].fx=l)}Ua.splice(0,Ua.length,...e.whispers);for(let i in Ba)Ba[i]=(e.gwhispers||t.gwhispers)[i]||t.gwhispers[i];typeof document<"u"&&(document.documentElement.lang=Vs)}function A(n,e={}){let t=Bp[Vs][n]??Bp.de[n]??n;return typeof t=="function"?t(e):t.replace(/\{(\w+)\}/g,(i,s)=>e[s]!==void 0?e[s]:i)}function cu(n=document){n.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=A(e.dataset.i18n)),n.querySelectorAll("[data-i18n-title]").forEach(e=>e.title=A(e.dataset.i18nTitle))}var on={url:"https://smkrjeclpgmbknithiqe.supabase.co",key:"sb_publishable_c3MfGT9aDZdh7pR1AGMDzA_UDhLXyqA"},fi=()=>!!(on.url&&on.key);function Ri(){let n={apikey:on.key,"Content-Type":"application/json"};return on.key.startsWith("eyJ")&&(n.Authorization="Bearer "+on.key),n}async function zp(n=20,e=null){let t=e!=null?`&lvl=eq.${e|0}`:"",i=(a,r)=>`select=name,nights,wave,leaked,finished,created_at${a?",lvl":""}${r?",run_id,live,updated_at":""}&order=${a?"lvl.desc,":""}nights.desc,wave.desc,leaked.asc,created_at.asc&limit=${n}${a?t:""}`,s=await fetch(`${on.url}/rest/v1/scores?${i(!0,!0)}`,{headers:Ri()});if(s.ok||(s=await fetch(`${on.url}/rest/v1/scores?${i(!0,!1)}`,{headers:Ri()})),s.ok||(s=await fetch(`${on.url}/rest/v1/scores?${i(!1,!1)}`,{headers:Ri()})),!s.ok)throw new Error(A("lbUnreachable"));return s.json()}async function Gp({name:n,nights:e,wave:t,killed:i,leaked:s,lvl:a=1}){let r={p_name:n,p_nights:e,p_wave:t,p_killed:i,p_leaked:s},o=c=>fetch(`${on.url}/rest/v1/rpc/submit_score`,{method:"POST",headers:Ri(),body:JSON.stringify(c)}),l=await o({...r,p_lvl:a});if(l.status===404&&(l=await o(r)),!l.ok){let c=await l.text();throw new Error(/zu schnell/.test(c)?A("lbWait"):A("lbFailed"))}}var hu=!1,Hp=()=>!hu;async function Vp({run:n,token:e,name:t,nights:i,wave:s,killed:a,leaked:r,lvl:o=1,live:l=!0}){if(hu)return!1;let c=await fetch(`${on.url}/rest/v1/rpc/live_score`,{method:"POST",headers:Ri(),body:JSON.stringify({p_run:n,p_token:e,p_name:t,p_nights:i,p_wave:s,p_killed:a,p_leaked:r,p_lvl:o,p_live:l})});if(c.status===404)return hu=!0,!1;if(!c.ok){let u=await c.text();throw new Error(/zu schnell/.test(u)?A("lbWait"):A("lbFailed"))}return!0}async function Wp(n){let e=await fetch(`${on.url}/rest/v1/scores?select=name,nights,wave,leaked,finished,lvl,run_id,live,updated_at&run_id=eq.${encodeURIComponent(n)}`,{headers:Ri()});return e.ok&&(await e.json())[0]||null}async function $p(n,e=20){let t=`select=name,won,wave,ruhe,killed&day=eq.${encodeURIComponent(n)}&order=won.desc,wave.desc,ruhe.desc,killed.desc,created_at.asc&limit=${e}`,i=await fetch(`${on.url}/rest/v1/daily_scores?${t}`,{headers:Ri()});if(!i.ok)throw new Error(A("lbUnreachable"));return i.json()}async function qp({day:n,name:e,won:t,wave:i,ruhe:s,killed:a}){let r=await fetch(`${on.url}/rest/v1/rpc/submit_daily`,{method:"POST",headers:Ri(),body:JSON.stringify({p_day:n,p_name:e,p_won:t,p_wave:i,p_ruhe:s,p_killed:a})});if(!r.ok){let o=await r.text();throw new Error(/zu schnell/.test(o)?A("lbWait"):A("lbFailed"))}}var Vb="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";function Xp(){let n=new Uint32Array(8);return crypto.getRandomValues(n),Array.from(n,e=>Vb[e%32]).join("")}var Yp=n=>String(n||"").toUpperCase().replace(/[^0-9A-Z]/g,"").slice(0,8),uu=n=>n.slice(0,4)+"-"+n.slice(4);async function jp(n,e){if(!(await fetch(`${on.url}/rest/v1/rpc/save_game`,{method:"POST",headers:Ri(),body:JSON.stringify({p_code:n,p_data:e})})).ok)throw new Error(A("lbFailed"))}async function Zp(n){let e=await fetch(`${on.url}/rest/v1/rpc/load_game`,{method:"POST",headers:Ri(),body:JSON.stringify({p_code:n})});if(!e.ok)throw new Error(A("lbUnreachable"));return e.json()}var du=[{v:"0.27.4",d:"2026-12-17",de:["W\xE4rme-Drohne: Die Pfade erkl\xE4ren jetzt klar, wann welcher besser ist. Schwarm ist stark gegen Fliegende, Turbo gegen normale Geister."],en:["Warm Drone: the paths now clearly say when each one is better. Swarm is strong against flyers, Turbo against normal ghosts."]},{v:"0.27.3",d:"2026-12-17",de:["Klicks auf Pause und Tempo kommen jetzt zuverl\xE4ssig an.","Beim Platzieren eines Lichts lassen die Infos oben links Klicks durch, du kannst also auch dahinter bauen.","Der Leuchtturm hellt nicht mehr das ganze Zimmer auf, er hat nur noch einen kleinen Schein.","Auf Einfach und Normal: Kommt ein unsichtbarer Geist ans Bett und es steht kein Tagebuch, h\xE4lt das Spiel an und erkl\xE4rt, was hilft."],en:["Clicks on Pause and Speed now register reliably.","While placing a light, the info at the top left lets clicks through, so you can build behind it.","The lighthouse no longer lights up the whole room, it only has a small glow.","On Easy and Normal: if an invisible ghost reaches your bed and there is no Diary, the game pauses and explains what helps."]},{v:"0.27.2",d:"2026-12-16",de:["Die Geister haben viel mehr zu sagen: 18 neue allgemeine Spr\xFCche und eigene Spr\xFCche f\xFCr jede Geisterart, auch f\xFCr die Bosse und den guten Gedanken.","Neue Sprechblasen: halbdurchsichtige Gedankenblasen mit einem Schein in der Farbe des Geistes."],en:["Ghosts have a lot more to say: 18 new general lines plus their own lines for every ghost type, including bosses and the good thought.","New speech bubbles: translucent thought bubbles with a glow in the ghost\u2019s colour."]},{v:"0.27.1",d:"2026-12-16",de:["Mit der Maus \xFCber einem Handy siehst du, was es gerade bei den Geistern bewirkt und dass Antippen es stumm schaltet."],en:["Hovering a phone shows what it does to ghosts right now, and that tapping it silences it."]},{v:"0.27.0",d:"2026-12-16",de:["Zwei neue Funken-Lichter: Die Plasmakugel h\xE4lt Dauerblitze auf bis zu 3 Geister, die immer st\xE4rker werden, je l\xE4nger sie am selben Geist bleiben. Die Wunderkerze ist billig und spr\xFCht schnell Funken in einen F\xE4cher.","Beide haben zwei Pfade mit Vor- und Nachteilen wie die anderen Lichter."],en:["Two new spark lights: the Plasma Ball holds lasting bolts on up to 3 ghosts that grow stronger the longer they stay on the same ghost. The Sparkler is cheap and quickly sprays sparks in a fan.","Both have two paths with upsides and downsides like the other lights."]},{v:"0.26.5",d:"2026-12-16",de:["Echte Spezialisierungen ab Stufe III: Jeder Pfad macht ein, zwei Werte deutlich besser und daf\xFCr einen anderen schlechter, zum Beispiel mehr Schaden, aber langsamer. Beim Dr\xFCberfahren siehst du Besseres in Gr\xFCn und Schlechteres in Rot.","Die beiden Pfade kosten jetzt unterschiedlich viel."],en:["Real specializations from level III: each path makes one or two stats much better and another one worse, for example more damage but slower. Hovering shows better values in green and worse in red.","The two paths now cost different amounts."]},{v:"0.26.4",d:"2026-12-16",de:["Kommt mitten im Spiel eine neue Version, zeigt der Hinweis gleich an, was neu ist."],en:["When a new version arrives mid-game, the notice shows right away what is new."]},{v:"0.26.3",d:"2026-12-16",de:["Bei der Pfadwahl auf Stufe III zeigt das Licht beim Dr\xFCberfahren schon, welche Werte sich \xE4ndern. Besser in Gr\xFCn, schlechter in Rot.","Im Licht-Fenster stehen jetzt auch Bet\xE4ubung, Schaden daneben, Aufl\xF6sen, Schild- und Boss-Schaden und Durchschlag."],en:["When choosing a path at level III, hovering a path already shows which stats change. Better in green, worse in red.","The light panel now also lists stun, splash damage, dissolving, shield and boss damage and piercing."]},{v:"0.26.2",d:"2026-12-16",de:["Die Bilder der Lichter im Tooltip sind jetzt gro\xDF und nah statt winzig und weit weg."],en:["Light pictures in the tooltip are now big and close instead of tiny and far away."]},{v:"0.26.1",d:"2026-12-16",de:["\xDCber Lichter im Nacht-Info-Block erscheint jetzt eine Karte mit Bild, wie bei den Geistern.","Die Nacht-Infos sind ordentlicher: \xDCberschrift in eigener Zeile, darunter die Lichter und Geister sauber nebeneinander aufgelistet."],en:["Hovering lights in the night info now shows a card with a picture, like the ghosts.","The night info is tidier: heading on its own line, lights and ghosts neatly listed below it."]},{v:"0.26.0",d:"2026-12-16",de:["Zum Start jeder Nacht zeigt eine \xDCbersicht das Thema und alle Geister der Nacht mit Bild, und was gut und schwach gegen sie ist.","Geister werden in jedem neuen Durchlauf wieder vorgestellt, nicht nur einmal f\xFCr immer.","Im Men\xFC l\xE4sst sich die Geister-\xDCbersicht abschalten.","Die Nacht-Infos oben links (Thema, Preise der Lichter, Geister heute Nacht) sind eigene Bl\xF6cke im Stil der Wellenliste. \xDCber Geister und Lichter darin erscheint ihr Tooltip."],en:["At the start of every night an overview shows the theme and all ghosts of the night with pictures, and what works well or poorly against them.","Ghosts are introduced again in every new run, not just once forever.","The ghost overview can be turned off in the menu.","The night info at the top left (theme, light prices, ghosts tonight) are separate blocks in the style of the wave list. Hovering ghosts and lights there shows their tooltip."]},{v:"0.25.3",d:"2026-12-16",de:["Neue Upgrade-Preise: Stufe II ist g\xFCnstiger, jede weitere Stufe deutlich teurer als die davor, Stufe IV ist der teuerste Schritt. Insgesamt etwas billiger als vorher.","Wird ein Licht in einer Nacht teurer oder billiger (Hart, Nightmare), gilt das jetzt auch f\xFCr seine Upgrades."],en:["New upgrade prices: level II is cheaper, each further level costs clearly more than the one before, level IV is the most expensive step. A bit cheaper overall.","When a light costs more or less in a night (Hard, Nightmare), that now applies to its upgrades too."]},{v:"0.25.2",d:"2026-12-16",de:["Lichter neu abgestimmt: Sternenprojektor (Dauerschaden), W\xE4rme-Drohne und W\xE4rmflasche etwas schw\xE4cher. Lichterkette st\xE4rker, Weihnachtsbaum-Pfad mit 30 % mehr Schaden. Lavalampe st\xE4rker, Klebewachs weniger geschw\xE4cht. Spieluhr billiger (80 Mut) und Geister schlafen l\xE4nger."],en:["Lights rebalanced: Star Projector (lasting damage), Warmth Drone and Hot-Water Bottle a bit weaker. Fairy Lights stronger, Christmas Tree path with 30 % more damage. Lava Lamp stronger, Sticky Wax weakened less. Music Box cheaper (80 courage) and ghosts sleep longer."]},{v:"0.25.1",d:"2026-12-16",de:["Klarere Worte bei den Geistern: statt \u201Eh\xE4lt aus\u201C steht jetzt \u201Ewirkt kaum\u201C oder \u201Ewirkt etwas schw\xE4cher\u201C."],en:["Clearer words on ghosts: instead of \u201Cshrugs off\u201D it now says \u201Cbarely works\u201D or \u201Cworks a bit less\u201D."]},{v:"0.25.0",d:"2026-12-16",de:["Themen-N\xE4chte: Jede Nacht hat ein Thema (Dunkle Ecken, Gedankenkarussell, Sorgensturm), jede Welle bringt einen weiteren Geist des Themas. Sp\xE4ter kommen zwei oder alle Themen gemischt, auf Hart und Nightmare fr\xFCher.","Resistenzen sind deutlich sp\xFCrbarer: Jeder Geist hat eine klare Schw\xE4che und eine Schadensart, die er gut aush\xE4lt.","Neue Geister werden vor der Welle mit Bild vorgestellt, samt was gut und was schwach gegen sie ist.","Im Kaufmen\xFC zeigt ein gr\xFCner Rand, welche Lichter heute Nacht empfohlen sind, ein roter, welche schwach sind. Das Thema steht oben links.","Eigene Tooltips im Spiel-Look direkt an der Maus, auch f\xFCr besondere Felder. \xDCber einem Geist in der Wellenliste erscheint seine Karte mit Bild."],en:["Theme nights: every night has a theme (Dark Corners, Thought Carousel, Worry Storm), and each wave brings one more ghost of the theme. Later two or all themes mix, earlier on Hard and Nightmare.","Resistances matter much more: every ghost has a clear weakness and a damage type it shrugs off.","New ghosts are introduced with a picture before the wave, including what works well and what is weak against them.","In the shop a green edge shows which lights are recommended tonight, a red one which are weak. The theme is shown at the top left.","Own tooltips in the game\u2019s look, right at the mouse, also for special tiles. Hovering a ghost in the wave list shows its card with a picture."]},{v:"0.24.1",d:"2026-12-16",de:["Leuchtturm: Die Felder, die er wegen Kram nicht sieht, werden schon beim Platzieren rot angezeigt, nicht erst wenn er steht."],en:["Lighthouse: the tiles it cannot see because of clutter are shown in red while you place it, not only once it stands."]},{v:"0.24.0",d:"2026-12-16",de:["Neues Startfenster: oben \u201ESpielen\u201C (Weiter, Neuer Durchlauf, T\xE4gliches Zimmer) mit kurzer Erkl\xE4rung je Knopf, darunter \u201EMehr\u201C, die Anleitung zum Aufklappen.","Die Liste oben links ist in kleine Bl\xF6cke geteilt (Welle, Handy-Buffs, Nacht). Am Handy l\xE4uft immer einer durch, Antippen springt weiter.","\xDCberall hei\xDFt es jetzt \u201ELichter\u201C statt \u201ET\xFCrme\u201C.","Das Kaufmen\xFC leuchtet am Anfang deutlich kr\xE4ftiger."],en:["New start window: \u201CPlay\u201D at the top (Continue, New run, Daily room) with a short note on each button, \u201CMore\u201D below, and the how-to as a fold-out.","The list at the top left is split into small blocks (wave, phone buffs, night). On phones one at a time rotates through, tap to skip.","Everything now says \u201Clights\u201D instead of \u201Ctowers\u201D.","The shop glows much more strongly at the start."]},{v:"0.23.0",d:"2026-12-16",de:["Erste Schritte: Beim Start eines Durchlaufs wartet die erste Welle, bis du auf den gro\xDFen Knopf in der Mitte dr\xFCckst, auch mit \u201EAuto\u201C.","Kurze Hinweise beim allerersten Spiel: wie man Lichter aufstellt, die Welle startet und Lichter aufwertet. Das Kaufmen\xFC leuchtet, bis dein erstes Licht steht.","Neu im Men\xFC: diese Neuigkeiten."],en:["First steps: at the start of a run the first wave waits until you press the big button in the middle, even with \u201CAuto\u201D.","Short tips in your very first game: how to place lights, start the wave and upgrade lights. The shop glows until your first light stands.","New in the menu: these news."]},{v:"0.22.1",d:"2026-12-16",de:["Behoben: Das Spiel hing sich beim Aufwerten mancher neuer Lichter (z. B. Lavalampe) auf Stufe II auf.","Talismane: Du kannst nach einer Nacht frei umw\xE4hlen. Es z\xE4hlt der, der beim Start der n\xE4chsten Nacht ausgew\xE4hlt ist."],en:["Fixed: the game froze when upgrading some new lights (e.g. Lava Lamp) to level II.","Charms: after a night you can switch freely. The one selected when the next night starts counts."]},{v:"0.22.0",d:"2026-12-16",de:["Live-Bestenliste: Gib beim Start einen Namen ein und dein Run steht sofort in der Liste, nach jeder Welle aktualisiert. Laufende Runs tragen \u201E\u25CF live\u201C.","Die Bestenliste l\xE4sst sich nach Schwierigkeit filtern, \u201EAlle\u201C bleibt die Standardansicht."],en:["Live leaderboard: enter a name at the start and your run shows up right away, updated after every wave. Running runs carry \u201C\u25CF live\u201D.","The leaderboard can be filtered by difficulty, \u201CAll\u201D stays the default view."]},{v:"0.21.0",d:"2026-12-16",de:["Am Handy ist das Kaufmen\xFC ein Fach zum Ausklappen.","Am Handy pausiert das Spiel, w\xE4hrend du baust. Das l\xE4sst sich im Fach mit \u201E\u23F8 beim Bauen\u201C abschalten."],en:["On phones the shop is a drawer you can pull open.","On phones the game pauses while you build. Turn it off in the drawer with \u201C\u23F8 while building\u201D."]},{v:"0.20.1 \u2013 0.20.4",d:"2026-12-16",de:["Kaufmen\xFC immer offen, mit Kategorien und einem Schalter f\xFCr die Beschreibungen.","Der Auto-Knopf ist dunkel, sein Ring zeigt gut sichtbar, wann die n\xE4chste Welle kommt.","Behoben: Liste der Lichter am iPhone wieder wischbar, Kamera springt nicht mehr beim Umschalten der Texte."],en:["The shop is always open, with categories and a switch for descriptions.","The Auto button is dark, and its ring clearly shows when the next wave comes.","Fixed: the list of lights scrolls again on iPhone, and the camera no longer jumps when toggling texts."]},{v:"0.20.0",d:"2026-12-16",de:["Acht neue Lichter: Kerze, Spieluhr, Lavalampe (legt Wachsblasen als Minen auf den Weg), Sternenprojektor, Kuscheltier, Wecker, Traumf\xE4nger und W\xE4rme-Drohne.","Der Talisman \u201ESpieluhr\u201C hei\xDFt jetzt \u201ESch\xE4fchen z\xE4hlen\u201C."],en:["Eight new lights: Candle, Music Box, Lava Lamp (lays wax bubbles as mines on the path), Star Projector, Teddy Bear, Alarm Clock, Dreamcatcher and Warm Drone.","The charm \u201CMusic Box\u201D is now called \u201CCounting Sheep\u201D."]},{v:"0.19.0",d:"2026-12-16",de:["Einfache Grafik im Men\xFC f\xFCr schw\xE4chere Ger\xE4te, und das Spiel l\xE4uft insgesamt fl\xFCssiger.","Das Kaufmen\xFC sitzt rechts, sortiert nach Kategorien.","Die Liste oben links (Welle, Buffs, Preise) erscheint kurz zum Start und l\xE4sst sich ein- und anheften.","Der Auto-Knopf zeigt mit einem Ring, wann die n\xE4chste Welle startet."],en:["Simple graphics in the menu for weaker devices, and the game runs smoother overall.","The shop sits on the right, sorted by category.","The list at the top left (wave, buffs, prices) shows briefly at the start and can be toggled and pinned.","The Auto button shows with a ring when the next wave starts."]},{v:"0.18.0 \u2013 0.18.2",d:"2026-12-16",de:["Jede Nacht k\xF6nnen Geister st\xE4rker, schneller oder gef\xE4hrlicher sein. Das steht unter der Wellenliste.","Kram auf dem Boden versperrt dem Leuchtturm die Sicht, verdeckte Felder werden rot.","Auf Hart und Nightmare ist manchmal ein Licht f\xFCr die Nacht gesperrt. Es bleibt aber immer schaffbar."],en:["Each night ghosts may be stronger, faster or more dangerous. It is shown under the wave list.","Clutter on the floor blocks the Lighthouse\u2019s view, hidden tiles turn red.","On Hard and Nightmare a light is sometimes locked for the night. It always stays beatable."]},{v:"0.17.0 \u2013 0.17.2",d:"2026-12-16",de:["Besondere Felder ab Nacht 5 machen Lichter darauf st\xE4rker oder schw\xE4cher.","Neues Licht Leuchtturm, der fast das ganze Zimmer sieht, und neuer Geist Gedankensprung, der direkt zum Bett fliegt.","Einstellungen \xF6ffnen sich als Fenster, Preise der Lichter bleiben sichtbar."],en:["Special tiles from night 5 make lights on them stronger or weaker.","New light Lighthouse, which sees almost the whole room, and new ghost Leap of Thought, which flies straight to the bed.","Settings open as a window, light prices of the night stay visible."]},{v:"0.16.0 \u2013 0.16.1",d:"2026-12-15",de:["Schwierigkeitsstufen Einfach, Normal, Hart und Nightmare. Die Stufe steht auch in der Bestenliste.","Das Men\xFC pausiert das Spiel."],en:["Difficulty levels Easy, Normal, Hard and Nightmare. The level is also shown on the leaderboard.","The menu pauses the game."]},{v:"0.15.0 \u2013 0.15.4",d:"2026-12-15",de:["Die Wellen passen sich an: L\xE4uft es gut, kommen mehr Geister. Zus\xE4tzliche Geister geben keinen Mut.","Talismane, die du schon hast, kommen seltener und wirken gestapelt schw\xE4cher.","Upgrade-Wege haben jetzt Namen statt A und B.","Nach einem Update meldet das Spiel, dass es eine neue Version gibt."],en:["Waves adapt: if things go well, more ghosts come. Extra ghosts give no courage.","Charms you already have show up less often and stack weaker.","Upgrade paths now have names instead of A and B.","After an update the game tells you a new version is available."]},{v:"0.14.0",d:"2026-12-15",de:["F\xFCnf Arten von Handys mit Effekten auf Zeit. Was ein Handy tut, siehst du erst, wenn es klingelt."],en:["Five kinds of phones with timed effects. You only see what a phone does once it rings."]},{v:"0.13.0",d:"2026-12-15",de:["Neuer Look f\xFCrs Zimmer: Dielen, Teppiche und W\xE4nde, die zur Kamera hin niedriger werden."],en:["New room look: floorboards, rugs and walls that get lower toward the camera."]},{v:"\u2264 0.12",d:"2026-12-15",de:["Spielstand-Code, um im anderen Browser weiterzuspielen.","Lichtschalter, Kram wegr\xE4umen, Handys, Wetter, Angebote zwischen den Wellen, guter Gedanke, Talismane, Herzschlag bei wenig Ruhe, t\xE4gliches Zimmer und Errungenschaften.","Deutsch, Englisch, Spanisch und Franz\xF6sisch.","Bestenliste, Handy-Oberfl\xE4che, Nacht 15 als gro\xDFes Finale mit optionalem Endlosmodus.","Sechs Lichter mit drei Schadensarten und Upgrade-Wegen, Geister mit Spezialf\xE4higkeiten und Resistenzen.","Die erste spielbare Version von Nachtlicht."],en:["Save code to keep playing in another browser.","Light switch, clearing clutter, phones, weather, offers between waves, good thought, charms, heartbeat at low calm, daily room and achievements.","German, English, Spanish and French.","Leaderboard, phone layout, night 15 as the big finale with optional endless mode.","Six lights with three damage types and upgrade paths, ghosts with special abilities and resistances.","The first playable version of Nachtlicht."]}],Hr=du[0].v;var I=n=>document.getElementById(n),Gu="nachtlicht-v1",Mm={};try{Mm=JSON.parse(localStorage.getItem(Gu)||"{}")}catch{}var D=Object.assign({best:0,night:1,bonus:0,auto:!1,info:!0,seenTypes:[],finished:!1,total:{killed:0,leaked:0},charms:[],ach:{},life:{killed:0,gold:0,phones:0}},Mm);lu(D.lang||Fp());var ut=()=>{try{localStorage.setItem(Gu,JSON.stringify(D))}catch{}Sm()},Kp=0,Ha="",Wb=()=>{let n=new Date,e=t=>String(t).padStart(2,"0");return`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())}-${e(n.getHours())}-${e(n.getMinutes())}-${e(n.getSeconds())}`};function Sm(n){!D.cloud||!fi()||(clearTimeout(Kp),Kp=setTimeout(async()=>{try{await jp(D.cloud,D),Ha=Wb()}catch{Ha=""}let e=document.getElementById("cloudStatus");e&&(e.textContent=Ha?A("codeSynced",{t:Ha}):A("lbUnreachable"))},n?50:3e3))}var Hu=matchMedia("(prefers-reduced-motion: reduce)").matches,Mt=new kr({antialias:!D.low,powerPreference:"high-performance"});Mt.setPixelRatio(D.low?1:Math.min(2,devicePixelRatio));Mt.outputColorSpace=$t;Mt.shadowMap.enabled=!D.low;Mt.shadowMap.type=Us;Mt.shadowMap.autoUpdate=!1;var qr=!0,fu=0,Jp="";Mt.domElement.id="view";document.body.prepend(Mt.domElement);var yi=new xa;yi.background=new $e(527126);yi.fog=new lr(527126,18,42);var bn=new dn(45,1,.1,200),jn=new nc(bn,Mt.domElement);jn.enableDamping=!0;jn.maxPolarAngle=1.25;jn.minDistance=6;jn.maxDistance=40;jn.mouseButtons={LEFT:0,MIDDLE:1,RIGHT:2};var Eu=new Ma(6978761,1182748,.9),Au=new wr(2236996,.6);yi.add(Eu,Au);var Ts=new Sa(11188479,1.6);Ts.castShadow=!0;Ts.shadow.mapSize.set(2048,2048);Ts.shadow.bias=-8e-4;yi.add(Ts,Ts.target);var Qi=matchMedia("(pointer: coarse)").matches,Vu=()=>innerWidth<=760||innerHeight<=500;function Wu(){document.documentElement.style.setProperty("--hdr",document.querySelector("header").offsetHeight+"px");let n=innerWidth,e=innerHeight;Mt.setSize(n,e),bn.aspect=n/e,bn.updateProjectionMatrix(),Hm(),typeof w<"u"&&w&&Tm()}function Tm(){let n=w.level,e=bn.aspect*(1-Gm()/innerWidth),t=e<.85,i=(t?n.H:n.W)+2,s=(t?n.W:n.H)+2,a=oi.degToRad(bn.fov/2),r=Math.atan(Math.tan(a)*e),o=Math.max(i/2/Math.tan(r),s/2*.9/Math.tan(a))+s*(t?.1:.25);Vu()&&(o*=t?1:innerHeight<=500?1.25:1.12);let l=t?new U(.62,.78,0):new U(0,.8,.6);jn.target.set(t?.4:0,0,t?0:.5),bn.position.copy(jn.target).addScaledVector(l.normalize(),o),jn.maxDistance=Math.max(40,o*1.6);let c=w.weather==="nebel"?.62:1;yi.fog.near=o*.7*c,yi.fog.far=o*1.9*c,jn.update()}addEventListener("resize",Wu);Wu();var Em=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let i=new ds(n);return i.colorSpace=$t,i})(),gi=(n,e=.5)=>new Ne({map:Em,color:n,transparent:!0,opacity:e,blending:zt,depthWrite:!1}),It=new $i(1,1),Pe=(n,e={})=>new nn({color:n,roughness:.85,metalness:.05,...e}),w=null,it=null,$u=0,qu=0,Es=1,Ie=!1,wt=null,ht=null,Ii=new Map,vi=new Map,js=[],gc=new Map,jr=new Map,Ss=null,uc=6,qs=0,Yn=null,Xn=null,Xs=null,Pi=null,bt=0,ct=(n,e,t=0)=>new U(n-$u,t,e-qu);function $b(){it&&(yi.remove(it),it.traverse(m=>{m.geometry&&m.geometry!==It&&m.geometry.dispose()})),Ii.clear(),vi.clear(),gc.clear(),jr.clear(),js.length=0,it=new lt,yi.add(it);let n=w.level;$u=(n.W-1)/2,qu=(n.H-1)/2;let e=$n(n.seed),t=new G(new Ze(n.W+3,.2,n.H+3),Pe(1317420));t.position.y=-.42,t.receiveShadow=!0,it.add(t);let i=[],s=[];for(let m=0;m<n.H;m++)for(let h=0;h<n.W;h++){let v=n.grid[m*n.W+h];(v===ji||v===ci?i:s).push([h,m,v])}let a=new Ut,r=new hs(new Ze(1,.32,1),Pe(3811874),i.length);i.forEach(([m,h],v)=>{a.position.copy(ct(m,h,-.165)),a.updateMatrix(),r.setMatrixAt(v,a.matrix)}),r.receiveShadow=!0,it.add(r);let o=new G(new $i(n.W,n.H),new nn({map:qb(n,e),roughness:.8,metalness:0,alphaTest:.5}));o.rotation.x=-Math.PI/2,o.position.set(0,.001,0),o.receiveShadow=!0,it.add(o),Yb(n,e);let l=new hs(new Ze(1,.12,1),Pe(8023966,{emissive:2760517}),s.length);s.forEach(([m,h],v)=>{a.position.copy(ct(m,h,-.3)),a.updateMatrix(),l.setMatrixAt(v,a.matrix),l.setColorAt(v,new $e(8023966).multiplyScalar(.9+e()*.15))}),l.receiveShadow=!0,it.add(l);let c=[8014684,4156794,9075274,4935546,6963007];for(let m=0;m<26;m++){let h=Math.floor(e()*4),v=h<2?-1.4+e()*(n.W+1.8):h===2?-1.5:n.W+.5,f=h>=2?-1.4+e()*(n.H+1.8):h===0?-1.5:n.H+.5,g=.12+e()*.3,x=new G(new Ze(.3+e()*.5,g,.3+e()*.4),Pe(c[m%5]));x.position.copy(ct(v,f,-.32+g/2)),x.rotation.y=e()*3,x.castShadow=!0,it.add(x)}for(let m of n.clutter){let h=Zb(m);h.position.copy(ct(m.x,m.y,0)),h.rotation.y=m.rot,h.traverse(v=>{v.isMesh&&(v.castShadow=!0,v.receiveShadow=!0)}),it.add(h),gc.set(m.x+","+m.y,h)}if(Ss=null,w.weather==="regen"&&!Hu){let h=new Float32Array(2100);for(let f=0;f<700;f++)h[f*3]=(e()-.5)*(n.W+4),h[f*3+1]=e()*9,h[f*3+2]=(e()-.5)*(n.H+4);let v=new qt;v.setAttribute("position",new dt(h,3)),Ss=new pr(v,new ba({color:10467583,size:.06,transparent:!0,opacity:.55,depthWrite:!1})),Ss.visible=!D.low,it.add(Ss)}Ts.intensity=w.weather==="vollmond"?2.6:w.weather==="nebel"?1.1:1.6,n.spawns.forEach(([m,h])=>{let v=new lt,f=new G(new Ze(.9,1.5,.55),Pe(2760752));f.position.y=.45,f.castShadow=!0,v.add(f);let g=new G(new Ze(.06,1.2,.58),new Ne({color:11832575}));g.position.y=.45,v.add(g);let x=new G(It,gi(10185727,.9));x.rotation.x=-Math.PI/2,x.scale.setScalar(2.2),x.position.y=-.22,v.add(x),v.position.copy(ct(m,h,0)),m===0?v.rotation.y=Math.PI/2:h===0?v.rotation.y=0:v.rotation.y=Math.PI,m===0?v.position.x-=.2:h===0?v.position.z-=.2:v.position.z+=.2,it.add(v)});{let[m,h]=n.goal,v=new lt,f=new G(new Ze(1.5,.3,1.1),Pe(7231041));f.position.y=-.05;let g=new G(new Ze(1.4,.2,1),Pe(14673130));g.position.y=.2;let x=new G(new Ze(.95,.24,1.04),Pe(4026024));x.position.set(-.25,.24,0);let S=new G(new Ze(.32,.14,.75),Pe(16184042));S.position.set(.5,.36,0);let M=new G(new Ze(.12,.8,1.1),Pe(7231041));M.position.set(.74,.25,0);let R=new G(new Ge(.13,16,12),Pe(11565642));R.position.set(.2,.42,.25);for(let y of[f,g,x,S,M,R])y.castShadow=!0,y.receiveShadow=!0,v.add(y);let E=new G(It,gi(16765578,.55));E.rotation.x=-Math.PI/2,E.scale.setScalar(3.2),E.position.y=-.22,v.add(E),v.position.copy(ct(m,h,0)),v.position.x+=.35,it.add(v),Pi={g:v,glow:E,shake:0}}let u=n.routes.length*6;Yn=new hs(new Ge(.06,8,6),new Ne({color:13150463,transparent:!0,opacity:.8}),u),Yn.userData.items=[],n.routes.forEach(m=>{for(let h=0;h<6;h++)Yn.userData.items.push({ro:m,d:h/6*m.len})}),Yn.visible=!D.low,it.add(Yn),Xn=new G(It,new Ne({color:8188064,transparent:!0,opacity:.35,depthWrite:!1})),Xn.rotation.x=-Math.PI/2,Xn.scale.setScalar(.96),Xn.visible=!1,it.add(Xn),Xs=new G(new In(.96,1,64),new Ne({color:16777215,transparent:!0,opacity:.45,side:yt,depthWrite:!1})),Xs.rotation.x=-Math.PI/2,Xs.visible=!1,it.add(Xs);let p=Math.max(n.W,n.H*1.4);Tm(),Ts.position.set(-n.W*.4,14,-n.H*.6);let d=Ts.shadow.camera;d.left=-p,d.right=p,d.top=p,d.bottom=-p,d.near=1,d.far=50,d.updateProjectionMatrix()}var Qp=[["#7a3b4c","#c98a6a"],["#2f5170","#9fc0d8"],["#4f6b45","#d8c98a"],["#6e5a2f","#e0c890"],["#54407a","#c9a8ff"],["#7a4a2a","#e8b07a"]];function qb(n,e){let i=document.createElement("canvas");i.width=n.W*64,i.height=n.H*64;let s=i.getContext("2d"),a=64/3;for(let l=0;l<i.height;l+=a){let c=-e()*64*3;for(;c<i.width;){let u=64*(2+e()*3),p=30+e()*10,d=22+e()*8;s.fillStyle=`hsl(${d},${32+e()*10}%,${p}%)`,s.fillRect(c,l,u,a),s.strokeStyle="rgba(30,18,10,.18)",s.lineWidth=1;for(let m=0;m<3;m++){let h=l+3+e()*(a-6);s.beginPath(),s.moveTo(c,h),s.bezierCurveTo(c+u*.3,h+2,c+u*.6,h-2,c+u,h+e()*2),s.stroke()}s.fillStyle="rgba(20,12,6,.55)",s.fillRect(c,l,2,a),c+=u}s.fillStyle="rgba(20,12,6,.5)",s.fillRect(0,l,i.width,1.5)}let r=2+Math.floor(e()*3);for(let l=0;l<r;l++){let c=(3+Math.floor(e()*4))*64,u=(2+Math.floor(e()*3))*64,p=Math.floor(e()*(n.W*64-c)),d=Math.floor(e()*(n.H*64-u)),[m,h]=Qp[Math.floor(e()*Qp.length)],v=Math.floor(e()*3),f=e()<.35;if(s.save(),s.beginPath(),f?s.ellipse(p+c/2,d+u/2,c/2,u/2,0,0,Math.PI*2):s.rect(p,d,c,u),s.clip(),s.fillStyle=m,s.fillRect(p,d,c,u),s.fillStyle=h,v===0)for(let g=0;g<c;g+=18)s.fillRect(p+g,d,6,u);else if(v===1)for(let g=d+14;g<d+u;g+=28)for(let x=p+14+g/28%2*14;x<p+c;x+=28)s.beginPath(),s.moveTo(x,g-8),s.lineTo(x+8,g),s.lineTo(x,g+8),s.lineTo(x-8,g),s.fill();else{s.globalAlpha=.5;for(let g=0;g<40;g++)s.beginPath(),s.arc(p+e()*c,d+e()*u,3+e()*6,0,Math.PI*2),s.fill();s.globalAlpha=1}s.strokeStyle=h,s.lineWidth=7,s.globalAlpha=.9,s.beginPath(),f?s.ellipse(p+c/2,d+u/2,c/2-10,u/2-10,0,0,Math.PI*2):s.rect(p+10,d+10,c-20,u-20),s.stroke(),s.globalAlpha=1;for(let g=0;g<c*u/60;g++)s.fillStyle=e()<.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.07)",s.fillRect(p+e()*c,d+e()*u,2,2);s.restore()}s.strokeStyle="rgba(10,8,20,.32)",s.lineWidth=1.5;for(let l=0;l<=n.W;l++)s.beginPath(),s.moveTo(l*64,0),s.lineTo(l*64,i.height),s.stroke();for(let l=0;l<=n.H;l++)s.beginPath(),s.moveTo(0,l*64),s.lineTo(i.width,l*64),s.stroke();for(let l=0;l<n.H;l++)for(let c=0;c<n.W;c++){let u=n.grid[l*n.W+c];u!==ji&&u!==ci&&s.clearRect(c*64,l*64,64,64)}let o=new ds(i);return o.colorSpace=$t,o.anisotropy=Math.min(8,Mt.capabilities.getMaxAnisotropy()),o}var Cu=[],dc=2.8;function Xb(n){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d"),i=[220,260,160,20][Math.floor(n()*4)];t.fillStyle=`hsl(${i},22%,26%)`,t.fillRect(0,0,256,256),t.fillStyle=`hsla(${i},25%,36%,.6)`;for(let a=0;a<256;a+=32)t.fillRect(a,0,10,256);t.fillStyle=`hsla(${i},30%,50%,.25)`;for(let a=16;a<256;a+=48)for(let r=21;r<256;r+=32)t.beginPath(),t.arc(r,a+r/32%2*24,4,0,Math.PI*2),t.fill();let s=new ds(e);return s.colorSpace=$t,s.wrapS=s.wrapT=1e3,s}function Yb(n,e){Cu=[];let t=Xb(e),i=n.W+3,s=n.H+3,a=.18,r=[{n:new U(0,0,-1),len:i,pos:new U(0,0,-s/2),rot:0},{n:new U(0,0,1),len:i,pos:new U(0,0,s/2),rot:Math.PI},{n:new U(-1,0,0),len:s,pos:new U(-i/2,0,0),rot:Math.PI/2},{n:new U(1,0,0),len:s,pos:new U(i/2,0,0),rot:-Math.PI/2}],o=Math.floor(e()*4);r.forEach((l,c)=>{let u=new lt;u.position.copy(l.pos),u.position.y=-.32,u.rotation.y=l.rot;let p=t.clone();p.needsUpdate=!0,p.repeat.set(l.len/1.6,dc/1.6);let d=new nn({map:p,roughness:.95}),m=new G(new Ze(l.len+a,dc,a),d);m.position.y=dc/2,m.receiveShadow=!0,u.add(m);let h=new G(new Ze(l.len+a+.02,.22,a+.06),Pe(14209216));h.position.y=.11,u.add(h);let v=new lt;if(u.add(v),c===o){let f=Math.min(2.6,l.len*.3),g=(e()-.5)*(l.len-f-2),x=new G(It,new Ne({color:w.weather==="gewitter"||w.weather==="regen"?2766160:3426170}));x.scale.set(f,1.3,1),x.position.set(g,1.6,a/2+.01),v.add(x);let S=new G(new Ge(.16,16,10),new Ne({color:16052440}));S.position.set(g+f*.25,1.85,a/2+.02),S.scale.z=.2,v.add(S);let M=new G(It,gi(11188479,.35));M.scale.set(f*1.8,2.4,1),M.position.set(g,1.6,a/2+.03),v.add(M);let R=Pe(15262420);for(let[y,T,z,N]of[[f+.16,.08,0,.69],[f+.16,.12,0,-.69],[.08,1.4,-f/2-.04,0],[.08,1.4,f/2+.04,0],[.05,1.3,0,0]]){let F=new G(new Ze(y,T,.08),R);F.position.set(g+z,1.6+N,a/2+.04),v.add(F)}let E=new G(new Ze(f+.4,.06,.22),R);E.position.set(g,.9,a/2+.1),v.add(E)}else{let f=1+Math.floor(e()*2);for(let g=0;g<f;g++){let x=.5+e()*.6,S=.4+e()*.5,M=(e()-.5)*(l.len-3),R=new G(new Ze(x+.1,S+.1,.05),Pe(e()<.5?2759956:12560250));R.position.set(M,1.5+e()*.5,a/2+.025),v.add(R);let E=new G(It,Pe(new $e().setHSL(e(),.35,.35)));E.scale.set(x,S,1),E.position.copy(R.position).setZ(a/2+.052),v.add(E)}}v.traverse(f=>{f.isMesh&&(f.castShadow=!1)}),it.add(u),Cu.push({g:u,body:m,decor:v,n:l.n,h:1})})}function jb(n){let e=bn.position.clone().sub(jn.target).setY(0).normalize();for(let t of Cu){let s=t.n.dot(e)>.25?.12:1;Math.abs(s-t.h)<.002||(t.h+=(s-t.h)*Math.min(1,n*6),qr=!0,t.body.scale.y=t.h,t.body.position.y=dc*t.h/2,t.decor.visible=t.h>.8)}}var em=[9063260,4156794,6978106,4935578,10119738,7829367,11575440],Ki=new Ge(.5,14,10);function Zb(n){let e=new lt,t=s=>em[Math.floor(n.v*97+s*3)%em.length],i=(s,a,r,o,l,c,u,p,d=0,m=0)=>{let h=new G(s,Pe(a));return h.scale.set(r,o,l),h.position.set(c,u,p),h.rotation.set(0,d,m),e.add(h),h};if(n.kind==="socken"){for(let[a,r,o,l]of[[0,-.12,.05,.4],[1,.14,-.1,-.9]]){let c=new lt;c.position.set(r,0,o),c.rotation.y=l,e.add(c);let u=new G(new et(.07,.07,.34,10),Pe(t(a)));u.rotation.z=Math.PI/2,u.position.y=.07,c.add(u);let p=new G(new et(.075,.075,.18,10),Pe(t(a)));p.position.set(.2,.07,.07),p.rotation.x=Math.PI/2,c.add(p);let d=new G(new Ge(.078,10,8),Pe(5917242));d.position.set(.2,.07,.16),c.add(d)}let s=new G(Ki,new Ne({color:10149738,transparent:!0,opacity:.12,depthWrite:!1}));s.scale.set(.5,.3,.5),s.position.y=.35,e.add(s)}else if(n.kind==="waesche")i(Ki,t(0),.85,.32,.7,0,.12,0),i(Ki,t(1),.55,.26,.5,.12,.26,-.08,.6),i(Ki,t(2),.45,.22,.4,-.15,.3,.1,1.2),i(new Ze(.5,.03,.12),t(3),1,1,1,.1,.38,.12,.4,.2);else if(n.kind==="decke")i(Ki,14673130,.95,.28,.85,0,.1,0),i(Ki,4026024,.7,.3,.6,-.08,.2,.05,.8),i(Ki,14673130,.4,.22,.35,.2,.28,-.1);else if(n.kind==="korb"){let s=new G(new et(.36,.3,.42,16,1,!0),Pe(11569754,{side:yt}));s.position.y=.21,e.add(s),i(new et(.3,.3,.02,16),10123850,1,1,1,0,.01,0),i(Ki,t(0),.62,.35,.62,0,.42,0),i(Ki,t(4),.3,.2,.3,.15,.56,.05)}else if(n.kind==="buecher")for(let s=0;s<3+Math.floor(n.v*3);s++)i(new Ze(.5,.09,.36),t(s+2),1,1,1,s%2*.03,.045+s*.09,0,s*.35%.9);else for(let[s,a,r,o,l]of[[0,-.12,0,.3,0],[1,.15,.08,-.6,1.2]]){let c=new lt;c.position.set(a,0,r),c.rotation.set(0,o,0),e.add(c);let u=new lt;u.rotation.x=l*.9,c.add(u);let p=new G(new Ze(.16,.04,.4),Pe(15658734));p.position.y=.04,u.add(p);let d=new G(new Ze(.15,.12,.3),Pe(t(s+1)));d.position.set(0,.11,-.04),u.add(d)}return e}var tm=(()=>{let n=[];for(let i=0;i<=12;i++){let s=i/12*(Math.PI/2);n.push(new Ce(Math.sin(s)*.5,.55+Math.cos(s)*.5))}n.reverse(),n.push(new Ce(.52,.2),new Ce(.56,0));let e=new yr(n,28),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getY(i);if(s<.05){let a=Math.atan2(t.getZ(i),t.getX(i));t.setY(i,s+Math.sin(a*7)*.08)}}return e.computeVertexNormals(),e})(),nm=new Ge(.075,10,8),Kb=new Ge(.06,10,8);function Am(n,e,t){let i=n==="gold"?1:n==="schatten"||e.boss?.15:.35,s={schatten:.95,verdraengt:.55,wolke:.88,abwehr:.95,albtraum:.95}[n]??.82,a=Pe(e.color,{emissive:e.color,emissiveIntensity:i,transparent:!0,opacity:s,roughness:.5}),r=(h,v=0,f=0,g=0,x=t)=>{let S=new G(h,a);return S.position.set(v,f,g),x.add(S),S},o=new Ne({color:1118488}),l=(h,v,f,g,x=1118488,S=t)=>{let M=x===1118488?o:new Ne({color:x});for(let R of[-1,1]){let E=new G(nm,M);E.position.set(h,v,R*f),E.scale.set(.6*g,1.3*g,g),S.add(E)}},c=(h,v=0,f=.45)=>{let g=new G(It,new Ne({map:Em,color:v,transparent:!0,opacity:f,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.scale.setScalar(h),g.position.y=.02,g},u,p=null,d=null,m=.12;if(n==="fluester"){u=r(new Ge(.34,18,14),.1,.55,0);let h=new G(new ii(.3,.95,16),a);h.rotation.z=Math.PI/2,h.position.set(-.45,.55,0),t.add(h),l(.38,.6,.1,.7),m=.25,p=(v,f)=>{v.g.position.z=Math.sin(v.phase*3)*.14,h.scale.set(1+Math.sin(v.phase*6)*.15,1,1),h.rotation.y=Math.sin(v.phase*3)*.4}}else if(n==="zweifel"){let h=new lt,v=new lt;t.add(h,v),u=r(new Ge(.34,18,14),0,.5,0,h),r(new Ge(.34,18,14),0,.5,0,v);for(let[f,g]of[[h,-1],[v,1]]){let x=new G(nm,o);x.position.set(.3,.6,g*.05),x.scale.set(.8,1.6,1.2),f.add(x);let S=new G(new Ze(.03,.03,.16),o);S.position.set(.32,.76,g*.04),S.rotation.x=g*.5,f.add(S)}p=f=>{let g=.17+Math.sin(f.phase*1.3)*.07;h.position.set(0,Math.sin(f.phase)*.06,-g),v.position.set(0,-Math.sin(f.phase)*.06,g),h.rotation.x=-.15,v.rotation.x=.15}}else if(n==="schatten"){let h=new lt;h.rotation.z=-.18,t.add(h),u=r(new et(.16,.34,1.25,14),0,.62,0,h),r(new Ge(.2,14,12),.05,1.38,0,h);let v=[];for(let f of[-1,1]){let g=new lt;g.position.set(.02,1.15,f*.22),h.add(g);let x=new G(new et(.035,.05,.95,8),a);x.position.y=-.47,g.add(x),v.push(g)}l(.2,1.42,.08,.6,13081599,h),t.add(c(1.6,0,.6)),m=0,p=f=>{f.g.position.y=0,v.forEach((g,x)=>{g.rotation.z=Math.sin(f.phase*1.2+x*Math.PI)*.35+.2}),h.rotation.x=Math.sin(f.phase*.6)*.06}}else if(n==="wolke"){u=r(new Ge(.42,16,12),0,.95,0);for(let[x,S,M,R]of[[-.35,.88,.25,.3],[.3,.9,-.28,.32],[-.2,1.15,-.2,.3],[.25,1.1,.22,.28],[.05,.82,.42,.25]])r(new Ge(R,14,10),x,S,M);l(.4,1,.13,.9);let h=new G(new Ze(.03,.03,.18),o);h.position.set(.42,1.16,.12),h.rotation.x=.4,t.add(h);let v=h.clone();v.position.z=-.12,v.rotation.x=-.4,t.add(v);let f=new Ne({color:10471679,transparent:!0,opacity:.8}),g=[];for(let x=0;x<9;x++){let S=new G(new et(.015,.015,.14,4),f);S.position.set((Math.random()-.5)*.7,Math.random()*.6,(Math.random()-.5)*.7),t.add(S),g.push(S)}m=.35,p=(x,S)=>{for(let M of g)M.position.y-=S*2.2,M.position.y<-.3&&(M.position.y=.6)}}else if(n==="abwehr"){let h=new lt;h.position.y=.45,t.add(h),u=r(new Ge(.36,18,14),0,0,0,h);let v=new ii(.08,.36,6);for(let f=0;f<26;f++){let g=1-f/25*2,x=Math.sqrt(1-g*g),S=f*2.39996,M=new U(Math.cos(S)*x,g,Math.sin(S)*x),R=new G(v,a);R.position.copy(M.clone().multiplyScalar(.42)),R.quaternion.setFromUnitVectors(new U(0,1,0),M),h.add(R)}l(.34,.5,.11,.7),m=.02,p=(f,g,x)=>{h.rotation.z-=g*x.speed*(1-x.slow)*2.6*(x.stun>0?0:1),f.g.position.y=Math.abs(Math.sin(f.phase*2))*.05}}else if(n==="schleife"){let h=new lt;h.position.y=.55,t.add(h),u=r(new Vn(.36,.13,12,32),0,0,0,h);for(let g=0;g<4;g++){let x=new G(new Ge(.07,8,6),a),S=g/4*Math.PI*2;x.position.set(Math.cos(S)*.36,Math.sin(S)*.36,.13),h.add(x)}let v=new G(new Ge(.17,14,12),new Ne({color:16056312}));v.position.y=.55,t.add(v);let f=new G(new Ge(.08,10,8),o);f.position.set(.13,.55,0),t.add(f),d=new G(new Vn(.42,.03,8,32),new Ne({color:8380592,transparent:!0,opacity:.8})),d.rotation.x=Math.PI/2,d.position.y=1.15,t.add(d),m=.05,p=(g,x,S)=>{h.rotation.z-=x*3*(S.stun>0?0:1),f.position.z=Math.sin(g.phase*.7)*.06}}else if(n==="verdraengt"){let h=new et(.22,.42,1,20,6,!0),v=h.attributes.position;for(let f=0;f<v.count;f++){let g=v.getY(f);if(g<-.3){let x=Math.atan2(v.getZ(f),v.getX(f));v.setY(f,g+Math.sin(x*5)*.08)}}h.computeVertexNormals(),a.side=yt,u=r(h,0,.6,0),r(new Ge(.22,16,10,0,Math.PI*2,0,Math.PI/2),0,1.1,0),l(.2,.95,.08,.8),p=f=>{u.scale.set(1+Math.sin(f.phase*2)*.06,1,1+Math.cos(f.phase*2)*.06),f.g.rotation.x=Math.sin(f.phase*.8)*.1}}else if(e.boss){u=r(tm),l(.42,.68,.17,1.2,16724804);let h=new G(new Ze(.05,.08,.36),new Ne({color:16724804}));h.position.set(.47,.42,0),t.add(h);for(let f of[-1,1]){let g=new G(new ii(.08,.34,8),Pe(2228232));g.position.set(0,1.1,f*.24),g.rotation.x=f*.5,t.add(g)}let v=[];for(let f=0;f<6;f++){let g=f/6*Math.PI*2,x=new lt;x.position.set(Math.cos(g)*.4,.05,Math.sin(g)*.4),t.add(x);let S=new G(new ii(.07,.9,8),a);S.rotation.x=Math.PI,S.position.y=-.2,x.add(S),v.push([x,g])}t.add(c(2.6,16719936,.5)),m=.3,p=f=>{v.forEach(([g,x],S)=>{g.rotation.set(Math.sin(f.phase+S)*.4*Math.cos(x),0,Math.sin(f.phase+S)*.4*Math.sin(x))})}}else if(n==="flug"){u=r(new Ge(.32,16,12),0,.5,0),l(.3,.56,.1,.7);let h=new Ne({color:e.color,transparent:!0,opacity:.55,side:yt,depthWrite:!1}),v=[];for(let f of[-1,1]){let g=new G(new fs(.42,3),h);g.position.set(-.05,.6,f*.22),g.rotation.x=Math.PI/2,g.userData.s=f,t.add(g),v.push(g)}t.add(c(1.2,0,.3)),m=.9,p=f=>{for(let g of v)g.rotation.x=Math.PI/2+g.userData.s*Math.sin(f.phase*9)*.7}}else if(n==="gold"){u=r(new Ge(.42,18,14),0,.5,0),l(.36,.58,.12,.8),d=new lt,d.position.y=.5,t.add(d);for(let h=0;h<4;h++){let v=new G(It,gi(16773792,.9)),f=h/4*Math.PI*2;v.position.set(Math.cos(f)*.62,Math.sin(f)*.62,0),v.scale.setScalar(.35),d.add(v)}t.add(c(2.2,16767050,.6)),p=h=>{h.g.rotation.y+=.02}}else{u=r(tm),l(.42,.68,.15,1);let h=new G(Kb,o);h.position.set(.44,.46,0),h.scale.set(.5,1.4,.9),t.add(h),p=v=>{v.g.rotation.x=Math.sin(v.phase*.5)*.14}}return u.userData.glow=i,{body:u,anim:p,extra:d,opacity:s,hover:m}}function Jb(n){let e=Le[n.type],t=new lt,i=Am(n.type,e,t),s=i.body,a=i.extra||null;t.scale.setScalar(e.size*2);let r=new lt,o=new G(It,new Ne({color:0,transparent:!0,opacity:.6,depthTest:!1})),l=new G(It,new Ne({color:16747176,transparent:!0,depthTest:!1}));o.scale.set(.7,.08,1),l.scale.set(.68,.06,1),l.position.z=.001,o.renderOrder=10,l.renderOrder=11,r.add(o,l);let c=null,u=null;n.shieldMax&&(c=new G(It,new Ne({color:0,transparent:!0,opacity:.6,depthTest:!1})),u=new G(It,new Ne({color:7325951,transparent:!0,depthTest:!1})),c.scale.set(.7,.06,1),c.position.y=.075,u.scale.set(.68,.04,1),u.position.set(0,.075,.001),c.renderOrder=10,u.renderOrder=11,r.add(c,u));let p=new lt;p.add(t,r);let d=null;n.shieldMax&&(d=new G(new Ge(.75,20,14),new Ne({color:10475775,transparent:!0,opacity:.25,blending:zt,depthWrite:!1})),d.position.y=.55,t.add(d));let m=new G(new In(.32,.4,24),new Ne({color:13215999,transparent:!0,opacity:.8,side:yt,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.y=.03,m.visible=!1,p.add(m);let h=new G(new In(.42,.56,28),new Ne({color:16777215,transparent:!0,opacity:.8,side:yt,depthWrite:!1,blending:zt}));h.rotation.x=-Math.PI/2,h.position.y=.04,h.visible=!1,p.add(h);let v=new G(It,new Ne({color:Gt.call.color,transparent:!0,depthTest:!1}));v.scale.set(.68,.04,1),v.position.set(0,-.07,.002),v.renderOrder=12,v.visible=!1,r.add(v),it.add(p);let f={root:p,g:t,body:s,bar:r,bg:o,fg:l,sbg:c,sfg:u,shield:d,mark:m,aura:h,tfg:v,extra:a,anim:i.anim,baseOpacity:i.opacity,hover:i.hover??.12,phase:Math.random()*6,dying:0,last:ct(n.x,n.y)};return p.position.copy(ct(n.x,n.y)),Ii.set(n.id,f),f}var Qb=new In(.4,.5,40);function Xu(n){let e=tt[n.type],t=new lt,i=new G(new et(.36,.42,.22,20),Pe(3817301));i.position.y=.11,i.castShadow=!0,i.receiveShadow=!0,t.add(i);let s=new nn({color:e.color,emissive:e.color,emissiveIntensity:1.4}),a=new lt;if(t.add(a),n.type==="nachtlicht"){let p=new G(new et(.05,.07,.5,10),Pe(12169894));p.position.y=.45,t.add(p);let d=new G(new Ge(.18,18,14),s);d.position.y=.78,a.add(d);let m=new G(new et(.12,.24,.18,16,1,!0),Pe(15852488,{side:yt}));m.position.y=.92,a.add(m)}else if(n.type==="atem"){let p=new G(new Ge(.22,20,16),new nn({color:e.color,emissive:e.color,emissiveIntensity:.8,transparent:!0,opacity:.7}));p.position.y=.6,a.add(p);let d=new G(new Vn(.32,.03,8,32),s);d.position.y=.6,d.rotation.x=Math.PI/2,a.add(d),a.userData.orb=p}else if(n.type==="kette"){let p=new G(new et(.04,.05,.9,8),Pe(7231041));p.position.y=.6,t.add(p);let d=[16751317,16765562,9430015,10944410,13215999];for(let m=0;m<10;m++){let h=m/10*Math.PI*2,v=.35+m/10*.65,f=new G(new Ge(.06,8,6),new nn({color:d[m%5],emissive:d[m%5],emissiveIntensity:1.5}));f.position.set(Math.cos(h)*.2,v,Math.sin(h)*.2),a.add(f)}}else if(n.type==="lampe"){let p=new G(new et(.06,.06,.35,8),Pe(5593710));p.position.y=.38,t.add(p),a.position.y=.6;let d=new G(new et(.09,.09,.5,14),Pe(2830143,{metalness:.5,roughness:.4}));d.rotation.z=Math.PI/2,a.add(d);let m=new G(new et(.16,.1,.14,16),Pe(2830143,{metalness:.5}));m.rotation.z=-Math.PI/2,m.position.x=.3,a.add(m);let h=new G(new et(.14,.14,.02,16),s);h.rotation.z=Math.PI/2,h.position.x=.38,a.add(h)}else if(n.type==="waerme"){let p=new G(new Ze(.42,.5,.2),Pe(13784378,{roughness:.6}));p.position.y=.5,a.add(p);let d=new G(new et(.07,.09,.12,12),Pe(13784378));d.position.y=.8,a.add(d);let m=new G(new et(.08,.08,.08,12),Pe(3355443));m.position.y=.89,a.add(m);let h=new G(new Ge(.08,12,10),s);h.position.set(0,.5,.11),h.scale.z=.4,a.add(h)}else if(n.type==="leuchtturm"){for(let h=0;h<4;h++){let v=new G(new et(.2-h*.025,.23-h*.025,.24,16),Pe(h%2?15920351:13125706));v.position.y=.32+h*.24,v.castShadow=!0,t.add(v)}a.position.y=1.32;let p=new G(new Ge(.12,14,10),s);a.add(p);let d=new G(new ii(.16,.18,14),Pe(2830143));d.position.y=.16,a.add(d);let m=new G(It,gi(e.color,.5));m.rotation.x=-Math.PI/2,m.scale.set(1.6,.35,1),m.position.x=.8,a.add(m)}else if(n.type==="tagebuch"){a.position.y=.55;let p=new G(new Ze(.46,.08,.36),Pe(5914490));a.add(p);let d=new G(new Ze(.42,.09,.32),Pe(15920351));d.position.y=.02,a.add(d);let m=new G(new Ze(.06,.06,.06),s);m.position.set(.24,.02,0),a.add(m);let h=new G(new Vn(.14,.02,8,24),s);h.position.y=.3,a.add(h),a.rotation.z=.2}else if(n.type==="spieluhr"){let p=new G(new Ze(.42,.26,.32),Pe(9067066));p.position.y=.35,t.add(p);let d=new G(new Ze(.44,.04,.34),Pe(11565642));d.position.y=.5,t.add(d);let m=new G(new Vn(.06,.015,6,14),Pe(14205056,{metalness:.6}));m.position.set(.24,.35,0),m.rotation.y=Math.PI/2,t.add(m),a.position.y=.68;let h=new G(new et(.015,.015,.2,6),Pe(14205056));a.add(h);let v=new G(new Vn(.11,.045,8,20,Math.PI*1.3),s);v.position.set(.12,.1,0),v.rotation.z=.6,a.add(v);let f=new G(new Ge(.04,8,6),s);f.position.set(-.13,.12,0),a.add(f)}else if(n.type==="kerze"){let p=new G(new et(.2,.22,.04,18),Pe(13222580,{metalness:.4}));p.position.y=.24,t.add(p);let d=new G(new et(.1,.1,.42,16),Pe(15918799));d.position.y=.47,t.add(d),a.position.y=.74;let m=new G(new Ge(.07,12,10),s);m.scale.set(.8,1.6,.8),a.add(m);let h=new G(It,gi(e.color,.8));h.scale.setScalar(.6),a.add(h),a.userData.halo=h,a.userData.flame=m}else if(n.type==="lavalampe"){let p=new G(new et(.12,.2,.2,16),Pe(6975366,{metalness:.5}));p.position.y=.32,t.add(p);let d=new G(new et(.09,.14,.5,16),new nn({color:6950960,emissive:5900836,emissiveIntensity:.6,transparent:!0,opacity:.75}));d.position.y=.67,t.add(d);let m=new G(new et(.06,.09,.1,14),Pe(6975366,{metalness:.5}));m.position.y=.97,t.add(m),a.position.y=.6;for(let h=0;h<3;h++){let v=new G(new Ge(.05+h*.012,10,8),s);v.position.y=h*.12,a.add(v)}}else if(n.type==="projektor"){a.position.y=.55;let p=new G(new Ge(.22,16,12),new nn({color:1712192,emissive:e.color,emissiveIntensity:.25,roughness:.4}));a.add(p);for(let d=0;d<12;d++){let m=d/12*Math.PI*2,h=(d%3-1)*.5,v=new G(new Ge(.025,6,5),s);v.position.set(Math.cos(m)*Math.cos(h)*.22,Math.sin(h)*.22,Math.sin(m)*Math.cos(h)*.22),a.add(v)}}else if(n.type==="kuscheltier"){let p=Pe(11565650),d=Pe(14727312),m=new G(new Ge(.2,16,12),p);m.position.y=.38,m.scale.y=1.1,t.add(m);let h=new G(new Ge(.13,12,10),d);h.position.set(0,.36,.1),h.scale.z=.5,t.add(h),a.position.y=.66;let v=new G(new Ge(.15,16,12),p);a.add(v);for(let x of[-.11,.11]){let S=new G(new Ge(.06,10,8),p);S.position.set(x,.12,0),a.add(S)}let f=new G(new Ge(.06,10,8),d);f.position.set(0,-.03,.13),a.add(f);let g=new G(new Ge(.04,8,6),new nn({color:16743066,emissive:16743066,emissiveIntensity:1}));g.position.set(0,.42,.19),t.add(g)}else if(n.type==="wecker"){a.position.y=.55;let p=new G(new et(.22,.22,.12,20),Pe(14173756));p.rotation.x=Math.PI/2,a.add(p);let d=new G(new fs(.18,20),new Ne({color:16774360}));d.position.z=.062,a.add(d);for(let h of[-.13,.13]){let v=new G(new Ge(.09,12,8,0,Math.PI*2,0,Math.PI/2),s);v.position.set(h,.2,0),v.rotation.z=-h*2.5,a.add(v)}let m=new G(new Ze(.02,.13,.01),new Ne({color:2236962}));m.position.set(0,.05,.07),a.add(m);for(let h of[-.14,.14]){let v=new G(new et(.02,.02,.2,6),Pe(3355443));v.position.set(h,.33,0),t.add(v)}a.userData.hand=m}else if(n.type==="traumfaenger"){let p=new G(new et(.03,.04,.7,8),Pe(9071178));p.position.y=.55,t.add(p),a.position.y=.95;let d=new G(new Vn(.22,.025,8,28),Pe(13213808));a.add(d);let m=new G(new fs(.2,8),new Ne({color:e.color,transparent:!0,opacity:.35,side:yt,wireframe:!0}));a.add(m);for(let h of[-.12,0,.12]){let v=new G(new ii(.035,.16,6),s);v.position.set(h,-.32-Math.abs(h)*.3,0),v.rotation.z=Math.PI,a.add(v)}}else if(n.type==="plasma"){let p=new G(new et(.14,.22,.22,16),Pe(2830143,{metalness:.5}));p.position.y=.33,t.add(p),a.position.y=.66;let d=new G(new Ge(.26,22,16),new nn({color:3809360,emissive:e.color,emissiveIntensity:.25,transparent:!0,opacity:.45,roughness:.1}));a.add(d);let m=new G(new Ge(.07,12,10),s);a.add(m),a.userData.core=m}else if(n.type==="wunderkerze"){let p=new G(new et(.12,.1,.24,14),new nn({color:10467528,transparent:!0,opacity:.55,roughness:.15}));p.position.y=.34,t.add(p);let d=new G(new et(.012,.012,.6,6),Pe(5591130,{metalness:.6}));d.position.set(0,.6,0),d.rotation.z=.15,t.add(d),a.position.set(-.04,.88,0);let m=new G(new Ge(.06,10,8),s);a.add(m);let h=new G(It,gi(e.color,.9));h.scale.setScalar(.5),a.add(h);for(let v=0;v<6;v++){let f=new G(new Ze(.012,.012,.16),s);f.rotation.set(Math.random()*3,Math.random()*3,0),a.add(f)}a.userData.halo=h}else if(n.type==="drohne"){let p=new G(new et(.22,.22,.04,18),Pe(2830143));p.position.y=.24,t.add(p);let d=new G(new In(.1,.14,20),s);d.rotation.x=-Math.PI/2,d.position.y=.27,t.add(d)}a.traverse(p=>{p.isMesh&&(p.castShadow=!0)});let r=[];if(n.type==="drohne")for(let p=0;p<2;p++)r.push(nw(e.color));let o=new lt;t.add(o);let l=new G(It,gi(e.color,.35));l.rotation.x=-Math.PI/2,l.position.y=.01,t.add(l);let c=new G(Qb,new Ne({color:8188064,transparent:!0,opacity:0,blending:zt,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.015,c.visible=!1,t.add(c),t.position.copy(ct(n.x,n.y)),it.add(t);let u={g:t,head:a,pips:o,glow:l,up:c,pulse:0,level:0,pop:1,drones:r};return vi.set(n.id,u),Cm(n),u}var ew=new Ze(.18,.05,.18),tw=new et(.07,.07,.01,12);function nw(n){let e=new lt;e.add(new G(ew,Pe(3817301,{metalness:.4})));for(let[s,a]of[[-.11,-.11],[.11,-.11],[-.11,.11],[.11,.11]]){let r=new G(tw,new Ne({color:13620991,transparent:!0,opacity:.5}));r.position.set(s,.04,a),e.add(r)}let t=new G(new Ge(.05,10,8),new nn({color:n,emissive:n,emissiveIntensity:1.6}));t.position.y=-.04,e.add(t);let i=new G(It,gi(n,.5));return i.rotation.x=-Math.PI/2,i.position.y=-.5,i.scale.setScalar(1.6),e.add(i),e.visible=!1,it.add(e),e}function Cm(n){let e=vi.get(n.id),t=n.level+(n.path||"");if(!e||e.level===t)return;e.level=t,e.pips.clear();for(let s=1;s<n.level;s++){let a=s>=2&&n.path==="b"?8382719:16765562,r=new G(new Vn(.39,.025,6,28),new nn({color:a,emissive:a,emissiveIntensity:.8}));r.rotation.x=Math.PI/2,r.position.y=.06+s*.07,e.pips.add(r)}e.head.scale.setScalar(1+(n.level-1)*.12);let i=Br(n.type,n.level,n.path).range;e.glow.scale.setScalar(i>=20?2.4:i*1.1),e.pop=1.35}var iw=()=>D.low?50:160;function Rm(n){let e=js[n];it.remove(e.o),Lm.has(e.o.geometry)||e.o.geometry.dispose(),e.o.material.dispose(),js.splice(n,1)}function Tn(n,e,t){for(;js.length>=iw();)Rm(0);it.add(n),js.push({o:n,life:e,max:e,update:t})}var Pm=new et(1,1,1,8,1,!0),ws=new In(.88,1,40),Lm=new Set([Pm,ws]),Yu=new Ge(.09,10,8);Lm.add(Yu);function oc(n,e,t,i,s){let a=n.distanceTo(e),r=new G(Pm,new Ne({color:t,transparent:!0,opacity:.9,blending:zt,depthWrite:!1}));r.scale.set(i,a,i),r.position.copy(n).add(e).multiplyScalar(.5),r.quaternion.setFromUnitVectors(new U(0,1,0),e.clone().sub(n).normalize()),Tn(r,s,(o,l)=>{r.material.opacity=.9*l})}function Im(n,e,t){let i=[];for(let o=0;o<=6;o++){let l=n.clone().lerp(e,o/6);o>0&&o<6&&l.add(new U((Math.random()-.5)*.25,(Math.random()-.5)*.2,(Math.random()-.5)*.25)),i.push(l.x,l.y,l.z)}let a=new qt;a.setAttribute("position",new dt(i,3));let r=new fr(a,new _a({color:t,transparent:!0,blending:zt}));Tn(r,.18,(o,l)=>{r.material.opacity=l})}function Li(n,e,t=8){D.low&&(t=Math.ceil(t/3));for(let i=0;i<t;i++){let s=new G(Yu,new Ne({color:e,transparent:!0,blending:zt,depthWrite:!1}));s.position.copy(n);let a=new U((Math.random()-.5)*2,.8+Math.random()*1.5,(Math.random()-.5)*2);Tn(s,.6,(r,o,l)=>{s.position.addScaledVector(a,l),s.material.opacity=o,s.scale.setScalar(.5+o)})}}var pu=n=>ct(n.x,n.y,n.type==="lampe"?.62:n.type==="nachtlicht"?.8:n.type==="leuchtturm"?1.32:.65),_n=n=>ct(n.x,n.y,.45),sw=new Ze(.24,.04,.42),lc=new Map,aw=new Ge(.14,14,10);function rw(){for(let n of w.mines){if(lc.has(n))continue;let e=new G(aw,new nn({color:16734842,emissive:16726634,emissiveIntensity:.9,transparent:!0,opacity:.85}));e.position.copy(ct(n.x,n.y,.12)),e.scale.setScalar(.01),it.add(e),lc.set(n,e)}for(let[n,e]of lc){if(!w.mines.includes(n)||e.parent!==it){e.parent&&e.parent.remove(e),e.material.dispose(),lc.delete(n);continue}let t=Math.min(1,e.scale.x+.05);e.scale.set(t*(1+Math.sin(bt*3+n.x)*.08),t*(1-Math.sin(bt*3+n.x)*.08),t)}}function ow(n){let e=new lt,t=new G(sw,Pe(1381916,{roughness:.3}));t.position.y=.04,e.add(t);let i=Gt[n.kind].color,s=new G(It,new Ne({color:i}));s.rotation.x=-Math.PI/2,s.scale.set(.2,.36,1),s.position.y=.065,e.add(s);let a=new G(It,gi(i,.7));a.rotation.x=-Math.PI/2,a.scale.setScalar(1.6),a.position.y=.07,e.add(a);let r=new G(new In(ka-.1,ka,48),new Ne({color:i,transparent:!0,opacity:.35,side:yt,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.04,r.visible=!Gt[n.kind].global,e.add(r),e.position.copy(ct(n.x,n.y,0)),e.rotation.y=n.id%7*.6,it.add(e),jr.set(n.id,{g:e,screen:s,glow:a,ring:r,p:n})}function Dm(n){let e=jr.get(n);e&&(it.remove(e.g),jr.delete(n))}function Ru(n){let e=Ii.get(n);e&&(it.remove(e.root),Ii.delete(n),e.root.traverse(t=>{t.material&&t.material.dispose()}))}function im(n,e,t,i){let s=new G(ws,new Ne({color:e,transparent:!0,side:yt,depthWrite:!1,blending:zt}));s.rotation.x=-Math.PI/2,s.position.copy(ct(n.x,n.y,.06)),Tn(s,i,(a,r)=>{s.scale.setScalar(.3+(1-r)*t),s.material.opacity=r*.7})}var mu=null;function lw(n){if(!mu){let i=document.createElement("canvas");i.width=i.height=64;let s=i.getContext("2d");s.fillStyle="#dfe6ff",s.font="bold 48px sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("z",32,34),mu=new ds(i)}let e=new G(It,new Ne({map:mu,transparent:!0,depthWrite:!1})),t=_n(n).add(new U(.2,.5,0));e.position.copy(t),e.scale.setScalar(.35),e.quaternion.copy(bn.quaternion),Tn(e,1.2,(i,s)=>{e.position.y=t.y+(1-s)*.6,e.material.opacity=s})}function vc(){for(let n of w.events)if(n.t==="spawn"||n.t==="split"){let e=Jb(n.g);n.t==="split"&&e.g.scale.multiplyScalar(.3),n.t==="spawn"&&(Le[n.g.type].boss||Math.random()<(Le[n.g.type].gold?.5:w.ruhe<=6?.35:.12))&&cw(n.g),n.g.type==="grossalb"?(Nn(A("bossBig"),4e3),Oe("boss")):Le[n.g.type].boss?(Nn(A("boss"),2600),Oe("boss")):n.isNew&&!D.seenTypes.includes(n.g.type)&&(D.seenTypes.push(n.g.type),ut(),Nn(A("newGhost",{name:Le[n.g.type].name,info:Le[n.g.type].info}),4200))}else if(n.t==="shot"){let e=pu(n.tower),t=_n(n.to),i=new G(Yu,new Ne({color:tt[n.tower.type].color}));Tn(i,.14,(s,a)=>{i.position.copy(e).lerp(t,1-a)}),Oe("shot")}else if(n.t==="snipe"){oc(pu(n.tower),_n(n.to),12577023,.05,.35);let e=new G(new In(.5,.62,28),new Ne({color:12577023,transparent:!0,side:yt,depthWrite:!1,blending:zt}));e.rotation.x=-Math.PI/2,e.position.copy(ct(n.to.x,n.to.y,.08)),Tn(e,.5,(t,i)=>{e.scale.setScalar(.6+(1-i)*1.4),e.material.opacity=i}),Oe("beam")}else if(n.t==="beam")oc(pu(n.tower),_n(n.to),n.wide?12580607:16774864,n.wide?.12:.07,.22),Oe("beam");else if(n.t==="chain")Im(n.first||n.tower.type==="wecker"?ct(n.tower.x,n.tower.y,.9):_n(n.from),_n(n.to),n.tower.type==="wecker"?16769126:16751317),Oe("chain");else if(n.t==="cone"){let e=Math.acos(n.cone),t=new G(new fs(n.range,16,-e,e*2),new Ne({color:16743136,transparent:!0,opacity:.6,side:yt,depthWrite:!1,blending:zt}));t.rotation.x=-Math.PI/2,t.rotation.z=-n.dir,t.position.copy(ct(n.tower.x,n.tower.y,.12)),Tn(t,.22,(i,s)=>{t.material.opacity=.6*s}),D.low||Li(ct(n.tower.x+Math.cos(n.dir)*n.range*.6,n.tower.y+Math.sin(n.dir)*n.range*.6,.3),16751336,3),Math.random()<.5&&Oe("chain")}else if(n.t==="ring"){im(n.tower,16769126,n.range,.5);let e=vi.get(n.tower.id);e&&(e.pulse=1),Oe("ring")}else if(n.t==="sleep"){im(n.tower,12110079,n.range,1.1);let e=vi.get(n.tower.id);e&&(e.pulse=1),Oe("lullaby");for(let t of w.ghosts)t.stun>0&&(t.x-n.tower.x)**2+(t.y-n.tower.y)**2<=n.range*n.range&&lw(t)}else if(n.t==="mine")Oe("blub");else if(n.t==="boom"){let e=new G(ws,new Ne({color:n.glue?16743072:16734778,transparent:!0,side:yt,depthWrite:!1,blending:zt}));e.rotation.x=-Math.PI/2,e.position.copy(ct(n.m.x,n.m.y,.08)),Tn(e,.45,(t,i)=>{e.scale.setScalar(.2+(1-i)*n.blast),e.material.opacity=i}),Li(ct(n.m.x,n.m.y,.2),n.glue?16743072:16738890,6),Oe("boom")}else if(n.t==="star")oc(_n(n.to).add(new U(-1.2,3.5,-.6)),_n(n.to),14674175,.05,.3),Li(_n(n.to),14674175,5),Oe("star");else if(n.t==="ground")Li(_n(n.g),10467583,5);else if(n.t==="catch")oc(ct(n.tower.x,n.tower.y,.95),_n(n.to),14725375,.04,.4),Li(_n(n.to),14725375,10),Oe("catch");else if(n.t==="drone"){for(let e of n.pos){let t=new G(ws,new Ne({color:16751194,transparent:!0,side:yt,depthWrite:!1,blending:zt}));t.rotation.x=-Math.PI/2,t.position.copy(ct(e.x,e.y,.1));let i=w.stats_(n.tower).hitR;Tn(t,.3,(s,a)=>{t.scale.setScalar(i*(.5+(1-a)*.5)),t.material.opacity=a*.6})}Oe("buzz")}else if(n.t==="ping"){let e=Gt[n.p.kind],t=e.global?Math.max(w.level.W,w.level.H)*.75:ka,i=new G(ws,new Ne({color:e.color,transparent:!0,side:yt,depthWrite:!1,blending:zt}));i.rotation.x=-Math.PI/2,i.position.copy(ct(n.p.x,n.p.y,.06)),Tn(i,e.global?1.4:.8,(s,a)=>{i.scale.setScalar(.2+(1-a)*t),i.material.opacity=a*.8}),Oe(n.p.kind==="alarm"?"alarm":"ping")}else if(n.t==="pulse"){let e=new G(ws,new Ne({color:8378568,transparent:!0,side:yt,depthWrite:!1,blending:zt}));e.rotation.x=-Math.PI/2,e.position.copy(ct(n.tower.x,n.tower.y,.05)),Tn(e,.9,(i,s)=>{e.scale.setScalar(.3+(1-s)*n.range),e.material.opacity=s*.7});let t=vi.get(n.tower.id);t&&(t.pulse=1)}else if(n.t==="splash"){let e=new G(ws,new Ne({color:16747084,transparent:!0,side:yt,depthWrite:!1,blending:zt}));e.rotation.x=-Math.PI/2,e.position.copy(ct(n.tower.x,n.tower.y,.08)),Tn(e,.4,(i,s)=>{e.scale.setScalar(.2+(1-s)*n.range),e.material.opacity=s*.8});let t=vi.get(n.tower.id);t&&(t.pop=1.12),Oe("chain")}else if(n.t==="heal"){let e=new G(ws,new Ne({color:8380592,transparent:!0,side:yt,depthWrite:!1,blending:zt}));e.rotation.x=-Math.PI/2,e.position.copy(ct(n.g.x,n.g.y,.06)),Tn(e,.7,(t,i)=>{e.scale.setScalar(.2+(1-i)*1.5),e.material.opacity=i*.6})}else if(n.t==="shieldBreak")Li(_n(n.g),10475775,10);else if(n.t==="pause")Li(_n(n.g),16777215,5);else if(n.t==="summon")Nn(A("summon"),2e3),Oe("boss");else if(n.t==="die"){let e=Ii.get(n.g.id);e&&(e.dying=.5,Li(e.root.position.clone().setY(.5),Le[n.g.type].color,Le[n.g.type].boss||Le[n.g.type].gold?24:8)),Le[n.g.type].gold?(Oe("gold"),D.life.gold++,ut(),Zt("gold"),D.life.gold>=10&&Zt("gold10")):Oe("pop")}else n.t==="leak"?(Ii.get(n.g.id)&&Ru(n.g.id),Pi.shake=.5,uw(),Oe("leak"),Ms("leak")||mc("leak",9),!n.g.visible&&(w.diffId==="easy"||w.diffId==="normal")&&!w.invisHint&&!w.towers.some(t=>t.type==="tagebuch")&&(w.invisHint=!0,setTimeout(Ew,250))):n.t==="goldGone"?Ii.get(n.g.id)&&Ru(n.g.id):n.t==="light"?(Oe("light"),Nn(A("lightOn"),1200),Zt("light")):n.t==="phone"?(ow(n.p),Oe("phone"),D.phoneSeen||(D.phoneSeen=!0,ut(),Nn(A("phoneMsg"),4200))):n.t==="phoneOff"?(Dm(n.p.id),Oe("phoneOff"),D.life.phones++,ut(),D.life.phones>=10&&Zt("phone10")):n.t==="waveEnd"&&(Oe("wave"),Wa(),w.state==="build"&&(Nn(A("waveDone",{w:n.wave,b:su(n.wave)}),1800),Jw(),Kr(zu(w.night-1,w.wave)),setTimeout(Lu,900)));w.events.length=0}var fc=[];function cw(n){let e=document.createElement("div");e.className="whisper",e.style.setProperty("--c","#"+Le[n.type].color.toString(16).padStart(6,"0"));let t=Le[n.type],i=Ba[n.type],s=a=>a[Math.floor(Math.random()*a.length)];e.textContent=i&&(t.boss||t.gold||n.type==="grossalb"||Math.random()<.55)?s(i):s(Ua),I("ui").appendChild(e),fc.push({el:e,g:n,life:3.2})}function hw(n){for(let e=fc.length-1;e>=0;e--){let t=fc[e];t.life-=n;let i=Ii.get(t.g.id);if(t.life<=0||!i){t.el.remove(),fc.splice(e,1);continue}let s=i.root.position.clone().setY(1.3).project(bn);t.el.style.transform=`translate(${(s.x*.5+.5)*innerWidth}px, ${(-s.y*.5+.5)*innerHeight}px) translate(-20px, calc(-100% - 14px))`,t.el.style.opacity=Math.min(1,t.life*2)}}var sm=0;function Nn(n,e=2200){let t=I("banner");t.textContent=n,t.classList.add("on"),clearTimeout(sm),sm=setTimeout(()=>t.classList.remove("on"),e)}function uw(){let n=I("flash");n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}var am=new Mr,rm=new Ce,dw=new mn(new U(0,1,0),0),za=null,nt=null;function Nm(n){let e=Mt.domElement.getBoundingClientRect();rm.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),am.setFromCamera(rm,bn);let t=new U;if(!am.ray.intersectPlane(dw,t))return null;let i=Math.round(t.x+$u),s=Math.round(t.z+qu);return i<0||s<0||i>=w.level.W||s>=w.level.H?null:{x:i,y:s}}Mt.domElement.addEventListener("pointerdown",n=>{za={x:n.clientX,y:n.clientY,b:n.button},ju(!1),sn===Mt.domElement&&(kt.hidden=!0,sn=null,Zr="")});var Ga=null,Zr="";Mt.domElement.addEventListener("pointermove",n=>{if(!w||n.pointerType==="touch")return;nt=Nm(n);let e=nt&&w.phoneAt(nt.x,nt.y),t=!e&&nt&&w.tileModAt(nt.x,nt.y),i=e?"ph"+e.id:t?t.x+","+t.y:"";i!==Zr&&(Zr=i,e||t?(sn=Mt.domElement,kt.className="",e?kt.innerHTML=Bw(e):kt.textContent=Bu(t),kt.hidden=!1):sn===Mt.domElement&&(kt.hidden=!0,sn=null)),(e||t)&&!kt.hidden&&Ju(n)});Mt.domElement.addEventListener("pointerleave",n=>{n.pointerType!=="touch"&&(nt=null,Zr="",sn===Mt.domElement&&(kt.hidden=!0,sn=null))});Mt.domElement.addEventListener("pointerup",n=>{if(!za||!w)return;let e=Math.hypot(n.clientX-za.x,n.clientY-za.y),t=za.b;if(za=null,e>6)return;if(t===2){As(null),En(null);return}if(t!==0)return;let i=Nm(n);if(nt=i,!i){En(null);return}let s=w.phoneAt(i.x,i.y);if(s){Ie?(Oe("no"),es(A("phonePaused"))):(w.dismissPhone(s),vc());return}let a=w.towerAt(i.x,i.y);if(a){As(null),En(a);return}if(!wt&&w.tileAt(i.x,i.y)===ci){En({clutter:!0,x:i.x,y:i.y});return}if(!wt&&w.tileModAt(i.x,i.y)){En(null),es(Bu(w.tileModAt(i.x,i.y)));return}if(wt&&n.pointerType==="touch"&&!(Ga&&Ga.x===i.x&&Ga.y===i.y)){Ga=i,nt=i,es((w.canBuild(i.x,i.y)?A("tapAgain"):A("cantBuild"))+(w.tileModAt(i.x,i.y)?" "+Bu(w.tileModAt(i.x,i.y)):""));return}if(wt){if(Ga=null,w.canBuild(i.x,i.y)){let r=w.build(wt,i.x,i.y);r?(Xu(r),Oe("build"),Qu("build"),Xr||!n.shiftKey&&w.mut<w.costOf(wt)?As(null):Qi&&es(A("tapNext",{name:tt[wt].name}))):(Oe("no"),Nn(A("noMut"),1200))}else Oe("no");return}En(null)});Mt.domElement.addEventListener("contextmenu",n=>n.preventDefault());function As(n){if(n&&w&&w.isLocked(n)){Oe("no"),es(A("lockedTip",{name:tt[n].name}));return}wt=n&&wt!==n?n:null,Ga=null,Qi&&(nt=null),n&&En(null),es(wt?`${tt[wt].name}: ${D.info?tt[wt].desc+" ":""}${Qi?A("tapFree"):""}`:""),document.querySelectorAll(".tbtn").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.type===wt))),document.body.classList.toggle("placing",!!wt),n&&ju(!1),km(),Wa()}var Xr=!1,fw=()=>{let n=document.getElementById("towers");return!!(n&&n.classList.contains("sheet"))};function Wa(){let n=!!(w&&Vu()&&D.sheetPause!==!1&&(fw()||wt)&&w.state==="wave");n&&!Ie?(Ie=!0,Xr=!0):!n&&Xr&&(Ie=!1,Xr=!1)}function gu(){let n=document.getElementById("bpBtn");n&&(n.setAttribute("aria-pressed",String(D.sheetPause!==!1)),n.textContent=A("bpBtn"))}function ju(n){let e=I("towers");if(!e)return;e.classList.toggle("sheet",!!n);let t=document.getElementById("sheetBtn");t&&t.setAttribute("aria-expanded",String(!!n));let i=document.getElementById("bpNote");i&&(i.hidden=!(n&&!D.sheetPauseSeen)),Wa()}function km(){let n=document.getElementById("sheetBtn");if(!n)return;let e=wt&&tt[wt];n.innerHTML=`<span class="chev" aria-hidden="true">\u25B4</span> ${A("shop")} <small>(${Or.length})</small>${e?`<span class="cur" style="--c:#${e.color.toString(16).padStart(6,"0")}"><span class="dot"></span>${e.name} \xB7 ${w?w.costOf(wt):e.cost}</span>`:""}`}var om=0;function es(n){let e=I("tip");e&&(e.textContent=n,e.hidden=!n,clearTimeout(om),n&&!wt&&(om=setTimeout(()=>e.hidden=!0,2500)))}function En(n){ht=n,Ys(),Bm()}var pi=null,lm="";function Um(){if(!w)return null;if(wt&&tt[wt].kind==="snipe"&&nt&&w.canBuild(nt.x,nt.y))return{type:wt,x:nt.x,y:nt.y,minRange:w.statsFor(wt,1,null,nt.x,nt.y).minRange,key:`p${nt.x},${nt.y}`};let n=ht;return n&&!n.clutter&&tt[n.type].kind==="snipe"?{type:n.type,x:n.x,y:n.y,minRange:w.stats_(n).minRange,key:`s${n.id}:${n.level}${n.path||""}`}:null}function pw(){let n=Um(),e=n?n.key+"|"+w.cleared.length:"";e!==lm&&(lm=e,Bm(n))}function Bm(n=Um()){if(pi&&(pi.parent&&pi.parent.remove(pi),pi.geometry.dispose(),pi=null),!n||!w)return;let e=w.level,t=n.minRange,i=[];for(let r=0;r<e.H;r++)for(let o=0;o<e.W;o++){if(o===n.x&&r===n.y||w.tileAt(o,r)===ci)continue;(o-n.x)**2+(r-n.y)**2<t*t?i.push([o,r,0]):w.clearSight(n,{x:o,y:r})||i.push([o,r,1])}if(!i.length)return;pi=new hs(new $i(.96,.96),new Ne({color:16777215,transparent:!0,opacity:.42,depthWrite:!1}),i.length);let s=new Ut,a=new $e;i.forEach(([r,o,l],c)=>{s.position.copy(ct(r,o,.03)),s.rotation.set(-Math.PI/2,0,0),s.updateMatrix(),pi.setMatrixAt(c,s.matrix),pi.setColorAt(c,a.setHex(l?16727381:9081e3))}),pi.renderOrder=2,it.add(pi)}addEventListener("keydown",n=>{if(!w||n.target.closest("input,textarea"))return;let e=Om();if(/^[0-9]$/.test(n.key)&&e[(+n.key||10)-1])As(e[(+n.key||10)-1]);else if(n.key===" ")n.preventDefault(),document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),ku();else if(n.key==="Enter"||n.key==="n"){if(n.target.closest("button,select"))return;n.preventDefault(),Qr()}else n.key==="Escape"?I("ctl").classList.contains("open")?Zn(!1):(As(null),En(null)):n.key==="u"&&ht&&!ht.clutter?Pu():n.key==="v"&&ht?Vm():n.key==="p"?ku():n.key==="f"?sg():n.key==="i"?I("infoBtn").click():n.key==="l"&&Zm()});var mw=n=>Math.floor(n).toLocaleString(ou()),Fm=["licht","funken","waerme","hilfe"],pc=n=>tt[n].dtype||"hilfe",cm=n=>n==="hilfe"?A("catHelp"):Ht[n].name,hm=n=>n==="hilfe"?"#9fd8c8":Ht[n].color,Om=()=>Fm.flatMap(n=>Or.filter(e=>pc(e)===n));function zm(){setTimeout(Wm,0);let n=I("towers");n.innerHTML=`<button id="sheetBtn" class="small" aria-expanded="false" aria-controls="tlist"></button>
    <div id="bpNote" hidden><p>${A("bpNote")}</p><div><button class="small" id="bpKeep">${A("bpKeep")}</button><button class="small" id="bpOff">${A("bpOff")}</button></div></div><div class="thead"><div class="tcats">${Fm.filter(s=>Or.some(a=>pc(a)===s)).map(s=>`<button class="small" data-cat="${s}" style="--c:${hm(s)}">${cm(s)}</button>`).join("")}<button class="small" id="descBtn" aria-pressed="${!!D.info}" title="${A("tInfo")}">${A("descShort")}</button><button class="small" id="bpBtn" title="${A("tBp")}"></button></div></div><div class="tlist" id="tlist"></div>`;let e=I("tlist");I("descBtn").onclick=()=>I("infoBtn").click(),I("sheetBtn").onclick=()=>ju(!n.classList.contains("sheet"));let t=s=>{D.sheetPause=s,D.sheetPauseSeen=!0,ut(),I("bpNote").hidden=!0,gu(),Wa()};I("bpKeep").onclick=()=>t(!0),I("bpOff").onclick=()=>t(!1),I("bpBtn").onclick=()=>{D.sheetPause=D.sheetPause===!1,D.sheetPauseSeen=!0,ut(),I("bpNote").hidden=!0,gu(),Wa()},km(),gu(),n.querySelectorAll("[data-cat]").forEach(s=>s.onclick=()=>{let a=e.querySelector(`[data-cath="${s.dataset.cat}"]`);a&&e.scrollTo({top:a.offsetTop-e.offsetTop,behavior:Hu?"auto":"smooth"})});let i=null;Om().map(s=>[s,tt[s]]).forEach(([s,a],r)=>{if(pc(s)!==i){i=pc(s);let p=document.createElement("div");p.className="tcat",p.dataset.cath=i,p.style.setProperty("--c",hm(i)),p.textContent=cm(i),e.appendChild(p)}let o=document.createElement("button");o.className="tbtn",o.dataset.type=s,o.setAttribute("aria-pressed","false"),o.style.setProperty("--c","#"+a.color.toString(16).padStart(6,"0"));let l=w?w.costOf(s):a.cost,c=w&&w.isLocked(s),u=l>a.cost?"up":l<a.cost?"down":"";o.classList.toggle("locked",!!c),o.disabled=!!c,o.innerHTML=`<span class="dot"></span><b>${a.name}</b><span class="cost">${c?`<em class="lock">${A("locked")}</em>`:`<span class="${u}">${l}</span>`} ${A("sMut")}${a.dtype?` \xB7 <i style="color:${Ht[a.dtype].color}">${Ht[a.dtype].name}</i>`:""}</span><kbd>${r<9?r+1:r===9?0:""}</kbd><small class="tdesc">${a.desc}</small>`,o.title=a.desc,o.onclick=()=>As(s),e.appendChild(o)}),Hm()}function Gm(){let n=document.getElementById("towers");return n&&!Vu()?n.offsetWidth+12:0}function Hm(){let n=innerWidth,e=innerHeight,t=Gm();t?bn.setViewOffset(n,e,t/2,0,n,e):bn.clearViewOffset()}var gw=()=>({first:A("tFirst"),last:A("tLast"),strong:A("tStrong")}),vw=["I","II","III","IV"];function Zu(){let n=ht;return!n||!w?"":n.clutter?`c${n.x},${n.y},${w.mut>=w.clearCost()}`:[n.id,n.level,n.path,n.target,n.userSet,n.spent,n.level<Zi&&w.mut>=w.upCost(n),w.state==="wave"].join("|")}function yw(n){let e=I("panel"),t=(w.level.clutter.find(s=>s.x===n.x&&s.y===n.y)||{}).kind||"socken",i=w.clearCost();e.hidden=!1,e.innerHTML=`
    <button class="small close" id="panelClose" aria-label="${A("close")}">\u2715</button>
    <h3>${A("k_"+t)}</h3>
    <p class="desc">${A("clutterDesc")}</p>
    <div class="acts"><button id="clearBtn" ${w.mut<i?"disabled":""}>${A("clearBtn")} <b>${i} ${A("sMut")}</b></button></div>`,I("clearBtn").onclick=()=>{if(!w.clearClutter(n.x,n.y)){Oe("no");return}let s=gc.get(n.x+","+n.y);s&&(Li(s.position.clone().setY(.3),1322e4,12),it.remove(s),gc.delete(n.x+","+n.y)),w.level.clutter=w.level.clutter.filter(a=>!(a.x===n.x&&a.y===n.y)),Oe("clear"),En(null),w.stats.cleared>=5&&Zt("tidy")},I("panelClose").onclick=()=>En(null),e.dataset.key=Zu()}var mi=null;function Ys(){let n=I("panel");if(ht&&ht.clutter){if(w.tileAt(ht.x,ht.y)===ci)return yw(ht);ht=null}if(!ht||!w.towers.includes(ht)){n.hidden=!0,ht=null;return}let e=ht,t=tt[e.type],i=w.stats_(e),s=w.needsPath(e),a=e.level<Zi?w.upCost(e):0,r=s&&mi&&mi.id===e.id?mi.p:null,o=e.level<Zi&&!s?w.statsFor(e.type,e.level+1,e.path,e.x,e.y):r?w.statsFor(e.type,e.level+1,r,e.x,e.y):null,l=(h,v,f,g=S=>S.toFixed(1),x=!1)=>`<div><span>${h}</span> ${g(v)}${f!=null&&g(f)!==g(v)?` <i class="${f<v!==x?"worse":""}">\u2192 ${g(f)}</i>`:""}</div>`,c=h=>Math.round(h*100)+" %",u=e.type==="lampe"&&!e.userSet?"strong":e.target,p=t.kind==="bolt"||t.kind==="beam"||t.kind==="chain"||t.kind==="snipe"||t.kind==="ignite"||t.kind==="charge",d=e.path?`<p class="pathnow"><b>${t.paths[e.path].name}:</b> ${t.paths[e.path].desc}</p>`:"",m=s?`
    <p class="note">${A("pathHint")}</p>
    <div class="paths">${["a","b"].map(h=>`
      <button class="pathbtn${r===h?" hov":""}" data-p="${h}" ${w.mut<w.upCost(e,h)?"disabled":""}>
        <b>${t.paths[h].name}</b><small>${t.paths[h].desc}</small><em>${w.upCost(e,h)} ${A("sMut")}</em>
      </button>`).join("")}</div>`:"";n.hidden=!1,n.innerHTML=`
    <button class="small close" id="panelClose" aria-label="${A("close")}">\u2715</button>
    <h3>${t.name} <small>${A("level")} ${vw[e.level-1]}</small></h3>
    <p class="desc">${t.desc}</p>
    ${d}
    ${w.tileModAt(e.x,e.y)?`<p class="tilemod">${Fw(w.tileModAt(e.x,e.y))}</p>`:""}
    <div class="facts">
      ${t.dtype?`<div><span>${A("fDtype")}</span> <i style="color:${Ht[t.dtype].color}">${Ht[t.dtype].name}</i></div>`:""}
      ${i.dmg||o?.dmg?l(A("fDmg"),i.dmg,o?.dmg):""}
      ${i.rate&&(i.dmg||o?.dmg)?l(A("fRate"),i.rate,o?.rate,h=>h.toFixed(2)):""}
      ${l(A("fRange"),i.range,o?.range,h=>h>=50?"\u221E":h.toFixed(1))}
      ${t.kind==="snipe"?`<div><span>${A("fSight")}</span> ${Math.round(w.sightShare(e.x,e.y,i.minRange)*100)} %</div>`:""}
      ${i.slow||o?.slow?l(A("fSlow"),i.slow,o?.slow,c):""}
      ${i.chain||o?.chain?l(A("fChain"),i.chain,o?.chain,h=>String(h)):""}
      ${i.targets>1||o?.targets>1?l(A("fTargets"),i.targets,o?.targets,h=>String(h)):""}
      ${i.stun||o?.stun?l(A("fStun"),i.stun,o?.stun,h=>h.toFixed(1)+" s"):""}
      ${i.splash||o?.splash?l(A("fSplash"),i.splash,o?.splash,c):""}
      ${i.execute||o?.execute?l(A("fExecute"),i.execute,o?.execute,c):""}
      ${i.shieldMul>1||o?.shieldMul>1?l(A("fShield"),i.shieldMul,o?.shieldMul,h=>"\xD7"+h):""}
      ${i.bossMul>1||o?.bossMul>1?l(A("fBoss"),i.bossMul,o?.bossMul,h=>"\xD7"+h):""}
      ${i.pierce||o?.pierce?l(A("fPierce"),+i.pierce,o&&+o.pierce,h=>h?A("yes"):A("no")):""}
      ${i.ramp||o?.ramp?l(A("fRamp"),1+i.ramp,o&&1+o.ramp,h=>"\xD7"+h.toFixed(1)):""}
      ${i.jump||o?.jump?l(A("fJump"),i.jump,o?.jump,c):""}
      ${i.spark||o?.spark?l(A("fSpark"),i.spark,o?.spark):""}
      ${i.burn||o?.burn?l(A("fBurn"),i.burn,o?.burn):""}
      ${i.mark||o?.mark?l(A("fMark"),i.mark,o?.mark,c):""}
      ${i.pause||o?.pause?l(A("fPause"),i.pause,o?.pause,h=>h.toFixed(1)+" s"):""}
      ${i.sleep||o?.sleep?l(A("fSleep"),i.sleep,o?.sleep,h=>h.toFixed(1)+" s"):""}
      ${i.sleep||t.kind==="mine"||t.kind==="charge"?l(A("fEvery"),1/i.rate,o&&1/o.rate,h=>h.toFixed(1)+" s",!0):""}
      ${i.heat||o?.heat?l(A("fHeat"),i.heat,o?.heat):""}
      ${i.stacks||o?.stacks?l(A("fStacks"),i.stacks,o?.stacks,h=>String(h)):""}
      ${i.spread||o?.spread?l(A("fSpread"),i.spread,o?.spread,h=>String(h)):""}
      ${i.mines||o?.mines?l(A("fMines"),i.mines,o?.mines,h=>String(h)):""}
      ${i.blast||o?.blast?l(A("fBlast"),i.blast,o?.blast):""}
      ${i.glue||o?.glue?l(A("fGlue"),i.glue,o?.glue,h=>h.toFixed(0)+" s"):""}
      ${i.star||o?.star?l(A("fStar"),i.star,o?.star):""}
      ${i.buffDmg||o?.buffDmg?l(A("fBuffDmg"),i.buffDmg,o?.buffDmg,c):""}
      ${i.buffRate||o?.buffRate?l(A("fBuffRate"),i.buffRate,o?.buffRate,c):""}
      ${i.charges||o?.charges?l(A("fCharges"),i.charges,o?.charges,h=>String(h)):""}
      ${i.heal||o?.heal?l(A("fHeal"),i.heal,o?.heal,h=>"+"+h):""}
      ${i.drones||o?.drones?l(A("fDrones"),i.drones,o?.drones,h=>String(h)):""}
    </div>
    ${p?`<div class="target"><span>${A("aim")}</span>${Object.entries(gw()).map(([h,v])=>`<button class="small" data-t="${h}" aria-pressed="${u===h}">${v}</button>`).join("")}</div>`:""}
    ${m}
    <div class="acts">
      ${s?"":`<button id="upBtn" ${e.level>=Zi||w.mut<a?"disabled":""}>${e.level<Zi?`${A("upgrade")} <b>${a} ${A("sMut")}</b>`:A("maxLevel")}</button>`}
      <button id="sellBtn">${A("sell")} <b>+${nu(e.spent)}</b></button>
    </div>`,n.querySelectorAll("[data-t]").forEach(h=>h.onclick=()=>{e.target=h.dataset.t,e.userSet=!0,Ys()}),n.querySelectorAll("[data-p]").forEach(h=>{h.onclick=()=>{mi=null,Pu(h.dataset.p)};let v=()=>{(!mi||mi.p!==h.dataset.p||mi.id!==e.id)&&(mi={id:e.id,p:h.dataset.p},Ys())},f=()=>{mi&&mi.p===h.dataset.p&&(mi=null,Ys())};h.onmouseenter=v,h.onfocus=v,h.onmouseleave=f,h.onblur=f}),I("upBtn")&&(I("upBtn").onclick=()=>Pu()),I("sellBtn").onclick=Vm,I("panelClose").onclick=()=>En(null),n.dataset.key=Zu()}function Pu(n){ht&&w.upgrade(ht,n)&&(Cm(ht),Oe("build"),ht.level>=Zi&&Zt("maxed"),Ys())}function Vm(){if(!ht||ht.clutter)return;let n=vi.get(ht.id);n&&(Li(n.g.position.clone().setY(.4),16765562,10),it.remove(n.g),n.drones.forEach(e=>it.remove(e)),vi.delete(ht.id)),w.sell(ht),Oe("sell"),En(null)}function xw(n){let e=Math.round((n.scale-1)*100);if(!e||!n.preview)return"";let t=n.lastProg==null?"":" "+A("scaleLast",{p:Math.round(n.lastProg*100)});return` <span class="scl ${e>0?"up":"down"}" title="${A("scaleTip")}${t}">${e>0?"+":"\u2212"}${Math.abs(e)} %</span>`}var yc=(n,e)=>`<span class="dchip ${e}" style="--c:${Ht[n].color}">${Ht[n].name}</span>`;function _w(n){if(!n.themes)return"";let e=(i,s,a)=>`<span class="gh dt" style="--c:${Ht[i].color}">${Ht[i].name}</span><span class="tmod ${s}">${A(a)}</span>`,t=[...n.advice.good.map(i=>e(i,"down","goodVs")),...n.advice.bad.map(i=>e(i,"up","weakTonight"))];return`<b>${A("themeLbl")}:</b> ${n.themes.map(i=>A("theme_"+i)).join(" + ")}${t.length?`<div class="ilist">${t.map(i=>`<span class="ient">${i}</span>`).join("")}</div>`:""}`}function Wm(){if(!w)return;let n=e=>w.advice.good.includes(e)?"good":w.advice.bad.includes(e)?"bad":"";document.querySelectorAll(".tbtn").forEach(e=>{let t=n(tt[e.dataset.type].dtype);e.classList.toggle("adv-good",t==="good"),e.classList.toggle("adv-bad",t==="bad"),e.title=t?A(t==="good"?"tRecGood":"tRecBad"):""}),document.querySelectorAll("[data-cat]").forEach(e=>{let t=n(e.dataset.cat);e.classList.toggle("adv-good",t==="good"),e.classList.toggle("adv-bad",t==="bad")})}var $s=null,Vr={};function bw(n){return $m("g:"+n,e=>Am(n,Le[n],e))}function ww(n){return $m("t:"+n,e=>{let t={id:"__thumb_"+n,type:n,x:0,y:0,level:1,path:null},i=Xu(t);it.remove(i.g),vi.delete(t.id);for(let s of i.drones)it.remove(s),s.visible=!0,s.position.set(.35,.75,.2),e.add(s);i.glow.visible=!1,i.up.visible=!1,i.g.position.set(0,0,0),e.add(i.g)})}function $m(n,e){let t=n;if(Vr[t]!==void 0)return Vr[t];try{$s||($s=new kr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),$s.setPixelRatio(1),$s.setSize(180,180),$s.outputColorSpace=$t);let i=new xa;i.add(new Ma(14673663,3156026,1.6));let s=new Sa(16777215,1.4);s.position.set(3,4,2),i.add(s);let a=new lt;e(a),i.add(a);let r=new Hn;a.updateMatrixWorld(!0),a.traverse(u=>{if(!(!u.isMesh||u.geometry===It)){for(let p=u;p;p=p.parent)if(!p.visible)return;r.expandByObject(u)}}),r.isEmpty()&&r.setFromObject(a);let o=r.getCenter(new U),l=r.getSize(new U).length(),c=new dn(32,1,.01,100);c.position.set(o.x+l*1.3,o.y+l*.5,o.z+l*.68),c.lookAt(o),$s.render(i,c),Vr[t]=$s.domElement.toDataURL()}catch{Vr[t]=""}return Vr[t]}function Mw(n){let e=tt[n],t=ww(n),i=Ht[e.dtype];return`<div class="gcard">${t?`<img src="${t}" alt="" width="120" height="120">`:""}<div><b>${e.name}</b>${i?`<p class="gvs"><span class="dchip" style="--c:${i.color}">${i.name}</span></p>`:""}<p>${e.desc}</p></div></div>`}function Ku(n){let e=Le[n],t=e.res||{},i=Object.keys(t).filter(r=>t[r]>1),s=Object.keys(t).filter(r=>t[r]<1),a=bw(n);return`<div class="gcard">${a?`<img src="${a}" alt="" width="120" height="120">`:""}<div><b>${e.name}</b><p>${e.info}</p>
    ${i.length?`<p class="gvs">${i.map(r=>yc(r,"good")).join(" ")} ${A("goodVs")}</p>`:""}${[[s.filter(r=>t[r]<=.6),"badVs"],[s.filter(r=>t[r]>.6),"badVsMild"]].filter(([r])=>r.length).map(([r,o])=>`<p class="gvs">${r.map(l=>yc(l,"bad")).join(" ")} ${A(o)}</p>`).join("")}</div></div>`}var kt=document.createElement("div");kt.id="gtip";kt.hidden=!0;document.body.appendChild(kt);var sn=null;function Ju(n){let e=kt.offsetWidth,t=kt.offsetHeight,i=n.clientX+14,s=n.clientY+18;i+e>innerWidth-8&&(i=Math.max(8,n.clientX-e-14)),s+t>innerHeight-8&&(s=Math.max(8,n.clientY-t-14)),kt.style.left=i+"px",kt.style.top=s+"px"}document.addEventListener("pointerover",n=>{if(n.pointerType==="touch")return;let e=n.target.closest&&n.target.closest("[title],[data-tip],[data-ghost],[data-tower]");if(!e){sn!==Mt.domElement&&(sn=null,kt.hidden=!0);return}if(e.hasAttribute("title")){let i=e.getAttribute("title");e.removeAttribute("title"),i&&(e.dataset.tip=i,!e.hasAttribute("aria-label")&&e.textContent.trim().length<3&&e.setAttribute("aria-label",i))}let t=e.dataset.ghost&&Le[e.dataset.ghost]?Ku(e.dataset.ghost):e.dataset.tower&&tt[e.dataset.tower]?Mw(e.dataset.tower):e.dataset.tip?Di(e.dataset.tip):"";if(!t){kt.hidden=!0;return}sn=e,kt.className=e.dataset.ghost||e.dataset.tower?"card":"",kt.innerHTML=t,kt.hidden=!1,Ju(n)});document.addEventListener("pointermove",n=>{if(!(!sn||kt.hidden)){if(!document.body.contains(sn)){let e=document.elementFromPoint(n.clientX,n.clientY)?.closest("[data-ghost],[data-tip],[data-tower]");if(e&&(e.dataset.ghost||"")===(sn.dataset.ghost||"")&&(e.dataset.tower||"")===(sn.dataset.tower||"")&&(e.dataset.tip||"")===(sn.dataset.tip||""))sn=e;else{kt.hidden=!0,sn=null;return}}Ju(n)}});document.addEventListener("pointerdown",()=>{kt.hidden=!0,sn=null,Zr=""});function Sw(){if(!w||D.introOff||w.state!=="build"||w.wave>0||I("overlay").classList.contains("on"))return Lu();let n=w.night+":"+w.seed;if(D.ovShown===n)return Lu();D.ovShown=n;let e=["gruebel",...ic(w.night,w.themes).filter(s=>!(s==="verdraengt"&&w.isLocked("tagebuch")))];e.push("albtraum"),w.night===qn&&e.push("grossalb");let t=D.introRun||(D.introRun=[]);e.forEach(s=>{t.includes(s)||t.push(s),D.seenTypes.includes(s)||D.seenTypes.push(s)}),ut();let i=Ie;Ie=!0,St(`<h2>${A("sNight")} ${w.night} \xB7 ${w.themes.map(s=>A("theme_"+s)).join(" + ")}</h2>
    <p class="gvs">${w.advice.good.length?`${w.advice.good.map(s=>yc(s,"good")).join(" ")} ${A("goodVs")}`:""}${w.advice.good.length&&w.advice.bad.length?" \xB7 ":""}${w.advice.bad.length?`${w.advice.bad.map(s=>yc(s,"bad")).join(" ")} ${A("weakTonight")}`:""}</p>
    <div class="ggrid">${e.map(Ku).join("")}</div>
    <p class="note">${A("ovNote")}</p>
    <div class="acts"><button class="primary" id="introOk">${A("newGhostsGo")}</button></div>`),I("introOk").onclick=()=>{St(null),Ie=i}}function Lu(){if(!w||D.introOff||w.state!=="build"||!w.preview||I("overlay").classList.contains("on"))return;let n=D.introRun||(D.introRun=[]),e=[...new Set(w.preview.map(([,i])=>i))].filter(i=>!n.includes(i)&&!Le[i].gold);if(!e.length)return;e.forEach(i=>{n.push(i),D.seenTypes.includes(i)||D.seenTypes.push(i)}),ut();let t=Ie;Ie=!0,St(`<h2>${A("newGhosts")}</h2>${e.map(Ku).join("")}<div class="acts"><button class="primary" id="introOk">${A("newGhostsGo")}</button></div>`),I("introOk").onclick=()=>{St(null),Ie=t}}function Tw(n){let e=n.towerMods,t=Object.keys(e.cost).map(a=>{let r=Math.round((e.cost[a]-1)*100);return`<span class="gh lt" style="--c:${Ht[tt[a].dtype]?Ht[tt[a].dtype].color:"#aab"}" data-tower="${a}">${tt[a].name}</span><span class="tmod ${r>0?"up":"down"}">${r>0?"+":"\u2212"}${Math.abs(r)} % ${A("gPrice")}</span>`});e.locked&&t.push(`<span class="gh lt" style="--c:${Ht[tt[e.locked].dtype]?Ht[tt[e.locked].dtype].color:"#aab"}" data-tower="${e.locked}">${tt[e.locked].name}</span><span class="tmod lock">${A("locked")}</span>`);let i=n.ghostMods.map(a=>{let r=Math.round(Math.abs(a.v)*100),o=a.type==="*"?`<span class="gh all">${A("allGhosts")}</span>`:`<span class="gh" style="--c:#${Le[a.type].color.toString(16).padStart(6,"0")}" data-ghost="${a.type}">${Le[a.type].name}</span>`,c=`${(a.stat==="dmg"?-a.v:a.v)>0?"+":"\u2212"}${r} % ${A(a.stat==="hp"?"gHp":a.stat==="speed"?"gSpeed":"gArmor")}`;return`${o}<span class="tmod ${a.up?"up":"down"}">${c}</span>`}),s=(a,r)=>`<b>${a}</b><div class="ilist">${r.map(o=>`<span class="ient">${o}</span>`).join("")}</div>`;return[_w(n),t.length?s(A("nightMods"),t):"",i.length?s(A("ghostMods"),i):""].filter(Boolean)}function um(n){let e=n.activeBuffs(),t=Object.keys(Gt).filter(i=>e[i]);return t.length?`<b>${A("buffsLbl")}</b> `+t.map(i=>`<span class="gh" style="--c:#${Gt[i].color.toString(16).padStart(6,"0")}" title="${Gt[i].info}">\u{1F4F1} ${Gt[i].name} <i>${Gt[i].fx}</i> ${e[i].n}\xD7 \xB7 ${isFinite(e[i].t)?Math.ceil(e[i].t)+" s":"\u221E"}</span>`).join(" "):""}function dm(n){if(!n)return A("lastWaveDone");let e={};for(let[,i]of n)e[i]=(e[i]||0)+1;let t=Object.keys(Le);return Object.entries(e).sort((i,s)=>t.indexOf(i[0])-t.indexOf(s[0])).map(([i,s])=>`<span class="gh" style="--c:#${Le[i].color.toString(16).padStart(6,"0")}" data-ghost="${i}">${s}\xD7 ${Le[i].name}${Le[i].invisible?` <i>${A("invisible")}</i>`:""}</span>`).join(" ")}var Zs="",Va=0,Iu=0,Du=0,qm=matchMedia("(max-width:760px),(max-height:500px)");function Xm(n=1){if(Iu<2)return;Va=(Va+n)%Iu;let e=I("next").querySelectorAll(".iblk"),t=I("next").querySelectorAll(".idots i");e.forEach((i,s)=>i.classList.toggle("cur",s===Va)),t.forEach((i,s)=>i.classList.toggle("on",s===Va))}I("next").addEventListener("click",()=>{qm.matches&&(Xm(),Du=performance.now())});function Ym(){let n=w,e=[n.night,n.wave,n.ruhe,Math.floor(n.mut),n.state,Es,Ie,n.offer&&n.offer.id,n.light.used,n.charms.length,n.state==="wave"?n.queue.length+":"+n.ghosts.length+":"+um(n):""].join("|");if(e===Zs)return;Zs=e,requestAnimationFrame(()=>{let r=document.documentElement.style;r.setProperty("--hdr",document.querySelector("header").offsetHeight+"px"),requestAnimationFrame(()=>r.setProperty("--tl",Math.round(I("topleft").getBoundingClientRect().bottom)+"px"))}),I("hNight").textContent=n.night>qn?`${n.night} \u221E`:`${n.night}/${qn}`,I("hDiff").textContent=["\u25BE","","\u25B4","\u25B4\u25B4"][n.diff.lvl],I("hDiff").className="diff d"+n.diff.lvl,I("hDiff").title=n.diff.name+": "+n.diff.info,I("hWave").textContent=`${n.wave}/${n.waves}`,I("hRuhe").textContent=n.ruhe,I("hMut").textContent=mw(n.mut),I("ruheBar").style.width=Math.min(1,n.ruhe/n.maxRuhe)*100+"%",I("hWeather").textContent=Km[n.weather],I("hWeatherBox").title=`${hi[n.weather].name}: ${hi[n.weather].info}`,I("hCharms").textContent=n.charms.length,I("hCharmBox").title=n.charms.length?Lw(n.charms):A("charmNone"),I("hCharmBox").hidden=n.daily;let t=I("lightBtn");t.disabled=!n.canLight(),t.classList.toggle("ready",n.canLight()),Iw(),I("hRuheBox").classList.toggle("hot",n.ruhe<=6);let i=I("waveBtn");i.disabled=n.state!=="build",i.textContent=n.state==="wave"?A("waveRunning"):A("startWave",{n:n.wave+1});let s=n.state==="wave"?n.queue.filter(([,r])=>r!=="gold").concat(n.ghosts.map(r=>[0,r.type])):null,a=[n.state==="build"?`<b>${A("nextWave")}</b>${xw(n)} ${dm(n.preview)}`:s&&s.length?`<b>${A("waveLeft")}</b> ${dm(s)}`:"",n.state==="wave"?um(n):"",...Tw(n)].filter(Boolean);Iu=a.length,I("next").innerHTML=a.map((r,o)=>`<div class="iblk${o===Va%a.length?" cur":""}">${r}</div>`).join("")+(a.length>1?`<div class="idots" aria-hidden="true">${a.map((r,o)=>`<i class="${o===Va%a.length?"on":""}"></i>`).join("")}</div>`:""),hg(),cg(),document.querySelectorAll(".tbtn").forEach(r=>r.classList.toggle("poor",n.mut<n.costOf(r.dataset.type))),ht&&I("panel").dataset.key!==Zu()&&Ys()}var Ms=n=>!!(D.tut&&D.tut[n]);function Qu(n){Ms(n)||(D.tut={...D.tut||{},[n]:!0},ut())}var kn=null,fm=0;function mc(n,e=0){if(Ms(n)||kn===n)return;kn=n;let t=I("tutHint"),i=n==="upgrade"||n==="leak";t.innerHTML=`<p>${A("tut_"+n)}</p>${i?`<button class="small" id="tutOk">${A("tutOk")}</button>`:""}`,t.hidden=!1,i&&(I("tutOk").onclick=()=>$a(!0)),clearTimeout(fm),e&&(fm=setTimeout(()=>{kn===n&&$a(!0)},e*1e3))}function Ew(){if(!w||I("overlay").classList.contains("on"))return;let n=Ie;Ie=!0,St(`<h2>${A("invisT")}</h2><p>${A("invisText",{t:tt.tagebuch.name})}</p><div class="acts"><button class="primary" id="invisOk">${A("tutOk")}</button></div>`),I("invisOk").onclick=()=>{St(null),Ie=n}}function $a(n){kn&&n&&Qu(kn),kn=null,I("tutHint").hidden=!0}var ed=()=>!!(w&&w.state==="build"&&w.night===1&&w.wave===0);function Aw(){let n=I("overlay").classList.contains("on")||I("setModal").classList.contains("on"),e=ed()&&!n;if(I("tutBox").hidden=!!(Qi&&I("towers").classList.contains("sheet")),I("startMid").hidden===e&&(I("startMid").hidden=!e,I("startMid").textContent=A("startWave",{n:1})),I("towers").classList.toggle("tutGlow",e&&!Ms("build")),n){kn&&(I("tutHint").hidden=!0);return}kn&&(I("tutHint").hidden=!1),e?Ms("build")?Ms("start")||(kn==="build"&&$a(!1),mc("start")):mc("build"):(kn==="build"||kn==="start")&&$a(!1),w&&w.state==="build"&&w.wave>=1&&Ms("start")&&!Ms("upgrade")&&!kn&&mc("upgrade")}I("startMid").onclick=()=>Qr();function Qr(){!w||!w.startWave()||(Qu("start"),kn==="start"&&$a(!1),Oe("start"),jm(),Wa())}var Yr=0,td=!1,Nu=null,Cw=6;function jm(){Yr=Cw}function Rw(n){!Ie&&!I("overlay").classList.contains("on")&&(Yr=Math.max(0,Yr-n));let e=!!(D.infoPin||td||Yr>0);e!==Nu&&(Nu=e,I("next").classList.toggle("off",!e),I("infoToggle").setAttribute("aria-expanded",String(e)),Zs="")}I("infoToggle").onclick=()=>{let n=Nu;td=!n,Yr=0,n&&D.infoPin&&(D.infoPin=!1,ut(),nd())};var nd=()=>{I("infoPin").setAttribute("aria-pressed",String(!!D.infoPin))};I("infoPin").onclick=()=>{D.infoPin=!D.infoPin,D.infoPin||(td=!1),ut(),nd()};nd();function Zm(){if(w){if(!w.useLight()){w.state==="wave"&&!w.light.used&&es(A("lightLater"));return}vc()}}var Pw=15,Km={klar:"\u2726",vollmond:"\u263E",gewitter:"\u26A1",regen:"\u2602",nebel:"\u224B"},Lw=n=>{let e={};for(let t of n)e[t]=(e[t]||0)+1;return Object.entries(e).map(([t,i])=>`${ui[t].name}${i>1?" \xD7"+i:""}: ${ui[t].info}`).join(`
`)};function Iw(){let n=I("offer"),e=w.offer;if(!e||w.state!=="build"){n.hidden=!0,n.innerHTML="";return}n.hidden=!1,n.innerHTML=`<b>${A("offerTitle")}: ${Ci[e.id].name}</b><p>${Ci[e.id].info.replace("{mut}",e.mut).replace("{cost}",e.cost)}</p>
    <div class="row"><button class="primary" id="offerYes" ${w.canTakeOffer()?"":"disabled"}>${A("take")}</button><button id="offerNo">${A("skip")}</button></div>
    <span class="count" id="offerCount"></span>`,I("offerYes").onclick=()=>{w.answerOffer(!0)&&(Oe("charm"),Zs="",Ji=0)},I("offerNo").onclick=()=>{w.answerOffer(!1),Zs="",Ji=0}}I("lightBtn").onclick=Zm;var ts="",$r=!1,Zn=n=>{n&&!$r&&!Ie&&w&&(Ie=!0,$r=!0),!n&&$r&&(Ie=!1,$r=!1),I("ctl").classList.toggle("open",n),I("setModal").classList.toggle("on",n),I("setBtn").setAttribute("aria-expanded",String(n)),ts="",id()};function id(){let n=w&&w.daily;I("menuMode").textContent=ts==="mode"?A("sure"):n?A("toRun"):A("daily"),I("menuRestart").textContent=ts==="restart"?A("sure"):n?A("restartDaily"):A("restartNight"),I("menuMode").classList.toggle("sure",ts==="mode"),I("menuRestart").classList.toggle("sure",ts==="restart"),I("menuBoard").hidden=!fi(),I("menuCode").hidden=!fi(),I("menuCharms").hidden=!w||w.daily,I("menuDiff").textContent=A("menuDiff",{d:xn[D.diff||"normal"].name}),I("menuDiff").hidden=!!(w&&w.daily)}function Jm(n){let e=Ie;Ie=!0;let t=D.diff||"normal",i=D.night>1||!!D.run;St(`<h2>${A("diffTitle")}</h2>
    ${i?`<p class="note">${A("diffNote")}</p>`:""}
    ${fi()?`<div class="lbform"><label for="runName">${A("liveName")}</label><div class="row"><input id="runName" maxlength="20" autocomplete="nickname" placeholder="${A("lbPh")}" value="${Di(D.name||"")}"></div></div>`:""}
    <div class="diffs">${zr.map(s=>`<button data-diff="${s}" class="${s===t?"cur":""}"><b>${xn[s].name}</b><small>${xn[s].info}</small></button>`).join("")}</div>
    <div class="acts"><button id="diffBack">${A("back")}</button></div>`),document.querySelectorAll("[data-diff]").forEach(s=>s.onclick=()=>{let a=document.getElementById("runName");a&&a.value.trim()&&(D.name=a.value.trim().slice(0,20)),Ie=!1,Oe("start"),wc(s.dataset.diff)}),I("diffBack").onclick=()=>{Ie=e,n()}}I("menuDiff").onclick=()=>{Zn(!1),Jm(()=>St(null))};function Qm(){if(!w)return;let n=Ie;Ie=!0;let e={};for(let t of w.charms)e[t]=(e[t]||0)+1;St(`<h2>${A("sCharms")}</h2>
    ${w.charms.length?`<ul class="achs">${Object.entries(e).map(([t,i])=>`<li class="got"><b>${ui[t].name}${i>1?` \xD7${i} <small>(${A("charmEff",{e:(2*(1-.5**i)).toLocaleString(ou())})})</small>`:""}</b><span>${ui[t].info}</span></li>`).join("")}</ul>`:`<p class="note">${A("charmNone")}</p>`}
    <p class="note">${A("charmNote")}</p>
    <div class="acts"><button class="primary" id="charmBack">${A("back")}</button></div>`),I("charmBack").onclick=()=>{St(null),Ie=n}}I("hCharmBox").onclick=Qm;function Dw(){if(!w)return;let n=Ie;Ie=!0,St(`<h2>${A("sWeather")}</h2>
    <ul class="achs">${Object.keys(hi).map(e=>`<li class="${e===w.weather?"got":""}"><b>${Km[e]} ${hi[e].name}${e===w.weather?` \xB7 ${A("tonight")}`:""}</b><span>${hi[e].info}</span></li>`).join("")}</ul>
    <p class="note">${A("weatherNote")}</p>
    <div class="acts"><button class="primary" id="weatherBack">${A("back")}</button></div>`),I("weatherBack").onclick=()=>{St(null),Ie=n}}I("hWeatherBox").onclick=Dw;I("menuCharms").onclick=()=>{Zn(!1),Qm()};var eg=()=>I("menuNews").classList.toggle("new",D.newsSeen!==Hr);function tg(){let n=Ie,e=Mc||!w;Ie=!0,D.newsSeen=Hr,ut(),eg();let t=Oa()==="de"?"de":"en";St(`<h2>${A("news")}</h2><div class="news">${du.map(i=>`<h3>v${i.v}<small>${i.d}</small></h3><ul>${i[t].map(s=>`<li>${Di(s)}</li>`).join("")}</ul>`).join("")}</div>
    <div class="acts"><button class="primary" id="newsBack">${A("back")}</button></div>`),I("newsBack").onclick=()=>{e?(Ie=n,An()):(St(null),Ie=n)}}I("menuNews").onclick=()=>{Zn(!1),tg()};var ng=()=>{I("menuIntro").textContent=A(D.introOff?"introOff":"introOn"),I("menuIntro").setAttribute("aria-pressed",String(!D.introOff))};I("menuIntro").onclick=()=>{D.introOff=!D.introOff,ut(),ng()};ng();I("menuTips").onclick=()=>{D.tut={},ut(),$a(!1),I("menuTips").textContent=A("tipsDone"),setTimeout(()=>I("menuTips").textContent=A("tipsReset"),2500)};eg();I("menuCode").onclick=()=>{Zn(!1);let n=Ie;Ie=!0,ig(()=>{St(null),Ie=n})};I("menuBoard").onclick=()=>{Zn(!1);let n=Ie;Ie=!0,Jr=()=>{St(null),Ie=n,Jr=An},Tc("all")};I("menuMode").onclick=()=>{if(w&&ts!=="mode"){ts="mode",id();return}Zn(!1),w&&w.daily?Nw():(Sc(),Oe("start"),eo())};I("menuRestart").onclick=()=>{if(w){if(ts!=="restart"){ts="restart",id();return}Zn(!1),Oe("start"),w.daily?eo():(D.run=null,Cs(w.night,D.bonus,w.seed))}};I("menuQuit").onclick=()=>{Zn(!1),w&&!w.daily&&Sc(),w=null,Ie=!1,document.body.classList.remove("anxious","panic"),ru(!1),An()};function ig(n){D.cloud||(D.cloud=Xp(),ut(),Sm(!0)),St(`<h2>${A("saveCode")}</h2>
    <p class="note">${A("codeInfo")}</p>
    <div class="codebox"><b id="codeShow">${uu(D.cloud)}</b><button class="small" id="codeCopy">${A("copy")}</button></div>
    <p class="note" id="cloudStatus">${Ha?A("codeSynced",{t:Ha}):A("codeSaving")}</p>
    <div class="lbform"><label for="codeIn">${A("codeLoadLbl")}</label>
      <div class="row"><input id="codeIn" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX"><button id="codeLoad">${A("loadBtn")}</button></div>
      <span id="codeStatus" class="note" role="status"></span></div>
    <div class="acts"><button id="codeBack">${A("back")}</button></div>`),I("codeBack").onclick=n,I("codeCopy").onclick=async()=>{try{await navigator.clipboard.writeText(uu(D.cloud)),I("codeCopy").textContent=A("copied")}catch{}};let e="";I("codeLoad").onclick=async()=>{let t=Yp(I("codeIn").value);if(t.length!==8){I("codeStatus").textContent=A("codeBad");return}if(e!==t){e=t,I("codeLoad").textContent=A("sure"),I("codeStatus").textContent=A("codeWarn");return}I("codeLoad").disabled=!0,I("codeStatus").textContent=A("lbLoading");try{let i=await Zp(t);if(!i||typeof i!="object"){I("codeStatus").textContent=A("codeNone"),I("codeLoad").disabled=!1;return}localStorage.setItem(Gu,JSON.stringify({...i,cloud:t})),location.reload()}catch(i){I("codeStatus").textContent=i.message,I("codeLoad").disabled=!1}}}function Nw(){Oe("start"),D.night>1||D.run?Cs(D.night,D.bonus,D.seed,D.run):wc()}I("setBtn").onclick=n=>{n.stopPropagation(),Zn(!I("ctl").classList.contains("open"))};I("setClose").onclick=()=>Zn(!1);addEventListener("pointerdown",n=>{n.target.closest("#ctlSet,#setBtn")||Zn(!1)});function sg(){Es=Es===1?2:Es===2?3:1}function ku(){Ie=!Ie,$r=!1,Xr=!1}I("waveBtn").onclick=Qr;I("next").addEventListener("click",n=>{let e=n.target.closest(".gh");e&&Qi&&Le[e.dataset.ghost]&&es(`${Le[e.dataset.ghost].name}: ${Le[e.dataset.ghost].info}`)});I("speedBtn").onclick=sg;I("pauseBtn").onclick=ku;var ag=()=>{document.body.classList.toggle("noinfo",!D.info),I("infoBtn").setAttribute("aria-pressed",String(D.info));let n=document.getElementById("descBtn");n&&n.setAttribute("aria-pressed",String(D.info))};I("infoBtn").onclick=()=>{D.info=!D.info,ut(),ag()};ag();var rg=()=>{I("autoBtn").setAttribute("aria-pressed",String(!!D.auto))};I("autoBtn").onclick=()=>{D.auto=!D.auto,Ji=0,ut(),rg()};rg();var vu=-1,pm=null;function kw(n){let e=!!(D.auto&&w&&w.state==="wave"),t=D.auto&&w&&w.state==="build"&&!ed()?Math.min(1,Ji/n):0;e!==pm&&(pm=e,I("autoBtn").classList.toggle("run",e)),(Math.abs(t-vu)>.004||t===0!=(vu===0))&&(vu=t,I("autoBtn").querySelector(".ring").style.setProperty("--p",t.toFixed(3)))}var sd=()=>{let n=au(),e=n?A("soundOff"):A("soundOn");I("soundBtn").innerHTML=`<span class="long">${e}</span><span class="short">${n?"\u{1F507}":"\u{1F50A}"}</span>`,I("soundBtn").title=e};function og(n,e){n.dataset.html!==e&&(n.dataset.html=e,n.innerHTML=e)}function lg(n,e){n.dataset.tip!==e&&n.title!==e&&(n.title=e)}function cg(){let n=Ie?A("resume"):A("pause");og(I("pauseBtn"),`<span class="ico ${Ie?"play":"pause"}"></span><span class="long"> ${n}</span>`),lg(I("pauseBtn"),n+" (P)"),I("pauseBtn").setAttribute("aria-pressed",String(Ie))}function hg(){let n=A("speed",{s:Es});og(I("speedBtn"),`<span class="long">${n.replace(/×\d+$/,"")}</span>\xD7${Es}`),lg(I("speedBtn"),n)}I("soundBtn").onclick=()=>{Up(!au()),sd()};sd();var ad=()=>{let n=D.low?A("gfxLow"):A("gfxFull");I("gfxBtn").textContent=n,I("gfxBtn").title=A("tGfx"),I("gfxBtn").setAttribute("aria-pressed",String(!!D.low))};function ug(n){D.low=!!n,ut(),document.body.classList.toggle("low",D.low),Mt.setPixelRatio(D.low?1:Math.min(2,devicePixelRatio)),Mt.shadowMap.enabled=!D.low,qr=!0,yi.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>t.needsUpdate=!0)}),Ss&&(Ss.visible=!D.low),Yn&&(Yn.visible=!D.low),Wu(),ad()}I("gfxBtn").onclick=()=>ug(!D.low);document.body.classList.toggle("low",!!D.low);ad();var cc=0,yu=0;function Uw(n){D.low||D.gfxHint||Ie||!w||w.state!=="wave"||(cc+=n,yu++,!(cc<8)&&(yu/cc<30&&(D.gfxHint=!0,ut(),es(A("gfxHint"))),cc=0,yu=0))}function St(n){let e=I("overlay");if(Mc=!1,!n){e.classList.remove("on");return}I("ovBox").innerHTML=n,e.classList.add("on")}function Cs(n,e,t=null,i=null){St(null),t==null&&(t=Math.random()*2**31|0),D.charmPending&&(D.charms=(D.charms||[]).concat(D.charmPending),D.charmPending=null,ut(),D.charms.length>=5&&Zt("charms5"));let s=D.themeHist||{},a=Object.keys(s).map(Number).filter(c=>c<n).sort((c,u)=>c-u).map(c=>s[c]);w=new Fr(n,t,e,{charms:D.charms||[],scale:D.scale||1,diff:D.diff||"normal",themeHist:a}),D.themeHist={...s,[n]:w.themes},jm(),i&&i.night===n&&i.seed===t&&Hw(i),D.night=n,D.bonus=e,D.seed=t,i||(D.run=null),ut(),mg();let r=w.level.branches,o=w.level.spawns.length,l=A("wege",{n:r,sp:o});n===qn?Nn(A("lastNight",{wege:l}),5200):Nn(A("nightBanner",{n,endless:n>qn,wege:l}),4200),dg(4400),pg(w.weather==="klar"?4400:8200)}var xc=()=>new Date().toISOString().slice(0,10);function eo(){St(null);let n=xc();w=new Fr(iu,Pp(n),0,{daily:!0}),w.day=n,mg(),Nn(A("dailyBanner",{day:n,wege:A("wege",{n:w.level.branches,sp:w.level.spawns.length})}),4200),dg(4400),pg(w.weather==="klar"?4400:8200)}function dg(n){if(w.weather==="klar")return;let e=w;setTimeout(()=>{w===e&&Nn(A("weatherBanner",{name:hi[e.weather].name,info:hi[e.weather].info}),3600)},n)}var Uu=[],fg=n=>`${n>0?"+":"\u2212"}${Math.round(Math.abs(n)*100)} %`;function Bw(n){let e=Gt[n.kind];return`<b style="color:${"#"+e.color.toString(16).padStart(6,"0")}">\u{1F4F1} ${e.name}</b> <i>${e.fx}</i><br>${e.info}<br><span style="opacity:.75">${A("phoneTap")}</span>`}function Bu(n){return A("tileTip",{r:li[n.rar].name,k:n.good?A("tileGood"):A("tileBad"),v:fg(n.v),s:bs[n.stat].name})}function Fw(n){return`<b style="color:${"#"+li[n.rar].color.toString(16).padStart(6,"0")}">${li[n.rar].name} ${n.good?"\u25B2":"\u25BC"}</b> ${A("tileHere",{v:fg(n.v),s:bs[n.stat].name})}`}function Ow(){Uu.length=0;for(let n of w.tileMods){let e=new lt;e.position.copy(ct(n.x,n.y,0));let t=li[n.rar].color,i=new G(new In(.4,.48,32),new Ne({color:t,transparent:!0,opacity:.85,side:yt,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.025,e.add(i);let s=new G(It,gi(t,.35));s.rotation.x=-Math.PI/2,s.scale.setScalar(1.1),s.position.y=.02,e.add(s);let a=new G(new ii(.11,.24,12),new Ne({color:n.good?7332e3:16738906}));n.good||(a.rotation.x=Math.PI),a.position.y=.4,e.add(a),it.add(e),Uu.push({m:n,g:e,ring:i,arrow:a,glow:s,born:bt})}}function zw(){for(let n of Uu){let e=!!w.towerAt(n.m.x,n.m.y),t=bt-n.born;n.arrow.visible=!e,n.arrow.position.y=.4+Math.sin(bt*2.4+n.m.x)*.06,n.arrow.rotation.y+=.03;let i=Math.max(0,1-t/6);n.ring.scale.setScalar(1+i*.35*(.5+.5*Math.sin(bt*6))),n.glow.material.opacity=.25+i*.4+(n.m.rar>=2?.1*Math.sin(bt*3):0)}}function pg(n){let e=w,t=e.tileMods.length,i=e.towerMods,s=Object.keys(i.cost).find(o=>i.cost[o]>1),a=Object.keys(i.cost).find(o=>i.cost[o]<1),r=[];t&&r.push(A("tilesBanner",{n:t})),s&&r.push(A("towerUpBanner",{name:tt[s].name,p:Math.round((i.cost[s]-1)*100)})),a&&r.push(A("towerDownBanner",{name:tt[a].name,p:Math.round((1-i.cost[a])*100)})),i.locked&&r.push(A("towerLockBanner",{name:tt[i.locked].name})),e.ghostMods.length&&r.push(A("ghostModsBanner")),r.length&&setTimeout(()=>{w===e&&Nn(r.join(" "),4600)},n)}function mg(){_c="",$b(),Ow(),zm(),En(null),As(null),Zs="",uc=5,qs=0,I("hWege").textContent=w.level.branches,I("hSeed").textContent=w.daily?w.day:Vw(w.seed),Wm(),setTimeout(Sw,300)}var Gw=()=>`<div class="langs" role="group" aria-label="${A("lang")}">${Object.entries(Gr).map(([n,e])=>`<button class="small" data-lang="${n}" aria-pressed="${n===Oa()}">${e}</button>`).join("")}</div>`,Mc=!1;function gg(n){Gr[n]&&(D.lang=n,ut(),lu(n),cu(),sd(),ad(),wg(),I("langSel").value=Oa(),w?(zm(),document.querySelectorAll(".tbtn").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.type===wt))),Zs="",Ym(),Ys()):vg(),Mc&&An())}function vg(){hg(),cg(),I("waveBtn").textContent=A("startWave",{n:1})}vg();I("langSel").value=Oa();I("langSel").onchange=n=>gg(n.target.value);I("ovBox").addEventListener("click",n=>{let e=n.target.closest("[data-lang]");e&&gg(e.dataset.lang)});cu();function An(){let n=D.night>1||!!D.run,e=D.charms?D.charms.length:0,t=(i,s,a,r)=>`<button class="tcard ${s}" id="${i}"><b>${a}</b><small>${r}</small></button>`;St(`
    <h1>Nachtlicht</h1>
    ${Gw()}
    <p>${A("intro")}</p>
    <h3 class="tsec">${A("tPlay")}</h3>
    <div class="tplay">
      ${n?t("contBtn","primary",A("cont",{n:D.night,w:D.run&&D.run.wave?D.run.wave+1:0}),A("subCont",{d:xn[D.diff||"normal"].name,c:e})):""}
      ${t("newBtn",n?"":"primary",A("newRunT"),n?A("subNewWarn"):A("subNew"))}
      ${t("dailyBtn","",A("daily"),A("subDaily",{d:xc()}))}
    </div>
    <h3 class="tsec">${A("tMore")}</h3>
    <div class="tmore">
      ${fi()?`<button id="boardBtn" class="small">${A("board")}</button>`:""}
      <button id="achBtn" class="small">${A("achTitle")} ${Ws.filter(i=>D.ach[i]).length}/${Ws.length}</button>
      <button id="newsBtn" class="small${D.newsSeen!==Hr?" new":""}">${A("news")}</button>
      ${fi()?`<button id="codeBtn" class="small">${A("saveCode")}</button>`:""}
    </div>
    <details class="howto"${n||D.best?"":" open"}><summary>${A("tHow")}</summary>
    <p class="note">${A("introNote")}</p>
    <ul class="help">
      ${Qi?"":`<li>${A("hBuild")}</li>`}
      <li>${A("hTower")}</li>
      <li>${A("hNew")}</li>
      <li>${A("hDtypes")} ${Qi?A("hDtypesTouch"):A("hDtypesMouse")}</li>
      <li>${Qi?A("hMobile"):A("hCamera")}</li>
      ${Qi?"":`<li>${A("hKeys")}</li>`}
    </ul></details>
    ${D.best?`<p class="note">${A("best",{n:D.best})}${D.finished?A("bestDone"):""}</p>`:""}`),I("newsBtn").onclick=()=>tg(),Mc=!0,I("newBtn").onclick=()=>Jm(An),I("boardBtn")&&(I("boardBtn").onclick=()=>Tc("all")),I("dailyBtn").onclick=()=>{Oe("start"),eo()},I("achBtn").onclick=yg,I("codeBtn")&&(I("codeBtn").onclick=()=>ig(An)),n&&(I("contBtn").onclick=()=>{Oe("start"),Cs(D.night,D.bonus,D.seed,D.run)}),Jr=An}var _c="";function Sc(){if(!w||w.state!=="build"||w.daily)return;let n=[w.wave,Math.floor(w.mut),w.ruhe,w.cleared.length,w.offer&&w.offer.id,w.preview&&w.preview.length,w.nextMods.slow,w.nextMods.dmg,w.towers.map(e=>e.id+":"+e.level+e.target).join(",")].join("|");n!==_c&&(_c=n,D.run={night:w.night,seed:w.seed,wave:w.wave,mut:w.mut,ruhe:w.ruhe,stats:w.stats,towers:w.towers.map(({type:e,x:t,y:i,level:s,path:a,spent:r,target:o,userSet:l})=>({type:e,x:t,y:i,level:s,path:a,spent:r,target:o,userSet:l})),cleared:w.cleared,mines:w.mines,lightUsed:w.light.used,offer:w.offer,nextMods:w.nextMods,preview:w.preview,scale:w.scale,shadows:w.extraShadows},ut())}function Hw(n){w.wave=n.wave,w.mut=n.mut,w.ruhe=n.ruhe,Object.assign(w.stats,n.stats);for(let[e,t]of n.cleared||[])w.tileAt(e,t)===ci&&(w.level.grid[t*w.level.W+e]=ji,w.cleared.push([e,t]),w.level.clutter=w.level.clutter.filter(i=>!(i.x===e&&i.y===t)));w.light.used=!!n.lightUsed,w.mines=(n.mines||[]).filter(e=>e&&typeof e.owner=="string"),w.offer=n.offer||null,n.nextMods&&(w.nextMods=n.nextMods);for(let e of n.towers)!w.canBuild(e.x,e.y)||!tt[e.type]||(w.towers.push({id:w.nextId++,cd:0,aim:null,...e}),w.occupied.add(e.x+","+e.y));n.scale&&(w.scale=n.scale),w.extraShadows=n.shadows||0,w.preview=n.preview!==void 0?n.preview:w.wave<w.waves?w.makeWave(w.wave+1):null}var Vw=n=>(n>>>0).toString(36).toUpperCase(),Di=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Fu(){return fi()?`<div class="lbform"><label for="lbName">${A("lbLabel")}</label>
    <div class="row"><input id="lbName" maxlength="20" autocomplete="nickname" placeholder="${A("lbPh")}" value="${Di(D.name||"")}">
    <button id="lbSend">${A("lbSend")}</button></div><span id="lbStatus" class="note" role="status"></span></div>`:""}function mm(n){!fi()||!I("lbSend")||(I("lbSend").onclick=async()=>{let e=I("lbName").value.trim();if(!e){I("lbStatus").textContent=A("lbNeedName");return}D.name=e,ut(),I("lbSend").disabled=!0,I("lbStatus").textContent=A("lbSending");try{await Kr(n,w?.state!=="lost",!0)||await Gp({name:e,lvl:xn[D.diff||"normal"].lvl,...n}),I("lbStatus").textContent=A("lbDone"),bc()}catch(t){I("lbStatus").textContent=t.message,I("lbSend").disabled=!1}})}var xu=null,gm=0;async function bc(n,e=xu){xu=e;let t=I("lbBoard")||(()=>{let o=document.createElement("div");return o.id="lbBoard",I("ovBox").appendChild(o),o})();!t.querySelector("table")&&(t.innerHTML=`<p class="note">${A("lbLoading")}</p>`);let s=`<div class="langs lbtabs"><button class="small" data-lvl="" aria-pressed="${e==null}">${A("lbAllLvl")}</button>${zr.map((o,l)=>`<button class="small" data-lvl="${l}" aria-pressed="${e===l}">${xn[o].name}</button>`).join("")}</div>`,a=o=>o.live&&o.updated_at&&Date.now()-new Date(o.updated_at).getTime()<1200*1e3,r=(o,l)=>`<tr class="${o.run_id&&o.run_id===D.runId?"me":""}"><td>${l}</td><td>${Di(o.name)}${o.finished?` <span title="${A("morning")}">\u2600</span>`:""}${a(o)?` <span class="livetag" title="${A("liveTip")}">\u25CF ${A("liveTag")}</span>`:""}</td><td>${xn[zr[o.lvl??1]]?xn[zr[o.lvl??1]].name:""}</td><td>${o.nights|0}</td><td>${o.wave|0}</td><td>${o.leaked|0}</td></tr>`;try{let o=await zp(20,e),l="";if(D.runId&&!o.some(c=>c.run_id===D.runId)){let c=await Wp(D.runId).catch(()=>null);c&&(e==null||c.lvl===e)&&(l=r(c,"\u2026"))}t.innerHTML=s+(o.length?`<table class="lb"><thead><tr><th>#</th><th>${A("cName")}</th><th>${A("cDiff")}</th><th>${A("cNights")}</th><th>${A("cWave")}</th><th>${A("cLeaked")}</th></tr></thead><tbody>${o.map((c,u)=>r(c,u+1)).join("")+l}</tbody></table>`:`<p class="note">${A("lbEmpty")}</p>`)}catch(o){t.innerHTML=s+`<p class="note">${Di(o.message)}</p>`}if(t.querySelectorAll("[data-lvl]").forEach(o=>o.onclick=()=>bc(n,o.dataset.lvl===""?null:+o.dataset.lvl)),n){let o=document.createElement("div");o.className="acts",o.innerHTML=`<button id="lbBack">${A("back")}</button>`,t.appendChild(o),I("lbBack").onclick=()=>Jr()}clearTimeout(gm),gm=setTimeout(()=>{document.body.contains(t)&&I("overlay").classList.contains("on")&&bc(n,xu)},15e3)}function Ww(){if(D.runId&&D.runToken)return;let n=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),t=>t.toString(16).padStart(2,"0")).join("");D.runId=crypto.randomUUID?crypto.randomUUID():`${n(4)}-${n(2)}-4${n(2).slice(1)}-a${n(2).slice(1)}-${n(6)}`,D.runToken=n(24),ut()}var _u=!1;async function Kr(n,e=!0,t=!1){if(!fi()||!D.name||!Hp()||w&&w.daily||_u&&!t)return!1;Ww(),_u=!0;let i={run:D.runId,token:D.runToken,name:D.name,lvl:xn[D.diff||"normal"].lvl,live:e,...n};D.liveLast={nights:i.nights,wave:i.wave,killed:i.killed,leaked:i.leaked};try{return await Vp(i)}catch(s){if(t)throw s;return!1}finally{_u=!1}}var vm=null;function ym(){return vm=Rp(w.night,w.seed,D.charms||[]),`<div class="charmpick"><b>${A("charmTitle")}</b><span class="note">${A("charmNote")}</span>
    <div class="charms">${vm.map(n=>`<button class="charm" data-charm="${n}"><b>${ui[n].name}</b><small>${ui[n].info}</small></button>`).join("")}</div></div>`}function xm(){document.querySelectorAll("[data-charm]").forEach(n=>n.onclick=()=>{D.charmPending=n.dataset.charm,ut(),Oe("charm"),document.querySelectorAll("[data-charm]").forEach(e=>e.setAttribute("aria-pressed",String(e===n))),I("nextBtn").disabled=!1})}function Zt(n){!D.ach||D.ach[n]||!Ws.includes(n)||(D.ach[n]=new Date().toISOString().slice(0,10),ut(),Oe("ach"),$w(`\u{1F3C6} ${A("achUnlocked",{name:rc(n).name})}`))}var _m=0;function $w(n){let e=I("toast");e.textContent=n,e.classList.add("on"),clearTimeout(_m),_m=setTimeout(()=>e.classList.remove("on"),3600)}function qw(){let n=w,e=n.night;Zt("night1"),e>=5&&Zt("night5"),e>=10&&Zt("night10"),e>=qn&&Zt("morning"),e>=20&&Zt("night20"),e>=3&&n.stats.leaked===0&&Zt("perfect"),e>=3&&n.towers.length&&n.towers.every(t=>t.type==="nachtlicht")&&Zt("purist"),n.ruhe===1&&Zt("closecall"),D.life.killed+=n.stats.killed,ut(),D.life.killed>=2e3&&Zt("hunter")}function yg(){let n=Ws.filter(e=>D.ach[e]).length;St(`<h2>${A("achTitle")} <small class="note">${n}/${Ws.length}</small></h2>
    <ul class="achs">${Ws.map(e=>`<li class="${D.ach[e]?"got":""}"><b>${D.ach[e]?"\u{1F3C6}":"\u25CB"} ${rc(e).name}</b><span>${rc(e).desc}</span></li>`).join("")}</ul>
    <div class="acts"><button id="achBack">${A("back")}</button></div>`),I("achBack").onclick=An}function Xw(){if(w.state!=="won"&&w.state!=="lost"||w.ended)return;w.ended=!0;let n=w.state==="won";Oe(n?"win":"lose"),n&&Zt("daily"),D.life.killed+=w.stats.killed,ut();let e={day:w.day,won:n,wave:n?w.waves:Math.max(0,w.wave-1),ruhe:w.ruhe,killed:w.stats.killed};St(`
    <h2 class="${n?"":"bad"}">${n?A("dailyWon"):A("dailyLost")}</h2>
    <p>${A("dailyText",{w:w.wave,n:w.waves,r:w.ruhe,k:w.stats.killed})}</p>
    <p class="note">${A("dailyTomorrow")}</p>
    ${Fu()}
    <div class="acts"><button class="primary" id="againBtn">${A("dailyAgain")}</button><button id="menuBtn">${A("menu")}</button></div>`),fi()&&I("lbSend")&&(I("lbSend").onclick=async()=>{let t=I("lbName").value.trim();if(!t){I("lbStatus").textContent=A("lbNeedName");return}D.name=t,ut(),I("lbSend").disabled=!0,I("lbStatus").textContent=A("lbSending");try{await qp({name:t,...e}),I("lbStatus").textContent=A("lbDone"),Ou(e.day)}catch(i){I("lbStatus").textContent=i.message,I("lbSend").disabled=!1}},Ou(e.day)),I("againBtn").onclick=eo,I("menuBtn").onclick=An}async function Ou(n,e){let t=I("lbBoard")||(()=>{let i=document.createElement("div");return i.id="lbBoard",I("ovBox").appendChild(i),i})();t.innerHTML=`<p class="note">${A("lbLoading")}</p>`;try{let i=await $p(n,20);t.innerHTML=i.length?`<table class="lb"><thead><tr><th>#</th><th>${A("cName")}</th><th>${A("cWave")}</th><th>${A("cRuhe")}</th></tr></thead><tbody>${i.map((s,a)=>`<tr><td>${a+1}</td><td>${Di(s.name)}${s.won?` <span title="${A("dailyWon")}">\u2600</span>`:""}</td><td>${s.wave|0}</td><td>${s.ruhe|0}</td></tr>`).join("")}</tbody></table>`:`<p class="note">${A("lbEmpty")}</p>`}catch(i){t.innerHTML=`<p class="note">${Di(i.message)}</p>`}if(e){let i=document.createElement("div");i.className="acts",i.innerHTML=`<button id="lbBack">${A("back")}</button>`,t.appendChild(i),I("lbBack").onclick=()=>Jr()}}var Jr=()=>An();function Tc(n){St(`<h2>${A("board")}</h2>
    <div class="langs"><button class="small" data-board="all" aria-pressed="${n==="all"}">${A("boardAll")}</button><button class="small" data-board="day" aria-pressed="${n==="day"}">${A("boardToday")} \xB7 ${xc()}</button></div>
    <p class="note">${n==="all"?A("boardNote"):A("dailyNote",{n:iu})}</p>`),document.querySelectorAll("[data-board]").forEach(e=>e.onclick=()=>Tc(e.dataset.board)),n==="all"?bc(!0):Ou(xc(),!0)}var zu=(n,e)=>({nights:n,wave:e,killed:D.total.killed+(w?.stats.killed||0),leaked:D.total.leaked+(w?.stats.leaked||0)});function wc(n){D.runId&&D.liveLast&&Kr(D.liveLast,!1,!0).catch(()=>{}),D.runId=null,D.runToken=null,D.liveLast=null,n&&(D.diff=n),D.total={killed:0,leaked:0},D.run=null,D.seed=null,D.charms=[],D.charmPending=null,D.themeHist={},D.introRun=[],D.ovShown=null,D.scale=1,ut(),Cs(1,0)}function Yw(){if(w.daily)return Xw();if(w.state==="won"&&!w.ended){qw(),w.ended=!0;let n=Ip(w);if(D.best=Math.max(D.best,w.night),D.night=w.night+1,D.bonus=n,D.seed=null,D.run=null,D.scale=w.scale,D.total.killed+=w.stats.killed,D.total.leaked+=w.stats.leaked,ut(),w.daily||Kr({nights:w.night,wave:0,killed:D.total.killed,leaked:D.total.leaked}),Oe("win"),w.night===qn){D.finished=!0,ut(),St(`
      <h1>${A("mTitle")}</h1>
      <p>${A("mText1")}</p>
      <p>${A("mText2",{k:D.total.killed,l:D.total.leaked})}</p>
      <p class="note">${A("mNote")}</p>
      ${ym()}
      ${Fu()}
      <div class="acts"><button class="primary" id="nextBtn" disabled>${A("endless")}</button><button id="restartBtn">${A("restart")}</button><button id="menuBtn">${A("menu")}</button></div>`),mm({nights:qn,wave:0,killed:D.total.killed,leaked:D.total.leaked}),xm(),I("nextBtn").onclick=()=>Cs(w.night+1,n),I("restartBtn").onclick=wc,I("menuBtn").onclick=An;return}St(`
      <h2>${A("wTitle")}</h2>
      <p>${A("wText",{k:w.stats.killed,l:w.stats.leaked})}</p>
      <p>${A("wCarry",{b:n})}</p>
      ${w.night+1===qn?`<p><b>${A("wLast")}</b></p>`:""}
      ${ym()}
      <div class="acts"><button class="primary" id="nextBtn" disabled>${A("nightBtn",{n:w.night+1})}</button><button id="menuBtn">${A("menu")}</button></div>`),I("nextBtn").onclick=()=>Cs(w.night+1,n),I("menuBtn").onclick=An,xm()}else w.state==="lost"&&!w.ended&&(w.ended=!0,Oe("lose"),D.run=null,D.life.killed+=w.stats.killed,ut(),Kr(zu(w.night-1,w.wave),!1,!0).catch(()=>{}),D.life.killed>=2e3&&Zt("hunter"),St(`
      <h2 class="bad">${A("lTitle")}</h2>
      <p>${A("lText",{n:w.night,w:w.wave,k:w.stats.killed})}</p>
      <p class="note">${A("lNote")}</p>
      ${Fu()}
      <div class="acts"><button class="primary" id="retryBtn">${A("retry",{n:w.night})}</button><button id="restartBtn">${A("restart")}</button></div>`),mm(zu(w.night-1,w.wave)),I("retryBtn").onclick=()=>Cs(w.night,D.bonus,w.seed),I("restartBtn").onclick=wc)}var bu=new Ut,wu=new Set,Wr=[],jw=Object.keys(Gt),bm=performance.now(),Ji=0,Mu=0;function rd(n){let e=Math.max(0,Math.min(.05,(n-bm)/1e3));if(bm=n,bt+=e,w){if(!Ie&&w.state==="wave"){let s=Es*2;for(let a=0;a<s;a++)w.step(e/2),vc()}else vc();let t=w.offer?Pw:4;w.state==="build"&&D.auto&&!Ie&&!ed()?(Ji+=e,Ji>t&&(Ji=0,Qr())):Ji=0;let i=I("offerCount");kw(t),Rw(e),qm.matches&&!Ie&&n-Du>4e3&&(Du=n,Xm()),Aw(),i&&(i.textContent=w.offer&&D.auto&&w.state==="build"?A("offerAuto",{s:Math.max(0,Math.ceil(t-Ji))}):""),Kw(e),Zw(e),Uw(e),Mu-=e,(w.state!=="wave"||Ie||Mu<=0)&&(Mu=.12,Ym()),Yw(),Sc()}if(hw(e),jn.update(),Mt.shadowMap.enabled){let t=w?w.towers.length+":"+w.towers.reduce((i,s)=>i+s.level,0)+":"+w.cleared.length+":"+(it&&it.id):"";t!==Jp&&(Jp=t,qr=!0),fu-=e,(qr||fu<=0)&&(Mt.shadowMap.needsUpdate=!0,qr=!1,fu=.25)}Mt.render(yi,bn),requestAnimationFrame(rd)}var hc=0;function Zw(n){let e=w.state==="wave"&&w.ruhe<=6,t=e&&w.ruhe<=3;if(document.body.classList.toggle("anxious",e),document.body.classList.toggle("panic",t),ru(e),!e||Ie){hc=0;return}hc-=n,hc<=0&&(hc=t?.7:1.05,Oe("heart"))}function Kw(n){jb(n);let e=Ie?0:n*(w.state==="wave"?Es:1);wu.clear();for(let r of w.towers)r.aim&&wu.add(r.aim);for(let r of w.ghosts){let o=Ii.get(r.id);if(!o)continue;let l=ct(r.x,r.y),c=l.x-o.root.position.x,u=l.z-o.root.position.z;c*c+u*u>1e-6&&(o.g.rotation.y=oi.lerp(o.g.rotation.y,Math.atan2(-u,c),.2)),o.root.position.copy(l),o.phase+=e*3,o.g.position.set(0,o.hover+Math.sin(o.phase)*.07,0),o.anim&&o.anim(o,e,r);let p=Le[r.type].size*2;o.g.scale.x<p&&o.g.scale.setScalar(Math.min(p,o.g.scale.x+n*3));let d=Le[r.type].color,m=r.stun>0?16777215:r.burn>0||r.heatT>0?16752736:r.glueT>0?16743072:r.slow>0?10481888:d;if(o.body.material.emissiveIntensity=m!==d?.9:o.body.userData.glow,o.body.material.color.setHex(m),o.body.material.opacity=r.visible?o.baseOpacity:.1+.05*Math.sin(bt*5+r.id),o.mark.visible=r.mark>0&&r.visible,Wr.length=0,r.bf)for(let h of jw)r.bf[h]>0&&Wr.push(h);if(o.aura.visible=Wr.length>0&&r.visible,o.aura.visible){let h=Wr[Math.floor(bt*1.5)%Wr.length];o.aura.material.color.setHex(Gt[h].color),o.aura.material.opacity=.55+.3*Math.sin(bt*6+r.id),o.aura.rotation.z+=e*2}if(o.tfg.visible=r.visible&&r.tsh>0,o.tfg.visible){let h=Math.min(1,r.tsh/r.tshMax);o.tfg.scale.x=.68*h,o.tfg.position.x=-.34*(1-h)}if(o.shield&&(o.shield.visible=r.shield>0,o.shield.scale.setScalar(.7+.3*r.shield/r.shieldMax),o.shield.material.opacity=.15+.1*Math.sin(bt*4)),o.extra&&(o.extra.rotation.z+=e*2),o.bar.visible=r.visible,r.visible){let h=wu.has(r)||r.lastHit!==void 0&&w.waveTime-r.lastHit<.6;o.bar.position.y=p*1.15+.25,o.bar.quaternion.copy(bn.quaternion),o.bar.scale.setScalar(h?1.55:1.2);let v=Math.max(0,r.hp/r.max);if(o.fg.scale.x=.68*v,o.fg.position.x=-.34*(1-v),o.fg.material.color.setHex(h?16727406:10133677),o.fg.material.opacity=h?1:.6,o.bg.material.opacity=h?.8:.35,o.sfg){let f=Math.max(0,r.shield/r.shieldMax);o.sbg.visible=o.sfg.visible=f>0,o.sfg.scale.x=.68*f,o.sfg.position.x=-.34*(1-f),o.sfg.material.color.setHex(h?4176127:8362668),o.sfg.material.opacity=h?1:.6,o.sbg.material.opacity=h?.8:.35}}}for(let[r,o]of Ii)o.dying>0&&(o.dying-=n,o.g.position.y+=n*2,o.body.material.opacity=Math.max(0,o.dying*1.6),o.bar.visible=!1,o.dying<=0&&Ru(r));for(let r of w.towers){let o=vi.get(r.id)||Xu(r);o.pop>1&&(o.pop=Math.max(1,o.pop-n*2),o.g.scale.setScalar(o.pop));let l=r.level<Zi&&w.mut>=w.upCost(r);if(o.up.visible=l,l){let c=.5+.5*Math.sin(bt*3.2+r.id);o.up.material.opacity=.35+.5*c,o.up.scale.setScalar(1+.12*c)}if(r.type==="lampe"&&r.aim&&r.aim.alive){let c=Math.atan2(-(r.aim.y-r.y),r.aim.x-r.x);o.head.rotation.y=oi.lerp(o.head.rotation.y,c,.25)}else if(r.type==="kette")o.head.rotation.y+=n*.8;else if(r.type==="leuchtturm")r.aim&&r.aim.alive?o.head.rotation.y=oi.lerp(o.head.rotation.y,Math.atan2(-(r.aim.y-r.y),r.aim.x-r.x),.2):o.head.rotation.y+=n*.9;else if(r.type==="atem"){o.pulse=Math.max(0,o.pulse-n*1.5);let c=1+Math.sin(bt*1.4)*.08+o.pulse*.25;o.head.userData.orb.scale.setScalar(c),o.head.position.y=Math.sin(bt*1.4)*.04}else if(r.type==="nachtlicht")o.glow.material.opacity=.3+Math.sin(bt*2+r.id)*.05;else if(r.type==="tagebuch")o.head.rotation.y+=n*.6,o.head.position.y=.55+Math.sin(bt*1.6+r.id)*.05;else if(r.type==="spieluhr")o.head.rotation.y+=n*(o.pulse>0?4:.7);else if(r.type==="kerze"){let c=1+Math.sin(bt*13+r.id)*.08+Math.sin(bt*7.3)*.05;o.head.userData.flame.scale.set(.8*c,1.6*c,.8*c)}else if(r.type==="lavalampe")o.head.children.forEach((c,u)=>{c.position.y=(bt*.12+u*.33)%1*.42-.12+.05});else if(r.type==="projektor")o.head.rotation.y+=n*.35;else if(r.type==="wecker")o.head.userData.hand.rotation.z=-bt*1.2,o.head.rotation.z=o.pulse>0?Math.sin(bt*50)*.12*o.pulse:0;else if(r.type==="traumfaenger")o.head.rotation.y=Math.sin(bt*.8+r.id)*.4;else if(r.type==="plasma"){let c=(r.beams||[]).filter(u=>u.g.alive).length;if(o.head.userData.core.scale.setScalar(1+c*.25+Math.sin(bt*20)*.1*Math.min(1,c)),o.zap=(o.zap||0)-n,c&&o.zap<=0&&w.state==="wave"){o.zap=.07;let u=ct(r.x,r.y,.66);for(let p of r.beams)p.g.alive&&Im(u,_n(p.g),(p.k||1)>1.8?16777215:13662975)}}else r.type==="wunderkerze"&&(o.head.rotation.y+=n*6,o.head.userData.halo.scale.setScalar(.45+Math.random()*.15));if(o.pulse>0&&r.type!=="atem"&&(o.pulse=Math.max(0,o.pulse-n*2)),o.drones.length){let c=w.stats_(r),u=w.dronePos(r,c);o.drones.forEach((p,d)=>{p.visible=d<u.length,p.visible&&(p.position.copy(ct(u[d].x,u[d].y,.75+Math.sin(bt*3+d)*.05)),p.rotation.y+=n*9)})}}rw();for(let r=js.length-1;r>=0;r--){let o=js[r];if(o.life-=n,o.life<=0){Rm(r);continue}o.update(o,o.life/o.max,n)}let t=D.low?[]:Yn.userData.items,i=w.state==="build"?1:.25;Yn.material.opacity=oi.lerp(Yn.material.opacity,.8*i,.05),t.forEach((r,o)=>{r.d=(r.d+n*1.6)%(r.ro.len-1);let l=r.ro.tiles,c=Math.floor(r.d),u=r.d-c,p=l[c],d=l[c+1];bu.position.copy(ct(p[0]+(d[0]-p[0])*u,p[1]+(d[1]-p[1])*u,.05+Math.sin(bt*4+o)*.04)),bu.updateMatrix(),Yn.setMatrixAt(o,bu.matrix)}),t.length&&(Yn.instanceMatrix.needsUpdate=!0),Pi.shake>0?(Pi.shake-=n,Pi.g.rotation.z=Math.sin(bt*60)*.04*Pi.shake,Pi.glow.material.color.setHex(16733542)):(Pi.g.rotation.z=0,Pi.glow.material.color.setHex(16765578)),Pi.glow.material.opacity=.35+Math.min(1,w.ruhe/20)*.35,pw();let s=null;if(nt&&wt){let r=w.canBuild(nt.x,nt.y)&&w.mut>=tt[wt].cost;if(Xn.visible=!0,Xn.position.copy(ct(nt.x,nt.y,.02)),Xn.material.color.setHex(r?8188064:16737911),w.canBuild(nt.x,nt.y)){let o=w.statsFor(wt,1,null,nt.x,nt.y).range;s=o<50?{x:nt.x,y:nt.y,r:o}:null}}else ht&&ht.clutter?(Xn.visible=!0,Xn.position.copy(ct(ht.x,ht.y,.02)),Xn.material.color.setHex(16765562)):Xn.visible=!1;if(ht&&!ht.clutter){let r=w.stats_(ht).range;s=r<50?{x:ht.x,y:ht.y,r}:null}Xs.visible=!!s,s&&(Xs.position.copy(ct(s.x,s.y,.03)),Xs.scale.setScalar(s.r)),Mt.domElement.style.cursor=wt?"crosshair":nt&&(w.towerAt(nt.x,nt.y)||w.phoneAt(nt.x,nt.y)||w.tileAt(nt.x,nt.y)===ci)?"pointer":"grab",zw();for(let[r,o]of jr){if(!w.phones.includes(o.p)){Dm(r);continue}let l=.5+.5*Math.sin(bt*9);o.screen.material.color.setHex(Gt[o.p.kind].color).offsetHSL(0,0,.15*l),o.glow.material.opacity=.4+.5*l,o.ring.material.opacity=.2+.2*l,o.g.position.y=Math.abs(Math.sin(bt*18))*.03*l}let a=w.light.t>0?Math.min(1,w.light.t*2):0;if(w.weather==="gewitter"&&w.state==="wave"&&!Ie&&!Hu&&(uc-=n,uc<=0&&(uc=7+Math.random()*9,qs=.35,setTimeout(()=>Oe("thunder"),250))),qs>0&&(qs-=n,a=Math.max(a,qs>.2||qs>.05&&qs<.12?1.3:0)),Eu.intensity=oi.lerp(Eu.intensity,.9+a*1.6,.25),Au.intensity=oi.lerp(Au.intensity,.6+a*1,.25),Ss&&!D.low){let r=Ss.geometry.attributes.position;for(let o=0;o<r.count;o++){let l=r.getY(o)-n*9;l<0&&(l+=9),r.setY(o,l)}r.needsUpdate=!0}}window.NL={updatePrompt:(n,e)=>bg(n,e),setLow:ug,get game(){return w},startDaily:eo,unlock:Zt,achScreen:yg,boardScreen:Tc,get save(){return D},lb:on,titleScreen:()=>An(),startNight:Cs,startWave:Qr,setBuild:As,select:En,renderer:Mt,scene:yi,camera:bn,controls:jn,frame:()=>rd(performance.now())};var xg=I("build").textContent.includes("__BUILD"),Su=I("ver").dataset.sha||"",_g=null,Tu=!1;async function Jw(){if(!(xg||Tu||!Su||Su.includes("__"))){Tu=!0;try{let n=await fetch("version.json?t="+Date.now(),{cache:"no-store"});if(n.ok){let e=await n.json();e.sha&&e.sha!==Su&&e.sha!==_g&&bg(e.sha,e.notes)}}catch{}finally{Tu=!1}}}var wm=n=>String(n).split(".").reduce((e,t)=>e*1e3+(+t||0),0);function Qw(n){if(!Array.isArray(n))return"";let e=Oa()==="de"?"de":"en",t=n.filter(i=>i&&wm(i.v)>wm(Hr)&&Array.isArray(i[e])).slice(0,4);return t.length?`<div class="news upd">${t.map(i=>`<h3>v${Di(i.v)}</h3><ul>${i[e].map(s=>`<li>${Di(s)}</li>`).join("")}</ul>`).join("")}</div>`:""}function bg(n,e){if(!w||w.state!=="build"||I("overlay").classList.contains("on"))return;let t=Ie;Ie=!0,St(`<h2>${A("updTitle")}</h2>${Qw(e)}<p>${A("updText")}</p>
    <div class="acts"><button id="updLater">${A("updLater")}</button><button class="primary" id="updNow">${A("updNow")}</button></div>`),I("updNow").onclick=()=>{_c="",Sc(),ut(),location.reload()},I("updLater").onclick=()=>{_g=n,St(null),Ie=t}}function wg(){xg&&(I("build").textContent=A("local"))}wg();An();requestAnimationFrame(rd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

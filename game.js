(()=>{var ps={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ms={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wd=0,th=1,$d=2;var Us=1,qd=2,Er=3,gs=0,gn=1,vt=2,Fs=0,Ar=1,Wt=2,nh=3,ih=4,Xd=5;var Os=100,Yd=101,Zd=102,jd=103,Kd=104,Jd=200,Qd=201,ef=202,tf=203,sh=204,rh=205,nf=206,sf=207,rf=208,af=209,of=210,lf=211,cf=212,hf=213,uf=214,Ao=0,Co=1,Ro=2,ur=3,Po=4,Lo=5,Io=6,Do=7,ah=0,df=1,ff=2,Mi=0,oh=1,lh=2,ch=3,hh=4,uh=5,dh=6,fh=7;var ph=300,Bs=301,Cr=302,rl=303,al=304,No=1e3,_i=1001,Uo=1002,en=1003,pf=1004;var ba=1005;var pn=1006,ol=1007;var Vi=1008;var bn=1009,mh=1010,gh=1011,Rr=1012,ll=1013,ii=1014,Wn=1015,si=1016,cl=1017,hl=1018,ks=1020,xh=35902,_h=35899,yh=1021,vh=1022,ri=1023,Bi=1026,Wi=1027,ul=1028,dl=1029,xs=1030,fl=1031;var pl=1033,Ma=33776,Sa=33777,wa=33778,Ta=33779,ml=35840,gl=35841,xl=35842,_l=35843,yl=36196,vl=37492,bl=37496,Ml=37488,Sl=37489,Ea=37490,wl=37491,Tl=37808,El=37809,Al=37810,Cl=37811,Rl=37812,Pl=37813,Ll=37814,Il=37815,Dl=37816,Nl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,kl=36492,zl=36494,Gl=36495,Hl=36283,Vl=36284,Aa=36285,Wl=36286;var Qr=2300,Fo=2301,To=2302,qc=2303,Xc=2400,Yc=2401,Zc=2402;var mf=3200;var $l=0,gf=1,$i="",Ht="srgb",ea="srgb-linear",ta="linear",mt="srgb";var Eo=7680;var xf=519,_f=512,yf=513,vf=514,bh=515,bf=516,Mf=517,Mh=518,Sh=519,Sf=35044;var wh="300 es",Gn=2e3,dr=2001;function yg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wf(){let n=na("canvas");return n.style.display="block",n}var dd={},fr=null;function Th(...n){let e="THREE."+n.shift();fr?fr("log",e,...n):console.log(e,...n)}function Tf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=Tf(n);let e="THREE."+n.shift();if(fr)fr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ke(...n){n=Tf(n);let e="THREE."+n.shift();if(fr)fr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function jr(...n){let e=n.join(" ");e in dd||(dd[e]=!0,Ue(...n))}function Ef(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Af={[Ao]:Ao,[Ro]:Io,[Po]:Po,[ur]:Lo,[Co]:Co,[Io]:Ro,[Do]:Do,[Lo]:ur},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fd=1234567,Kr=Math.PI/180,pr=180/Math.PI;function Pr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function Eh(n,e){return(n%e+e)%e}function bg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Mg(n,e,t){return n!==e?(t-n)/(e-n):0}function Jr(n,e,t){return(1-t)*n+t*e}function Sg(n,e,t,i){return Jr(n,e,1-Math.exp(-t*i))}function wg(n,e=1){return e-Math.abs(Eh(n,e*2)-e)}function Tg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Eg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ag(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Cg(n,e){return n+Math.random()*(e-n)}function Rg(n){return n*(.5-Math.random())}function Pg(n){n!==void 0&&(fd=n);let e=fd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lg(n){return n*Kr}function Ig(n){return n*pr}function Dg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ng(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ah(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ug(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),m=r((e-i)/2),d=a((e-i)/2),h=r((i-e)/2),f=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*m,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*m,o*c);break;case"ZXZ":n.set(l*m,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*f,l*h,o*c);break;case"YXY":n.set(l*h,o*u,l*f,o*c);break;case"ZYZ":n.set(l*f,l*h,o*u,o*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ch(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cf(n,e){if(e.constructor===Float32Array)return n;let t=Ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Rf(n,e){if(e.constructor===Float32Array)return n;let t=Ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ai={DEG2RAD:Kr,RAD2DEG:pr,generateUUID:Pr,clamp:Je,euclideanModulo:Eh,mapLinear:bg,inverseLerp:Mg,lerp:Jr,damp:Sg,pingpong:wg,smoothstep:Tg,smootherstep:Eg,randInt:Ag,randFloat:Cg,randFloatSpread:Rg,seededRandom:Pg,degToRad:Lg,radToDeg:Ig,isPowerOfTwo:Dg,ceilPowerOfTwo:Ng,floorPowerOfTwo:Ah,setQuaternionFromProperEuler:Ug,normalize:Rf,denormalize:Cf},Dh=class Dh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dh.prototype.isVector2=!0;var Ce=Dh,Cn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],m=i[s+3],d=r[a+0],h=r[a+1],f=r[a+2],x=r[a+3];if(m!==x||l!==d||c!==h||u!==f){let p=l*d+c*h+u*f+m*x;p<0&&(d=-d,h=-h,f=-f,x=-x,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);g=Math.sin(g*y)/w,o=Math.sin(o*y)/w,l=l*g+d*o,c=c*g+h*o,u=u*g+f*o,m=m*g+x*o}else{l=l*g+d*o,c=c*g+h*o,u=u*g+f*o,m=m*g+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+m*m);l*=y,c*=y,u*=y,m*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],m=r[a],d=r[a+1],h=r[a+2],f=r[a+3];return e[t]=o*f+u*m+l*h-c*d,e[t+1]=l*f+u*d+c*m-o*h,e[t+2]=c*f+u*h+o*d-l*m,e[t+3]=u*f-o*m-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),m=o(r/2),d=l(i/2),h=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=d*u*m+c*h*f,this._y=c*h*m-d*u*f,this._z=c*u*f+d*h*m,this._w=c*u*m-d*h*f;break;case"YXZ":this._x=d*u*m+c*h*f,this._y=c*h*m-d*u*f,this._z=c*u*f-d*h*m,this._w=c*u*m+d*h*f;break;case"ZXY":this._x=d*u*m-c*h*f,this._y=c*h*m+d*u*f,this._z=c*u*f+d*h*m,this._w=c*u*m-d*h*f;break;case"ZYX":this._x=d*u*m-c*h*f,this._y=c*h*m+d*u*f,this._z=c*u*f-d*h*m,this._w=c*u*m+d*h*f;break;case"YZX":this._x=d*u*m+c*h*f,this._y=c*h*m+d*u*f,this._z=c*u*f-d*h*m,this._w=c*u*m-d*h*f;break;case"XZY":this._x=d*u*m-c*h*f,this._y=c*h*m-d*u*f,this._z=c*u*f+d*h*m,this._w=c*u*m+d*h*f;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],m=t[10],d=i+o+m;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>m){let h=2*Math.sqrt(1+i-o-m);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>m){let h=2*Math.sqrt(1+o-i-m);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+m-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nh=class Nh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),m=2*(r*i-a*t);return this.x=t+l*c+a*m-o*u,this.y=i+l*u+o*c-r*m,this.z=s+l*m+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nh.prototype.isVector3=!0;var U=Nh,Tc=new U,pd=new Cn,Uh=class Uh{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],m=i[7],d=i[2],h=i[5],f=i[8],x=s[0],p=s[3],g=s[6],y=s[1],w=s[4],M=s[7],R=s[2],E=s[5],_=s[8];return r[0]=a*x+o*y+l*R,r[3]=a*p+o*w+l*E,r[6]=a*g+o*M+l*_,r[1]=c*x+u*y+m*R,r[4]=c*p+u*w+m*E,r[7]=c*g+u*M+m*_,r[2]=d*x+h*y+f*R,r[5]=d*p+h*w+f*E,r[8]=d*g+h*M+f*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],m=u*a-o*c,d=o*l-u*r,h=c*r-a*l,f=t*m+i*d+s*h;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=m*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=h*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ec.makeScale(e,t)),this}rotate(e){return jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ec.makeRotation(-e)),this}translate(e,t){return jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Uh.prototype.isMatrix3=!0;var He=Uh,Ec=new He,md=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gd=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fg(){let n={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ea]:{primaries:e,whitePoint:i,transfer:ta,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),n}var it=Fg();function Oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var js,Oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{js===void 0&&(js=na("canvas")),js.width=e.width,js.height=e.height;let s=js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=js}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=na("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Oi(t[i]/255)*255):t[i]=Oi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Og=0,mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ac(s[a].image)):r.push(Ac(s[a]))}else r=Ac(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ac(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Bg=0,Cc=new U,mn=class n extends ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_i,s=_i,r=pn,a=Vi,o=ri,l=bn,c=n.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Pr(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case No:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case No:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=ph;mn.DEFAULT_ANISOTROPY=1;var Fh=class Fh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],m=l[8],d=l[1],h=l[5],f=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(m-x)<.01&&Math.abs(f-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(m+x)<.1&&Math.abs(f+p)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(h+1)/2,R=(g+1)/2,E=(u+d)/4,_=(m+x)/4,T=(f+p)/4;return w>M&&w>R?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=E/i,r=_/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=E/s,r=T/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=_/r,s=T/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-f)*(p-f)+(m-x)*(m-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-f)/y,this.y=(m-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fh.prototype.isVector4=!0;var Pt=Fh,Bo=class extends ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Bo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ia=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var sl=class sl{constructor(e,t,i,s,r,a,o,l,c,u,m,d,h,f,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,m,d,h,f,x,p)}set(e,t,i,s,r,a,o,l,c,u,m,d,h,f,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=m,g[14]=d,g[3]=h,g[7]=f,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),a=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let d=a*u,h=a*m,f=o*u,x=o*m;t[0]=l*u,t[4]=-l*m,t[8]=c,t[1]=h+f*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=f+h*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,h=l*m,f=c*u,x=c*m;t[0]=d+x*o,t[4]=f*o-h,t[8]=a*c,t[1]=a*m,t[5]=a*u,t[9]=-o,t[2]=h*o-f,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,h=l*m,f=c*u,x=c*m;t[0]=d-x*o,t[4]=-a*m,t[8]=f+h*o,t[1]=h+f*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,h=a*m,f=o*u,x=o*m;t[0]=l*u,t[4]=f*c-h,t[8]=d*c+x,t[1]=l*m,t[5]=x*c+d,t[9]=h*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*c,f=o*l,x=o*c;t[0]=l*u,t[4]=x-d*m,t[8]=f*m+h,t[1]=m,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*m+f,t[10]=d-x*m}else if(e.order==="XZY"){let d=a*l,h=a*c,f=o*l,x=o*c;t[0]=l*u,t[4]=-m,t[8]=c*u,t[1]=d*m+x,t[5]=a*u,t[9]=h*m-f,t[2]=f*m-h,t[6]=o*u,t[10]=x*m+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kg,e,zg)}lookAt(e,t,i){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),ns.crossVectors(i,En),ns.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ns.crossVectors(i,En)),ns.normalize(),Qa.crossVectors(En,ns),s[0]=ns.x,s[4]=Qa.x,s[8]=En.x,s[1]=ns.y,s[5]=Qa.y,s[9]=En.y,s[2]=ns.z,s[6]=Qa.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],m=i[5],d=i[9],h=i[13],f=i[2],x=i[6],p=i[10],g=i[14],y=i[3],w=i[7],M=i[11],R=i[15],E=s[0],_=s[4],T=s[8],z=s[12],I=s[1],B=s[5],H=s[9],k=s[13],P=s[2],$=s[6],j=s[10],X=s[14],re=s[3],Y=s[7],ne=s[11],se=s[15];return r[0]=a*E+o*I+l*P+c*re,r[4]=a*_+o*B+l*$+c*Y,r[8]=a*T+o*H+l*j+c*ne,r[12]=a*z+o*k+l*X+c*se,r[1]=u*E+m*I+d*P+h*re,r[5]=u*_+m*B+d*$+h*Y,r[9]=u*T+m*H+d*j+h*ne,r[13]=u*z+m*k+d*X+h*se,r[2]=f*E+x*I+p*P+g*re,r[6]=f*_+x*B+p*$+g*Y,r[10]=f*T+x*H+p*j+g*ne,r[14]=f*z+x*k+p*X+g*se,r[3]=y*E+w*I+M*P+R*re,r[7]=y*_+w*B+M*$+R*Y,r[11]=y*T+w*H+M*j+R*ne,r[15]=y*z+w*k+M*X+R*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],m=e[6],d=e[10],h=e[14],f=e[3],x=e[7],p=e[11],g=e[15],y=l*h-c*d,w=o*h-c*m,M=o*d-l*m,R=a*h-c*u,E=a*d-l*u,_=a*m-o*u;return t*(x*y-p*w+g*M)-i*(f*y-p*R+g*E)+s*(f*w-x*R+g*_)-r*(f*M-x*E+p*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],m=e[9],d=e[10],h=e[11],f=e[12],x=e[13],p=e[14],g=e[15],y=t*o-i*a,w=t*l-s*a,M=t*c-r*a,R=i*l-s*o,E=i*c-r*o,_=s*c-r*l,T=u*x-m*f,z=u*p-d*f,I=u*g-h*f,B=m*p-d*x,H=m*g-h*x,k=d*g-h*p,P=y*k-w*H+M*B+R*I-E*z+_*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/P;return e[0]=(o*k-l*H+c*B)*$,e[1]=(s*H-i*k-r*B)*$,e[2]=(x*_-p*E+g*R)*$,e[3]=(d*E-m*_-h*R)*$,e[4]=(l*I-a*k-c*z)*$,e[5]=(t*k-s*I+r*z)*$,e[6]=(p*M-f*_-g*w)*$,e[7]=(u*_-d*M+h*w)*$,e[8]=(a*H-o*I+c*T)*$,e[9]=(i*I-t*H-r*T)*$,e[10]=(f*E-x*M+g*y)*$,e[11]=(m*M-u*E-h*y)*$,e[12]=(o*z-a*B-l*T)*$,e[13]=(t*B-i*z+s*T)*$,e[14]=(x*w-f*R-p*y)*$,e[15]=(u*R-m*w+d*y)*$,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,m=o+o,d=r*c,h=r*u,f=r*m,x=a*u,p=a*m,g=o*m,y=l*c,w=l*u,M=l*m,R=i.x,E=i.y,_=i.z;return s[0]=(1-(x+g))*R,s[1]=(h+M)*R,s[2]=(f-w)*R,s[3]=0,s[4]=(h-M)*E,s[5]=(1-(d+g))*E,s[6]=(p+y)*E,s[7]=0,s[8]=(f+w)*_,s[9]=(p-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let c=1/a,u=1/o,m=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=m,Kn.elements[9]*=m,Kn.elements[10]*=m,t.setFromRotationMatrix(Kn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Gn,l=!1){let c=this.elements,u=2*r/(t-e),m=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s),f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===Gn)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===dr)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=m,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Gn,l=!1){let c=this.elements,u=2/(t-e),m=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s),f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===Gn)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===dr)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=m,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};sl.prototype.isMatrix4=!0;var gt=sl,Ks=new U,Kn=new gt,kg=new U(0,0,0),zg=new U(1,1,1),ns=new U,Qa=new U,En=new U,xd=new gt,_d=new Cn,ki=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],m=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gg=0,yd=new U,Js=new Cn,Ii=new gt,eo=new U,Vr=new U,Hg=new U,Vg=new Cn,vd=new U(1,0,0),bd=new U(0,1,0),Md=new U(0,0,1),Sd={type:"added"},Wg={type:"removed"},Qs={type:"childadded",child:null},Rc={type:"childremoved",child:null},Nt=class n extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new ki,i=new Cn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new He}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(vd,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(Md,e)}translateOnAxis(e,t){return yd.copy(e).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vd,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(Md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?eo.copy(e):eo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Vr,eo,this.up):Ii.lookAt(eo,Vr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Ii),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sd),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wg),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sd),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,Hg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,Vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),m=a(e.shapes),d=a(e.skeletons),h=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),m.length>0&&(i.shapes=m),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),f.length>0&&(i.nodes=f)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nt.DEFAULT_UP=new U(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$g={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],d=u.position.distanceTo(m.position),h=.02,f=.005;c.inputState.pinching&&d>h+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($g)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},to={h:0,s:0,l:0};function Pc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Eh(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Pc(a,r,e+1/3),this.g=Pc(a,r,e),this.b=Pc(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=Pf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return it.workingToColorSpace(ln.copy(this),e),Math.round(Je(ln.r*255,0,255))*65536+Math.round(Je(ln.g*255,0,255))*256+Math.round(Je(ln.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(ln.copy(this),t);let i=ln.r,s=ln.g,r=ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=u<=.5?m/(a+o):m/(2-a-o),a){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Ht){it.workingToColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,s=ln.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(to);let i=Jr(is.h,to.h,t),s=Jr(is.s,to.s,t),r=Jr(is.l,to.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new We;We.NAMES=Pf;var sa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_r=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new U,Di=new U,Lc=new U,Ni=new U,er=new U,tr=new U,wd=new U,Ic=new U,Dc=new U,Nc=new U,Uc=new Pt,Fc=new Pt,Oc=new Pt,os=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Jn.subVectors(s,t),Di.subVectors(i,t),Lc.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(Di),l=Jn.dot(Lc),c=Di.dot(Di),u=Di.dot(Lc),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let d=1/m,h=(c*l-o*u)*d,f=(a*u-o*l)*d;return r.set(1-h-f,f,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Uc.setScalar(0),Fc.setScalar(0),Oc.setScalar(0),Uc.fromBufferAttribute(e,t),Fc.fromBufferAttribute(e,i),Oc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Uc,r.x),a.addScaledVector(Fc,r.y),a.addScaledVector(Oc,r.z),a}static isFrontFacing(e,t,i,s){return Jn.subVectors(i,t),Di.subVectors(e,t),Jn.cross(Di).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),Jn.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;er.subVectors(s,i),tr.subVectors(r,i),Ic.subVectors(e,i);let l=er.dot(Ic),c=tr.dot(Ic);if(l<=0&&c<=0)return t.copy(i);Dc.subVectors(e,s);let u=er.dot(Dc),m=tr.dot(Dc);if(u>=0&&m<=u)return t.copy(s);let d=l*m-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(er,a);Nc.subVectors(e,r);let h=er.dot(Nc),f=tr.dot(Nc);if(f>=0&&h<=f)return t.copy(r);let x=h*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(tr,o);let p=u*f-h*m;if(p<=0&&m-u>=0&&h-f>=0)return wd.subVectors(r,s),o=(m-u)/(m-u+(h-f)),t.copy(s).addScaledVector(wd,o);let g=1/(p+x+d);return a=x*g,o=d*g,t.copy(i).addScaledVector(er,a).addScaledVector(tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),no.copy(i.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wr),io.subVectors(this.max,Wr),nr.subVectors(e.a,Wr),ir.subVectors(e.b,Wr),sr.subVectors(e.c,Wr),ss.subVectors(ir,nr),rs.subVectors(sr,ir),Ps.subVectors(nr,sr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ps.z,Ps.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ps.z,0,-Ps.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ps.y,Ps.x,0];return!Bc(t,nr,ir,sr,io)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,nr,ir,sr,io))?!1:(so.crossVectors(ss,rs),t=[so.x,so.y,so.z],Bc(t,nr,ir,sr,io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,no=new Hn,nr=new U,ir=new U,sr=new U,ss=new U,rs=new U,Ps=new U,Wr=new U,io=new U,so=new U,Ls=new U;function Bc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ls.fromArray(n,r);let o=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),u=i.dot(Ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var kt=new U,ro=new Ce,qg=0,ei=class extends ti{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sf,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?Ch(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rf(e,this.array)}};var ra=class extends ei{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var aa=class extends ei{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends ei{constructor(e,t,i){super(new Float32Array(e),t,i)}},Xg=new Hn,$r=new U,kc=new U,yi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Xg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($r,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(kc)),this.expandByPoint($r.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yg=0,zn=new gt,zc=new Nt,rr=new U,An=new Hn,qr=new Hn,Qt=new U,Vt=class n extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yg(e)?aa:ra)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(An.min,qr.min),An.expandByPoint(Qt),Qt.addVectors(An.max,qr.max),An.expandByPoint(Qt)):(An.expandByPoint(qr.min),An.expandByPoint(qr.max))}An.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Qt.fromBufferAttribute(o,c),l&&(rr.fromBufferAttribute(e,c),Qt.add(rr)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ei(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new U,l[z]=new U;let u=new U,m=new U,d=new U,h=new Ce,f=new Ce,x=new Ce,p=new U,g=new U;function y(z,I,B){c[z]=c[I]=c[B]=1,u.fromBufferAttribute(i,z),m.fromBufferAttribute(i,I),d.fromBufferAttribute(i,B),h.fromBufferAttribute(r,z),f.fromBufferAttribute(r,I),x.fromBufferAttribute(r,B),m.sub(u),d.sub(u),f.sub(h),x.sub(h);let H=1/(f.x*x.y-x.x*f.y);isFinite(H)&&(p.copy(m).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(H),g.copy(d).multiplyScalar(f.x).addScaledVector(m,-x.x).multiplyScalar(H),o[z].add(p),o[I].add(p),o[B].add(p),l[z].add(g),l[I].add(g),l[B].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let z=0,I=w.length;z<I;++z){let B=w[z],H=B.start,k=B.count;for(let P=H,$=H+k;P<$;P+=3)y(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new U,R=new U,E=new U,_=new U;function T(z){E.fromBufferAttribute(s,z),_.copy(E);let I=o[z];M.copy(I),M.sub(E.multiplyScalar(E.dot(I))).normalize(),R.crossVectors(_,I);let H=R.dot(l[z])<0?-1:1;a.setXYZW(z,M.x,M.y,M.z,H)}for(let z=0,I=i.count;z<I;++z)c[z]&&T(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ei(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,m=new U;if(e)for(let d=0,h=e.count;d<h;d+=3){let f=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,m=o.normalized,d=new c.constructor(l.length*u),h=0,f=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let g=0;g<u;g++)d[f++]=c[h++]}return new ei(d,u,m)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,m=c.length;u<m;u++){let d=c[u],h=e(d,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let m=0,d=c.length;m<d;m++){let h=c[m];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],m=r[c];for(let d=0,h=m.length;d<h;d++)u.push(m[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gc=new U,Zg=new U,jg=new He,fn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Gc.subVectors(i,t).cross(Zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jg.getNormalMatrix(e),s=this.coplanarPoint(Gc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kg=0,vi=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=Ar,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eo,this.stencilZFail=Eo,this.stencilZPass=Eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fi=new U,Hc=new U,ao=new U,oo=new U,zi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Hc.copy(e).add(t).multiplyScalar(.5),ao.copy(t).sub(e).normalize(),oo.copy(this.origin).sub(Hc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ao),o=oo.dot(this.direction),l=-oo.dot(ao),c=oo.lengthSq(),u=Math.abs(1-a*a),m,d,h,f;if(u>0)if(m=a*l-o,d=a*o-l,f=r*u,m>=0)if(d>=-f)if(d<=f){let x=1/u;m*=x,d*=x,h=m*(m+a*d+2*o)+d*(a*m+d+2*l)+c}else d=r,m=Math.max(0,-(a*d+o)),h=-m*m+d*(d+2*l)+c;else d=-r,m=Math.max(0,-(a*d+o)),h=-m*m+d*(d+2*l)+c;else d<=-f?(m=Math.max(0,-(-a*r+o)),d=m>0?-r:Math.min(Math.max(-r,-l),r),h=-m*m+d*(d+2*l)+c):d<=f?(m=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(m=Math.max(0,-(a*r+o)),d=m>0?r:Math.min(Math.max(-r,-l),r),h=-m*m+d*(d+2*l)+c);else d=a>0?-r:r,m=Math.max(0,-(a*d+o)),h=-m*m+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Hc).addScaledVector(ao,d),h}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let i=Fi.dot(this.direction),s=Fi.dot(Fi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-d.z)*m,l=(e.max.z-d.z)*m):(o=(e.max.z-d.z)*m,l=(e.min.z-d.z)*m),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,m=e.x-a.x,d=e.y-a.y,h=e.z-a.z,f=t.x-a.x,x=t.y-a.y,p=t.z-a.z,g=i.x-a.x,y=i.y-a.y,w=i.z-a.z,M=Math.abs(l),R=Math.abs(c),E=Math.abs(u),_,T,z,I,B,H,k,P,$,j,X,re;if(M>=R&&M>=E?(z=l,H=m,$=f,re=g,l>=0?(_=c,T=u,I=d,B=h,k=x,P=p,j=y,X=w):(_=u,T=c,I=h,B=d,k=p,P=x,j=w,X=y)):R>=E?(z=c,H=d,$=x,re=y,c>=0?(_=u,T=l,I=h,B=m,k=p,P=f,j=w,X=g):(_=l,T=u,I=m,B=h,k=f,P=p,j=g,X=w)):(z=u,H=h,$=p,re=w,u>=0?(_=l,T=c,I=m,B=d,k=f,P=x,j=g,X=y):(_=c,T=l,I=d,B=m,k=x,P=f,j=y,X=g)),z===0)return null;let Y=_/z,ne=T/z,se=1/z,Ee=I-Y*H,Ge=B-ne*H,K=k-Y*$,xe=P-ne*$,Se=j-Y*re,De=X-ne*re,ve=Se*xe-De*K,Xe=Ee*De-Ge*Se,Ot=K*Ge-xe*Ee;if(s){if(ve<0||Xe<0||Ot<0)return null}else if((ve<0||Xe<0||Ot<0)&&(ve>0||Xe>0||Ot>0))return null;let Oe=ve+Xe+Ot;if(Oe===0)return null;let _t=se*(ve*H+Xe*$+Ot*re);return(Oe>0?_t<0:_t>0)?null:this.at(_t/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Td=new gt,Is=new zi,lo=new yi,Ed=new U,co=new U,ho=new U,uo=new U,Vc=new U,fo=new U,Ad=new U,po=new U,q=class extends Nt{constructor(e=new Vt,t=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],m=r[l];u!==0&&(Vc.fromBufferAttribute(m,e),a?fo.addScaledVector(Vc,u):fo.addScaledVector(Vc.sub(t),u))}t.add(fo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(lo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(lo,Ed)===null||Is.origin.distanceToSquared(Ed)>(e.far-e.near)**2))&&(Td.copy(r).invert(),Is.copy(e.ray).applyMatrix4(Td),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let p=d[f],g=a[p.materialIndex],y=Math.max(p.start,h.start),w=Math.min(o.count,Math.min(p.start+p.count,h.start+h.count));for(let M=y,R=w;M<R;M+=3){let E=o.getX(M),_=o.getX(M+1),T=o.getX(M+2);s=mo(this,g,e,i,c,u,m,E,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let f=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let p=f,g=x;p<g;p+=3){let y=o.getX(p),w=o.getX(p+1),M=o.getX(p+2);s=mo(this,a,e,i,c,u,m,y,w,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let p=d[f],g=a[p.materialIndex],y=Math.max(p.start,h.start),w=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let M=y,R=w;M<R;M+=3){let E=M,_=M+1,T=M+2;s=mo(this,g,e,i,c,u,m,E,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let f=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let p=f,g=x;p<g;p+=3){let y=p,w=p+1,M=p+2;s=mo(this,a,e,i,c,u,m,y,w,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Jg(n,e,t,i,s,r,a,o){let l;if(e.side===gn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===gs,o),l===null)return null;po.copy(o),po.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:n}}function mo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,co),n.getVertexPosition(l,ho),n.getVertexPosition(c,uo);let u=Jg(n,e,t,i,co,ho,uo,Ad);if(u){let m=new U;os.getBarycoord(Ad,co,ho,uo,m),s&&(u.uv=os.getInterpolatedAttribute(s,o,l,c,m,new Ce)),r&&(u.uv1=os.getInterpolatedAttribute(r,o,l,c,m,new Ce)),a&&(u.normal=os.getInterpolatedAttribute(a,o,l,c,m,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};os.getNormal(co,ho,uo,d.normal),u.face=d,u.barycoord=m}return u}var oa=class extends mn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=en,u=en,m,d){super(null,a,o,l,c,u,s,r,m,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var la=class extends ei{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new gt,Cd=new gt,go=[],Rd=new Hn,Qg=new gt,Xr=new q,Yr=new yi,ls=class extends q{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new la(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ar),Rd.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(Rd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ar),Yr.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(i),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),Cd.multiplyMatrices(i,ar),Xr.matrixWorld=Cd,Xr.raycast(e,go);for(let a=0,o=go.length;a<o;a++){let l=go[a];l.instanceId=r,l.object=this,t.push(l)}go.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new la(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,ul,Wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new yi,e0=new Ce(.5,.5),xo=new U,cs=class{constructor(e=new fn,t=new fn,i=new fn,s=new fn,r=new fn,a=new fn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],m=r[5],d=r[6],h=r[7],f=r[8],x=r[9],p=r[10],g=r[11],y=r[12],w=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,h-u,g-f,R-y).normalize(),s[1].setComponents(c+a,h+u,g+f,R+y).normalize(),s[2].setComponents(c+o,h+m,g+x,R+w).normalize(),s[3].setComponents(c-o,h-m,g-x,R-w).normalize(),i)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,h-d,g-p,R-M).normalize();else if(s[4].setComponents(c-l,h-d,g-p,R-M).normalize(),t===Gn)s[5].setComponents(c+l,h+d,g+p,R+M).normalize();else if(t===dr)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=e0.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pd=new gt,zo=class n{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new cs),i[s].setFromProjectionMatrix(Pd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new cs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var yr=class extends vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Go=new U,Ho=new U,Ld=new gt,Zr=new zi,_o=new yi,Wc=new U,Id=new U,ca=class extends Nt{constructor(e=new Vt,t=new yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Go.fromBufferAttribute(t,s-1),Ho.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Go.distanceTo(Ho);e.setAttribute("lineDistance",new ct(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_o.copy(i.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,e.ray.intersectsSphere(_o)===!1)return;Ld.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(Ld);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let h=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=h,p=f-1;x<p;x+=c){let g=u.getX(x),y=u.getX(x+1),w=yo(this,e,Zr,l,g,y,x);w&&t.push(w)}if(this.isLineLoop){let x=u.getX(f-1),p=u.getX(h),g=yo(this,e,Zr,l,x,p,f-1);g&&t.push(g)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let x=h,p=f-1;x<p;x+=c){let g=yo(this,e,Zr,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=yo(this,e,Zr,l,f-1,h,f-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yo(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Go.fromBufferAttribute(o,s),Ho.fromBufferAttribute(o,r),t.distanceSqToSegment(Go,Ho,Wc,Id)>i)return;Wc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Wc);if(!(c<e.near||c>e.far))return{distance:c,point:Id.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var vr=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dd=new gt,jc=new zi,vo=new yi,bo=new U,ha=class extends Nt{constructor(e=new Vt,t=new vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,e.ray.intersectsSphere(vo)===!1)return;Dd.copy(s).invert(),jc.copy(e.ray).applyMatrix4(Dd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,m=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let f=d,x=h;f<x;f++){let p=c.getX(f);bo.fromBufferAttribute(m,p),Nd(bo,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),h=Math.min(m.count,a.start+a.count);for(let f=d,x=h;f<x;f++)bo.fromBufferAttribute(m,f),Nd(bo,f,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nd(n,e,t,i,s,r,a){let o=jc.distanceSqToPoint(n);if(o<t){let l=new U;jc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ua=class extends mn{constructor(e=[],t=Bs,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hs=class extends mn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends mn{constructor(e,t,i=ii,s,r,a,o=en,l=en,c,u=Bi,m=1){if(u!==Bi&&u!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:m};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},da=class extends Gi{constructor(e,t=ii,i=Bs,s,r,a=en,o=en,l,c=Bi){let u={width:e,height:e,depth:1},m=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fa=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qe=class n extends Vt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],m=[],d=0,h=0;f("z","y","x",-1,-1,i,t,e,a,r,0),f("z","y","x",1,-1,i,t,-e,a,r,1),f("x","z","y",1,1,e,i,t,s,a,2),f("x","z","y",1,-1,e,i,-t,s,a,3),f("x","y","z",1,-1,e,t,i,s,r,4),f("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(m,2));function f(x,p,g,y,w,M,R,E,_,T,z){let I=M/_,B=R/T,H=M/2,k=R/2,P=E/2,$=_+1,j=T+1,X=0,re=0,Y=new U;for(let ne=0;ne<j;ne++){let se=ne*B-k;for(let Ee=0;Ee<$;Ee++){let Ge=Ee*I-H;Y[x]=Ge*y,Y[p]=se*w,Y[g]=P,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[p]=0,Y[g]=E>0?1:-1,u.push(Y.x,Y.y,Y.z),m.push(Ee/_),m.push(1-ne/T),X+=1}}for(let ne=0;ne<T;ne++)for(let se=0;se<_;se++){let Ee=d+se+$*ne,Ge=d+se+$*(ne+1),K=d+(se+1)+$*(ne+1),xe=d+(se+1)+$*ne;l.push(Ee,Ge,xe),l.push(Ge,K,xe),re+=6}o.addGroup(h,re,z),h+=re,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ns=class n extends Vt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,u=new Ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,d=3;m<=t;m++,d+=3){let h=i+m/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},st=class n extends Vt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],m=[],d=[],h=[],f=0,x=[],p=i/2,g=0;y(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(h,2));function y(){let M=new U,R=new U,E=0,_=(t-e)/i;for(let T=0;T<=r;T++){let z=[],I=T/r,B=I*(t-e)+e;for(let H=0;H<=s;H++){let k=H/s,P=k*l+o,$=Math.sin(P),j=Math.cos(P);R.x=B*$,R.y=-I*i+p,R.z=B*j,m.push(R.x,R.y,R.z),M.set($,_,j).normalize(),d.push(M.x,M.y,M.z),h.push(k,1-I),z.push(f++)}x.push(z)}for(let T=0;T<s;T++)for(let z=0;z<r;z++){let I=x[z][T],B=x[z+1][T],H=x[z+1][T+1],k=x[z][T+1];(e>0||z!==0)&&(u.push(I,B,k),E+=3),(t>0||z!==r-1)&&(u.push(B,H,k),E+=3)}c.addGroup(g,E,0),g+=E}function w(M){let R=f,E=new Ce,_=new U,T=0,z=M===!0?e:t,I=M===!0?1:-1;for(let H=1;H<=s;H++)m.push(0,p*I,0),d.push(0,I,0),h.push(.5,.5),f++;let B=f;for(let H=0;H<=s;H++){let P=H/s*l+o,$=Math.cos(P),j=Math.sin(P);_.x=z*j,_.y=p*I,_.z=z*$,m.push(_.x,_.y,_.z),d.push(0,I,0),E.x=$*.5+.5,E.y=j*.5*I+.5,h.push(E.x,E.y),f++}for(let H=0;H<s;H++){let k=R+H,P=B+H;M===!0?u.push(P,P+1,k):u.push(P+1,P,k),T+=3}c.addGroup(g,T,M===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ni=class n extends st{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pa=class n extends Vt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,m=new U,d=new Ce,h=new U,f=new U,x=new U,p=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-p,h.z=g*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-p,h.z=g*0,f.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(f)}for(let y=0;y<=t;y++){let w=i+y*u*s,M=Math.sin(w),R=Math.cos(w);for(let E=0;E<=e.length-1;E++){m.x=e[E].x*M,m.y=e[E].y,m.z=e[E].x*R,a.push(m.x,m.y,m.z),d.x=y/t,d.y=E/(e.length-1),o.push(d.x,d.y);let _=l[3*E+0]*M,T=l[3*E+1],z=l[3*E+0]*R;c.push(_,T,z)}}for(let y=0;y<t;y++)for(let w=0;w<e.length-1;w++){let M=w+y*e.length,R=M,E=M+e.length,_=M+e.length+1,T=M+1;r.push(R,E,T),r.push(_,T,E)}this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Hi=class n extends Vt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,m=e/o,d=t/l,h=[],f=[],x=[],p=[];for(let g=0;g<u;g++){let y=g*d-a;for(let w=0;w<c;w++){let M=w*m-r;f.push(M,-y,0),x.push(0,0,1),p.push(w/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let w=y+c*g,M=y+c*(g+1),R=y+1+c*(g+1),E=y+1+c*g;h.push(w,M,E),h.push(M,R,E)}this.setIndex(h),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Pn=class n extends Vt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],m=e,d=(t-e)/s,h=new U,f=new Ce;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let g=r+p/i*a;h.x=m*Math.cos(g),h.y=m*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),f.x=(h.x/t+1)/2,f.y=(h.y/t+1)/2,u.push(f.x,f.y)}m+=d}for(let x=0;x<s;x++){let p=x*(i+1);for(let g=0;g<i;g++){let y=g+p,w=y,M=y+i+1,R=y+i+2,E=y+1;o.push(w,M,E),o.push(M,R,E)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var $e=class n extends Vt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],m=new U,d=new U,h=[],f=[],x=[],p=[];for(let g=0;g<=i;g++){let y=[],w=g/i,M=a+w*o,R=e*Math.cos(M),E=Math.sqrt(e*e-R*R),_=0;g===0&&a===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let z=T/t,I=s+z*r;m.x=-E*Math.cos(I),m.y=R,m.z=E*Math.sin(I),f.push(m.x,m.y,m.z),d.copy(m).normalize(),x.push(d.x,d.y,d.z),p.push(z+_,1-w),y.push(c++)}u.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let w=u[g][y+1],M=u[g][y],R=u[g+1][y],E=u[g+1][y+1];(g!==0||a>0)&&h.push(w,M,E),(g!==i-1||l<Math.PI)&&h.push(M,R,E)}this.setIndex(h),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vn=class n extends Vt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],m=[],d=new U,h=new U,f=new U;for(let x=0;x<=i;x++){let p=a+x/i*o;for(let g=0;g<=s;g++){let y=g/s*r;h.x=(e+t*Math.cos(p))*Math.cos(y),h.y=(e+t*Math.cos(p))*Math.sin(y),h.z=t*Math.sin(p),c.push(h.x,h.y,h.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),f.subVectors(h,d).normalize(),u.push(f.x,f.y,f.z),m.push(g/s),m.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,y=(s+1)*(x-1)+p-1,w=(s+1)*(x-1)+p,M=(s+1)*x+p;l.push(g,y,M),l.push(y,w,M)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function zs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ud(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ud(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function un(n){let e={};for(let t=0;t<n.length;t++){let i=zs(n[t]);for(let s in i)e[s]=i[s]}return e}function Ud(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function t0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Rh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Lf={clone:zs,merge:un},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=t0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vo=class extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hn=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wo=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function or(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Mo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var us=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qo=class extends us{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yc:r=e,o=2*t-i;break;case Zc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:a=e,l=2*i-t;break;case Zc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,h=this._weightNext,f=(i-t)/(s-t),x=f*f,p=x*f,g=-d*p+2*d*x-d*f,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*f+1,w=(-1-h)*p+(1.5+h)*x+.5*f,M=h*p-h*x;for(let R=0;R!==o;++R)r[R]=g*a[u+R]+y*a[c+R]+w*a[l+R]+M*a[m+R];return r}},Xo=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),m=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*m+a[l+d]*u;return r}},Yo=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zo=class extends us{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,m=this.outTangents;if(!u||!m){let f=(i-t)/(s-t),x=1-f;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*f;return r}let d=o*2,h=e-1;for(let f=0;f!==o;++f){let x=a[c+f],p=a[l+f],g=h*d+f*2,y=m[g],w=m[g+1],M=e*d+f*2,R=u[M],E=u[M+1],_=r0(i,t,y,R,s);r[f]=If(_,x,w,E,p)}return r}};function If(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function s0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function r0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=If(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=s0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=or(t,this.TimeBufferType),this.values=or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:or(e.times,Array),values:or(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Mo(e.settings)&&(i.settings={inTangents:or(e.settings.inTangents,Array),outTangents:or(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case Fo:t=this.InterpolantFactoryMethodLinear;break;case To:t=this.InterpolantFactoryMethodSmooth;break;case qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return To;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Mo(this.settings)&&(Fd(this.settings.inTangents,e),Fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Mo(this.settings)&&(Od(this.settings.inTangents,e),Od(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&vg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===To,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*i,d=m-i,h=m+i;for(let f=0;f!==i;++f){let x=t[m+f];if(x!==t[d+f]||x!==t[h+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*i,d=a*i;for(let h=0;h!==i;++h)t[d+h]=t[m+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Od(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Fo;var ds=class extends Ln{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Qr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};jo.prototype.ValueTypeName="color";var Ko=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Ko.prototype.ValueTypeName="number";var Jo=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ma=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Ln{constructor(e,t,i){super(e,t,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Qr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Qo.prototype.ValueTypeName="vector";var el=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,m){return c.push(u,m),this},this.removeHandler=function(u){let m=c.indexOf(u);return m!==-1&&c.splice(m,2),this},this.getHandler=function(u){for(let m=0,d=c.length;m<d;m+=2){let h=c[m],f=c[m+1];if(h.global&&(h.lastIndex=0),h.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new el,tl=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var br=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Mr=class extends br{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},$c=new gt,Bd=new U,kd=new U,nl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bd),kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){$c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix($c,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===dr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply($c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},So=new U,wo=new Cn,xi=new U,ga=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(So,wo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,wo,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(So,wo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,wo,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},as=new U,zd=new Ce,Gd=new Ce,cn=class extends ga{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,zd,Gd),t.subVectors(Gd,zd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var xa=class extends ga{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=class extends nl{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_a=class extends br{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var lr=-90,cr=1,wr=class extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(lr,cr,e,t);s.layers=this.layers,this.add(s);let r=new cn(lr,cr,e,t);r.layers=this.layers,this.add(r);let a=new cn(lr,cr,e,t);a.layers=this.layers,this.add(a);let o=new cn(lr,cr,e,t);o.layers=this.layers,this.add(o);let l=new cn(lr,cr,e,t);l.layers=this.layers,this.add(l);let c=new cn(lr,cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(m,d,h),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},il=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ph="\\[\\]\\.:\\/",a0=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",o0="[^"+Ph.replace("\\.","")+"]",l0=/((?:WC+[\/:])*)/.source.replace("WC",Lh),c0=/(WCOD+)?/.source.replace("WCOD",o0),h0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),u0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),d0=new RegExp("^"+l0+c0+h0+u0+"$"),f0=["material","materials","bones","map"],Jc=class{constructor(e,t,i){let s=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a0,"")}static parseTrackName(e){let t=d0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);f0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Jc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GM=new Float32Array(1);var Hd=new gt,ya=class{constructor(e,t,i=0,s=1/0){this.ray=new zi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hd),this}intersectObject(e,t=!0,i=[]){return Qc(e,this,i,t),i.sort(Vd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Qc(e[s],this,i,t);return i.sort(Vd),i}};function Vd(n,e){return n.distance-e.distance}function Qc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Qc(r[a],e,t,!0)}}var Tr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Oh=class Oh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Oh.prototype.isMatrix2=!0;var eh=Oh;var va=class extends ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ih(n,e,t,i){let s=p0(i);switch(t){case yh:return n*e;case ul:return n*e/s.components*s.byteLength;case dl:return n*e/s.components*s.byteLength;case xs:return n*e*2/s.components*s.byteLength;case fl:return n*e*2/s.components*s.byteLength;case vh:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case pl:return n*e*4/s.components*s.byteLength;case Ma:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wa:case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gl:case _l:return Math.max(n,16)*Math.max(e,8)/4;case ml:case xl:return Math.max(n,8)*Math.max(e,8)/2;case yl:case vl:case Ml:case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bl:case Ea:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kl:case zl:case Gl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hl:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Aa:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function p0(n){switch(n){case bn:case mh:return{byteLength:1,components:1};case Rr:case gh:case si:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case ii:case ll:case Wn:return{byteLength:4,components:1};case xh:case _h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function tp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function g0(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,m=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function i(o,l,c){let u=l.array,m=l.updateRanges;if(n.bindBuffer(c,o),m.length===0)n.bufferSubData(c,0,u);else{m.sort((h,f)=>h.start-f.start);let d=0;for(let h=1;h<m.length;h++){let f=m[d],x=m[h];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++d,m[d]=x)}m.length=d+1;for(let h=0,f=m.length;h<f;h++){let x=m[h];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S0=`#ifdef USE_AOMAP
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
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P0=`#ifdef USE_IRIDESCENCE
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
#endif`,L0=`#ifdef USE_BUMPMAP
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,z0=`#define PI 3.141592653589793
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
} // validated`,G0=`vec3 transformedNormal = objectNormal;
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
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ix=`#ifdef USE_GRADIENTMAP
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
}`,sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ox=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fx=`PhysicalMaterial material;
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
#endif`,px=`uniform sampler2D dfgLUT;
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
}`,mx=`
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_x=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ex=`#if defined( USE_POINTS_UV )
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
#endif`,Ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Px=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`#ifdef USE_MORPHTARGETS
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
#endif`,Dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kx=`#ifdef USE_NORMALMAP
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
#endif`,zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$x=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`uniform float backgroundBlurriness;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`#include <common>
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
}`,S_=`#if DEPTH_PACKING == 3200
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
}`,w_=`#define DISTANCE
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
}`,T_=`#define DISTANCE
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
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
}`,R_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,L_=`uniform vec3 diffuse;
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
}`,I_=`#define LAMBERT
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
}`,D_=`#define LAMBERT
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
}`,N_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,F_=`#define NORMAL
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
}`,O_=`#define NORMAL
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
}`,B_=`#define PHONG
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
}`,k_=`#define PHONG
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
}`,z_=`#define STANDARD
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
}`,G_=`#define STANDARD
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
}`,H_=`#define TOON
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
}`,V_=`#define TOON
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
}`,W_=`uniform float size;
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
}`,$_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,X_=`uniform vec3 color;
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
}`,Y_=`uniform float rotation;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:x0,alphahash_pars_fragment:_0,alphamap_fragment:y0,alphamap_pars_fragment:v0,alphatest_fragment:b0,alphatest_pars_fragment:M0,aomap_fragment:S0,aomap_pars_fragment:w0,batching_pars_vertex:T0,batching_vertex:E0,begin_vertex:A0,beginnormal_vertex:C0,bsdfs:R0,iridescence_fragment:P0,bumpmap_pars_fragment:L0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:U0,color_fragment:F0,color_pars_fragment:O0,color_pars_vertex:B0,color_vertex:k0,common:z0,defaultnormal_vertex:G0,displacementmap_pars_vertex:H0,displacementmap_vertex:V0,emissivemap_fragment:W0,emissivemap_pars_fragment:$0,colorspace_fragment:q0,colorspace_pars_fragment:X0,envmap_fragment:Y0,envmap_common_pars_fragment:Z0,envmap_pars_fragment:j0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:lx,envmap_vertex:J0,fog_vertex:Q0,fog_pars_vertex:ex,fog_fragment:tx,fog_pars_fragment:nx,gradientmap_pars_fragment:ix,lightmap_pars_fragment:sx,lights_lambert_fragment:rx,lights_lambert_pars_fragment:ax,lights_pars_begin:ox,lights_toon_fragment:cx,lights_toon_pars_fragment:hx,lights_phong_fragment:ux,lights_phong_pars_fragment:dx,lights_physical_fragment:fx,lights_physical_pars_fragment:px,lights_fragment_begin:mx,lights_fragment_maps:gx,lights_fragment_end:xx,lightprobes_pars_fragment:_x,logdepthbuf_fragment:yx,logdepthbuf_pars_fragment:vx,logdepthbuf_pars_vertex:bx,logdepthbuf_vertex:Mx,map_fragment:Sx,map_pars_fragment:wx,map_particle_fragment:Tx,map_particle_pars_fragment:Ex,metalnessmap_fragment:Ax,metalnessmap_pars_fragment:Cx,morphinstance_vertex:Rx,morphcolor_vertex:Px,morphnormal_vertex:Lx,morphtarget_pars_vertex:Ix,morphtarget_vertex:Dx,normal_fragment_begin:Nx,normal_fragment_maps:Ux,normal_pars_fragment:Fx,normal_pars_vertex:Ox,normal_vertex:Bx,normalmap_pars_fragment:kx,clearcoat_normal_fragment_begin:zx,clearcoat_normal_fragment_maps:Gx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:Vx,opaque_fragment:Wx,packing:$x,premultiplied_alpha_fragment:qx,project_vertex:Xx,dithering_fragment:Yx,dithering_pars_fragment:Zx,roughnessmap_fragment:jx,roughnessmap_pars_fragment:Kx,shadowmap_pars_fragment:Jx,shadowmap_pars_vertex:Qx,shadowmap_vertex:e_,shadowmask_pars_fragment:t_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:a_,specularmap_pars_fragment:o_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:d_,uv_pars_vertex:f_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:x_,backgroundCube_vert:__,backgroundCube_frag:y_,cube_vert:v_,cube_frag:b_,depth_vert:M_,depth_frag:S_,distance_vert:w_,distance_frag:T_,equirect_vert:E_,equirect_frag:A_,linedashed_vert:C_,linedashed_frag:R_,meshbasic_vert:P_,meshbasic_frag:L_,meshlambert_vert:I_,meshlambert_frag:D_,meshmatcap_vert:N_,meshmatcap_frag:U_,meshnormal_vert:F_,meshnormal_frag:O_,meshphong_vert:B_,meshphong_frag:k_,meshphysical_vert:z_,meshphysical_frag:G_,meshtoon_vert:H_,meshtoon_frag:V_,points_vert:W_,points_frag:$_,shadow_vert:q_,shadow_frag:X_,sprite_vert:Y_,sprite_frag:Z_},ye={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},wi={basic:{uniforms:un([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:un([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:un([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:un([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:un([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new We(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:un([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:un([ye.points,ye.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:un([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:un([ye.common,ye.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:un([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:un([ye.sprite,ye.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:un([ye.common,ye.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:un([ye.lights,ye.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};wi.physical={uniforms:un([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var ql={r:0,b:0,g:0},j_=new gt,np=new He;np.set(-1,0,0,0,1,0,0,0,1);function K_(n,e,t,i,s,r){let a=new We(0),o=s===!0?0:1,l,c,u=null,m=0,d=null;function h(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let M=y.backgroundBlurriness>0;w=e.get(w,M)}return w}function f(y){let w=!1,M=h(y);M===null?p(a,o):M&&M.isColor&&(p(M,1),w=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,w){let M=h(w);M&&M.isCubeTexture?(c===void 0&&(c=new q(new Qe(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:zs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j_.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(np),c.material.toneMapped=it.getTransfer(M.colorSpace)!==mt,(u!==M||m!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,m=M.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new q(new Hi(2,2),new bi({name:"BackgroundMaterial",uniforms:zs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=it.getTransfer(M.colorSpace)!==mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||m!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,m=M.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,w){y.getRGB(ql,Rh(n)),t.buffers.color.setClear(ql.r,ql.g,ql.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),o=w,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:f,addToRenderList:x,dispose:g}}function J_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(B,H,k,P,$){let j=!1,X=m(B,P,k,H);r!==X&&(r=X,c(r.object)),j=h(B,P,k,$),j&&f(B,P,k,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,M(B,H,k,P),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function u(B){return n.deleteVertexArray(B)}function m(B,H,k,P){let $=P.wireframe===!0,j=i[H.id];j===void 0&&(j={},i[H.id]=j);let X=B.isInstancedMesh===!0?B.id:0,re=j[X];re===void 0&&(re={},j[X]=re);let Y=re[k.id];Y===void 0&&(Y={},re[k.id]=Y);let ne=Y[$];return ne===void 0&&(ne=d(l()),Y[$]=ne),ne}function d(B){let H=[],k=[],P=[];for(let $=0;$<t;$++)H[$]=0,k[$]=0,P[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:k,attributeDivisors:P,object:B,attributes:{},index:null}}function h(B,H,k,P){let $=r.attributes,j=H.attributes,X=0,re=k.getAttributes();for(let Y in re)if(re[Y].location>=0){let se=$[Y],Ee=j[Y];if(Ee===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(Ee=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(Ee=B.instanceColor)),se===void 0||se.attribute!==Ee||Ee&&se.data!==Ee.data)return!0;X++}return r.attributesNum!==X||r.index!==P}function f(B,H,k,P){let $={},j=H.attributes,X=0,re=k.getAttributes();for(let Y in re)if(re[Y].location>=0){let se=j[Y];se===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(se=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(se=B.instanceColor));let Ee={};Ee.attribute=se,se&&se.data&&(Ee.data=se.data),$[Y]=Ee,X++}r.attributes=$,r.attributesNum=X,r.index=P}function x(){let B=r.newAttributes;for(let H=0,k=B.length;H<k;H++)B[H]=0}function p(B){g(B,0)}function g(B,H){let k=r.newAttributes,P=r.enabledAttributes,$=r.attributeDivisors;k[B]=1,P[B]===0&&(n.enableVertexAttribArray(B),P[B]=1),$[B]!==H&&(n.vertexAttribDivisor(B,H),$[B]=H)}function y(){let B=r.newAttributes,H=r.enabledAttributes;for(let k=0,P=H.length;k<P;k++)H[k]!==B[k]&&(n.disableVertexAttribArray(k),H[k]=0)}function w(B,H,k,P,$,j,X){X===!0?n.vertexAttribIPointer(B,H,k,$,j):n.vertexAttribPointer(B,H,k,P,$,j)}function M(B,H,k,P){x();let $=P.attributes,j=k.getAttributes(),X=H.defaultAttributeValues;for(let re in j){let Y=j[re];if(Y.location>=0){let ne=$[re];if(ne===void 0&&(re==="instanceMatrix"&&B.instanceMatrix&&(ne=B.instanceMatrix),re==="instanceColor"&&B.instanceColor&&(ne=B.instanceColor)),ne!==void 0){let se=ne.normalized,Ee=ne.itemSize,Ge=e.get(ne);if(Ge===void 0)continue;let K=Ge.buffer,xe=Ge.type,Se=Ge.bytesPerElement,De=xe===n.INT||xe===n.UNSIGNED_INT||ne.gpuType===ll;if(ne.isInterleavedBufferAttribute){let ve=ne.data,Xe=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Ot=ne.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Oe=0;Oe<Y.locationSize;Oe++)g(Y.location+Oe,ve.meshPerAttribute);B.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Oe=0;Oe<Y.locationSize;Oe++)p(Y.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Oe=0;Oe<Y.locationSize;Oe++)w(Y.location+Oe,Ee/Y.locationSize,xe,se,Xe*Se,(Ot+Ee/Y.locationSize*Oe)*Se,De)}else{if(ne.isInstancedBufferAttribute){for(let ve=0;ve<Y.locationSize;ve++)g(Y.location+ve,ne.meshPerAttribute);B.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ve=0;ve<Y.locationSize;ve++)p(Y.location+ve);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ve=0;ve<Y.locationSize;ve++)w(Y.location+ve,Ee/Y.locationSize,xe,se,Ee*Se,Ee/Y.locationSize*ve*Se,De)}}else if(X!==void 0){let se=X[re];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(Y.location,se);break;case 3:n.vertexAttrib3fv(Y.location,se);break;case 4:n.vertexAttrib4fv(Y.location,se);break;default:n.vertexAttrib1fv(Y.location,se)}}}}y()}function R(){z();for(let B in i){let H=i[B];for(let k in H){let P=H[k];for(let $ in P){let j=P[$];for(let X in j)u(j[X].object),delete j[X];delete P[$]}}delete i[B]}}function E(B){if(i[B.id]===void 0)return;let H=i[B.id];for(let k in H){let P=H[k];for(let $ in P){let j=P[$];for(let X in j)u(j[X].object),delete j[X];delete P[$]}}delete i[B.id]}function _(B){for(let H in i){let k=i[H];for(let P in k){let $=k[P];if($[B.id]===void 0)continue;let j=$[B.id];for(let X in j)u(j[X].object),delete j[X];delete $[B.id]}}}function T(B){for(let H in i){let k=i[H],P=B.isInstancedMesh===!0?B.id:0,$=k[P];if($!==void 0){for(let j in $){let X=$[j];for(let re in X)u(X[re].object),delete X[re];delete $[j]}delete k[P],Object.keys(k).length===0&&delete i[H]}}}function z(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Q_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ey(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ri&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==bn&&_!==Wn&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ue("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:h,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:R,samples:E}}function ty(n){let e=this,t=null,i=0,s=!1,r=!1,a=new fn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let h=m.length!==0||d||i!==0||s;return s=d,i=m.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){t=u(m,d,0)},this.setState=function(m,d,h){let f=m.clippingPlanes,x=m.clipIntersection,p=m.clipShadows,g=n.get(m);if(!s||f===null||f.length===0||r&&!p)r?u(null):c();else{let y=r?0:i,w=y*4,M=g.clippingState||null;l.value=M,M=u(f,d,w,h);for(let R=0;R!==w;++R)M[R]=t[R];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(m,d,h,f){let x=m!==null?m.length:0,p=null;if(x!==0){if(p=l.value,f!==!0||p===null){let g=h+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,M=h;w!==x;++w,M+=4)a.copy(m[w]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Pa=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ua(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:Fs});r.uniforms.tEquirect.value=t;let a=new q(s,r),o=t.minFilter;return t.minFilter===Vi&&(t.minFilter=pn),new wr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Nf=256,ny=3,iy=20,ip=256,sp=16,sy=3,ry=new U,ay=new We,Yl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wr(1,10,null),this._boxMesh=new q(new Qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=ry}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,f=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(ay));let p=new wr(i,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=m,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=f,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nf,Ah(e))}_fromTexture(e,t){e.mapping===Bs||e.mapping===Cr?this._setSize(e.image.length===0?Nf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Uf(e,!1,!1),i=Math.log2(e)-ny;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Uf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Bs||e.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ff()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=oy(),this._integrationMaterial=ly());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-sy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ip*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Uf(n,e,t){return new Pa(n,{minFilter:Vi,generateMipmaps:e,type:si,colorSpace:ea,depthBuffer:t})}function Ia(n,e,t){return new bi({name:n,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:gn,blending:Fs,depthTest:!1,depthWrite:!1})}function oy(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ip}u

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
	`)}function ly(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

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
	`)}function cy(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iy}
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
	`)}function Ff(){return Ia("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Of(){return Ia("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===rl||h===al)if(e.has(d)){let f=e.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new Pa(f.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,f=h===rl||h===al,x=h===Bs||h===Cr;if(f||x){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Yl(n)),p=f?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return f&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Yl(n)),p=f?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,h){return h===rl?d.mapping=Bs:h===al&&(d.mapping=Cr),d}function l(d){let h=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&h++;return h===f}function c(d){let h=d.target;h.removeEventListener("dispose",c);let f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let f=t.get(h);f!==void 0&&(t.delete(h),f.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function uy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&jr("WebGLRenderer: "+i+" extension not supported."),s}}}function dy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let x=r.get(f);x&&(e.remove(x),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(f){let x=f.attributes;for(let p in x)e.update(x[p],n.ARRAY_BUFFER)}function m(f){let x=f.index,p=f.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.array.length:p.array.length/3-1,w=p.count>=65535?aa:ra,M=new w(Math.ceil(y/3)*6,1),R=M.array;if(x!==null){let _=x.array;g=x.version;for(let T=0,z=0;T<y;T+=3){let I=_[T+0],B=_[T+1],H=_[T+2];R[z++]=I,R[z++]=B,R[z++]=B,R[z++]=H,R[z++]=H,R[z++]=I}}else{g=p.version;for(let _=0,T=0;_<y;_+=3){let z=_+0,I=_+1,B=_+2;R[T++]=z,R[T++]=I,R[T++]=I,R[T++]=B,R[T++]=B,R[T++]=z}}M.version=g;let E=r.get(f);E&&e.remove(E),r.set(f,M)}function d(f){let x=r.get(f);if(x){let p=f.index;p!==null&&x.version<p.version&&m(f)}else m(f);return r.get(f)}function h(){for(let f in s){let x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function fy(n,e,t){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,d){n.drawElements(i,d,r,m*a),t.update(d,i,1)}function c(m,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,m*a,h),t.update(d,i,h))}function u(m,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,m,0,h);let x=0;for(let p=0;p<h;p++)x+=d[p];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function py(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function my(n,e,t){let i=new WeakMap,s=new Pt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==m){let z=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;h===!0&&(w=1),f===!0&&(w=2),x===!0&&(w=3);let M=o.attributes.position.count*w,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*R*4*m),_=new ia(E,M,R,m);_.type=Wn,_.needsUpdate=!0;let T=w*4;for(let I=0;I<m;I++){let B=p[I],H=g[I],k=y[I],P=M*R*4*I;for(let $=0;$<B.count;$++){let j=$*T;h===!0&&(s.fromBufferAttribute(B,$),E[P+j+0]=s.x,E[P+j+1]=s.y,E[P+j+2]=s.z,E[P+j+3]=0),f===!0&&(s.fromBufferAttribute(H,$),E[P+j+4]=s.x,E[P+j+5]=s.y,E[P+j+6]=s.z,E[P+j+7]=0),x===!0&&(s.fromBufferAttribute(k,$),E[P+j+8]=s.x,E[P+j+9]=s.y,E[P+j+10]=s.z,E[P+j+11]=k.itemSize===4?s.w:1)}}d={count:m,texture:_,size:new Ce(M,R)},i.set(o,d),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let f=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function gy(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,m=c.geometry,d=e.get(c,m);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var xy={[oh]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[hh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function _y(n,e,t,i,s,r){let a=new Rn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Vt;u.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ct([0,2,0,0,2,0],2));let m=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new q(u,m),h=new xa(-1,1,1,-1,0,1),f=null,x=null,p=!1,g,y=null,w=[],M=!1;this.setSize=function(R,E){a.setSize(R,E),o!==null&&o.setSize(R,E),l!==null&&l.setSize(R,E);for(let _=0;_<w.length;_++){let T=w[_];T.setSize&&T.setSize(R,E)}},this.setEffects=function(R){w=R,M=w.length>0&&w[0].isRenderPass===!0;let E=a.width,_=a.height;w.length>0&&o===null&&(o=new Rn(E,_,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(E,_,{type:si,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&w.some(z=>z.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Gi(E,_),r===!0&&(c.format=Wi,c.type=ks)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let z=0;z<w.length;z++){let I=w[z];I.setSize&&I.setSize(E,_),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(R,E){if(p||R.toneMapping===Mi&&w.length===0)return!1;if(y=E,E!==null){let _=E.width,T=E.height;(a.width!==_||a.height!==T)&&this.setSize(_,T)}return M===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=Mi,!0},this.hasRenderPass=function(){return M},this.end=function(R,E){R.toneMapping=g,p=!0;let _=a,T=o;for(let z=0;z<w.length;z++){let I=w[z];I.enabled!==!1&&(I.render(R,T,_,E),I.needsSwap!==!1&&(_=T,T=T===o?l:o))}if(f!==R.outputColorSpace||x!==R.toneMapping){f=R.outputColorSpace,x=R.toneMapping,m.defines={},it.getTransfer(f)===mt&&(m.defines.SRGB_TRANSFER="");let z=xy[x];z&&(m.defines[z]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(y),R.render(d,h),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),m.dispose()}}var rp=new mn,ap=new Gi(1,1),op=new da(1),lp=new ia,cp=new ko,hp=new ua,Bf=[],kf=[],zf=new Float32Array(16),Gf=new Float32Array(9),Hf=new Float32Array(4);function Ir(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zl(n,e){let t=kf[e];t===void 0&&(t=new Int32Array(e),kf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function by(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function My(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),qt(t,e)}}function Sy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if($t(t,i))return;Hf.set(i),n.uniformMatrix2fv(this.addr,!1,Hf),qt(t,i)}}function wy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if($t(t,i))return;Gf.set(i),n.uniformMatrix3fv(this.addr,!1,Gf),qt(t,i)}}function Ty(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if($t(t,i))return;zf.set(i),n.uniformMatrix4fv(this.addr,!1,zf),qt(t,i)}}function Ey(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function Cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),qt(t,e)}}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function Py(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function Iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function jl(n){return n.version===0&&(n.compareFunction=Sh,n.needsUpdate=!0),n}function Ny(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=jl(ap):r=rp,t.setTexture2D(e||r,s)}function Uy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cp,s)}function Fy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=jl(op):r=hp,t.setTextureCube(e||r,s)}function Oy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lp,s)}function By(n){switch(n){case 5126:return yy;case 35664:return vy;case 35665:return by;case 35666:return My;case 35674:return Sy;case 35675:return wy;case 35676:return Ty;case 5124:case 35670:return Ey;case 35667:case 35671:return Ay;case 35668:case 35672:return Cy;case 35669:case 35673:return Ry;case 5125:return Py;case 36294:return Ly;case 36295:return Iy;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Oy}}function ky(n,e){n.uniform1fv(this.addr,e)}function zy(n,e){let t=Ir(e,this.size,2);n.uniform2fv(this.addr,t)}function Gy(n,e){let t=Ir(e,this.size,3);n.uniform3fv(this.addr,t)}function Hy(n,e){let t=Ir(e,this.size,4);n.uniform4fv(this.addr,t)}function Vy(n,e){let t=Ir(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wy(n,e){let t=Ir(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $y(n,e){let t=Ir(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qy(n,e){n.uniform1iv(this.addr,e)}function Xy(n,e){n.uniform2iv(this.addr,e)}function Yy(n,e){n.uniform3iv(this.addr,e)}function Zy(n,e){n.uniform4iv(this.addr,e)}function jy(n,e){n.uniform1uiv(this.addr,e)}function Ky(n,e){n.uniform2uiv(this.addr,e)}function Jy(n,e){n.uniform3uiv(this.addr,e)}function Qy(n,e){n.uniform4uiv(this.addr,e)}function ev(n,e,t){let i=this.cache,s=e.length,r=Zl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=jl(ap):a=rp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function tv(n,e,t){let i=this.cache,s=e.length,r=Zl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cp,r[a])}function nv(n,e,t){let i=this.cache,s=e.length,r=Zl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=jl(op):a=hp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function iv(n,e,t){let i=this.cache,s=e.length,r=Zl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lp,r[a])}function sv(n){switch(n){case 5126:return ky;case 35664:return zy;case 35665:return Gy;case 35666:return Hy;case 35674:return Vy;case 35675:return Wy;case 35676:return $y;case 5124:case 35670:return qy;case 35667:case 35671:return Xy;case 35668:case 35672:return Yy;case 35669:case 35673:return Zy;case 5125:return jy;case 36294:return Ky;case 36295:return Jy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var zh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=By(t.type)}},Gh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sv(t.type)}},Hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function Vf(n,e){n.seq.push(e),n.map[e.id]=e}function rv(n,e,t){let i=n.name,s=i.length;for(Bh.lastIndex=0;;){let r=Bh.exec(i),a=Bh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vf(t,c===void 0?new zh(o,n,e):new Gh(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new Hh(o),Vf(t,m)),t=m}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);rv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Wf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var av=37297,ov=0;function lv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var $f=new He;function cv(n){it._getMatrix($f,it.workingColorSpace,n);let e=`mat3( ${$f.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case ta:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+lv(n.getShaderSource(e),o)}else return r}function hv(n,e){let t=cv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uv={[oh]:"Linear",[lh]:"Reinhard",[ch]:"Cineon",[hh]:"ACESFilmic",[dh]:"AgX",[fh]:"Neutral",[uh]:"Custom"};function dv(n,e){let t=uv[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xl=new U;function fv(){it.getLuminanceCoefficients(Xl);let n=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function mv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ra(n){return n!==""}function Xf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(n){return n.replace(xv,_v)}function _v(n,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vh(t)}var yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(n){return n.replace(yv,vv)}function vv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var bv={[Us]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function Mv(n){return bv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sv={[Cr]:"ENVMAP_MODE_REFRACTION"};function wv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tv={[ah]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[ff]:"ENVMAP_BLENDING_ADD"};function Ev(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Tv[n.combine]||"ENVMAP_BLENDING_NONE"}function Av(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Mv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=wv(t),m=Ev(t),d=pv(t),h=mv(r),f=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ra).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ra).join(`
`),p.length>0&&(p+=`
`)):(x=[jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),p=[jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?je.tonemapping_pars_fragment:"",t.toneMapping!==Mi?dv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,hv("linearToOutputTexel",t.outputColorSpace),fv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),a=Vh(a),a=Xf(a,t),a=Yf(a,t),o=Vh(o),o=Xf(o,t),o=Yf(o,t),a=Zf(a),o=Zf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+a,w=g+p+o,M=Wf(s,s.VERTEX_SHADER,y),R=Wf(s,s.FRAGMENT_SHADER,w);s.attachShader(f,M),s.attachShader(f,R),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function E(I){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(f)||"",H=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(R)||"",P=B.trim(),$=H.trim(),j=k.trim(),X=!0,re=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,M,R);else{let Y=qf(s,M,"vertex"),ne=qf(s,R,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+Y+`
`+ne)}else P!==""?Ue("WebGLProgram: Program Info Log:",P):($===""||j==="")&&(re=!1);re&&(I.diagnostics={runnable:X,programLog:P,vertexShader:{log:$,prefix:x},fragmentShader:{log:j,prefix:p}})}s.deleteShader(M),s.deleteShader(R),_=new Lr(s,f),T=gv(s,f)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(f,av)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ov++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=R,this}var Cv=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $h(e),t.set(e,i)),i}},$h=class{constructor(e){this.id=Cv++,this.code=e,this.usedTimes=0}};function Rv(n){return n===xs||n===Ea||n===Aa}function Pv(n,e,t,i,s,r){let a=new gr,o=new Wh,l=new Set,c=[],u=new Map,m=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,T,z,I,B,H){let k=I.fog,P=B.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||$,j),re=d[_.type],Y=i.precision;_.precision!==null&&(Y=i.getMaxPrecision(_.precision),Y!==_.precision&&Ue("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let ne=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,se=ne!==void 0?ne.length:0,Ee=0;P.morphAttributes.position!==void 0&&(Ee=1),P.morphAttributes.normal!==void 0&&(Ee=2),P.morphAttributes.color!==void 0&&(Ee=3);let Ge,K,xe,Se;if(re){let _e=wi[re];Ge=_e.vertexShader,K=_e.fragmentShader}else{Ge=_.vertexShader,K=_.fragmentShader;let _e=o.getVertexShaderStage(_),yt=o.getFragmentShaderStage(_);o.update(_,_e,yt),xe=_e.id,Se=yt.id}let De=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Xe=B.isInstancedMesh===!0,Ot=B.isBatchedMesh===!0,Oe=!!_.map,_t=!!_.matcap,Mt=!!X,et=Mt&&X.isPMREMTexture===!0,tn=!!_.aoMap,zt=!!_.lightMap,vn=!!_.bumpMap&&_.wireframe===!1,It=!!_.normalMap,gi=!!_.displacementMap,jt=!!_.emissiveMap,Fn=!!_.metalnessMap,On=!!_.roughnessMap,Bn=_.anisotropy>0,O=_.clearcoat>0,kn=_.diffuseRoughness>0,Ct=_.dispersion>0,Rt=_.retroreflectivity>0,ge=_.iridescence>0,Gt=_.sheen>0,Ne=_.transmission>0,Ve=Bn&&!!_.anisotropyMap,A=O&&!!_.clearcoatMap,v=O&&!!_.clearcoatNormalMap,V=O&&!!_.clearcoatRoughnessMap,ae=kn&&!!_.diffuseRoughnessMap,ie=ge&&!!_.iridescenceMap,ce=ge&&!!_.iridescenceThicknessMap,pe=Gt&&!!_.sheenColorMap,Q=Gt&&!!_.sheenRoughnessMap,ee=!!_.specularMap,ue=!!_.specularColorMap,L=!!_.specularIntensityMap,te=Ne&&!!_.transmissionMap,J=Ne&&!!_.thicknessMap,de=!!_.gradientMap,le=!!_.alphaMap,he=_.alphaTest>0,Re=!!_.alphaHash,Ze=!!_.extensions,oe=Mi;_.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Le=et?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ye={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:Ge,fragmentShader:K,defines:_.defines,customVertexShaderID:xe,customFragmentShaderID:Se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:Ot,batchingColor:Ot&&B._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&B.instanceColor!==null,instancingMorph:Xe&&B.morphTexture!==null,outputColorSpace:De===null?n.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:_t,envMap:Mt,envMapMode:Mt&&X.mapping,envMapPMREM:et,envMapMaxLod:et?Le.length-1:null,envMapSize:et?Le[0].width:null,aoMap:tn,lightMap:zt,bumpMap:vn,normalMap:It,displacementMap:gi,emissiveMap:jt,normalMapObjectSpace:It&&_.normalMapType===gf,normalMapTangentSpace:It&&_.normalMapType===$l,packedNormalMap:It&&_.normalMapType===$l&&Rv(_.normalMap.format),metalnessMap:Fn,roughnessMap:On,anisotropy:Bn,anisotropyMap:Ve,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:kn,diffuseRoughnessMap:ae,dispersion:Ct,retroreflection:Rt,iridescence:ge,iridescenceMap:ie,iridescenceThicknessMap:ce,sheen:Gt,sheenColorMap:pe,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:ue,specularIntensityMap:L,transmission:Ne,transmissionMap:te,thicknessMap:J,gradientMap:de,opaque:_.transparent===!1&&_.blending===Ar&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:he,alphaHash:Re,combine:_.combine,mapUv:Oe&&h(_.map.channel),aoMapUv:tn&&h(_.aoMap.channel),lightMapUv:zt&&h(_.lightMap.channel),bumpMapUv:vn&&h(_.bumpMap.channel),normalMapUv:It&&h(_.normalMap.channel),displacementMapUv:gi&&h(_.displacementMap.channel),emissiveMapUv:jt&&h(_.emissiveMap.channel),metalnessMapUv:Fn&&h(_.metalnessMap.channel),roughnessMapUv:On&&h(_.roughnessMap.channel),anisotropyMapUv:Ve&&h(_.anisotropyMap.channel),clearcoatMapUv:A&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&h(_.sheenRoughnessMap.channel),specularMapUv:ee&&h(_.specularMap.channel),specularColorMapUv:ue&&h(_.specularColorMap.channel),specularIntensityMapUv:L&&h(_.specularIntensityMap.channel),transmissionMapUv:te&&h(_.transmissionMap.channel),thicknessMapUv:J&&h(_.thicknessMap.channel),alphaMapUv:le&&h(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(It||Bn),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!P.attributes.uv&&(Oe||le),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&It===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ve,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ee,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:H.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===mt,decodeVideoTextureEmissive:jt&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===vt,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ze&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&_.extensions.multiDraw===!0||Ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let z in _.defines)T.push(z),T.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(p(T,_),g(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let T=d[_.type],z;if(T){let I=wi[T];z=Lf.clone(I.uniforms)}else z=_.uniforms;return z}function w(_,T){let z=u.get(T);return z!==void 0?++z.usedTimes:(z=new Av(n,T,_,s),c.push(z),u.set(T,z)),z}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function E(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:E}}function Lv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Iv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Kf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,f,x,p,g){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:h,material:f,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},n[e]=y):(y.id=d.id,y.object=d,y.geometry=h,y.material=f,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=p,y.group=g),e++,y}function l(d,h,f,x,p,g,y){y.reversedDepth===!0&&(p=-p);let w=o(d,h,f,x,p,g);f.transmission>0?i.push(w):f.transparent===!0?s.push(w):t.push(w)}function c(d,h,f,x,p,g){let y=o(d,h,f,x,p,g);f.transmission>0?i.unshift(y):f.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,h){t.length>1&&t.sort(d||Iv),i.length>1&&i.sort(h||Kf),s.length>1&&s.sort(h||Kf)}function m(){for(let d=e,h=n.length;d<h;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:m,sort:u}}function Dv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Jf,n.set(i,[a])):s>=r.length?(a=new Jf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Nv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new We};break;case"SpotLight":t={position:new U,direction:new U,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Uv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Fv=0;function Ov(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Bv(n){let e=new Nv,t=Uv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new gt,a=new gt;function o(c){let u=0,m=0,d=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let h=0,f=0,x=0,p=0,g=0,y=0,w=0,M=0,R=0,E=0,_=0,T=0,z=0,I=0;c.sort(Ov);for(let H=0,k=c.length;H<k;H++){let P=c[H],$=P.color,j=P.intensity,X=P.distance,re=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===xs?re=P.shadow.map.texture:re=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=$.r*j,m+=$.g*j,d+=$.b*j;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(P.sh.coefficients[Y],j);I++}else if(P.isSunLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[f]=se,i.sunShadowMap[f]=re;let Ee=ne.getViewportCount();for(let Ge=0;Ge<Ee;Ge++)i.sunShadowMatrix[x+Ge]=ne.getMatrix(Ge),i.sunShadowCascade[x+Ge]=ne._cascadeData[Ge];x+=Ee,f++}i.sun[h]=Y,h++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,i.directionalShadow[p]=se,i.directionalShadowMap[p]=re,i.directionalShadowMatrix[p]=P.shadow.matrix,R++}i.directional[p]=Y,p++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy($).multiplyScalar(j),Y.distance=X,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[y]=Y;let ne=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,ne.updateMatrices(P),P.castShadow&&z++),i.spotLightMatrix[y]=ne.matrix,P.castShadow){let se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,i.spotShadow[y]=se,i.spotShadowMap[y]=re,_++}y++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy($).multiplyScalar(j),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=Y,w++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,se.shadowCameraNear=ne.camera.near,se.shadowCameraFar=ne.camera.far,i.pointShadow[g]=se,i.pointShadowMap[g]=re,i.pointShadowMatrix[g]=P.shadow.matrix,E++}i.point[g]=Y,g++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(j),Y.groundColor.copy(P.groundColor).multiplyScalar(j),i.hemi[M]=Y,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=m,i.ambient[2]=d;let B=i.hash;(B.sunLength!==h||B.directionalLength!==p||B.pointLength!==g||B.spotLength!==y||B.rectAreaLength!==w||B.hemiLength!==M||B.numSunShadows!==f||B.numDirectionalShadows!==R||B.numPointShadows!==E||B.numSpotShadows!==_||B.numSpotMaps!==T||B.numLightProbes!==I)&&(i.sun.length=h,i.directional.length=p,i.spot.length=y,i.rectArea.length=w,i.point.length=g,i.hemi.length=M,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-z,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=I,B.sunLength=h,B.directionalLength=p,B.pointLength=g,B.spotLength=y,B.rectAreaLength=w,B.hemiLength=M,B.numSunShadows=f,B.numDirectionalShadows=R,B.numPointShadows=E,B.numSpotShadows=_,B.numSpotMaps=T,B.numLightProbes=I,i.version=Fv++)}function l(c,u){let m=0,d=0,h=0,f=0,x=0,p=0,g=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let M=c[y];if(M.isSunLight){let R=i.sun[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),m++}else if(M.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(M.isSpotLight){let R=i.spot[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let R=i.point[h];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),h++}else if(M.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function Qf(n){let e=new Bv(n),t=[],i=[],s=[];function r(m){u.camera=m,t.length=0,i.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){i.push(m)}function l(){e.setup(t),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function c(m){e.setupView(t,m)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function kv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Qf(n),e.set(s,[o])):r>=a.length?(o=new Qf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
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
}`,Hv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Vv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ep=new gt,Ca=new U,kh=new U;function Wv(n,e,t){let i=new cs,s=new Ce,r=new Ce,a=new Pt,o=new Wo,l=new $o,c={},u=t.maxTextureSize,m={[gs]:gn,[gn]:gs,[vt]:vt},d=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:zv,fragmentShader:Gv}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let f=new Vt;f.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new q(f,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let g=this.type;this.render=function(E,_,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===qd&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let z=n.getRenderTarget(),I=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Fs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let k=g!==this.type;k&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach($=>$.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,$=E.length;P<$;P++){let j=E[P],X=j.shadow;if(X===void 0){Ue("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let re=X.getFrameExtents();s.multiply(re),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/re.x),s.x=r.x*re.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/re.y),s.y=r.y*re.y,X.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||k===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Er){if(j.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Rn(s.x,s.y,{format:xs,type:si,minFilter:pn,magFilter:pn,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new Gi(s.x,s.y,Wn),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=Bi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=en,X.map.depthTexture.magFilter=en}else j.isPointLight?(X.map=new Pa(s.x),X.map.depthTexture=new da(s.x,ii)):(X.map=new Rn(s.x,s.y),X.map.depthTexture=new Gi(s.x,s.y,ii)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=Bi,this.type===Us?(X.map.depthTexture.compareFunction=Y?Mh:bh,X.map.depthTexture.minFilter=pn,X.map.depthTexture.magFilter=pn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=en,X.map.depthTexture.magFilter=en);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ne=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,T);let se=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:T.layers;for(let Ee=0;Ee<ne;Ee++){let Ge=X.getCamera(Ee);if(j.isPointLight){let K=X.camera,xe=X.matrix,Se=j.distance||K.far;Se!==K.far&&(K.far=Se,K.updateProjectionMatrix()),Ca.setFromMatrixPosition(j.matrixWorld),K.position.copy(Ca),kh.copy(K.position),kh.add(Hv[Ee]),K.up.copy(Vv[Ee]),K.lookAt(kh),K.updateMatrixWorld(),xe.makeTranslation(-Ca.x,-Ca.y,-Ca.z),ep.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ep,K.coordinateSystem,K.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(X.map),n.clear());let K=X.getViewport(Ee);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),H.viewport(a)}i=X.getFrustum(Ee),M(_,T,Ge,j,se,this.type)}X.isPointLightShadow!==!0&&this.type===Er&&y(X,T),X.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(z,I,B)};function y(E,_){let T=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null?E.mapPass=new Rn(s.x,s.y,{format:xs,type:si}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,T,d,x,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,T,h,x,null)}function w(E,_,T,z){let I=null,B=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(B!==void 0)I=B;else if(I=T.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=I.uuid,k=_.uuid,P=c[H];P===void 0&&(P={},c[H]=P);let $=P[k];$===void 0&&($=I.clone(),P[k]=$,_.addEventListener("dispose",R)),I=$}if(I.visible=_.visible,I.wireframe=_.wireframe,z===Er?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:m[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let H=n.properties.get(I);H.light=T}return I}function M(E,_,T,z,I,B){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&B===Er)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let P=e.update(E),$=E.material;if(Array.isArray($)){let j=P.groups;for(let X=0,re=j.length;X<re;X++){let Y=j[X],ne=$[Y.materialIndex];if(ne&&ne.visible){let se=w(E,ne,z,B);E.onBeforeShadow(n,E,_,T,P,se,Y),n.renderBufferDirect(T,null,P,se,E,Y),E.onAfterShadow(n,E,_,T,P,se,Y)}}}else if($.visible){let j=w(E,$,z,B);E.onBeforeShadow(n,E,_,T,P,j,null),n.renderBufferDirect(T,null,P,j,E,null),E.onAfterShadow(n,E,_,T,P,j,null)}}let k=E.children;for(let P=0,$=k.length;P<$;P++)M(k[P],_,T,z,I,B)}function R(E){E.target.removeEventListener("dispose",R);for(let T in c){let z=c[T],I=E.target.uuid;I in z&&(z[I].dispose(),delete z[I])}}}function $v(n,e){function t(){let L=!1,te=new Pt,J=null,de=new Pt(0,0,0,0);return{setMask:function(le){J!==le&&!L&&(n.colorMask(le,le,le,le),J=le)},setLocked:function(le){L=le},setClear:function(le,he,Re,Ze,oe){oe===!0&&(le*=Ze,he*=Ze,Re*=Ze),te.set(le,he,Re,Ze),de.equals(te)===!1&&(n.clearColor(le,he,Re,Ze),de.copy(te))},reset:function(){L=!1,J=null,de.set(-1,0,0,0)}}}function i(){let L=!1,te=!1,J=null,de=null,le=null;return{setReversed:function(he){if(te!==he){let Re=e.get("EXT_clip_control");he?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),te=he;let Ze=le;le=null,this.setClear(Ze)}},getReversed:function(){return te},setTest:function(he){he?ve(n.DEPTH_TEST):Xe(n.DEPTH_TEST)},setMask:function(he){J!==he&&!L&&(n.depthMask(he),J=he)},setFunc:function(he){if(te&&(he=Af[he]),de!==he){switch(he){case Ao:n.depthFunc(n.NEVER);break;case Co:n.depthFunc(n.ALWAYS);break;case Ro:n.depthFunc(n.LESS);break;case ur:n.depthFunc(n.LEQUAL);break;case Po:n.depthFunc(n.EQUAL);break;case Lo:n.depthFunc(n.GEQUAL);break;case Io:n.depthFunc(n.GREATER);break;case Do:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=he}},setLocked:function(he){L=he},setClear:function(he){le!==he&&(le=he,te&&(he=1-he),n.clearDepth(he))},reset:function(){L=!1,J=null,de=null,le=null,te=!1}}}function s(){let L=!1,te=null,J=null,de=null,le=null,he=null,Re=null,Ze=null,oe=null;return{setTest:function(Le){L||(Le?ve(n.STENCIL_TEST):Xe(n.STENCIL_TEST))},setMask:function(Le){te!==Le&&!L&&(n.stencilMask(Le),te=Le)},setFunc:function(Le,Ye,_e){(J!==Le||de!==Ye||le!==_e)&&(n.stencilFunc(Le,Ye,_e),J=Le,de=Ye,le=_e)},setOp:function(Le,Ye,_e){(he!==Le||Re!==Ye||Ze!==_e)&&(n.stencilOp(Le,Ye,_e),he=Le,Re=Ye,Ze=_e)},setLocked:function(Le){L=Le},setClear:function(Le){oe!==Le&&(n.clearStencil(Le),oe=Le)},reset:function(){L=!1,te=null,J=null,de=null,le=null,he=null,Re=null,Ze=null,oe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},m={},d={},h=new WeakMap,f=[],x=null,p=!1,g=null,y=null,w=null,M=null,R=null,E=null,_=null,T=new We(0,0,0),z=0,I=!1,B=null,H=null,k=null,P=null,$=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,re=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=re>=1):Y.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=re>=2);let ne=null,se={},Ee=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),K=new Pt().fromArray(Ee),xe=new Pt().fromArray(Ge);function Se(L,te,J,de){let le=new Uint8Array(4),he=n.createTexture();n.bindTexture(L,he),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<J;Re++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(te+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return he}let De={};De[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(ur),vn(!1),It(th),ve(n.CULL_FACE),tn(Fs);function ve(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Xe(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Ot(L,te){return d[L]!==te?(n.bindFramebuffer(L,te),d[L]=te,L===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=te),L===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Oe(L,te){let J=f,de=!1;if(L){J=h.get(te),J===void 0&&(J=[],h.set(te,J));let le=L.textures;if(J.length!==le.length||J[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Re=le.length;he<Re;he++)J[he]=n.COLOR_ATTACHMENT0+he;J.length=le.length,de=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,de=!0);de&&n.drawBuffers(J)}function _t(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let Mt={[Os]:n.FUNC_ADD,[Yd]:n.FUNC_SUBTRACT,[Zd]:n.FUNC_REVERSE_SUBTRACT};Mt[jd]=n.MIN,Mt[Kd]=n.MAX;let et={[Jd]:n.ZERO,[Qd]:n.ONE,[ef]:n.SRC_COLOR,[sh]:n.SRC_ALPHA,[of]:n.SRC_ALPHA_SATURATE,[rf]:n.DST_COLOR,[nf]:n.DST_ALPHA,[tf]:n.ONE_MINUS_SRC_COLOR,[rh]:n.ONE_MINUS_SRC_ALPHA,[af]:n.ONE_MINUS_DST_COLOR,[sf]:n.ONE_MINUS_DST_ALPHA,[lf]:n.CONSTANT_COLOR,[cf]:n.ONE_MINUS_CONSTANT_COLOR,[hf]:n.CONSTANT_ALPHA,[uf]:n.ONE_MINUS_CONSTANT_ALPHA};function tn(L,te,J,de,le,he,Re,Ze,oe,Le){if(L===Fs){p===!0&&(Xe(n.BLEND),p=!1);return}if(p===!1&&(ve(n.BLEND),p=!0),L!==Xd){if(L!==g||Le!==I){if((y!==Os||R!==Os)&&(n.blendEquation(n.FUNC_ADD),y=Os,R=Os),Le)switch(L){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wt:n.blendFunc(n.ONE,n.ONE);break;case nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ih:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ke("WebGLState: Invalid blending: ",L);break}else switch(L){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wt:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nh:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",L);break}w=null,M=null,E=null,_=null,T.set(0,0,0),z=0,g=L,I=Le}return}le=le||te,he=he||J,Re=Re||de,(te!==y||le!==R)&&(n.blendEquationSeparate(Mt[te],Mt[le]),y=te,R=le),(J!==w||de!==M||he!==E||Re!==_)&&(n.blendFuncSeparate(et[J],et[de],et[he],et[Re]),w=J,M=de,E=he,_=Re),(Ze.equals(T)===!1||oe!==z)&&(n.blendColor(Ze.r,Ze.g,Ze.b,oe),T.copy(Ze),z=oe),g=L,I=!1}function zt(L,te){L.side===vt?Xe(n.CULL_FACE):ve(n.CULL_FACE);let J=L.side===gn;te&&(J=!J),vn(J),L.blending===Ar&&L.transparent===!1?tn(Fs):tn(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let de=L.stencilWrite;o.setTest(de),de&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),jt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function vn(L){B!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),B=L)}function It(L){L!==Wd?(ve(n.CULL_FACE),L!==H&&(L===th?n.cullFace(n.BACK):L===$d?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xe(n.CULL_FACE),H=L}function gi(L){L!==k&&(X&&n.lineWidth(L),k=L)}function jt(L,te,J){L?(ve(n.POLYGON_OFFSET_FILL),(P!==te||$!==J)&&(P=te,$=J,a.getReversed()&&(te=-te,J=-J),n.polygonOffset(te,J))):Xe(n.POLYGON_OFFSET_FILL)}function Fn(L){L?ve(n.SCISSOR_TEST):Xe(n.SCISSOR_TEST)}function On(L){L===void 0&&(L=n.TEXTURE0+j-1),ne!==L&&(n.activeTexture(L),ne=L)}function Bn(L,te,J){J===void 0&&(ne===null?J=n.TEXTURE0+j-1:J=ne);let de=se[J];de===void 0&&(de={type:void 0,texture:void 0},se[J]=de),(de.type!==L||de.texture!==te)&&(ne!==J&&(n.activeTexture(J),ne=J),n.bindTexture(L,te||De[L]),de.type=L,de.texture=te)}function O(){let L=se[ne];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function kn(){try{n.compressedTexImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function Ct(){try{n.compressedTexImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function Rt(){try{n.texSubImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function ge(){try{n.texSubImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function Ve(){try{n.texStorage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function A(){try{n.texStorage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function v(){try{n.texImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function V(){try{n.texImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function ae(L){return m[L]!==void 0?m[L]:n.getParameter(L)}function ie(L,te){m[L]!==te&&(n.pixelStorei(L,te),m[L]=te)}function ce(L){K.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function pe(L){xe.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),xe.copy(L))}function Q(L,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let de=J.get(L);de===void 0&&(de=n.getUniformBlockIndex(te,L.name),n.uniformBlockBinding(te,de,de),J.set(L,de))}function ee(L,te,J){let le=c.get(te).get(L);l[le]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,J),l[le]=J)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},m={},ne=null,se={},d={},l={},h=new WeakMap,f=[],x=null,p=!1,g=null,y=null,w=null,M=null,R=null,E=null,_=null,T=new We(0,0,0),z=0,I=!1,B=null,H=null,k=null,P=null,$=null,K.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Xe,bindFramebuffer:Ot,drawBuffers:Oe,useProgram:_t,setBlending:tn,setMaterial:zt,setFlipSided:vn,setCullFace:It,setLineWidth:gi,setPolygonOffset:jt,setScissorTest:Fn,activeTexture:On,bindTexture:Bn,unbindTexture:O,compressedTexImage2D:kn,compressedTexImage3D:Ct,texImage2D:v,texImage3D:V,pixelStorei:ie,getParameter:ae,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:Ve,texStorage3D:A,texSubImage2D:Rt,texSubImage3D:ge,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Ne,scissor:ce,viewport:pe,reset:ue}}function qv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,u=new WeakMap,m=new Set,d,h=new WeakMap,f=new Set,x=new FinalizationRegistry(A=>f.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return p?new OffscreenCanvas(A,v):na("canvas")}function y(A,v,V){let ae=1,ie=Ve(A);if((ie.width>V||ie.height>V)&&(ae=V/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ce=Math.floor(ae*ie.width),pe=Math.floor(ae*ie.height);d===void 0&&(d=g(ce,pe));let Q=v?g(ce,pe):d;return Q.width=ce,Q.height=pe,Q.getContext("2d").drawImage(A,0,0,ce,pe),Ue("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ce+"x"+pe+")."),Q}else return"data"in A&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function w(A){return A.generateMipmaps}function M(A){n.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(A,v,V,ae,ie,ce=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pe;ae&&(pe=e.get("EXT_texture_norm16"),pe||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8),V===n.UNSIGNED_SHORT&&pe&&(Q=pe.R16_EXT),V===n.SHORT&&pe&&(Q=pe.R16_SNORM_EXT)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),v===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8),V===n.UNSIGNED_SHORT&&pe&&(Q=pe.RG16_EXT),V===n.SHORT&&pe&&(Q=pe.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),v===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),v===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),v===n.RGB&&(V===n.UNSIGNED_SHORT&&pe&&(Q=pe.RGB16_EXT),V===n.SHORT&&pe&&(Q=pe.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),v===n.RGBA){let ee=ce?ta:it.getTransfer(ie);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=ee===mt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&pe&&(Q=pe.RGBA16_EXT),V===n.SHORT&&pe&&(Q=pe.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(A,v){let V;return A?v===null||v===ii||v===ks?V=n.DEPTH24_STENCIL8:v===Wn?V=n.DEPTH32F_STENCIL8:v===Rr&&(V=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ii||v===ks?V=n.DEPTH_COMPONENT24:v===Wn?V=n.DEPTH_COMPONENT32F:v===Rr&&(V=n.DEPTH_COMPONENT16),V}function T(A,v){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==en&&A.minFilter!==pn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function z(A){let v=new WeakRef(A);i.get(A).__ref=v,f.add(v),x.register(A,v,v)}function I(A){let v=i.get(A).__ref;v!==void 0&&(f.delete(v),x.unregister(v))}function B(A){k(A.target)}function H(A){P(A.target)}function k(A){A.removeEventListener("dispose",B),I(A),j(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&m.delete(A)}function P(A){A.removeEventListener("dispose",H),I(A),re(A)}function $(){for(let A of f){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):k(v))}f.clear(),m.clear()}function j(A){let v=i.get(A);if(v.__webglInit===void 0)return;let V=A.source,ae=h.get(V);if(ae){let ie=ae[v.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&X(A),Object.keys(ae).length===0&&h.delete(V)}i.remove(A)}function X(A){let v=i.get(A);n.deleteTexture(v.__webglTexture);let V=A.source,ae=h.get(V);delete ae[v.__cacheKey],a.memory.textures--}function re(A){let v=i.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&k(V),A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(v.__webglFramebuffer[ie]))for(let ce=0;ce<v.__webglFramebuffer[ie].length;ce++)n.deleteFramebuffer(v.__webglFramebuffer[ie][ce]);else n.deleteFramebuffer(v.__webglFramebuffer[ie]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ie])}else{if(Array.isArray(v.__webglFramebuffer))for(let ie=0;ie<v.__webglFramebuffer.length;ie++)n.deleteFramebuffer(v.__webglFramebuffer[ie]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ie=0;ie<v.__webglColorRenderbuffer.length;ie++)v.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ie]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ae=A.textures;for(let ie=0,ce=ae.length;ie<ce;ie++){let pe=i.get(ae[ie]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(ae[ie])}i.remove(A)}let Y=0;function ne(){Y=0}function se(){return Y}function Ee(A){Y=A}function Ge(){let A=Y;return A>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function K(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function xe(A,v){let V=i.get(A);if(A.isVideoTexture&&Gt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let ae=A.image;if(ae===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(V,A,v);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function Se(A,v){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){zt(V,A,v);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function De(A,v){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){zt(V,A,v);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function ve(A,v){let V=i.get(A);if(A.version>0&&V.__version!==A.version){vn(V,A,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}let Xe={[No]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[Uo]:n.MIRRORED_REPEAT},Ot={[en]:n.NEAREST,[pf]:n.NEAREST_MIPMAP_NEAREST,[ba]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[ol]:n.LINEAR_MIPMAP_NEAREST,[Vi]:n.LINEAR_MIPMAP_LINEAR},Oe={[_f]:n.NEVER,[Sh]:n.ALWAYS,[yf]:n.LESS,[bh]:n.LEQUAL,[vf]:n.EQUAL,[Mh]:n.GEQUAL,[bf]:n.GREATER,[Mf]:n.NOTEQUAL};function _t(A,v){if(v.type===Wn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===pn||v.magFilter===ol||v.magFilter===ba||v.magFilter===Vi||v.minFilter===pn||v.minFilter===ol||v.minFilter===ba||v.minFilter===Vi)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Xe[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Xe[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Xe[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Ot[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Ot[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Oe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===en||v.minFilter!==ba&&v.minFilter!==Vi||v.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Mt(A,v){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",B),z(v));let ae=v.source,ie=h.get(ae);ie===void 0&&(ie={},h.set(ae,ie));let ce=K(v);if(ce!==A.__cacheKey){ie[ce]===void 0&&(ie[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ie[ce].usedTimes++;let pe=ie[A.__cacheKey];pe!==void 0&&(ie[A.__cacheKey].usedTimes--,pe.usedTimes===0&&X(v)),A.__cacheKey=ce,A.__webglTexture=ie[ce].texture}return V}function et(A,v,V){return Math.floor(Math.floor(A/V)/v)}function tn(A,v,V,ae){let ce=A.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,V,ae,v.data);else{ce.sort((L,te)=>L.start-te.start);let pe=0;for(let L=1;L<ce.length;L++){let te=ce[pe],J=ce[L],de=te.start+te.count,le=et(J.start,v.width,4),he=et(te.start,v.width,4);J.start<=de+1&&le===he&&et(J.start+J.count-1,v.width,4)===le?te.count=Math.max(te.count,J.start+J.count-te.start):(++pe,ce[pe]=J)}ce.length=pe+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let L=0,te=ce.length;L<te;L++){let J=ce[L],de=Math.floor(J.start/4),le=Math.ceil(J.count/4),he=de%v.width,Re=Math.floor(de/v.width),Ze=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,he,Re,Ze,oe,V,ae,v.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function zt(A,v,V){let ae=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=n.TEXTURE_3D);let ie=Mt(A,v),ce=v.source;t.bindTexture(ae,A.__webglTexture,n.TEXTURE0+V);let pe=i.get(ce);if(ce.version!==pe.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let oe=it.getPrimaries(it.workingColorSpace),Le=v.colorSpace===$i?null:it.getPrimaries(v.colorSpace),Ye=v.colorSpace===$i||oe===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let ee=y(v.image,!1,s.maxTextureSize);ee=Ne(v,ee);let ue=r.convert(v.format,v.colorSpace),L=r.convert(v.type),te=E(v.internalFormat,ue,L,v.normalized,v.colorSpace,v.isVideoTexture);_t(ae,v);let J,de=v.mipmaps,le=v.isVideoTexture!==!0,he=pe.__version===void 0||ie===!0,Re=ce.dataReady,Ze=T(v,ee);if(v.isDepthTexture)te=_(v.format===Wi,v.type),he&&(le?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,ue,L,null));else if(v.isDataTexture)if(de.length>0){le&&he&&t.texStorage2D(n.TEXTURE_2D,Ze,te,de[0].width,de[0].height);for(let oe=0,Le=de.length;oe<Le;oe++)J=de[oe],le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,L,J.data):t.texImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,ue,L,J.data);v.generateMipmaps=!1}else le?(he&&t.texStorage2D(n.TEXTURE_2D,Ze,te,ee.width,ee.height),Re&&tn(v,ee,ue,L)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,ue,L,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){le&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,te,de[0].width,de[0].height,ee.depth);for(let oe=0,Le=de.length;oe<Le;oe++)if(J=de[oe],v.format!==ri)if(ue!==null)if(le){if(Re)if(v.layerUpdates.size>0){let Ye=Ih(J.width,J.height,v.format,v.type);for(let _e of v.layerUpdates){let yt=J.data.subarray(_e*Ye/J.data.BYTES_PER_ELEMENT,(_e+1)*Ye/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,_e,J.width,J.height,1,ue,yt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,ue,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,te,J.width,J.height,ee.depth,0,J.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,ue,L,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,te,J.width,J.height,ee.depth,0,ue,L,J.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{le&&he&&t.texStorage2D(n.TEXTURE_2D,Ze,te,de[0].width,de[0].height);for(let oe=0,Le=de.length;oe<Le;oe++)J=de[oe],v.format!==ri?ue!==null?le?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,J.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,J.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,L,J.data):t.texImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,ue,L,J.data)}else if(v.isDataArrayTexture)if(le){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,te,ee.width,ee.height,ee.depth),Re)if(v.layerUpdates.size>0){let oe=Ih(ee.width,ee.height,v.format,v.type);for(let Le of v.layerUpdates){let Ye=ee.data.subarray(Le*oe/ee.data.BYTES_PER_ELEMENT,(Le+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Le,ee.width,ee.height,1,ue,L,Ye)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,L,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,ue,L,ee.data);else if(v.isData3DTexture)le?(he&&t.texStorage3D(n.TEXTURE_3D,Ze,te,ee.width,ee.height,ee.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,L,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,ue,L,ee.data);else if(v.isFramebufferTexture){if(he)if(le)t.texStorage2D(n.TEXTURE_2D,Ze,te,ee.width,ee.height);else{let oe=ee.width,Le=ee.height;for(let Ye=0;Ye<Ze;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,te,oe,Le,0,ue,L,null),oe>>=1,Le>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),ee.parentNode!==oe){oe.appendChild(ee),m.add(v),oe.onpaint=Le=>{let Ye=Le.changedElements;for(let _e of m)Ye.includes(_e.image)&&(_e.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let Ye=n.RGBA,_e=n.RGBA,yt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ye,_e,yt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(le&&he){let oe=Ve(de[0]);t.texStorage2D(n.TEXTURE_2D,Ze,te,oe.width,oe.height)}for(let oe=0,Le=de.length;oe<Le;oe++)J=de[oe],le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue,L,J):t.texImage2D(n.TEXTURE_2D,oe,te,ue,L,J);v.generateMipmaps=!1}else if(le){if(he){let oe=Ve(ee);t.texStorage2D(n.TEXTURE_2D,Ze,te,oe.width,oe.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,L,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,ue,L,ee);w(v)&&v.mipmapsAutoUpdate===!0&&M(ae),pe.__version=ce.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function vn(A,v,V){if(v.image.length!==6)return;let ae=Mt(A,v),ie=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);let ce=i.get(ie);if(ie.version!==ce.__version||ae===!0){t.activeTexture(n.TEXTURE0+V);let pe=it.getPrimaries(it.workingColorSpace),Q=v.colorSpace===$i?null:it.getPrimaries(v.colorSpace),ee=v.colorSpace===$i||pe===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ue=v.isCompressedTexture||v.image[0].isCompressedTexture,L=v.image[0]&&v.image[0].isDataTexture,te=[];for(let _e=0;_e<6;_e++)!ue&&!L?te[_e]=y(v.image[_e],!0,s.maxCubemapSize):te[_e]=L?v.image[_e].image:v.image[_e],te[_e]=Ne(v,te[_e]);let J=te[0],de=r.convert(v.format,v.colorSpace),le=r.convert(v.type),he=E(v.internalFormat,de,le,v.normalized,v.colorSpace),Re=v.isVideoTexture!==!0,Ze=ce.__version===void 0||ae===!0,oe=ie.dataReady,Le=T(v,J);_t(n.TEXTURE_CUBE_MAP,v);let Ye;if(v.isDepthTexture){if(he=_(v.format===Wi,v.type),Ze)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,J.width,J.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,J.width,J.height,0,de,le,null)}else if(ue){Re&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,he,J.width,J.height);for(let _e=0;_e<6;_e++){Ye=te[_e].mipmaps;for(let yt=0;yt<Ye.length;yt++){let Kt=Ye[yt];v.format!==ri?de!==null?Re?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt,0,0,Kt.width,Kt.height,de,Kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt,he,Kt.width,Kt.height,0,Kt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt,0,0,Kt.width,Kt.height,de,le,Kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt,he,Kt.width,Kt.height,0,de,le,Kt.data)}}}else{if(Ye=v.mipmaps,Re&&Ze){Ye.length>0&&Le++;let _e=Ve(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,he,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(L){Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,te[_e].width,te[_e].height,de,le,te[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,te[_e].width,te[_e].height,0,de,le,te[_e].data);for(let yt=0;yt<Ye.length;yt++){let es=Ye[yt].image[_e].image;Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt+1,0,0,es.width,es.height,de,le,es.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt+1,he,es.width,es.height,0,de,le,es.data)}}else{Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,de,le,te[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,de,le,te[_e]);for(let yt=0;yt<Ye.length;yt++){let Kt=Ye[yt];Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt+1,0,0,de,le,Kt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,yt+1,he,de,le,Kt.image[_e])}}}w(v)&&v.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ce.__version=ie.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function It(A,v,V,ae,ie,ce){let pe=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),ee=E(V.internalFormat,pe,Q,V.normalized,V.colorSpace),ue=i.get(v),L=i.get(V);if(L.__renderTarget=v,!ue.__hasExternalTextures){let te=Math.max(1,v.width>>ce),J=Math.max(1,v.height>>ce);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ce,ee,te,J,v.depth,0,pe,Q,null):t.texImage2D(ie,ce,ee,te,J,0,pe,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ie,L.__webglTexture,0,Rt(v)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ie,L.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function gi(A,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){let ae=v.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,ce=_(v.stencilBuffer,ie),pe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(v),ce,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(v),ce,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ce,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,A)}else{let ae=v.textures;for(let ie=0;ie<ae.length;ie++){let ce=ae[ie],pe=r.convert(ce.format,ce.colorSpace),Q=r.convert(ce.type),ee=E(ce.internalFormat,pe,Q,ce.normalized,ce.colorSpace);ge(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(v),ee,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(v),ee,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ee,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function jt(A,v,V){let ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(v.depthTexture);ie.__renderTarget=v;let ce=ae?v.depthTexture.image[0]:v.depthTexture.image;(!ie.__webglTexture||ce.width!==v.width||ce.height!==v.height)&&(ce.width=v.width,ce.height=v.height,v.depthTexture.needsUpdate=!0),ae?ve(v.depthTexture,0):xe(v.depthTexture,0);let pe=ie.__webglTexture,Q=Rt(v),ee=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ue=v.depthTexture.format===Wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Bi)ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ee,pe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ee,pe,0);else if(v.depthTexture.format===Wi)ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ee,pe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ee,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fn(A){let v=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let ae=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let ie=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),v.__depthDisposeCallback=ie}v.__boundDepthTexture=ae}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let ae=0;ae<6;ae++)jt(v.__webglFramebuffer[ae],A,ae);else A.texture.mipmaps.length>0?jt(v.__webglFramebuffer[0],A,0):jt(v.__webglFramebuffer,A,0);else if(V){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=n.createRenderbuffer(),gi(v.__webglDepthbuffer[ae],A,!1);else{let ie=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=v.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ce)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),gi(v.__webglDepthbuffer,A,!1);else{let ie=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function On(A,v,V){let ae=i.get(A);v!==void 0&&It(ae.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Fn(A)}function Bn(A){let v=A.texture,V=i.get(A),ae=i.get(v);A.addEventListener("dispose",H),z(A);let ie=A.textures,ce=A.isWebGLCubeRenderTarget===!0,pe=ie.length>1;if(pe||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=v.version,a.memory.textures++),ce){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let ee=0;ee<v.mipmaps.length;ee++)V.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else V.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)V.__webglFramebuffer[Q]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(pe)for(let Q=0,ee=ie.length;Q<ee;Q++){let ue=i.get(ie[Q]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ge(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];V.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let ue=r.convert(ee.format,ee.colorSpace),L=r.convert(ee.type),te=E(ee.internalFormat,ue,L,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),J=Rt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,te,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),gi(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),_t(n.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)It(V.__webglFramebuffer[Q][ee],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else It(V.__webglFramebuffer[Q],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(v)?M(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Q=0,ee=ie.length;Q<ee;Q++){let ue=ie[Q],L=i.get(ue),te=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(te=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,L.__webglTexture),_t(te,ue),It(V.__webglFramebuffer,A,ue,n.COLOR_ATTACHMENT0+Q,te,0),w(ue)&&M(te)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,ae.__webglTexture),_t(Q,v),v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)It(V.__webglFramebuffer[ee],A,v,n.COLOR_ATTACHMENT0,Q,ee);else It(V.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,Q,0);w(v)?M(Q):v.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Fn(A)}function O(A){let v=A.textures;for(let V=0,ae=v.length;V<ae;V++){let ie=v[V];if(w(ie)&&ie.mipmapsAutoUpdate===!0){let ce=R(A),pe=i.get(ie).__webglTexture;t.bindTexture(ce,pe),M(ce),t.unbindTexture()}}}let kn=[];function Ct(A){if(A.samples>0){if(ge(A)===!1){let v=A.textures,V=A.width,ae=A.height,ie=n.COLOR_BUFFER_BIT,ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(A),Q=v.length>1;if(Q)for(let ue=0;ue<v.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<v.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let L=i.get(v[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,V,ae,0,0,V,ae,ie,n.NEAREST),l===!0&&(kn.length=0,kn.push(n.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&kn.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ue=0;ue<v.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let L=i.get(v[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Rt(A){return Math.min(s.maxSamples,A.samples)}function ge(A){let v=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Gt(A){let v=a.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function Ne(A,v){let V=A.colorSpace,ae=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==ea&&V!==$i&&(it.getTransfer(V)===mt?(ae!==ri||ie!==bn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",V)),v}function Ve(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=ne,this.getTextureUnits=se,this.setTextureUnits=Ee,this.setTexture2D=xe,this.setTexture2DArray=Se,this.setTexture3D=De,this.setTextureCube=ve,this.rebindTextures=On,this.setupRenderTarget=Bn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Fn,this.setupFrameBufferTexture=It,this.useMultisampledRTT=ge,this.dispose=$}function Xv(n,e){function t(i,s=$i){let r,a=it.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_h)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mh)return n.BYTE;if(i===gh)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===ll)return n.INT;if(i===ii)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===si)return n.HALF_FLOAT;if(i===yh)return n.ALPHA;if(i===vh)return n.RGB;if(i===ri)return n.RGBA;if(i===Bi)return n.DEPTH_COMPONENT;if(i===Wi)return n.DEPTH_STENCIL;if(i===ul)return n.RED;if(i===dl)return n.RED_INTEGER;if(i===xs)return n.RG;if(i===fl)return n.RG_INTEGER;if(i===pl)return n.RGBA_INTEGER;if(i===Ma||i===Sa||i===wa||i===Ta)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ml||i===gl||i===xl||i===_l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yl||i===vl||i===bl||i===Ml||i===Sl||i===Ea||i===wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yl||i===vl)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ml)return r.COMPRESSED_R11_EAC;if(i===Sl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ea)return r.COMPRESSED_RG11_EAC;if(i===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Tl||i===El||i===Al||i===Cl||i===Rl||i===Pl||i===Ll||i===Il||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===El)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Al)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ll)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Il)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ol)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kl||i===zl||i===Gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===kl)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hl||i===Vl||i===Aa||i===Wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bi({vertexShader:Yv,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends ti{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,m=null,d=null,h=null,f=null,x=typeof XRWebGLBinding<"u",p=new qh,g={},y=t.getContextAttributes(),w=null,M=null,R=[],E=[],_=new Ce,T=null,z=null,I=new cn;I.viewport=new Pt;let B=new cn;B.viewport=new Pt;let H=[I,B],k=new il,P=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let xe=R[K];return xe===void 0&&(xe=new xr,R[K]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(K){let xe=R[K];return xe===void 0&&(xe=new xr,R[K]=xe),xe.getGripSpace()},this.getHand=function(K){let xe=R[K];return xe===void 0&&(xe=new xr,R[K]=xe),xe.getHandSpace()};function j(K){let xe=E.indexOf(K.inputSource);if(xe===-1)return;let Se=R[xe];Se!==void 0&&(Se.update(K.inputSource,K.frame,c||a),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",re);for(let K=0;K<R.length;K++){let xe=E[K];xe!==null&&(E[K]=null,R[K].disconnect(xe))}P=null,$=null,p.reset();for(let K in g)delete g[K];if(e.setRenderTarget(w),h=null,d=null,m=null,s=null,M=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),z!==null){let K=z.camera;K.fov=z.fov,K.zoom=z.zoom,K.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",X),s.addEventListener("inputsourceschange",re),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,De=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=y.stencil?Wi:Bi,De=y.stencil?ks:ii);let Xe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(Xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Rn(d.textureWidth,d.textureHeight,{format:ri,type:bn,depthTexture:new Gi(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Rn(h.framebufferWidth,h.framebufferHeight,{format:ri,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function re(K){for(let xe=0;xe<K.removed.length;xe++){let Se=K.removed[xe],De=E.indexOf(Se);De>=0&&(E[De]=null,R[De].disconnect(Se))}for(let xe=0;xe<K.added.length;xe++){let Se=K.added[xe],De=E.indexOf(Se);if(De===-1){for(let Xe=0;Xe<R.length;Xe++)if(Xe>=E.length){E.push(Se),De=Xe;break}else if(E[Xe]===null){E[Xe]=Se,De=Xe;break}if(De===-1)break}let ve=R[De];ve&&ve.connect(Se)}}function Y(K,xe){xe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(xe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let xe=K.near,Se=K.far;p.texture!==null&&(p.depthNear>0&&(xe=p.depthNear),p.depthFar>0&&(Se=p.depthFar)),k.near=B.near=I.near=xe,k.far=B.far=I.far=Se,(P!==k.near||$!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),P=k.near,$=k.far),k.layers.mask=K.layers.mask|6,I.layers.mask=k.layers.mask&-5,B.layers.mask=k.layers.mask&-3;let De=K.parent,ve=k.cameras;Y(k,De);for(let Xe=0;Xe<ve.length;Xe++)Y(ve[Xe],De);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),z===null&&K.isPerspectiveCamera&&(z={camera:K,fov:K.fov,zoom:K.zoom}),ne(K,k,De)};function ne(K,xe,Se){Se===null?K.matrix.copy(xe.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(xe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(xe.projectionMatrix),K.projectionMatrixInverse.copy(xe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=pr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(K){return g[K]};let se=null;function Ee(K,xe){if(u=xe.getViewerPose(c||a),f=xe,u!==null){let Se=u.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let De=!1;Se.length!==k.cameras.length&&(k.cameras.length=0,De=!0);for(let Oe=0;Oe<Se.length;Oe++){let _t=Se[Oe],Mt=null;if(h!==null)Mt=h.getViewport(_t);else{let tn=m.getViewSubImage(d,_t);Mt=tn.viewport,Oe===0&&(e.setRenderTargetTextures(M,tn.colorTexture,tn.depthStencilTexture),e.setRenderTarget(M))}let et=H[Oe];et===void 0&&(et=new cn,et.layers.enable(Oe),et.viewport=new Pt,H[Oe]=et),et.matrix.fromArray(_t.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(_t.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Oe===0&&(k.matrix.copy(et.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),De===!0&&k.cameras.push(et)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){m=i.getBinding();let Oe=m.getDepthInformation(Se[0]);Oe&&Oe.isValid&&Oe.texture&&p.init(Oe,s.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),m=i.getBinding();for(let Oe=0;Oe<Se.length;Oe++){let _t=Se[Oe].camera;if(_t){let Mt=g[_t];Mt||(Mt=new fa,g[_t]=Mt);let et=m.getCameraImage(_t);Mt.sourceTexture=et}}}}for(let Se=0;Se<R.length;Se++){let De=E[Se],ve=R[Se];De!==null&&ve!==void 0&&ve.update(De,xe,c||a)}se&&se(K,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),f=null}let Ge=new tp;Ge.setAnimationLoop(Ee),this.setAnimationLoop=function(K){se=K},this.dispose=function(){}}},jv=new gt,up=new He;up.set(-1,0,0,0,1,0,0,0,1);function Kv(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Rh(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),m(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&h(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),f(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===gn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===gn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),w=y.envMap,M=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(jv.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(up),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=w*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function m(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function h(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Jv(n,e,t,i){let s={},r={};function a(y,w){let M=w.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,w){let M=s[y.id];M===void 0&&(f(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",p));let R=w.program;i.updateUBOMapping(y,R);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let w=n.createBuffer(),M=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],M=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let E=0,_=M.length;E<_;E++){let T=M[E];if(Array.isArray(T))for(let z=0,I=T.length;z<I;z++)u(T[z],E,z,R);else u(T,E,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,w,M,R){if(d(y,w,M,R)===!0){let E=y.__offset,_=y.value;if(Array.isArray(_)){let T=0;for(let z=0;z<_.length;z++){let I=_[z],B=x(I,!0);m(I,y.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else m(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,y.__data)}}function m(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function d(y,w,M,R){let E=y.value,_=w+"_"+M;if(Array.isArray(E)){R[_]===void 0&&(R[_]=[]);let T=R[_],z=!1;for(let I=0;I<E.length;I++)h(E[I],T,I)===!0&&(z=!0);return z}return h(E,R,_)}function h(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let R=w[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function f(y){let w=y.uniforms,M=0,R=16;for(let _=0,T=w.length;_<T;_++){let z=Array.isArray(w[_])?w[_]:[w[_]];for(let I=0,B=z.length;I<B;I++){let H=z[I],k=Array.isArray(H.value)?H.value:[H.value],P=Array.isArray(w[_])||Array.isArray(H.value),$=M;for(let X=0,re=k.length;X<re;X++){let Y=k[X],ne=x(Y,P),se=M%R,Ee=se%ne.boundary,Ge=se+Ee;M+=Ee,Ge!==0&&R-Ge<ne.storage&&(M+=R-Ge),X===0&&($=M),M+=ne.storage}let j=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new j((M-$)/Float32Array.BYTES_PER_ELEMENT),H.__offset=$}}let E=M%R;return E>0&&(M+=R-E),y.__size=M,y.__cache={},this}function x(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let w=y.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function eb(){return Si===null&&(Si=new oa(Qv,16,16,xs,si),Si.name="DFG_LUT",Si.minFilter=pn,Si.magFilter=pn,Si.wrapS=_i,Si.wrapT=_i,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var La=class{constructor(e={}){let{canvas:t=wf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:h=bn}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=h,p=new Set([pl,fl,dl]),g=new Set([bn,ii,Rr,ks,cl,hl]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,E=null,_=[],T=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,B=!1,H=null,k=null,P=null,$=null;this._outputColorSpace=Ht;let j=0,X=0,re=null,Y=-1,ne=null,se=new Pt,Ee=new Pt,Ge=null,K=new We(0),xe=0,Se=t.width,De=t.height,ve=1,Xe=null,Ot=null,Oe=new Pt(0,0,Se,De),_t=new Pt(0,0,Se,De),Mt=!1,et=new cs,tn=new zo,zt=!1,vn=!1,It=new gt,gi=new U,jt=new Pt,Fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},On=!1;function Bn(){return re===null?ve:1}let O=i;function kn(b,D){return t.getContext(b,D)}let Ct,Rt,ge,Gt,Ne,Ve,A,v,V,ae,ie,ce,pe,Q,ee,ue,L,te,J,de,le,he,Re;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",_e,!1),O===null){let D="webgl2";if(O=kn(D,b),O===null)throw kn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(b){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ke("WebGLRenderer: "+b.message),b}function Ze(){Ct=new uy(O),Ct.init(),le=new Xv(O,Ct),Rt=new ey(O,Ct,e,le),ge=new $v(O,Ct),Rt.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),k=O.createFramebuffer(),P=O.createFramebuffer(),$=O.createFramebuffer(),Gt=new py(O),Ne=new Lv,Ve=new qv(O,Ct,ge,Ne,Rt,le,Gt),A=new hy(I),v=new g0(O),he=new J_(O,v),V=new dy(O,v,Gt,he),ae=new gy(O,V,v,he,Gt),te=new my(O,Rt,Ve),ee=new ty(Ne),ie=new Pv(I,A,Ct,Rt,he,ee),ce=new Kv(I,Ne),pe=new Dv,Q=new kv(Ct),L=new K_(I,A,ge,ae,f,l),ue=new Wv(I,ae,Rt),Re=new Jv(O,Gt,Rt,ge),J=new Q_(O,Ct,Gt),de=new fy(O,Ct,Gt),Gt.programs=ie.programs,I.capabilities=Rt,I.extensions=Ct,I.properties=Ne,I.renderLists=pe,I.shadowMap=ue,I.state=ge,I.info=Gt}x!==bn&&(z=new _y(x,t.width,t.height,o,s,r));let oe=new Xh(I,O);this.xr=oe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=Ct.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ct.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(b){b!==void 0&&(ve=b,this.setSize(Se,De,!1))},this.getSize=function(b){return b.set(Se,De)},this.setSize=function(b,D,Z=!0){if(oe.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=b,De=D,t.width=Math.floor(b*ve),t.height=Math.floor(D*ve),Z===!0&&(t.style.width=b+"px",t.style.height=D+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(Se*ve,De*ve).floor()},this.setDrawingBufferSize=function(b,D,Z){Se=b,De=D,ve=Z,t.width=Math.floor(b*Z),t.height=Math.floor(D*Z),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(x===bn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(se)},this.getViewport=function(b){return b.copy(Oe)},this.setViewport=function(b,D,Z,G){b.isVector4?Oe.set(b.x,b.y,b.z,b.w):Oe.set(b,D,Z,G),ge.viewport(se.copy(Oe).multiplyScalar(Bn()).round())},this.getScissor=function(b){return b.copy(_t)},this.setScissor=function(b,D,Z,G){b.isVector4?_t.set(b.x,b.y,b.z,b.w):_t.set(b,D,Z,G),ge.scissor(Ee.copy(_t).multiplyScalar(Bn()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(b){ge.setScissorTest(Mt=b)},this.setOpaqueSort=function(b){Xe=b},this.setTransparentSort=function(b){Ot=b},this.getClearColor=function(b){return b.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,Z=!0){let G=0;if(b){let W=!1;if(re!==null){let me=re.texture.format;W=p.has(me)}if(W){let me=re.texture.type,Me=g.has(me),fe=L.getClearColor(),be=L.getClearAlpha(),Ae=fe.r,qe=fe.g,tt=fe.b;Me?(y[0]=Ae,y[1]=qe,y[2]=tt,y[3]=be,O.clearBufferuiv(O.COLOR,0,y)):(w[0]=Ae,w[1]=qe,w[2]=tt,w[3]=be,O.clearBufferiv(O.COLOR,0,w))}else G|=O.COLOR_BUFFER_BIT}D&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),H=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),L.dispose(),pe.dispose(),Q.dispose(),Ve.dispose(),Ne.dispose(),A.dispose(),ae.dispose(),V.dispose(),he.dispose(),Re.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",nd),oe.removeEventListener("sessionend",id),As.stop()};function Le(b){b.preventDefault(),Th("WebGLRenderer: Context Lost."),B=!0}function Ye(){Th("WebGLRenderer: Context Restored."),B=!1;let b=Gt.autoReset,D=ue.enabled,Z=ue.autoUpdate,G=ue.needsUpdate,W=ue.type;Ze(),Gt.autoReset=b,ue.enabled=D,ue.autoUpdate=Z,ue.needsUpdate=G,ue.type=W}function _e(b){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function yt(b){let D=b.target;D.removeEventListener("dispose",yt),Kt(D)}function Kt(b){es(b),Ne.remove(b)}function es(b){let D=Ne.get(b).programs;D!==void 0&&(D.forEach(function(Z){ie.releaseProgram(Z)}),b.isShaderMaterial&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,Z,G,W,me){D===null&&(D=Fn);let Me=W.isMesh&&W.matrixWorld.determinantAffine()<0,fe=gg(b,D,Z,G,W);ge.setMaterial(G,Me);let be=Z.index,Ae=1;if(G.wireframe===!0){if(be=V.getWireframeAttribute(Z),be===void 0)return;Ae=2}let qe=Z.drawRange,tt=Z.attributes.position,we=qe.start*Ae,nt=(qe.start+qe.count)*Ae;me!==null&&(we=Math.max(we,me.start*Ae),nt=Math.min(nt,(me.start+me.count)*Ae)),be!==null?(we=Math.max(we,0),nt=Math.min(nt,be.count)):tt!=null&&(we=Math.max(we,0),nt=Math.min(nt,tt.count));let Bt=nt-we;if(Bt<0||Bt===1/0)return;he.setup(W,G,fe,Z,be);let Et,St=J;if(be!==null&&(Et=v.get(be),St=de,St.setIndex(Et)),W.isMesh)G.wireframe===!0?(ge.setLineWidth(G.wireframeLinewidth*Bn()),St.setMode(O.LINES)):St.setMode(O.TRIANGLES);else if(W.isLine){let rn=G.linewidth;rn===void 0&&(rn=1),ge.setLineWidth(rn*Bn()),W.isLineSegments?St.setMode(O.LINES):W.isLineLoop?St.setMode(O.LINE_LOOP):St.setMode(O.LINE_STRIP)}else W.isPoints?St.setMode(O.POINTS):W.isSprite&&St.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))St.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let rn=W._multiDrawStarts,Te=W._multiDrawCounts,dn=W._multiDrawCount,ft=be?v.get(be).bytesPerElement:1,Cs=Ne.get(G).currentProgram.getUniforms();for(let an=0;an<dn;an++)Cs.setValue(O,"_gl_DrawID",an),St.render(rn[an]/ft,Te[an])}else if(W.isInstancedMesh)St.renderInstances(we,Bt,W.count);else if(Z.isInstancedBufferGeometry){let rn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Te=Math.min(Z.instanceCount,rn);St.renderInstances(we,Bt,Te)}else St.render(we,Bt)};function td(b,D,Z,G){H!==null&&b.isNodeMaterial&&H.setObject(G,b),zt===!0&&ee.setState(b,Z,!1),b.transparent===!0&&b.side===vt&&b.forceSinglePass===!1?(b.side=gn,b.needsUpdate=!0,Hr(b,D,G),b.side=gs,b.needsUpdate=!0,Hr(b,D,G),b.side=vt):Hr(b,D,G)}this.compile=function(b,D,Z=null){Z===null&&(Z=b),H!==null&&H.renderStart(b,D,Z),E=Q.get(Z),E.init(D),T.push(E),Z.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),b!==Z&&b.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),H!==null&&H.updateLights(E.state.lightsArray),vn=this.localClippingEnabled,zt=ee.init(this.clippingPlanes,vn),zt===!0&&ee.setGlobalState(this.clippingPlanes,D),H!==null&&ue.render(E.state.shadowsArray,Z,D);let G=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let me=W.material;if(me)if(Array.isArray(me))for(let Me=0;Me<me.length;Me++){let fe=me[Me];td(fe,Z,D,W),G.add(fe)}else td(me,Z,D,W),G.add(me)}),E=T.pop(),H!==null&&H.renderEnd(),G},this.compileAsync=function(b,D,Z=null){let G=this.compile(b,D,Z);return new Promise(W=>{function me(){if(G.forEach(function(Me){let be=Ne.get(Me).currentProgram;(be===void 0||be.isReady())&&G.delete(Me)}),G.size===0){W(b);return}setTimeout(me,10)}Ct.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Sc=null;function pg(b){Sc&&Sc(b)}function nd(){As.stop()}function id(){As.start()}let As=new tp;As.setAnimationLoop(pg),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(b){Sc=b,oe.setAnimationLoop(b),b===null?As.stop():As.start()},oe.addEventListener("sessionstart",nd),oe.addEventListener("sessionend",id),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;H!==null&&H.renderStart(b,D);let Z=oe.enabled===!0&&oe.isPresenting===!0,G=z!==null&&(re===null||Z)&&z.begin(I,re);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(D),D=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(I,b,D,re),E=Q.get(b,T.length),E.init(D),E.state.textureUnits=Ve.getTextureUnits(),T.push(E),It.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?tn.setFromArrayCamera(D):et.setFromProjectionMatrix(It,Gn,D.reversedDepth),vn=this.localClippingEnabled,zt=ee.init(this.clippingPlanes,vn),R=pe.get(b,_.length),R.init(),_.push(R),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Me=I.xr.getDepthSensingMesh();Me!==null&&wc(Me,D,-1/0,I.sortObjects)}wc(b,D,0,I.sortObjects),R.finish(),H!==null&&H.updateLights(E.state.lightsArray),I.sortObjects===!0&&R.sort(Xe,Ot),On=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,On&&L.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),zt===!0&&ee.beginShadows();let W=E.state.shadowsArray;if(ue.render(W,b,D),zt===!0&&ee.endShadows(),(G&&z.hasRenderPass())===!1){let Me=R.opaque,fe=R.transmissive;if(E.setupLights(),D.isArrayCamera){let be=D.cameras;if(fe.length>0)for(let Ae=0,qe=be.length;Ae<qe;Ae++){let tt=be[Ae];rd(Me,fe,b,tt)}On&&L.render(b);for(let Ae=0,qe=be.length;Ae<qe;Ae++){let tt=be[Ae];sd(R,b,tt,tt.viewport)}}else fe.length>0&&rd(Me,fe,b,D),On&&L.render(b),sd(R,b,D)}re!==null&&X===0&&(Ve.updateMultisampleRenderTarget(re),Ve.updateRenderTargetMipmap(re)),G&&z.end(I),b.isScene===!0&&b.onAfterRender(I,b,D),he.resetDefaultState(),Y=-1,ne=null,T.pop(),T.length>0?(E=T[T.length-1],Ve.setTextureUnits(E.state.textureUnits),zt===!0&&ee.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,H!==null&&H.renderEnd()};function wc(b,D,Z,G){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let Me=D.isArrayCamera?tn:et;if(!b.frustumCulled||b.intersectsFrustum(Me)){G&&jt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(It);let fe=ae.update(b),be=b.material;be.visible&&R.push(b,fe,be,Z,jt.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){let Me=D.isArrayCamera?tn:et;if(!b.frustumCulled||b.intersectsFrustum(Me)){let fe=ae.update(b),be=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),jt.copy(b.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),jt.copy(fe.boundingSphere.center)),jt.applyMatrix4(b.matrixWorld).applyMatrix4(It)),Array.isArray(be)){let Ae=fe.groups;for(let qe=0,tt=Ae.length;qe<tt;qe++){let we=Ae[qe],nt=be[we.materialIndex];nt&&nt.visible&&R.push(b,fe,nt,Z,jt.z,we,D)}}else be.visible&&R.push(b,fe,be,Z,jt.z,null,D)}}}let me=b.children;for(let Me=0,fe=me.length;Me<fe;Me++)wc(me[Me],D,Z,G)}function sd(b,D,Z,G){let{opaque:W,transmissive:me,transparent:Me}=b;E.setupLightsView(Z),zt===!0&&ee.setGlobalState(I.clippingPlanes,Z),G&&ge.viewport(se.copy(G)),W.length>0&&Ka(W,D,Z),me.length>0&&Ka(me,D,Z),Me.length>0&&Ka(Me,D,Z),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function rd(b,D,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let we=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new Rn(1,1,{generateMipmaps:!0,type:we?si:bn,minFilter:Vi,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let me=E.state.transmissionRenderTarget[G.id],Me=G.viewport||se;me.setSize(Me.z*I.transmissionResolutionScale,Me.w*I.transmissionResolutionScale);let fe=I.getRenderTarget(),be=I.getActiveCubeFace(),Ae=I.getActiveMipmapLevel();I.setRenderTarget(me),I.getClearColor(K),xe=I.getClearAlpha(),xe<1&&I.setClearColor(16777215,.5),I.clear(),On&&L.render(Z);let qe=I.toneMapping;I.toneMapping=Mi;let tt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),zt===!0&&ee.setGlobalState(I.clippingPlanes,G),Ka(b,Z,G),Ve.updateMultisampleRenderTarget(me),Ve.updateRenderTargetMipmap(me),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let nt=0,Bt=D.length;nt<Bt;nt++){let Et=D[nt],{object:St,geometry:rn,material:Te,group:dn}=Et;if(Te.side===vt&&St.layers.test(G.layers)){let ft=Te.side;Te.side=gn,Te.needsUpdate=!0,ad(St,Z,G,rn,Te,dn),Te.side=ft,Te.needsUpdate=!0,we=!0}}we===!0&&(Ve.updateMultisampleRenderTarget(me),Ve.updateRenderTargetMipmap(me))}I.setRenderTarget(fe,be,Ae),I.setClearColor(K,xe),tt!==void 0&&(G.viewport=tt),I.toneMapping=qe}function Ka(b,D,Z){let G=D.isScene===!0?D.overrideMaterial:null;for(let W=0,me=b.length;W<me;W++){let Me=b[W],{object:fe,geometry:be,group:Ae}=Me,qe=Me.material;qe.allowOverride===!0&&G!==null&&(qe=G),fe.layers.test(Z.layers)&&ad(fe,D,Z,be,qe,Ae)}}function ad(b,D,Z,G,W,me){H!==null&&W.isNodeMaterial&&H.setObject(b,W),b.onBeforeRender(I,D,Z,G,W,me),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(I,D,Z,G,b,me),W.transparent===!0&&W.side===vt&&W.forceSinglePass===!1?(W.side=gn,W.needsUpdate=!0,I.renderBufferDirect(Z,D,G,W,b,me),W.side=gs,W.needsUpdate=!0,I.renderBufferDirect(Z,D,G,W,b,me),W.side=vt):I.renderBufferDirect(Z,D,G,W,b,me),b.onAfterRender(I,D,Z,G,W,me)}function od(b){let D=0;for(let Z of b)Z.texture!==null&&D++;return D}function Hr(b,D,Z){D.isScene!==!0&&(D=Fn);let G=Ne.get(b),W=E.state.lights,me=E.state.shadowsArray,Me=W.state.version,fe=ie.getParameters(b,W.state,me,D,Z,E.state.lightProbeGridArray),be=ie.getProgramCacheKey(fe),Ae=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=A.get(b.envMap||G.environment,qe),G.envMapRotation=G.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Ae===void 0&&(b.addEventListener("dispose",yt),Ae=new Map,G.programs=Ae,G.programVariants=new Map);let tt=Ae.get(be);if(tt!==void 0){if(G.currentProgram===tt&&G.lightsStateVersion===Me)return cd(b,fe),tt}else fe.uniforms=ie.getUniforms(b),H!==null&&b.isNodeMaterial&&H.build(b,Z,fe),b.onBeforeCompile(fe,I),tt=ie.acquireProgram(fe,be),Ae.set(be,tt),G.uniforms=fe.uniforms;let we=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(we.clippingPlanes=ee.uniform),cd(b,fe),G.needsLights=_g(b),G.lightsStateVersion=Me,G.needsLights&&(we.ambientLightColor.value=W.state.ambient,we.lightProbe.value=W.state.probe,we.sunLights.value=W.state.sun,we.sunLightShadows.value=W.state.sunShadow,we.directionalLights.value=W.state.directional,we.directionalLightShadows.value=W.state.directionalShadow,we.spotLights.value=W.state.spot,we.spotLightShadows.value=W.state.spotShadow,we.rectAreaLights.value=W.state.rectArea,we.ltc_1.value=W.state.rectAreaLTC1,we.ltc_2.value=W.state.rectAreaLTC2,we.pointLights.value=W.state.point,we.pointLightShadows.value=W.state.pointShadow,we.hemisphereLights.value=W.state.hemi,we.sunShadowMatrix.value=W.state.sunShadowMatrix,we.sunShadowCascade.value=W.state.sunShadowCascade,we.directionalShadowMatrix.value=W.state.directionalShadowMatrix,we.spotLightMatrix.value=W.state.spotLightMatrix,we.spotLightMap.value=W.state.spotLightMap,we.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=od(E.state.lightProbeGridArray),G.currentProgram=tt,G.uniformsList=null,tt}function mg(b,D,Z,G,W){let me=Ne.get(b),Me=me.currentProgram.id+","+G+","+W,fe=me.programVariants.get(Me);return fe===void 0?(fe=Hr(b,D,Z),me.programVariants.set(Me,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=G,me.toneMapping=W),fe}function ld(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=Lr.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function cd(b,D){let Z=Ne.get(b);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function gg(b,D,Z,G,W){D.isScene!==!0&&(D=Fn),Ve.resetTextureUnits();let me=D.fog,Me=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,fe=re===null?I.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:it.workingColorSpace,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ae=A.get(G.envMap||Me,be),qe=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,tt=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!Z.morphAttributes.position,nt=!!Z.morphAttributes.normal,Bt=!!Z.morphAttributes.color,Et=Mi;G.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Et=I.toneMapping);let St=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,rn=St!==void 0?St.length:0,Te=Ne.get(G),dn=E.state.lights;if(zt===!0&&(vn===!0||b!==ne)){let Dt=b===ne&&G.id===Y;ee.setState(G,b,Dt)}let ft=!1,Cs=!1;G.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==dn.state.version||W.isBatchedMesh&&Te.batching===!1||!W.isBatchedMesh&&Te.batching===!0||W.isBatchedMesh&&Te.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Te.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Te.instancing===!1||!W.isInstancedMesh&&Te.instancing===!0||W.isSkinnedMesh&&Te.skinning===!1||!W.isSkinnedMesh&&Te.skinning===!0||W.isInstancedMesh&&Te.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Te.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Te.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Te.instancingMorph===!1&&W.morphTexture!==null||Te.envMap!==Ae||G.fog===!0&&Te.fog!==me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ee.numPlanes||Te.numIntersection!==ee.numIntersection)||Te.vertexAlphas!==qe||Te.vertexTangents!==tt||Te.morphTargets!==we||Te.morphNormals!==nt||Te.morphColors!==Bt||Te.morphTargetsCount!==rn||Te.numLightProbeGrids!==od(E.state.lightProbeGridArray)?ft=!0:(Te.outputColorSpace!==fe||Te.toneMapping!==Et)&&(Cs=!0):(ft=!0,Te.__version=G.version);let an=Te.currentProgram;(ft===!0||Cs===!0)&&(an=Cs===!0?mg(G,D,W,fe,Et):Hr(G,D,W),H&&G.isNodeMaterial&&H.onUpdateProgram(G,an,Te));let Ja=!1,ts=!1,Rs=!1,ht=an.getUniforms(),nn=Te.uniforms;if(ge.useProgram(an.program)&&(Ja=!0,ts=!0,Rs=!0),G.id!==Y&&(Y=G.id,ts=!0),Ja||ne!==b){ge.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ht.setValue(O,"projectionMatrix",b.projectionMatrix),ht.setValue(O,"viewMatrix",b.matrixWorldInverse);let Jt=ht.map.cameraPosition;Jt!==void 0&&Jt.setValue(O,gi.setFromMatrixPosition(b.matrixWorld)),Rt.logarithmicDepthBuffer&&ht.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ht.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),ne!==b&&(ne=b,ts=!0,Rs=!0)}if(Te.needsLights&&(dn.state.sunShadowMap.length>0&&ht.setValue(O,"sunShadowMap",dn.state.sunShadowMap,Ve),dn.state.directionalShadowMap.length>0&&ht.setValue(O,"directionalShadowMap",dn.state.directionalShadowMap,Ve),dn.state.spotShadowMap.length>0&&ht.setValue(O,"spotShadowMap",dn.state.spotShadowMap,Ve),dn.state.pointShadowMap.length>0&&ht.setValue(O,"pointShadowMap",dn.state.pointShadowMap,Ve)),W.isSkinnedMesh){ht.setOptional(O,W,"bindMatrix"),ht.setOptional(O,W,"bindMatrixInverse");let Dt=W.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ht.setValue(O,"boneTexture",Dt.boneTexture,Ve))}W.isBatchedMesh&&(ht.setOptional(O,W,"batchingTexture"),ht.setValue(O,"batchingTexture",W._matricesTexture,Ve),ht.setOptional(O,W,"batchingIdTexture"),ht.setValue(O,"batchingIdTexture",W._indirectTexture,Ve),ht.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&ht.setValue(O,"batchingColorTexture",W._colorsTexture,Ve));let jn=Z.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&te.update(W,Z,an),(ts||Te.receiveShadow!==W.receiveShadow)&&(Te.receiveShadow=W.receiveShadow,ht.setValue(O,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(nn.envMapIntensity.value=D.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=eb()),ts){if(ht.setValue(O,"toneMappingExposure",I.toneMappingExposure),Te.needsLights&&xg(nn,Rs),me&&G.fog===!0&&ce.refreshFogUniforms(nn,me),ce.refreshMaterialUniforms(nn,G,ve,De,E.state.transmissionRenderTarget[b.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Dt=M,Jt=0;for(let Li of E.state.lightProbeGridArray)Li.texture!==null&&(Dt.textures[Jt]=Li.texture,Dt.min[Jt]=Li.boundingBox.min,Dt.max[Jt]=Li.boundingBox.max,Dt.resolution[Jt]=Li.resolution,Jt++);for(let Li in Dt)Dt[Li].length=Jt;nn.probesSH.value=Dt.textures,nn.probesMin.value=Dt.min,nn.probesMax.value=Dt.max,nn.probesResolution.value=Dt.resolution}Lr.upload(O,ld(Te),nn,Ve)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Lr.upload(O,ld(Te),nn,Ve),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ht.setValue(O,"center",W.center),ht.setValue(O,"modelViewMatrix",W.modelViewMatrix),ht.setValue(O,"normalMatrix",W.normalMatrix),ht.setValue(O,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Dt=G.uniformsGroups;for(let Jt=0,Li=Dt.length;Jt<Li;Jt++){let ud=Dt[Jt];Re.update(ud,an),Re.bind(ud,an)}}return an}function xg(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function _g(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(b,D,Z){let G=Ne.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ne.get(b.texture).__webglTexture=D,Ne.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let Z=Ne.get(b);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,Z=0){re=b,j=D,X=Z;let G=null,W=!1,me=!1;if(b){let fe=Ne.get(b);if(fe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(O.FRAMEBUFFER,fe.__webglFramebuffer),se.copy(b.viewport),Ee.copy(b.scissor),Ge=b.scissorTest,ge.viewport(se),ge.scissor(Ee),ge.setScissorTest(Ge),Y=-1;return}else if(fe.__webglFramebuffer===void 0)Ve.setupRenderTarget(b);else if(fe.__hasExternalTextures)Ve.rebindTextures(b,Ne.get(b.texture).__webglTexture,Ne.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let qe=b.depthTexture;if(fe.__boundDepthTexture!==qe){if(qe!==null&&Ne.has(qe)&&(b.width!==qe.image.width||b.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(b)}}let be=b.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let Ae=Ne.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ae[D])?G=Ae[D][Z]:G=Ae[D],W=!0):b.samples>0&&Ve.useMultisampledRTT(b)===!1?G=Ne.get(b).__webglMultisampledFramebuffer:Array.isArray(Ae)?G=Ae[Z]:G=Ae,se.copy(b.viewport),Ee.copy(b.scissor),Ge=b.scissorTest}else se.copy(Oe).multiplyScalar(ve).floor(),Ee.copy(_t).multiplyScalar(ve).floor(),Ge=Mt;if(Z!==0&&(G=k),ge.bindFramebuffer(O.FRAMEBUFFER,G)&&ge.drawBuffers(b,G),ge.viewport(se),ge.scissor(Ee),ge.setScissorTest(Ge),W){let fe=Ne.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,fe.__webglTexture,Z)}else if(me){let fe=D;for(let be=0;be<b.textures.length;be++){let Ae=Ne.get(b.textures[be]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+be,Ae.__webglTexture,Z,fe)}}else if(b!==null&&Z!==0){let fe=Ne.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fe.__webglTexture,Z)}Y=-1};function hd(b){let D=Ne.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=Rt.textureFormatReadable(b.format),D.__typeReadable=Rt.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,Z,G,W,me,Me,fe=0){if(!(b&&b.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ne.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me],Array.isArray(be)&&(be=be[0])),be){ge.bindFramebuffer(O.FRAMEBUFFER,be);try{let Ae=b.textures[fe],qe=Ae.format,tt=Ae.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+fe);let we=hd(Ae);if(we.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-G&&Z>=0&&Z<=b.height-W&&O.readPixels(D,Z,G,W,le.convert(qe),le.convert(tt),me)}finally{let Ae=re!==null?Ne.get(re).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(b,D,Z,G,W,me,Me,fe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ne.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me],Array.isArray(be)&&(be=be[0])),be)if(D>=0&&D<=b.width-G&&Z>=0&&Z<=b.height-W){ge.bindFramebuffer(O.FRAMEBUFFER,be);let Ae=b.textures[fe],qe=Ae.format,tt=Ae.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+fe);let we=hd(Ae);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,nt),O.bufferData(O.PIXEL_PACK_BUFFER,me.byteLength,O.STREAM_READ),O.readPixels(D,Z,G,W,le.convert(qe),le.convert(tt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Bt=re!==null?Ne.get(re).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,Bt);let Et=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ef(O,Et,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,nt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,me),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(nt),O.deleteSync(Et),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,Z=0){let G=Math.pow(2,-Z),W=Math.floor(b.image.width*G),me=Math.floor(b.image.height*G),Me=D!==null?D.x:0,fe=D!==null?D.y:0;Ve.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Me,fe,W,me),ge.unbindTexture()},this.copyTextureToTexture=function(b,D,Z=null,G=null,W=0,me=0){let Me,fe,be,Ae,qe,tt,we,nt,Bt,Et=b.isCompressedTexture?b.mipmaps[me]:b.image;if(Z!==null)Me=Z.max.x-Z.min.x,fe=Z.max.y-Z.min.y,be=Z.isBox3?Z.max.z-Z.min.z:1,Ae=Z.min.x,qe=Z.min.y,tt=Z.isBox3?Z.min.z:0;else{let ht=Math.pow(2,-W);Me=Math.floor(Et.width*ht),fe=Math.floor(Et.height*ht),b.isDataArrayTexture?be=Et.depth:b.isData3DTexture?be=Math.floor(Et.depth*ht):be=1,Ae=0,qe=0,tt=0}G!==null?(we=G.x,nt=G.y,Bt=G.z):(we=0,nt=0,Bt=0);let St=le.convert(D.format),rn=le.convert(D.type),Te;D.isData3DTexture?(Ve.setTexture3D(D,0),Te=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ve.setTexture2DArray(D,0),Te=O.TEXTURE_2D_ARRAY):(Ve.setTexture2D(D,0),Te=O.TEXTURE_2D),ge.activeTexture(O.TEXTURE0),ge.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),ge.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ge.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);let dn=ge.getParameter(O.UNPACK_ROW_LENGTH),ft=ge.getParameter(O.UNPACK_IMAGE_HEIGHT),Cs=ge.getParameter(O.UNPACK_SKIP_PIXELS),an=ge.getParameter(O.UNPACK_SKIP_ROWS),Ja=ge.getParameter(O.UNPACK_SKIP_IMAGES);ge.pixelStorei(O.UNPACK_ROW_LENGTH,Et.width),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Et.height),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,Ae),ge.pixelStorei(O.UNPACK_SKIP_ROWS,qe),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,tt);let ts=b.isDataArrayTexture||b.isData3DTexture,Rs=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let ht=Ne.get(b),nn=Ne.get(D),jn=Ne.get(ht.__renderTarget),Dt=Ne.get(nn.__renderTarget);ge.bindFramebuffer(O.READ_FRAMEBUFFER,jn.__webglFramebuffer),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Jt=0;Jt<be;Jt++)ts&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(b).__webglTexture,W,tt+Jt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(D).__webglTexture,me,Bt+Jt)),O.blitFramebuffer(Ae,qe,Ae+Me,qe+fe,we,nt,we+Me,nt+fe,O.DEPTH_BUFFER_BIT,O.NEAREST);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Ne.has(b)){let ht=Ne.get(b),nn=Ne.get(D);ge.bindFramebuffer(O.READ_FRAMEBUFFER,P),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,$);for(let jn=0;jn<be;jn++)ts?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ht.__webglTexture,W,tt+jn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ht.__webglTexture,W),Rs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nn.__webglTexture,me,Bt+jn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nn.__webglTexture,me),W!==0?O.blitFramebuffer(Ae,qe,Ae+Me,qe+fe,we,nt,we+Me,nt+fe,O.COLOR_BUFFER_BIT,O.NEAREST):Rs?O.copyTexSubImage3D(Te,me,we,nt,Bt+jn,Ae,qe,Me,fe):O.copyTexSubImage2D(Te,me,we,nt,Ae,qe,Me,fe);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Rs?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Te,me,we,nt,Bt,Me,fe,be,St,rn,Et.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(Te,me,we,nt,Bt,Me,fe,be,St,Et.data):O.texSubImage3D(Te,me,we,nt,Bt,Me,fe,be,St,rn,Et):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,me,we,nt,Me,fe,St,rn,Et.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,me,we,nt,Et.width,Et.height,St,Et.data):O.texSubImage2D(O.TEXTURE_2D,me,we,nt,Me,fe,St,rn,Et);ge.pixelStorei(O.UNPACK_ROW_LENGTH,dn),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,Cs),ge.pixelStorei(O.UNPACK_SKIP_ROWS,an),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,Ja),me===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&O.generateMipmap(Te),ge.unbindTexture()},this.initRenderTarget=function(b){Ne.get(b).__webglFramebuffer===void 0&&Ve.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ve.setTextureCube(b,0):b.isData3DTexture?Ve.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ve.setTexture2DArray(b,0):Ve.setTexture2D(b,0),ge.unbindTexture()},this.resetState=function(){j=0,X=0,re=null,ge.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var dp={type:"change"},Zh={type:"start"},pp={type:"end"},Kl=new zi,fp=new fn,tb=Math.cos(70*ai.DEG2RAD),Xt=new U,Mn=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yh=1e-6,Jl=class extends va{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ps.ROTATE,MIDDLE:ps.DOLLY,RIGHT:ps.PAN},this.touches={ONE:ms.ROTATE,TWO:ms.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Cn,this._lastTargetPosition=new U,this._quat=new Cn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Tr,this._sphericalDelta=new Tr,this._scale=1,this._panOffset=new U,this._rotateStart=new Ce,this._rotateEnd=new Ce,this._rotateDelta=new Ce,this._panStart=new Ce,this._panEnd=new Ce,this._panDelta=new Ce,this._dollyStart=new Ce,this._dollyEnd=new Ce,this._dollyDelta=new Ce,this._dollyDirection=new U,this._mouse=new Ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ib.bind(this),this._onPointerDown=nb.bind(this),this._onPointerUp=sb.bind(this),this._onContextMenu=ub.bind(this),this._onMouseWheel=ob.bind(this),this._onKeyDown=lb.bind(this),this._onTouchStart=cb.bind(this),this._onTouchMove=hb.bind(this),this._onMouseDown=rb.bind(this),this._onMouseMove=ab.bind(this),this._interceptControlDown=db.bind(this),this._interceptControlUp=fb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dp),this.update(),this.state=pt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Xt.copy(t).sub(this.target),Xt.applyQuaternion(this._quat),this._spherical.setFromVector3(Xt),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Mn:i>Math.PI&&(i-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Xt.setFromSpherical(this._spherical),Xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Xt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Kl.origin.copy(this.object.position),Kl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kl.direction))<tb?this.object.lookAt(this.target):(fp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kl.intersectPlane(fp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Yh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yh||this._lastTargetPosition.distanceToSquared(this.target)>Yh?(this.dispatchEvent(dp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Mn/60*this.autoRotateSpeed*e:Mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xt.setFromMatrixColumn(t,0),Xt.multiplyScalar(-e),this._panOffset.add(Xt)}_panUp(e,t){this.screenSpacePanning===!0?Xt.setFromMatrixColumn(t,1):(Xt.setFromMatrixColumn(t,0),Xt.crossVectors(this.object.up,Xt)),Xt.multiplyScalar(e),this._panOffset.add(Xt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xt.copy(s).sub(this.target);let r=Xt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function nb(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ib(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function sb(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pp),this.state=pt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function rb(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ps.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=pt.DOLLY;break;case ps.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pt.ROTATE}break;case ps.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Zh)}function ab(n){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function ob(n){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(n.preventDefault(),this.dispatchEvent(Zh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(pp))}function lb(n){this.enabled!==!1&&this._handleKeyDown(n)}function cb(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ms.ROTATE:if(this.enableRotate===!1){this.state=pt.NONE;break}this._handleTouchStartRotate(n),this.state=pt.TOUCH_ROTATE;break;case ms.PAN:if(this.enablePan===!1){this.state=pt.NONE;break}this._handleTouchStartPan(n),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case ms.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=pt.TOUCH_DOLLY_PAN;break;case ms.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(Zh)}function hb(n){switch(this._trackPointer(n),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=pt.NONE}}function ub(n){this.enabled!==!1&&n.preventDefault()}function db(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $n(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var qi=0,Mp=1,pb=2,mb=3,li=4,mp=["socken","waesche","decke","korb","buecher","schuhe"];function jh(n,e,t,i,s,r){let a=n*e,o=new Float64Array(a).fill(1/0),l=new Int32Array(a).fill(-1),c=[];for(let m of t)o[m]=0,c.push(m);let u=new Uint8Array(a);for(;c.length;){let m=0;for(let x=1;x<c.length;x++)o[c[x]]<o[c[m]]&&(m=x);let d=c.splice(m,1)[0];if(u[d])continue;if(u[d]=1,i(d)){let x=[];for(let p=d;p!==-1;p=l[p])x.push(p);return x.reverse()}let h=d%n,f=d/n|0;for(let[x,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=h+x,y=f+p;if(g<0||y<0||g>=n||y>=e)continue;let w=y*n+g;if(u[w]||s(w)&&!i(w))continue;let M=o[d]+r(d,w);M<o[w]&&(o[w]=M,l[w]=d,c.push(w))}}return null}function gb(n,e){let t=0,i=1;return n>=3&&e()<Math.min(.5,.1+.05*n)&&(t=1),n>=8&&e()<Math.min(.4,.03*n)&&t++,n>=5&&e()<Math.min(.4,.03*n)&&(i=2),n>=14&&e()<.25&&(i=3),{alts:t,spawns:i}}function xb(n,e){for(let t=0;t<60;t++){let i=_b(n,e+t*7919);if(i)return i}throw new Error("Keine Karte gefunden")}function _b(n,e){let t=$n(e),i=7+Math.min(4,Math.floor(n/3)),s=5+Math.min(2,Math.floor(n/4)),r=2*i+1,a=2*s+1,o=gb(n,t),l=(k,P)=>P*i+k,c=new Set,u=new Map,m=(k,P)=>{let $=k<P?k*9999+P:P*9999+k;return u.has($)||u.set($,1+t()*5),u.get($)},d=Math.floor(t()*s),h=Math.floor(t()*s),f=[l(0,d)],x=2+Math.floor(t()*2)+(i>=9?1:0);for(let k=0;k<x;k++){let P=(k+1)/(x+1),$=Math.max(1,Math.min(i-2,Math.round(P*(i-1)+(t()-.5)*2))),j=k%2===0==d<s/2?s-1-Math.floor(t()*2):Math.floor(t()*2);f.push(l($,j))}f.push(l(i-1,h));let p=[f[0]];for(let k=1;k<f.length;k++){let P=new Set(p),$=f[k];if(P.has($))return null;let j=jh(i,s,[p[p.length-1]],X=>X===$,X=>P.has(X),m);if(!j)return null;p=p.concat(j.slice(1))}if(p.indexOf(l(i-1,h))!==p.length-1||p.length<i+3)return null;p.forEach(k=>c.add(k));let g=[[0,2*d+1]],y=[r-1,2*h+1],w=[{spawn:0,nodes:p}],M=0;for(let k=0;k<30&&M<o.alts;k++){let P=Math.floor(t()*(p.length-4)),$=P+3+Math.floor(t()*Math.min(8,p.length-P-3));if($>=p.length)continue;let j=p[P],X=p[$],re=jh(i,s,[j],Y=>Y===X,Y=>c.has(Y)&&Y!==j,m);if(!(!re||re.length<4||re.length>($-P+1)*2.2+2)){re.slice(1,-1).forEach(Y=>c.add(Y));for(let Y of w.slice()){let ne=Y.nodes.indexOf(j),se=Y.nodes.indexOf(X);ne>=0&&se>ne&&w.push({spawn:Y.spawn,nodes:[...Y.nodes.slice(0,ne),...re,...Y.nodes.slice(se+1)]})}M++}}let R=1;for(let k=0;k<30&&R<o.spawns;k++){let P=t()<.5,$=1+Math.floor(t()*(i-3)),j=P?0:s-1,X=l($,j);if(c.has(X))continue;let re=[2*$+1,P?0:a-1];if(g.some(K=>K[0]===re[0]&&K[1]===re[1]))continue;let Y=new Set(p),ne=new Set(p.slice(1,Math.floor(p.length*.75))),se=jh(i,s,[X],K=>ne.has(K),K=>c.has(K),m);if(!se||se.length<3)continue;se.slice(0,-1).forEach(K=>c.add(K));let Ee=se[se.length-1],Ge=g.length;g.push(re);for(let K of w.slice()){if(K.spawn!==0)continue;let xe=K.nodes.indexOf(Ee);xe>=0&&w.push({spawn:Ge,nodes:[...se.slice(0,-1),...K.nodes.slice(xe)]})}R++}let E=new Uint8Array(r*a),_=(k,P)=>P*r+k,T=k=>{let P=[g[k.spawn]],$=k.nodes[0],j=2*($%i)+1,X=2*Math.floor($/i)+1;P.push([j,X]);for(let re=1;re<k.nodes.length;re++){let Y=k.nodes[re],ne=2*(Y%i)+1,se=2*Math.floor(Y/i)+1;P.push([(j+ne)/2,(X+se)/2],[ne,se]),j=ne,X=se}return P.push(y),P},z=w.map(T);for(let k of z)for(let[P,$]of k)E[_(P,$)]=Mp;g.forEach(([k,P])=>E[_(k,P)]=pb),E[_(y[0],y[1])]=mb;let I=[],B=.1+t()*.05;for(let k=0;k<r*a;k++)E[k]!==qi||t()>=B||(E[k]=li,I.push({x:k%r,y:Math.floor(k/r),kind:mp[Math.floor(t()*mp.length)],rot:t()*Math.PI*2,v:t()}));let H=new Set(z.map(k=>k.map(P=>P.join(",")).join(";"))).size;return{night:n,seed:e,W:r,H:a,grid:E,clutter:I,spawns:g,goal:y,routes:w.map((k,P)=>({spawn:k.spawn,tiles:z[P],len:z[P].length})),branches:H}}var In={licht:{name:"Licht",color:"#ffd27a"},funken:{name:"Funken",color:"#ff9ad5"},waerme:{name:"W\xE4rme",color:"#ff8a4c"}},xt={nachtlicht:{name:"Nachtlicht",cost:50,dtype:"licht",dmg:10,rate:1.3,range:2.6,kind:"bolt",color:16765562,desc:"Kleines warmes Licht. Schie\xDFt schnell auf einen Geist.",paths:{a:{name:"Geschwisterlicht",desc:"Schie\xDFt auf 2 Geister gleichzeitig, auf Stufe IV auf 3."},b:{name:"Nachgl\xFChen",desc:"Treffer brennen nach: 3 s lang zus\xE4tzlicher Licht-Schaden."}}},lampe:{name:"Taschenlampe",cost:120,dtype:"licht",dmg:46,rate:.42,range:4.6,kind:"beam",color:16774864,desc:"Starker Strahl, gro\xDFe Reichweite, langsam. Zielt auf den st\xE4rksten Geist.",paths:{a:{name:"Unterm Bett nachsehen",desc:"Doppelter Schaden, gegen Albtr\xE4ume dreifach."},b:{name:"R\xF6ntgenblick",desc:"Der Strahl geht durch und trifft alles auf seiner Linie."}}},kette:{name:"Lichterkette",cost:90,dtype:"funken",dmg:12,rate:.9,range:2.8,kind:"chain",chain:3,color:16751317,desc:"Funken springen von Geist zu Geist. Brechen Schilde doppelt so schnell.",paths:{a:{name:"Ganzer Weihnachtsbaum",desc:"Springt zu 2 Geistern mehr, auf Stufe IV zu 4 mehr, und macht 30 % mehr Schaden."},b:{name:"Sicherung raus",desc:"Vierfacher Schaden an Schilden, bet\xE4ubt kurz."}}},atem:{name:"Ruhiger Atem",cost:65,dtype:null,dmg:0,rate:.25,range:2.1,kind:"aura",slow:.2,color:8378568,desc:"Macht keinen Schaden, bremst aber Geister in der N\xE4he um 20 %.",paths:{a:{name:"Bauchatmung",desc:"Deutlich gr\xF6\xDFere Reichweite."},b:{name:"Luft anhalten",desc:"H\xE4lt alle 4 s den st\xE4rksten Geist in Reichweite kurz ganz an."}}},waerme:{name:"W\xE4rmflasche",cost:85,dtype:"waerme",dmg:11,rate:.8,range:1.6,kind:"splash",color:16747084,desc:"Kurze Reichweite, w\xE4rmt alle Geister rundherum. Gut gegen Gruppen.",paths:{a:{name:"Kuschelh\xF6hle",desc:"Gr\xF6\xDFerer Bereich."},b:{name:"Frisch aufgebr\xFCht",desc:"Halb so viel mehr Schaden."}}},tagebuch:{name:"Tagebuch",cost:75,dtype:null,dmg:0,rate:0,range:2.4,kind:"support",mark:.25,color:13215999,desc:"Deckt unsichtbare Geister auf. Geister in Reichweite nehmen 25 % mehr Schaden.",paths:{a:{name:"Gedankenkarte",desc:"Gr\xF6\xDFere Reichweite."},b:{name:"Schwarz auf Wei\xDF",desc:"Geister nehmen noch mehr Schaden (+20 %)."}}},leuchtturm:{name:"Leuchtturm",cost:140,dtype:"licht",dmg:90,rate:.28,range:99,minRange:2,kind:"snipe",color:12577023,desc:"Sieht das ganze Zimmer au\xDFer 2 Feldern direkt davor, aber nicht durch herumliegenden Kram. Langsam, trifft sehr hart.",paths:{a:{name:"Nebelhorn",desc:"Der Treffer bet\xE4ubt kurz und trifft Geister daneben mit 40 % Schaden."},b:{name:"Fresnel-Linse",desc:"Geister unter 35 % Leben l\xF6sen sich nach dem Treffer sofort auf (au\xDFer Bosse)."}}},spieluhr:{name:"Spieluhr",cost:80,dtype:null,dmg:0,rate:.2,range:2.2,kind:"sleep",color:12110079,desc:"Spielt alle 5 s eine Melodie: Geister in Reichweite schlafen kurz ein und bleiben stehen. Bosse schlafen nicht.",paths:{a:{name:"Schlaflied",desc:"Geister schlafen 60 % l\xE4nger, etwas gr\xF6\xDFere Reichweite."},b:{name:"Karussell",desc:"Spielt doppelt so oft, daf\xFCr k\xFCrzerer Schlaf."}}},kerze:{name:"Kerze",cost:60,dtype:"waerme",dmg:5,rate:.8,range:2.3,kind:"ignite",color:16757594,desc:"Billig. Z\xFCndet Geister an: jeder Treffer legt eine Glut dazu, die 4 s lang brennt. Gluten stapeln sich.",paths:{a:{name:"Duftkerze",desc:"Jeder Treffer legt auch bei 2 Geistern daneben eine Glut, auf Stufe IV bei 3."},b:{name:"Kerzenreihe",desc:"4 Gluten mehr pro Geist, jede brennt 30 % st\xE4rker."}}},lavalampe:{name:"Lavalampe",cost:100,dtype:"waerme",dmg:40,rate:.3,range:2.5,kind:"mine",color:16734842,desc:"Schie\xDFt nicht. Legt Wachsblasen auf den Weg, die platzen, wenn ein Geist dr\xFCberl\xE4uft. Fliegende Geister l\xF6sen sie nicht aus.",paths:{a:{name:"Klebewachs",desc:"Blasen machen weniger Schaden, kleben aber: 3 s lang 50 % langsamer und 20 % mehr Schaden nehmen."},b:{name:"Gro\xDFer Blubb",desc:"80 % mehr Schaden und gr\xF6\xDFere Explosion."}}},projektor:{name:"Sternenprojektor",cost:110,dtype:"licht",dmg:5,rate:1,range:2,kind:"zone",slow:.12,mark:.1,color:10467583,desc:"Wirft Sterne auf den Boden: Geister darin werden langsamer, nehmen mehr Schaden und leichte Licht-Sch\xE4den. Fliegende Geister st\xFCrzen kurz ab.",paths:{a:{name:"Milchstra\xDFe",desc:"Viel gr\xF6\xDFerer Sternenhimmel."},b:{name:"Sternschnuppe",desc:"Alle 3 s trifft eine Sternschnuppe den st\xE4rksten Geist im Himmel hart."}}},kuscheltier:{name:"Kuscheltier",cost:80,dtype:null,dmg:0,rate:0,range:1.5,kind:"buff",color:14262906,desc:"Macht selbst nichts, aber Lichter direkt daneben machen 15 % mehr Schaden.",paths:{a:{name:"Kuschelbande",desc:"Lichter daneben machen noch einmal 15 % mehr Schaden."},b:{name:"Gute-Nacht-Kuss",desc:"Lichter daneben feuern zus\xE4tzlich 20 % schneller, auf Stufe IV 30 %."}}},wecker:{name:"Wecker",cost:130,dtype:"funken",dmg:38,rate:.2,range:3,kind:"charge",color:16769126,desc:"L\xE4dt sich 5 s auf und klingelt dann: Blitze treffen bis zu 5 Geister in Reichweite und bet\xE4uben kurz.",paths:{a:{name:"Schlummertaste",desc:"Klingelt doppelt so oft, daf\xFCr schw\xE4cher."},b:{name:"Doppelglocke",desc:"Klingelt seltener, aber mehr als doppelt so stark und trifft 4 Geister mehr."}}},traumfaenger:{name:"Traumf\xE4nger",cost:120,dtype:null,dmg:0,rate:0,range:1.8,kind:"catch",color:14725375,desc:"F\xE4ngt pro Welle den st\xE4rksten Geist in Reichweite ganz weg, ohne dass er zerf\xE4llt. Ab Stufe III zwei. Bosse nicht.",paths:{a:{name:"Gro\xDFes Netz",desc:"F\xE4ngt einen Geist mehr pro Welle (Stufe IV: zwei), etwas gr\xF6\xDFere Reichweite."},b:{name:"Gute Tr\xE4ume",desc:"Jeder gefangene Geist gibt 1 Ruhe zur\xFCck."}}},drohne:{name:"W\xE4rme-Drohne",cost:105,dtype:"waerme",dmg:16,rate:2,range:2.1,kind:"drone",color:16751194,desc:"Eine kleine Drohne kreist um das Licht und w\xE4rmt alles, was sie streift. Fliegende Geister trifft sie doppelt.",paths:{a:{name:"Schwarm",desc:"Eine zweite Drohne kreist gegen\xFCber."},b:{name:"Turbo",desc:"Kreist schneller, 60 % mehr Schaden, gr\xF6\xDFerer W\xE4rmebereich."}}}},Ua=["nachtlicht","atem","kette","waerme","lampe","tagebuch","leuchtturm","kerze","spieluhr","lavalampe","projektor","kuscheltier","wecker","traumfaenger","drohne"],Xi=4;function Da(n,e,t=null){let i=xt[n],s=e-1,r={dtype:i.dtype,dmg:i.dmg*Math.pow(1.5,s),rate:i.rate*(1+.1*s),range:i.range*(1+.08*s),slow:i.slow?Math.min(.35,i.slow+.05*s):0,chain:i.chain||0,mark:i.mark?i.mark+.05*s:0,targets:1,burn:0,bossMul:1,pierce:!1,shieldMul:n==="kette"?2:1,stun:0,pause:0,minRange:i.minRange||0,splash:0,execute:0,sleep:0,heat:0,stacks:0,spread:0,mines:0,blast:0,glue:0,ground:0,star:0,buffDmg:0,buffRate:0,charges:0,heal:0,drones:0,hitR:0,spin:1,stunAll:0};i.range>=50&&(r.range=i.range);let a=e>=3?t:null,o=e>=4;return n==="nachtlicht"&&a==="a"&&(r.targets=o?3:2,r.dmg*=.85),n==="nachtlicht"&&a==="b"&&(r.burn=r.dmg*(o?.5:.4)),n==="lampe"&&a==="a"&&(r.dmg*=2,r.bossMul=1.5),n==="lampe"&&a==="b"&&(r.pierce=!0,r.range*=1.1),n==="kette"&&a==="a"&&(r.chain+=o?4:2,r.dmg*=1.3),n==="kette"&&a==="b"&&(r.shieldMul=4,r.stun=o?.5:.3),n==="atem"&&a==="a"&&(r.range*=1.4),n==="atem"&&a==="b"&&(r.pause=o?1.5:1),n==="waerme"&&a==="a"&&(r.range*=1.35),n==="waerme"&&a==="b"&&(r.dmg*=1.5),n==="tagebuch"&&a==="a"&&(r.range*=1.4),n==="tagebuch"&&a==="b"&&(r.mark+=.2),n==="leuchtturm"&&a==="a"&&(r.stun=o?1.5:1,r.splash=.4),n==="leuchtturm"&&a==="b"&&(r.execute=o?.45:.35),n==="spieluhr"&&(r.sleep=1.5+.15*s,a==="a"&&(r.sleep*=1.6,r.range*=1.15),a==="b"&&(r.rate*=2,r.sleep*=.7)),n==="kerze"&&(r.heat=4*Math.pow(1.5,s),r.stacks=4+s,a==="a"&&(r.spread=o?3:2),a==="b"&&(r.stacks+=4,r.heat*=1.3)),n==="lavalampe"&&(r.mines=3+s,r.blast=.9,a==="a"&&(r.dmg*=.75,r.glue=o?4:3,r.blast=1.1),a==="b"&&(r.dmg*=1.8,r.blast=o?1.5:1.3)),n==="projektor"&&(r.ground=1.2,a==="a"&&(r.range*=1.4),a==="b"&&(r.star=r.dmg*(o?19.2:14.4))),n==="kuscheltier"&&(r.buffDmg=.15+.05*s,a==="a"&&(r.buffDmg+=.15),a==="b"&&(r.buffRate=o?.3:.2)),n==="wecker"&&(r.targets=5,r.stunAll=.3,a==="a"&&(r.rate*=2,r.dmg*=.6),a==="b"&&(r.rate*=.6,r.dmg*=2.2,r.targets+=4)),n==="traumfaenger"&&(r.charges=s>=2?2:1,a==="a"&&(r.charges+=o?2:1,r.range*=1.2),a==="b"&&(r.heal=1)),n==="drohne"&&(r.drones=1,r.hitR=1,r.orbit=1,a==="a"&&(r.drones=2),a==="b"&&(r.dmg*=1.6,r.hitR=1.2,r.spin=1.6)),r}var yb=[.8,1.3,1.9],vb=(n,e)=>Math.round(xt[n].cost*yb[e-1]),Qh=n=>Math.round(n*.7),Ie={gruebel:{name:"Gr\xFCbelgeist",hp:32,speed:1,reward:4,harm:1,size:.42,color:15659775,res:{},info:"Ganz normaler Geist."},fluester:{name:"Fl\xFCstern",hp:16,speed:1.9,reward:2,harm:1,size:.3,color:12179455,res:{licht:1.6,funken:.7},info:"Klein und schnell."},zweifel:{name:"Zweifel",hp:46,speed:1.05,reward:5,harm:1,size:.45,color:13234360,res:{funken:1.6,waerme:.4},splits:2,info:"Teilt sich beim Aufl\xF6sen in zwei Fl\xFCstern."},schatten:{name:"Schatten",hp:120,speed:.62,reward:9,harm:2,size:.55,color:3812693,res:{waerme:1.7,licht:.35},slowRes:.5,info:"Z\xE4h und schwer zu bremsen. Kostet 2 Ruhe."},wolke:{name:"Sorgenwolke",hp:170,speed:.55,reward:8,harm:2,size:.7,color:9147320,res:{licht:1.6,funken:.4},burst:5,info:"Gro\xDF und langsam. Platzt beim Aufl\xF6sen in 5 Fl\xFCstern."},abwehr:{name:"Abwehr",hp:60,speed:.9,reward:7,harm:1,size:.48,color:10470360,res:{funken:1.5,waerme:.45},shield:.8,info:"Tr\xE4gt einen Schild, den Funken schneller brechen."},schleife:{name:"Gr\xFCbelschleife",hp:70,speed:.85,reward:8,harm:1,size:.46,color:8380592,res:{funken:1.6,waerme:.4},heal:.06,info:"Heilt Geister in ihrer N\xE4he."},verdraengt:{name:"Verdr\xE4ngung",hp:55,speed:1.1,reward:7,harm:1,size:.44,color:14341887,res:{waerme:1.6,licht:.4},invisible:!0,info:"Unsichtbar. Nur in Reichweite eines Tagebuchs angreifbar."},flug:{name:"Gedankensprung",hp:30,speed:.85,reward:5,harm:1,size:.38,color:16757726,res:{licht:1.6,funken:.4},flies:!0,info:"Fliegt in Luftlinie vom Schrank zum Bett, \xFCber alles hinweg."},grossalb:{name:"Der gro\xDFe Albtraum",hp:650,speed:.4,reward:200,harm:10,size:1.3,color:3803158,res:{licht:.8},slowRes:1,boss:!0,summon:!0,summonAt:[.75,.5,.25],info:"Endgegner der letzten Nacht. Ruft dreimal Verst\xE4rkung. Kostet 10 Ruhe."},gold:{name:"Guter Gedanke",hp:34,speed:2.5,reward:0,harm:0,size:.36,color:16767050,res:{},gold:!0,info:"Selten und schnell. Erwischst du ihn, gibt es viel Mut. Sonst ist er einfach weg."},albtraum:{name:"Albtraum",hp:650,speed:.48,reward:40,harm:5,size:.85,color:5902368,res:{licht:.8},slowRes:1,boss:!0,summon:!0,info:"Boss. L\xE4sst sich nicht bremsen und ruft Geister herbei. Kostet 5 Ruhe."}},Gs=["Hab ich den Herd ausgemacht?","Was, wenn alle \xFCber mich reden?","Morgen wird schrecklich.","Das war so peinlich damals.","Du schaffst das eh nicht.","Warum hast du das gesagt?","Was war das f\xFCr ein Ger\xE4usch?","Noch 4 Stunden Schlaf. Noch 3 \u2026","Die Mail klang irgendwie sauer.","Und wenn es doch was Schlimmes ist?","Alle anderen haben es im Griff.","Hast du abgeschlossen?"],ci={klar:{name:"Klare Nacht",info:"Nichts Besonderes."},vollmond:{name:"Vollmond",info:"Lichter mit Licht-Schaden reichen 15 % weiter."},gewitter:{name:"Gewitter",info:"Funken springen einmal mehr."},regen:{name:"Regen",info:"Alles ist ruhiger: Geister 8 % langsamer."},nebel:{name:"Nebel",info:"Alle Lichter reichen 8 % weniger weit, daf\xFCr gibt es 15 % mehr Mut pro Geist."}},Yt={msg:{name:"Nachricht",info:"Geister in der N\xE4he werden 6 s lang 40 % schneller.",fx:"+40 % Tempo",color:7321855,dur:6,every:3.5,from:2,w:3},call:{name:"Anruf",info:"Geister in der N\xE4he bekommen 10 s lang ein Schild von 30 % ihrer Leben.",fx:"+30 % Schild",color:7332e3,dur:10,every:5,from:3,w:2},feed:{name:"Feed",info:"Geister in der N\xE4he werden 8 s lang unsichtbar. Das Tagebuch deckt sie auf.",fx:"unsichtbar",color:16747216,dur:8,every:5,from:4,w:2},news:{name:"Push-News",info:"Heilt Geister in der N\xE4he um 20 % und gibt ihnen 6 s lang 30 % weniger Schaden.",fx:"+20 % Leben, +30 % Panzer",color:16738906,dur:6,every:4.5,from:5,w:2},alarm:{name:"Wecker",info:"Klingelt laut: Alle Geister auf dem Feld werden 12 s lang 25 % schneller.",fx:"+25 % Tempo (alle)",color:16765530,dur:12,every:9,from:8,w:1.5,global:!0}},Nr=2.5;function bb(n,e){if(n<=1)return"klar";let t=$n(e^5369127)();return t<.4?"klar":t<.55?"vollmond":t<.7?"gewitter":t<.85?"regen":"nebel"}var Ti={klopf:{name:"Ein Gedanke klopft an",info:"Lass ihn rein: +{mut} Mut, aber bis zum Ende der Nacht kommen in jeder Welle 2 Schatten mehr.",mut:n=>30+6*n},tee:{name:"Tee kochen",info:"Kurz aufstehen und Tee machen: +2 Ruhe f\xFCr {cost} Mut.",cost:n=>20+4*n},fenster:{name:"Fenster auf",info:"Frische Luft: Die n\xE4chste Welle ist 15 % langsamer. Kostet {cost} Mut.",cost:n=>15+3*n},fotos:{name:"Alte Fotos",info:"Sch\xF6ne Erinnerungen: Alle Lichter machen in der n\xE4chsten Welle 20 % mehr Schaden. Kostet 1 Ruhe."},gruebeln:{name:"Lieber gr\xFCbeln",info:"Statt zu schlafen nachdenken: +{mut} Mut, aber die n\xE4chste Welle hat 20 % mehr Leben.",mut:n=>50+8*n}},gp=["klopf","tee","fenster","fotos","gruebeln"],Mb=(n,e)=>({mut:Ti[n].mut?Ti[n].mut(e):0,cost:Ti[n].cost?Ti[n].cost(e):0}),hi={kissen:{name:"Kuschelkissen",info:"Nachtlichter reichen 12 % weiter."},sterne:{name:"Leuchtsterne",info:"Licht macht 10 % mehr Schaden."},socken:{name:"Kuschelsocken",info:"W\xE4rme macht 15 % mehr Schaden."},spieluhr:{name:"Sch\xE4fchen z\xE4hlen",info:"Ruhiger Atem bremst 5 Prozentpunkte mehr."},kerze:{name:"Teelicht",info:"Lichterketten springen einmal mehr."},lesezeichen:{name:"Lesezeichen",info:"Tageb\xFCcher reichen 15 % weiter."},teddy:{name:"Teddy",info:"Die erste Welle jeder Nacht ist 20 % langsamer."},kakao:{name:"Kakao",info:"Jede Nacht startest du mit 2 Ruhe mehr."},stein:{name:"Gl\xFCcksstein",info:"Geister geben 15 % mehr Mut."},werkzeug:{name:"Schraubenzieher",info:"Verbessern kostet 10 % weniger."},spardose:{name:"Spardose",info:"Jede Nacht startest du mit 30 Mut mehr."}};function Sp(n,e,t=[]){let i=$n(e^31249^n*131),s=[],r={};for(let a of t)r[a]=(r[a]||0)+1;for(;s.length<3;){let a=Object.keys(hi).filter(u=>!s.includes(u)),o=a.map(u=>Math.pow(1/3,r[u]||0)),l=i()*o.reduce((u,m)=>u+m,0),c=a[a.length-1];for(let u=0;u<a.length;u++)if(l-=o[u],l<=0){c=a[u];break}s.push(c)}return s}function Sb(n){let e={},t={};for(let i of n)e[i]=(e[i]||0)+1;for(let i in e)t[i]=2*(1-Math.pow(.5,e[i]));return t}var eu=6;function wp(n){let e=2166136261;for(let t of"nachtlicht-"+n)e^=t.charCodeAt(0),e=Math.imul(e,16777619);return e>>>0}var ui=15;function Tp(n){return 5+Math.min(5,Math.floor(n/2))}var wb=n=>110+20*Math.min(n-1,12),Ep=n=>Math.round(.2*(n.mut+n.towers.reduce((e,t)=>e+t.spent,0)));var tu=n=>10+4*n,Ap=[["gruebel",1,1,5],["fluester",1,2,3],["zweifel",2,1,2],["schatten",2,3,1.5],["wolke",4,2,.8],["abwehr",3,2,1.2],["schleife",5,2,1],["verdraengt",5,3,1],["flug",5,1,1]],xp={hpNight:1.12,hpWave:.2},Jh={dunkel:{name:"Dunkle Ecken",good:"waerme",bad:"licht",ghosts:["schatten","verdraengt"]},karussell:{name:"Gedankenkarussell",good:"funken",bad:"waerme",ghosts:["zweifel","schleife","abwehr"]},sturm:{name:"Sorgensturm",good:"licht",bad:"funken",ghosts:["fluester","wolke","flug"]}},Kh=["dunkel","karussell","sturm"],_p={easy:[11,99],normal:[8,13],hard:[6,11],nightmare:[4,8]};function Tb(n,e,t="normal",i=[],s=!1){if(n===1)return["sturm"];if(n===2&&!s)return["karussell"];if(n>=ui)return Kh.slice();let r=$n(e^32314^n*7919),a=f=>{f=f.slice();for(let x=f.length-1;x>0;x--){let p=Math.floor(r()*(x+1));[f[x],f[p]]=[f[p],f[x]]}return f},[o,l]=_p[t]||_p.normal,c=s?1:n>=l?3:n>=o?2:1;if(c===3)return Kh.slice();let u=i.length?i[i.length-1]:[],m=new Set(i.slice(1).flat()),d=a(Kh);if(c===1){let f=d.filter(p=>!m.has(p)&&!u.includes(p));return n<=4&&f.length?[f[0]]:[d.filter(p=>!(u.length===1&&u[0]===p))[0]||d[0]]}let h=d.slice(0,2);return u.length===2&&h.every(f=>u.includes(f))&&(h=[d[2],d[0]]),h}function Eb(n){let e=new Set(n.map(i=>Jh[i].good)),t=new Set(n.map(i=>Jh[i].bad));for(let i of[...e])t.has(i)&&(e.delete(i),t.delete(i));return{good:[...e],bad:[...t]}}function Cp(n,e){if(n===1)return["fluester"];let t=e.map(s=>Jh[s].ghosts),i=[];for(let s=0;s<3;s++)for(let r of t)r[s]&&i.push(r[s]);return i}function Ab(n,e,t,i=1,s=1,r=[],a=null){let o=Tp(n),l=Math.pow(xp.hpNight,n-1)*(1+xp.hpWave*(e-1)),c=Math.max(3,Math.round((6+2*e+Math.floor(n*.8))*s)),u=Math.max(3,Math.round(c*i)),m;if(a){let p=Cp(n,a),g=n===1?e>=2?1:0:Math.min(p.length,e+Math.max(0,a.length-1)),y=p.slice(0,g).filter(w=>!r.includes(w));m=[["gruebel",y.length?Math.max(1,4-y.length):5],...y.map((w,M)=>[w,M===y.length-1?3:2])]}else m=Ap.filter(([p,g,y])=>(n>g||n===g&&e>=y)&&!r.includes(p)).map(([p,,,g])=>[p,g]);let d=m.reduce((p,g)=>p+g[1],0),h=[],f=0,x=t()<.35;for(let p=0;p<u;p++){let g=t()*d,y=m[0][0];for(let[M,R]of m)if((g-=R)<0){y=M;break}h.push(p<c?[f,y,l]:[f,y,l,1]);let w=Ie[y].hp>100?1.2:0;f+=w+(x?p%5===4?3.2:.35:Math.max(.45,1.1-n*.03-e*.02))}return e===o&&n===ui?(h.push([f+2,"albtraum",l*(.7+n*.08)]),h.push([f+14,"grossalb",l*(.7+n*.08)*2.6])):e===o&&h.push([f+2,"albtraum",l*(n===1?.45:.7+n*.08)]),h}var xn={easy:{name:"Einfach",info:"Weniger Geister, keine mitwachsenden Wellen, schw\xE4chere und k\xFCrzere Handy-Buffs, 20 % mehr Mut, besondere Felder meist gut, 25 Ruhe.",lvl:0,count:.75,adapt:!1,max:1,buff:.7,dur:.5,ruhe:25,mut:1.2,tileGood:.75,tileBuff:1.15,tileBad:.7,gUp:1,gDown:2,gUpMul:.6,gDownMul:1.3},normal:{name:"Normal",info:"Wellen wachsen mit, bis 1,8-fach. Handy-Buffs wie gewohnt, 20 Ruhe.",lvl:1,count:1,adapt:!0,max:1.8,buff:1,dur:1,ruhe:20,mut:1,tileGood:.6,tileBuff:1,tileBad:1,gUp:1,gDown:1,gUpMul:1,gDownMul:1},hard:{name:"Hart",info:"25 % mehr Geister, Wellen wachsen bis 2,5-fach, Handy-Buffs 30 % st\xE4rker, 10 % weniger Mut, mehr schlechte Felder, jede Nacht ein Licht teurer und eines billiger, selten eines gesperrt, 20 Ruhe.",lvl:2,count:1.25,adapt:!0,max:2.5,buff:1.3,dur:1,ruhe:20,mut:.9,tileGood:.45,tileBuff:.85,tileBad:1.25,towerUp:1.3,towerDown:.85,lock:.25,gUp:2,gDown:1,gUpMul:1.3,gDownMul:.8},nightmare:{name:"Nightmare",info:"50 % mehr Geister, Wellen wachsen bis 3-fach und werden nie kleiner, Handy-Buffs 30 % st\xE4rker und dauerhaft, 20 % weniger Mut, meist schlechte Felder, Lichter teurer und manchmal eines gesperrt, 15 Ruhe.",lvl:3,count:1.5,adapt:!0,max:3,noDown:!0,buff:1.3,dur:1,perm:!0,ruhe:15,mut:.8,tileGood:.3,tileBuff:.7,tileBad:1.5,towerUp:1.5,towerDown:.85,lock:.5,gUp:2,gDown:1,gUpMul:1.6,gDownMul:.6}},Fa=["easy","normal","hard","nightmare"],yp=5,oi=[{id:"common",name:"Gew\xF6hnlich",w:60,color:14212328},{id:"rare",name:"Selten",w:25,color:5941503},{id:"epic",name:"Episch",w:11,color:11563263},{id:"legendary",name:"Legend\xE4r",w:4,color:16761402}],_s={power:{name:"St\xE4rke",vals:[.15,.3,.5,.8]},range:{name:"Reichweite",vals:[.1,.2,.3,.45]},speed:{name:"Tempo",vals:[.12,.25,.4,.6]}};function Cb(n,e,t,i){if(e<yp)return[];let s=$n(t^463333^e*977),r=n.W,a=n.H,o=[];for(let h of n.routes)for(let[f,x]of h.tiles)o.push([f,x]);let l=[];for(let h=0;h<a;h++)for(let f=0;f<r;f++){if(n.grid[h*r+f]!==qi)continue;let x=0;for(let[p,g]of o)(p-f)**2+(g-h)**2<=6.25&&x++;x&&l.push({x:f,y:h,v:x})}l.sort((h,f)=>f.v-h.v);let c=l.slice(0,Math.max(8,Math.round(l.length*.25))),u=Math.min(6,2+Math.floor((e-yp)/3)),m=[],d=oi.reduce((h,f)=>h+f.w,0);for(let h=0;h<u&&c.length;h++){let f=c.splice(Math.floor(s()*c.length),1)[0],x=s()<i.tileGood,p=s()*d,g=0;for(let E=0;E<oi.length;E++)if(p-=oi[E].w,p<=0){g=E;break}let y=Object.keys(_s),w=y[Math.floor(s()*y.length)],M=_s[w].vals[g],R=x?M*i.tileBuff:-Math.min(.7,M*.8*i.tileBad);m.push({x:f.x,y:f.y,good:x,rar:g,stat:w,v:Math.round(R*100)/100})}return m}var vp={hp:.25,speed:.15,dmg:.2};function Rb(n,e,t,i=null){if(n<2)return[];let s=$n(e^24663^n*6151),r=i?["gruebel",...Cp(n,i)]:Ap.filter(([,c])=>n>=c).map(([c])=>c),a=[],o=new Set,l=c=>{let u=s()<.25?"*":r[Math.floor(s()*r.length)],m=Object.keys(vp),d=m[Math.floor(s()*m.length)];o.has(u+d)&&(u="*"),o.add(u+d);let h=vp[d]*(c?t.gUpMul:t.gDownMul)*(u==="*"?.5:1),f=(c?1:-1)*(d==="dmg"?-1:1);a.push({type:u,stat:d,v:Math.round(f*Math.min(.6,h)*100)/100,up:c})};for(let c=0;c<(t.gUp||0);c++)l(!0);for(let c=0;c<(t.gDown||0);c++)l(!1);return a}function Pb(n,e,t){let i={cost:{},locked:null};if(!t.towerUp||n<2)return i;let s=$n(e^28899^n*4099),r=Ua.filter(o=>o!=="nachtlicht"),a=()=>r.splice(Math.floor(s()*r.length),1)[0];return i.cost[a()]=t.towerUp,i.cost[a()]=t.towerDown,t.lock&&s()<t.lock&&(i.locked=a()),i}function bp(n,e,t=1){if(!n||!n.length)return;let i=Math.max(1,Math.round(e*t)),s=n[n.length-1][0],r=n[0][2];for(let a=0;a<i;a++)n.push([s*(a+1)/(i+1)+.2,"schatten",r,1]);n.sort((a,o)=>a[0]-o[0])}var Dr={target:.5,gain:2,step:.5,min:.7,max:2.5},Na=class{constructor(e,t,i=0,s={}){this.night=e,this.seed=t,this.daily=!!s.daily,this.diffId=this.daily||!xn[s.diff]?"normal":s.diff,this.diff=xn[this.diffId],this.towerMods=Pb(e,t,this.diff),this.themes=Tb(e,t,this.diffId,s.themeHist||[],this.daily),this.advice=Eb(this.themes),this.ghostMods=Rb(e,t,this.diff,this.themes),this.charms=s.charms||[],this.cc=Sb(this.charms),this.weather=bb(e,t),this.level=xb(e,t),this.r=$n(t^2654435769),this.mut=wb(e)+i+30*(this.cc.spardose||0),this.maxRuhe=this.diff.ruhe+Math.round(2*(this.cc.kakao||0)),this.ruhe=this.maxRuhe,this.light={used:!1,t:0},this.phones=[],this.cleared=[],this.offer=null,this.nextMods={slow:0,dmg:0},this.waveMods={slow:0,dmg:0},this.wave=0,this.waves=Tp(e),this.towers=[],this.mines=[],this.mineR=$n(t^14970),this.ghosts=[],this.queue=[],this.waveTime=0,this.state="build",this.events=[],this.nextId=1,this.stats={killed:0,leaked:0,built:0,gold:0,cleared:0,light:0,phones:0},this.routesBySpawn=this.level.spawns.map((r,a)=>this.level.routes.filter(o=>o.spawn===a)),this.occupied=new Set,this.seen=new Set,this.scale=this.diff.adapt?Math.min(this.diff.max,Math.max(Dr.min,s.scale||1)):1,this.prog=[],this.lastProg=null,this.extraShadows=0,this.preview=this.makeWave(1),this.tileMods=Cb(this.level,e,t,this.diff)}tileModAt(e,t){return this.tileMods.find(i=>i.x===e&&i.y===t)}costOf(e){return Math.round(xt[e].cost*(this.towerMods.cost[e]||1))}isLocked(e){return this.towerMods.locked===e}gmod(e,t){let i=0;for(let s of this.ghostMods)s.stat===t&&(s.type==="*"||s.type===e)&&!Ie[e].gold&&(i+=s.v);return i}tileAt(e,t){let i=this.level;return e<0||t<0||e>=i.W||t>=i.H?-1:i.grid[t*i.W+e]}canBuild(e,t){return this.tileAt(e,t)===qi&&!this.occupied.has(e+","+t)}towerAt(e,t){return this.towers.find(i=>i.x===e&&i.y===t)}stats_(e){return this.statsFor(e.type,e.level,e.path,e.x,e.y)}statsFor(e,t,i,s,r){let a=Da(e,t,i),o=this.cc,l=this.weather,c=s!==void 0&&this.tileModAt(s,r);if(c){let u=1+c.v;c.stat==="power"?(a.dmg*=u,a.burn*=u,a.slow&&(a.slow=Math.min(.5,a.slow*u)),a.mark&&(a.mark*=u)):c.stat==="range"?a.range<50&&(a.range*=u):a.rate*=u}if(l==="vollmond"&&a.dtype==="licht"&&(a.range*=1.15),l==="nebel"&&(a.range*=.92),l==="gewitter"&&a.chain&&(a.chain+=1),e==="nachtlicht"&&o.kissen&&(a.range*=Math.pow(1.12,o.kissen)),a.dtype==="licht"&&o.sterne&&(a.dmg*=Math.pow(1.1,o.sterne),a.burn*=Math.pow(1.1,o.sterne)),a.dtype==="waerme"&&o.socken&&(a.dmg*=Math.pow(1.15,o.socken)),a.slow&&o.spieluhr&&(a.slow=Math.min(.45,a.slow+.05*o.spieluhr)),a.chain&&o.kerze&&(a.chain+=Math.round(o.kerze)),e==="tagebuch"&&o.lesezeichen&&(a.range*=Math.pow(1.15,o.lesezeichen)),s!==void 0&&e!=="kuscheltier"){let u=this.buffAt(s,r);u.dmg&&(a.dmg*=1+u.dmg,a.burn*=1+u.dmg,a.heat*=1+u.dmg,a.star*=1+u.dmg),u.rate&&(a.rate*=1+u.rate)}return this.state==="wave"&&this.waveMods.dmg&&(a.dmg*=1+this.waveMods.dmg,a.burn*=1+this.waveMods.dmg,a.heat*=1+this.waveMods.dmg,a.star*=1+this.waveMods.dmg),a}buffAt(e,t){let i={dmg:0,rate:0};for(let s of this.towers){if(s.type!=="kuscheltier"||s.x===e&&s.y===t)continue;let r=Da(s.type,s.level,s.path);(s.x-e)**2+(s.y-t)**2>r.range*r.range||(i.dmg=Math.max(i.dmg,r.buffDmg),i.rate=Math.max(i.rate,r.buffRate))}return i}upCost(e){return Math.round(vb(e.type,e.level)*(this.towerMods.cost[e.type]||1)*Math.pow(.9,this.cc.werkzeug||0))}clearCost(){return 25+5*this.night}clearClutter(e,t){let i=this.clearCost();return this.tileAt(e,t)!==li||this.mut<i||this.state==="won"||this.state==="lost"?!1:(this.mut-=i,this.level.grid[t*this.level.W+e]=qi,this.cleared.push([e,t]),this.stats.cleared++,!0)}canLight(){return this.state==="wave"&&this.wave>=3&&!this.light.used}useLight(){return this.canLight()?(this.light.used=!0,this.light.t=5,this.stats.light++,this.events.push({t:"light"}),!0):!1}phoneAt(e,t){return this.phones.find(i=>i.x===e&&i.y===t)}dismissPhone(e){return this.phones.includes(e)?(this.phones=this.phones.filter(t=>t!==e),this.stats.phones++,this.events.push({t:"phoneOff",p:e}),!0):!1}waveRng(e,t){return $n((this.seed^t)+e*7919)}rollOffer(){if(this.offer=null,this.night<2||this.wave>=this.waves)return;let e=this.waveRng(this.wave,65509);if(e()>.4)return;let t=gp[Math.floor(e()*gp.length)];this.offer={id:t,...Mb(t,this.night)}}canTakeOffer(){let e=this.offer;return!(!e||this.state!=="build"||e.cost&&this.mut<e.cost||e.id==="fotos"&&this.ruhe<=1)}answerOffer(e){let t=this.offer;if(!t||e&&!this.canTakeOffer())return!1;if(this.offer=null,!e)return!0;if(t.id==="klopf")this.mut+=t.mut,this.extraShadows+=2,bp(this.preview,2,this.scale);else if(t.id==="tee")this.mut-=t.cost,this.ruhe=Math.min(this.maxRuhe,this.ruhe+2);else if(t.id==="fenster")this.mut-=t.cost,this.nextMods.slow=.15;else if(t.id==="fotos")this.ruhe-=1,this.nextMods.dmg=.2;else if(t.id==="gruebeln"){this.mut+=t.mut;for(let i of this.preview)i[2]*=1.2}return!0}build(e,t,i){let s=this.costOf(e);if(this.isLocked(e)||!this.canBuild(t,i)||this.mut<s||this.state==="won"||this.state==="lost")return null;this.mut-=s;let r={id:this.nextId++,type:e,x:t,y:i,level:1,path:null,spent:s,cd:0,cd2:0,target:"first",aim:null};return this.towers.push(r),this.occupied.add(t+","+i),this.stats.built++,r}needsPath(e){return e.level===2&&!e.path}upgrade(e,t){if(e.level>=Xi||this.needsPath(e)&&t!=="a"&&t!=="b")return!1;let i=this.upCost(e);return this.mut<i?!1:(this.needsPath(e)&&(e.path=t),this.mut-=i,e.spent+=i,e.level++,!0)}sell(e){this.mut+=Qh(e.spent),this.towers=this.towers.filter(t=>t!==e),this.occupied.delete(e.x+","+e.y),this.mines=this.mines.filter(t=>t.owner!==e.x+","+e.y)}startWave(){if(this.state!=="build")return!1;this.wave++,this.offer=null,this.waveMods=this.nextMods,this.nextMods={slow:0,dmg:0},this.wave===1&&this.cc.teddy&&(this.waveMods.slow=Math.min(.5,this.waveMods.slow+.2*this.cc.teddy)),this.queue=this.preview||[];let e=this.waveRng(this.wave,24605),t=this.queue.length?this.queue[this.queue.length-1][0]:10;this.night>=2&&e()<.18&&(this.queue=this.queue.concat([[2+e()*Math.max(1,t-2),"gold",1]]).sort((i,s)=>i[0]-s[0])),this.phonePlan=[],this.night>=2&&e()<.5&&this.phonePlan.push([3+e()*Math.max(2,t*.6),this.pickPhone(e)]),this.night>=8&&e()<.35&&this.phonePlan.push([6+e()*Math.max(2,t*.7),this.pickPhone(e)]),this.phonePlan.sort((i,s)=>i[0]-s[0]),this.phoneR=this.waveRng(this.wave,51729),this.prog=[],this.waveTime=0;for(let i of this.towers)i.type==="traumfaenger"&&(i.charges=Da(i.type,i.level,i.path).charges);return this.state="wave",!0}spawnGhost(e,t,i,s){let r=Ie[e],a,o=0;if(i)a=i.route,o=i.d;else{let m=Math.floor(this.r()*this.level.spawns.length),d=this.routesBySpawn[m];a=r.flies?this.flyRoute(m):d[Math.floor(this.r()*d.length)]}let l=Math.round(r.hp*t*(1+this.gmod(e,"hp"))),c={id:this.nextId++,type:e,hp:l,max:l,route:a,d:o,extra:!!s,slow:0,stun:0,burn:0,burnDps:0,mark:0,visible:!r.invisible,shield:r.shield?Math.round(l*r.shield):0,shieldMax:r.shield?Math.round(l*r.shield):0,speed:r.speed*(.92+this.r()*.16)*(1+Math.min(.2,.01*(this.night-1)))*(1+this.gmod(e,"speed")),hpMul:t,x:0,y:0,alive:!0,summoned:0};this.place(c),this.ghosts.push(c);let u=!i&&!this.seen.has(e);return this.seen.add(e),this.events.push({t:i?"split":"spawn",g:c,isNew:u}),c}place(e){let t=e.route.tiles,i=Math.min(t.length-2,Math.floor(e.d)),s=Math.min(1,e.d-i),r=t[i],a=t[i+1];e.x=r[0]+(a[0]-r[0])*s,e.y=r[1]+(a[1]-r[1])*s,e.left=t.length-1-e.d}hurt(e,t,i,s={}){if(!e.alive||t<=0)return 0;let r=Ie[e.type],a=t*(i?r.res[i]??1:1)*(1+e.mark+(e.glueT>0?e.glueMark:0))*(1+this.gmod(e.type,"dmg"));if(s.dot||(e.lastHit=this.waveTime),r.boss&&s.bossMul&&(a*=s.bossMul),e.bf&&e.bf.news>0&&(a*=1-Math.min(.6,.3*this.diff.buff)),e.tsh>0){let o=Math.min(e.tsh,a);e.tsh-=o,a-=o}if(e.shield>0){let o=s.shieldMul||1,l=Math.min(e.shield,a*o);e.shield-=l,a-=l/o,e.shield<=0&&this.events.push({t:"shieldBreak",g:e})}return e.hp-=a,e.hp<=0&&this.kill(e),a}kill(e,t=!1){e.alive=!1;let i=Ie[e.type],s=(i.gold?40+8*this.night:i.reward*this.diff.mut)*(e.extra?0:1);i.gold||this.prog.push(e.d/(e.route.tiles.length-1)),this.mut+=Math.round(s*(this.weather==="nebel"?1.15:1)*Math.pow(1.15,this.cc.stein||0)),i.gold?this.stats.gold++:this.stats.killed++,this.events.push({t:"die",g:e});let r=t?0:i.splits||i.burst||0;for(let a=0;a<r;a++)this.spawnGhost("fluester",e.hpMul*(i.burst?.5:.8),{route:e.route,d:Math.max(0,e.d-.18*a)},e.extra)}inRange(e,t,i=!0){let s=[];for(let r of this.ghosts)r.alive&&(!i||r.visible)&&(r.x-e.x)**2+(r.y-e.y)**2<=t*t&&s.push(r);return s}sortFor(e,t){let i=e.type==="lampe"&&e.target==="first"&&!e.userSet?"strong":e.target,s=i==="strong"?r=>-(r.hp+r.shield):i==="last"?r=>-r.left:r=>r.left;return t.slice().sort((r,a)=>s(r)-s(a))}step(e){if(this.state==="wave"){for(this.waveTime+=e;this.queue.length&&this.queue[0][0]<=this.waveTime;){let[,t,i,s]=this.queue.shift();this.spawnGhost(t,i,null,s)}for(;this.phonePlan&&this.phonePlan.length&&this.phonePlan[0][0]<=this.waveTime;){let[,t]=this.phonePlan.shift(),i=this.placePhone(t);i&&(this.phones.push(i),this.events.push({t:"phone",p:i}))}this.stepPhones(e),this.light.t>0&&(this.light.t=Math.max(0,this.light.t-e));for(let t of this.ghosts)t.slow=0,t.mark=0,t.visible=!Ie[t.type].invisible&&!(t.bf&&t.bf.feed>0)||this.light.t>0;for(let t of this.towers){let i=this.stats_(t),s=xt[t.type].kind;if(s==="aura"){for(let r of this.inRange(t,i.range,!1))r.slow=Math.max(r.slow,i.slow*(1-(Ie[r.type].slowRes||0)));if(i.pause&&(t.cd2-=e,t.cd2<=0)){let r=this.sortFor({type:"x",target:"strong"},this.inRange(t,i.range).filter(a=>!Ie[a.type].boss))[0];r&&(r.stun=Math.max(r.stun,i.pause),t.cd2=4,this.events.push({t:"pause",tower:t,g:r}))}t.pulseCd=(t.pulseCd||0)-e,t.pulseCd<=0&&(t.pulseCd=2.5,this.events.push({t:"pulse",tower:t,range:i.range}))}else if(s==="support")for(let r of this.inRange(t,i.range,!1))r.visible=!0,r.mark=Math.max(r.mark,i.mark);else if(s==="zone"){let r=this.inRange(t,i.range,!1);for(let a of r)a.slow=Math.max(a.slow,i.slow*(1-(Ie[a.type].slowRes||0))),a.mark=Math.max(a.mark,i.mark),this.hurt(a,i.dmg*e,i.dtype,{dot:!0}),a.alive&&Ie[a.type].flies&&!a.grounded&&(a.grounded=!0,a.stun=Math.max(a.stun,i.ground),this.events.push({t:"ground",tower:t,g:a}));if(i.star&&(t.cd2-=e,t.cd2<=0)){let a=this.sortFor({type:"x",target:"strong"},r.filter(o=>o.alive))[0];a&&(t.cd2=3,t.aim=a,this.hurt(a,i.star,i.dtype,{}),this.events.push({t:"star",tower:t,to:{x:a.x,y:a.y},g:a}))}}else if(s==="catch"&&t.charges>0){let r=this.sortFor({type:"x",target:"strong"},this.inRange(t,i.range,!1).filter(a=>!Ie[a.type].boss&&!Ie[a.type].gold))[0];r&&(t.charges--,this.events.push({t:"catch",tower:t,g:r,to:{x:r.x,y:r.y}}),this.kill(r,!0),i.heal&&(this.ruhe=Math.min(this.maxRuhe,this.ruhe+i.heal)))}}for(let t of this.towers){let i=this.stats_(t),s=xt[t.type];if(s.kind==="aura"||s.kind==="support"||s.kind==="zone"||s.kind==="catch"||s.kind==="buff"||(t.cd-=e,t.cd>0))continue;if(s.kind==="mine"){let o=t.x+","+t.y;if(this.mines.filter(c=>c.owner===o).length<i.mines){let c=this.pathTilesNear(t,i.range).filter(([u,m])=>!this.mines.some(d=>d.x===u&&d.y===m));if(c.length){let[u,m]=c[Math.floor(this.mineR()*c.length)],d={x:u,y:m,owner:o};this.mines.push(d),this.events.push({t:"mine",tower:t,m:d}),t.cd=1/i.rate;continue}}t.cd=.3;continue}if(s.kind==="sleep"){let o=this.inRange(t,i.range,!1).filter(l=>Ie[l.type].slowRes!==1&&!(l.sleepImm>0));if(!o.length){t.cd=.2;continue}t.cd=1/i.rate;for(let l of o)l.stun=Math.max(l.stun,i.sleep),l.sleepImm=i.sleep+2.5;this.events.push({t:"sleep",tower:t,range:i.range,n:o.length});continue}if(s.kind==="drone"){let o=this.dronePos(t,i),l=new Set;for(let c of o)for(let u of this.ghosts)u.alive&&u.visible&&!l.has(u)&&(u.x-c.x)**2+(u.y-c.y)**2<=i.hitR*i.hitR&&l.add(u);if(!l.size){t.cd=.08,t.aim=null;continue}t.cd=1/i.rate;for(let c of l)this.hurt(c,i.dmg*(Ie[c.type].flies?2:1),i.dtype,{});t.aim=[...l][0],this.events.push({t:"drone",tower:t,pos:o});continue}let r=this.inRange(t,i.range);if(!r.length){t.aim=null;continue}t.cd=1/i.rate;let a={bossMul:i.bossMul,shieldMul:i.shieldMul};if(s.kind==="splash"){for(let o of r)this.hurt(o,i.dmg,i.dtype,a);this.events.push({t:"splash",tower:t,range:i.range})}else if(s.kind==="chain"){let o=this.sortFor(t,r)[0],l=[],c={x:t.x,y:t.y};for(let u=0;u<i.chain&&o;u++){l.push(o),this.events.push({t:"chain",tower:t,from:{...c},to:{x:o.x,y:o.y},first:u===0}),this.hurt(o,i.dmg*Math.pow(.88,u),i.dtype,a),i.stun&&Ie[o.type].slowRes!==1&&(o.stun=Math.max(o.stun,i.stun)),c={x:o.x,y:o.y};let m=o;o=this.ghosts.filter(d=>d.alive&&d.visible&&!l.includes(d)&&(d.x-m.x)**2+(d.y-m.y)**2<2.6).sort((d,h)=>(d.x-m.x)**2+(d.y-m.y)**2-((h.x-m.x)**2+(h.y-m.y)**2))[0]}t.aim=l[0]}else if(s.kind==="snipe"){let o=r.filter(c=>(c.x-t.x)**2+(c.y-t.y)**2>=i.minRange*i.minRange&&this.clearSight(t,c));if(!o.length){t.aim=null,t.cd=.2;continue}let l=this.sortFor(t,o)[0];if(t.aim=l,this.hurt(l,i.dmg,i.dtype,a),i.stun&&l.alive&&Ie[l.type].slowRes!==1&&(l.stun=Math.max(l.stun,i.stun)),i.splash)for(let c of this.ghosts)c!==l&&c.alive&&(c.x-l.x)**2+(c.y-l.y)**2<1.44&&this.hurt(c,i.dmg*i.splash,i.dtype,a);i.execute&&l.alive&&!Ie[l.type].boss&&l.hp/l.max<i.execute&&(l.hp=0,this.kill(l)),this.events.push({t:"snipe",tower:t,to:{x:l.x,y:l.y},g:l})}else if(s.kind==="beam"){let o=this.sortFor(t,r)[0];if(t.aim=o,i.pierce){let l=o.x-t.x,c=o.y-t.y,u=Math.hypot(l,c)||1,m=l/u,d=c/u;for(let h of this.ghosts){if(!h.alive||!h.visible)continue;let f=h.x-t.x,x=h.y-t.y,p=f*m+x*d;p<0||p>i.range||Math.abs(f*d-x*m)<.45&&this.hurt(h,i.dmg,i.dtype,a)}this.events.push({t:"beam",tower:t,to:{x:t.x+m*i.range,y:t.y+d*i.range},wide:!0})}else this.hurt(o,i.dmg,i.dtype,a),this.events.push({t:"beam",tower:t,to:{x:o.x,y:o.y},g:o})}else if(s.kind==="ignite"){let o=this.sortFor(t,r)[0];t.aim=o,this.hurt(o,i.dmg,i.dtype,a);let l=c=>{c.alive&&(c.heatMax=Math.max(c.heatMax||0,i.stacks),c.heat=Math.min(c.heatMax,(c.heat||0)+1),c.heatT=4,c.heatDps=Math.max(c.heatDps||0,i.heat))};l(o),i.spread&&this.ghosts.filter(c=>c!==o&&c.alive&&(c.x-o.x)**2+(c.y-o.y)**2<1.44).slice(0,i.spread).forEach(l),this.events.push({t:"shot",tower:t,to:{x:o.x,y:o.y},g:o})}else if(s.kind==="charge"){let o=this.sortFor(t,r).slice(0,i.targets);t.aim=o[0];for(let l of o)this.hurt(l,i.dmg,i.dtype,a),l.alive&&Ie[l.type].slowRes!==1&&(l.stun=Math.max(l.stun,i.stunAll)),this.events.push({t:"chain",tower:t,from:{x:t.x,y:t.y},to:{x:l.x,y:l.y},first:l===o[0]});this.events.push({t:"ring",tower:t,range:i.range})}else{let o=this.sortFor(t,r).slice(0,i.targets);t.aim=o[0];for(let l of o)this.hurt(l,i.dmg,i.dtype,a),i.burn&&l.alive&&(l.burn=3,l.burnDps=Math.max(l.burnDps,i.burn)),this.events.push({t:"shot",tower:t,to:{x:l.x,y:l.y},g:l})}}for(let t of this.ghosts){if(!t.alive)continue;let i=Ie[t.type];if(t.burn>0){if(t.burn-=e,this.hurt(t,t.burnDps*e,"licht",{dot:!0}),!t.alive)continue;t.burn<=0&&(t.burnDps=0)}if(t.heatT>0){if(t.heatT-=e,this.hurt(t,t.heat*t.heatDps*e,"waerme",{dot:!0}),!t.alive)continue;t.heatT<=0&&(t.heat=0,t.heatDps=0)}if(t.glueT>0&&(t.glueT-=e),t.sleepImm>0&&(t.sleepImm-=e),i.heal&&(t.healCd=(t.healCd||0)-e,t.healCd<=0)){t.healCd=1;for(let s of this.ghosts)s!==t&&s.alive&&!Ie[s.type].boss&&(s.x-t.x)**2+(s.y-t.y)**2<2.25&&(s.hp=Math.min(s.max,s.hp+s.max*i.heal));this.events.push({t:"heal",g:t})}if(i.summon){let s=t.hp/t.max,r=i.summonAt||[.5,.25];if(t.summoned<r.length&&s<r[t.summoned]){t.summoned++;let a=t.hpMul/(.7+this.night*.08)*1.1*(i.summonAt?1/2.6:1),o=i.summonAt?8:5;for(let l=0;l<o;l++)this.spawnGhost(l<3?"gruebel":"fluester",a,{route:t.route,d:Math.max(0,t.d-.5-l*.3)},t.extra);this.events.push({t:"summon",g:t})}}if(t.stun>0){t.stun-=e;continue}if(t.d+=t.speed*this.speedMul(t)*e,t.d>=t.route.tiles.length-1){t.alive=!1;let s=i.harm;if(i.gold){this.events.push({t:"goldGone",g:t});continue}this.ruhe=Math.max(0,this.ruhe-s),this.prog.push(1),this.stats.leaked++,(this.leakTypes||(this.leakTypes={}))[t.type]=(this.leakTypes[t.type]||0)+1,this.events.push({t:"leak",g:t,harm:s});continue}this.place(t),this.mines.length&&!i.flies&&this.checkMines(t)}if(this.ghosts=this.ghosts.filter(t=>t.alive),this.ruhe<=0){this.state="lost";return}!this.queue.length&&!this.ghosts.length&&(this.mut+=tu(this.wave),this.phones=[],this.phonePlan=[],this.light.t=0,this.waveMods={slow:0,dmg:0},this.adapt(),this.preview=this.wave<this.waves?this.makeWave(this.wave+1):null,this.preview&&this.extraShadows&&bp(this.preview,this.extraShadows,this.scale),this.wave>=this.waves?this.state="won":(this.state="build",this.rollOffer()),this.events.push({t:"waveEnd",wave:this.wave}))}}speedMul(e){let t=1-e.slow;if(e.glueT>0&&(t*=.5),this.light.t>0&&(t*=.5),this.weather==="regen"&&(t*=.92),this.waveMods.slow&&(t*=1-this.waveMods.slow),e.bf){let i=this.diff.buff;e.bf.msg>0&&(t*=1+.4*i),e.bf.alarm>0&&(t*=1+.25*i)}return t}pathTilesNear(e,t){let i=[],s=this.level,r=Math.ceil(t);for(let a=e.y-r;a<=e.y+r;a++)for(let o=e.x-r;o<=e.x+r;o++){if((o-e.x)**2+(a-e.y)**2>t*t)continue;this.tileAt(o,a)===Mp&&i.push([o,a])}return i}checkMines(e){for(let t=0;t<this.mines.length;t++){let i=this.mines[t];if((e.x-i.x)**2+(e.y-i.y)**2>.2)continue;let[s,r]=i.owner.split(",").map(Number),a=this.towerAt(s,r);if(this.mines.splice(t,1),!a)return;let o=this.stats_(a);for(let l of this.ghosts)!l.alive||Ie[l.type].flies||(l.x-i.x)**2+(l.y-i.y)**2>o.blast*o.blast||(this.hurt(l,o.dmg,o.dtype,{}),o.glue&&l.alive&&(l.glueT=o.glue,l.glueMark=.2));this.events.push({t:"boom",tower:a,m:i,blast:o.blast,glue:!!o.glue});return}}dronePos(e,t){let i=[],s=(this.waveTime||0)*1.6*t.spin+e.id;for(let r=0;r<t.drones;r++){let a=s+r*Math.PI*2/t.drones;i.push({x:e.x+Math.cos(a)*t.orbit,y:e.y+Math.sin(a)*t.orbit})}return i}clearSight(e,t){let i=t.x-e.x,s=t.y-e.y,r=Math.ceil(Math.hypot(i,s)*4);for(let a=1;a<r;a++){let o=Math.round(e.x+i*a/r),l=Math.round(e.y+s*a/r);if((o!==e.x||l!==e.y)&&this.tileAt(o,l)===li)return!1}return!0}sightShare(e,t,i=0){let s=0,r=0;for(let a of this.level.routes)for(let[o,l]of a.tiles)(o-e)**2+(l-t)**2<i*i||(s++,this.clearSight({x:e,y:t},{x:o,y:l})&&r++);return s?r/s:0}flyRoute(e){var t;return(t=this.flyRoutes||(this.flyRoutes=[]))[e]||(t[e]=(()=>{let[i,s]=this.level.spawns[e],[r,a]=this.level.goal,o=Math.max(2,Math.ceil(Math.hypot(r-i,a-s)*2)),l=[];for(let c=0;c<=o;c++)l.push([i+(r-i)*c/o,s+(a-s)*c/o]);return{spawn:e,tiles:l,len:l.length,fly:!0}})()),this.flyRoutes[e]}adapt(){if(!this.prog.length)return;let e=this.prog.reduce((i,s)=>i+s,0)/this.prog.length;if(this.lastProg=e,!this.diff.adapt)return;let t=Math.max(-Dr.step,Math.min(Dr.step,(Dr.target-e)*Dr.gain));this.diff.noDown&&(t=Math.max(0,t)),this.scale=Math.min(this.diff.max,Math.max(Dr.min,this.scale+t))}makeWave(e){return Ab(this.night,e,this.r,this.scale,this.diff.count,this.isLocked("tagebuch")?["verdraengt"]:[],this.themes)}pickPhone(e){let t=Object.entries(Yt).filter(([a,o])=>this.night>=o.from&&!(a==="feed"&&this.isLocked("tagebuch"))),i=(this.wave-1)/Math.max(1,this.waves-1),s=t.map(([a,o],l)=>o.w*(1+i*l*.5)),r=e()*s.reduce((a,o)=>a+o,0);for(let a=0;a<t.length;a++)if(r-=s[a],r<=0)return t[a][0];return t[t.length-1][0]}stepPhones(e){for(let t of this.phones){let i=Yt[t.kind];if(t.cd-=e,t.cd>0)continue;t.cd=i.every;let s=this.ghosts.filter(r=>r.alive&&(i.global||(t.x-r.x)**2+(t.y-r.y)**2<Nr*Nr));for(let r of s)this.buff(r,t.kind);this.events.push({t:"ping",p:t,n:s.length})}for(let t of this.ghosts)if(t.bf)for(let i in t.bf)t.bf[i]<=0||(t.bf[i]-=e,t.bf[i]<=0&&(t.bf[i]=0,i==="call"&&(t.tsh=0)))}buff(e,t){let i=Yt[t],s=e.bf||(e.bf={}),r=this.diff;s[t]=r.perm?1/0:Math.max(s[t]||0,i.dur*r.dur*(Ie[e.type].boss?.5:1)),t==="call"&&(e.tshMax=Math.round(e.max*.3*r.buff),e.tsh=Math.max(e.tsh||0,e.tshMax)),t==="news"&&(e.hp=Math.min(e.max,e.hp+e.max*.2*r.buff))}activeBuffs(){let e={};for(let t of this.ghosts)if(t.alive&&t.bf){for(let i in t.bf)if(t.bf[i]>0){let s=e[i]||(e[i]={n:0,t:0});s.n++,s.t=Math.max(s.t,t.bf[i])}}return e}placePhone(e="msg"){let t=this.level,i=this.phoneR||Math.random,s=[];for(let o of t.routes)for(let[l,c]of o.tiles.slice(2,-2))for(let[u,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=l+u,h=c+m;this.tileAt(d,h)===qi&&!this.occupied.has(d+","+h)&&!this.phoneAt(d,h)&&s.push([d,h])}if(!s.length)return null;let[r,a]=s[Math.floor(i()*s.length)];return{x:r,y:a,id:this.nextId++,kind:e,cd:1.5}}};var di=null,Ur=null,Ql=!1;try{Ql=localStorage.getItem("nachtlicht-mute")==="1"}catch{}var Rp={};function Lb(){if(!di){let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;di=new n,Ur=di.createGain(),Ur.gain.value=.25,Ur.connect(di.destination)}return di.state==="suspended"&&di.resume(),di}function Ke(n,e,{type:t="sine",vol:i=.3,slide:s=0,delay:r=0}={}){let a=Lb();if(!a)return;let o=a.currentTime+r,l=a.createOscillator(),c=a.createGain();l.type=t,l.frequency.setValueAtTime(n,o),s&&l.frequency.exponentialRampToValueAtTime(Math.max(30,n*s),o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(Ur),l.start(o),l.stop(o+e+.02)}var Ib={shot:()=>Ke(880+Math.random()*120,.06,{type:"triangle",vol:.05}),beam:()=>Ke(1300,.18,{type:"sawtooth",vol:.04,slide:.5}),chain:()=>Ke(1600+Math.random()*300,.08,{type:"square",vol:.025}),pop:()=>Ke(520+Math.random()*200,.16,{vol:.08,slide:2.2}),leak:()=>{Ke(110,.5,{type:"sawtooth",vol:.12,slide:.6}),Ke(70,.35,{vol:.2,delay:.05})},build:()=>{Ke(440,.08,{type:"triangle",vol:.1}),Ke(660,.12,{type:"triangle",vol:.1,delay:.06})},sell:()=>Ke(660,.18,{type:"triangle",vol:.08,slide:.5}),no:()=>Ke(160,.12,{type:"square",vol:.05}),start:()=>{Ke(220,.5,{vol:.08,slide:1.5})},wave:()=>[523,659,784].forEach((n,e)=>Ke(n,.25,{type:"triangle",vol:.07,delay:e*.09})),boss:()=>{Ke(55,1.4,{type:"sawtooth",vol:.12,slide:.8}),Ke(58,1.4,{type:"sawtooth",vol:.1,slide:.8})},win:()=>[392,523,659,784,1046].forEach((n,e)=>Ke(n,.5,{type:"triangle",vol:.08,delay:e*.12})),phone:()=>{Ke(1320,.07,{type:"square",vol:.04}),Ke(1320,.07,{type:"square",vol:.04,delay:.12})},ping:()=>{Ke(1760,.05,{type:"sine",vol:.035}),Ke(2200,.06,{type:"sine",vol:.03,delay:.07})},alarm:()=>{for(let n=0;n<4;n++)Ke(n%2?1046:1318,.09,{type:"square",vol:.035,delay:n*.11})},phoneOff:()=>Ke(500,.08,{type:"triangle",vol:.06,slide:.6}),light:()=>{Ke(1800,.03,{type:"square",vol:.06}),Ke(260,.6,{vol:.08,slide:1.4,delay:.03})},gold:()=>[784,988,1175,1568].forEach((n,e)=>Ke(n,.18,{type:"triangle",vol:.07,delay:e*.05})),heart:()=>{Ke(60,.12,{vol:.25,slide:.7}),Ke(55,.12,{vol:.18,slide:.7,delay:.18})},thunder:()=>{Ke(45,1.6,{type:"sawtooth",vol:.06,slide:.6}),Ke(70,.9,{type:"square",vol:.03,slide:.5,delay:.1})},charm:()=>[659,784,1046].forEach((n,e)=>Ke(n,.3,{type:"sine",vol:.08,delay:e*.08})),ach:()=>[523,784,1046,1318].forEach((n,e)=>Ke(n,.22,{type:"triangle",vol:.07,delay:e*.07})),clear:()=>Ke(300,.2,{type:"triangle",vol:.08,slide:1.8}),lullaby:()=>[784,659,587,523].forEach((n,e)=>Ke(n,.22,{type:"sine",vol:.05,delay:e*.13})),ring:()=>{for(let n=0;n<6;n++)Ke(n%2?2093:2349,.05,{type:"square",vol:.025,delay:n*.05})},boom:()=>{Ke(90+Math.random()*30,.25,{type:"sawtooth",vol:.07,slide:.4}),Ke(400,.08,{vol:.05,slide:.3})},blub:()=>Ke(240+Math.random()*60,.12,{vol:.05,slide:1.8}),catch:()=>[523,698,880].forEach((n,e)=>Ke(n,.2,{type:"sine",vol:.06,delay:e*.06})),star:()=>Ke(2600,.3,{type:"sine",vol:.04,slide:.3}),buzz:()=>Ke(180+Math.random()*40,.08,{type:"sawtooth",vol:.02}),lose:()=>[300,240,190,150].forEach((n,e)=>Ke(n,.45,{type:"sawtooth",vol:.06,delay:e*.18}))};function ze(n){if(Ql)return;let e=performance.now();if(!(e-(Rp[n]||0)<45)){Rp[n]=e;try{Ib[n]?.()}catch{}}}function Lp(n){Ql=n;try{localStorage.setItem("nachtlicht-mute",n?"1":"0")}catch{}}var nu=()=>Ql,Hs=null,Pp=!1;function iu(n){n===Pp||!di||(Pp=n,Hs||(Hs=di.createBiquadFilter(),Hs.type="lowpass",Hs.frequency.value=2e4,Ur.disconnect(),Ur.connect(Hs),Hs.connect(di.destination)),Hs.frequency.setTargetAtTime(n?900:2e4,di.currentTime,.4))}var Oa={de:"Deutsch",en:"English",es:"Espa\xF1ol",fr:"Fran\xE7ais"},Db={de:"de-DE",en:"en-US",es:"es-ES",fr:"fr-FR"};function Dp(){let n=typeof navigator<"u"&&(navigator.languages||[navigator.language])||[];for(let e of n){let t=String(e||"").slice(0,2).toLowerCase();if(Oa[t])return t}return"de"}var Ip={de:{sNight:"Nacht",sWave:"Welle",sRuhe:"Ruhe",sMut:"Mut",locked:"gesperrt",nightMods:"Preise der Lichter heute Nacht:",ghostMods:"Geister heute Nacht:",fSight:"Sieht vom Weg",allGhosts:"Alle",gHp:"Leben",gSpeed:"Tempo",gArmor:"Panzer",gPrice:"Preis",gDmgLess:"nehmen {p} % weniger Schaden",gDmgMore:"nehmen {p} % mehr Schaden",ghostModsBanner:"Die Geister haben heute eigene St\xE4rken und Schw\xE4chen, siehe oben links.",lockedTip:"{name} ist heute Nacht gesperrt.",tileGood:"Buff",tileBad:"Debuff",tileTip:"Besonderes Feld \xB7 {k} ({r}): {v} {s} f\xFCr das Licht hier.",tileHere:"{v} {s} auf diesem Feld.",tilesBanner:"{n} besondere Felder leuchten heute Nacht.",towerUpBanner:"{name} kostet heute {p} % mehr.",towerDownBanner:"{name} kostet heute {p} % weniger.",towerLockBanner:"{name} ist heute gesperrt.",sWege:"Wege",sRoom:"Zimmer",tRuhe:"Kommt ein Geist bis zum Bett, verlierst du Ruhe. Bei 0: Panikattacke.",tMut:"Mut bekommst du f\xFCr jeden aufgel\xF6sten Geist und jede geschaffte Welle.",tWege:"Wie viele verschiedene Wege zum Bett f\xFChren",tRoom:"Kennung dieses Zimmers. Bleibt gleich, bis die Nacht geschafft ist, auch nach Neuladen.",autoLong:"automatisch",autoShort:"Auto",tAuto:"Automatisch: Die n\xE4chste Welle startet nach 4 s von selbst. Der Ring zeigt, wann.",info:"Beschreibungen",tInfo:"Beschreibungen unter den Lichtern ein- und ausblenden (I)",pause:"Pause",resume:"Weiter",speed:"Tempo \xD7{s}",gfxFull:"Grafik: voll",gfxLow:"Grafik: einfach",tGfx:"Einfache Grafik: ohne Schatten, weniger Effekte, l\xE4uft fl\xFCssiger auf schwachen Ger\xE4ten",gfxHint:"Ruckelt es? Im \u2699-Men\xFC gibt es eine einfache Grafik, die fl\xFCssiger l\xE4uft.",soundOn:"Ton an",soundOff:"Ton aus",tPlay:"Spielen",tMore:"Mehr",tHow:"So geht\u2019s",newRunT:"Neuer Durchlauf",subCont:({d:n,c:e})=>`Dein Durchlauf \xB7 ${n}${e?` \xB7 ${e} Talisman${e>1?"e":""}`:""}`,subNew:"Ab Nacht 1, Schwierigkeit w\xE4hlen",subNewWarn:"Ab Nacht 1, ersetzt deinen jetzigen Durchlauf",subDaily:"{d} \xB7 ein Zimmer f\xFCr alle, eigene Bestenliste",themeLbl:"Thema",theme_dunkel:"Dunkle Ecken",theme_karussell:"Gedankenkarussell",theme_sturm:"Sorgensturm",goodVs:"gut dagegen",badVs:"wirkt kaum",badVsMild:"wirkt etwas schw\xE4cher",newGhosts:"Neu in dieser Nacht",newGhostsGo:"Verstanden",tRecGood:"Heute Nacht empfohlen",tRecBad:"Heute Nacht schwach",weakTonight:"schwach heute Nacht",news:"Neuigkeiten",tipsReset:"Tipps nochmal zeigen",tipsDone:"Tipps kommen wieder",tut_build:"Benutze deinen Mut, um Lichter zu kaufen, und stell sie an den Weg, damit die Geister nicht bis zu deinem Bett kommen.",tut_start:"Gut! Stell noch mehr Lichter, wenn du magst. Bist du bereit, starte die erste Welle.",tut_upgrade:"Geschafft! Klick ein Licht an, um es mit Mut aufzuwerten. Ab Stufe III w\xE4hlst du einen von zwei Wegen. Mit \u201EAuto\u201C starten die Wellen von selbst.",tut_leak:"Ein Geist hat dein Bett erreicht und dich Ruhe gekostet. Ist deine Ruhe aufgebraucht, kommt die Panikattacke.",tutOk:"Verstanden",startWave:"Welle {n} starten",waveRunning:"Welle l\xE4uft \u2026",waveLeft:"Diese Welle noch:",nextWave:"N\xE4chste Welle:",lastWaveDone:"Letzte Welle geschafft, gleich ist Morgen.",invisible:"(unsichtbar)",resLbl:"Schaden",tVer:"Live-Version",local:"(lokal)",updTitle:"Neue Version da",updText:"Es gibt eine neuere Version von Nachtlicht. Neu laden? Dein Spielstand bleibt erhalten, es geht mit der n\xE4chsten Welle weiter.",updLater:"Sp\xE4ter",updNow:"Neu laden",lang:"Sprache",bossBig:"Der gro\xDFe Albtraum ist da. Halt durch bis zum Morgen.",boss:"Ein Albtraum kommt.",newGhost:"Neu: {name}. {info}",summon:"Der Albtraum ruft Verst\xE4rkung.",waveDone:"Welle {w} geschafft \xB7 +{b} Mut",whisperBig:"Du warst nie gut genug. Du wirst es nie sein.",whisperBoss:"Was, wenn es nie aufh\xF6rt?",tapAgain:"Nochmal tippen zum Bauen.",cantBuild:"Hier kann man nicht bauen.",tapNext:"{name}: Tippe auf das n\xE4chste Feld.",tapFree:"Tippe auf ein freies Feld.",noMut:"Nicht genug Mut.",wege:({n,sp:e})=>n===1?"Ein Weg f\xFChrt zu deinem Bett.":`${n} Wege f\xFChren zu deinem Bett${e>1?`, aus ${e} Schr\xE4nken`:""}. Du musst entscheiden, was du sch\xFCtzt.`,lastNight:"Die letzte Nacht. {wege} Am Ende wartet der gro\xDFe Albtraum.",nightBanner:({n,endless:e,wege:t})=>`Nacht ${n}${e?" (endlos)":""} \xB7 ${t}`,tFirst:"Vorderster",tLast:"Hinterster",tStrong:"St\xE4rkster",close:"Schlie\xDFen",level:"Stufe",path:"Pfad",pathHint:"Ab Stufe III w\xE4hlst du einen Pfad. Das gilt bis zum Verkaufen.",fDtype:"Schadensart",fDmg:"Schaden",fRate:"pro Sekunde",fRange:"Reichweite",fSlow:"Bremst",fChain:"Spr\xFCnge",fSleep:"Schlaf",fEvery:"Alle",fHeat:"Glut/s",fStacks:"Max. Gluten",fSpread:"Gluten daneben",fMines:"Blasen",fBlast:"Explosion",fGlue:"Kleben",fStar:"Sternschnuppe",fBuffDmg:"Schaden daneben",fBuffRate:"Tempo daneben",fCharges:"F\xE4nge/Welle",fHeal:"Ruhe je Fang",fDrones:"Drohnen",fTargets:"Ziele",fBurn:"Brennen/s",fMark:"Mehr Schaden",fPause:"Anhalten",aim:"Ziel:",upgrade:"Verbessern",maxLevel:"H\xF6chste Stufe",sell:"Verkaufen",intro:"Es ist sp\xE4t, und du kannst nicht schlafen. Aus dem Schrank kriechen Gr\xFCbelgeister, Zweifel und Schatten und wollen zu deinem Bett. Stell Lichter auf, atme ruhig und halt sie auf, bis es Morgen wird.",introNote:"F\xFCnfzehn N\xE4chte bis zum Morgen, danach geht es auf Wunsch endlos weiter. Jede Nacht ist ein neues, zuf\xE4lliges Zimmer. Sp\xE4ter gibt es \xF6fter mehrere Wege zum Bett: Dann reicht dein Mut nicht f\xFCr alles, und du musst w\xE4hlen.",hBuild:"<b>Bauen:</b> Licht unten w\xE4hlen (oder 1\u20136), dann auf ein freies Feld klicken. Mit Umschalt mehrere bauen.",hTower:"<b>Licht anklicken:</b> verbessern (U), verkaufen (V), Ziel w\xE4hlen. Ab Stufe III w\xE4hlst du einen von zwei Pfaden.",hDtypes:"<b>Schadensarten:</b> Licht, Funken, W\xE4rme. Manche Geister halten eine Art besser aus.",hDtypesTouch:"Tippe auf die Geister in der Vorschau oben.",hDtypesMouse:"Fahr \xFCber die Geister in der Vorschau oben links.",hMobile:"<b>Handy:</b> Licht unten w\xE4hlen, Feld antippen (zeigt die Reichweite), nochmal tippen baut. Ein Finger dreht, zwei Finger zoomen und schieben.",hCamera:"<b>Kamera:</b> ziehen dreht, Mausrad zoomt, rechte Taste schiebt.",hKeys:"<b>Leertaste</b> pausiert, <b>Enter</b> startet die n\xE4chste Welle, <b>F</b> \xE4ndert das Tempo, <b>I</b> blendet die Beschreibungen ein und aus.",cont:({n,w:e})=>`Weiter bei Nacht ${n}${e?`, Welle ${e}`:""}`,newRun:"Nacht 1 beginnen",board:"Bestenliste",best:"L\xE4ngste \xFCberstandene Nacht: {n}",bestDone:" \xB7 Du hast den Morgen schon einmal erreicht.",boardNote:"Sortiert nach \xFCberstandenen N\xE4chten, dann Welle, dann wenig verlorener Ruhe. \u2600 = den Morgen erreicht.",lbLabel:"In die Bestenliste eintragen:",lbPh:"Dein Name",lbSend:"Eintragen",lbNeedName:"Gib einen Namen ein.",lbSending:"Wird eingetragen \u2026",lbDone:"Eingetragen.",lbLoading:"Bestenliste wird geladen \u2026",lbEmpty:"Noch niemand eingetragen.",cName:"Name",cDiff:"Stufe",diffTitle:"Schwierigkeit",diffNote:"Eine andere Stufe startet einen neuen Durchlauf ab Nacht 1. Zur\xFCck \xE4ndert nichts.",menuDiff:"Schwierigkeit: {d}",cNights:"N\xE4chte",cWave:"Welle",cLeaked:"Ruhe verloren",morning:"Den Morgen erreicht",back:"Zur\xFCck",lbUnreachable:"Bestenliste nicht erreichbar",lbWait:"Bitte kurz warten.",lbFailed:"Eintragen hat nicht geklappt.",mTitle:"Morgen.",mText1:"Die Sonne kommt durchs Fenster. Die Geister sind nicht f\xFCr immer weg, das sind sie nie. Aber du wei\xDFt jetzt, wie man das Licht anl\xE4sst.",mText2:"F\xFCnfzehn N\xE4chte. {k} Geister aufgel\xF6st, {l} kamen bis zum Bett, und du bist trotzdem aufgestanden.",mNote:"Du kannst hier aufh\xF6ren. Oder weiter wach bleiben: Ab jetzt wird jede Nacht ein bisschen dunkler, ohne Ende.",endless:"Endlos weiterspielen",restart:"Von vorn",menu:"Men\xFC",wTitle:"Die Nacht ist vorbei.",wText:({k:n,l:e})=>`Drau\xDFen wird es hell. ${n} Geister hast du aufgel\xF6st${e?`, ${e} sind bis zum Bett gekommen`:", keiner kam bis zum Bett"}.`,wCarry:"Du nimmst <b>{b} Mut</b> in die n\xE4chste Nacht mit. Sie wird dunkler.",wLast:"Die n\xE4chste Nacht ist die letzte.",nightBtn:"Nacht {n}",lTitle:"Panikattacke.",lText:"Zu viele Gedanken auf einmal. Du hast Nacht {n} bis Welle {w} durchgehalten und {k} Geister aufgel\xF6st.",lNote:"Das ist okay. Atme. Versuch es nochmal im gleichen Zimmer, oder fang von vorn an.",retry:"Nacht {n} nochmal",settings:"Men\xFC",shop:"Lichter",tShop:"Kaufmen\xFC auf- und zuklappen",catHelp:"Hilfe",descShort:"Texte",bpBtn:"\u23F8 beim Bauen",tBp:"Spiel pausiert, solange du baust",bpNote:"Solange das Fach offen ist oder du ein Licht setzt, pausiert das Spiel. Mit \u201E\u23F8 beim Bauen\u201C schaltest du das jederzeit ab.",bpKeep:"Passt so",bpOff:"Nicht pausieren",infoList:"Welle & Nacht",tInfoList:"Was noch kommt, Buffs und Preise dieser Nacht ein- und ausblenden",tInfoPin:"Anheften: Liste bleibt immer sichtbar",sWeather:"Wetter",sCharms:"Talismane",light:"Licht",tLight:"Lichtschalter: einmal pro Nacht ab Welle 3. 5 s lang sind alle Geister halb so schnell und sichtbar (L).",lightOn:"Licht an!",lightLater:"Der Lichtschalter geht ab Welle 3, einmal pro Nacht.",tonight:"heute Nacht",weatherNote:"Das Wetter wechselt jede Nacht zuf\xE4llig. Die erste Nacht ist immer klar.",phonePaused:"In der Pause geht das nicht.",phoneMsg:"Ein Handy leuchtet auf und gibt Geistern in der N\xE4he Buffs. Antippen schaltet es stumm.",buffsLbl:"Buffs:",scaleTip:"Geisterzahl passt sich an: Je weniger weit die Geister kommen, desto mehr kommen in der n\xE4chsten Welle. Zus\xE4tzliche Geister geben keinen Mut.",scaleLast:"Letzte Welle kamen sie im Schnitt {p} % weit.",k_socken:"Dreckige Socken",k_waesche:"Kleiderhaufen",k_decke:"Bettw\xE4sche",k_korb:"W\xE4schekorb",k_buecher:"B\xFCcherstapel",k_schuhe:"Schuhe",clutterDesc:"Hier kann man nicht bauen. R\xE4um auf, dann ist das Feld frei.",clearBtn:"Wegr\xE4umen",offerAuto:"Ohne Antwort startet die Welle in {s} s.",quit:"Beenden",restartNight:"Nacht neu starten",restartDaily:"Zimmer neu starten",sure:"Wirklich? Nochmal klicken",toRun:"Zum normalen Durchlauf",saveCode:"Spielstand-Code",codeInfo:"Mit diesem Code l\xE4dst du deinen Spielstand in einem anderen Browser. Er bleibt immer gleich und wird nach jeder \xC4nderung automatisch gesichert. Wer den Code kennt, kann den Spielstand laden.",codeSynced:"Zuletzt gesichert: {t}",codeSaving:"Wird gesichert \u2026",copy:"Kopieren",copied:"Kopiert",codeLoadLbl:"Code aus einem anderen Browser laden:",loadBtn:"Laden",codeBad:"Der Code hat 8 Zeichen.",codeWarn:"Der Spielstand in diesem Browser wird ersetzt.",codeNone:"Zu diesem Code gibt es keinen Spielstand.",offerTitle:"Zwischendurch",take:"Annehmen",skip:"Lieber nicht",weatherBanner:"{name}: {info}",charmTitle:"Such dir einen Talisman aus",charmEff:"wirkt {e}\xD7",charmNote:"Talismane gelten bis zum Ende dieses Durchlaufs und lassen sich stapeln. Jeder weitere gleiche wirkt nur halb so stark, und was du schon hast, kommt seltener. Du kannst bis zum Start der n\xE4chsten Nacht umw\xE4hlen.",charmNone:"Noch keine Talismane.",charmPicked:"Mitgenommen: {name}",daily:"T\xE4gliches Zimmer",dailyNote:"Ein Zimmer pro Tag, f\xFCr alle gleich: Nacht {n} ohne Mitgebrachtes. Pro Name z\xE4hlt dein bester Versuch.",dailyBanner:"T\xE4gliches Zimmer {day} \xB7 {wege}",dailyWon:"Zimmer geschafft!",dailyLost:"Vorbei.",dailyText:"Welle {w} von {n}, {r} Ruhe \xFCbrig, {k} Geister aufgel\xF6st.",dailyAgain:"Nochmal versuchen",dailyTomorrow:"Morgen gibt es ein neues Zimmer.",boardAll:"Gesamt",lbAllLvl:"Alle",liveTag:"live",liveTip:"Dieser Run l\xE4uft gerade, der Stand wird nach jeder Welle aktualisiert.",liveName:"Name f\xFCr die Bestenliste (optional): Dein Run steht dann live drin und wird nach jeder Welle aktualisiert.",boardToday:"Heute",cRuhe:"Ruhe",achTitle:"Errungenschaften",achUnlocked:"Errungenschaft: {name}",hNew:"<b>Nachts:</b> Lichtschalter (L) einmal pro Nacht, Kram anklicken zum Wegr\xE4umen, leuchtende Handys antippen. Zwischen den Wellen gibt es manchmal Angebote, nach jeder Nacht einen Talisman."},en:{sNight:"Night",sWave:"Wave",sRuhe:"Calm",sMut:"Courage",locked:"locked",nightMods:"Light prices tonight:",ghostMods:"Ghosts tonight:",fSight:"Path in sight",allGhosts:"All",gHp:"life",gSpeed:"speed",gArmor:"armor",gPrice:"price",gDmgLess:"take {p} % less damage",gDmgMore:"take {p} % more damage",ghostModsBanner:"Tonight the ghosts have their own strengths and weaknesses, see top left.",lockedTip:"{name} is locked tonight.",tileGood:"buff",tileBad:"debuff",tileTip:"Special tile \xB7 {k} ({r}): {v} {s} for the light here.",tileHere:"{v} {s} on this tile.",tilesBanner:"{n} special tiles glow tonight.",towerUpBanner:"{name} costs {p} % more tonight.",towerDownBanner:"{name} costs {p} % less tonight.",towerLockBanner:"{name} is locked tonight.",sWege:"Paths",sRoom:"Room",tRuhe:"When a ghost reaches your bed, you lose calm. At 0: panic attack.",tMut:"You earn courage for every ghost you dissolve and every wave you survive.",tWege:"How many different paths lead to the bed",tRoom:"ID of this room. Stays the same until you finish the night, even after reloading.",autoLong:"automatic",autoShort:"Auto",tAuto:"Automatic: the next wave starts by itself after 4 s. The ring shows when.",info:"Descriptions",tInfo:"Show or hide descriptions under the lights (I)",pause:"Pause",resume:"Resume",speed:"Speed \xD7{s}",gfxFull:"Graphics: full",gfxLow:"Graphics: simple",tGfx:"Simple graphics: no shadows, fewer effects, runs smoother on weak devices",gfxHint:"Choppy? The \u2699 menu has simple graphics that run smoother.",soundOn:"Sound on",soundOff:"Sound off",tPlay:"Play",tMore:"More",tHow:"How to play",newRunT:"New run",subCont:({d:n,c:e})=>`Your run \xB7 ${n}${e?` \xB7 ${e} charm${e>1?"s":""}`:""}`,subNew:"From night 1, pick a difficulty",subNewWarn:"From night 1, replaces your current run",subDaily:"{d} \xB7 one room for everyone, own leaderboard",themeLbl:"Theme",theme_dunkel:"Dark Corners",theme_karussell:"Thought Carousel",theme_sturm:"Worry Storm",goodVs:"good against it",badVs:"barely works",badVsMild:"works a bit less",newGhosts:"New tonight",newGhostsGo:"Got it",tRecGood:"Recommended tonight",tRecBad:"Weak tonight",weakTonight:"weak tonight",news:"What\u2019s new",tipsReset:"Show tips again",tipsDone:"Tips will show again",tut_build:"Use your courage to buy lights and place them along the path so the ghosts never reach your bed.",tut_start:"Nice! Place more lights if you like. When you are ready, start the first wave.",tut_upgrade:"Made it! Click a light to upgrade it with courage. From level III you pick one of two paths. With \u201CAuto\u201D waves start by themselves.",tut_leak:"A ghost reached your bed and cost you calm. When your calm runs out, the panic attack comes.",tutOk:"Got it",startWave:"Start wave {n}",waveRunning:"Wave running \u2026",waveLeft:"Left this wave:",nextWave:"Next wave:",lastWaveDone:"Last wave done, morning is almost here.",invisible:"(invisible)",resLbl:"Damage",tVer:"Live version",local:"(local)",updTitle:"New version available",updText:"There is a newer version of Nachtlicht. Reload? Your progress is kept and you continue with the next wave.",updLater:"Later",updNow:"Reload",lang:"Language",bossBig:"The Great Nightmare is here. Hold on until morning.",boss:"A nightmare is coming.",newGhost:"New: {name}. {info}",summon:"The nightmare calls for backup.",waveDone:"Wave {w} done \xB7 +{b} courage",whisperBig:"You were never good enough. You never will be.",whisperBoss:"What if it never stops?",tapAgain:"Tap again to build.",cantBuild:"You can\u2019t build here.",tapNext:"{name}: tap the next tile.",tapFree:"Tap a free tile.",noMut:"Not enough courage.",wege:({n,sp:e})=>n===1?"One path leads to your bed.":`${n} paths lead to your bed${e>1?`, from ${e} closets`:""}. You have to decide what to protect.`,lastNight:"The last night. {wege} The Great Nightmare waits at the end.",nightBanner:({n,endless:e,wege:t})=>`Night ${n}${e?" (endless)":""} \xB7 ${t}`,tFirst:"First",tLast:"Last",tStrong:"Strongest",close:"Close",level:"Level",path:"Path",pathHint:"From level III you pick a path. It stays until you sell.",fDtype:"Damage type",fDmg:"Damage",fRate:"per second",fRange:"Range",fSlow:"Slows",fChain:"Jumps",fSleep:"Sleep",fEvery:"Every",fHeat:"Ember/s",fStacks:"Max embers",fSpread:"Embers nearby",fMines:"Bubbles",fBlast:"Blast",fGlue:"Sticky",fStar:"Shooting star",fBuffDmg:"Damage nearby",fBuffRate:"Speed nearby",fCharges:"Catches/wave",fHeal:"Calm per catch",fDrones:"Drones",fTargets:"Targets",fBurn:"Burn/s",fMark:"Extra damage",fPause:"Freeze",aim:"Target:",upgrade:"Upgrade",maxLevel:"Max level",sell:"Sell",intro:"It\u2019s late and you can\u2019t sleep. Brooding ghosts, doubts and shadows crawl out of the closet and head for your bed. Set up lights, breathe calmly and hold them off until morning.",introNote:"Fifteen nights until morning, then you can keep going endlessly if you like. Every night is a new, random room. Later there are more often several paths to the bed: your courage won\u2019t cover everything, and you have to choose.",hBuild:"<b>Build:</b> pick a light below (or 1\u20136), then click a free tile. Hold Shift to build several.",hTower:"<b>Click a light:</b> upgrade (U), sell (V), choose a target. From level III you pick one of two paths.",hDtypes:"<b>Damage types:</b> light, sparks, warmth. Some ghosts resist one type better.",hDtypesTouch:"Tap the ghosts in the preview at the top.",hDtypesMouse:"Hover the ghosts in the preview at the top left.",hMobile:"<b>Phone:</b> pick a light below, tap a tile (shows the range), tap again to build. One finger rotates, two fingers zoom and pan.",hCamera:"<b>Camera:</b> drag rotates, mouse wheel zooms, right button pans.",hKeys:"<b>Space</b> pauses, <b>Enter</b> starts the next wave, <b>F</b> changes speed, <b>I</b> shows or hides descriptions.",cont:({n,w:e})=>`Continue at night ${n}${e?`, wave ${e}`:""}`,newRun:"Begin night 1",board:"Leaderboard",best:"Longest night survived: {n}",bestDone:" \xB7 You have reached the morning before.",boardNote:"Sorted by nights survived, then wave, then least calm lost. \u2600 = reached the morning.",lbLabel:"Add to the leaderboard:",lbPh:"Your name",lbSend:"Submit",lbNeedName:"Enter a name.",lbSending:"Submitting \u2026",lbDone:"Submitted.",lbLoading:"Loading leaderboard \u2026",lbEmpty:"Nobody here yet.",cName:"Name",cDiff:"Level",diffTitle:"Difficulty",diffNote:"Picking a difficulty starts a new run from night 1. Back changes nothing.",menuDiff:"Difficulty: {d}",cNights:"Nights",cWave:"Wave",cLeaked:"Calm lost",morning:"Reached the morning",back:"Back",lbUnreachable:"Leaderboard unreachable",lbWait:"Please wait a moment.",lbFailed:"Submitting didn\u2019t work.",mTitle:"Morning.",mText1:"The sun comes through the window. The ghosts aren\u2019t gone forever, they never are. But now you know how to keep the light on.",mText2:"Fifteen nights. {k} ghosts dissolved, {l} reached the bed, and you got up anyway.",mNote:"You can stop here. Or stay awake: from now on every night gets a little darker, without end.",endless:"Keep playing endlessly",restart:"Start over",menu:"Menu",wTitle:"The night is over.",wText:({k:n,l:e})=>`It\u2019s getting light outside. You dissolved ${n} ghosts${e?`, ${e} made it to the bed`:", none made it to the bed"}.`,wCarry:"You take <b>{b} courage</b> into the next night. It will be darker.",wLast:"The next night is the last one.",nightBtn:"Night {n}",lTitle:"Panic attack.",lText:"Too many thoughts at once. You held out in night {n} until wave {w} and dissolved {k} ghosts.",lNote:"That\u2019s okay. Breathe. Try again in the same room, or start over.",retry:"Night {n} again",settings:"Menu",shop:"Lights",tShop:"Expand or collapse the shop",catHelp:"Support",descShort:"Texts",bpBtn:"\u23F8 while building",tBp:"The game pauses while you build",bpNote:"While this drawer is open or you are placing a light, the game pauses. Turn it off any time with \u201C\u23F8 while building\u201D.",bpKeep:"Fine",bpOff:"Don\u2019t pause",infoList:"Wave & night",tInfoList:"Show or hide what is coming, buffs and prices of this night",tInfoPin:"Pin: list always stays visible",sWeather:"Weather",sCharms:"Charms",light:"Light",tLight:"Light switch: once per night from wave 3. For 5 s all ghosts are half as fast and visible (L).",lightOn:"Lights on!",lightLater:"The light switch works from wave 3, once per night.",tonight:"tonight",weatherNote:"The weather changes randomly every night. The first night is always clear.",phonePaused:"Not while paused.",phoneMsg:"A phone lights up and buffs nearby ghosts. Tap it to silence it.",buffsLbl:"Buffs:",scaleTip:"The ghost count adapts: the less far ghosts get, the more come next wave. Extra ghosts give no courage.",scaleLast:"Last wave they got {p} % of the way on average.",k_socken:"Dirty socks",k_waesche:"Pile of clothes",k_decke:"Bedding",k_korb:"Laundry basket",k_buecher:"Stack of books",k_schuhe:"Shoes",clutterDesc:"You can\u2019t build here. Tidy up and the tile is free.",clearBtn:"Tidy up",offerAuto:"Without an answer the wave starts in {s} s.",quit:"Quit",restartNight:"Restart night",restartDaily:"Restart room",sure:"Sure? Click again",toRun:"Back to the regular run",saveCode:"Save code",codeInfo:"Use this code to load your progress in another browser. It never changes and is saved automatically after every change. Anyone who knows the code can load the save.",codeSynced:"Last saved: {t}",codeSaving:"Saving \u2026",copy:"Copy",copied:"Copied",codeLoadLbl:"Load a code from another browser:",loadBtn:"Load",codeBad:"The code has 8 characters.",codeWarn:"The progress in this browser will be replaced.",codeNone:"There is no save for this code.",offerTitle:"Meanwhile",take:"Accept",skip:"Rather not",weatherBanner:"{name}: {info}",charmTitle:"Pick a charm",charmEff:"counts {e}\xD7",charmNote:"Charms last until the end of this run and stack. Each extra copy works only half as well, and charms you already have show up less often. You can change your pick until the next night starts.",charmNone:"No charms yet.",charmPicked:"Taken: {name}",daily:"Daily room",dailyNote:"One room per day, the same for everyone: night {n} with nothing carried over. Your best attempt per name counts.",dailyBanner:"Daily room {day} \xB7 {wege}",dailyWon:"Room cleared!",dailyLost:"It\u2019s over.",dailyText:"Wave {w} of {n}, {r} calm left, {k} ghosts dissolved.",dailyAgain:"Try again",dailyTomorrow:"There\u2019s a new room tomorrow.",boardAll:"All time",lbAllLvl:"All",liveTag:"live",liveTip:"This run is in progress; it updates after every wave.",liveName:"Name for the leaderboard (optional): your run shows up live and updates after every wave.",boardToday:"Today",cRuhe:"Calm",achTitle:"Achievements",achUnlocked:"Achievement: {name}",hNew:"<b>At night:</b> light switch (L) once per night, click clutter to tidy it up, tap glowing phones. Between waves there are sometimes offers, after each night a charm."},es:{sNight:"Noche",sWave:"Oleada",sRuhe:"Calma",sMut:"Valor",locked:"bloqueada",nightMods:"Precios de las luces esta noche:",ghostMods:"Fantasmas esta noche:",fSight:"Camino a la vista",allGhosts:"Todos",gHp:"vida",gSpeed:"velocidad",gArmor:"armadura",gPrice:"precio",gDmgLess:"reciben un {p} % menos de da\xF1o",gDmgMore:"reciben un {p} % m\xE1s de da\xF1o",ghostModsBanner:"Esta noche los fantasmas tienen sus propias fuerzas y debilidades, mira arriba a la izquierda.",lockedTip:"{name} est\xE1 bloqueada esta noche.",tileGood:"mejora",tileBad:"penalizaci\xF3n",tileTip:"Casilla especial \xB7 {k} ({r}): {v} {s} para la luz de aqu\xED.",tileHere:"{v} {s} en esta casilla.",tilesBanner:"{n} casillas especiales brillan esta noche.",towerUpBanner:"{name} cuesta un {p} % m\xE1s esta noche.",towerDownBanner:"{name} cuesta un {p} % menos esta noche.",towerLockBanner:"{name} est\xE1 bloqueada esta noche.",sWege:"Caminos",sRoom:"Cuarto",tRuhe:"Si un fantasma llega a tu cama, pierdes calma. Con 0: ataque de p\xE1nico.",tMut:"Ganas valor por cada fantasma que disuelves y cada oleada que superas.",tWege:"Cu\xE1ntos caminos distintos llevan a la cama",tRoom:"C\xF3digo de este cuarto. No cambia hasta que superes la noche, aunque recargues.",autoLong:"autom\xE1tico",autoShort:"Auto",tAuto:"Autom\xE1tico: la siguiente oleada empieza sola tras 4 s. El anillo muestra cu\xE1ndo.",info:"Descripciones",tInfo:"Mostrar u ocultar las descripciones de las luces (I)",pause:"Pausa",resume:"Seguir",speed:"Velocidad \xD7{s}",gfxFull:"Gr\xE1ficos: completos",gfxLow:"Gr\xE1ficos: simples",tGfx:"Gr\xE1ficos simples: sin sombras, menos efectos, va m\xE1s fluido en equipos lentos",gfxHint:"\xBFVa a tirones? En el men\xFA \u2699 hay gr\xE1ficos simples m\xE1s fluidos.",soundOn:"Sonido s\xED",soundOff:"Sonido no",tPlay:"Jugar",tMore:"M\xE1s",tHow:"C\xF3mo se juega",newRunT:"Nueva partida",subCont:({d:n,c:e})=>`Tu partida \xB7 ${n}${e?` \xB7 ${e} amuleto${e>1?"s":""}`:""}`,subNew:"Desde la noche 1, elige la dificultad",subNewWarn:"Desde la noche 1, sustituye tu partida actual",subDaily:"{d} \xB7 un cuarto para todos, clasificaci\xF3n propia",themeLbl:"Tema",theme_dunkel:"Rincones oscuros",theme_karussell:"Carrusel de ideas",theme_sturm:"Tormenta de preocupaciones",goodVs:"eficaz contra \xE9l",badVs:"apenas funciona",badVsMild:"funciona algo peor",newGhosts:"Nuevo esta noche",newGhostsGo:"Entendido",tRecGood:"Recomendado esta noche",tRecBad:"D\xE9bil esta noche",weakTonight:"d\xE9bil esta noche",news:"Novedades",tipsReset:"Mostrar consejos otra vez",tipsDone:"Los consejos volver\xE1n",tut_build:"Usa tu valor para comprar luces y col\xF3calas junto al camino para que los fantasmas no lleguen a tu cama.",tut_start:"\xA1Bien! Coloca m\xE1s luces si quieres. Cuando est\xE9s listo, empieza la primera oleada.",tut_upgrade:"\xA1Lo lograste! Haz clic en una luz para mejorarla con valor. Desde el nivel III eliges uno de dos caminos. Con \xABAuto\xBB las oleadas empiezan solas.",tut_leak:"Un fantasma lleg\xF3 a tu cama y te cost\xF3 calma. Si se acaba la calma, llega el ataque de p\xE1nico.",tutOk:"Entendido",startWave:"Empezar oleada {n}",waveRunning:"Oleada en curso \u2026",waveLeft:"Quedan en esta oleada:",nextWave:"Siguiente oleada:",lastWaveDone:"\xDAltima oleada superada, ya casi amanece.",invisible:"(invisible)",resLbl:"Da\xF1o",tVer:"Versi\xF3n publicada",local:"(local)",updTitle:"Nueva versi\xF3n",updText:"Hay una versi\xF3n m\xE1s nueva de Nachtlicht. \xBFRecargar? Tu partida se guarda y sigues con la siguiente oleada.",updLater:"M\xE1s tarde",updNow:"Recargar",lang:"Idioma",bossBig:"La Gran Pesadilla est\xE1 aqu\xED. Aguanta hasta el amanecer.",boss:"Se acerca una pesadilla.",newGhost:"Nuevo: {name}. {info}",summon:"La pesadilla pide refuerzos.",waveDone:"Oleada {w} superada \xB7 +{b} de valor",whisperBig:"Nunca fuiste suficiente. Nunca lo ser\xE1s.",whisperBoss:"\xBFY si nunca termina?",tapAgain:"Toca otra vez para construir.",cantBuild:"Aqu\xED no se puede construir.",tapNext:"{name}: toca la siguiente casilla.",tapFree:"Toca una casilla libre.",noMut:"No tienes suficiente valor.",wege:({n,sp:e})=>n===1?"Un camino lleva a tu cama.":`${n} caminos llevan a tu cama${e>1?`, desde ${e} armarios`:""}. Tienes que decidir qu\xE9 proteges.`,lastNight:"La \xFAltima noche. {wege} Al final espera la Gran Pesadilla.",nightBanner:({n,endless:e,wege:t})=>`Noche ${n}${e?" (sin fin)":""} \xB7 ${t}`,tFirst:"Primero",tLast:"\xDAltimo",tStrong:"M\xE1s fuerte",close:"Cerrar",level:"Nivel",path:"Rama",pathHint:"Desde el nivel III eliges una rama. Se mantiene hasta que lo vendas.",fDtype:"Tipo de da\xF1o",fDmg:"Da\xF1o",fRate:"por segundo",fRange:"Alcance",fSlow:"Frena",fChain:"Saltos",fSleep:"Sue\xF1o",fEvery:"Cada",fHeat:"Brasa/s",fStacks:"Brasas m\xE1x.",fSpread:"Brasas al lado",fMines:"Burbujas",fBlast:"Explosi\xF3n",fGlue:"Pegajoso",fStar:"Estrella fugaz",fBuffDmg:"Da\xF1o al lado",fBuffRate:"Ritmo al lado",fCharges:"Capturas/oleada",fHeal:"Calma por captura",fDrones:"Drones",fTargets:"Objetivos",fBurn:"Quemadura/s",fMark:"Da\xF1o extra",fPause:"Detener",aim:"Objetivo:",upgrade:"Mejorar",maxLevel:"Nivel m\xE1ximo",sell:"Vender",intro:"Es tarde y no puedes dormir. Del armario salen fantasmas rumiantes, dudas y sombras que quieren llegar a tu cama. Pon luces, respira con calma y detenlos hasta que amanezca.",introNote:"Quince noches hasta el amanecer; despu\xE9s, si quieres, sigues sin fin. Cada noche es un cuarto nuevo y aleatorio. M\xE1s adelante suele haber varios caminos a la cama: tu valor no alcanza para todo y tendr\xE1s que elegir.",hBuild:"<b>Construir:</b> elige una luz abajo (o 1\u20136) y haz clic en una casilla libre. Con May\xFAs construyes varias.",hTower:"<b>Clic en una luz:</b> mejorar (U), vender (V), elegir objetivo. Desde el nivel III eliges una de dos ramas.",hDtypes:"<b>Tipos de da\xF1o:</b> luz, chispas, calor. Algunos fantasmas resisten mejor un tipo.",hDtypesTouch:"Toca los fantasmas en la vista previa de arriba.",hDtypesMouse:"Pasa el rat\xF3n por los fantasmas en la vista previa arriba a la izquierda.",hMobile:"<b>M\xF3vil:</b> elige una luz abajo, toca una casilla (muestra el alcance) y vuelve a tocar para construir. Un dedo gira, dos dedos hacen zoom y desplazan.",hCamera:"<b>C\xE1mara:</b> arrastrar gira, la rueda hace zoom, el bot\xF3n derecho desplaza.",hKeys:"<b>Espacio</b> pausa, <b>Intro</b> empieza la siguiente oleada, <b>F</b> cambia la velocidad, <b>I</b> muestra u oculta las descripciones.",cont:({n,w:e})=>`Seguir en la noche ${n}${e?`, oleada ${e}`:""}`,newRun:"Empezar la noche 1",board:"Clasificaci\xF3n",best:"Noche m\xE1s larga superada: {n}",bestDone:" \xB7 Ya llegaste al amanecer una vez.",boardNote:"Ordenado por noches superadas, luego oleada, luego menos calma perdida. \u2600 = lleg\xF3 al amanecer.",lbLabel:"Apuntarse en la clasificaci\xF3n:",lbPh:"Tu nombre",lbSend:"Apuntar",lbNeedName:"Escribe un nombre.",lbSending:"Apuntando \u2026",lbDone:"Listo.",lbLoading:"Cargando clasificaci\xF3n \u2026",lbEmpty:"Todav\xEDa no hay nadie.",cName:"Nombre",cDiff:"Nivel",diffTitle:"Dificultad",diffNote:"Elegir una dificultad empieza una partida nueva desde la noche 1. Volver no cambia nada.",menuDiff:"Dificultad: {d}",cNights:"Noches",cWave:"Oleada",cLeaked:"Calma perdida",morning:"Lleg\xF3 al amanecer",back:"Volver",lbUnreachable:"No se puede acceder a la clasificaci\xF3n",lbWait:"Espera un momento.",lbFailed:"No se pudo apuntar.",mTitle:"Amanece.",mText1:"El sol entra por la ventana. Los fantasmas no se han ido para siempre, nunca se van. Pero ahora sabes c\xF3mo dejar la luz encendida.",mText2:"Quince noches. {k} fantasmas disueltos, {l} llegaron a la cama, y aun as\xED te levantaste.",mNote:"Puedes parar aqu\xED. O seguir en vela: a partir de ahora cada noche es un poco m\xE1s oscura, sin fin.",endless:"Seguir sin fin",restart:"Empezar de nuevo",menu:"Men\xFA",wTitle:"La noche ha terminado.",wText:({k:n,l:e})=>`Fuera empieza a clarear. Has disuelto ${n} fantasmas${e?`, ${e} llegaron a la cama`:", ninguno lleg\xF3 a la cama"}.`,wCarry:"Te llevas <b>{b} de valor</b> a la siguiente noche. Ser\xE1 m\xE1s oscura.",wLast:"La pr\xF3xima noche es la \xFAltima.",nightBtn:"Noche {n}",lTitle:"Ataque de p\xE1nico.",lText:"Demasiados pensamientos a la vez. Aguantaste la noche {n} hasta la oleada {w} y disolviste {k} fantasmas.",lNote:"No pasa nada. Respira. Int\xE9ntalo otra vez en el mismo cuarto o empieza de nuevo.",retry:"Repetir noche {n}",settings:"Men\xFA",shop:"Luces",tShop:"Abrir o cerrar la tienda",catHelp:"Apoyo",descShort:"Textos",bpBtn:"\u23F8 al construir",tBp:"El juego se pausa mientras construyes",bpNote:"Mientras este caj\xF3n est\xE1 abierto o colocas una luz, el juego se pausa. Desact\xEDvalo cuando quieras con \xAB\u23F8 al construir\xBB.",bpKeep:"Vale",bpOff:"No pausar",infoList:"Oleada y noche",tInfoList:"Mostrar u ocultar lo que viene, mejoras y precios de esta noche",tInfoPin:"Fijar: la lista siempre visible",sWeather:"Tiempo",sCharms:"Amuletos",light:"Luz",tLight:"Interruptor: una vez por noche desde la oleada 3. Durante 5 s todos los fantasmas van a mitad de velocidad y se ven (L).",lightOn:"\xA1Luz!",lightLater:"El interruptor funciona desde la oleada 3, una vez por noche.",tonight:"esta noche",weatherNote:"El tiempo cambia al azar cada noche. La primera noche siempre est\xE1 despejada.",phonePaused:"No se puede durante la pausa.",phoneMsg:"Un m\xF3vil se ilumina y potencia a los fantasmas cercanos. T\xF3calo para silenciarlo.",buffsLbl:"Mejoras:",scaleTip:"El n\xFAmero de fantasmas se adapta: cuanto menos avanzan, m\xE1s vienen en la siguiente oleada. Los fantasmas extra no dan valor.",scaleLast:"En la \xFAltima oleada avanzaron de media un {p} %.",k_socken:"Calcetines sucios",k_waesche:"Mont\xF3n de ropa",k_decke:"Ropa de cama",k_korb:"Cesto de ropa",k_buecher:"Pila de libros",k_schuhe:"Zapatos",clutterDesc:"Aqu\xED no se puede construir. Ordena y la casilla queda libre.",clearBtn:"Recoger",offerAuto:"Sin respuesta, la oleada empieza en {s} s.",quit:"Salir",restartNight:"Reiniciar noche",restartDaily:"Reiniciar cuarto",sure:"\xBFSeguro? Pulsa otra vez",toRun:"Volver a la partida normal",saveCode:"C\xF3digo de partida",codeInfo:"Con este c\xF3digo cargas tu partida en otro navegador. Nunca cambia y se guarda solo tras cada cambio. Quien conozca el c\xF3digo puede cargar la partida.",codeSynced:"Guardado por \xFAltima vez: {t}",codeSaving:"Guardando \u2026",copy:"Copiar",copied:"Copiado",codeLoadLbl:"Cargar un c\xF3digo de otro navegador:",loadBtn:"Cargar",codeBad:"El c\xF3digo tiene 8 caracteres.",codeWarn:"Se reemplazar\xE1 la partida de este navegador.",codeNone:"No hay ninguna partida con este c\xF3digo.",offerTitle:"Mientras tanto",take:"Aceptar",skip:"Mejor no",weatherBanner:"{name}: {info}",charmTitle:"Elige un amuleto",charmEff:"cuenta {e}\xD7",charmNote:"Los amuletos duran hasta el final de esta partida y se acumulan. Cada copia extra funciona solo la mitad, y los que ya tienes salen menos. Puedes cambiar tu elecci\xF3n hasta que empiece la pr\xF3xima noche.",charmNone:"A\xFAn no tienes amuletos.",charmPicked:"Te llevas: {name}",daily:"Cuarto del d\xEDa",dailyNote:"Un cuarto al d\xEDa, igual para todos: noche {n} sin nada acumulado. Cuenta tu mejor intento por nombre.",dailyBanner:"Cuarto del d\xEDa {day} \xB7 {wege}",dailyWon:"\xA1Cuarto superado!",dailyLost:"Se acab\xF3.",dailyText:"Oleada {w} de {n}, {r} de calma restante, {k} fantasmas disueltos.",dailyAgain:"Intentar otra vez",dailyTomorrow:"Ma\xF1ana habr\xE1 un cuarto nuevo.",boardAll:"General",lbAllLvl:"Todas",liveTag:"en vivo",liveTip:"Esta partida est\xE1 en curso; se actualiza tras cada oleada.",liveName:"Nombre para la clasificaci\xF3n (opcional): tu partida aparece en vivo y se actualiza tras cada oleada.",boardToday:"Hoy",cRuhe:"Calma",achTitle:"Logros",achUnlocked:"Logro: {name}",hNew:"<b>De noche:</b> interruptor de luz (L) una vez por noche, haz clic en los trastos para recogerlos, toca los m\xF3viles que brillan. Entre oleadas a veces hay ofertas, tras cada noche un amuleto."},fr:{sNight:"Nuit",sWave:"Vague",sRuhe:"Calme",sMut:"Courage",locked:"bloqu\xE9e",nightMods:"Prix des lumi\xE8res cette nuit :",ghostMods:"Fant\xF4mes cette nuit :",fSight:"Chemin en vue",allGhosts:"Tous",gHp:"vie",gSpeed:"vitesse",gArmor:"armure",gPrice:"prix",gDmgLess:"subissent {p} % de d\xE9g\xE2ts en moins",gDmgMore:"subissent {p} % de d\xE9g\xE2ts en plus",ghostModsBanner:"Cette nuit, les fant\xF4mes ont leurs propres forces et faiblesses, voir en haut \xE0 gauche.",lockedTip:"{name} est bloqu\xE9e cette nuit.",tileGood:"bonus",tileBad:"malus",tileTip:"Case sp\xE9ciale \xB7 {k} ({r}) : {v} {s} pour la lumi\xE8re ici.",tileHere:"{v} {s} sur cette case.",tilesBanner:"{n} cases sp\xE9ciales brillent cette nuit.",towerUpBanner:"{name} co\xFBte {p} % de plus cette nuit.",towerDownBanner:"{name} co\xFBte {p} % de moins cette nuit.",towerLockBanner:"{name} est bloqu\xE9e cette nuit.",sWege:"Chemins",sRoom:"Chambre",tRuhe:"Quand un fant\xF4me atteint ton lit, tu perds du calme. \xC0 0 : crise de panique.",tMut:"Tu gagnes du courage pour chaque fant\xF4me dissip\xE9 et chaque vague tenue.",tWege:"Combien de chemins diff\xE9rents m\xE8nent au lit",tRoom:"Code de cette chambre. Il reste le m\xEAme jusqu\u2019\xE0 la fin de la nuit, m\xEAme apr\xE8s rechargement.",autoLong:"automatique",autoShort:"Auto",tAuto:"Automatique : la vague suivante d\xE9marre seule apr\xE8s 4 s. L\u2019anneau indique quand.",info:"Descriptions",tInfo:"Afficher ou masquer les descriptions sous les lumi\xE8res (I)",pause:"Pause",resume:"Reprendre",speed:"Vitesse \xD7{s}",gfxFull:"Graphismes : complets",gfxLow:"Graphismes : simples",tGfx:"Graphismes simples : sans ombres, moins d\u2019effets, plus fluide sur les appareils lents",gfxHint:"\xC7a saccade ? Le menu \u2699 propose des graphismes simples plus fluides.",soundOn:"Son activ\xE9",soundOff:"Son coup\xE9",tPlay:"Jouer",tMore:"Plus",tHow:"Comment jouer",newRunT:"Nouvelle partie",subCont:({d:n,c:e})=>`Ta partie \xB7 ${n}${e?` \xB7 ${e} porte-bonheur`:""}`,subNew:"D\xE8s la nuit 1, choisis la difficult\xE9",subNewWarn:"D\xE8s la nuit 1, remplace ta partie en cours",subDaily:"{d} \xB7 une chambre pour tous, classement \xE0 part",themeLbl:"Th\xE8me",theme_dunkel:"Coins sombres",theme_karussell:"Man\xE8ge des pens\xE9es",theme_sturm:"Temp\xEAte de soucis",goodVs:"efficace contre lui",badVs:"peu efficace",badVsMild:"un peu moins efficace",newGhosts:"Nouveau cette nuit",newGhostsGo:"Compris",tRecGood:"Recommand\xE9 cette nuit",tRecBad:"Faible cette nuit",weakTonight:"faible cette nuit",news:"Nouveaut\xE9s",tipsReset:"Revoir les conseils",tipsDone:"Les conseils reviendront",tut_build:"Utilise ton courage pour acheter des lumi\xE8res et place-les le long du chemin pour que les fant\xF4mes n\u2019atteignent pas ton lit.",tut_start:"Bien ! Place d\u2019autres lumi\xE8res si tu veux. Quand tu es pr\xEAt, lance la premi\xE8re vague.",tut_upgrade:"R\xE9ussi ! Clique sur une lumi\xE8re pour l\u2019am\xE9liorer avec du courage. D\xE8s le niveau III, tu choisis l\u2019une de deux voies. Avec \xAB Auto \xBB, les vagues d\xE9marrent toutes seules.",tut_leak:"Un fant\xF4me a atteint ton lit et t\u2019a co\xFBt\xE9 du calme. Quand ton calme est \xE9puis\xE9, c\u2019est la crise de panique.",tutOk:"Compris",startWave:"Lancer la vague {n}",waveRunning:"Vague en cours \u2026",waveLeft:"Encore dans cette vague :",nextWave:"Vague suivante :",lastWaveDone:"Derni\xE8re vague tenue, le matin arrive.",invisible:"(invisible)",resLbl:"D\xE9g\xE2ts",tVer:"Version en ligne",local:"(local)",updTitle:"Nouvelle version",updText:"Une version plus r\xE9cente de Nachtlicht est disponible. Recharger ? Ta partie est gard\xE9e et tu reprends \xE0 la vague suivante.",updLater:"Plus tard",updNow:"Recharger",lang:"Langue",bossBig:"Le Grand Cauchemar est l\xE0. Tiens bon jusqu\u2019au matin.",boss:"Un cauchemar arrive.",newGhost:"Nouveau : {name}. {info}",summon:"Le cauchemar appelle des renforts.",waveDone:"Vague {w} tenue \xB7 +{b} courage",whisperBig:"Tu n\u2019as jamais \xE9t\xE9 \xE0 la hauteur. Tu ne le seras jamais.",whisperBoss:"Et si \xE7a ne s\u2019arr\xEAtait jamais ?",tapAgain:"Touche encore pour construire.",cantBuild:"Impossible de construire ici.",tapNext:"{name} : touche la case suivante.",tapFree:"Touche une case libre.",noMut:"Pas assez de courage.",wege:({n,sp:e})=>n===1?"Un chemin m\xE8ne \xE0 ton lit.":`${n} chemins m\xE8nent \xE0 ton lit${e>1?`, depuis ${e} placards`:""}. Tu dois choisir ce que tu prot\xE8ges.`,lastNight:"La derni\xE8re nuit. {wege} Le Grand Cauchemar attend \xE0 la fin.",nightBanner:({n,endless:e,wege:t})=>`Nuit ${n}${e?" (sans fin)":""} \xB7 ${t}`,tFirst:"Premier",tLast:"Dernier",tStrong:"Plus fort",close:"Fermer",level:"Niveau",path:"Voie",pathHint:"Au niveau III tu choisis une voie. Elle reste jusqu\u2019\xE0 la vente.",fDtype:"Type de d\xE9g\xE2ts",fDmg:"D\xE9g\xE2ts",fRate:"par seconde",fRange:"Port\xE9e",fSlow:"Ralentit",fChain:"Rebonds",fSleep:"Sommeil",fEvery:"Toutes les",fHeat:"Braise/s",fStacks:"Braises max",fSpread:"Braises \xE0 c\xF4t\xE9",fMines:"Bulles",fBlast:"Explosion",fGlue:"Collant",fStar:"\xC9toile filante",fBuffDmg:"D\xE9g\xE2ts \xE0 c\xF4t\xE9",fBuffRate:"Cadence \xE0 c\xF4t\xE9",fCharges:"Captures/vague",fHeal:"Calme par capture",fDrones:"Drones",fTargets:"Cibles",fBurn:"Br\xFBlure/s",fMark:"D\xE9g\xE2ts en plus",fPause:"Immobilise",aim:"Cible :",upgrade:"Am\xE9liorer",maxLevel:"Niveau max",sell:"Vendre",intro:"Il est tard et tu n\u2019arrives pas \xE0 dormir. Du placard sortent des fant\xF4mes ruminants, des doutes et des ombres qui veulent atteindre ton lit. Installe des lumi\xE8res, respire calmement et retiens-les jusqu\u2019au matin.",introNote:"Quinze nuits jusqu\u2019au matin, ensuite tu peux continuer sans fin si tu veux. Chaque nuit est une nouvelle chambre al\xE9atoire. Plus tard, il y a plus souvent plusieurs chemins vers le lit : ton courage ne suffit pas pour tout, et tu dois choisir.",hBuild:"<b>Construire :</b> choisis une lumi\xE8re en bas (ou 1\u20136), puis clique sur une case libre. Avec Maj, construis-en plusieurs.",hTower:"<b>Clic sur une lumi\xE8re :</b> am\xE9liorer (U), vendre (V), choisir la cible. Au niveau III tu choisis une voie parmi deux.",hDtypes:"<b>Types de d\xE9g\xE2ts :</b> lumi\xE8re, \xE9tincelles, chaleur. Certains fant\xF4mes r\xE9sistent mieux \xE0 un type.",hDtypesTouch:"Touche les fant\xF4mes dans l\u2019aper\xE7u en haut.",hDtypesMouse:"Survole les fant\xF4mes dans l\u2019aper\xE7u en haut \xE0 gauche.",hMobile:"<b>Mobile :</b> choisis une lumi\xE8re en bas, touche une case (montre la port\xE9e), touche encore pour construire. Un doigt fait pivoter, deux doigts zooment et d\xE9placent.",hCamera:"<b>Cam\xE9ra :</b> glisser fait pivoter, la molette zoome, le bouton droit d\xE9place.",hKeys:"<b>Espace</b> met en pause, <b>Entr\xE9e</b> lance la vague suivante, <b>F</b> change la vitesse, <b>I</b> affiche ou masque les descriptions.",cont:({n,w:e})=>`Reprendre \xE0 la nuit ${n}${e?`, vague ${e}`:""}`,newRun:"Commencer la nuit 1",board:"Classement",best:"Plus longue nuit tenue : {n}",bestDone:" \xB7 Tu as d\xE9j\xE0 atteint le matin une fois.",boardNote:"Tri\xE9 par nuits tenues, puis vague, puis le moins de calme perdu. \u2600 = a atteint le matin.",lbLabel:"S\u2019inscrire au classement :",lbPh:"Ton nom",lbSend:"Inscrire",lbNeedName:"Entre un nom.",lbSending:"Inscription \u2026",lbDone:"C\u2019est fait.",lbLoading:"Chargement du classement \u2026",lbEmpty:"Personne pour l\u2019instant.",cName:"Nom",cDiff:"Niveau",diffTitle:"Difficult\xE9",diffNote:"Choisir une difficult\xE9 lance une nouvelle partie depuis la nuit 1. Retour ne change rien.",menuDiff:"Difficult\xE9 : {d}",cNights:"Nuits",cWave:"Vague",cLeaked:"Calme perdu",morning:"A atteint le matin",back:"Retour",lbUnreachable:"Classement inaccessible",lbWait:"Attends un instant.",lbFailed:"L\u2019inscription n\u2019a pas march\xE9.",mTitle:"Le matin.",mText1:"Le soleil entre par la fen\xEAtre. Les fant\xF4mes ne sont pas partis pour toujours, ils ne le sont jamais. Mais maintenant tu sais comment laisser la lumi\xE8re allum\xE9e.",mText2:"Quinze nuits. {k} fant\xF4mes dissip\xE9s, {l} sont arriv\xE9s jusqu\u2019au lit, et pourtant, te voil\xE0 debout.",mNote:"Tu peux t\u2019arr\xEAter ici. Ou continuer \xE0 veiller : d\xE9sormais chaque nuit devient un peu plus sombre, sans fin.",endless:"Continuer sans fin",restart:"Recommencer",menu:"Menu",wTitle:"La nuit est finie.",wText:({k:n,l:e})=>`Dehors, le jour se l\xE8ve. Tu as dissip\xE9 ${n} fant\xF4mes${e?`, ${e} sont arriv\xE9s jusqu\u2019au lit`:", aucun n\u2019est arriv\xE9 jusqu\u2019au lit"}.`,wCarry:"Tu emportes <b>{b} courage</b> dans la nuit suivante. Elle sera plus sombre.",wLast:"La prochaine nuit est la derni\xE8re.",nightBtn:"Nuit {n}",lTitle:"Crise de panique.",lText:"Trop de pens\xE9es \xE0 la fois. Tu as tenu la nuit {n} jusqu\u2019\xE0 la vague {w} et dissip\xE9 {k} fant\xF4mes.",lNote:"Ce n\u2019est pas grave. Respire. R\xE9essaie dans la m\xEAme chambre, ou recommence.",retry:"Rejouer la nuit {n}",settings:"Menu",shop:"Lumi\xE8res",tShop:"Ouvrir ou fermer la boutique",catHelp:"Soutien",descShort:"Textes",bpBtn:"\u23F8 en construisant",tBp:"Le jeu se met en pause pendant que tu construis",bpNote:"Tant que ce tiroir est ouvert ou que tu poses une lumi\xE8re, le jeu est en pause. D\xE9sactive-le quand tu veux avec \xAB \u23F8 en construisant \xBB.",bpKeep:"\xC7a me va",bpOff:"Pas de pause",infoList:"Vague et nuit",tInfoList:"Afficher ou masquer ce qui arrive, les bonus et les prix de cette nuit",tInfoPin:"\xC9pingler : la liste reste toujours visible",sWeather:"M\xE9t\xE9o",sCharms:"Porte-bonheur",light:"Lumi\xE8re",tLight:"Interrupteur : une fois par nuit d\xE8s la vague 3. Pendant 5 s, tous les fant\xF4mes vont deux fois moins vite et sont visibles (L).",lightOn:"Lumi\xE8re !",lightLater:"L\u2019interrupteur marche d\xE8s la vague 3, une fois par nuit.",tonight:"cette nuit",weatherNote:"La m\xE9t\xE9o change au hasard chaque nuit. La premi\xE8re nuit est toujours claire.",phonePaused:"Pas pendant la pause.",phoneMsg:"Un t\xE9l\xE9phone s\u2019allume et renforce les fant\xF4mes proches. Touche-le pour le faire taire.",buffsLbl:"Bonus :",scaleTip:"Le nombre de fant\xF4mes s\u2019adapte : moins ils avancent, plus il en vient \xE0 la vague suivante. Les fant\xF4mes en plus ne donnent pas de courage.",scaleLast:"\xC0 la derni\xE8re vague, ils ont fait en moyenne {p} % du chemin.",k_socken:"Chaussettes sales",k_waesche:"Tas de v\xEAtements",k_decke:"Draps",k_korb:"Panier \xE0 linge",k_buecher:"Pile de livres",k_schuhe:"Chaussures",clutterDesc:"Impossible de construire ici. Range, et la case est libre.",clearBtn:"Ranger",offerAuto:"Sans r\xE9ponse, la vague d\xE9marre dans {s} s.",quit:"Quitter",restartNight:"Recommencer la nuit",restartDaily:"Recommencer la chambre",sure:"S\xFBr ? Clique encore",toRun:"Retour \xE0 la partie normale",saveCode:"Code de sauvegarde",codeInfo:"Avec ce code, tu charges ta partie dans un autre navigateur. Il ne change jamais et la sauvegarde se fait seule apr\xE8s chaque changement. Toute personne qui conna\xEEt le code peut charger la partie.",codeSynced:"Derni\xE8re sauvegarde : {t}",codeSaving:"Sauvegarde \u2026",copy:"Copier",copied:"Copi\xE9",codeLoadLbl:"Charger un code d\u2019un autre navigateur :",loadBtn:"Charger",codeBad:"Le code fait 8 caract\xE8res.",codeWarn:"La partie de ce navigateur sera remplac\xE9e.",codeNone:"Aucune sauvegarde pour ce code.",offerTitle:"Entre-temps",take:"Accepter",skip:"Plut\xF4t pas",weatherBanner:"{name} : {info}",charmTitle:"Choisis un porte-bonheur",charmEff:"compte {e}\xD7",charmNote:"Les porte-bonheur durent jusqu\u2019\xE0 la fin de cette partie et se cumulent. Chaque exemplaire en plus ne compte qu\u2019\xE0 moiti\xE9, et ceux que tu as d\xE9j\xE0 sortent moins souvent. Tu peux changer ton choix jusqu\u2019au d\xE9but de la nuit suivante.",charmNone:"Pas encore de porte-bonheur.",charmPicked:"Emport\xE9 : {name}",daily:"Chambre du jour",dailyNote:"Une chambre par jour, la m\xEAme pour tous : nuit {n} sans rien d\u2019avant. Ton meilleur essai par nom compte.",dailyBanner:"Chambre du jour {day} \xB7 {wege}",dailyWon:"Chambre r\xE9ussie !",dailyLost:"C\u2019est fini.",dailyText:"Vague {w} sur {n}, {r} de calme restant, {k} fant\xF4mes dissip\xE9s.",dailyAgain:"R\xE9essayer",dailyTomorrow:"Demain, il y aura une nouvelle chambre.",boardAll:"G\xE9n\xE9ral",lbAllLvl:"Tous",liveTag:"en direct",liveTip:"Cette partie est en cours ; elle se met \xE0 jour apr\xE8s chaque vague.",liveName:"Nom pour le classement (facultatif) : ta partie appara\xEEt en direct et se met \xE0 jour apr\xE8s chaque vague.",boardToday:"Aujourd\u2019hui",cRuhe:"Calme",achTitle:"Succ\xE8s",achUnlocked:"Succ\xE8s : {name}",hNew:"<b>La nuit :</b> interrupteur (L) une fois par nuit, clique sur le bazar pour le ranger, touche les t\xE9l\xE9phones qui brillent. Entre les vagues il y a parfois des offres, apr\xE8s chaque nuit un porte-bonheur."}},ec={en:{dtypes:{licht:"Light",funken:"Sparks",waerme:"Warmth"},towers:{nachtlicht:["Night Light","Small warm light. Fires quickly at one ghost.",["Sibling Lights","Hits 2 ghosts at once, 3 at level IV."],["Afterglow","Hits keep burning: 3 s of extra light damage."]],lampe:["Flashlight","Strong beam, long range, slow. Aims at the strongest ghost.",["Check Under the Bed","Double damage, triple against nightmares."],["X-Ray Vision","The beam goes through and hits everything in its line."]],kette:["Fairy Lights","Sparks jump from ghost to ghost. Break shields twice as fast.",["Whole Christmas Tree","Jumps to 2 more ghosts, 4 more at level IV, and deals 30 % more damage."],["Blown Fuse","Four times the damage to shields, stuns briefly."]],atem:["Calm Breath","Deals no damage, but slows nearby ghosts by 20 %.",["Belly Breathing","Much larger range."],["Hold Your Breath","Every 4 s, briefly stops the strongest ghost in range."]],waerme:["Hot Water Bottle","Short range, warms every ghost around it. Good against groups.",["Blanket Fort","Larger area."],["Freshly Boiled","50 % more damage."]],tagebuch:["Diary","Reveals invisible ghosts. Ghosts in range take 25 % more damage.",["Mind Map","Larger range."],["In Black and White","Ghosts take even more damage (+20 %)."]],leuchtturm:["Lighthouse","Sees the whole room except 2 tiles right in front, but not through clutter. Slow, hits very hard.",["Foghorn","The hit stuns briefly and deals 40 % damage to ghosts next to it."],["Fresnel Lens","Ghosts below 35 % life dissolve right after the hit (except bosses)."]],spieluhr:["Music Box","Plays a tune every 5 s: ghosts in range fall asleep briefly and stand still. Bosses stay awake.",["Lullaby","Ghosts sleep 60 % longer, slightly larger range."],["Carousel","Plays twice as often, but shorter sleep."]],kerze:["Candle","Cheap. Sets ghosts alight: each hit adds an ember that burns for 4 s. Embers stack.",["Scented Candle","Each hit also adds an ember to 2 ghosts nearby, 3 at level IV."],["Row of Candles","4 more embers per ghost, each burns 30 % hotter."]],lavalampe:["Lava Lamp","Does not shoot. Lays wax bubbles on the path that burst when a ghost walks over them. Flying ghosts don\u2019t trigger them.",["Sticky Wax","Bubbles deal less damage but stick: 50 % slower and 20 % more damage taken for 3 s."],["Big Blob","80 % more damage and a bigger blast."]],projektor:["Star Projector","Casts stars on the floor: ghosts inside are slowed, take more damage and light damage. Flying ghosts crash briefly.",["Milky Way","Much larger starry sky."],["Shooting Star","Every 3 s a shooting star hits the strongest ghost in the sky hard."]],kuscheltier:["Teddy Bear","Does nothing itself, but lights right next to it deal 15 % more damage.",["Cuddle Gang","Lights nearby deal another 15 % more damage."],["Goodnight Kiss","Lights nearby also fire 20 % faster, 30 % at level IV."]],wecker:["Alarm Clock","Charges for 5 s, then rings: lightning hits up to 5 ghosts in range and stuns briefly.",["Snooze Button","Rings twice as often, but weaker."],["Twin Bells","Rings less often but more than twice as hard and hits 4 more ghosts."]],traumfaenger:["Dreamcatcher","Catches the strongest ghost in range each wave, completely, without it splitting. Two from level III. Not bosses.",["Big Net","Catches one more ghost per wave (two at level IV), slightly larger range."],["Sweet Dreams","Each caught ghost gives back 1 calm."]],drohne:["Warm Drone","A little drone circles the light and warms everything it brushes. Hits flying ghosts twice as hard.",["Swarm","A second drone circles opposite."],["Turbo","Circles faster, 60 % more damage, larger warm area."]]},ghosts:{gruebel:["Brooding Ghost","A perfectly ordinary ghost."],fluester:["Whisper","Small and fast."],zweifel:["Doubt","Splits into two whispers when dissolved."],schatten:["Shadow","Tough and hard to slow. Costs 2 calm."],wolke:["Worry Cloud","Big and slow. Bursts into 5 whispers when dissolved."],abwehr:["Armour","Carries a shield. Sparks break it faster."],schleife:["Rumination Loop","Heals ghosts nearby."],verdraengt:["Repression","Invisible. Can only be attacked within a diary\u2019s range."],flug:["Leap of Thought","Flies in a straight line from the wardrobe to the bed, over everything."],grossalb:["The Great Nightmare","Final boss of the last night. Calls for backup three times. Costs 10 calm."],albtraum:["Nightmare","Boss. Can\u2019t be slowed and summons ghosts. Costs 5 calm."]},whispers:["Did I turn off the stove?","What if everyone is talking about me?","Tomorrow will be awful.","That was so embarrassing back then.","You won\u2019t manage anyway.","Why did you say that?","What was that noise?","4 more hours of sleep. 3 more \u2026","That email sounded kind of angry.","What if it really is something bad?","Everyone else has it together.","Did you lock the door?"],weather:{klar:["Clear night","Nothing special."],vollmond:["Full moon","Lights with light damage reach 15 % farther."],gewitter:["Thunderstorm","Sparks jump one more time."],regen:["Rain","Everything is calmer: ghosts 8 % slower."],nebel:["Fog","All lights reach 8 % less far, but each ghost gives 15 % more courage."]},phones:{msg:["Message","Nearby ghosts get 40 % faster for 6 s.","+40 % speed"],call:["Call","Nearby ghosts get a shield worth 30 % of their life for 10 s.","+30 % shield"],feed:["Feed","Nearby ghosts turn invisible for 8 s. The diary reveals them.","invisible"],news:["Push news","Heals nearby ghosts by 20 % and makes them take 30 % less damage for 6 s.","+20 % life, +30 % armor"],alarm:["Alarm clock","Rings loudly: all ghosts on the board get 25 % faster for 12 s.","+25 % speed (all)"]},rarity:{0:["Common"],1:["Rare"],2:["Epic"],3:["Legendary"]},tstats:{power:["power"],range:["range"],speed:["speed"]},diffs:{easy:["Easy","Fewer ghosts, no growing waves, weaker and shorter phone buffs, 20 % more courage, special tiles mostly good, 25 calm."],normal:["Normal","Waves grow up to 1.8\xD7. Phone buffs as usual, 20 calm."],hard:["Hard","25 % more ghosts, waves grow up to 2.5\xD7, phone buffs 30 % stronger, 10 % less courage, more bad tiles, each night one light costs more and one less, 20 calm."],nightmare:["Nightmare","50 % more ghosts, waves grow up to 3\xD7 and never shrink, phone buffs 30 % stronger and permanent, 20 % less courage, mostly bad tiles, lights cost more and sometimes one is locked, 15 calm."]},events:{klopf:["A thought knocks","Let it in: +{mut} courage, but every wave until the end of the night brings 2 more shadows."],tee:["Make tea","Get up briefly and make tea: +2 calm for {cost} courage."],fenster:["Open the window","Fresh air: the next wave is 15 % slower. Costs {cost} courage."],fotos:["Old photos","Good memories: all lights deal 20 % more damage next wave. Costs 1 calm."],gruebeln:["Overthink instead","Think instead of sleeping: +{mut} courage, but the next wave has 20 % more health."]},charms:{kissen:["Cuddly pillow","Night lights reach 12 % farther."],sterne:["Glow stars","Light deals 10 % more damage."],socken:["Fluffy socks","Warmth deals 15 % more damage."],spieluhr:["Counting sheep","Calm breath slows 5 percentage points more."],kerze:["Tea light","Fairy lights jump one more time."],lesezeichen:["Bookmark","Diaries reach 15 % farther."],teddy:["Teddy bear","The first wave of every night is 20 % slower."],kakao:["Hot cocoa","You start every night with 2 more calm."],stein:["Lucky stone","Ghosts give 15 % more courage."],werkzeug:["Screwdriver","Upgrading costs 10 % less."],spardose:["Piggy bank","You start every night with 30 more courage."]},gold:["Good Thought","Rare and fast. Catch it for lots of courage. Otherwise it\u2019s simply gone."],ach:{night1:["First night","Survive night 1."],night5:["Halfway tired","Survive night 5."],night10:["Night owl","Survive night 10."],morning:["Morning","Survive all 15 nights."],night20:["Sleepless","Survive night 20 in endless mode."],perfect:["Calm night","Survive a night from night 3 on without losing calm."],purist:["Night lights only","Survive a night from night 3 on with only night lights."],closecall:["Close call","Survive a night with exactly 1 calm left."],gold:["Good thought","Catch a good thought."],gold10:["Optimist","Catch 10 good thoughts."],light:["Lights on","Use the light switch."],tidy:["Tidy room","Tidy up 5 tiles in one night."],phone10:["Do not disturb","Silence 10 phones."],maxed:["Fully charged","Bring a light to level IV."],charms5:["Collector","Have 5 charms in one run."],daily:["Daily guest","Clear a daily room."],hunter:["Ghost hunter","Dissolve 2,000 ghosts in total."]}},es:{dtypes:{licht:"Luz",funken:"Chispas",waerme:"Calor"},towers:{nachtlicht:["Lamparita","Peque\xF1a luz c\xE1lida. Dispara r\xE1pido a un fantasma.",["Luces hermanas","Dispara a 2 fantasmas a la vez, a 3 en el nivel IV."],["Resplandor","Los impactos siguen quemando: 3 s de da\xF1o de luz extra."]],lampe:["Linterna","Haz potente, gran alcance, lenta. Apunta al fantasma m\xE1s fuerte.",["Mirar bajo la cama","Da\xF1o doble, triple contra pesadillas."],["Visi\xF3n de rayos X","El haz atraviesa y golpea todo lo que hay en su l\xEDnea."]],kette:["Guirnalda","Las chispas saltan de fantasma en fantasma. Rompen escudos el doble de r\xE1pido.",["\xC1rbol de Navidad entero","Salta a 2 fantasmas m\xE1s, a 4 m\xE1s en el nivel IV, y hace un 30 % m\xE1s de da\xF1o."],["Fusible fundido","Cu\xE1druple da\xF1o a escudos, aturde un momento."]],atem:["Respiraci\xF3n tranquila","No hace da\xF1o, pero frena un 20 % a los fantasmas cercanos.",["Respiraci\xF3n abdominal","Alcance mucho mayor."],["Contener el aliento","Cada 4 s detiene un momento al fantasma m\xE1s fuerte en alcance."]],waerme:["Bolsa de agua caliente","Alcance corto, calienta a todos los fantasmas alrededor. Buena contra grupos.",["Fuerte de mantas","\xC1rea m\xE1s grande."],["Reci\xE9n hervida","Un 50 % m\xE1s de da\xF1o."]],tagebuch:["Diario","Revela fantasmas invisibles. Los fantasmas en alcance reciben un 25 % m\xE1s de da\xF1o.",["Mapa mental","Mayor alcance."],["Negro sobre blanco","Los fantasmas reciben a\xFAn m\xE1s da\xF1o (+20 %)."]],leuchtturm:["Faro","Ve todo el cuarto salvo 2 casillas justo delante, pero no a trav\xE9s de los trastos. Lento, golpea muy fuerte.",["Sirena de niebla","El impacto aturde un momento y hace un 40 % de da\xF1o a los fantasmas de al lado."],["Lente de Fresnel","Los fantasmas con menos del 35 % de vida se disuelven tras el impacto (salvo jefes)."]],spieluhr:["Caja de m\xFAsica","Toca una melod\xEDa cada 5 s: los fantasmas en alcance se duermen un rato y se quedan quietos. Los jefes no.",["Nana","Duermen un 60 % m\xE1s, algo m\xE1s de alcance."],["Carrusel","Toca el doble de veces, pero el sue\xF1o es m\xE1s corto."]],kerze:["Vela","Barata. Prende a los fantasmas: cada golpe a\xF1ade una brasa que arde 4 s. Las brasas se acumulan.",["Vela arom\xE1tica","Cada golpe tambi\xE9n a\xF1ade una brasa a 2 fantasmas cercanos, 3 en nivel IV."],["Fila de velas","4 brasas m\xE1s por fantasma, cada una arde un 30 % m\xE1s."]],lavalampe:["L\xE1mpara de lava","No dispara. Pone burbujas de cera en el camino que estallan cuando un fantasma pasa por encima. Los voladores no las activan.",["Cera pegajosa","Menos da\xF1o, pero pegan: 3 s un 50 % m\xE1s lentos y reciben un 20 % m\xE1s de da\xF1o."],["Gran blub","80 % m\xE1s de da\xF1o y explosi\xF3n m\xE1s grande."]],projektor:["Proyector de estrellas","Proyecta estrellas en el suelo: los fantasmas dentro van m\xE1s lentos, reciben m\xE1s da\xF1o y algo de luz. Los voladores caen un momento.",["V\xEDa L\xE1ctea","Cielo estrellado mucho m\xE1s grande."],["Estrella fugaz","Cada 3 s una estrella fugaz golpea fuerte al fantasma m\xE1s fuerte del cielo."]],kuscheltier:["Peluche","No hace nada, pero las luces justo al lado hacen un 15 % m\xE1s de da\xF1o.",["Pandilla de peluches","Las luces al lado hacen otro 15 % m\xE1s de da\xF1o."],["Beso de buenas noches","Las luces al lado disparan un 20 % m\xE1s r\xE1pido, 30 % en nivel IV."]],wecker:["Despertador","Se carga 5 s y suena: rayos golpean hasta 5 fantasmas en alcance y los aturden un momento.",["Bot\xF3n de repetici\xF3n","Suena el doble de veces, pero m\xE1s flojo."],["Doble campana","Suena menos, pero m\xE1s del doble de fuerte y golpea a 4 fantasmas m\xE1s."]],traumfaenger:["Atrapasue\xF1os","Atrapa cada oleada al fantasma m\xE1s fuerte en alcance, entero y sin que se divida. Dos desde el nivel III. Jefes no.",["Red grande","Atrapa uno m\xE1s por oleada (dos en nivel IV), algo m\xE1s de alcance."],["Dulces sue\xF1os","Cada fantasma atrapado devuelve 1 de calma."]],drohne:["Dron c\xE1lido","Un peque\xF1o dron gira alrededor de la luz y calienta todo lo que roza. A los voladores les hace el doble.",["Enjambre","Un segundo dron gira enfrente."],["Turbo","Gira m\xE1s r\xE1pido, 60 % m\xE1s de da\xF1o, zona c\xE1lida m\xE1s grande."]]},ghosts:{gruebel:["Fantasma rumiante","Un fantasma de lo m\xE1s normal."],fluester:["Susurro","Peque\xF1o y r\xE1pido."],zweifel:["Duda","Al disolverse se divide en dos susurros."],schatten:["Sombra","Resistente y dif\xEDcil de frenar. Cuesta 2 de calma."],wolke:["Nube de preocupaci\xF3n","Grande y lenta. Al disolverse estalla en 5 susurros."],abwehr:["Coraza","Lleva un escudo. Las chispas lo rompen m\xE1s r\xE1pido."],schleife:["Bucle de rumiaci\xF3n","Cura a los fantasmas cercanos."],verdraengt:["Represi\xF3n","Invisible. Solo se le puede atacar dentro del alcance de un diario."],flug:["Salto de idea","Vuela en l\xEDnea recta del armario a la cama, por encima de todo."],grossalb:["La Gran Pesadilla","Jefe final de la \xFAltima noche. Pide refuerzos tres veces. Cuesta 10 de calma."],albtraum:["Pesadilla","Jefe. No se puede frenar e invoca fantasmas. Cuesta 5 de calma."]},whispers:["\xBFApagu\xE9 el fuego?","\xBFY si todos hablan de m\xED?","Ma\xF1ana ser\xE1 horrible.","Aquello fue tan vergonzoso.","Total, no lo vas a conseguir.","\xBFPor qu\xE9 dijiste eso?","\xBFQu\xE9 fue ese ruido?","Quedan 4 horas de sue\xF1o. Quedan 3 \u2026","Ese correo sonaba algo enfadado.","\xBFY si de verdad es algo grave?","Todos los dem\xE1s lo tienen controlado.","\xBFCerraste con llave?"],weather:{klar:["Noche despejada","Nada especial."],vollmond:["Luna llena","Las luces con da\xF1o de luz llegan un 15 % m\xE1s lejos."],gewitter:["Tormenta","Las chispas saltan una vez m\xE1s."],regen:["Lluvia","Todo est\xE1 m\xE1s tranquilo: fantasmas un 8 % m\xE1s lentos."],nebel:["Niebla","Todas las luces llegan un 8 % menos lejos, pero cada fantasma da un 15 % m\xE1s de valor."]},phones:{msg:["Mensaje","Los fantasmas cercanos van un 40 % m\xE1s r\xE1pido durante 6 s.","+40 % velocidad"],call:["Llamada","Los fantasmas cercanos reciben un escudo del 30 % de su vida durante 10 s.","+30 % escudo"],feed:["Feed","Los fantasmas cercanos se vuelven invisibles durante 8 s. El diario los descubre.","invisibles"],news:["Noticia","Cura un 20 % a los fantasmas cercanos y reciben un 30 % menos de da\xF1o durante 6 s.","+20 % vida, +30 % armadura"],alarm:["Despertador","Suena fuerte: todos los fantasmas del tablero van un 25 % m\xE1s r\xE1pido durante 12 s.","+25 % velocidad (todos)"]},rarity:{0:["Com\xFAn"],1:["Rara"],2:["\xC9pica"],3:["Legendaria"]},tstats:{power:["de fuerza"],range:["de alcance"],speed:["de velocidad"]},diffs:{easy:["F\xE1cil","Menos fantasmas, sin oleadas crecientes, mejoras de m\xF3vil m\xE1s d\xE9biles y cortas, 20 % m\xE1s valor, casillas especiales casi siempre buenas, 25 de calma."],normal:["Normal","Las oleadas crecen hasta 1,8\xD7. Mejoras de m\xF3vil como siempre, 20 de calma."],hard:["Dif\xEDcil","25 % m\xE1s fantasmas, las oleadas crecen hasta 2,5\xD7, mejoras de m\xF3vil un 30 % m\xE1s fuertes, 10 % menos valor, m\xE1s casillas malas, cada noche una luz cuesta m\xE1s y otra menos, rara vez una bloqueada, 20 de calma."],nightmare:["Pesadilla","50 % m\xE1s fantasmas, las oleadas crecen hasta 3\xD7 y nunca bajan, mejoras de m\xF3vil un 30 % m\xE1s fuertes y permanentes, 20 % menos valor, casillas casi siempre malas, luces m\xE1s caras y a veces una bloqueada, 15 de calma."]},events:{klopf:["Un pensamiento llama","D\xE9jalo entrar: +{mut} de valor, pero hasta el final de la noche cada oleada trae 2 sombras m\xE1s."],tee:["Preparar t\xE9","Levantarse un momento a hacer t\xE9: +2 de calma por {cost} de valor."],fenster:["Abrir la ventana","Aire fresco: la siguiente oleada es un 15 % m\xE1s lenta. Cuesta {cost} de valor."],fotos:["Fotos antiguas","Buenos recuerdos: todas las luces hacen un 20 % m\xE1s de da\xF1o en la siguiente oleada. Cuesta 1 de calma."],gruebeln:["Mejor darle vueltas","Pensar en vez de dormir: +{mut} de valor, pero la siguiente oleada tiene un 20 % m\xE1s de vida."]},charms:{kissen:["Coj\xEDn de peluche","Las lamparitas llegan un 12 % m\xE1s lejos."],sterne:["Estrellas fosforescentes","La luz hace un 10 % m\xE1s de da\xF1o."],socken:["Calcetines suaves","El calor hace un 15 % m\xE1s de da\xF1o."],spieluhr:["Contar ovejas","La respiraci\xF3n tranquila frena 5 puntos m\xE1s."],kerze:["Vela","Las guirnaldas saltan una vez m\xE1s."],lesezeichen:["Marcap\xE1ginas","Los diarios llegan un 15 % m\xE1s lejos."],teddy:["Osito","La primera oleada de cada noche es un 20 % m\xE1s lenta."],kakao:["Cacao","Empiezas cada noche con 2 de calma m\xE1s."],stein:["Piedra de la suerte","Los fantasmas dan un 15 % m\xE1s de valor."],werkzeug:["Destornillador","Mejorar cuesta un 10 % menos."],spardose:["Hucha","Empiezas cada noche con 30 de valor m\xE1s."]},gold:["Buen pensamiento","Raro y r\xE1pido. Si lo atrapas, da mucho valor. Si no, simplemente se va."],ach:{night1:["Primera noche","Supera la noche 1."],night5:["Ojos pesados","Supera la noche 5."],night10:["Ave nocturna","Supera la noche 10."],morning:["Amanecer","Supera las 15 noches."],night20:["Insomnio","Supera la noche 20 en modo sin fin."],perfect:["Noche tranquila","Supera una noche desde la 3 sin perder calma."],purist:["Solo lamparitas","Supera una noche desde la 3 solo con lamparitas."],closecall:["Por los pelos","Supera una noche con exactamente 1 de calma."],gold:["Buen pensamiento","Atrapa un buen pensamiento."],gold10:["Optimista","Atrapa 10 buenos pensamientos."],light:["Luz","Usa el interruptor."],tidy:["Cuarto ordenado","Recoge 5 casillas en una noche."],phone10:["No molestar","Silencia 10 m\xF3viles."],maxed:["A tope","Lleva una luz al nivel IV."],charms5:["Coleccionista","Ten 5 amuletos en una partida."],daily:["Visita diaria","Supera un cuarto del d\xEDa."],hunter:["Cazafantasmas","Disuelve 2000 fantasmas en total."]}},fr:{dtypes:{licht:"Lumi\xE8re",funken:"\xC9tincelles",waerme:"Chaleur"},towers:{nachtlicht:["Veilleuse","Petite lumi\xE8re chaude. Tire vite sur un fant\xF4me.",["Lumi\xE8res s\u0153urs","Tire sur 2 fant\xF4mes \xE0 la fois, 3 au niveau IV."],["R\xE9manence","Les coups continuent de br\xFBler : 3 s de d\xE9g\xE2ts de lumi\xE8re en plus."]],lampe:["Lampe torche","Faisceau puissant, grande port\xE9e, lente. Vise le fant\xF4me le plus fort.",["Regarder sous le lit","D\xE9g\xE2ts doubl\xE9s, tripl\xE9s contre les cauchemars."],["Vision rayons X","Le faisceau traverse et touche tout sur sa ligne."]],kette:["Guirlande","Les \xE9tincelles sautent de fant\xF4me en fant\xF4me. Brisent les boucliers deux fois plus vite.",["Sapin de No\xEBl entier","Saute vers 2 fant\xF4mes de plus, 4 de plus au niveau IV, et fait 30 % de d\xE9g\xE2ts en plus."],["Plombs qui sautent","D\xE9g\xE2ts quadrupl\xE9s aux boucliers, \xE9tourdit bri\xE8vement."]],atem:["Souffle calme","Ne fait pas de d\xE9g\xE2ts, mais ralentit de 20 % les fant\xF4mes proches.",["Respiration ventrale","Port\xE9e bien plus grande."],["Retenir son souffle","Toutes les 4 s, arr\xEAte bri\xE8vement le fant\xF4me le plus fort \xE0 port\xE9e."]],waerme:["Bouillotte","Courte port\xE9e, r\xE9chauffe tous les fant\xF4mes autour. Bonne contre les groupes.",["Cabane de couettes","Zone plus grande."],["Tout juste bouillie","50 % de d\xE9g\xE2ts en plus."]],tagebuch:["Journal intime","R\xE9v\xE8le les fant\xF4mes invisibles. Les fant\xF4mes \xE0 port\xE9e subissent 25 % de d\xE9g\xE2ts en plus.",["Carte mentale","Port\xE9e plus grande."],["Noir sur blanc","Les fant\xF4mes subissent encore plus de d\xE9g\xE2ts (+20 %)."]],leuchtturm:["Phare","Voit toute la chambre sauf 2 cases juste devant, mais pas \xE0 travers le bazar. Lent, frappe tr\xE8s fort.",["Corne de brume","Le coup \xE9tourdit bri\xE8vement et inflige 40 % de d\xE9g\xE2ts aux fant\xF4mes \xE0 c\xF4t\xE9."],["Lentille de Fresnel","Les fant\xF4mes sous 35 % de vie se dissipent juste apr\xE8s le coup (sauf les boss)."]],spieluhr:["Bo\xEEte \xE0 musique","Joue une m\xE9lodie toutes les 5 s : les fant\xF4mes \xE0 port\xE9e s\u2019endorment un instant et s\u2019arr\xEAtent. Pas les boss.",["Berceuse","Ils dorment 60 % plus longtemps, port\xE9e un peu plus grande."],["Carrousel","Joue deux fois plus souvent, mais sommeil plus court."]],kerze:["Bougie","Pas ch\xE8re. Enflamme les fant\xF4mes : chaque coup ajoute une braise qui br\xFBle 4 s. Les braises s\u2019additionnent.",["Bougie parfum\xE9e","Chaque coup ajoute aussi une braise \xE0 2 fant\xF4mes voisins, 3 au niveau IV."],["Rang\xE9e de bougies","4 braises de plus par fant\xF4me, chacune br\xFBle 30 % plus fort."]],lavalampe:["Lampe \xE0 lave","Ne tire pas. Pose des bulles de cire sur le chemin qui \xE9clatent quand un fant\xF4me marche dessus. Les fant\xF4mes volants ne les d\xE9clenchent pas.",["Cire collante","Moins de d\xE9g\xE2ts, mais \xE7a colle : 3 s 50 % plus lents et 20 % de d\xE9g\xE2ts subis en plus."],["Gros blob","80 % de d\xE9g\xE2ts en plus et explosion plus grande."]],projektor:["Projecteur d\u2019\xE9toiles","Projette des \xE9toiles au sol : les fant\xF4mes dedans ralentissent, subissent plus de d\xE9g\xE2ts et un peu de lumi\xE8re. Les volants tombent un instant.",["Voie lact\xE9e","Ciel \xE9toil\xE9 bien plus grand."],["\xC9toile filante","Toutes les 3 s, une \xE9toile filante frappe fort le fant\xF4me le plus fort du ciel."]],kuscheltier:["Doudou","Ne fait rien lui-m\xEAme, mais les lumi\xE8res juste \xE0 c\xF4t\xE9 font 15 % de d\xE9g\xE2ts en plus.",["Bande de doudous","Les lumi\xE8res \xE0 c\xF4t\xE9 font encore 15 % de d\xE9g\xE2ts en plus."],["Bisou du soir","Les lumi\xE8res \xE0 c\xF4t\xE9 tirent aussi 20 % plus vite, 30 % au niveau IV."]],wecker:["R\xE9veil","Se charge 5 s puis sonne : des \xE9clairs frappent jusqu\u2019\xE0 5 fant\xF4mes \xE0 port\xE9e et les \xE9tourdissent un instant.",["Bouton snooze","Sonne deux fois plus souvent, mais plus faiblement."],["Double cloche","Sonne moins souvent mais plus de deux fois plus fort et touche 4 fant\xF4mes de plus."]],traumfaenger:["Attrape-r\xEAves","Attrape \xE0 chaque vague le fant\xF4me le plus fort \xE0 port\xE9e, enti\xE8rement, sans qu\u2019il se divise. Deux d\xE8s le niveau III. Pas les boss.",["Grand filet","Attrape un fant\xF4me de plus par vague (deux au niveau IV), port\xE9e un peu plus grande."],["Beaux r\xEAves","Chaque fant\xF4me attrap\xE9 rend 1 de calme."]],drohne:["Drone chaud","Un petit drone tourne autour de la lumi\xE8re et r\xE9chauffe tout ce qu\u2019il fr\xF4le. Touche les volants deux fois plus fort.",["Essaim","Un deuxi\xE8me drone tourne en face."],["Turbo","Tourne plus vite, 60 % de d\xE9g\xE2ts en plus, zone chaude plus grande."]]},ghosts:{gruebel:["Fant\xF4me ruminant","Un fant\xF4me tout \xE0 fait ordinaire."],fluester:["Murmure","Petit et rapide."],zweifel:["Doute","Se divise en deux murmures quand il est dissip\xE9."],schatten:["Ombre","Coriace et difficile \xE0 ralentir. Co\xFBte 2 de calme."],wolke:["Nuage de soucis","Grand et lent. \xC9clate en 5 murmures quand il est dissip\xE9."],abwehr:["Carapace","Porte un bouclier. Les \xE9tincelles le brisent plus vite."],schleife:["Boucle de rumination","Soigne les fant\xF4mes proches."],verdraengt:["Refoulement","Invisible. Ne peut \xEAtre attaqu\xE9 qu\u2019\xE0 port\xE9e d\u2019un journal intime."],flug:["Coq-\xE0-l\u2019\xE2ne","Vole en ligne droite de l\u2019armoire au lit, par-dessus tout."],grossalb:["Le Grand Cauchemar","Boss final de la derni\xE8re nuit. Appelle des renforts trois fois. Co\xFBte 10 de calme."],albtraum:["Cauchemar","Boss. Impossible \xE0 ralentir, invoque des fant\xF4mes. Co\xFBte 5 de calme."]},whispers:["J\u2019ai bien \xE9teint la plaque ?","Et si tout le monde parlait de moi ?","Demain sera horrible.","C\u2019\xE9tait tellement g\xEAnant, cette fois-l\xE0.","De toute fa\xE7on tu n\u2019y arriveras pas.","Pourquoi tu as dit \xE7a ?","C\u2019\xE9tait quoi, ce bruit ?","Encore 4 heures de sommeil. Encore 3 \u2026","Ce mail avait l\u2019air un peu f\xE2ch\xE9.","Et si c\u2019\xE9tait vraiment grave ?","Tous les autres s\u2019en sortent.","Tu as ferm\xE9 \xE0 cl\xE9 ?"],weather:{klar:["Nuit claire","Rien de sp\xE9cial."],vollmond:["Pleine lune","Les lumi\xE8res \xE0 d\xE9g\xE2ts de lumi\xE8re portent 15 % plus loin."],gewitter:["Orage","Les \xE9tincelles rebondissent une fois de plus."],regen:["Pluie","Tout est plus calme : fant\xF4mes 8 % plus lents."],nebel:["Brouillard","Toutes les lumi\xE8res portent 8 % moins loin, mais chaque fant\xF4me rapporte 15 % de courage en plus."]},phones:{msg:["Message","Les fant\xF4mes proches vont 40 % plus vite pendant 6 s.","+40 % vitesse"],call:["Appel","Les fant\xF4mes proches re\xE7oivent un bouclier de 30 % de leur vie pendant 10 s.","+30 % bouclier"],feed:["Fil d\u2019actu","Les fant\xF4mes proches deviennent invisibles pendant 8 s. Le journal les r\xE9v\xE8le.","invisibles"],news:["Alerte info","Soigne les fant\xF4mes proches de 20 % et r\xE9duit leurs d\xE9g\xE2ts subis de 30 % pendant 6 s.","+20 % vie, +30 % armure"],alarm:["R\xE9veil","Sonne fort : tous les fant\xF4mes du plateau vont 25 % plus vite pendant 12 s.","+25 % vitesse (tous)"]},rarity:{0:["Commune"],1:["Rare"],2:["\xC9pique"],3:["L\xE9gendaire"]},tstats:{power:["de puissance"],range:["de port\xE9e"],speed:["de cadence"]},diffs:{easy:["Facile","Moins de fant\xF4mes, pas de vagues qui grandissent, bonus de t\xE9l\xE9phone plus faibles et plus courts, 20 % de courage en plus, cases sp\xE9ciales surtout bonnes, 25 de calme."],normal:["Normal","Les vagues grandissent jusqu\u2019\xE0 1,8\xD7. Bonus de t\xE9l\xE9phone habituels, 20 de calme."],hard:["Difficile","25 % de fant\xF4mes en plus, vagues jusqu\u2019\xE0 2,5\xD7, bonus de t\xE9l\xE9phone 30 % plus forts, 10 % de courage en moins, plus de mauvaises cases, chaque nuit une lumi\xE8re co\xFBte plus et une autre moins, rarement une bloqu\xE9e, 20 de calme."],nightmare:["Cauchemar","50 % de fant\xF4mes en plus, vagues jusqu\u2019\xE0 3\xD7 qui ne diminuent jamais, bonus de t\xE9l\xE9phone 30 % plus forts et permanents, 20 % de courage en moins, cases surtout mauvaises, lumi\xE8res plus ch\xE8res et parfois une bloqu\xE9e, 15 de calme."]},events:{klopf:["Une pens\xE9e frappe","Laisse-la entrer : +{mut} courage, mais jusqu\u2019\xE0 la fin de la nuit chaque vague am\xE8ne 2 ombres de plus."],tee:["Faire du th\xE9","Se lever un instant pour faire du th\xE9 : +2 calme pour {cost} courage."],fenster:["Ouvrir la fen\xEAtre","De l\u2019air frais : la vague suivante est 15 % plus lente. Co\xFBte {cost} courage."],fotos:["Vieilles photos","De beaux souvenirs : toutes les lumi\xE8res font 20 % de d\xE9g\xE2ts en plus \xE0 la vague suivante. Co\xFBte 1 de calme."],gruebeln:["Ruminer plut\xF4t","R\xE9fl\xE9chir au lieu de dormir : +{mut} courage, mais la vague suivante a 20 % de vie en plus."]},charms:{kissen:["Coussin doudou","Les veilleuses portent 12 % plus loin."],sterne:["\xC9toiles phosphorescentes","La lumi\xE8re fait 10 % de d\xE9g\xE2ts en plus."],socken:["Chaussettes douillettes","La chaleur fait 15 % de d\xE9g\xE2ts en plus."],spieluhr:["Compter les moutons","Le souffle calme ralentit de 5 points de plus."],kerze:["Bougie chauffe-plat","Les guirlandes rebondissent une fois de plus."],lesezeichen:["Marque-page","Les journaux intimes portent 15 % plus loin."],teddy:["Nounours","La premi\xE8re vague de chaque nuit est 20 % plus lente."],kakao:["Chocolat chaud","Tu commences chaque nuit avec 2 de calme en plus."],stein:["Pierre porte-bonheur","Les fant\xF4mes rapportent 15 % de courage en plus."],werkzeug:["Tournevis","Am\xE9liorer co\xFBte 10 % de moins."],spardose:["Tirelire","Tu commences chaque nuit avec 30 de courage en plus."]},gold:["Bonne pens\xE9e","Rare et rapide. Attrape-la pour beaucoup de courage. Sinon, elle repart."],ach:{night1:["Premi\xE8re nuit","Tenir la nuit 1."],night5:["Paupi\xE8res lourdes","Tenir la nuit 5."],night10:["Oiseau de nuit","Tenir la nuit 10."],morning:["Le matin","Tenir les 15 nuits."],night20:["Insomnie","Tenir la nuit 20 en mode sans fin."],perfect:["Nuit calme","Tenir une nuit d\xE8s la 3 sans perdre de calme."],purist:["Que des veilleuses","Tenir une nuit d\xE8s la 3 avec seulement des veilleuses."],closecall:["De justesse","Tenir une nuit avec exactement 1 de calme."],gold:["Bonne pens\xE9e","Attraper une bonne pens\xE9e."],gold10:["Optimiste","Attraper 10 bonnes pens\xE9es."],light:["Lumi\xE8re","Utiliser l\u2019interrupteur."],tidy:["Chambre rang\xE9e","Ranger 5 cases en une nuit."],phone10:["Ne pas d\xE9ranger","Faire taire 10 t\xE9l\xE9phones."],maxed:["\xC0 fond","Amener une lumi\xE8re au niveau IV."],charms5:["Collection","Avoir 5 porte-bonheur dans une partie."],daily:["Visite du jour","R\xE9ussir une chambre du jour."],hunter:["Chasseur de fant\xF4mes","Dissiper 2 000 fant\xF4mes au total."]}}},Np={night1:["Erste Nacht","\xDCberstehe Nacht 1."],night5:["Halb m\xFCde","\xDCberstehe Nacht 5."],night10:["Nachteule","\xDCberstehe Nacht 10."],morning:["Morgen","\xDCberstehe alle 15 N\xE4chte."],night20:["Schlaflos","\xDCberstehe Nacht 20 im Endlosmodus."],perfect:["Ruhige Nacht","\xDCberstehe ab Nacht 3 eine Nacht ohne Ruheverlust."],purist:["Nur Nachtlichter","\xDCberstehe ab Nacht 3 eine Nacht nur mit Nachtlichtern."],closecall:["Knapp","\xDCberstehe eine Nacht mit genau 1 Ruhe."],gold:["Guter Gedanke","Erwische einen guten Gedanken."],gold10:["Optimist","Erwische 10 gute Gedanken."],light:["Licht an","Benutze den Lichtschalter."],tidy:["Aufger\xE4umt","R\xE4um in einer Nacht 5 Felder auf."],phone10:["Nicht st\xF6ren","Schalte 10 Handys stumm."],maxed:["Voll aufgeladen","Bring ein Licht auf Stufe IV."],charms5:["Sammlerherz","Hab 5 Talismane in einem Durchlauf."],daily:["Tagesgast","Schaffe ein t\xE4gliches Zimmer."],hunter:["Geisterj\xE4ger","L\xF6se insgesamt 2.000 Geister auf."]},Ws=Object.keys(Np),tc=n=>{let e=(ec[Vs].ach||{})[n]||Np[n];return{name:e[0],desc:e[1]}};ec.de={weather:Object.fromEntries(Object.entries(ci).map(([n,e])=>[n,[e.name,e.info]])),phones:Object.fromEntries(Object.entries(Yt).map(([n,e])=>[n,[e.name,e.info,e.fx]])),diffs:Object.fromEntries(Object.entries(xn).map(([n,e])=>[n,[e.name,e.info]])),rarity:Object.fromEntries(Object.entries(oi).map(([n,e])=>[n,[e.name]])),tstats:Object.fromEntries(Object.entries(_s).map(([n,e])=>[n,[e.name]])),events:Object.fromEntries(Object.entries(Ti).map(([n,e])=>[n,[e.name,e.info]])),charms:Object.fromEntries(Object.entries(hi).map(([n,e])=>[n,[e.name,e.info]])),dtypes:Object.fromEntries(Object.entries(In).map(([n,e])=>[n,e.name])),towers:Object.fromEntries(Object.entries(xt).map(([n,e])=>[n,[e.name,e.desc,[e.paths.a.name,e.paths.a.desc],[e.paths.b.name,e.paths.b.desc]]])),ghosts:Object.fromEntries(Object.entries(Ie).map(([n,e])=>[n,[e.name,e.info]])),whispers:Gs.slice()};var Vs="de",Ba=()=>Vs,su=()=>Db[Vs];function ru(n){Vs=Oa[n]?n:"de";let e=ec[Vs],t=ec.de;for(let i in In)In[i].name=e.dtypes[i]||t.dtypes[i];for(let i in xt){let[s,r,a,o]=e.towers[i]||t.towers[i],l=xt[i];l.name=s,l.desc=r,l.paths.a.name=a[0],l.paths.a.desc=a[1],l.paths.b.name=o[0],l.paths.b.desc=o[1]}for(let i in Ie){let[s,r]=(i==="gold"?e.gold:e.ghosts[i])||t.ghosts[i];Ie[i].name=s,Ie[i].info=r}for(let[i,s]of[[ci,"weather"],[Yt,"phones"],[xn,"diffs"],[oi,"rarity"],[_s,"tstats"],[Ti,"events"],[hi,"charms"]])for(let r in i){let[a,o,l]=(e[s]||{})[r]||t[s][r];i[r].name=a,o!==void 0&&(i[r].info=o),l&&(i[r].fx=l)}Gs.splice(0,Gs.length,...e.whispers),typeof document<"u"&&(document.documentElement.lang=Vs)}function C(n,e={}){let t=Ip[Vs][n]??Ip.de[n]??n;return typeof t=="function"?t(e):t.replace(/\{(\w+)\}/g,(i,s)=>e[s]!==void 0?e[s]:i)}function au(n=document){n.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=C(e.dataset.i18n)),n.querySelectorAll("[data-i18n-title]").forEach(e=>e.title=C(e.dataset.i18nTitle))}var sn={url:"https://smkrjeclpgmbknithiqe.supabase.co",key:"sb_publishable_c3MfGT9aDZdh7pR1AGMDzA_UDhLXyqA"},fi=()=>!!(sn.url&&sn.key);function Ei(){let n={apikey:sn.key,"Content-Type":"application/json"};return sn.key.startsWith("eyJ")&&(n.Authorization="Bearer "+sn.key),n}async function Up(n=20,e=null){let t=e!=null?`&lvl=eq.${e|0}`:"",i=(r,a)=>`select=name,nights,wave,leaked,finished,created_at${r?",lvl":""}${a?",run_id,live,updated_at":""}&order=${r?"lvl.desc,":""}nights.desc,wave.desc,leaked.asc,created_at.asc&limit=${n}${r?t:""}`,s=await fetch(`${sn.url}/rest/v1/scores?${i(!0,!0)}`,{headers:Ei()});if(s.ok||(s=await fetch(`${sn.url}/rest/v1/scores?${i(!0,!1)}`,{headers:Ei()})),s.ok||(s=await fetch(`${sn.url}/rest/v1/scores?${i(!1,!1)}`,{headers:Ei()})),!s.ok)throw new Error(C("lbUnreachable"));return s.json()}async function Fp({name:n,nights:e,wave:t,killed:i,leaked:s,lvl:r=1}){let a={p_name:n,p_nights:e,p_wave:t,p_killed:i,p_leaked:s},o=c=>fetch(`${sn.url}/rest/v1/rpc/submit_score`,{method:"POST",headers:Ei(),body:JSON.stringify(c)}),l=await o({...a,p_lvl:r});if(l.status===404&&(l=await o(a)),!l.ok){let c=await l.text();throw new Error(/zu schnell/.test(c)?C("lbWait"):C("lbFailed"))}}var ou=!1,Op=()=>!ou;async function Bp({run:n,token:e,name:t,nights:i,wave:s,killed:r,leaked:a,lvl:o=1,live:l=!0}){if(ou)return!1;let c=await fetch(`${sn.url}/rest/v1/rpc/live_score`,{method:"POST",headers:Ei(),body:JSON.stringify({p_run:n,p_token:e,p_name:t,p_nights:i,p_wave:s,p_killed:r,p_leaked:a,p_lvl:o,p_live:l})});if(c.status===404)return ou=!0,!1;if(!c.ok){let u=await c.text();throw new Error(/zu schnell/.test(u)?C("lbWait"):C("lbFailed"))}return!0}async function kp(n){let e=await fetch(`${sn.url}/rest/v1/scores?select=name,nights,wave,leaked,finished,lvl,run_id,live,updated_at&run_id=eq.${encodeURIComponent(n)}`,{headers:Ei()});return e.ok&&(await e.json())[0]||null}async function zp(n,e=20){let t=`select=name,won,wave,ruhe,killed&day=eq.${encodeURIComponent(n)}&order=won.desc,wave.desc,ruhe.desc,killed.desc,created_at.asc&limit=${e}`,i=await fetch(`${sn.url}/rest/v1/daily_scores?${t}`,{headers:Ei()});if(!i.ok)throw new Error(C("lbUnreachable"));return i.json()}async function Gp({day:n,name:e,won:t,wave:i,ruhe:s,killed:r}){let a=await fetch(`${sn.url}/rest/v1/rpc/submit_daily`,{method:"POST",headers:Ei(),body:JSON.stringify({p_day:n,p_name:e,p_won:t,p_wave:i,p_ruhe:s,p_killed:r})});if(!a.ok){let o=await a.text();throw new Error(/zu schnell/.test(o)?C("lbWait"):C("lbFailed"))}}var Nb="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";function Hp(){let n=new Uint32Array(8);return crypto.getRandomValues(n),Array.from(n,e=>Nb[e%32]).join("")}var Vp=n=>String(n||"").toUpperCase().replace(/[^0-9A-Z]/g,"").slice(0,8),lu=n=>n.slice(0,4)+"-"+n.slice(4);async function Wp(n,e){if(!(await fetch(`${sn.url}/rest/v1/rpc/save_game`,{method:"POST",headers:Ei(),body:JSON.stringify({p_code:n,p_data:e})})).ok)throw new Error(C("lbFailed"))}async function $p(n){let e=await fetch(`${sn.url}/rest/v1/rpc/load_game`,{method:"POST",headers:Ei(),body:JSON.stringify({p_code:n})});if(!e.ok)throw new Error(C("lbUnreachable"));return e.json()}var cu=[{v:"0.25.3",d:"2026-12-16",de:["Neue Upgrade-Preise: Stufe II ist g\xFCnstiger, jede weitere Stufe deutlich teurer als die davor, Stufe IV ist der teuerste Schritt. Insgesamt etwas billiger als vorher.","Wird ein Licht in einer Nacht teurer oder billiger (Hart, Nightmare), gilt das jetzt auch f\xFCr seine Upgrades."],en:["New upgrade prices: level II is cheaper, each further level costs clearly more than the one before, level IV is the most expensive step. A bit cheaper overall.","When a light costs more or less in a night (Hard, Nightmare), that now applies to its upgrades too."]},{v:"0.25.2",d:"2026-12-16",de:["Lichter neu abgestimmt: Sternenprojektor (Dauerschaden), W\xE4rme-Drohne und W\xE4rmflasche etwas schw\xE4cher. Lichterkette st\xE4rker, Weihnachtsbaum-Pfad mit 30 % mehr Schaden. Lavalampe st\xE4rker, Klebewachs weniger geschw\xE4cht. Spieluhr billiger (80 Mut) und Geister schlafen l\xE4nger."],en:["Lights rebalanced: Star Projector (lasting damage), Warmth Drone and Hot-Water Bottle a bit weaker. Fairy Lights stronger, Christmas Tree path with 30 % more damage. Lava Lamp stronger, Sticky Wax weakened less. Music Box cheaper (80 courage) and ghosts sleep longer."]},{v:"0.25.1",d:"2026-12-16",de:["Klarere Worte bei den Geistern: statt \u201Eh\xE4lt aus\u201C steht jetzt \u201Ewirkt kaum\u201C oder \u201Ewirkt etwas schw\xE4cher\u201C."],en:["Clearer words on ghosts: instead of \u201Cshrugs off\u201D it now says \u201Cbarely works\u201D or \u201Cworks a bit less\u201D."]},{v:"0.25.0",d:"2026-12-16",de:["Themen-N\xE4chte: Jede Nacht hat ein Thema (Dunkle Ecken, Gedankenkarussell, Sorgensturm), jede Welle bringt einen weiteren Geist des Themas. Sp\xE4ter kommen zwei oder alle Themen gemischt, auf Hart und Nightmare fr\xFCher.","Resistenzen sind deutlich sp\xFCrbarer: Jeder Geist hat eine klare Schw\xE4che und eine Schadensart, die er gut aush\xE4lt.","Neue Geister werden vor der Welle mit Bild vorgestellt, samt was gut und was schwach gegen sie ist.","Im Kaufmen\xFC zeigt ein gr\xFCner Rand, welche Lichter heute Nacht empfohlen sind, ein roter, welche schwach sind. Das Thema steht oben links.","Eigene Tooltips im Spiel-Look direkt an der Maus, auch f\xFCr besondere Felder. \xDCber einem Geist in der Wellenliste erscheint seine Karte mit Bild."],en:["Theme nights: every night has a theme (Dark Corners, Thought Carousel, Worry Storm), and each wave brings one more ghost of the theme. Later two or all themes mix, earlier on Hard and Nightmare.","Resistances matter much more: every ghost has a clear weakness and a damage type it shrugs off.","New ghosts are introduced with a picture before the wave, including what works well and what is weak against them.","In the shop a green edge shows which lights are recommended tonight, a red one which are weak. The theme is shown at the top left.","Own tooltips in the game\u2019s look, right at the mouse, also for special tiles. Hovering a ghost in the wave list shows its card with a picture."]},{v:"0.24.1",d:"2026-12-16",de:["Leuchtturm: Die Felder, die er wegen Kram nicht sieht, werden schon beim Platzieren rot angezeigt, nicht erst wenn er steht."],en:["Lighthouse: the tiles it cannot see because of clutter are shown in red while you place it, not only once it stands."]},{v:"0.24.0",d:"2026-12-16",de:["Neues Startfenster: oben \u201ESpielen\u201C (Weiter, Neuer Durchlauf, T\xE4gliches Zimmer) mit kurzer Erkl\xE4rung je Knopf, darunter \u201EMehr\u201C, die Anleitung zum Aufklappen.","Die Liste oben links ist in kleine Bl\xF6cke geteilt (Welle, Handy-Buffs, Nacht). Am Handy l\xE4uft immer einer durch, Antippen springt weiter.","\xDCberall hei\xDFt es jetzt \u201ELichter\u201C statt \u201ET\xFCrme\u201C.","Das Kaufmen\xFC leuchtet am Anfang deutlich kr\xE4ftiger."],en:["New start window: \u201CPlay\u201D at the top (Continue, New run, Daily room) with a short note on each button, \u201CMore\u201D below, and the how-to as a fold-out.","The list at the top left is split into small blocks (wave, phone buffs, night). On phones one at a time rotates through, tap to skip.","Everything now says \u201Clights\u201D instead of \u201Ctowers\u201D.","The shop glows much more strongly at the start."]},{v:"0.23.0",d:"2026-12-16",de:["Erste Schritte: Beim Start eines Durchlaufs wartet die erste Welle, bis du auf den gro\xDFen Knopf in der Mitte dr\xFCckst, auch mit \u201EAuto\u201C.","Kurze Hinweise beim allerersten Spiel: wie man Lichter aufstellt, die Welle startet und Lichter aufwertet. Das Kaufmen\xFC leuchtet, bis dein erstes Licht steht.","Neu im Men\xFC: diese Neuigkeiten."],en:["First steps: at the start of a run the first wave waits until you press the big button in the middle, even with \u201CAuto\u201D.","Short tips in your very first game: how to place lights, start the wave and upgrade lights. The shop glows until your first light stands.","New in the menu: these news."]},{v:"0.22.1",d:"2026-12-16",de:["Behoben: Das Spiel hing sich beim Aufwerten mancher neuer Lichter (z. B. Lavalampe) auf Stufe II auf.","Talismane: Du kannst nach einer Nacht frei umw\xE4hlen. Es z\xE4hlt der, der beim Start der n\xE4chsten Nacht ausgew\xE4hlt ist."],en:["Fixed: the game froze when upgrading some new lights (e.g. Lava Lamp) to level II.","Charms: after a night you can switch freely. The one selected when the next night starts counts."]},{v:"0.22.0",d:"2026-12-16",de:["Live-Bestenliste: Gib beim Start einen Namen ein und dein Run steht sofort in der Liste, nach jeder Welle aktualisiert. Laufende Runs tragen \u201E\u25CF live\u201C.","Die Bestenliste l\xE4sst sich nach Schwierigkeit filtern, \u201EAlle\u201C bleibt die Standardansicht."],en:["Live leaderboard: enter a name at the start and your run shows up right away, updated after every wave. Running runs carry \u201C\u25CF live\u201D.","The leaderboard can be filtered by difficulty, \u201CAll\u201D stays the default view."]},{v:"0.21.0",d:"2026-12-16",de:["Am Handy ist das Kaufmen\xFC ein Fach zum Ausklappen.","Am Handy pausiert das Spiel, w\xE4hrend du baust. Das l\xE4sst sich im Fach mit \u201E\u23F8 beim Bauen\u201C abschalten."],en:["On phones the shop is a drawer you can pull open.","On phones the game pauses while you build. Turn it off in the drawer with \u201C\u23F8 while building\u201D."]},{v:"0.20.1 \u2013 0.20.4",d:"2026-12-16",de:["Kaufmen\xFC immer offen, mit Kategorien und einem Schalter f\xFCr die Beschreibungen.","Der Auto-Knopf ist dunkel, sein Ring zeigt gut sichtbar, wann die n\xE4chste Welle kommt.","Behoben: Liste der Lichter am iPhone wieder wischbar, Kamera springt nicht mehr beim Umschalten der Texte."],en:["The shop is always open, with categories and a switch for descriptions.","The Auto button is dark, and its ring clearly shows when the next wave comes.","Fixed: the list of lights scrolls again on iPhone, and the camera no longer jumps when toggling texts."]},{v:"0.20.0",d:"2026-12-16",de:["Acht neue Lichter: Kerze, Spieluhr, Lavalampe (legt Wachsblasen als Minen auf den Weg), Sternenprojektor, Kuscheltier, Wecker, Traumf\xE4nger und W\xE4rme-Drohne.","Der Talisman \u201ESpieluhr\u201C hei\xDFt jetzt \u201ESch\xE4fchen z\xE4hlen\u201C."],en:["Eight new lights: Candle, Music Box, Lava Lamp (lays wax bubbles as mines on the path), Star Projector, Teddy Bear, Alarm Clock, Dreamcatcher and Warm Drone.","The charm \u201CMusic Box\u201D is now called \u201CCounting Sheep\u201D."]},{v:"0.19.0",d:"2026-12-16",de:["Einfache Grafik im Men\xFC f\xFCr schw\xE4chere Ger\xE4te, und das Spiel l\xE4uft insgesamt fl\xFCssiger.","Das Kaufmen\xFC sitzt rechts, sortiert nach Kategorien.","Die Liste oben links (Welle, Buffs, Preise) erscheint kurz zum Start und l\xE4sst sich ein- und anheften.","Der Auto-Knopf zeigt mit einem Ring, wann die n\xE4chste Welle startet."],en:["Simple graphics in the menu for weaker devices, and the game runs smoother overall.","The shop sits on the right, sorted by category.","The list at the top left (wave, buffs, prices) shows briefly at the start and can be toggled and pinned.","The Auto button shows with a ring when the next wave starts."]},{v:"0.18.0 \u2013 0.18.2",d:"2026-12-16",de:["Jede Nacht k\xF6nnen Geister st\xE4rker, schneller oder gef\xE4hrlicher sein. Das steht unter der Wellenliste.","Kram auf dem Boden versperrt dem Leuchtturm die Sicht, verdeckte Felder werden rot.","Auf Hart und Nightmare ist manchmal ein Licht f\xFCr die Nacht gesperrt. Es bleibt aber immer schaffbar."],en:["Each night ghosts may be stronger, faster or more dangerous. It is shown under the wave list.","Clutter on the floor blocks the Lighthouse\u2019s view, hidden tiles turn red.","On Hard and Nightmare a light is sometimes locked for the night. It always stays beatable."]},{v:"0.17.0 \u2013 0.17.2",d:"2026-12-16",de:["Besondere Felder ab Nacht 5 machen Lichter darauf st\xE4rker oder schw\xE4cher.","Neues Licht Leuchtturm, der fast das ganze Zimmer sieht, und neuer Geist Gedankensprung, der direkt zum Bett fliegt.","Einstellungen \xF6ffnen sich als Fenster, Preise der Lichter bleiben sichtbar."],en:["Special tiles from night 5 make lights on them stronger or weaker.","New light Lighthouse, which sees almost the whole room, and new ghost Leap of Thought, which flies straight to the bed.","Settings open as a window, light prices of the night stay visible."]},{v:"0.16.0 \u2013 0.16.1",d:"2026-12-15",de:["Schwierigkeitsstufen Einfach, Normal, Hart und Nightmare. Die Stufe steht auch in der Bestenliste.","Das Men\xFC pausiert das Spiel."],en:["Difficulty levels Easy, Normal, Hard and Nightmare. The level is also shown on the leaderboard.","The menu pauses the game."]},{v:"0.15.0 \u2013 0.15.4",d:"2026-12-15",de:["Die Wellen passen sich an: L\xE4uft es gut, kommen mehr Geister. Zus\xE4tzliche Geister geben keinen Mut.","Talismane, die du schon hast, kommen seltener und wirken gestapelt schw\xE4cher.","Upgrade-Wege haben jetzt Namen statt A und B.","Nach einem Update meldet das Spiel, dass es eine neue Version gibt."],en:["Waves adapt: if things go well, more ghosts come. Extra ghosts give no courage.","Charms you already have show up less often and stack weaker.","Upgrade paths now have names instead of A and B.","After an update the game tells you a new version is available."]},{v:"0.14.0",d:"2026-12-15",de:["F\xFCnf Arten von Handys mit Effekten auf Zeit. Was ein Handy tut, siehst du erst, wenn es klingelt."],en:["Five kinds of phones with timed effects. You only see what a phone does once it rings."]},{v:"0.13.0",d:"2026-12-15",de:["Neuer Look f\xFCrs Zimmer: Dielen, Teppiche und W\xE4nde, die zur Kamera hin niedriger werden."],en:["New room look: floorboards, rugs and walls that get lower toward the camera."]},{v:"\u2264 0.12",d:"2026-12-15",de:["Spielstand-Code, um im anderen Browser weiterzuspielen.","Lichtschalter, Kram wegr\xE4umen, Handys, Wetter, Angebote zwischen den Wellen, guter Gedanke, Talismane, Herzschlag bei wenig Ruhe, t\xE4gliches Zimmer und Errungenschaften.","Deutsch, Englisch, Spanisch und Franz\xF6sisch.","Bestenliste, Handy-Oberfl\xE4che, Nacht 15 als gro\xDFes Finale mit optionalem Endlosmodus.","Sechs Lichter mit drei Schadensarten und Upgrade-Wegen, Geister mit Spezialf\xE4higkeiten und Resistenzen.","Die erste spielbare Version von Nachtlicht."],en:["Save code to keep playing in another browser.","Light switch, clearing clutter, phones, weather, offers between waves, good thought, charms, heartbeat at low calm, daily room and achievements.","German, English, Spanish and French.","Leaderboard, phone layout, night 15 as the big finale with optional endless mode.","Six lights with three damage types and upgrade paths, ghosts with special abilities and resistances.","The first playable version of Nachtlicht."]}],nc=cu[0].v;var N=n=>document.getElementById(n),Ou="nachtlicht-v1",xm={};try{xm=JSON.parse(localStorage.getItem(Ou)||"{}")}catch{}var F=Object.assign({best:0,night:1,bonus:0,auto:!1,info:!0,seenTypes:[],finished:!1,total:{killed:0,leaked:0},charms:[],ach:{},life:{killed:0,gold:0,phones:0}},xm);ru(F.lang||Dp());var ut=()=>{try{localStorage.setItem(Ou,JSON.stringify(F))}catch{}_m()},qp=0,Br="",Ub=()=>{let n=new Date,e=t=>String(t).padStart(2,"0");return`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())}-${e(n.getHours())}-${e(n.getMinutes())}-${e(n.getSeconds())}`};function _m(n){!F.cloud||!fi()||(clearTimeout(qp),qp=setTimeout(async()=>{try{await Wp(F.cloud,F),Br=Ub()}catch{Br=""}let e=document.getElementById("cloudStatus");e&&(e.textContent=Br?C("codeSynced",{t:Br}):C("lbUnreachable"))},n?50:3e3))}var Bu=matchMedia("(prefers-reduced-motion: reduce)").matches,Tt=new La({antialias:!F.low,powerPreference:"high-performance"});Tt.setPixelRatio(F.low?1:Math.min(2,devicePixelRatio));Tt.outputColorSpace=Ht;Tt.shadowMap.enabled=!F.low;Tt.shadowMap.type=Us;Tt.shadowMap.autoUpdate=!1;var Ha=!0,hu=0,Xp="";Tt.domElement.id="view";document.body.prepend(Tt.domElement);var mi=new _r;mi.background=new We(527126);mi.fog=new sa(527126,18,42);var yn=new cn(45,1,.1,200),Yn=new Jl(yn,Tt.domElement);Yn.enableDamping=!0;Yn.maxPolarAngle=1.25;Yn.minDistance=6;Yn.maxDistance=40;Yn.mouseButtons={LEFT:0,MIDDLE:1,RIGHT:2};var Su=new Mr(6978761,1182748,.9),wu=new _a(2236996,.6);mi.add(Su,wu);var Ms=new Sr(11188479,1.6);Ms.castShadow=!0;Ms.shadow.mapSize.set(2048,2048);Ms.shadow.bias=-8e-4;mi.add(Ms,Ms.target);var Ki=matchMedia("(pointer: coarse)").matches,ku=()=>innerWidth<=760||innerHeight<=500;function zu(){document.documentElement.style.setProperty("--hdr",document.querySelector("header").offsetHeight+"px");let n=innerWidth,e=innerHeight;Tt.setSize(n,e),yn.aspect=n/e,yn.updateProjectionMatrix(),Fm(),typeof S<"u"&&S&&ym()}function ym(){let n=S.level,e=yn.aspect*(1-Um()/innerWidth),t=e<.85,i=(t?n.H:n.W)+2,s=(t?n.W:n.H)+2,r=ai.degToRad(yn.fov/2),a=Math.atan(Math.tan(r)*e),o=Math.max(i/2/Math.tan(a),s/2*.9/Math.tan(r))+s*(t?.1:.25);ku()&&(o*=t?1:innerHeight<=500?1.25:1.12);let l=t?new U(.62,.78,0):new U(0,.8,.6);Yn.target.set(t?.4:0,0,t?0:.5),yn.position.copy(Yn.target).addScaledVector(l.normalize(),o),Yn.maxDistance=Math.max(40,o*1.6);let c=S.weather==="nebel"?.62:1;mi.fog.near=o*.7*c,mi.fog.far=o*1.9*c,Yn.update()}addEventListener("resize",zu);zu();var vm=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let i=new hs(n);return i.colorSpace=Ht,i})(),Ri=(n,e=.5)=>new Fe({map:vm,color:n,transparent:!0,opacity:e,blending:Wt,depthWrite:!1}),Ut=new Hi(1,1),Pe=(n,e={})=>new hn({color:n,roughness:.85,metalness:.05,...e}),S=null,ot=null,Gu=0,Hu=0,Ss=1,Be=!1,wt=null,lt=null,Pi=new Map,Ci=new Map,Ys=[],dc=new Map,$a=new Map,bs=null,oc=6,qs=0,Xn=null,qn=null,Xs=null,Ai=null,bt=0,dt=(n,e,t=0)=>new U(n-Gu,t,e-Hu);function Fb(){ot&&(mi.remove(ot),ot.traverse(h=>{h.geometry&&h.geometry!==Ut&&h.geometry.dispose()})),Pi.clear(),Ci.clear(),dc.clear(),$a.clear(),Ys.length=0,ot=new rt,mi.add(ot);let n=S.level;Gu=(n.W-1)/2,Hu=(n.H-1)/2;let e=$n(n.seed),t=new q(new Qe(n.W+3,.2,n.H+3),Pe(1317420));t.position.y=-.42,t.receiveShadow=!0,ot.add(t);let i=[],s=[];for(let h=0;h<n.H;h++)for(let f=0;f<n.W;f++){let x=n.grid[h*n.W+f];(x===qi||x===li?i:s).push([f,h,x])}let r=new Nt,a=new ls(new Qe(1,.32,1),Pe(3811874),i.length);i.forEach(([h,f],x)=>{r.position.copy(dt(h,f,-.165)),r.updateMatrix(),a.setMatrixAt(x,r.matrix)}),a.receiveShadow=!0,ot.add(a);let o=new q(new Hi(n.W,n.H),new hn({map:Ob(n,e),roughness:.8,metalness:0,alphaTest:.5}));o.rotation.x=-Math.PI/2,o.position.set(0,.001,0),o.receiveShadow=!0,ot.add(o),kb(n,e);let l=new ls(new Qe(1,.12,1),Pe(8023966,{emissive:2760517}),s.length);s.forEach(([h,f],x)=>{r.position.copy(dt(h,f,-.3)),r.updateMatrix(),l.setMatrixAt(x,r.matrix),l.setColorAt(x,new We(8023966).multiplyScalar(.9+e()*.15))}),l.receiveShadow=!0,ot.add(l);let c=[8014684,4156794,9075274,4935546,6963007];for(let h=0;h<26;h++){let f=Math.floor(e()*4),x=f<2?-1.4+e()*(n.W+1.8):f===2?-1.5:n.W+.5,p=f>=2?-1.4+e()*(n.H+1.8):f===0?-1.5:n.H+.5,g=.12+e()*.3,y=new q(new Qe(.3+e()*.5,g,.3+e()*.4),Pe(c[h%5]));y.position.copy(dt(x,p,-.32+g/2)),y.rotation.y=e()*3,y.castShadow=!0,ot.add(y)}for(let h of n.clutter){let f=Gb(h);f.position.copy(dt(h.x,h.y,0)),f.rotation.y=h.rot,f.traverse(x=>{x.isMesh&&(x.castShadow=!0,x.receiveShadow=!0)}),ot.add(f),dc.set(h.x+","+h.y,f)}if(bs=null,S.weather==="regen"&&!Bu){let f=new Float32Array(2100);for(let p=0;p<700;p++)f[p*3]=(e()-.5)*(n.W+4),f[p*3+1]=e()*9,f[p*3+2]=(e()-.5)*(n.H+4);let x=new Vt;x.setAttribute("position",new ct(f,3)),bs=new ha(x,new vr({color:10467583,size:.06,transparent:!0,opacity:.55,depthWrite:!1})),bs.visible=!F.low,ot.add(bs)}Ms.intensity=S.weather==="vollmond"?2.6:S.weather==="nebel"?1.1:1.6,n.spawns.forEach(([h,f])=>{let x=new rt,p=new q(new Qe(.9,1.5,.55),Pe(2760752));p.position.y=.45,p.castShadow=!0,x.add(p);let g=new q(new Qe(.06,1.2,.58),new Fe({color:11832575}));g.position.y=.45,x.add(g);let y=new q(Ut,Ri(10185727,.9));y.rotation.x=-Math.PI/2,y.scale.setScalar(2.2),y.position.y=-.22,x.add(y),x.position.copy(dt(h,f,0)),h===0?x.rotation.y=Math.PI/2:f===0?x.rotation.y=0:x.rotation.y=Math.PI,h===0?x.position.x-=.2:f===0?x.position.z-=.2:x.position.z+=.2,ot.add(x)});{let[h,f]=n.goal,x=new rt,p=new q(new Qe(1.5,.3,1.1),Pe(7231041));p.position.y=-.05;let g=new q(new Qe(1.4,.2,1),Pe(14673130));g.position.y=.2;let y=new q(new Qe(.95,.24,1.04),Pe(4026024));y.position.set(-.25,.24,0);let w=new q(new Qe(.32,.14,.75),Pe(16184042));w.position.set(.5,.36,0);let M=new q(new Qe(.12,.8,1.1),Pe(7231041));M.position.set(.74,.25,0);let R=new q(new $e(.13,16,12),Pe(11565642));R.position.set(.2,.42,.25);for(let _ of[p,g,y,w,M,R])_.castShadow=!0,_.receiveShadow=!0,x.add(_);let E=new q(Ut,Ri(16765578,.55));E.rotation.x=-Math.PI/2,E.scale.setScalar(3.2),E.position.y=-.22,x.add(E),x.position.copy(dt(h,f,0)),x.position.x+=.35,ot.add(x),Ai={g:x,glow:E,shake:0}}let u=n.routes.length*6;Xn=new ls(new $e(.06,8,6),new Fe({color:13150463,transparent:!0,opacity:.8}),u),Xn.userData.items=[],n.routes.forEach(h=>{for(let f=0;f<6;f++)Xn.userData.items.push({ro:h,d:f/6*h.len})}),Xn.visible=!F.low,ot.add(Xn),qn=new q(Ut,new Fe({color:8188064,transparent:!0,opacity:.35,depthWrite:!1})),qn.rotation.x=-Math.PI/2,qn.scale.setScalar(.96),qn.visible=!1,ot.add(qn),Xs=new q(new Pn(.96,1,64),new Fe({color:16777215,transparent:!0,opacity:.45,side:vt,depthWrite:!1})),Xs.rotation.x=-Math.PI/2,Xs.visible=!1,ot.add(Xs);let m=Math.max(n.W,n.H*1.4);ym(),Ms.position.set(-n.W*.4,14,-n.H*.6);let d=Ms.shadow.camera;d.left=-m,d.right=m,d.top=m,d.bottom=-m,d.near=1,d.far=50,d.updateProjectionMatrix()}var Yp=[["#7a3b4c","#c98a6a"],["#2f5170","#9fc0d8"],["#4f6b45","#d8c98a"],["#6e5a2f","#e0c890"],["#54407a","#c9a8ff"],["#7a4a2a","#e8b07a"]];function Ob(n,e){let i=document.createElement("canvas");i.width=n.W*64,i.height=n.H*64;let s=i.getContext("2d"),r=64/3;for(let l=0;l<i.height;l+=r){let c=-e()*64*3;for(;c<i.width;){let u=64*(2+e()*3),m=30+e()*10,d=22+e()*8;s.fillStyle=`hsl(${d},${32+e()*10}%,${m}%)`,s.fillRect(c,l,u,r),s.strokeStyle="rgba(30,18,10,.18)",s.lineWidth=1;for(let h=0;h<3;h++){let f=l+3+e()*(r-6);s.beginPath(),s.moveTo(c,f),s.bezierCurveTo(c+u*.3,f+2,c+u*.6,f-2,c+u,f+e()*2),s.stroke()}s.fillStyle="rgba(20,12,6,.55)",s.fillRect(c,l,2,r),c+=u}s.fillStyle="rgba(20,12,6,.5)",s.fillRect(0,l,i.width,1.5)}let a=2+Math.floor(e()*3);for(let l=0;l<a;l++){let c=(3+Math.floor(e()*4))*64,u=(2+Math.floor(e()*3))*64,m=Math.floor(e()*(n.W*64-c)),d=Math.floor(e()*(n.H*64-u)),[h,f]=Yp[Math.floor(e()*Yp.length)],x=Math.floor(e()*3),p=e()<.35;if(s.save(),s.beginPath(),p?s.ellipse(m+c/2,d+u/2,c/2,u/2,0,0,Math.PI*2):s.rect(m,d,c,u),s.clip(),s.fillStyle=h,s.fillRect(m,d,c,u),s.fillStyle=f,x===0)for(let g=0;g<c;g+=18)s.fillRect(m+g,d,6,u);else if(x===1)for(let g=d+14;g<d+u;g+=28)for(let y=m+14+g/28%2*14;y<m+c;y+=28)s.beginPath(),s.moveTo(y,g-8),s.lineTo(y+8,g),s.lineTo(y,g+8),s.lineTo(y-8,g),s.fill();else{s.globalAlpha=.5;for(let g=0;g<40;g++)s.beginPath(),s.arc(m+e()*c,d+e()*u,3+e()*6,0,Math.PI*2),s.fill();s.globalAlpha=1}s.strokeStyle=f,s.lineWidth=7,s.globalAlpha=.9,s.beginPath(),p?s.ellipse(m+c/2,d+u/2,c/2-10,u/2-10,0,0,Math.PI*2):s.rect(m+10,d+10,c-20,u-20),s.stroke(),s.globalAlpha=1;for(let g=0;g<c*u/60;g++)s.fillStyle=e()<.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.07)",s.fillRect(m+e()*c,d+e()*u,2,2);s.restore()}s.strokeStyle="rgba(10,8,20,.32)",s.lineWidth=1.5;for(let l=0;l<=n.W;l++)s.beginPath(),s.moveTo(l*64,0),s.lineTo(l*64,i.height),s.stroke();for(let l=0;l<=n.H;l++)s.beginPath(),s.moveTo(0,l*64),s.lineTo(i.width,l*64),s.stroke();for(let l=0;l<n.H;l++)for(let c=0;c<n.W;c++){let u=n.grid[l*n.W+c];u!==qi&&u!==li&&s.clearRect(c*64,l*64,64,64)}let o=new hs(i);return o.colorSpace=Ht,o.anisotropy=Math.min(8,Tt.capabilities.getMaxAnisotropy()),o}var Tu=[],lc=2.8;function Bb(n){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d"),i=[220,260,160,20][Math.floor(n()*4)];t.fillStyle=`hsl(${i},22%,26%)`,t.fillRect(0,0,256,256),t.fillStyle=`hsla(${i},25%,36%,.6)`;for(let r=0;r<256;r+=32)t.fillRect(r,0,10,256);t.fillStyle=`hsla(${i},30%,50%,.25)`;for(let r=16;r<256;r+=48)for(let a=21;a<256;a+=32)t.beginPath(),t.arc(a,r+a/32%2*24,4,0,Math.PI*2),t.fill();let s=new hs(e);return s.colorSpace=Ht,s.wrapS=s.wrapT=1e3,s}function kb(n,e){Tu=[];let t=Bb(e),i=n.W+3,s=n.H+3,r=.18,a=[{n:new U(0,0,-1),len:i,pos:new U(0,0,-s/2),rot:0},{n:new U(0,0,1),len:i,pos:new U(0,0,s/2),rot:Math.PI},{n:new U(-1,0,0),len:s,pos:new U(-i/2,0,0),rot:Math.PI/2},{n:new U(1,0,0),len:s,pos:new U(i/2,0,0),rot:-Math.PI/2}],o=Math.floor(e()*4);a.forEach((l,c)=>{let u=new rt;u.position.copy(l.pos),u.position.y=-.32,u.rotation.y=l.rot;let m=t.clone();m.needsUpdate=!0,m.repeat.set(l.len/1.6,lc/1.6);let d=new hn({map:m,roughness:.95}),h=new q(new Qe(l.len+r,lc,r),d);h.position.y=lc/2,h.receiveShadow=!0,u.add(h);let f=new q(new Qe(l.len+r+.02,.22,r+.06),Pe(14209216));f.position.y=.11,u.add(f);let x=new rt;if(u.add(x),c===o){let p=Math.min(2.6,l.len*.3),g=(e()-.5)*(l.len-p-2),y=new q(Ut,new Fe({color:S.weather==="gewitter"||S.weather==="regen"?2766160:3426170}));y.scale.set(p,1.3,1),y.position.set(g,1.6,r/2+.01),x.add(y);let w=new q(new $e(.16,16,10),new Fe({color:16052440}));w.position.set(g+p*.25,1.85,r/2+.02),w.scale.z=.2,x.add(w);let M=new q(Ut,Ri(11188479,.35));M.scale.set(p*1.8,2.4,1),M.position.set(g,1.6,r/2+.03),x.add(M);let R=Pe(15262420);for(let[_,T,z,I]of[[p+.16,.08,0,.69],[p+.16,.12,0,-.69],[.08,1.4,-p/2-.04,0],[.08,1.4,p/2+.04,0],[.05,1.3,0,0]]){let B=new q(new Qe(_,T,.08),R);B.position.set(g+z,1.6+I,r/2+.04),x.add(B)}let E=new q(new Qe(p+.4,.06,.22),R);E.position.set(g,.9,r/2+.1),x.add(E)}else{let p=1+Math.floor(e()*2);for(let g=0;g<p;g++){let y=.5+e()*.6,w=.4+e()*.5,M=(e()-.5)*(l.len-3),R=new q(new Qe(y+.1,w+.1,.05),Pe(e()<.5?2759956:12560250));R.position.set(M,1.5+e()*.5,r/2+.025),x.add(R);let E=new q(Ut,Pe(new We().setHSL(e(),.35,.35)));E.scale.set(y,w,1),E.position.copy(R.position).setZ(r/2+.052),x.add(E)}}x.traverse(p=>{p.isMesh&&(p.castShadow=!1)}),ot.add(u),Tu.push({g:u,body:h,decor:x,n:l.n,h:1})})}function zb(n){let e=yn.position.clone().sub(Yn.target).setY(0).normalize();for(let t of Tu){let s=t.n.dot(e)>.25?.12:1;Math.abs(s-t.h)<.002||(t.h+=(s-t.h)*Math.min(1,n*6),Ha=!0,t.body.scale.y=t.h,t.body.position.y=lc*t.h/2,t.decor.visible=t.h>.8)}}var Zp=[9063260,4156794,6978106,4935578,10119738,7829367,11575440],Yi=new $e(.5,14,10);function Gb(n){let e=new rt,t=s=>Zp[Math.floor(n.v*97+s*3)%Zp.length],i=(s,r,a,o,l,c,u,m,d=0,h=0)=>{let f=new q(s,Pe(r));return f.scale.set(a,o,l),f.position.set(c,u,m),f.rotation.set(0,d,h),e.add(f),f};if(n.kind==="socken"){for(let[r,a,o,l]of[[0,-.12,.05,.4],[1,.14,-.1,-.9]]){let c=new rt;c.position.set(a,0,o),c.rotation.y=l,e.add(c);let u=new q(new st(.07,.07,.34,10),Pe(t(r)));u.rotation.z=Math.PI/2,u.position.y=.07,c.add(u);let m=new q(new st(.075,.075,.18,10),Pe(t(r)));m.position.set(.2,.07,.07),m.rotation.x=Math.PI/2,c.add(m);let d=new q(new $e(.078,10,8),Pe(5917242));d.position.set(.2,.07,.16),c.add(d)}let s=new q(Yi,new Fe({color:10149738,transparent:!0,opacity:.12,depthWrite:!1}));s.scale.set(.5,.3,.5),s.position.y=.35,e.add(s)}else if(n.kind==="waesche")i(Yi,t(0),.85,.32,.7,0,.12,0),i(Yi,t(1),.55,.26,.5,.12,.26,-.08,.6),i(Yi,t(2),.45,.22,.4,-.15,.3,.1,1.2),i(new Qe(.5,.03,.12),t(3),1,1,1,.1,.38,.12,.4,.2);else if(n.kind==="decke")i(Yi,14673130,.95,.28,.85,0,.1,0),i(Yi,4026024,.7,.3,.6,-.08,.2,.05,.8),i(Yi,14673130,.4,.22,.35,.2,.28,-.1);else if(n.kind==="korb"){let s=new q(new st(.36,.3,.42,16,1,!0),Pe(11569754,{side:vt}));s.position.y=.21,e.add(s),i(new st(.3,.3,.02,16),10123850,1,1,1,0,.01,0),i(Yi,t(0),.62,.35,.62,0,.42,0),i(Yi,t(4),.3,.2,.3,.15,.56,.05)}else if(n.kind==="buecher")for(let s=0;s<3+Math.floor(n.v*3);s++)i(new Qe(.5,.09,.36),t(s+2),1,1,1,s%2*.03,.045+s*.09,0,s*.35%.9);else for(let[s,r,a,o,l]of[[0,-.12,0,.3,0],[1,.15,.08,-.6,1.2]]){let c=new rt;c.position.set(r,0,a),c.rotation.set(0,o,0),e.add(c);let u=new rt;u.rotation.x=l*.9,c.add(u);let m=new q(new Qe(.16,.04,.4),Pe(15658734));m.position.y=.04,u.add(m);let d=new q(new Qe(.15,.12,.3),Pe(t(s+1)));d.position.set(0,.11,-.04),u.add(d)}return e}var jp=(()=>{let n=[];for(let i=0;i<=12;i++){let s=i/12*(Math.PI/2);n.push(new Ce(Math.sin(s)*.5,.55+Math.cos(s)*.5))}n.reverse(),n.push(new Ce(.52,.2),new Ce(.56,0));let e=new pa(n,28),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getY(i);if(s<.05){let r=Math.atan2(t.getZ(i),t.getX(i));t.setY(i,s+Math.sin(r*7)*.08)}}return e.computeVertexNormals(),e})(),Kp=new $e(.075,10,8),Hb=new $e(.06,10,8);function bm(n,e,t){let i=n==="gold"?1:n==="schatten"||e.boss?.15:.35,s={schatten:.95,verdraengt:.55,wolke:.88,abwehr:.95,albtraum:.95}[n]??.82,r=Pe(e.color,{emissive:e.color,emissiveIntensity:i,transparent:!0,opacity:s,roughness:.5}),a=(f,x=0,p=0,g=0,y=t)=>{let w=new q(f,r);return w.position.set(x,p,g),y.add(w),w},o=new Fe({color:1118488}),l=(f,x,p,g,y=1118488,w=t)=>{let M=y===1118488?o:new Fe({color:y});for(let R of[-1,1]){let E=new q(Kp,M);E.position.set(f,x,R*p),E.scale.set(.6*g,1.3*g,g),w.add(E)}},c=(f,x=0,p=.45)=>{let g=new q(Ut,new Fe({map:vm,color:x,transparent:!0,opacity:p,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.scale.setScalar(f),g.position.y=.02,g},u,m=null,d=null,h=.12;if(n==="fluester"){u=a(new $e(.34,18,14),.1,.55,0);let f=new q(new ni(.3,.95,16),r);f.rotation.z=Math.PI/2,f.position.set(-.45,.55,0),t.add(f),l(.38,.6,.1,.7),h=.25,m=(x,p)=>{x.g.position.z=Math.sin(x.phase*3)*.14,f.scale.set(1+Math.sin(x.phase*6)*.15,1,1),f.rotation.y=Math.sin(x.phase*3)*.4}}else if(n==="zweifel"){let f=new rt,x=new rt;t.add(f,x),u=a(new $e(.34,18,14),0,.5,0,f),a(new $e(.34,18,14),0,.5,0,x);for(let[p,g]of[[f,-1],[x,1]]){let y=new q(Kp,o);y.position.set(.3,.6,g*.05),y.scale.set(.8,1.6,1.2),p.add(y);let w=new q(new Qe(.03,.03,.16),o);w.position.set(.32,.76,g*.04),w.rotation.x=g*.5,p.add(w)}m=p=>{let g=.17+Math.sin(p.phase*1.3)*.07;f.position.set(0,Math.sin(p.phase)*.06,-g),x.position.set(0,-Math.sin(p.phase)*.06,g),f.rotation.x=-.15,x.rotation.x=.15}}else if(n==="schatten"){let f=new rt;f.rotation.z=-.18,t.add(f),u=a(new st(.16,.34,1.25,14),0,.62,0,f),a(new $e(.2,14,12),.05,1.38,0,f);let x=[];for(let p of[-1,1]){let g=new rt;g.position.set(.02,1.15,p*.22),f.add(g);let y=new q(new st(.035,.05,.95,8),r);y.position.y=-.47,g.add(y),x.push(g)}l(.2,1.42,.08,.6,13081599,f),t.add(c(1.6,0,.6)),h=0,m=p=>{p.g.position.y=0,x.forEach((g,y)=>{g.rotation.z=Math.sin(p.phase*1.2+y*Math.PI)*.35+.2}),f.rotation.x=Math.sin(p.phase*.6)*.06}}else if(n==="wolke"){u=a(new $e(.42,16,12),0,.95,0);for(let[y,w,M,R]of[[-.35,.88,.25,.3],[.3,.9,-.28,.32],[-.2,1.15,-.2,.3],[.25,1.1,.22,.28],[.05,.82,.42,.25]])a(new $e(R,14,10),y,w,M);l(.4,1,.13,.9);let f=new q(new Qe(.03,.03,.18),o);f.position.set(.42,1.16,.12),f.rotation.x=.4,t.add(f);let x=f.clone();x.position.z=-.12,x.rotation.x=-.4,t.add(x);let p=new Fe({color:10471679,transparent:!0,opacity:.8}),g=[];for(let y=0;y<9;y++){let w=new q(new st(.015,.015,.14,4),p);w.position.set((Math.random()-.5)*.7,Math.random()*.6,(Math.random()-.5)*.7),t.add(w),g.push(w)}h=.35,m=(y,w)=>{for(let M of g)M.position.y-=w*2.2,M.position.y<-.3&&(M.position.y=.6)}}else if(n==="abwehr"){let f=new rt;f.position.y=.45,t.add(f),u=a(new $e(.36,18,14),0,0,0,f);let x=new ni(.08,.36,6);for(let p=0;p<26;p++){let g=1-p/25*2,y=Math.sqrt(1-g*g),w=p*2.39996,M=new U(Math.cos(w)*y,g,Math.sin(w)*y),R=new q(x,r);R.position.copy(M.clone().multiplyScalar(.42)),R.quaternion.setFromUnitVectors(new U(0,1,0),M),f.add(R)}l(.34,.5,.11,.7),h=.02,m=(p,g,y)=>{f.rotation.z-=g*y.speed*(1-y.slow)*2.6*(y.stun>0?0:1),p.g.position.y=Math.abs(Math.sin(p.phase*2))*.05}}else if(n==="schleife"){let f=new rt;f.position.y=.55,t.add(f),u=a(new Vn(.36,.13,12,32),0,0,0,f);for(let g=0;g<4;g++){let y=new q(new $e(.07,8,6),r),w=g/4*Math.PI*2;y.position.set(Math.cos(w)*.36,Math.sin(w)*.36,.13),f.add(y)}let x=new q(new $e(.17,14,12),new Fe({color:16056312}));x.position.y=.55,t.add(x);let p=new q(new $e(.08,10,8),o);p.position.set(.13,.55,0),t.add(p),d=new q(new Vn(.42,.03,8,32),new Fe({color:8380592,transparent:!0,opacity:.8})),d.rotation.x=Math.PI/2,d.position.y=1.15,t.add(d),h=.05,m=(g,y,w)=>{f.rotation.z-=y*3*(w.stun>0?0:1),p.position.z=Math.sin(g.phase*.7)*.06}}else if(n==="verdraengt"){let f=new st(.22,.42,1,20,6,!0),x=f.attributes.position;for(let p=0;p<x.count;p++){let g=x.getY(p);if(g<-.3){let y=Math.atan2(x.getZ(p),x.getX(p));x.setY(p,g+Math.sin(y*5)*.08)}}f.computeVertexNormals(),r.side=vt,u=a(f,0,.6,0),a(new $e(.22,16,10,0,Math.PI*2,0,Math.PI/2),0,1.1,0),l(.2,.95,.08,.8),m=p=>{u.scale.set(1+Math.sin(p.phase*2)*.06,1,1+Math.cos(p.phase*2)*.06),p.g.rotation.x=Math.sin(p.phase*.8)*.1}}else if(e.boss){u=a(jp),l(.42,.68,.17,1.2,16724804);let f=new q(new Qe(.05,.08,.36),new Fe({color:16724804}));f.position.set(.47,.42,0),t.add(f);for(let p of[-1,1]){let g=new q(new ni(.08,.34,8),Pe(2228232));g.position.set(0,1.1,p*.24),g.rotation.x=p*.5,t.add(g)}let x=[];for(let p=0;p<6;p++){let g=p/6*Math.PI*2,y=new rt;y.position.set(Math.cos(g)*.4,.05,Math.sin(g)*.4),t.add(y);let w=new q(new ni(.07,.9,8),r);w.rotation.x=Math.PI,w.position.y=-.2,y.add(w),x.push([y,g])}t.add(c(2.6,16719936,.5)),h=.3,m=p=>{x.forEach(([g,y],w)=>{g.rotation.set(Math.sin(p.phase+w)*.4*Math.cos(y),0,Math.sin(p.phase+w)*.4*Math.sin(y))})}}else if(n==="flug"){u=a(new $e(.32,16,12),0,.5,0),l(.3,.56,.1,.7);let f=new Fe({color:e.color,transparent:!0,opacity:.55,side:vt,depthWrite:!1}),x=[];for(let p of[-1,1]){let g=new q(new Ns(.42,3),f);g.position.set(-.05,.6,p*.22),g.rotation.x=Math.PI/2,g.userData.s=p,t.add(g),x.push(g)}t.add(c(1.2,0,.3)),h=.9,m=p=>{for(let g of x)g.rotation.x=Math.PI/2+g.userData.s*Math.sin(p.phase*9)*.7}}else if(n==="gold"){u=a(new $e(.42,18,14),0,.5,0),l(.36,.58,.12,.8),d=new rt,d.position.y=.5,t.add(d);for(let f=0;f<4;f++){let x=new q(Ut,Ri(16773792,.9)),p=f/4*Math.PI*2;x.position.set(Math.cos(p)*.62,Math.sin(p)*.62,0),x.scale.setScalar(.35),d.add(x)}t.add(c(2.2,16767050,.6)),m=f=>{f.g.rotation.y+=.02}}else{u=a(jp),l(.42,.68,.15,1);let f=new q(Hb,o);f.position.set(.44,.46,0),f.scale.set(.5,1.4,.9),t.add(f),m=x=>{x.g.rotation.x=Math.sin(x.phase*.5)*.14}}return u.userData.glow=i,{body:u,anim:m,extra:d,opacity:s,hover:h}}function Vb(n){let e=Ie[n.type],t=new rt,i=bm(n.type,e,t),s=i.body,r=i.extra||null;t.scale.setScalar(e.size*2);let a=new rt,o=new q(Ut,new Fe({color:0,transparent:!0,opacity:.6,depthTest:!1})),l=new q(Ut,new Fe({color:16747176,transparent:!0,depthTest:!1}));o.scale.set(.7,.08,1),l.scale.set(.68,.06,1),l.position.z=.001,o.renderOrder=10,l.renderOrder=11,a.add(o,l);let c=null,u=null;n.shieldMax&&(c=new q(Ut,new Fe({color:0,transparent:!0,opacity:.6,depthTest:!1})),u=new q(Ut,new Fe({color:7325951,transparent:!0,depthTest:!1})),c.scale.set(.7,.06,1),c.position.y=.075,u.scale.set(.68,.04,1),u.position.set(0,.075,.001),c.renderOrder=10,u.renderOrder=11,a.add(c,u));let m=new rt;m.add(t,a);let d=null;n.shieldMax&&(d=new q(new $e(.75,20,14),new Fe({color:10475775,transparent:!0,opacity:.25,blending:Wt,depthWrite:!1})),d.position.y=.55,t.add(d));let h=new q(new Pn(.32,.4,24),new Fe({color:13215999,transparent:!0,opacity:.8,side:vt,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.03,h.visible=!1,m.add(h);let f=new q(new Pn(.42,.56,28),new Fe({color:16777215,transparent:!0,opacity:.8,side:vt,depthWrite:!1,blending:Wt}));f.rotation.x=-Math.PI/2,f.position.y=.04,f.visible=!1,m.add(f);let x=new q(Ut,new Fe({color:Yt.call.color,transparent:!0,depthTest:!1}));x.scale.set(.68,.04,1),x.position.set(0,-.07,.002),x.renderOrder=12,x.visible=!1,a.add(x),ot.add(m);let p={root:m,g:t,body:s,bar:a,bg:o,fg:l,sbg:c,sfg:u,shield:d,mark:h,aura:f,tfg:x,extra:r,anim:i.anim,baseOpacity:i.opacity,hover:i.hover??.12,phase:Math.random()*6,dying:0,last:dt(n.x,n.y)};return m.position.copy(dt(n.x,n.y)),Pi.set(n.id,p),p}var Wb=new Pn(.4,.5,40);function Mm(n){let e=xt[n.type],t=new rt,i=new q(new st(.36,.42,.22,20),Pe(3817301));i.position.y=.11,i.castShadow=!0,i.receiveShadow=!0,t.add(i);let s=new hn({color:e.color,emissive:e.color,emissiveIntensity:1.4}),r=new rt;if(t.add(r),n.type==="nachtlicht"){let m=new q(new st(.05,.07,.5,10),Pe(12169894));m.position.y=.45,t.add(m);let d=new q(new $e(.18,18,14),s);d.position.y=.78,r.add(d);let h=new q(new st(.12,.24,.18,16,1,!0),Pe(15852488,{side:vt}));h.position.y=.92,r.add(h)}else if(n.type==="atem"){let m=new q(new $e(.22,20,16),new hn({color:e.color,emissive:e.color,emissiveIntensity:.8,transparent:!0,opacity:.7}));m.position.y=.6,r.add(m);let d=new q(new Vn(.32,.03,8,32),s);d.position.y=.6,d.rotation.x=Math.PI/2,r.add(d),r.userData.orb=m}else if(n.type==="kette"){let m=new q(new st(.04,.05,.9,8),Pe(7231041));m.position.y=.6,t.add(m);let d=[16751317,16765562,9430015,10944410,13215999];for(let h=0;h<10;h++){let f=h/10*Math.PI*2,x=.35+h/10*.65,p=new q(new $e(.06,8,6),new hn({color:d[h%5],emissive:d[h%5],emissiveIntensity:1.5}));p.position.set(Math.cos(f)*.2,x,Math.sin(f)*.2),r.add(p)}}else if(n.type==="lampe"){let m=new q(new st(.06,.06,.35,8),Pe(5593710));m.position.y=.38,t.add(m),r.position.y=.6;let d=new q(new st(.09,.09,.5,14),Pe(2830143,{metalness:.5,roughness:.4}));d.rotation.z=Math.PI/2,r.add(d);let h=new q(new st(.16,.1,.14,16),Pe(2830143,{metalness:.5}));h.rotation.z=-Math.PI/2,h.position.x=.3,r.add(h);let f=new q(new st(.14,.14,.02,16),s);f.rotation.z=Math.PI/2,f.position.x=.38,r.add(f)}else if(n.type==="waerme"){let m=new q(new Qe(.42,.5,.2),Pe(13784378,{roughness:.6}));m.position.y=.5,r.add(m);let d=new q(new st(.07,.09,.12,12),Pe(13784378));d.position.y=.8,r.add(d);let h=new q(new st(.08,.08,.08,12),Pe(3355443));h.position.y=.89,r.add(h);let f=new q(new $e(.08,12,10),s);f.position.set(0,.5,.11),f.scale.z=.4,r.add(f)}else if(n.type==="leuchtturm"){for(let f=0;f<4;f++){let x=new q(new st(.2-f*.025,.23-f*.025,.24,16),Pe(f%2?15920351:13125706));x.position.y=.32+f*.24,x.castShadow=!0,t.add(x)}r.position.y=1.32;let m=new q(new $e(.12,14,10),s);r.add(m);let d=new q(new ni(.16,.18,14),Pe(2830143));d.position.y=.16,r.add(d);let h=new q(Ut,Ri(e.color,.5));h.rotation.x=-Math.PI/2,h.scale.set(1.6,.35,1),h.position.x=.8,r.add(h)}else if(n.type==="tagebuch"){r.position.y=.55;let m=new q(new Qe(.46,.08,.36),Pe(5914490));r.add(m);let d=new q(new Qe(.42,.09,.32),Pe(15920351));d.position.y=.02,r.add(d);let h=new q(new Qe(.06,.06,.06),s);h.position.set(.24,.02,0),r.add(h);let f=new q(new Vn(.14,.02,8,24),s);f.position.y=.3,r.add(f),r.rotation.z=.2}else if(n.type==="spieluhr"){let m=new q(new Qe(.42,.26,.32),Pe(9067066));m.position.y=.35,t.add(m);let d=new q(new Qe(.44,.04,.34),Pe(11565642));d.position.y=.5,t.add(d);let h=new q(new Vn(.06,.015,6,14),Pe(14205056,{metalness:.6}));h.position.set(.24,.35,0),h.rotation.y=Math.PI/2,t.add(h),r.position.y=.68;let f=new q(new st(.015,.015,.2,6),Pe(14205056));r.add(f);let x=new q(new Vn(.11,.045,8,20,Math.PI*1.3),s);x.position.set(.12,.1,0),x.rotation.z=.6,r.add(x);let p=new q(new $e(.04,8,6),s);p.position.set(-.13,.12,0),r.add(p)}else if(n.type==="kerze"){let m=new q(new st(.2,.22,.04,18),Pe(13222580,{metalness:.4}));m.position.y=.24,t.add(m);let d=new q(new st(.1,.1,.42,16),Pe(15918799));d.position.y=.47,t.add(d),r.position.y=.74;let h=new q(new $e(.07,12,10),s);h.scale.set(.8,1.6,.8),r.add(h);let f=new q(Ut,Ri(e.color,.8));f.scale.setScalar(.6),r.add(f),r.userData.halo=f,r.userData.flame=h}else if(n.type==="lavalampe"){let m=new q(new st(.12,.2,.2,16),Pe(6975366,{metalness:.5}));m.position.y=.32,t.add(m);let d=new q(new st(.09,.14,.5,16),new hn({color:6950960,emissive:5900836,emissiveIntensity:.6,transparent:!0,opacity:.75}));d.position.y=.67,t.add(d);let h=new q(new st(.06,.09,.1,14),Pe(6975366,{metalness:.5}));h.position.y=.97,t.add(h),r.position.y=.6;for(let f=0;f<3;f++){let x=new q(new $e(.05+f*.012,10,8),s);x.position.y=f*.12,r.add(x)}}else if(n.type==="projektor"){r.position.y=.55;let m=new q(new $e(.22,16,12),new hn({color:1712192,emissive:e.color,emissiveIntensity:.25,roughness:.4}));r.add(m);for(let d=0;d<12;d++){let h=d/12*Math.PI*2,f=(d%3-1)*.5,x=new q(new $e(.025,6,5),s);x.position.set(Math.cos(h)*Math.cos(f)*.22,Math.sin(f)*.22,Math.sin(h)*Math.cos(f)*.22),r.add(x)}}else if(n.type==="kuscheltier"){let m=Pe(11565650),d=Pe(14727312),h=new q(new $e(.2,16,12),m);h.position.y=.38,h.scale.y=1.1,t.add(h);let f=new q(new $e(.13,12,10),d);f.position.set(0,.36,.1),f.scale.z=.5,t.add(f),r.position.y=.66;let x=new q(new $e(.15,16,12),m);r.add(x);for(let y of[-.11,.11]){let w=new q(new $e(.06,10,8),m);w.position.set(y,.12,0),r.add(w)}let p=new q(new $e(.06,10,8),d);p.position.set(0,-.03,.13),r.add(p);let g=new q(new $e(.04,8,6),new hn({color:16743066,emissive:16743066,emissiveIntensity:1}));g.position.set(0,.42,.19),t.add(g)}else if(n.type==="wecker"){r.position.y=.55;let m=new q(new st(.22,.22,.12,20),Pe(14173756));m.rotation.x=Math.PI/2,r.add(m);let d=new q(new Ns(.18,20),new Fe({color:16774360}));d.position.z=.062,r.add(d);for(let f of[-.13,.13]){let x=new q(new $e(.09,12,8,0,Math.PI*2,0,Math.PI/2),s);x.position.set(f,.2,0),x.rotation.z=-f*2.5,r.add(x)}let h=new q(new Qe(.02,.13,.01),new Fe({color:2236962}));h.position.set(0,.05,.07),r.add(h);for(let f of[-.14,.14]){let x=new q(new st(.02,.02,.2,6),Pe(3355443));x.position.set(f,.33,0),t.add(x)}r.userData.hand=h}else if(n.type==="traumfaenger"){let m=new q(new st(.03,.04,.7,8),Pe(9071178));m.position.y=.55,t.add(m),r.position.y=.95;let d=new q(new Vn(.22,.025,8,28),Pe(13213808));r.add(d);let h=new q(new Ns(.2,8),new Fe({color:e.color,transparent:!0,opacity:.35,side:vt,wireframe:!0}));r.add(h);for(let f of[-.12,0,.12]){let x=new q(new ni(.035,.16,6),s);x.position.set(f,-.32-Math.abs(f)*.3,0),x.rotation.z=Math.PI,r.add(x)}}else if(n.type==="drohne"){let m=new q(new st(.22,.22,.04,18),Pe(2830143));m.position.y=.24,t.add(m);let d=new q(new Pn(.1,.14,20),s);d.rotation.x=-Math.PI/2,d.position.y=.27,t.add(d)}r.traverse(m=>{m.isMesh&&(m.castShadow=!0)});let a=[];if(n.type==="drohne")for(let m=0;m<2;m++)a.push(Xb(e.color));let o=new rt;t.add(o);let l=new q(Ut,Ri(e.color,.35));l.rotation.x=-Math.PI/2,l.position.y=.01,t.add(l);let c=new q(Wb,new Fe({color:8188064,transparent:!0,opacity:0,blending:Wt,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.015,c.visible=!1,t.add(c),t.position.copy(dt(n.x,n.y)),ot.add(t);let u={g:t,head:r,pips:o,glow:l,up:c,pulse:0,level:0,pop:1,drones:a};return Ci.set(n.id,u),Sm(n),u}var $b=new Qe(.18,.05,.18),qb=new st(.07,.07,.01,12);function Xb(n){let e=new rt;e.add(new q($b,Pe(3817301,{metalness:.4})));for(let[s,r]of[[-.11,-.11],[.11,-.11],[-.11,.11],[.11,.11]]){let a=new q(qb,new Fe({color:13620991,transparent:!0,opacity:.5}));a.position.set(s,.04,r),e.add(a)}let t=new q(new $e(.05,10,8),new hn({color:n,emissive:n,emissiveIntensity:1.6}));t.position.y=-.04,e.add(t);let i=new q(Ut,Ri(n,.5));return i.rotation.x=-Math.PI/2,i.position.y=-.5,i.scale.setScalar(1.6),e.add(i),e.visible=!1,ot.add(e),e}function Sm(n){let e=Ci.get(n.id),t=n.level+(n.path||"");if(!(!e||e.level===t)){e.level=t,e.pips.clear();for(let i=1;i<n.level;i++){let s=i>=2&&n.path==="b"?8382719:16765562,r=new q(new Vn(.39,.025,6,28),new hn({color:s,emissive:s,emissiveIntensity:.8}));r.rotation.x=Math.PI/2,r.position.y=.06+i*.07,e.pips.add(r)}e.head.scale.setScalar(1+(n.level-1)*.12),e.glow.scale.setScalar(Da(n.type,n.level,n.path).range*1.1),e.pop=1.35}}var Yb=()=>F.low?50:160;function wm(n){let e=Ys[n];ot.remove(e.o),Em.has(e.o.geometry)||e.o.geometry.dispose(),e.o.material.dispose(),Ys.splice(n,1)}function Dn(n,e,t){for(;Ys.length>=Yb();)wm(0);ot.add(n),Ys.push({o:n,life:e,max:e,update:t})}var Tm=new st(1,1,1,8,1,!0),ys=new Pn(.88,1,40),Em=new Set([Tm,ys]),Vu=new $e(.09,10,8);Em.add(Vu);function ic(n,e,t,i,s){let r=n.distanceTo(e),a=new q(Tm,new Fe({color:t,transparent:!0,opacity:.9,blending:Wt,depthWrite:!1}));a.scale.set(i,r,i),a.position.copy(n).add(e).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new U(0,1,0),e.clone().sub(n).normalize()),Dn(a,s,(o,l)=>{a.material.opacity=.9*l})}function Zb(n,e,t){let i=[];for(let o=0;o<=6;o++){let l=n.clone().lerp(e,o/6);o>0&&o<6&&l.add(new U((Math.random()-.5)*.25,(Math.random()-.5)*.2,(Math.random()-.5)*.25)),i.push(l.x,l.y,l.z)}let r=new Vt;r.setAttribute("position",new ct(i,3));let a=new ca(r,new yr({color:t,transparent:!0,blending:Wt}));Dn(a,.18,(o,l)=>{a.material.opacity=l})}function Zi(n,e,t=8){F.low&&(t=Math.ceil(t/3));for(let i=0;i<t;i++){let s=new q(Vu,new Fe({color:e,transparent:!0,blending:Wt,depthWrite:!1}));s.position.copy(n);let r=new U((Math.random()-.5)*2,.8+Math.random()*1.5,(Math.random()-.5)*2);Dn(s,.6,(a,o,l)=>{s.position.addScaledVector(r,l),s.material.opacity=o,s.scale.setScalar(.5+o)})}}var uu=n=>dt(n.x,n.y,n.type==="lampe"?.62:n.type==="nachtlicht"?.8:n.type==="leuchtturm"?1.32:.65),Sn=n=>dt(n.x,n.y,.45),jb=new Qe(.24,.04,.42),sc=new Map,Kb=new $e(.14,14,10);function Jb(){for(let n of S.mines){if(sc.has(n))continue;let e=new q(Kb,new hn({color:16734842,emissive:16726634,emissiveIntensity:.9,transparent:!0,opacity:.85}));e.position.copy(dt(n.x,n.y,.12)),e.scale.setScalar(.01),ot.add(e),sc.set(n,e)}for(let[n,e]of sc){if(!S.mines.includes(n)||e.parent!==ot){e.parent&&e.parent.remove(e),e.material.dispose(),sc.delete(n);continue}let t=Math.min(1,e.scale.x+.05);e.scale.set(t*(1+Math.sin(bt*3+n.x)*.08),t*(1-Math.sin(bt*3+n.x)*.08),t)}}function Qb(n){let e=new rt,t=new q(jb,Pe(1381916,{roughness:.3}));t.position.y=.04,e.add(t);let i=Yt[n.kind].color,s=new q(Ut,new Fe({color:i}));s.rotation.x=-Math.PI/2,s.scale.set(.2,.36,1),s.position.y=.065,e.add(s);let r=new q(Ut,Ri(i,.7));r.rotation.x=-Math.PI/2,r.scale.setScalar(1.6),r.position.y=.07,e.add(r);let a=new q(new Pn(Nr-.1,Nr,48),new Fe({color:i,transparent:!0,opacity:.35,side:vt,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.04,a.visible=!Yt[n.kind].global,e.add(a),e.position.copy(dt(n.x,n.y,0)),e.rotation.y=n.id%7*.6,ot.add(e),$a.set(n.id,{g:e,screen:s,glow:r,ring:a,p:n})}function Am(n){let e=$a.get(n);e&&(ot.remove(e.g),$a.delete(n))}function Eu(n){let e=Pi.get(n);e&&(ot.remove(e.root),Pi.delete(n),e.root.traverse(t=>{t.material&&t.material.dispose()}))}function Jp(n,e,t,i){let s=new q(ys,new Fe({color:e,transparent:!0,side:vt,depthWrite:!1,blending:Wt}));s.rotation.x=-Math.PI/2,s.position.copy(dt(n.x,n.y,.06)),Dn(s,i,(r,a)=>{s.scale.setScalar(.3+(1-a)*t),s.material.opacity=a*.7})}var du=null;function eM(n){if(!du){let i=document.createElement("canvas");i.width=i.height=64;let s=i.getContext("2d");s.fillStyle="#dfe6ff",s.font="bold 48px sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("z",32,34),du=new hs(i)}let e=new q(Ut,new Fe({map:du,transparent:!0,depthWrite:!1})),t=Sn(n).add(new U(.2,.5,0));e.position.copy(t),e.scale.setScalar(.35),e.quaternion.copy(yn.quaternion),Dn(e,1.2,(i,s)=>{e.position.y=t.y+(1-s)*.6,e.material.opacity=s})}function fc(){for(let n of S.events)if(n.t==="spawn"||n.t==="split"){let e=Vb(n.g);n.t==="split"&&e.g.scale.multiplyScalar(.3),n.t==="spawn"&&!Ie[n.g.type].gold&&(Ie[n.g.type].boss||Math.random()<(S.ruhe<=6?.35:.12))&&tM(n.g),n.g.type==="grossalb"?(Nn(C("bossBig"),4e3),ze("boss")):Ie[n.g.type].boss?(Nn(C("boss"),2600),ze("boss")):n.isNew&&!F.seenTypes.includes(n.g.type)&&(F.seenTypes.push(n.g.type),ut(),Nn(C("newGhost",{name:Ie[n.g.type].name,info:Ie[n.g.type].info}),4200))}else if(n.t==="shot"){let e=uu(n.tower),t=Sn(n.to),i=new q(Vu,new Fe({color:xt[n.tower.type].color}));Dn(i,.14,(s,r)=>{i.position.copy(e).lerp(t,1-r)}),ze("shot")}else if(n.t==="snipe"){ic(uu(n.tower),Sn(n.to),12577023,.05,.35);let e=new q(new Pn(.5,.62,28),new Fe({color:12577023,transparent:!0,side:vt,depthWrite:!1,blending:Wt}));e.rotation.x=-Math.PI/2,e.position.copy(dt(n.to.x,n.to.y,.08)),Dn(e,.5,(t,i)=>{e.scale.setScalar(.6+(1-i)*1.4),e.material.opacity=i}),ze("beam")}else if(n.t==="beam")ic(uu(n.tower),Sn(n.to),n.wide?12580607:16774864,n.wide?.12:.07,.22),ze("beam");else if(n.t==="chain")Zb(n.first||n.tower.type==="wecker"?dt(n.tower.x,n.tower.y,.9):Sn(n.from),Sn(n.to),n.tower.type==="wecker"?16769126:16751317),ze("chain");else if(n.t==="ring"){Jp(n.tower,16769126,n.range,.5);let e=Ci.get(n.tower.id);e&&(e.pulse=1),ze("ring")}else if(n.t==="sleep"){Jp(n.tower,12110079,n.range,1.1);let e=Ci.get(n.tower.id);e&&(e.pulse=1),ze("lullaby");for(let t of S.ghosts)t.stun>0&&(t.x-n.tower.x)**2+(t.y-n.tower.y)**2<=n.range*n.range&&eM(t)}else if(n.t==="mine")ze("blub");else if(n.t==="boom"){let e=new q(ys,new Fe({color:n.glue?16743072:16734778,transparent:!0,side:vt,depthWrite:!1,blending:Wt}));e.rotation.x=-Math.PI/2,e.position.copy(dt(n.m.x,n.m.y,.08)),Dn(e,.45,(t,i)=>{e.scale.setScalar(.2+(1-i)*n.blast),e.material.opacity=i}),Zi(dt(n.m.x,n.m.y,.2),n.glue?16743072:16738890,6),ze("boom")}else if(n.t==="star")ic(Sn(n.to).add(new U(-1.2,3.5,-.6)),Sn(n.to),14674175,.05,.3),Zi(Sn(n.to),14674175,5),ze("star");else if(n.t==="ground")Zi(Sn(n.g),10467583,5);else if(n.t==="catch")ic(dt(n.tower.x,n.tower.y,.95),Sn(n.to),14725375,.04,.4),Zi(Sn(n.to),14725375,10),ze("catch");else if(n.t==="drone"){for(let e of n.pos){let t=new q(ys,new Fe({color:16751194,transparent:!0,side:vt,depthWrite:!1,blending:Wt}));t.rotation.x=-Math.PI/2,t.position.copy(dt(e.x,e.y,.1));let i=S.stats_(n.tower).hitR;Dn(t,.3,(s,r)=>{t.scale.setScalar(i*(.5+(1-r)*.5)),t.material.opacity=r*.6})}ze("buzz")}else if(n.t==="ping"){let e=Yt[n.p.kind],t=e.global?Math.max(S.level.W,S.level.H)*.75:Nr,i=new q(ys,new Fe({color:e.color,transparent:!0,side:vt,depthWrite:!1,blending:Wt}));i.rotation.x=-Math.PI/2,i.position.copy(dt(n.p.x,n.p.y,.06)),Dn(i,e.global?1.4:.8,(s,r)=>{i.scale.setScalar(.2+(1-r)*t),i.material.opacity=r*.8}),ze(n.p.kind==="alarm"?"alarm":"ping")}else if(n.t==="pulse"){let e=new q(ys,new Fe({color:8378568,transparent:!0,side:vt,depthWrite:!1,blending:Wt}));e.rotation.x=-Math.PI/2,e.position.copy(dt(n.tower.x,n.tower.y,.05)),Dn(e,.9,(i,s)=>{e.scale.setScalar(.3+(1-s)*n.range),e.material.opacity=s*.7});let t=Ci.get(n.tower.id);t&&(t.pulse=1)}else if(n.t==="splash"){let e=new q(ys,new Fe({color:16747084,transparent:!0,side:vt,depthWrite:!1,blending:Wt}));e.rotation.x=-Math.PI/2,e.position.copy(dt(n.tower.x,n.tower.y,.08)),Dn(e,.4,(i,s)=>{e.scale.setScalar(.2+(1-s)*n.range),e.material.opacity=s*.8});let t=Ci.get(n.tower.id);t&&(t.pop=1.12),ze("chain")}else if(n.t==="heal"){let e=new q(ys,new Fe({color:8380592,transparent:!0,side:vt,depthWrite:!1,blending:Wt}));e.rotation.x=-Math.PI/2,e.position.copy(dt(n.g.x,n.g.y,.06)),Dn(e,.7,(t,i)=>{e.scale.setScalar(.2+(1-i)*1.5),e.material.opacity=i*.6})}else if(n.t==="shieldBreak")Zi(Sn(n.g),10475775,10);else if(n.t==="pause")Zi(Sn(n.g),16777215,5);else if(n.t==="summon")Nn(C("summon"),2e3),ze("boss");else if(n.t==="die"){let e=Pi.get(n.g.id);e&&(e.dying=.5,Zi(e.root.position.clone().setY(.5),Ie[n.g.type].color,Ie[n.g.type].boss||Ie[n.g.type].gold?24:8)),Ie[n.g.type].gold?(ze("gold"),F.life.gold++,ut(),Zt("gold"),F.life.gold>=10&&Zt("gold10")):ze("pop")}else n.t==="leak"?(Pi.get(n.g.id)&&Eu(n.g.id),Ai.shake=.5,iM(),ze("leak"),vs("leak")||uc("leak",9)):n.t==="goldGone"?Pi.get(n.g.id)&&Eu(n.g.id):n.t==="light"?(ze("light"),Nn(C("lightOn"),1200),Zt("light")):n.t==="phone"?(Qb(n.p),ze("phone"),F.phoneSeen||(F.phoneSeen=!0,ut(),Nn(C("phoneMsg"),4200))):n.t==="phoneOff"?(Am(n.p.id),ze("phoneOff"),F.life.phones++,ut(),F.life.phones>=10&&Zt("phone10")):n.t==="waveEnd"&&(ze("wave"),zr(),S.state==="build"&&(Nn(C("waveDone",{w:n.wave,b:tu(n.wave)}),1800),kM(),qa(Fu(S.night-1,S.wave)),setTimeout(zm,900)));S.events.length=0}var cc=[];function tM(n){let e=document.createElement("div");e.className="whisper",e.textContent=n.type==="grossalb"?C("whisperBig"):Ie[n.type].boss?C("whisperBoss"):Gs[Math.floor(Math.random()*Gs.length)],N("ui").appendChild(e),cc.push({el:e,g:n,life:3.2})}function nM(n){for(let e=cc.length-1;e>=0;e--){let t=cc[e];t.life-=n;let i=Pi.get(t.g.id);if(t.life<=0||!i){t.el.remove(),cc.splice(e,1);continue}let s=i.root.position.clone().setY(1.3).project(yn);t.el.style.transform=`translate(${(s.x*.5+.5)*innerWidth}px, ${(-s.y*.5+.5)*innerHeight}px) translate(-20px, -100%)`,t.el.style.opacity=Math.min(1,t.life*2)}}var Qp=0;function Nn(n,e=2200){let t=N("banner");t.textContent=n,t.classList.add("on"),clearTimeout(Qp),Qp=setTimeout(()=>t.classList.remove("on"),e)}function iM(){let n=N("flash");n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}var em=new ya,tm=new Ce,sM=new fn(new U(0,1,0),0),Fr=null,at=null;function Cm(n){let e=Tt.domElement.getBoundingClientRect();tm.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),em.setFromCamera(tm,yn);let t=new U;if(!em.ray.intersectPlane(sM,t))return null;let i=Math.round(t.x+Gu),s=Math.round(t.z+Hu);return i<0||s<0||i>=S.level.W||s>=S.level.H?null:{x:i,y:s}}Tt.domElement.addEventListener("pointerdown",n=>{Fr={x:n.clientX,y:n.clientY,b:n.button},Wu(!1)});var Or=null,pc="";Tt.domElement.addEventListener("pointermove",n=>{if(!S||n.pointerType==="touch")return;at=Cm(n);let e=at&&S.tileModAt(at.x,at.y),t=e?e.x+","+e.y:"";t!==pc&&(pc=t,e?(_n=Tt.domElement,Ft.className="",Ft.textContent=Du(e),Ft.hidden=!1):_n===Tt.domElement&&(Ft.hidden=!0,_n=null)),e&&!Ft.hidden&&qu(n)});Tt.domElement.addEventListener("pointerleave",n=>{n.pointerType!=="touch"&&(at=null,pc="",_n===Tt.domElement&&(Ft.hidden=!0,_n=null))});Tt.domElement.addEventListener("pointerup",n=>{if(!Fr||!S)return;let e=Math.hypot(n.clientX-Fr.x,n.clientY-Fr.y),t=Fr.b;if(Fr=null,e>6)return;if(t===2){ws(null),wn(null);return}if(t!==0)return;let i=Cm(n);if(at=i,!i){wn(null);return}let s=S.phoneAt(i.x,i.y);if(s){Be?(ze("no"),Ji(C("phonePaused"))):(S.dismissPhone(s),fc());return}let r=S.towerAt(i.x,i.y);if(r){ws(null),wn(r);return}if(!wt&&S.tileAt(i.x,i.y)===li){wn({clutter:!0,x:i.x,y:i.y});return}if(!wt&&S.tileModAt(i.x,i.y)){wn(null),Ji(Du(S.tileModAt(i.x,i.y)));return}if(wt&&n.pointerType==="touch"&&!(Or&&Or.x===i.x&&Or.y===i.y)){Or=i,at=i,Ji((S.canBuild(i.x,i.y)?C("tapAgain"):C("cantBuild"))+(S.tileModAt(i.x,i.y)?" "+Du(S.tileModAt(i.x,i.y)):""));return}if(wt){if(Or=null,S.canBuild(i.x,i.y)){let a=S.build(wt,i.x,i.y);a?(Mm(a),ze("build"),Xu("build"),Va||!n.shiftKey&&S.mut<S.costOf(wt)?ws(null):Ki&&Ji(C("tapNext",{name:xt[wt].name}))):(ze("no"),Nn(C("noMut"),1200))}else ze("no");return}wn(null)});Tt.domElement.addEventListener("contextmenu",n=>n.preventDefault());function ws(n){if(n&&S&&S.isLocked(n)){ze("no"),Ji(C("lockedTip",{name:xt[n].name}));return}wt=n&&wt!==n?n:null,Or=null,Ki&&(at=null),n&&wn(null),Ji(wt?`${xt[wt].name}: ${F.info?xt[wt].desc+" ":""}${Ki?C("tapFree"):""}`:""),document.querySelectorAll(".tbtn").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.type===wt))),n&&Wu(!1),Rm(),zr()}var Va=!1,rM=()=>{let n=document.getElementById("towers");return!!(n&&n.classList.contains("sheet"))};function zr(){let n=!!(S&&ku()&&F.sheetPause!==!1&&(rM()||wt)&&S.state==="wave");n&&!Be?(Be=!0,Va=!0):!n&&Va&&(Be=!1,Va=!1)}function fu(){let n=document.getElementById("bpBtn");n&&(n.setAttribute("aria-pressed",String(F.sheetPause!==!1)),n.textContent=C("bpBtn"))}function Wu(n){let e=N("towers");if(!e)return;e.classList.toggle("sheet",!!n);let t=document.getElementById("sheetBtn");t&&t.setAttribute("aria-expanded",String(!!n));let i=document.getElementById("bpNote");i&&(i.hidden=!(n&&!F.sheetPauseSeen)),zr()}function Rm(){let n=document.getElementById("sheetBtn");if(!n)return;let e=wt&&xt[wt];n.innerHTML=`<span class="chev" aria-hidden="true">\u25B4</span> ${C("shop")} <small>(${Ua.length})</small>${e?`<span class="cur" style="--c:#${e.color.toString(16).padStart(6,"0")}"><span class="dot"></span>${e.name} \xB7 ${S?S.costOf(wt):e.cost}</span>`:""}`}var nm=0;function Ji(n){let e=N("tip");e&&(e.textContent=n,e.hidden=!n,clearTimeout(nm),n&&!wt&&(nm=setTimeout(()=>e.hidden=!0,2500)))}function wn(n){lt=n,Ya(),Lm()}var pi=null,im="";function Pm(){if(!S)return null;if(wt&&xt[wt].kind==="snipe"&&at&&S.canBuild(at.x,at.y))return{type:wt,x:at.x,y:at.y,minRange:S.statsFor(wt,1,null,at.x,at.y).minRange,key:`p${at.x},${at.y}`};let n=lt;return n&&!n.clutter&&xt[n.type].kind==="snipe"?{type:n.type,x:n.x,y:n.y,minRange:S.stats_(n).minRange,key:`s${n.id}:${n.level}${n.path||""}`}:null}function aM(){let n=Pm(),e=n?n.key+"|"+S.cleared.length:"";e!==im&&(im=e,Lm(n))}function Lm(n=Pm()){if(pi&&(pi.parent&&pi.parent.remove(pi),pi.geometry.dispose(),pi=null),!n||!S)return;let e=S.level,t=n.minRange,i=[];for(let a=0;a<e.H;a++)for(let o=0;o<e.W;o++){if(o===n.x&&a===n.y||S.tileAt(o,a)===li)continue;(o-n.x)**2+(a-n.y)**2<t*t?i.push([o,a,0]):S.clearSight(n,{x:o,y:a})||i.push([o,a,1])}if(!i.length)return;pi=new ls(new Hi(.96,.96),new Fe({color:16777215,transparent:!0,opacity:.42,depthWrite:!1}),i.length);let s=new Nt,r=new We;i.forEach(([a,o,l],c)=>{s.position.copy(dt(a,o,.03)),s.rotation.set(-Math.PI/2,0,0),s.updateMatrix(),pi.setMatrixAt(c,s.matrix),pi.setColorAt(c,r.setHex(l?16727381:9081e3))}),pi.renderOrder=2,ot.add(pi)}addEventListener("keydown",n=>{if(!S||n.target.closest("input,textarea"))return;let e=Dm();if(/^[0-9]$/.test(n.key)&&e[(+n.key||10)-1])ws(e[(+n.key||10)-1]);else if(n.key===" ")n.preventDefault(),document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),Lu();else if(n.key==="Enter"||n.key==="n"){if(n.target.closest("button,select"))return;n.preventDefault(),Za()}else n.key==="Escape"?N("ctl").classList.contains("open")?Zn(!1):(ws(null),wn(null)):n.key==="u"&&lt&&!lt.clutter?Au():n.key==="v"&&lt?Om():n.key==="p"?Lu():n.key==="f"?Jm():n.key==="i"?N("infoBtn").click():n.key==="l"&&$m()});var oM=n=>Math.floor(n).toLocaleString(su()),Im=["licht","funken","waerme","hilfe"],hc=n=>xt[n].dtype||"hilfe",sm=n=>n==="hilfe"?C("catHelp"):In[n].name,rm=n=>n==="hilfe"?"#9fd8c8":In[n].color,Dm=()=>Im.flatMap(n=>Ua.filter(e=>hc(e)===n));function Nm(){setTimeout(Bm,0);let n=N("towers");n.innerHTML=`<button id="sheetBtn" class="small" aria-expanded="false" aria-controls="tlist"></button>
    <div id="bpNote" hidden><p>${C("bpNote")}</p><div><button class="small" id="bpKeep">${C("bpKeep")}</button><button class="small" id="bpOff">${C("bpOff")}</button></div></div><div class="thead"><div class="tcats">${Im.filter(s=>Ua.some(r=>hc(r)===s)).map(s=>`<button class="small" data-cat="${s}" style="--c:${rm(s)}">${sm(s)}</button>`).join("")}<button class="small" id="descBtn" aria-pressed="${!!F.info}" title="${C("tInfo")}">${C("descShort")}</button><button class="small" id="bpBtn" title="${C("tBp")}"></button></div></div><div class="tlist" id="tlist"></div>`;let e=N("tlist");N("descBtn").onclick=()=>N("infoBtn").click(),N("sheetBtn").onclick=()=>Wu(!n.classList.contains("sheet"));let t=s=>{F.sheetPause=s,F.sheetPauseSeen=!0,ut(),N("bpNote").hidden=!0,fu(),zr()};N("bpKeep").onclick=()=>t(!0),N("bpOff").onclick=()=>t(!1),N("bpBtn").onclick=()=>{F.sheetPause=F.sheetPause===!1,F.sheetPauseSeen=!0,ut(),N("bpNote").hidden=!0,fu(),zr()},Rm(),fu(),n.querySelectorAll("[data-cat]").forEach(s=>s.onclick=()=>{let r=e.querySelector(`[data-cath="${s.dataset.cat}"]`);r&&e.scrollTo({top:r.offsetTop-e.offsetTop,behavior:Bu?"auto":"smooth"})});let i=null;Dm().map(s=>[s,xt[s]]).forEach(([s,r],a)=>{if(hc(s)!==i){i=hc(s);let m=document.createElement("div");m.className="tcat",m.dataset.cath=i,m.style.setProperty("--c",rm(i)),m.textContent=sm(i),e.appendChild(m)}let o=document.createElement("button");o.className="tbtn",o.dataset.type=s,o.setAttribute("aria-pressed","false"),o.style.setProperty("--c","#"+r.color.toString(16).padStart(6,"0"));let l=S?S.costOf(s):r.cost,c=S&&S.isLocked(s),u=l>r.cost?"up":l<r.cost?"down":"";o.classList.toggle("locked",!!c),o.disabled=!!c,o.innerHTML=`<span class="dot"></span><b>${r.name}</b><span class="cost">${c?`<em class="lock">${C("locked")}</em>`:`<span class="${u}">${l}</span>`} ${C("sMut")}${r.dtype?` \xB7 <i style="color:${In[r.dtype].color}">${In[r.dtype].name}</i>`:""}</span><kbd>${a<9?a+1:a===9?0:""}</kbd><small class="tdesc">${r.desc}</small>`,o.title=r.desc,o.onclick=()=>ws(s),e.appendChild(o)}),Fm()}function Um(){let n=document.getElementById("towers");return n&&!ku()?n.offsetWidth+12:0}function Fm(){let n=innerWidth,e=innerHeight,t=Um();t?yn.setViewOffset(n,e,t/2,0,n,e):yn.clearViewOffset()}var lM=()=>({first:C("tFirst"),last:C("tLast"),strong:C("tStrong")}),cM=["I","II","III","IV"];function $u(){let n=lt;return!n||!S?"":n.clutter?`c${n.x},${n.y},${S.mut>=S.clearCost()}`:[n.id,n.level,n.path,n.target,n.userSet,n.spent,n.level<Xi&&S.mut>=S.upCost(n),S.state==="wave"].join("|")}function hM(n){let e=N("panel"),t=(S.level.clutter.find(s=>s.x===n.x&&s.y===n.y)||{}).kind||"socken",i=S.clearCost();e.hidden=!1,e.innerHTML=`
    <button class="small close" id="panelClose" aria-label="${C("close")}">\u2715</button>
    <h3>${C("k_"+t)}</h3>
    <p class="desc">${C("clutterDesc")}</p>
    <div class="acts"><button id="clearBtn" ${S.mut<i?"disabled":""}>${C("clearBtn")} <b>${i} ${C("sMut")}</b></button></div>`,N("clearBtn").onclick=()=>{if(!S.clearClutter(n.x,n.y)){ze("no");return}let s=dc.get(n.x+","+n.y);s&&(Zi(s.position.clone().setY(.3),1322e4,12),ot.remove(s),dc.delete(n.x+","+n.y)),S.level.clutter=S.level.clutter.filter(r=>!(r.x===n.x&&r.y===n.y)),ze("clear"),wn(null),S.stats.cleared>=5&&Zt("tidy")},N("panelClose").onclick=()=>wn(null),e.dataset.key=$u()}function Ya(){let n=N("panel");if(lt&&lt.clutter){if(S.tileAt(lt.x,lt.y)===li)return hM(lt);lt=null}if(!lt||!S.towers.includes(lt)){n.hidden=!0,lt=null;return}let e=lt,t=xt[e.type],i=S.stats_(e),s=S.needsPath(e),r=e.level<Xi?S.upCost(e):0,a=e.level<Xi&&!s?S.statsFor(e.type,e.level+1,e.path,e.x,e.y):null,o=(h,f,x,p=g=>g.toFixed(1))=>`<div><span>${h}</span> ${p(f)}${x!=null&&p(x)!==p(f)?` <i>\u2192 ${p(x)}</i>`:""}</div>`,l=h=>Math.round(h*100)+" %",c=e.type==="lampe"&&!e.userSet?"strong":e.target,u=t.kind==="bolt"||t.kind==="beam"||t.kind==="chain"||t.kind==="snipe"||t.kind==="ignite"||t.kind==="charge",m=e.path?`<p class="pathnow"><b>${t.paths[e.path].name}:</b> ${t.paths[e.path].desc}</p>`:"",d=s?`
    <p class="note">${C("pathHint")}</p>
    <div class="paths">${["a","b"].map(h=>`
      <button class="pathbtn" data-p="${h}" ${S.mut<r?"disabled":""}>
        <b>${t.paths[h].name}</b><small>${t.paths[h].desc}</small><em>${r} ${C("sMut")}</em>
      </button>`).join("")}</div>`:"";n.hidden=!1,n.innerHTML=`
    <button class="small close" id="panelClose" aria-label="${C("close")}">\u2715</button>
    <h3>${t.name} <small>${C("level")} ${cM[e.level-1]}</small></h3>
    <p class="desc">${t.desc}</p>
    ${m}
    ${S.tileModAt(e.x,e.y)?`<p class="tilemod">${TM(S.tileModAt(e.x,e.y))}</p>`:""}
    <div class="facts">
      ${t.dtype?`<div><span>${C("fDtype")}</span> <i style="color:${In[t.dtype].color}">${In[t.dtype].name}</i></div>`:""}
      ${i.dmg?o(C("fDmg"),i.dmg,a?.dmg):""}
      ${i.rate&&i.dmg?o(C("fRate"),i.rate,a?.rate,h=>h.toFixed(2)):""}
      ${o(C("fRange"),i.range,a?.range,h=>h>=50?"\u221E":h.toFixed(1))}
      ${t.kind==="snipe"?`<div><span>${C("fSight")}</span> ${Math.round(S.sightShare(e.x,e.y,i.minRange)*100)} %</div>`:""}
      ${i.slow?o(C("fSlow"),i.slow,a?.slow,l):""}
      ${i.chain?o(C("fChain"),i.chain,a?.chain,h=>String(h)):""}
      ${i.targets>1?o(C("fTargets"),i.targets,a?.targets,h=>String(h)):""}
      ${i.burn?o(C("fBurn"),i.burn,a?.burn):""}
      ${i.mark?o(C("fMark"),i.mark,a?.mark,l):""}
      ${i.pause?o(C("fPause"),i.pause,a?.pause,h=>h.toFixed(1)+" s"):""}
      ${i.sleep?o(C("fSleep"),i.sleep,a?.sleep,h=>h.toFixed(1)+" s"):""}
      ${i.sleep||t.kind==="mine"||t.kind==="charge"?o(C("fEvery"),1/i.rate,a&&1/a.rate,h=>h.toFixed(1)+" s"):""}
      ${i.heat?o(C("fHeat"),i.heat,a?.heat):""}
      ${i.stacks?o(C("fStacks"),i.stacks,a?.stacks,h=>String(h)):""}
      ${i.spread?o(C("fSpread"),i.spread,a?.spread,h=>String(h)):""}
      ${i.mines?o(C("fMines"),i.mines,a?.mines,h=>String(h)):""}
      ${i.blast?o(C("fBlast"),i.blast,a?.blast):""}
      ${i.glue?o(C("fGlue"),i.glue,a?.glue,h=>h.toFixed(0)+" s"):""}
      ${i.star?o(C("fStar"),i.star,a?.star):""}
      ${i.buffDmg?o(C("fBuffDmg"),i.buffDmg,a?.buffDmg,l):""}
      ${i.buffRate?o(C("fBuffRate"),i.buffRate,a?.buffRate,l):""}
      ${i.charges?o(C("fCharges"),i.charges,a?.charges,h=>String(h)):""}
      ${i.heal?o(C("fHeal"),i.heal,a?.heal,h=>"+"+h):""}
      ${i.drones?o(C("fDrones"),i.drones,a?.drones,h=>String(h)):""}
    </div>
    ${u?`<div class="target"><span>${C("aim")}</span>${Object.entries(lM()).map(([h,f])=>`<button class="small" data-t="${h}" aria-pressed="${c===h}">${f}</button>`).join("")}</div>`:""}
    ${d}
    <div class="acts">
      ${s?"":`<button id="upBtn" ${e.level>=Xi||S.mut<r?"disabled":""}>${e.level<Xi?`${C("upgrade")} <b>${r} ${C("sMut")}</b>`:C("maxLevel")}</button>`}
      <button id="sellBtn">${C("sell")} <b>+${Qh(e.spent)}</b></button>
    </div>`,n.querySelectorAll("[data-t]").forEach(h=>h.onclick=()=>{e.target=h.dataset.t,e.userSet=!0,Ya()}),n.querySelectorAll("[data-p]").forEach(h=>h.onclick=()=>Au(h.dataset.p)),N("upBtn")&&(N("upBtn").onclick=()=>Au()),N("sellBtn").onclick=Om,N("panelClose").onclick=()=>wn(null),n.dataset.key=$u()}function Au(n){lt&&S.upgrade(lt,n)&&(Sm(lt),ze("build"),lt.level>=Xi&&Zt("maxed"),Ya())}function Om(){if(!lt||lt.clutter)return;let n=Ci.get(lt.id);n&&(Zi(n.g.position.clone().setY(.4),16765562,10),ot.remove(n.g),n.drones.forEach(e=>ot.remove(e)),Ci.delete(lt.id)),S.sell(lt),ze("sell"),wn(null)}function uM(n){let e=Math.round((n.scale-1)*100);if(!e||!n.preview)return"";let t=n.lastProg==null?"":" "+C("scaleLast",{p:Math.round(n.lastProg*100)});return` <span class="scl ${e>0?"up":"down"}" title="${C("scaleTip")}${t}">${e>0?"+":"\u2212"}${Math.abs(e)} %</span>`}var mc=(n,e)=>`<span class="dchip ${e}" style="--c:${In[n].color}">${In[n].name}</span>`;function dM(n){return n.themes?`<b>${C("themeLbl")}:</b> ${n.themes.map(e=>C("theme_"+e)).join(" + ")}${n.advice.good.length?` \xB7 ${n.advice.good.map(e=>mc(e,"good")).join(" ")} ${C("goodVs")}`:""}${n.advice.bad.length?` \xB7 ${n.advice.bad.map(e=>mc(e,"bad")).join(" ")} ${C("weakTonight")}`:""}`:""}function Bm(){if(!S)return;let n=e=>S.advice.good.includes(e)?"good":S.advice.bad.includes(e)?"bad":"";document.querySelectorAll(".tbtn").forEach(e=>{let t=n(xt[e.dataset.type].dtype);e.classList.toggle("adv-good",t==="good"),e.classList.toggle("adv-bad",t==="bad"),e.title=t?C(t==="good"?"tRecGood":"tRecBad"):""}),document.querySelectorAll("[data-cat]").forEach(e=>{let t=n(e.dataset.cat);e.classList.toggle("adv-good",t==="good"),e.classList.toggle("adv-bad",t==="bad")})}var $s=null,ka={};function fM(n){if(ka[n]!==void 0)return ka[n];try{$s||($s=new La({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),$s.setPixelRatio(1),$s.setSize(180,180),$s.outputColorSpace=Ht);let e=new _r;e.add(new Mr(14673663,3156026,1.6));let t=new Sr(16777215,1.4);t.position.set(3,4,2),e.add(t);let i=new rt;bm(n,Ie[n],i),e.add(i);let s=new Hn().setFromObject(i),r=s.getCenter(new U),a=s.getSize(new U).length(),o=new cn(32,1,.01,100);o.position.set(r.x+a*1.45,r.y+a*.55,r.z+a*.75),o.lookAt(r),$s.render(e,o),ka[n]=$s.domElement.toDataURL()}catch{ka[n]=""}return ka[n]}function km(n){let e=Ie[n],t=e.res||{},i=Object.keys(t).filter(a=>t[a]>1),s=Object.keys(t).filter(a=>t[a]<1),r=fM(n);return`<div class="gcard">${r?`<img src="${r}" alt="" width="120" height="120">`:""}<div><b>${e.name}</b><p>${e.info}</p>
    ${i.length?`<p class="gvs">${i.map(a=>mc(a,"good")).join(" ")} ${C("goodVs")}</p>`:""}${[[s.filter(a=>t[a]<=.6),"badVs"],[s.filter(a=>t[a]>.6),"badVsMild"]].filter(([a])=>a.length).map(([a,o])=>`<p class="gvs">${a.map(l=>mc(l,"bad")).join(" ")} ${C(o)}</p>`).join("")}</div></div>`}var Ft=document.createElement("div");Ft.id="gtip";Ft.hidden=!0;document.body.appendChild(Ft);var _n=null;function qu(n){let e=Ft.offsetWidth,t=Ft.offsetHeight,i=n.clientX+14,s=n.clientY+18;i+e>innerWidth-8&&(i=Math.max(8,n.clientX-e-14)),s+t>innerHeight-8&&(s=Math.max(8,n.clientY-t-14)),Ft.style.left=i+"px",Ft.style.top=s+"px"}document.addEventListener("pointerover",n=>{if(n.pointerType==="touch")return;let e=n.target.closest&&n.target.closest("[title],[data-tip],[data-ghost]");if(!e){_n!==Tt.domElement&&(_n=null,Ft.hidden=!0);return}if(e.hasAttribute("title")){let i=e.getAttribute("title");e.removeAttribute("title"),i&&(e.dataset.tip=i,!e.hasAttribute("aria-label")&&e.textContent.trim().length<3&&e.setAttribute("aria-label",i))}let t=e.dataset.ghost&&Ie[e.dataset.ghost]?km(e.dataset.ghost):e.dataset.tip?Es(e.dataset.tip):"";if(!t){Ft.hidden=!0;return}_n=e,Ft.className=e.dataset.ghost?"card":"",Ft.innerHTML=t,Ft.hidden=!1,qu(n)});document.addEventListener("pointermove",n=>{if(!(!_n||Ft.hidden)){if(!document.body.contains(_n)){let e=document.elementFromPoint(n.clientX,n.clientY)?.closest("[data-ghost],[data-tip]");if(e&&(e.dataset.ghost||"")===(_n.dataset.ghost||"")&&(e.dataset.tip||"")===(_n.dataset.tip||""))_n=e;else{Ft.hidden=!0,_n=null;return}}qu(n)}});document.addEventListener("pointerdown",()=>{Ft.hidden=!0,_n=null,pc=""});function zm(){if(!S||S.state!=="build"||!S.preview||N("overlay").classList.contains("on"))return;let n=F.introSeen||(F.introSeen=[]),e=[...new Set(S.preview.map(([,i])=>i))].filter(i=>!n.includes(i)&&!Ie[i].gold);if(!e.length)return;e.forEach(i=>{n.push(i),F.seenTypes.includes(i)||F.seenTypes.push(i)}),ut();let t=Be;Be=!0,Lt(`<h2>${C("newGhosts")}</h2>${e.map(km).join("")}<div class="acts"><button class="primary" id="introOk">${C("newGhostsGo")}</button></div>`),N("introOk").onclick=()=>{Lt(null),Be=t}}function pM(n){let e=n.towerMods,t=Object.keys(e.cost).map(s=>{let r=Math.round((e.cost[s]-1)*100);return`<span class="tmod ${r>0?"up":"down"}">${xt[s].name} ${r>0?"+":"\u2212"}${Math.abs(r)} % ${C("gPrice")}</span>`});e.locked&&t.push(`<span class="tmod lock">${xt[e.locked].name} ${C("locked")}</span>`);let i=n.ghostMods.map(s=>{let r=Math.round(Math.abs(s.v)*100),a=s.type==="*"?C("allGhosts"):Ie[s.type].name,l=`${(s.stat==="dmg"?-s.v:s.v)>0?"+":"\u2212"}${r} % ${C(s.stat==="hp"?"gHp":s.stat==="speed"?"gSpeed":"gArmor")}`;return`<span class="tmod ${s.up?"up":"down"}">${a} ${l}</span>`});return[dM(n),t.length?`<b>${C("nightMods")}</b> ${t.join(" ")}`:"",i.length?`<b>${C("ghostMods")}</b> ${i.join(" ")}`:""].filter(Boolean).join("<br>")}function am(n){let e=n.activeBuffs(),t=Object.keys(Yt).filter(i=>e[i]);return t.length?`<b>${C("buffsLbl")}</b> `+t.map(i=>`<span class="gh" style="--c:#${Yt[i].color.toString(16).padStart(6,"0")}" title="${Yt[i].info}">\u{1F4F1} ${Yt[i].name} <i>${Yt[i].fx}</i> ${e[i].n}\xD7 \xB7 ${isFinite(e[i].t)?Math.ceil(e[i].t)+" s":"\u221E"}</span>`).join(" "):""}function om(n){if(!n)return C("lastWaveDone");let e={};for(let[,i]of n)e[i]=(e[i]||0)+1;let t=Object.keys(Ie);return Object.entries(e).sort((i,s)=>t.indexOf(i[0])-t.indexOf(s[0])).map(([i,s])=>`<span class="gh" style="--c:#${Ie[i].color.toString(16).padStart(6,"0")}" data-ghost="${i}">${s}\xD7 ${Ie[i].name}${Ie[i].invisible?` <i>${C("invisible")}</i>`:""}</span>`).join(" ")}var Zs="",kr=0,Cu=0,Ru=0,Gm=matchMedia("(max-width:760px),(max-height:500px)");function Hm(n=1){if(Cu<2)return;kr=(kr+n)%Cu;let e=N("next").querySelectorAll(".iblk"),t=N("next").querySelectorAll(".idots i");e.forEach((i,s)=>i.classList.toggle("cur",s===kr)),t.forEach((i,s)=>i.classList.toggle("on",s===kr))}N("next").addEventListener("click",()=>{Gm.matches&&(Hm(),Ru=performance.now())});function Vm(){let n=S,e=[n.night,n.wave,n.ruhe,Math.floor(n.mut),n.state,Ss,Be,n.offer&&n.offer.id,n.light.used,n.charms.length,n.state==="wave"?n.queue.length+":"+n.ghosts.length+":"+am(n):""].join("|");if(e===Zs)return;Zs=e,requestAnimationFrame(()=>{let a=document.documentElement.style;a.setProperty("--hdr",document.querySelector("header").offsetHeight+"px"),requestAnimationFrame(()=>a.setProperty("--tl",Math.round(N("topleft").getBoundingClientRect().bottom)+"px"))}),N("hNight").textContent=n.night>ui?`${n.night} \u221E`:`${n.night}/${ui}`,N("hDiff").textContent=["\u25BE","","\u25B4","\u25B4\u25B4"][n.diff.lvl],N("hDiff").className="diff d"+n.diff.lvl,N("hDiff").title=n.diff.name+": "+n.diff.info,N("hWave").textContent=`${n.wave}/${n.waves}`,N("hRuhe").textContent=n.ruhe,N("hMut").textContent=oM(n.mut),N("ruheBar").style.width=Math.min(1,n.ruhe/n.maxRuhe)*100+"%",N("hWeather").textContent=qm[n.weather],N("hWeatherBox").title=`${ci[n.weather].name}: ${ci[n.weather].info}`,N("hCharms").textContent=n.charms.length,N("hCharmBox").title=n.charms.length?yM(n.charms):C("charmNone"),N("hCharmBox").hidden=n.daily;let t=N("lightBtn");t.disabled=!n.canLight(),t.classList.toggle("ready",n.canLight()),vM(),N("hRuheBox").classList.toggle("hot",n.ruhe<=6);let i=N("waveBtn");i.disabled=n.state!=="build",i.textContent=n.state==="wave"?C("waveRunning"):C("startWave",{n:n.wave+1});let s=n.state==="wave"?n.queue.filter(([,a])=>a!=="gold").concat(n.ghosts.map(a=>[0,a.type])):null,r=[n.state==="build"?`<b>${C("nextWave")}</b>${uM(n)} ${om(n.preview)}`:s&&s.length?`<b>${C("waveLeft")}</b> ${om(s)}`:"",n.state==="wave"?am(n):"",pM(n)].filter(Boolean);Cu=r.length,N("next").innerHTML=r.map((a,o)=>`<div class="iblk${o===kr%r.length?" cur":""}">${a}</div>`).join("")+(r.length>1?`<div class="idots" aria-hidden="true">${r.map((a,o)=>`<i class="${o===kr%r.length?"on":""}"></i>`).join("")}</div>`:""),ng(),tg(),document.querySelectorAll(".tbtn").forEach(a=>a.classList.toggle("poor",n.mut<n.costOf(a.dataset.type))),lt&&N("panel").dataset.key!==$u()&&Ya()}var vs=n=>!!(F.tut&&F.tut[n]);function Xu(n){vs(n)||(F.tut={...F.tut||{},[n]:!0},ut())}var Un=null,lm=0;function uc(n,e=0){if(vs(n)||Un===n)return;Un=n;let t=N("tutHint"),i=n==="upgrade"||n==="leak";t.innerHTML=`<p>${C("tut_"+n)}</p>${i?`<button class="small" id="tutOk">${C("tutOk")}</button>`:""}`,t.hidden=!1,i&&(N("tutOk").onclick=()=>Gr(!0)),clearTimeout(lm),e&&(lm=setTimeout(()=>{Un===n&&Gr(!0)},e*1e3))}function Gr(n){Un&&n&&Xu(Un),Un=null,N("tutHint").hidden=!0}var Yu=()=>!!(S&&S.state==="build"&&S.night===1&&S.wave===0);function mM(){let n=N("overlay").classList.contains("on")||N("setModal").classList.contains("on"),e=Yu()&&!n;if(N("tutBox").hidden=!!(Ki&&N("towers").classList.contains("sheet")),N("startMid").hidden===e&&(N("startMid").hidden=!e,N("startMid").textContent=C("startWave",{n:1})),N("towers").classList.toggle("tutGlow",e&&!vs("build")),n){Un&&(N("tutHint").hidden=!0);return}Un&&(N("tutHint").hidden=!1),e?vs("build")?vs("start")||(Un==="build"&&Gr(!1),uc("start")):uc("build"):(Un==="build"||Un==="start")&&Gr(!1),S&&S.state==="build"&&S.wave>=1&&vs("start")&&!vs("upgrade")&&!Un&&uc("upgrade")}N("startMid").onclick=()=>Za();function Za(){!S||!S.startWave()||(Xu("start"),Un==="start"&&Gr(!1),ze("start"),Wm(),zr())}var Wa=0,Zu=!1,Pu=null,gM=6;function Wm(){Wa=gM}function xM(n){!Be&&!N("overlay").classList.contains("on")&&(Wa=Math.max(0,Wa-n));let e=!!(F.infoPin||Zu||Wa>0);e!==Pu&&(Pu=e,N("next").classList.toggle("off",!e),N("infoToggle").setAttribute("aria-expanded",String(e)),Zs="")}N("infoToggle").onclick=()=>{let n=Pu;Zu=!n,Wa=0,n&&F.infoPin&&(F.infoPin=!1,ut(),ju())};var ju=()=>{N("infoPin").setAttribute("aria-pressed",String(!!F.infoPin))};N("infoPin").onclick=()=>{F.infoPin=!F.infoPin,F.infoPin||(Zu=!1),ut(),ju()};ju();function $m(){if(S){if(!S.useLight()){S.state==="wave"&&!S.light.used&&Ji(C("lightLater"));return}fc()}}var _M=15,qm={klar:"\u2726",vollmond:"\u263E",gewitter:"\u26A1",regen:"\u2602",nebel:"\u224B"},yM=n=>{let e={};for(let t of n)e[t]=(e[t]||0)+1;return Object.entries(e).map(([t,i])=>`${hi[t].name}${i>1?" \xD7"+i:""}: ${hi[t].info}`).join(`
`)};function vM(){let n=N("offer"),e=S.offer;if(!e||S.state!=="build"){n.hidden=!0,n.innerHTML="";return}n.hidden=!1,n.innerHTML=`<b>${C("offerTitle")}: ${Ti[e.id].name}</b><p>${Ti[e.id].info.replace("{mut}",e.mut).replace("{cost}",e.cost)}</p>
    <div class="row"><button class="primary" id="offerYes" ${S.canTakeOffer()?"":"disabled"}>${C("take")}</button><button id="offerNo">${C("skip")}</button></div>
    <span class="count" id="offerCount"></span>`,N("offerYes").onclick=()=>{S.answerOffer(!0)&&(ze("charm"),Zs="",ji=0)},N("offerNo").onclick=()=>{S.answerOffer(!1),Zs="",ji=0}}N("lightBtn").onclick=$m;var Qi="",Ga=!1,Zn=n=>{n&&!Ga&&!Be&&S&&(Be=!0,Ga=!0),!n&&Ga&&(Be=!1,Ga=!1),N("ctl").classList.toggle("open",n),N("setModal").classList.toggle("on",n),N("setBtn").setAttribute("aria-expanded",String(n)),Qi="",Ku()};function Ku(){let n=S&&S.daily;N("menuMode").textContent=Qi==="mode"?C("sure"):n?C("toRun"):C("daily"),N("menuRestart").textContent=Qi==="restart"?C("sure"):n?C("restartDaily"):C("restartNight"),N("menuMode").classList.toggle("sure",Qi==="mode"),N("menuRestart").classList.toggle("sure",Qi==="restart"),N("menuBoard").hidden=!fi(),N("menuCode").hidden=!fi(),N("menuCharms").hidden=!S||S.daily,N("menuDiff").textContent=C("menuDiff",{d:xn[F.diff||"normal"].name}),N("menuDiff").hidden=!!(S&&S.daily)}function Xm(n){let e=Be;Be=!0;let t=F.diff||"normal",i=F.night>1||!!F.run;Lt(`<h2>${C("diffTitle")}</h2>
    ${i?`<p class="note">${C("diffNote")}</p>`:""}
    ${fi()?`<div class="lbform"><label for="runName">${C("liveName")}</label><div class="row"><input id="runName" maxlength="20" autocomplete="nickname" placeholder="${C("lbPh")}" value="${Es(F.name||"")}"></div></div>`:""}
    <div class="diffs">${Fa.map(s=>`<button data-diff="${s}" class="${s===t?"cur":""}"><b>${xn[s].name}</b><small>${xn[s].info}</small></button>`).join("")}</div>
    <div class="acts"><button id="diffBack">${C("back")}</button></div>`),document.querySelectorAll("[data-diff]").forEach(s=>s.onclick=()=>{let r=document.getElementById("runName");r&&r.value.trim()&&(F.name=r.value.trim().slice(0,20)),Be=!1,ze("start"),yc(s.dataset.diff)}),N("diffBack").onclick=()=>{Be=e,n()}}N("menuDiff").onclick=()=>{Zn(!1),Xm(()=>Lt(null))};function Ym(){if(!S)return;let n=Be;Be=!0;let e={};for(let t of S.charms)e[t]=(e[t]||0)+1;Lt(`<h2>${C("sCharms")}</h2>
    ${S.charms.length?`<ul class="achs">${Object.entries(e).map(([t,i])=>`<li class="got"><b>${hi[t].name}${i>1?` \xD7${i} <small>(${C("charmEff",{e:(2*(1-.5**i)).toLocaleString(su())})})</small>`:""}</b><span>${hi[t].info}</span></li>`).join("")}</ul>`:`<p class="note">${C("charmNone")}</p>`}
    <p class="note">${C("charmNote")}</p>
    <div class="acts"><button class="primary" id="charmBack">${C("back")}</button></div>`),N("charmBack").onclick=()=>{Lt(null),Be=n}}N("hCharmBox").onclick=Ym;function bM(){if(!S)return;let n=Be;Be=!0,Lt(`<h2>${C("sWeather")}</h2>
    <ul class="achs">${Object.keys(ci).map(e=>`<li class="${e===S.weather?"got":""}"><b>${qm[e]} ${ci[e].name}${e===S.weather?` \xB7 ${C("tonight")}`:""}</b><span>${ci[e].info}</span></li>`).join("")}</ul>
    <p class="note">${C("weatherNote")}</p>
    <div class="acts"><button class="primary" id="weatherBack">${C("back")}</button></div>`),N("weatherBack").onclick=()=>{Lt(null),Be=n}}N("hWeatherBox").onclick=bM;N("menuCharms").onclick=()=>{Zn(!1),Ym()};var Zm=()=>N("menuNews").classList.toggle("new",F.newsSeen!==nc);function jm(){let n=Be,e=vc||!S;Be=!0,F.newsSeen=nc,ut(),Zm();let t=Ba()==="de"?"de":"en";Lt(`<h2>${C("news")}</h2><div class="news">${cu.map(i=>`<h3>v${i.v}<small>${i.d}</small></h3><ul>${i[t].map(s=>`<li>${Es(s)}</li>`).join("")}</ul>`).join("")}</div>
    <div class="acts"><button class="primary" id="newsBack">${C("back")}</button></div>`),N("newsBack").onclick=()=>{e?(Be=n,Tn()):(Lt(null),Be=n)}}N("menuNews").onclick=()=>{Zn(!1),jm()};N("menuTips").onclick=()=>{F.tut={},ut(),Gr(!1),N("menuTips").textContent=C("tipsDone"),setTimeout(()=>N("menuTips").textContent=C("tipsReset"),2500)};Zm();N("menuCode").onclick=()=>{Zn(!1);let n=Be;Be=!0,Km(()=>{Lt(null),Be=n})};N("menuBoard").onclick=()=>{Zn(!1);let n=Be;Be=!0,Xa=()=>{Lt(null),Be=n,Xa=Tn},Mc("all")};N("menuMode").onclick=()=>{if(S&&Qi!=="mode"){Qi="mode",Ku();return}Zn(!1),S&&S.daily?MM():(bc(),ze("start"),ja())};N("menuRestart").onclick=()=>{if(S){if(Qi!=="restart"){Qi="restart",Ku();return}Zn(!1),ze("start"),S.daily?ja():(F.run=null,Ts(S.night,F.bonus,S.seed))}};N("menuQuit").onclick=()=>{Zn(!1),S&&!S.daily&&bc(),S=null,Be=!1,document.body.classList.remove("anxious","panic"),iu(!1),Tn()};function Km(n){F.cloud||(F.cloud=Hp(),ut(),_m(!0)),Lt(`<h2>${C("saveCode")}</h2>
    <p class="note">${C("codeInfo")}</p>
    <div class="codebox"><b id="codeShow">${lu(F.cloud)}</b><button class="small" id="codeCopy">${C("copy")}</button></div>
    <p class="note" id="cloudStatus">${Br?C("codeSynced",{t:Br}):C("codeSaving")}</p>
    <div class="lbform"><label for="codeIn">${C("codeLoadLbl")}</label>
      <div class="row"><input id="codeIn" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX"><button id="codeLoad">${C("loadBtn")}</button></div>
      <span id="codeStatus" class="note" role="status"></span></div>
    <div class="acts"><button id="codeBack">${C("back")}</button></div>`),N("codeBack").onclick=n,N("codeCopy").onclick=async()=>{try{await navigator.clipboard.writeText(lu(F.cloud)),N("codeCopy").textContent=C("copied")}catch{}};let e="";N("codeLoad").onclick=async()=>{let t=Vp(N("codeIn").value);if(t.length!==8){N("codeStatus").textContent=C("codeBad");return}if(e!==t){e=t,N("codeLoad").textContent=C("sure"),N("codeStatus").textContent=C("codeWarn");return}N("codeLoad").disabled=!0,N("codeStatus").textContent=C("lbLoading");try{let i=await $p(t);if(!i||typeof i!="object"){N("codeStatus").textContent=C("codeNone"),N("codeLoad").disabled=!1;return}localStorage.setItem(Ou,JSON.stringify({...i,cloud:t})),location.reload()}catch(i){N("codeStatus").textContent=i.message,N("codeLoad").disabled=!1}}}function MM(){ze("start"),F.night>1||F.run?Ts(F.night,F.bonus,F.seed,F.run):yc()}N("setBtn").onclick=n=>{n.stopPropagation(),Zn(!N("ctl").classList.contains("open"))};N("setClose").onclick=()=>Zn(!1);addEventListener("pointerdown",n=>{n.target.closest("#ctlSet,#setBtn")||Zn(!1)});function Jm(){Ss=Ss===1?2:Ss===2?3:1}function Lu(){Be=!Be,Ga=!1,Va=!1}N("waveBtn").onclick=Za;N("next").addEventListener("click",n=>{let e=n.target.closest(".gh");e&&Ki&&Ie[e.dataset.ghost]&&Ji(`${Ie[e.dataset.ghost].name}: ${Ie[e.dataset.ghost].info}`)});N("speedBtn").onclick=Jm;N("pauseBtn").onclick=Lu;var Qm=()=>{document.body.classList.toggle("noinfo",!F.info),N("infoBtn").setAttribute("aria-pressed",String(F.info));let n=document.getElementById("descBtn");n&&n.setAttribute("aria-pressed",String(F.info))};N("infoBtn").onclick=()=>{F.info=!F.info,ut(),Qm()};Qm();var eg=()=>{N("autoBtn").setAttribute("aria-pressed",String(!!F.auto))};N("autoBtn").onclick=()=>{F.auto=!F.auto,ji=0,ut(),eg()};eg();var pu=-1,cm=null;function SM(n){let e=!!(F.auto&&S&&S.state==="wave"),t=F.auto&&S&&S.state==="build"&&!Yu()?Math.min(1,ji/n):0;e!==cm&&(cm=e,N("autoBtn").classList.toggle("run",e)),(Math.abs(t-pu)>.004||t===0!=(pu===0))&&(pu=t,N("autoBtn").querySelector(".ring").style.setProperty("--p",t.toFixed(3)))}var Ju=()=>{let n=nu(),e=n?C("soundOff"):C("soundOn");N("soundBtn").innerHTML=`<span class="long">${e}</span><span class="short">${n?"\u{1F507}":"\u{1F50A}"}</span>`,N("soundBtn").title=e};function tg(){let n=Be?C("resume"):C("pause");N("pauseBtn").innerHTML=`<span class="ico ${Be?"play":"pause"}"></span><span class="long"> ${n}</span>`,N("pauseBtn").title=n+" (P)",N("pauseBtn").setAttribute("aria-pressed",String(Be))}function ng(){let n=C("speed",{s:Ss});N("speedBtn").innerHTML=`<span class="long">${n.replace(/×\d+$/,"")}</span>\xD7${Ss}`,N("speedBtn").title=n}N("soundBtn").onclick=()=>{Lp(!nu()),Ju()};Ju();var Qu=()=>{let n=F.low?C("gfxLow"):C("gfxFull");N("gfxBtn").textContent=n,N("gfxBtn").title=C("tGfx"),N("gfxBtn").setAttribute("aria-pressed",String(!!F.low))};function ig(n){F.low=!!n,ut(),document.body.classList.toggle("low",F.low),Tt.setPixelRatio(F.low?1:Math.min(2,devicePixelRatio)),Tt.shadowMap.enabled=!F.low,Ha=!0,mi.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>t.needsUpdate=!0)}),bs&&(bs.visible=!F.low),Xn&&(Xn.visible=!F.low),zu(),Qu()}N("gfxBtn").onclick=()=>ig(!F.low);document.body.classList.toggle("low",!!F.low);Qu();var rc=0,mu=0;function wM(n){F.low||F.gfxHint||Be||!S||S.state!=="wave"||(rc+=n,mu++,!(rc<8)&&(mu/rc<30&&(F.gfxHint=!0,ut(),Ji(C("gfxHint"))),rc=0,mu=0))}function Lt(n){let e=N("overlay");if(vc=!1,!n){e.classList.remove("on");return}N("ovBox").innerHTML=n,e.classList.add("on")}function Ts(n,e,t=null,i=null){Lt(null),t==null&&(t=Math.random()*2**31|0),F.charmPending&&(F.charms=(F.charms||[]).concat(F.charmPending),F.charmPending=null,ut(),F.charms.length>=5&&Zt("charms5"));let s=F.themeHist||{},r=Object.keys(s).map(Number).filter(c=>c<n).sort((c,u)=>c-u).map(c=>s[c]);S=new Na(n,t,e,{charms:F.charms||[],scale:F.scale||1,diff:F.diff||"normal",themeHist:r}),F.themeHist={...s,[n]:S.themes},Wm(),i&&i.night===n&&i.seed===t&&RM(i),F.night=n,F.bonus=e,F.seed=t,i||(F.run=null),ut(),og();let a=S.level.branches,o=S.level.spawns.length,l=C("wege",{n:a,sp:o});n===ui?Nn(C("lastNight",{wege:l}),5200):Nn(C("nightBanner",{n,endless:n>ui,wege:l}),4200),sg(4400),ag(S.weather==="klar"?4400:8200)}var gc=()=>new Date().toISOString().slice(0,10);function ja(){Lt(null);let n=gc();S=new Na(eu,wp(n),0,{daily:!0}),S.day=n,og(),Nn(C("dailyBanner",{day:n,wege:C("wege",{n:S.level.branches,sp:S.level.spawns.length})}),4200),sg(4400),ag(S.weather==="klar"?4400:8200)}function sg(n){if(S.weather==="klar")return;let e=S;setTimeout(()=>{S===e&&Nn(C("weatherBanner",{name:ci[e.weather].name,info:ci[e.weather].info}),3600)},n)}var Iu=[],rg=n=>`${n>0?"+":"\u2212"}${Math.round(Math.abs(n)*100)} %`;function Du(n){return C("tileTip",{r:oi[n.rar].name,k:n.good?C("tileGood"):C("tileBad"),v:rg(n.v),s:_s[n.stat].name})}function TM(n){return`<b style="color:${"#"+oi[n.rar].color.toString(16).padStart(6,"0")}">${oi[n.rar].name} ${n.good?"\u25B2":"\u25BC"}</b> ${C("tileHere",{v:rg(n.v),s:_s[n.stat].name})}`}function EM(){Iu.length=0;for(let n of S.tileMods){let e=new rt;e.position.copy(dt(n.x,n.y,0));let t=oi[n.rar].color,i=new q(new Pn(.4,.48,32),new Fe({color:t,transparent:!0,opacity:.85,side:vt,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.025,e.add(i);let s=new q(Ut,Ri(t,.35));s.rotation.x=-Math.PI/2,s.scale.setScalar(1.1),s.position.y=.02,e.add(s);let r=new q(new ni(.11,.24,12),new Fe({color:n.good?7332e3:16738906}));n.good||(r.rotation.x=Math.PI),r.position.y=.4,e.add(r),ot.add(e),Iu.push({m:n,g:e,ring:i,arrow:r,glow:s,born:bt})}}function AM(){for(let n of Iu){let e=!!S.towerAt(n.m.x,n.m.y),t=bt-n.born;n.arrow.visible=!e,n.arrow.position.y=.4+Math.sin(bt*2.4+n.m.x)*.06,n.arrow.rotation.y+=.03;let i=Math.max(0,1-t/6);n.ring.scale.setScalar(1+i*.35*(.5+.5*Math.sin(bt*6))),n.glow.material.opacity=.25+i*.4+(n.m.rar>=2?.1*Math.sin(bt*3):0)}}function ag(n){let e=S,t=e.tileMods.length,i=e.towerMods,s=Object.keys(i.cost).find(o=>i.cost[o]>1),r=Object.keys(i.cost).find(o=>i.cost[o]<1),a=[];t&&a.push(C("tilesBanner",{n:t})),s&&a.push(C("towerUpBanner",{name:xt[s].name,p:Math.round((i.cost[s]-1)*100)})),r&&a.push(C("towerDownBanner",{name:xt[r].name,p:Math.round((1-i.cost[r])*100)})),i.locked&&a.push(C("towerLockBanner",{name:xt[i.locked].name})),e.ghostMods.length&&a.push(C("ghostModsBanner")),a.length&&setTimeout(()=>{S===e&&Nn(a.join(" "),4600)},n)}function og(){xc="",Fb(),EM(),Nm(),wn(null),ws(null),Zs="",oc=5,qs=0,N("hWege").textContent=S.level.branches,N("hSeed").textContent=S.daily?S.day:PM(S.seed),Bm(),setTimeout(zm,300)}var CM=()=>`<div class="langs" role="group" aria-label="${C("lang")}">${Object.entries(Oa).map(([n,e])=>`<button class="small" data-lang="${n}" aria-pressed="${n===Ba()}">${e}</button>`).join("")}</div>`,vc=!1;function lg(n){Oa[n]&&(F.lang=n,ut(),ru(n),au(),Ju(),Qu(),fg(),N("langSel").value=Ba(),S?(Nm(),document.querySelectorAll(".tbtn").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.type===wt))),Zs="",Vm(),Ya()):cg(),vc&&Tn())}function cg(){ng(),tg(),N("waveBtn").textContent=C("startWave",{n:1})}cg();N("langSel").value=Ba();N("langSel").onchange=n=>lg(n.target.value);N("ovBox").addEventListener("click",n=>{let e=n.target.closest("[data-lang]");e&&lg(e.dataset.lang)});au();function Tn(){let n=F.night>1||!!F.run,e=F.charms?F.charms.length:0,t=(i,s,r,a)=>`<button class="tcard ${s}" id="${i}"><b>${r}</b><small>${a}</small></button>`;Lt(`
    <h1>Nachtlicht</h1>
    ${CM()}
    <p>${C("intro")}</p>
    <h3 class="tsec">${C("tPlay")}</h3>
    <div class="tplay">
      ${n?t("contBtn","primary",C("cont",{n:F.night,w:F.run&&F.run.wave?F.run.wave+1:0}),C("subCont",{d:xn[F.diff||"normal"].name,c:e})):""}
      ${t("newBtn",n?"":"primary",C("newRunT"),n?C("subNewWarn"):C("subNew"))}
      ${t("dailyBtn","",C("daily"),C("subDaily",{d:gc()}))}
    </div>
    <h3 class="tsec">${C("tMore")}</h3>
    <div class="tmore">
      ${fi()?`<button id="boardBtn" class="small">${C("board")}</button>`:""}
      <button id="achBtn" class="small">${C("achTitle")} ${Ws.filter(i=>F.ach[i]).length}/${Ws.length}</button>
      <button id="newsBtn" class="small${F.newsSeen!==nc?" new":""}">${C("news")}</button>
      ${fi()?`<button id="codeBtn" class="small">${C("saveCode")}</button>`:""}
    </div>
    <details class="howto"${n||F.best?"":" open"}><summary>${C("tHow")}</summary>
    <p class="note">${C("introNote")}</p>
    <ul class="help">
      ${Ki?"":`<li>${C("hBuild")}</li>`}
      <li>${C("hTower")}</li>
      <li>${C("hNew")}</li>
      <li>${C("hDtypes")} ${Ki?C("hDtypesTouch"):C("hDtypesMouse")}</li>
      <li>${Ki?C("hMobile"):C("hCamera")}</li>
      ${Ki?"":`<li>${C("hKeys")}</li>`}
    </ul></details>
    ${F.best?`<p class="note">${C("best",{n:F.best})}${F.finished?C("bestDone"):""}</p>`:""}`),N("newsBtn").onclick=()=>jm(),vc=!0,N("newBtn").onclick=()=>Xm(Tn),N("boardBtn")&&(N("boardBtn").onclick=()=>Mc("all")),N("dailyBtn").onclick=()=>{ze("start"),ja()},N("achBtn").onclick=hg,N("codeBtn")&&(N("codeBtn").onclick=()=>Km(Tn)),n&&(N("contBtn").onclick=()=>{ze("start"),Ts(F.night,F.bonus,F.seed,F.run)}),Xa=Tn}var xc="";function bc(){if(!S||S.state!=="build"||S.daily)return;let n=[S.wave,Math.floor(S.mut),S.ruhe,S.cleared.length,S.offer&&S.offer.id,S.preview&&S.preview.length,S.nextMods.slow,S.nextMods.dmg,S.towers.map(e=>e.id+":"+e.level+e.target).join(",")].join("|");n!==xc&&(xc=n,F.run={night:S.night,seed:S.seed,wave:S.wave,mut:S.mut,ruhe:S.ruhe,stats:S.stats,towers:S.towers.map(({type:e,x:t,y:i,level:s,path:r,spent:a,target:o,userSet:l})=>({type:e,x:t,y:i,level:s,path:r,spent:a,target:o,userSet:l})),cleared:S.cleared,mines:S.mines,lightUsed:S.light.used,offer:S.offer,nextMods:S.nextMods,preview:S.preview,scale:S.scale,shadows:S.extraShadows},ut())}function RM(n){S.wave=n.wave,S.mut=n.mut,S.ruhe=n.ruhe,Object.assign(S.stats,n.stats);for(let[e,t]of n.cleared||[])S.tileAt(e,t)===li&&(S.level.grid[t*S.level.W+e]=qi,S.cleared.push([e,t]),S.level.clutter=S.level.clutter.filter(i=>!(i.x===e&&i.y===t)));S.light.used=!!n.lightUsed,S.mines=(n.mines||[]).filter(e=>e&&typeof e.owner=="string"),S.offer=n.offer||null,n.nextMods&&(S.nextMods=n.nextMods);for(let e of n.towers)!S.canBuild(e.x,e.y)||!xt[e.type]||(S.towers.push({id:S.nextId++,cd:0,aim:null,...e}),S.occupied.add(e.x+","+e.y));n.scale&&(S.scale=n.scale),S.extraShadows=n.shadows||0,S.preview=n.preview!==void 0?n.preview:S.wave<S.waves?S.makeWave(S.wave+1):null}var PM=n=>(n>>>0).toString(36).toUpperCase(),Es=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Nu(){return fi()?`<div class="lbform"><label for="lbName">${C("lbLabel")}</label>
    <div class="row"><input id="lbName" maxlength="20" autocomplete="nickname" placeholder="${C("lbPh")}" value="${Es(F.name||"")}">
    <button id="lbSend">${C("lbSend")}</button></div><span id="lbStatus" class="note" role="status"></span></div>`:""}function hm(n){!fi()||!N("lbSend")||(N("lbSend").onclick=async()=>{let e=N("lbName").value.trim();if(!e){N("lbStatus").textContent=C("lbNeedName");return}F.name=e,ut(),N("lbSend").disabled=!0,N("lbStatus").textContent=C("lbSending");try{await qa(n,S?.state!=="lost",!0)||await Fp({name:e,lvl:xn[F.diff||"normal"].lvl,...n}),N("lbStatus").textContent=C("lbDone"),_c()}catch(t){N("lbStatus").textContent=t.message,N("lbSend").disabled=!1}})}var gu=null,um=0;async function _c(n,e=gu){gu=e;let t=N("lbBoard")||(()=>{let o=document.createElement("div");return o.id="lbBoard",N("ovBox").appendChild(o),o})();!t.querySelector("table")&&(t.innerHTML=`<p class="note">${C("lbLoading")}</p>`);let s=`<div class="langs lbtabs"><button class="small" data-lvl="" aria-pressed="${e==null}">${C("lbAllLvl")}</button>${Fa.map((o,l)=>`<button class="small" data-lvl="${l}" aria-pressed="${e===l}">${xn[o].name}</button>`).join("")}</div>`,r=o=>o.live&&o.updated_at&&Date.now()-new Date(o.updated_at).getTime()<1200*1e3,a=(o,l)=>`<tr class="${o.run_id&&o.run_id===F.runId?"me":""}"><td>${l}</td><td>${Es(o.name)}${o.finished?` <span title="${C("morning")}">\u2600</span>`:""}${r(o)?` <span class="livetag" title="${C("liveTip")}">\u25CF ${C("liveTag")}</span>`:""}</td><td>${xn[Fa[o.lvl??1]]?xn[Fa[o.lvl??1]].name:""}</td><td>${o.nights|0}</td><td>${o.wave|0}</td><td>${o.leaked|0}</td></tr>`;try{let o=await Up(20,e),l="";if(F.runId&&!o.some(c=>c.run_id===F.runId)){let c=await kp(F.runId).catch(()=>null);c&&(e==null||c.lvl===e)&&(l=a(c,"\u2026"))}t.innerHTML=s+(o.length?`<table class="lb"><thead><tr><th>#</th><th>${C("cName")}</th><th>${C("cDiff")}</th><th>${C("cNights")}</th><th>${C("cWave")}</th><th>${C("cLeaked")}</th></tr></thead><tbody>${o.map((c,u)=>a(c,u+1)).join("")+l}</tbody></table>`:`<p class="note">${C("lbEmpty")}</p>`)}catch(o){t.innerHTML=s+`<p class="note">${Es(o.message)}</p>`}if(t.querySelectorAll("[data-lvl]").forEach(o=>o.onclick=()=>_c(n,o.dataset.lvl===""?null:+o.dataset.lvl)),n){let o=document.createElement("div");o.className="acts",o.innerHTML=`<button id="lbBack">${C("back")}</button>`,t.appendChild(o),N("lbBack").onclick=()=>Xa()}clearTimeout(um),um=setTimeout(()=>{document.body.contains(t)&&N("overlay").classList.contains("on")&&_c(n,gu)},15e3)}function LM(){if(F.runId&&F.runToken)return;let n=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),t=>t.toString(16).padStart(2,"0")).join("");F.runId=crypto.randomUUID?crypto.randomUUID():`${n(4)}-${n(2)}-4${n(2).slice(1)}-a${n(2).slice(1)}-${n(6)}`,F.runToken=n(24),ut()}var xu=!1;async function qa(n,e=!0,t=!1){if(!fi()||!F.name||!Op()||S&&S.daily||xu&&!t)return!1;LM(),xu=!0;let i={run:F.runId,token:F.runToken,name:F.name,lvl:xn[F.diff||"normal"].lvl,live:e,...n};F.liveLast={nights:i.nights,wave:i.wave,killed:i.killed,leaked:i.leaked};try{return await Bp(i)}catch(s){if(t)throw s;return!1}finally{xu=!1}}var dm=null;function fm(){return dm=Sp(S.night,S.seed,F.charms||[]),`<div class="charmpick"><b>${C("charmTitle")}</b><span class="note">${C("charmNote")}</span>
    <div class="charms">${dm.map(n=>`<button class="charm" data-charm="${n}"><b>${hi[n].name}</b><small>${hi[n].info}</small></button>`).join("")}</div></div>`}function pm(){document.querySelectorAll("[data-charm]").forEach(n=>n.onclick=()=>{F.charmPending=n.dataset.charm,ut(),ze("charm"),document.querySelectorAll("[data-charm]").forEach(e=>e.setAttribute("aria-pressed",String(e===n))),N("nextBtn").disabled=!1})}function Zt(n){!F.ach||F.ach[n]||!Ws.includes(n)||(F.ach[n]=new Date().toISOString().slice(0,10),ut(),ze("ach"),IM(`\u{1F3C6} ${C("achUnlocked",{name:tc(n).name})}`))}var mm=0;function IM(n){let e=N("toast");e.textContent=n,e.classList.add("on"),clearTimeout(mm),mm=setTimeout(()=>e.classList.remove("on"),3600)}function DM(){let n=S,e=n.night;Zt("night1"),e>=5&&Zt("night5"),e>=10&&Zt("night10"),e>=ui&&Zt("morning"),e>=20&&Zt("night20"),e>=3&&n.stats.leaked===0&&Zt("perfect"),e>=3&&n.towers.length&&n.towers.every(t=>t.type==="nachtlicht")&&Zt("purist"),n.ruhe===1&&Zt("closecall"),F.life.killed+=n.stats.killed,ut(),F.life.killed>=2e3&&Zt("hunter")}function hg(){let n=Ws.filter(e=>F.ach[e]).length;Lt(`<h2>${C("achTitle")} <small class="note">${n}/${Ws.length}</small></h2>
    <ul class="achs">${Ws.map(e=>`<li class="${F.ach[e]?"got":""}"><b>${F.ach[e]?"\u{1F3C6}":"\u25CB"} ${tc(e).name}</b><span>${tc(e).desc}</span></li>`).join("")}</ul>
    <div class="acts"><button id="achBack">${C("back")}</button></div>`),N("achBack").onclick=Tn}function NM(){if(S.state!=="won"&&S.state!=="lost"||S.ended)return;S.ended=!0;let n=S.state==="won";ze(n?"win":"lose"),n&&Zt("daily"),F.life.killed+=S.stats.killed,ut();let e={day:S.day,won:n,wave:n?S.waves:Math.max(0,S.wave-1),ruhe:S.ruhe,killed:S.stats.killed};Lt(`
    <h2 class="${n?"":"bad"}">${n?C("dailyWon"):C("dailyLost")}</h2>
    <p>${C("dailyText",{w:S.wave,n:S.waves,r:S.ruhe,k:S.stats.killed})}</p>
    <p class="note">${C("dailyTomorrow")}</p>
    ${Nu()}
    <div class="acts"><button class="primary" id="againBtn">${C("dailyAgain")}</button><button id="menuBtn">${C("menu")}</button></div>`),fi()&&N("lbSend")&&(N("lbSend").onclick=async()=>{let t=N("lbName").value.trim();if(!t){N("lbStatus").textContent=C("lbNeedName");return}F.name=t,ut(),N("lbSend").disabled=!0,N("lbStatus").textContent=C("lbSending");try{await Gp({name:t,...e}),N("lbStatus").textContent=C("lbDone"),Uu(e.day)}catch(i){N("lbStatus").textContent=i.message,N("lbSend").disabled=!1}},Uu(e.day)),N("againBtn").onclick=ja,N("menuBtn").onclick=Tn}async function Uu(n,e){let t=N("lbBoard")||(()=>{let i=document.createElement("div");return i.id="lbBoard",N("ovBox").appendChild(i),i})();t.innerHTML=`<p class="note">${C("lbLoading")}</p>`;try{let i=await zp(n,20);t.innerHTML=i.length?`<table class="lb"><thead><tr><th>#</th><th>${C("cName")}</th><th>${C("cWave")}</th><th>${C("cRuhe")}</th></tr></thead><tbody>${i.map((s,r)=>`<tr><td>${r+1}</td><td>${Es(s.name)}${s.won?` <span title="${C("dailyWon")}">\u2600</span>`:""}</td><td>${s.wave|0}</td><td>${s.ruhe|0}</td></tr>`).join("")}</tbody></table>`:`<p class="note">${C("lbEmpty")}</p>`}catch(i){t.innerHTML=`<p class="note">${Es(i.message)}</p>`}if(e){let i=document.createElement("div");i.className="acts",i.innerHTML=`<button id="lbBack">${C("back")}</button>`,t.appendChild(i),N("lbBack").onclick=()=>Xa()}}var Xa=()=>Tn();function Mc(n){Lt(`<h2>${C("board")}</h2>
    <div class="langs"><button class="small" data-board="all" aria-pressed="${n==="all"}">${C("boardAll")}</button><button class="small" data-board="day" aria-pressed="${n==="day"}">${C("boardToday")} \xB7 ${gc()}</button></div>
    <p class="note">${n==="all"?C("boardNote"):C("dailyNote",{n:eu})}</p>`),document.querySelectorAll("[data-board]").forEach(e=>e.onclick=()=>Mc(e.dataset.board)),n==="all"?_c(!0):Uu(gc(),!0)}var Fu=(n,e)=>({nights:n,wave:e,killed:F.total.killed+(S?.stats.killed||0),leaked:F.total.leaked+(S?.stats.leaked||0)});function yc(n){F.runId&&F.liveLast&&qa(F.liveLast,!1,!0).catch(()=>{}),F.runId=null,F.runToken=null,F.liveLast=null,n&&(F.diff=n),F.total={killed:0,leaked:0},F.run=null,F.seed=null,F.charms=[],F.charmPending=null,F.themeHist={},F.scale=1,ut(),Ts(1,0)}function UM(){if(S.daily)return NM();if(S.state==="won"&&!S.ended){DM(),S.ended=!0;let n=Ep(S);if(F.best=Math.max(F.best,S.night),F.night=S.night+1,F.bonus=n,F.seed=null,F.run=null,F.scale=S.scale,F.total.killed+=S.stats.killed,F.total.leaked+=S.stats.leaked,ut(),S.daily||qa({nights:S.night,wave:0,killed:F.total.killed,leaked:F.total.leaked}),ze("win"),S.night===ui){F.finished=!0,ut(),Lt(`
      <h1>${C("mTitle")}</h1>
      <p>${C("mText1")}</p>
      <p>${C("mText2",{k:F.total.killed,l:F.total.leaked})}</p>
      <p class="note">${C("mNote")}</p>
      ${fm()}
      ${Nu()}
      <div class="acts"><button class="primary" id="nextBtn" disabled>${C("endless")}</button><button id="restartBtn">${C("restart")}</button><button id="menuBtn">${C("menu")}</button></div>`),hm({nights:ui,wave:0,killed:F.total.killed,leaked:F.total.leaked}),pm(),N("nextBtn").onclick=()=>Ts(S.night+1,n),N("restartBtn").onclick=yc,N("menuBtn").onclick=Tn;return}Lt(`
      <h2>${C("wTitle")}</h2>
      <p>${C("wText",{k:S.stats.killed,l:S.stats.leaked})}</p>
      <p>${C("wCarry",{b:n})}</p>
      ${S.night+1===ui?`<p><b>${C("wLast")}</b></p>`:""}
      ${fm()}
      <div class="acts"><button class="primary" id="nextBtn" disabled>${C("nightBtn",{n:S.night+1})}</button><button id="menuBtn">${C("menu")}</button></div>`),N("nextBtn").onclick=()=>Ts(S.night+1,n),N("menuBtn").onclick=Tn,pm()}else S.state==="lost"&&!S.ended&&(S.ended=!0,ze("lose"),F.run=null,F.life.killed+=S.stats.killed,ut(),qa(Fu(S.night-1,S.wave),!1,!0).catch(()=>{}),F.life.killed>=2e3&&Zt("hunter"),Lt(`
      <h2 class="bad">${C("lTitle")}</h2>
      <p>${C("lText",{n:S.night,w:S.wave,k:S.stats.killed})}</p>
      <p class="note">${C("lNote")}</p>
      ${Nu()}
      <div class="acts"><button class="primary" id="retryBtn">${C("retry",{n:S.night})}</button><button id="restartBtn">${C("restart")}</button></div>`),hm(Fu(S.night-1,S.wave)),N("retryBtn").onclick=()=>Ts(S.night,F.bonus,S.seed),N("restartBtn").onclick=yc)}var _u=new Nt,yu=new Set,za=[],FM=Object.keys(Yt),gm=performance.now(),ji=0,vu=0;function ed(n){let e=Math.max(0,Math.min(.05,(n-gm)/1e3));if(gm=n,bt+=e,S){if(!Be&&S.state==="wave"){let s=Ss*2;for(let r=0;r<s;r++)S.step(e/2),fc()}else fc();let t=S.offer?_M:4;S.state==="build"&&F.auto&&!Be&&!Yu()?(ji+=e,ji>t&&(ji=0,Za())):ji=0;let i=N("offerCount");SM(t),xM(e),Gm.matches&&!Be&&n-Ru>4e3&&(Ru=n,Hm()),mM(),i&&(i.textContent=S.offer&&F.auto&&S.state==="build"?C("offerAuto",{s:Math.max(0,Math.ceil(t-ji))}):""),BM(e),OM(e),wM(e),vu-=e,(S.state!=="wave"||Be||vu<=0)&&(vu=.12,Vm()),UM(),bc()}if(nM(e),Yn.update(),Tt.shadowMap.enabled){let t=S?S.towers.length+":"+S.towers.reduce((i,s)=>i+s.level,0)+":"+S.cleared.length+":"+(ot&&ot.id):"";t!==Xp&&(Xp=t,Ha=!0),hu-=e,(Ha||hu<=0)&&(Tt.shadowMap.needsUpdate=!0,Ha=!1,hu=.25)}Tt.render(mi,yn),requestAnimationFrame(ed)}var ac=0;function OM(n){let e=S.state==="wave"&&S.ruhe<=6,t=e&&S.ruhe<=3;if(document.body.classList.toggle("anxious",e),document.body.classList.toggle("panic",t),iu(e),!e||Be){ac=0;return}ac-=n,ac<=0&&(ac=t?.7:1.05,ze("heart"))}function BM(n){zb(n);let e=Be?0:n*(S.state==="wave"?Ss:1);yu.clear();for(let a of S.towers)a.aim&&yu.add(a.aim);for(let a of S.ghosts){let o=Pi.get(a.id);if(!o)continue;let l=dt(a.x,a.y),c=l.x-o.root.position.x,u=l.z-o.root.position.z;c*c+u*u>1e-6&&(o.g.rotation.y=ai.lerp(o.g.rotation.y,Math.atan2(-u,c),.2)),o.root.position.copy(l),o.phase+=e*3,o.g.position.set(0,o.hover+Math.sin(o.phase)*.07,0),o.anim&&o.anim(o,e,a);let m=Ie[a.type].size*2;o.g.scale.x<m&&o.g.scale.setScalar(Math.min(m,o.g.scale.x+n*3));let d=Ie[a.type].color,h=a.stun>0?16777215:a.burn>0||a.heatT>0?16752736:a.glueT>0?16743072:a.slow>0?10481888:d;if(o.body.material.emissiveIntensity=h!==d?.9:o.body.userData.glow,o.body.material.color.setHex(h),o.body.material.opacity=a.visible?o.baseOpacity:.1+.05*Math.sin(bt*5+a.id),o.mark.visible=a.mark>0&&a.visible,za.length=0,a.bf)for(let f of FM)a.bf[f]>0&&za.push(f);if(o.aura.visible=za.length>0&&a.visible,o.aura.visible){let f=za[Math.floor(bt*1.5)%za.length];o.aura.material.color.setHex(Yt[f].color),o.aura.material.opacity=.55+.3*Math.sin(bt*6+a.id),o.aura.rotation.z+=e*2}if(o.tfg.visible=a.visible&&a.tsh>0,o.tfg.visible){let f=Math.min(1,a.tsh/a.tshMax);o.tfg.scale.x=.68*f,o.tfg.position.x=-.34*(1-f)}if(o.shield&&(o.shield.visible=a.shield>0,o.shield.scale.setScalar(.7+.3*a.shield/a.shieldMax),o.shield.material.opacity=.15+.1*Math.sin(bt*4)),o.extra&&(o.extra.rotation.z+=e*2),o.bar.visible=a.visible,a.visible){let f=yu.has(a)||a.lastHit!==void 0&&S.waveTime-a.lastHit<.6;o.bar.position.y=m*1.15+.25,o.bar.quaternion.copy(yn.quaternion),o.bar.scale.setScalar(f?1.55:1.2);let x=Math.max(0,a.hp/a.max);if(o.fg.scale.x=.68*x,o.fg.position.x=-.34*(1-x),o.fg.material.color.setHex(f?16727406:10133677),o.fg.material.opacity=f?1:.6,o.bg.material.opacity=f?.8:.35,o.sfg){let p=Math.max(0,a.shield/a.shieldMax);o.sbg.visible=o.sfg.visible=p>0,o.sfg.scale.x=.68*p,o.sfg.position.x=-.34*(1-p),o.sfg.material.color.setHex(f?4176127:8362668),o.sfg.material.opacity=f?1:.6,o.sbg.material.opacity=f?.8:.35}}}for(let[a,o]of Pi)o.dying>0&&(o.dying-=n,o.g.position.y+=n*2,o.body.material.opacity=Math.max(0,o.dying*1.6),o.bar.visible=!1,o.dying<=0&&Eu(a));for(let a of S.towers){let o=Ci.get(a.id)||Mm(a);o.pop>1&&(o.pop=Math.max(1,o.pop-n*2),o.g.scale.setScalar(o.pop));let l=a.level<Xi&&S.mut>=S.upCost(a);if(o.up.visible=l,l){let c=.5+.5*Math.sin(bt*3.2+a.id);o.up.material.opacity=.35+.5*c,o.up.scale.setScalar(1+.12*c)}if(a.type==="lampe"&&a.aim&&a.aim.alive){let c=Math.atan2(-(a.aim.y-a.y),a.aim.x-a.x);o.head.rotation.y=ai.lerp(o.head.rotation.y,c,.25)}else if(a.type==="kette")o.head.rotation.y+=n*.8;else if(a.type==="leuchtturm")a.aim&&a.aim.alive?o.head.rotation.y=ai.lerp(o.head.rotation.y,Math.atan2(-(a.aim.y-a.y),a.aim.x-a.x),.2):o.head.rotation.y+=n*.9;else if(a.type==="atem"){o.pulse=Math.max(0,o.pulse-n*1.5);let c=1+Math.sin(bt*1.4)*.08+o.pulse*.25;o.head.userData.orb.scale.setScalar(c),o.head.position.y=Math.sin(bt*1.4)*.04}else if(a.type==="nachtlicht")o.glow.material.opacity=.3+Math.sin(bt*2+a.id)*.05;else if(a.type==="tagebuch")o.head.rotation.y+=n*.6,o.head.position.y=.55+Math.sin(bt*1.6+a.id)*.05;else if(a.type==="spieluhr")o.head.rotation.y+=n*(o.pulse>0?4:.7);else if(a.type==="kerze"){let c=1+Math.sin(bt*13+a.id)*.08+Math.sin(bt*7.3)*.05;o.head.userData.flame.scale.set(.8*c,1.6*c,.8*c)}else a.type==="lavalampe"?o.head.children.forEach((c,u)=>{c.position.y=(bt*.12+u*.33)%1*.42-.12+.05}):a.type==="projektor"?o.head.rotation.y+=n*.35:a.type==="wecker"?(o.head.userData.hand.rotation.z=-bt*1.2,o.head.rotation.z=o.pulse>0?Math.sin(bt*50)*.12*o.pulse:0):a.type==="traumfaenger"&&(o.head.rotation.y=Math.sin(bt*.8+a.id)*.4);if(o.pulse>0&&a.type!=="atem"&&(o.pulse=Math.max(0,o.pulse-n*2)),o.drones.length){let c=S.stats_(a),u=S.dronePos(a,c);o.drones.forEach((m,d)=>{m.visible=d<u.length,m.visible&&(m.position.copy(dt(u[d].x,u[d].y,.75+Math.sin(bt*3+d)*.05)),m.rotation.y+=n*9)})}}Jb();for(let a=Ys.length-1;a>=0;a--){let o=Ys[a];if(o.life-=n,o.life<=0){wm(a);continue}o.update(o,o.life/o.max,n)}let t=F.low?[]:Xn.userData.items,i=S.state==="build"?1:.25;Xn.material.opacity=ai.lerp(Xn.material.opacity,.8*i,.05),t.forEach((a,o)=>{a.d=(a.d+n*1.6)%(a.ro.len-1);let l=a.ro.tiles,c=Math.floor(a.d),u=a.d-c,m=l[c],d=l[c+1];_u.position.copy(dt(m[0]+(d[0]-m[0])*u,m[1]+(d[1]-m[1])*u,.05+Math.sin(bt*4+o)*.04)),_u.updateMatrix(),Xn.setMatrixAt(o,_u.matrix)}),t.length&&(Xn.instanceMatrix.needsUpdate=!0),Ai.shake>0?(Ai.shake-=n,Ai.g.rotation.z=Math.sin(bt*60)*.04*Ai.shake,Ai.glow.material.color.setHex(16733542)):(Ai.g.rotation.z=0,Ai.glow.material.color.setHex(16765578)),Ai.glow.material.opacity=.35+Math.min(1,S.ruhe/20)*.35,aM();let s=null;if(at&&wt){let a=S.canBuild(at.x,at.y)&&S.mut>=xt[wt].cost;if(qn.visible=!0,qn.position.copy(dt(at.x,at.y,.02)),qn.material.color.setHex(a?8188064:16737911),S.canBuild(at.x,at.y)){let o=S.statsFor(wt,1,null,at.x,at.y).range;s=o<50?{x:at.x,y:at.y,r:o}:null}}else lt&&lt.clutter?(qn.visible=!0,qn.position.copy(dt(lt.x,lt.y,.02)),qn.material.color.setHex(16765562)):qn.visible=!1;if(lt&&!lt.clutter){let a=S.stats_(lt).range;s=a<50?{x:lt.x,y:lt.y,r:a}:null}Xs.visible=!!s,s&&(Xs.position.copy(dt(s.x,s.y,.03)),Xs.scale.setScalar(s.r)),Tt.domElement.style.cursor=wt?"crosshair":at&&(S.towerAt(at.x,at.y)||S.phoneAt(at.x,at.y)||S.tileAt(at.x,at.y)===li)?"pointer":"grab",AM();for(let[a,o]of $a){if(!S.phones.includes(o.p)){Am(a);continue}let l=.5+.5*Math.sin(bt*9);o.screen.material.color.setHex(Yt[o.p.kind].color).offsetHSL(0,0,.15*l),o.glow.material.opacity=.4+.5*l,o.ring.material.opacity=.2+.2*l,o.g.position.y=Math.abs(Math.sin(bt*18))*.03*l}let r=S.light.t>0?Math.min(1,S.light.t*2):0;if(S.weather==="gewitter"&&S.state==="wave"&&!Be&&!Bu&&(oc-=n,oc<=0&&(oc=7+Math.random()*9,qs=.35,setTimeout(()=>ze("thunder"),250))),qs>0&&(qs-=n,r=Math.max(r,qs>.2||qs>.05&&qs<.12?1.3:0)),Su.intensity=ai.lerp(Su.intensity,.9+r*1.6,.25),wu.intensity=ai.lerp(wu.intensity,.6+r*1,.25),bs&&!F.low){let a=bs.geometry.attributes.position;for(let o=0;o<a.count;o++){let l=a.getY(o)-n*9;l<0&&(l+=9),a.setY(o,l)}a.needsUpdate=!0}}window.NL={setLow:ig,get game(){return S},startDaily:ja,unlock:Zt,achScreen:hg,boardScreen:Mc,get save(){return F},lb:sn,titleScreen:()=>Tn(),startNight:Ts,startWave:Za,setBuild:ws,select:wn,renderer:Tt,scene:mi,camera:yn,controls:Yn,frame:()=>ed(performance.now())};var ug=N("build").textContent.includes("__BUILD"),bu=N("ver").dataset.sha||"",dg=null,Mu=!1;async function kM(){if(!(ug||Mu||!bu||bu.includes("__"))){Mu=!0;try{let n=await fetch("version.json?t="+Date.now(),{cache:"no-store"});if(n.ok){let e=await n.json();e.sha&&e.sha!==bu&&e.sha!==dg&&zM(e.sha)}}catch{}finally{Mu=!1}}}function zM(n){if(!S||S.state!=="build"||N("overlay").classList.contains("on"))return;let e=Be;Be=!0,Lt(`<h2>${C("updTitle")}</h2><p>${C("updText")}</p>
    <div class="acts"><button id="updLater">${C("updLater")}</button><button class="primary" id="updNow">${C("updNow")}</button></div>`),N("updNow").onclick=()=>{xc="",bc(),ut(),location.reload()},N("updLater").onclick=()=>{dg=n,Lt(null),Be=e}}function fg(){ug&&(N("build").textContent=C("local"))}fg();Tn();requestAnimationFrame(ed);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

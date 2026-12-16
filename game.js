(()=>{var hs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wd=0,Vc=1,Td=2;var Rs=1,Ed=2,xr=3,ds=0,mn=1,xt=2,Ps=0,_r=1,Vt=2,Hc=3,Wc=4,Ad=5;var Is=100,Cd=101,Rd=102,Pd=103,Id=104,Ld=200,Dd=201,Nd=202,Ud=203,$c=204,qc=205,Fd=206,Od=207,Bd=208,kd=209,zd=210,Gd=211,Vd=212,Hd=213,Wd=214,go=0,xo=1,_o=2,rr=3,yo=4,vo=5,bo=6,Mo=7,Xc=0,$d=1,qd=2,_i=0,Yc=1,Zc=2,jc=3,Kc=4,Jc=5,Qc=6,eh=7;var th=300,Ls=301,yr=302,Yo=303,Zo=304,So=1e3,fi=1001,wo=1002,Qt=1003,Xd=1004;var pa=1005;var fn=1006,jo=1007;var Gi=1008;var _n=1009,nh=1010,ih=1011,vr=1012,Ko=1013,Jn=1014,kn=1015,Qn=1016,Jo=1017,Qo=1018,Ds=1020,sh=35902,rh=35899,ah=1021,oh=1022,ei=1023,Fi=1026,Vi=1027,el=1028,tl=1029,fs=1030,nl=1031;var il=1033,ma=33776,ga=33777,xa=33778,_a=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,hl=37496,ul=37488,dl=37489,ya=37490,fl=37491,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,yl=37813,vl=37814,bl=37815,Ml=37816,Sl=37817,wl=37818,Tl=37819,El=37820,Al=37821,Cl=36492,Rl=36494,Pl=36495,Il=36283,Ll=36284,va=36285,Dl=36286;var Hr=2300,To=2301,po=2302,Dc=2303,Nc=2400,Uc=2401,Fc=2402;var Yd=3200;var Nl=0,Zd=1,Hi="",Jt="srgb",Wr="srgb-linear",$r="linear",ft="srgb";var mo=7680;var jd=519,Kd=512,Jd=513,Qd=514,lh=515,ef=516,tf=517,ch=518,hh=519,nf=35044;var uh="300 es",On=2e3,ar=2001;function zm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Gm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sf(){let n=qr("canvas");return n.style.display="block",n}var qu={},or=null;function dh(...n){let e="THREE."+n.shift();or?or("log",e,...n):console.log(e,...n)}function rf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ne(...n){n=rf(n);let e="THREE."+n.shift();if(or)or("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Oe(...n){n=rf(n);let e="THREE."+n.shift();if(or)or("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function zr(...n){let e=n.join(" ");e in qu||(qu[e]=!0,Ne(...n))}function af(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var of={[go]:go,[_o]:bo,[yo]:yo,[rr]:vo,[xo]:xo,[bo]:_o,[Mo]:Mo,[vo]:rr},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xu=1234567,Gr=Math.PI/180,lr=180/Math.PI;function br(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function fh(n,e){return(n%e+e)%e}function Vm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Hm(n,e,t){return n!==e?(t-n)/(e-n):0}function Vr(n,e,t){return(1-t)*n+t*e}function Wm(n,e,t,i){return Vr(n,e,1-Math.exp(-t*i))}function $m(n,e=1){return e-Math.abs(fh(n,e*2)-e)}function qm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Xm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ym(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zm(n,e){return n+Math.random()*(e-n)}function jm(n){return n*(.5-Math.random())}function Km(n){n!==void 0&&(Xu=n);let e=Xu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jm(n){return n*Gr}function Qm(n){return n*lr}function eg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function tg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ph(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ng(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),p=r((e-i)/2),d=a((e-i)/2),h=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*p,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*p,o*c);break;case"ZXZ":n.set(l*p,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*h,o*c);break;case"YXY":n.set(l*h,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*h,o*u,o*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lf(n,e){if(e.constructor===Float32Array)return n;let t=mh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function cf(n,e){if(e.constructor===Float32Array)return n;let t=mh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ti={DEG2RAD:Gr,RAD2DEG:lr,generateUUID:br,clamp:Je,euclideanModulo:fh,mapLinear:Vm,inverseLerp:Hm,lerp:Vr,damp:Wm,pingpong:$m,smoothstep:qm,smootherstep:Xm,randInt:Ym,randFloat:Zm,randFloatSpread:jm,seededRandom:Km,degToRad:Jm,radToDeg:Qm,isPowerOfTwo:eg,ceilPowerOfTwo:tg,floorPowerOfTwo:ph,setQuaternionFromProperEuler:ng,normalize:cf,denormalize:lf},vh=class vh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vh.prototype.isVector2=!0;var Ce=vh,Tn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],d=r[a+0],h=r[a+1],m=r[a+2],x=r[a+3];if(p!==x||l!==d||c!==h||u!==m){let f=l*d+c*h+u*m+p*x;f<0&&(d=-d,h=-h,m=-m,x=-x,f=-f);let g=1-o;if(f<.9995){let y=Math.acos(f),S=Math.sin(y);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S,l=l*g+d*o,c=c*g+h*o,u=u*g+m*o,p=p*g+x*o}else{l=l*g+d*o,c=c*g+h*o,u=u*g+m*o,p=p*g+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=y,c*=y,u*=y,p*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=r[a],d=r[a+1],h=r[a+2],m=r[a+3];return e[t]=o*m+u*p+l*h-c*d,e[t+1]=l*m+u*d+c*p-o*h,e[t+2]=c*m+u*h+o*d-l*p,e[t+3]=u*m-o*p-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),p=o(r/2),d=l(i/2),h=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*p+c*h*m,this._y=c*h*p-d*u*m,this._z=c*u*m+d*h*p,this._w=c*u*p-d*h*m;break;case"YXZ":this._x=d*u*p+c*h*m,this._y=c*h*p-d*u*m,this._z=c*u*m-d*h*p,this._w=c*u*p+d*h*m;break;case"ZXY":this._x=d*u*p-c*h*m,this._y=c*h*p+d*u*m,this._z=c*u*m+d*h*p,this._w=c*u*p-d*h*m;break;case"ZYX":this._x=d*u*p-c*h*m,this._y=c*h*p+d*u*m,this._z=c*u*m-d*h*p,this._w=c*u*p+d*h*m;break;case"YZX":this._x=d*u*p+c*h*m,this._y=c*h*p+d*u*m,this._z=c*u*m-d*h*p,this._w=c*u*p-d*h*m;break;case"XZY":this._x=d*u*p-c*h*m,this._y=c*h*p-d*u*m,this._z=c*u*m+d*h*p,this._w=c*u*p+d*h*m;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10],d=i+o+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>p){let h=2*Math.sqrt(1+i-o-p);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>p){let h=2*Math.sqrt(1+o-i-p);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+p-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bh=class bh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*u,this.y=i+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dc.copy(this).projectOnVector(e),this.sub(dc)}reflect(e){return this.sub(dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bh.prototype.isVector3=!0;var N=bh,dc=new N,Yu=new Tn,Mh=class Mh{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],p=i[7],d=i[2],h=i[5],m=i[8],x=s[0],f=s[3],g=s[6],y=s[1],S=s[4],M=s[7],C=s[2],T=s[5],_=s[8];return r[0]=a*x+o*y+l*C,r[3]=a*f+o*S+l*T,r[6]=a*g+o*M+l*_,r[1]=c*x+u*y+p*C,r[4]=c*f+u*S+p*T,r[7]=c*g+u*M+p*_,r[2]=d*x+h*y+m*C,r[5]=d*f+h*S+m*T,r[8]=d*g+h*M+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*a-o*c,d=o*l-u*r,h=c*r-a*l,m=t*p+i*d+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=p*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=h*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(e,t)),this}rotate(e){return zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mh.prototype.isMatrix3=!0;var Ge=Mh,fc=new Ge,Zu=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ig(){let n={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wr]:{primaries:e,whitePoint:i,transfer:$r,toXYZ:Zu,fromXYZ:ju,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Zu,fromXYZ:ju,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),n}var it=ig();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ws,Eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ws===void 0&&(Ws=qr("canvas")),Ws.width=e.width,Ws.height=e.height;let s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ui(t[i]/255)*255):t[i]=Ui(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sg=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pc(s[a].image)):r.push(pc(s[a]))}else r=pc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Eo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var rg=0,mc=new N,pn=class n extends jn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=fi,s=fi,r=fn,a=Gi,o=ei,l=_n,c=n.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=br(),this.name="",this.source=new cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case So:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case So:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=th;pn.DEFAULT_ANISOTROPY=1;var Sh=class Sh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],p=l[8],d=l[1],h=l[5],m=l[9],x=l[2],f=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(p-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+x)<.1&&Math.abs(m+f)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(h+1)/2,C=(g+1)/2,T=(u+d)/4,_=(p+x)/4,w=(m+f)/4;return S>M&&S>C?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=_/i):M>C?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=w/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=_/r,s=w/r),this.set(i,s,r,t),this}let y=Math.sqrt((f-m)*(f-m)+(p-x)*(p-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(f-m)/y,this.y=(p-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sh.prototype.isVector4=!0;var Ct=Sh,Ao=class extends jn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Ao{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xr=class extends pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xo=class Xo{constructor(e,t,i,s,r,a,o,l,c,u,p,d,h,m,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,p,d,h,m,x,f)}set(e,t,i,s,r,a,o,l,c,u,p,d,h,m,x,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=p,g[14]=d,g[3]=h,g[7]=m,g[11]=x,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),a=1/$s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*u,h=a*p,m=o*u,x=o*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=h+m*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=m+h*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,h=l*p,m=c*u,x=c*p;t[0]=d+x*o,t[4]=m*o-h,t[8]=a*c,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=h*o-m,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,h=l*p,m=c*u,x=c*p;t[0]=d-x*o,t[4]=-a*p,t[8]=m+h*o,t[1]=h+m*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,h=a*p,m=o*u,x=o*p;t[0]=l*u,t[4]=m*c-h,t[8]=d*c+x,t[1]=l*p,t[5]=x*c+d,t[9]=h*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,h=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=x-d*p,t[8]=m*p+h,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*p+m,t[10]=d-x*p}else if(e.order==="XZY"){let d=a*l,h=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=d*p+x,t[5]=a*u,t[9]=h*p-m,t[2]=m*p-h,t[6]=o*u,t[10]=x*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ag,e,og)}lookAt(e,t,i){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ji.crossVectors(i,Sn),Ji.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ji.crossVectors(i,Sn)),Ji.normalize(),Va.crossVectors(Sn,Ji),s[0]=Ji.x,s[4]=Va.x,s[8]=Sn.x,s[1]=Ji.y,s[5]=Va.y,s[9]=Sn.y,s[2]=Ji.z,s[6]=Va.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],p=i[5],d=i[9],h=i[13],m=i[2],x=i[6],f=i[10],g=i[14],y=i[3],S=i[7],M=i[11],C=i[15],T=s[0],_=s[4],w=s[8],B=s[12],L=s[1],F=s[5],V=s[9],O=s[13],P=s[2],$=s[6],j=s[10],X=s[14],re=s[3],Y=s[7],ne=s[11],se=s[15];return r[0]=a*T+o*L+l*P+c*re,r[4]=a*_+o*F+l*$+c*Y,r[8]=a*w+o*V+l*j+c*ne,r[12]=a*B+o*O+l*X+c*se,r[1]=u*T+p*L+d*P+h*re,r[5]=u*_+p*F+d*$+h*Y,r[9]=u*w+p*V+d*j+h*ne,r[13]=u*B+p*O+d*X+h*se,r[2]=m*T+x*L+f*P+g*re,r[6]=m*_+x*F+f*$+g*Y,r[10]=m*w+x*V+f*j+g*ne,r[14]=m*B+x*O+f*X+g*se,r[3]=y*T+S*L+M*P+C*re,r[7]=y*_+S*F+M*$+C*Y,r[11]=y*w+S*V+M*j+C*ne,r[15]=y*B+S*O+M*X+C*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],d=e[10],h=e[14],m=e[3],x=e[7],f=e[11],g=e[15],y=l*h-c*d,S=o*h-c*p,M=o*d-l*p,C=a*h-c*u,T=a*d-l*u,_=a*p-o*u;return t*(x*y-f*S+g*M)-i*(m*y-f*C+g*T)+s*(m*S-x*C+g*_)-r*(m*M-x*T+f*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],d=e[10],h=e[11],m=e[12],x=e[13],f=e[14],g=e[15],y=t*o-i*a,S=t*l-s*a,M=t*c-r*a,C=i*l-s*o,T=i*c-r*o,_=s*c-r*l,w=u*x-p*m,B=u*f-d*m,L=u*g-h*m,F=p*f-d*x,V=p*g-h*x,O=d*g-h*f,P=y*O-S*V+M*F+C*L-T*B+_*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/P;return e[0]=(o*O-l*V+c*F)*$,e[1]=(s*V-i*O-r*F)*$,e[2]=(x*_-f*T+g*C)*$,e[3]=(d*T-p*_-h*C)*$,e[4]=(l*L-a*O-c*B)*$,e[5]=(t*O-s*L+r*B)*$,e[6]=(f*M-m*_-g*S)*$,e[7]=(u*_-d*M+h*S)*$,e[8]=(a*V-o*L+c*w)*$,e[9]=(i*L-t*V-r*w)*$,e[10]=(m*T-x*M+g*y)*$,e[11]=(p*M-u*T-h*y)*$,e[12]=(o*B-a*F-l*w)*$,e[13]=(t*F-i*B+s*w)*$,e[14]=(x*S-m*C-f*y)*$,e[15]=(u*C-p*S+d*y)*$,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,p=o+o,d=r*c,h=r*u,m=r*p,x=a*u,f=a*p,g=o*p,y=l*c,S=l*u,M=l*p,C=i.x,T=i.y,_=i.z;return s[0]=(1-(x+g))*C,s[1]=(h+M)*C,s[2]=(m-S)*C,s[3]=0,s[4]=(h-M)*T,s[5]=(1-(d+g))*T,s[6]=(f+y)*T,s[7]=0,s[8]=(m+S)*_,s[9]=(f-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),l=$s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,u=1/o,p=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=p,qn.elements[9]*=p,qn.elements[10]*=p,t.setFromRotationMatrix(qn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=On,l=!1){let c=this.elements,u=2*r/(t-e),p=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===On)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ar)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=On,l=!1){let c=this.elements,u=2/(t-e),p=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===On)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===ar)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Xo.prototype.isMatrix4=!0;var pt=Xo,$s=new N,qn=new pt,ag=new N(0,0,0),og=new N(1,1,1),Ji=new N,Va=new N,Sn=new N,Ku=new pt,Ju=new Tn,Oi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lg=0,Qu=new N,qs=new Tn,Pi=new pt,Ha=new N,Dr=new N,cg=new N,hg=new Tn,ed=new N(1,0,0),td=new N(0,1,0),nd=new N(0,0,1),id={type:"added"},ug={type:"removed"},Xs={type:"childadded",child:null},gc={type:"childremoved",child:null},Dt=class n extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new Oi,i=new Tn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ge}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return Qu.copy(e).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ha.copy(e):Ha.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Dr,Ha,this.up):Pi.lookAt(Ha,Dr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Pi),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ug),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,cg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),p=a(e.shapes),d=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Dt.DEFAULT_UP=new N(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ot=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dg={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,i),g=this._getHandJoint(c,x);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=u.position.distanceTo(p.position),h=.02,m=.005;c.inputState.pinching&&d>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function xc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=fh(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=xc(a,r,e+1/3),this.g=xc(a,r,e),this.b=xc(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function i(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=hf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return it.workingToColorSpace(on.copy(this),e),Math.round(Je(on.r*255,0,255))*65536+Math.round(Je(on.g*255,0,255))*256+Math.round(Je(on.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(on.copy(this),t);let i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Jt){it.workingToColorSpace(on.copy(this),e);let t=on.r,i=on.g,s=on.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Wa);let i=Vr(Qi.h,Wa.h,t),s=Vr(Qi.s,Wa.s,t),r=Vr(Qi.l,Wa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new He;He.NAMES=hf;var Yr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zr=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new N,Ii=new N,_c=new N,Li=new N,Ys=new N,Zs=new N,sd=new N,yc=new N,vc=new N,bc=new N,Mc=new Ct,Sc=new Ct,wc=new Ct,is=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Xn.subVectors(s,t),Ii.subVectors(i,t),_c.subVectors(e,t);let a=Xn.dot(Xn),o=Xn.dot(Ii),l=Xn.dot(_c),c=Ii.dot(Ii),u=Ii.dot(_c),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,h=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-h-m,m,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Mc.setScalar(0),Sc.setScalar(0),wc.setScalar(0),Mc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,i),wc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mc,r.x),a.addScaledVector(Sc,r.y),a.addScaledVector(wc,r.z),a}static isFrontFacing(e,t,i,s){return Xn.subVectors(i,t),Ii.subVectors(e,t),Xn.cross(Ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Xn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,i),Zs.subVectors(r,i),yc.subVectors(e,i);let l=Ys.dot(yc),c=Zs.dot(yc);if(l<=0&&c<=0)return t.copy(i);vc.subVectors(e,s);let u=Ys.dot(vc),p=Zs.dot(vc);if(u>=0&&p<=u)return t.copy(s);let d=l*p-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ys,a);bc.subVectors(e,r);let h=Ys.dot(bc),m=Zs.dot(bc);if(m>=0&&h<=m)return t.copy(r);let x=h*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Zs,o);let f=u*m-h*p;if(f<=0&&p-u>=0&&h-m>=0)return sd.subVectors(r,s),o=(p-u)/(p-u+(h-m)),t.copy(s).addScaledVector(sd,o);let g=1/(f+x+d);return a=x*g,o=d*g,t.copy(i).addScaledVector(Ys,a).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$a.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$a.copy(i.boundingBox)),$a.applyMatrix4(e.matrixWorld),this.union($a)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),qa.subVectors(this.max,Nr),js.subVectors(e.a,Nr),Ks.subVectors(e.b,Nr),Js.subVectors(e.c,Nr),es.subVectors(Ks,js),ts.subVectors(Js,Ks),ws.subVectors(js,Js);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-ws.z,ws.y,es.z,0,-es.x,ts.z,0,-ts.x,ws.z,0,-ws.x,-es.y,es.x,0,-ts.y,ts.x,0,-ws.y,ws.x,0];return!Tc(t,js,Ks,Js,qa)||(t=[1,0,0,0,1,0,0,0,1],!Tc(t,js,Ks,Js,qa))?!1:(Xa.crossVectors(es,ts),t=[Xa.x,Xa.y,Xa.z],Tc(t,js,Ks,Js,qa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new N,new N,new N,new N,new N,new N,new N,new N],Yn=new N,$a=new pi,js=new N,Ks=new N,Js=new N,es=new N,ts=new N,ws=new N,Nr=new N,qa=new N,Xa=new N,Ts=new N;function Tc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ts.fromArray(n,r);let o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),u=i.dot(Ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ot=new N,Ya=new Ce,fg=0,Zn=class extends jn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=nf,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?mh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cf(e,this.array)}};var jr=class extends Zn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Kr=class extends Zn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var lt=class extends Zn{constructor(e,t,i){super(new Float32Array(e),t,i)}},pg=new pi,Ur=new N,Ec=new N,mi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):pg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);let t=Ur.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ur,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(Ec)),this.expandByPoint(Ur.copy(e.center).sub(Ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mg=0,Fn=new pt,Ac=new Dt,Qs=new N,wn=new pi,Fr=new pi,Kt=new N,Gt=class n extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zm(e)?Kr:jr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return Ac.lookAt(e),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(wn.min,Fr.min),wn.expandByPoint(Kt),Kt.addVectors(wn.max,Fr.max),wn.expandByPoint(Kt)):(wn.expandByPoint(Fr.min),wn.expandByPoint(Fr.max))}wn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Kt.fromBufferAttribute(o,c),l&&(Qs.fromBufferAttribute(e,c),Kt.add(Qs)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new N,l[B]=new N;let u=new N,p=new N,d=new N,h=new Ce,m=new Ce,x=new Ce,f=new N,g=new N;function y(B,L,F){c[B]=c[L]=c[F]=1,u.fromBufferAttribute(i,B),p.fromBufferAttribute(i,L),d.fromBufferAttribute(i,F),h.fromBufferAttribute(r,B),m.fromBufferAttribute(r,L),x.fromBufferAttribute(r,F),p.sub(u),d.sub(u),m.sub(h),x.sub(h);let V=1/(m.x*x.y-x.x*m.y);isFinite(V)&&(f.copy(p).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(V),g.copy(d).multiplyScalar(m.x).addScaledVector(p,-x.x).multiplyScalar(V),o[B].add(f),o[L].add(f),o[F].add(f),l[B].add(g),l[L].add(g),l[F].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let B=0,L=S.length;B<L;++B){let F=S[B],V=F.start,O=F.count;for(let P=V,$=V+O;P<$;P+=3)y(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new N,C=new N,T=new N,_=new N;function w(B){T.fromBufferAttribute(s,B),_.copy(T);let L=o[B];M.copy(L),M.sub(T.multiplyScalar(T.dot(L))).normalize(),C.crossVectors(_,L);let V=C.dot(l[B])<0?-1:1;a.setXYZW(B,M.x,M.y,M.z,V)}for(let B=0,L=i.count;B<L;++B)c[B]&&w(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,u=new N,p=new N;if(e)for(let d=0,h=e.count;d<h;d+=3){let m=e.getX(d+0),x=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,p=o.normalized,d=new c.constructor(l.length*u),h=0,m=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let g=0;g<u;g++)d[m++]=c[h++]}return new Zn(d,u,p)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let d=c[u],h=e(d,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,d=c.length;p<d;p++){let h=c[p];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],p=r[c];for(let d=0,h=p.length;d<h;d++)u.push(p[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cc=new N,gg=new N,xg=new Ge,un=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Cc.subVectors(i,t).cross(gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xg.getNormalMatrix(e),s=this.coplanarPoint(Cc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_g=0,gi=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=br(),this.name="",this.type="Material",this.blending=_r,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=qc,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new un().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ni=new N,Rc=new N,Za=new N,ja=new N,Bi=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Rc.copy(e).add(t).multiplyScalar(.5),Za.copy(t).sub(e).normalize(),ja.copy(this.origin).sub(Rc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Za),o=ja.dot(this.direction),l=-ja.dot(Za),c=ja.lengthSq(),u=Math.abs(1-a*a),p,d,h,m;if(u>0)if(p=a*l-o,d=a*o-l,m=r*u,p>=0)if(d>=-m)if(d<=m){let x=1/u;p*=x,d*=x,h=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;else d<=-m?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c):d<=m?(p=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),h=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),h=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Rc).addScaledVector(Za,d),h}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let i=Ni.dot(this.direction),s=Ni.dot(Ni)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-a.x,d=e.y-a.y,h=e.z-a.z,m=t.x-a.x,x=t.y-a.y,f=t.z-a.z,g=i.x-a.x,y=i.y-a.y,S=i.z-a.z,M=Math.abs(l),C=Math.abs(c),T=Math.abs(u),_,w,B,L,F,V,O,P,$,j,X,re;if(M>=C&&M>=T?(B=l,V=p,$=m,re=g,l>=0?(_=c,w=u,L=d,F=h,O=x,P=f,j=y,X=S):(_=u,w=c,L=h,F=d,O=f,P=x,j=S,X=y)):C>=T?(B=c,V=d,$=x,re=y,c>=0?(_=u,w=l,L=h,F=p,O=f,P=m,j=S,X=g):(_=l,w=u,L=p,F=h,O=m,P=f,j=g,X=S)):(B=u,V=h,$=f,re=S,u>=0?(_=l,w=c,L=p,F=d,O=m,P=x,j=g,X=y):(_=c,w=l,L=d,F=p,O=x,P=m,j=y,X=g)),B===0)return null;let Y=_/B,ne=w/B,se=1/B,Ee=L-Y*V,ze=F-ne*V,K=O-Y*$,xe=P-ne*$,Se=j-Y*re,Le=X-ne*re,ve=Se*xe-Le*K,qe=Ee*Le-ze*Se,Ut=K*ze-xe*Ee;if(s){if(ve<0||qe<0||Ut<0)return null}else if((ve<0||qe<0||Ut<0)&&(ve>0||qe>0||Ut>0))return null;let Fe=ve+qe+Ut;if(Fe===0)return null;let mt=se*(ve*V+qe*$+Ut*re);return(Fe>0?mt<0:mt>0)?null:this.at(mt/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rd=new pt,Es=new Bi,Ka=new mi,ad=new N,Ja=new N,Qa=new N,eo=new N,Pc=new N,to=new N,od=new N,no=new N,q=class extends Dt{constructor(e=new Gt,t=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){to.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],p=r[l];u!==0&&(Pc.fromBufferAttribute(p,e),a?to.addScaledVector(Pc,u):to.addScaledVector(Pc.sub(t),u))}t.add(to)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(Ka.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Ka,ad)===null||Es.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(rd.copy(r).invert(),Es.copy(e.ray).applyMatrix4(rd),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let f=d[m],g=a[f.materialIndex],y=Math.max(f.start,h.start),S=Math.min(o.count,Math.min(f.start+f.count,h.start+h.count));for(let M=y,C=S;M<C;M+=3){let T=o.getX(M),_=o.getX(M+1),w=o.getX(M+2);s=io(this,g,e,i,c,u,p,T,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let f=m,g=x;f<g;f+=3){let y=o.getX(f),S=o.getX(f+1),M=o.getX(f+2);s=io(this,a,e,i,c,u,p,y,S,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let f=d[m],g=a[f.materialIndex],y=Math.max(f.start,h.start),S=Math.min(l.count,Math.min(f.start+f.count,h.start+h.count));for(let M=y,C=S;M<C;M+=3){let T=M,_=M+1,w=M+2;s=io(this,g,e,i,c,u,p,T,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let f=m,g=x;f<g;f+=3){let y=f,S=f+1,M=f+2;s=io(this,a,e,i,c,u,p,y,S,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function yg(n,e,t,i,s,r,a,o){let l;if(e.side===mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ds,o),l===null)return null;no.copy(o),no.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(no);return c<t.near||c>t.far?null:{distance:c,point:no.clone(),object:n}}function io(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ja),n.getVertexPosition(l,Qa),n.getVertexPosition(c,eo);let u=yg(n,e,t,i,Ja,Qa,eo,od);if(u){let p=new N;is.getBarycoord(od,Ja,Qa,eo,p),s&&(u.uv=is.getInterpolatedAttribute(s,o,l,c,p,new Ce)),r&&(u.uv1=is.getInterpolatedAttribute(r,o,l,c,p,new Ce)),a&&(u.normal=is.getInterpolatedAttribute(a,o,l,c,p,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};is.getNormal(Ja,Qa,eo,d.normal),u.face=d,u.barycoord=p}return u}var Jr=class extends pn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Qt,u=Qt,p,d){super(null,a,o,l,c,u,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qr=class extends Zn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new pt,ld=new pt,so=[],cd=new pi,vg=new pt,Or=new q,Br=new mi,ss=class extends q{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,er),cd.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(cd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,er),Br.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(i),e.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),ld.multiplyMatrices(i,er),Or.matrixWorld=ld,Or.raycast(e,so);for(let a=0,o=so.length;a<o;a++){let l=so[a];l.instanceId=r,l.object=this,t.push(l)}so.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,el,kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},As=new mi,bg=new Ce(.5,.5),ro=new N,rs=class{constructor(e=new un,t=new un,i=new un,s=new un,r=new un,a=new un){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=On,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],d=r[6],h=r[7],m=r[8],x=r[9],f=r[10],g=r[11],y=r[12],S=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-a,h-u,g-m,C-y).normalize(),s[1].setComponents(c+a,h+u,g+m,C+y).normalize(),s[2].setComponents(c+o,h+p,g+x,C+S).normalize(),s[3].setComponents(c-o,h-p,g-x,C-S).normalize(),i)s[4].setComponents(l,d,f,M).normalize(),s[5].setComponents(c-l,h-d,g-f,C-M).normalize();else if(s[4].setComponents(c-l,h-d,g-f,C-M).normalize(),t===On)s[5].setComponents(c+l,h+d,g+f,C+M).normalize();else if(t===ar)s[5].setComponents(l,d,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=bg.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hd=new pt,Ro=class n{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new rs),i[s].setFromProjectionMatrix(hd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var dr=class extends gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Po=new N,Io=new N,ud=new pt,kr=new Bi,ao=new mi,Ic=new N,dd=new N,ea=class extends Dt{constructor(e=new Gt,t=new dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Po.fromBufferAttribute(t,s-1),Io.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Po.distanceTo(Io);e.setAttribute("lineDistance",new lt(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ao.copy(i.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;ud.copy(s).invert(),kr.copy(e.ray).applyMatrix4(ud);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let h=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=h,f=m-1;x<f;x+=c){let g=u.getX(x),y=u.getX(x+1),S=oo(this,e,kr,l,g,y,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(m-1),f=u.getX(h),g=oo(this,e,kr,l,x,f,m-1);g&&t.push(g)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=h,f=m-1;x<f;x+=c){let g=oo(this,e,kr,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=oo(this,e,kr,l,m-1,h,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function oo(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Po.fromBufferAttribute(o,s),Io.fromBufferAttribute(o,r),t.distanceSqToSegment(Po,Io,Ic,dd)>i)return;Ic.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ic);if(!(c<e.near||c>e.far))return{distance:c,point:dd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var fr=class extends gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fd=new pt,Oc=new Bi,lo=new mi,co=new N,ta=class extends Dt{constructor(e=new Gt,t=new fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,e.ray.intersectsSphere(lo)===!1)return;fd.copy(s).invert(),Oc.copy(e.ray).applyMatrix4(fd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let m=d,x=h;m<x;m++){let f=c.getX(m);co.fromBufferAttribute(p,f),pd(co,f,l,s,e,t,this)}}else{let d=Math.max(0,a.start),h=Math.min(p.count,a.start+a.count);for(let m=d,x=h;m<x;m++)co.fromBufferAttribute(p,m),pd(co,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pd(n,e,t,i,s,r,a){let o=Oc.distanceSqToPoint(n);if(o<t){let l=new N;Oc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var na=class extends pn{constructor(e=[],t=Ls,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},as=class extends pn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends pn{constructor(e,t,i=Jn,s,r,a,o=Qt,l=Qt,c,u=Fi,p=1){if(u!==Fi&&u!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ia=class extends ki{constructor(e,t=Jn,i=Ls,s,r,a=Qt,o=Qt,l,c=Fi){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sa=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qe=class n extends Gt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],d=0,h=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(p,2));function m(x,f,g,y,S,M,C,T,_,w,B){let L=M/_,F=C/w,V=M/2,O=C/2,P=T/2,$=_+1,j=w+1,X=0,re=0,Y=new N;for(let ne=0;ne<j;ne++){let se=ne*F-O;for(let Ee=0;Ee<$;Ee++){let ze=Ee*L-V;Y[x]=ze*y,Y[f]=se*S,Y[g]=P,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[f]=0,Y[g]=T>0?1:-1,u.push(Y.x,Y.y,Y.z),p.push(Ee/_),p.push(1-ne/w),X+=1}}for(let ne=0;ne<w;ne++)for(let se=0;se<_;se++){let Ee=d+se+$*ne,ze=d+se+$*(ne+1),K=d+(se+1)+$*(ne+1),xe=d+(se+1)+$*ne;l.push(Ee,ze,xe),l.push(ze,K,xe),re+=6}o.addGroup(h,re,B),h+=re,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Cs=class n extends Gt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,u=new Ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let h=i+p/t*s;c.x=e*Math.cos(h),c.y=e*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},st=class n extends Gt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],d=[],h=[],m=0,x=[],f=i/2,g=0;y(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(h,2));function y(){let M=new N,C=new N,T=0,_=(t-e)/i;for(let w=0;w<=r;w++){let B=[],L=w/r,F=L*(t-e)+e;for(let V=0;V<=s;V++){let O=V/s,P=O*l+o,$=Math.sin(P),j=Math.cos(P);C.x=F*$,C.y=-L*i+f,C.z=F*j,p.push(C.x,C.y,C.z),M.set($,_,j).normalize(),d.push(M.x,M.y,M.z),h.push(O,1-L),B.push(m++)}x.push(B)}for(let w=0;w<s;w++)for(let B=0;B<r;B++){let L=x[B][w],F=x[B+1][w],V=x[B+1][w+1],O=x[B][w+1];(e>0||B!==0)&&(u.push(L,F,O),T+=3),(t>0||B!==r-1)&&(u.push(F,V,O),T+=3)}c.addGroup(g,T,0),g+=T}function S(M){let C=m,T=new Ce,_=new N,w=0,B=M===!0?e:t,L=M===!0?1:-1;for(let V=1;V<=s;V++)p.push(0,f*L,0),d.push(0,L,0),h.push(.5,.5),m++;let F=m;for(let V=0;V<=s;V++){let P=V/s*l+o,$=Math.cos(P),j=Math.sin(P);_.x=B*j,_.y=f*L,_.z=B*$,p.push(_.x,_.y,_.z),d.push(0,L,0),T.x=$*.5+.5,T.y=j*.5*L+.5,h.push(T.x,T.y),m++}for(let V=0;V<s;V++){let O=C+V,P=F+V;M===!0?u.push(P,P+1,O):u.push(P+1,P,O),w+=3}c.addGroup(g,w,M===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kn=class n extends st{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ra=class n extends Gt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,p=new N,d=new Ce,h=new N,m=new N,x=new N,f=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-f,h.z=g*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-f,h.z=g*0,m.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(m)}for(let y=0;y<=t;y++){let S=i+y*u*s,M=Math.sin(S),C=Math.cos(S);for(let T=0;T<=e.length-1;T++){p.x=e[T].x*M,p.y=e[T].y,p.z=e[T].x*C,a.push(p.x,p.y,p.z),d.x=y/t,d.y=T/(e.length-1),o.push(d.x,d.y);let _=l[3*T+0]*M,w=l[3*T+1],B=l[3*T+0]*C;c.push(_,w,B)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){let M=S+y*e.length,C=M,T=M+e.length,_=M+e.length+1,w=M+1;r.push(C,T,w),r.push(_,w,T)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var zi=class n extends Gt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,p=e/o,d=t/l,h=[],m=[],x=[],f=[];for(let g=0;g<u;g++){let y=g*d-a;for(let S=0;S<c;S++){let M=S*p-r;m.push(M,-y,0),x.push(0,0,1),f.push(S/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let S=y+c*g,M=y+c*(g+1),C=y+1+c*(g+1),T=y+1+c*g;h.push(S,M,T),h.push(M,C,T)}this.setIndex(h),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},An=class n extends Gt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],p=e,d=(t-e)/s,h=new N,m=new Ce;for(let x=0;x<=s;x++){for(let f=0;f<=i;f++){let g=r+f/i*a;h.x=p*Math.cos(g),h.y=p*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),m.x=(h.x/t+1)/2,m.y=(h.y/t+1)/2,u.push(m.x,m.y)}p+=d}for(let x=0;x<s;x++){let f=x*(i+1);for(let g=0;g<i;g++){let y=g+f,S=y,M=y+i+1,C=y+i+2,T=y+1;o.push(S,M,T),o.push(M,C,T)}}this.setIndex(o),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var We=class n extends Gt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],p=new N,d=new N,h=[],m=[],x=[],f=[];for(let g=0;g<=i;g++){let y=[],S=g/i,M=a+S*o,C=e*Math.cos(M),T=Math.sqrt(e*e-C*C),_=0;g===0&&a===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let B=w/t,L=s+B*r;p.x=-T*Math.cos(L),p.y=C,p.z=T*Math.sin(L),m.push(p.x,p.y,p.z),d.copy(p).normalize(),x.push(d.x,d.y,d.z),f.push(B+_,1-S),y.push(c++)}u.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let S=u[g][y+1],M=u[g][y],C=u[g+1][y],T=u[g+1][y+1];(g!==0||a>0)&&h.push(S,M,T),(g!==i-1||l<Math.PI)&&h.push(M,C,T)}this.setIndex(h),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bn=class n extends Gt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],p=[],d=new N,h=new N,m=new N;for(let x=0;x<=i;x++){let f=a+x/i*o;for(let g=0;g<=s;g++){let y=g/s*r;h.x=(e+t*Math.cos(f))*Math.cos(y),h.y=(e+t*Math.cos(f))*Math.sin(y),h.z=t*Math.sin(f),c.push(h.x,h.y,h.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),m.subVectors(h,d).normalize(),u.push(m.x,m.y,m.z),p.push(g/s),p.push(x/i)}}for(let x=1;x<=i;x++)for(let f=1;f<=s;f++){let g=(s+1)*x+f-1,y=(s+1)*(x-1)+f-1,S=(s+1)*(x-1)+f,M=(s+1)*x+f;l.push(g,y,M),l.push(y,S,M)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(md(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(md(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function cn(n){let e={};for(let t=0;t<n.length;t++){let i=Ns(n[t]);for(let s in i)e[s]=i[s]}return e}function md(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Mg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var uf={clone:Ns,merge:cn},Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=Mg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lo=class extends xi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Do=class extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},No=class extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ho(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var os=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends os{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uc:r=e,o=2*t-i;break;case Fc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:a=e,l=2*i-t;break;case Fc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(i-t)/(s-t),x=m*m,f=x*m,g=-d*f+2*d*x-d*m,y=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*m+1,S=(-1-h)*f+(1.5+h)*x+.5*m,M=h*f-h*x;for(let C=0;C!==o;++C)r[C]=g*a[u+C]+y*a[c+C]+S*a[l+C]+M*a[p+C];return r}},Fo=class extends os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),p=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*u;return r}},Oo=class extends os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bo=class extends os{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let m=(i-t)/(s-t),x=1-m;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*m;return r}let d=o*2,h=e-1;for(let m=0;m!==o;++m){let x=a[c+m],f=a[l+m],g=h*d+m*2,y=p[g],S=p[g+1],M=e*d+m*2,C=u[M],T=u[M+1],_=Eg(i,t,y,C,s);r[m]=df(_,x,S,T,f)}return r}};function df(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Tg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Eg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=df(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Tg(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tr(t,this.TimeBufferType),this.values=tr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:tr(e.times,Array),values:tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ho(e.settings)&&(i.settings={inTangents:tr(e.settings.inTangents,Array),outTangents:tr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hr:t=this.InterpolantFactoryMethodDiscrete;break;case To:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break;case Dc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ne("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ho(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ho(this.settings)&&(xd(this.settings.inTangents,e),xd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Gm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===po,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,d=p-i,h=p+i;for(let m=0;m!==i;++m){let x=t[p+m];if(x!==t[d+m]||x!==t[h+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,d=a*i;for(let h=0;h!==i;++h)t[d+h]=t[p+h]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function xd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=To;var ls=class extends Cn{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Hr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};ko.prototype.ValueTypeName="color";var zo=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};zo.prototype.ValueTypeName="number";var Go=class extends os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},aa=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Cn{constructor(e,t,i){super(e,t,i)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Hr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};Vo.prototype.ValueTypeName="vector";var Ho=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=c.length;p<d;p+=2){let h=c[p],m=c[p+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new Ho,Wo=class{constructor(e){this.manager=e!==void 0?e:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},oa=class extends pr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Lc=new pt,_d=new N,yd=new N,$o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_d.setFromMatrixPosition(e.matrixWorld),t.position.copy(_d),yd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Lc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uo=new N,fo=new Tn,di=new N,la=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uo,fo,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(uo,fo,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new N,vd=new Ce,bd=new Ce,dn=class extends la{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,vd,bd),t.subVectors(bd,vd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ca=class extends la{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bc=class extends $o{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Bc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ua=class extends pr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var nr=-90,ir=1,mr=class extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(nr,ir,e,t);s.layers=this.layers,this.add(s);let r=new dn(nr,ir,e,t);r.layers=this.layers,this.add(r);let a=new dn(nr,ir,e,t);a.layers=this.layers,this.add(a);let o=new dn(nr,ir,e,t);o.layers=this.layers,this.add(o);let l=new dn(nr,ir,e,t);l.layers=this.layers,this.add(l);let c=new dn(nr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===On)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,d,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},qo=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xh="\\[\\]\\.:\\/",Ag=new RegExp("["+xh+"]","g"),_h="[^"+xh+"]",Cg="[^"+xh.replace("\\.","")+"]",Rg=/((?:WC+[\/:])*)/.source.replace("WC",_h),Pg=/(WCOD+)?/.source.replace("WCOD",Cg),Ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),Dg=new RegExp("^"+Rg+Pg+Ig+Lg+"$"),Ng=["material","materials","bones","map"],kc=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ag,"")}static parseTrackName(e){let t=Dg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ng.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=kc;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sM=new Float32Array(1);var Md=new pt,da=class{constructor(e,t,i=0,s=1/0){this.ray=new Bi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Oe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Md.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Md),this}intersectObject(e,t=!0,i=[]){return zc(e,this,i,t),i.sort(Sd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)zc(e[s],this,i,t);return i.sort(Sd),i}};function Sd(n,e){return n.distance-e.distance}function zc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)zc(r[a],e,t,!0)}}var gr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wh=class wh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};wh.prototype.isMatrix2=!0;var Gc=wh;var fa=class extends jn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function yh(n,e,t,i){let s=Ug(i);switch(t){case ah:return n*e;case el:return n*e/s.components*s.byteLength;case tl:return n*e/s.components*s.byteLength;case fs:return n*e*2/s.components*s.byteLength;case nl:return n*e*2/s.components*s.byteLength;case oh:return n*e*3/s.components*s.byteLength;case ei:return n*e*4/s.components*s.byteLength;case il:return n*e*4/s.components*s.byteLength;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xa:case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rl:case ol:return Math.max(n,16)*Math.max(e,8)/4;case sl:case al:return Math.max(n,8)*Math.max(e,8)/2;case ll:case cl:case ul:case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hl:case ya:case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Al:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Cl:case Rl:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Il:case Ll:return Math.ceil(n/4)*Math.ceil(e/4)*8;case va:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ug(n){switch(n){case _n:case nh:return{byteLength:1,components:1};case vr:case ih:case Qn:return{byteLength:2,components:1};case Jo:case Qo:return{byteLength:2,components:4};case Jn:case Ko:case kn:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Uf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Og(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,p=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let u=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,u);else{p.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<p.length;h++){let m=p[d],x=p[h];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,p[d]=x)}p.length=d+1;for(let h=0,m=p.length;h<m;h++){let x=p[h];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wg=`#ifdef USE_AOMAP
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
#endif`,$g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Jg=`#ifdef USE_BUMPMAP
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,T0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,R0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,U0=`uniform sampler2D dfgLUT;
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
}`,F0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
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
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mx=`float getShadowMask() {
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
}`,Sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform float backgroundBlurriness;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`#include <common>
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
}`,Wx=`#if DEPTH_PACKING == 3200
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
}`,$x=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`uniform float scale;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Qx=`#define LAMBERT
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define MATCAP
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
}`,n_=`#define MATCAP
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
}`,i_=`#define NORMAL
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
}`,s_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,a_=`#define PHONG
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
}`,o_=`#define STANDARD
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
}`,l_=`#define STANDARD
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
}`,c_=`#define TOON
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
}`,h_=`#define TOON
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
}`,u_=`uniform float size;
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,p_=`uniform vec3 color;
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
}`,m_=`uniform float rotation;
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
}`,g_=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Bg,alphahash_pars_fragment:kg,alphamap_fragment:zg,alphamap_pars_fragment:Gg,alphatest_fragment:Vg,alphatest_pars_fragment:Hg,aomap_fragment:Wg,aomap_pars_fragment:$g,batching_pars_vertex:qg,batching_vertex:Xg,begin_vertex:Yg,beginnormal_vertex:Zg,bsdfs:jg,iridescence_fragment:Kg,bumpmap_pars_fragment:Jg,clipping_planes_fragment:Qg,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:t0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:a0,common:o0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:d0,colorspace_fragment:f0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:R0,envmap_vertex:y0,fog_vertex:v0,fog_pars_vertex:b0,fog_fragment:M0,fog_pars_fragment:S0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:T0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:A0,lights_pars_begin:C0,lights_toon_fragment:P0,lights_toon_pars_fragment:I0,lights_phong_fragment:L0,lights_phong_pars_fragment:D0,lights_physical_fragment:N0,lights_physical_pars_fragment:U0,lights_fragment_begin:F0,lights_fragment_maps:O0,lights_fragment_end:B0,lightprobes_pars_fragment:k0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:H0,map_fragment:W0,map_pars_fragment:$0,map_particle_fragment:q0,map_particle_pars_fragment:X0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:j0,morphcolor_vertex:K0,morphnormal_vertex:J0,morphtarget_pars_vertex:Q0,morphtarget_vertex:ex,normal_fragment_begin:tx,normal_fragment_maps:nx,normal_pars_fragment:ix,normal_pars_vertex:sx,normal_vertex:rx,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:cx,iridescence_pars_fragment:hx,opaque_fragment:ux,packing:dx,premultiplied_alpha_fragment:fx,project_vertex:px,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:vx,shadowmap_vertex:bx,shadowmask_pars_fragment:Mx,skinbase_vertex:Sx,skinning_pars_vertex:wx,skinning_vertex:Tx,skinnormal_vertex:Ex,specularmap_fragment:Ax,specularmap_pars_fragment:Cx,tonemapping_fragment:Rx,tonemapping_pars_fragment:Px,transmission_fragment:Ix,transmission_pars_fragment:Lx,uv_pars_fragment:Dx,uv_pars_vertex:Nx,uv_vertex:Ux,worldpos_vertex:Fx,background_vert:Ox,background_frag:Bx,backgroundCube_vert:kx,backgroundCube_frag:zx,cube_vert:Gx,cube_frag:Vx,depth_vert:Hx,depth_frag:Wx,distance_vert:$x,distance_frag:qx,equirect_vert:Xx,equirect_frag:Yx,linedashed_vert:Zx,linedashed_frag:jx,meshbasic_vert:Kx,meshbasic_frag:Jx,meshlambert_vert:Qx,meshlambert_frag:e_,meshmatcap_vert:t_,meshmatcap_frag:n_,meshnormal_vert:i_,meshnormal_frag:s_,meshphong_vert:r_,meshphong_frag:a_,meshphysical_vert:o_,meshphysical_frag:l_,meshtoon_vert:c_,meshtoon_frag:h_,points_vert:u_,points_frag:d_,shadow_vert:f_,shadow_frag:p_,sprite_vert:m_,sprite_frag:g_},ye={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},vi={basic:{uniforms:cn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:cn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:cn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:cn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:cn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new He(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:cn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:cn([ye.points,ye.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:cn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:cn([ye.common,ye.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:cn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:cn([ye.sprite,ye.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:cn([ye.common,ye.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:cn([ye.lights,ye.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};vi.physical={uniforms:cn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Ul={r:0,b:0,g:0},x_=new pt,Ff=new Ge;Ff.set(-1,0,0,0,1,0,0,0,1);function __(n,e,t,i,s,r){let a=new He(0),o=s===!0?0:1,l,c,u=null,p=0,d=null;function h(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let M=y.backgroundBlurriness>0;S=e.get(S,M)}return S}function m(y){let S=!1,M=h(y);M===null?f(a,o):M&&M.isColor&&(f(M,1),S=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,S){let M=h(S);M&&M.isCubeTexture?(c===void 0&&(c=new q(new Qe(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:Ns(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ff),c.material.toneMapped=it.getTransfer(M.colorSpace)!==ft,(u!==M||p!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,p=M.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new q(new zi(2,2),new xi({name:"BackgroundMaterial",uniforms:Ns(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=it.getTransfer(M.colorSpace)!==ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||p!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,p=M.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,S){y.getRGB(Ul,gh(n)),t.buffers.color.setClear(Ul.r,Ul.g,Ul.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,f(a,o)},render:m,addToRenderList:x,dispose:g}}function y_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(F,V,O,P,$){let j=!1,X=p(F,P,O,V);r!==X&&(r=X,c(r.object)),j=h(F,P,O,$),j&&m(F,P,O,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,M(F,V,O,P),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function p(F,V,O,P){let $=P.wireframe===!0,j=i[V.id];j===void 0&&(j={},i[V.id]=j);let X=F.isInstancedMesh===!0?F.id:0,re=j[X];re===void 0&&(re={},j[X]=re);let Y=re[O.id];Y===void 0&&(Y={},re[O.id]=Y);let ne=Y[$];return ne===void 0&&(ne=d(l()),Y[$]=ne),ne}function d(F){let V=[],O=[],P=[];for(let $=0;$<t;$++)V[$]=0,O[$]=0,P[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:O,attributeDivisors:P,object:F,attributes:{},index:null}}function h(F,V,O,P){let $=r.attributes,j=V.attributes,X=0,re=O.getAttributes();for(let Y in re)if(re[Y].location>=0){let se=$[Y],Ee=j[Y];if(Ee===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(Ee=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(Ee=F.instanceColor)),se===void 0||se.attribute!==Ee||Ee&&se.data!==Ee.data)return!0;X++}return r.attributesNum!==X||r.index!==P}function m(F,V,O,P){let $={},j=V.attributes,X=0,re=O.getAttributes();for(let Y in re)if(re[Y].location>=0){let se=j[Y];se===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(se=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(se=F.instanceColor));let Ee={};Ee.attribute=se,se&&se.data&&(Ee.data=se.data),$[Y]=Ee,X++}r.attributes=$,r.attributesNum=X,r.index=P}function x(){let F=r.newAttributes;for(let V=0,O=F.length;V<O;V++)F[V]=0}function f(F){g(F,0)}function g(F,V){let O=r.newAttributes,P=r.enabledAttributes,$=r.attributeDivisors;O[F]=1,P[F]===0&&(n.enableVertexAttribArray(F),P[F]=1),$[F]!==V&&(n.vertexAttribDivisor(F,V),$[F]=V)}function y(){let F=r.newAttributes,V=r.enabledAttributes;for(let O=0,P=V.length;O<P;O++)V[O]!==F[O]&&(n.disableVertexAttribArray(O),V[O]=0)}function S(F,V,O,P,$,j,X){X===!0?n.vertexAttribIPointer(F,V,O,$,j):n.vertexAttribPointer(F,V,O,P,$,j)}function M(F,V,O,P){x();let $=P.attributes,j=O.getAttributes(),X=V.defaultAttributeValues;for(let re in j){let Y=j[re];if(Y.location>=0){let ne=$[re];if(ne===void 0&&(re==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),re==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor)),ne!==void 0){let se=ne.normalized,Ee=ne.itemSize,ze=e.get(ne);if(ze===void 0)continue;let K=ze.buffer,xe=ze.type,Se=ze.bytesPerElement,Le=xe===n.INT||xe===n.UNSIGNED_INT||ne.gpuType===Ko;if(ne.isInterleavedBufferAttribute){let ve=ne.data,qe=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Ut=ne.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Fe=0;Fe<Y.locationSize;Fe++)g(Y.location+Fe,ve.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Fe=0;Fe<Y.locationSize;Fe++)f(Y.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Fe=0;Fe<Y.locationSize;Fe++)S(Y.location+Fe,Ee/Y.locationSize,xe,se,qe*Se,(Ut+Ee/Y.locationSize*Fe)*Se,Le)}else{if(ne.isInstancedBufferAttribute){for(let ve=0;ve<Y.locationSize;ve++)g(Y.location+ve,ne.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ve=0;ve<Y.locationSize;ve++)f(Y.location+ve);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ve=0;ve<Y.locationSize;ve++)S(Y.location+ve,Ee/Y.locationSize,xe,se,Ee*Se,Ee/Y.locationSize*ve*Se,Le)}}else if(X!==void 0){let se=X[re];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(Y.location,se);break;case 3:n.vertexAttrib3fv(Y.location,se);break;case 4:n.vertexAttrib4fv(Y.location,se);break;default:n.vertexAttrib1fv(Y.location,se)}}}}y()}function C(){B();for(let F in i){let V=i[F];for(let O in V){let P=V[O];for(let $ in P){let j=P[$];for(let X in j)u(j[X].object),delete j[X];delete P[$]}}delete i[F]}}function T(F){if(i[F.id]===void 0)return;let V=i[F.id];for(let O in V){let P=V[O];for(let $ in P){let j=P[$];for(let X in j)u(j[X].object),delete j[X];delete P[$]}}delete i[F.id]}function _(F){for(let V in i){let O=i[V];for(let P in O){let $=O[P];if($[F.id]===void 0)continue;let j=$[F.id];for(let X in j)u(j[X].object),delete j[X];delete $[F.id]}}}function w(F){for(let V in i){let O=i[V],P=F.isInstancedMesh===!0?F.id:0,$=O[P];if($!==void 0){for(let j in $){let X=$[j];for(let re in X)u(X[re].object),delete X[re];delete $[j]}delete O[P],Object.keys(O).length===0&&delete i[V]}}}function B(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:L,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:f,disableUnusedAttributes:y}}function v_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function b_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ei&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==_n&&_!==kn&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:C,samples:T}}function M_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new un,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||i!==0||s;return s=d,i=p.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=u(p,d,0)},this.setState=function(p,d,h){let m=p.clippingPlanes,x=p.clipIntersection,f=p.clipShadows,g=n.get(p);if(!s||m===null||m.length===0||r&&!f)r?u(null):c();else{let y=r?0:i,S=y*4,M=g.clippingState||null;l.value=M,M=u(m,d,S,h);for(let C=0;C!==S;++C)M[C]=t[C];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,d,h,m){let x=p!==null?p.length:0,f=null;if(x!==0){if(f=l.value,m!==!0||f===null){let g=h+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<g)&&(f=new Float32Array(g));for(let S=0,M=h;S!==x;++S,M+=4)a.copy(p[S]).applyMatrix4(y,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}var Sa=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new na(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Ps});r.uniforms.tEquirect.value=t;let a=new q(s,r),o=t.minFilter;return t.minFilter===Gi&&(t.minFilter=fn),new mr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},pf=256,S_=3,w_=20,Of=256,Bf=16,T_=3,E_=new N,A_=new He,Ol=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mr(1,10,null),this._boxMesh=new q(new Qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=E_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(A_));let f=new mr(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pf,ph(e))}_fromTexture(e,t){e.mapping===Ls||e.mapping===yr?this._setSize(e.image.length===0?pf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=mf(e,!1,!1),i=Math.log2(e)-S_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ls||e.mapping===yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=C_(),this._integrationMaterial=R_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-T_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Of*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=P_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function mf(n,e,t){return new Sa(n,{minFilter:Gi,generateMipmaps:e,type:Qn,colorSpace:Wr,depthBuffer:t})}function wa(n,e,t){return new xi({name:n,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:mn,blending:Ps,depthTest:!1,depthWrite:!1})}function C_(){return wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Of}u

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
	`)}function R_(){return wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bf}},`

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
	`)}function P_(){return wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w_}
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
	`)}function gf(){return wa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xf(){return wa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function I_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===Yo||h===Zo)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Sa(m.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,m=h===Yo||h===Zo,x=h===Ls||h===yr;if(m||x){let f=t.get(d),g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Ol(n)),f=m?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let y=d.image;return m&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Ol(n)),f=m?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,h){return h===Yo?d.mapping=Ls:h===Zo&&(d.mapping=yr),d}function l(d){let h=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&h++;return h===m}function c(d){let h=d.target;h.removeEventListener("dispose",c);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function L_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&zr("WebGLRenderer: "+i+" extension not supported."),s}}}function D_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let f in m.attributes)e.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let f in x)e.update(x[f],n.ARRAY_BUFFER)}function p(m){let x=m.index,f=m.attributes.position,g=0;if(f===void 0)return;let y=x!==null?x.array.length:f.array.length/3-1,S=f.count>=65535?Kr:jr,M=new S(Math.ceil(y/3)*6,1),C=M.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,B=0;w<y;w+=3){let L=_[w+0],F=_[w+1],V=_[w+2];C[B++]=L,C[B++]=F,C[B++]=F,C[B++]=V,C[B++]=V,C[B++]=L}}else{g=f.version;for(let _=0,w=0;_<y;_+=3){let B=_+0,L=_+1,F=_+2;C[w++]=B,C[w++]=L,C[w++]=L,C[w++]=F,C[w++]=F,C[w++]=B}}M.version=g;let T=r.get(m);T&&e.remove(T),r.set(m,M)}function d(m){let x=r.get(m);if(x){let f=m.index;f!==null&&x.version<f.version&&p(m)}else p(m);return r.get(m)}function h(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function N_(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*a),t.update(d,i,1)}function c(p,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,p*a,h),t.update(d,i,h))}function u(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,h);let x=0;for(let f=0;f<h;f++)x+=d[f];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function U_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function F_(n,e,t){let i=new WeakMap,s=new Ct;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==p){let B=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",B)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;h===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*C*4*p),_=new Xr(T,M,C,p);_.type=kn,_.needsUpdate=!0;let w=S*4;for(let L=0;L<p;L++){let F=f[L],V=g[L],O=y[L],P=M*C*4*L;for(let $=0;$<F.count;$++){let j=$*w;h===!0&&(s.fromBufferAttribute(F,$),T[P+j+0]=s.x,T[P+j+1]=s.y,T[P+j+2]=s.z,T[P+j+3]=0),m===!0&&(s.fromBufferAttribute(V,$),T[P+j+4]=s.x,T[P+j+5]=s.y,T[P+j+6]=s.z,T[P+j+7]=0),x===!0&&(s.fromBufferAttribute(O,$),T[P+j+8]=s.x,T[P+j+9]=s.y,T[P+j+10]=s.z,T[P+j+11]=O.itemSize===4?s.w:1)}}d={count:p,texture:_,size:new Ce(M,C)},i.set(o,d),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let m=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function O_(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var B_={[Yc]:"LINEAR_TONE_MAPPING",[Zc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};function k_(n,e,t,i,s,r){let a=new En(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Gt;u.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new lt([0,2,0,0,2,0],2));let p=new Lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new q(u,p),h=new ca(-1,1,1,-1,0,1),m=null,x=null,f=!1,g,y=null,S=[],M=!1;this.setSize=function(C,T){a.setSize(C,T),o!==null&&o.setSize(C,T),l!==null&&l.setSize(C,T);for(let _=0;_<S.length;_++){let w=S[_];w.setSize&&w.setSize(C,T)}},this.setEffects=function(C){S=C,M=S.length>0&&S[0].isRenderPass===!0;let T=a.width,_=a.height;S.length>0&&o===null&&(o=new En(T,_,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new En(T,_,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(B=>B.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new ki(T,_),r===!0&&(c.format=Vi,c.type=Ds)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let B=0;B<S.length;B++){let L=S[B];L.setSize&&L.setSize(T,_),w&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(C,T){if(f||C.toneMapping===_i&&S.length===0)return!1;if(y=T,T!==null){let _=T.width,w=T.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return M===!1&&C.setRenderTarget(a),g=C.toneMapping,C.toneMapping=_i,!0},this.hasRenderPass=function(){return M},this.end=function(C,T){C.toneMapping=g,f=!0;let _=a,w=o;for(let B=0;B<S.length;B++){let L=S[B];L.enabled!==!1&&(L.render(C,w,_,T),L.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(m!==C.outputColorSpace||x!==C.toneMapping){m=C.outputColorSpace,x=C.toneMapping,p.defines={},it.getTransfer(m)===ft&&(p.defines.SRGB_TRANSFER="");let B=B_[x];B&&(p.defines[B]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,C.setRenderTarget(y),C.render(d,h),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var kf=new pn,zf=new ki(1,1),Gf=new ia(1),Vf=new Xr,Hf=new Co,Wf=new na,_f=[],yf=[],vf=new Float32Array(16),bf=new Float32Array(9),Mf=new Float32Array(4);function Sr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kl(n,e){let t=yf[e];t===void 0&&(t=new Int32Array(e),yf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function z_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function V_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function H_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function W_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;Mf.set(i),n.uniformMatrix2fv(this.addr,!1,Mf),Wt(t,i)}}function $_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;bf.set(i),n.uniformMatrix3fv(this.addr,!1,bf),Wt(t,i)}}function q_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,i))return;vf.set(i),n.uniformMatrix4fv(this.addr,!1,vf),Wt(t,i)}}function X_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function Z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function j_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function K_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function J_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function Q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function zl(n){return n.version===0&&(n.compareFunction=hh,n.needsUpdate=!0),n}function ty(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=zl(zf):r=kf,t.setTexture2D(e||r,s)}function ny(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Hf,s)}function iy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=zl(Gf):r=Wf,t.setTextureCube(e||r,s)}function sy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Vf,s)}function ry(n){switch(n){case 5126:return z_;case 35664:return G_;case 35665:return V_;case 35666:return H_;case 35674:return W_;case 35675:return $_;case 35676:return q_;case 5124:case 35670:return X_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return j_;case 5125:return K_;case 36294:return J_;case 36295:return Q_;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(n,e){n.uniform1fv(this.addr,e)}function oy(n,e){let t=Sr(e,this.size,2);n.uniform2fv(this.addr,t)}function ly(n,e){let t=Sr(e,this.size,3);n.uniform3fv(this.addr,t)}function cy(n,e){let t=Sr(e,this.size,4);n.uniform4fv(this.addr,t)}function hy(n,e){let t=Sr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function uy(n,e){let t=Sr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dy(n,e){let t=Sr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fy(n,e){n.uniform1iv(this.addr,e)}function py(n,e){n.uniform2iv(this.addr,e)}function my(n,e){n.uniform3iv(this.addr,e)}function gy(n,e){n.uniform4iv(this.addr,e)}function xy(n,e){n.uniform1uiv(this.addr,e)}function _y(n,e){n.uniform2uiv(this.addr,e)}function yy(n,e){n.uniform3uiv(this.addr,e)}function vy(n,e){n.uniform4uiv(this.addr,e)}function by(n,e,t){let i=this.cache,s=e.length,r=kl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=zl(zf):a=kf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function My(n,e,t){let i=this.cache,s=e.length,r=kl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Hf,r[a])}function Sy(n,e,t){let i=this.cache,s=e.length,r=kl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=zl(Gf):a=Wf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function wy(n,e,t){let i=this.cache,s=e.length,r=kl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Vf,r[a])}function Ty(n){switch(n){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return _y;case 36295:return yy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return wy}}var Ah=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ry(t.type)}},Ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ty(t.type)}},Rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Th=/(\w+)(\])?(\[|\.)?/g;function Sf(n,e){n.seq.push(e),n.map[e.id]=e}function Ey(n,e,t){let i=n.name,s=i.length;for(Th.lastIndex=0;;){let r=Th.exec(i),a=Th.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sf(t,c===void 0?new Ah(o,n,e):new Ch(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Rh(o),Sf(t,p)),t=p}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ey(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function wf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ay=37297,Cy=0;function Ry(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Tf=new Ge;function Py(n){it._getMatrix(Tf,it.workingColorSpace,n);let e=`mat3( ${Tf.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case $r:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ef(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ry(n.getShaderSource(e),o)}else return r}function Iy(n,e){let t=Py(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ly={[Yc]:"Linear",[Zc]:"Reinhard",[jc]:"Cineon",[Kc]:"ACESFilmic",[Qc]:"AgX",[eh]:"Neutral",[Jc]:"Custom"};function Dy(n,e){let t=Ly[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fl=new N;function Ny(){it.getLuminanceCoefficients(Fl);let n=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function Fy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Oy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ma(n){return n!==""}function Af(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(n){return n.replace(By,ky)}function ky(n,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ph(t)}var zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(n){return n.replace(zy,Gy)}function Gy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Vy={[Rs]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function Hy(n){return Vy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wy={[yr]:"ENVMAP_MODE_REFRACTION"};function $y(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Wy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[Xc]:"ENVMAP_BLENDING_MULTIPLY",[$d]:"ENVMAP_BLENDING_MIX",[qd]:"ENVMAP_BLENDING_ADD"};function Xy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qy[n.combine]||"ENVMAP_BLENDING_NONE"}function Yy(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Hy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=$y(t),p=Xy(t),d=Uy(t),h=Fy(r),m=s.createProgram(),x,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ma).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ma).join(`
`),f.length>0&&(f+=`
`)):(x=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),f=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?je.tonemapping_pars_fragment:"",t.toneMapping!==_i?Dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Iy("linearToOutputTexel",t.outputColorSpace),Ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),a=Ph(a),a=Af(a,t),a=Cf(a,t),o=Ph(o),o=Af(o,t),o=Cf(o,t),a=Rf(a),o=Rf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=g+x+a,S=g+f+o,M=wf(s,s.VERTEX_SHADER,y),C=wf(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,C),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(L){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(C)||"",P=F.trim(),$=V.trim(),j=O.trim(),X=!0,re=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,C);else{let Y=Ef(s,M,"vertex"),ne=Ef(s,C,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+Y+`
`+ne)}else P!==""?Ne("WebGLProgram: Program Info Log:",P):($===""||j==="")&&(re=!1);re&&(L.diagnostics={runnable:X,programLog:P,vertexShader:{log:$,prefix:x},fragmentShader:{log:j,prefix:f}})}s.deleteShader(M),s.deleteShader(C),_=new Mr(s,m),w=Oy(s,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(m,Ay)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=C,this}var Zy=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Lh(e),t.set(e,i)),i}},Lh=class{constructor(e){this.id=Zy++,this.code=e,this.usedTimes=0}};function jy(n){return n===fs||n===ya||n===va}function Ky(n,e,t,i,s,r){let a=new hr,o=new Ih,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,B,L,F,V){let O=L.fog,P=F.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||$,j),re=d[_.type],Y=i.precision;_.precision!==null&&(Y=i.getMaxPrecision(_.precision),Y!==_.precision&&Ne("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let ne=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,se=ne!==void 0?ne.length:0,Ee=0;P.morphAttributes.position!==void 0&&(Ee=1),P.morphAttributes.normal!==void 0&&(Ee=2),P.morphAttributes.color!==void 0&&(Ee=3);let ze,K,xe,Se;if(re){let _e=vi[re];ze=_e.vertexShader,K=_e.fragmentShader}else{ze=_.vertexShader,K=_.fragmentShader;let _e=o.getVertexShaderStage(_),gt=o.getFragmentShaderStage(_);o.update(_,_e,gt),xe=_e.id,Se=gt.id}let Le=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),qe=F.isInstancedMesh===!0,Ut=F.isBatchedMesh===!0,Fe=!!_.map,mt=!!_.matcap,bt=!!X,et=bt&&X.isPMREMTexture===!0,en=!!_.aoMap,kt=!!_.lightMap,xn=!!_.bumpMap&&_.wireframe===!1,Rt=!!_.normalMap,ui=!!_.displacementMap,Yt=!!_.emissiveMap,Ln=!!_.metalnessMap,Dn=!!_.roughnessMap,Nn=_.anisotropy>0,U=_.clearcoat>0,Un=_.diffuseRoughness>0,Et=_.dispersion>0,At=_.retroreflectivity>0,ge=_.iridescence>0,zt=_.sheen>0,De=_.transmission>0,Ve=Nn&&!!_.anisotropyMap,A=U&&!!_.clearcoatMap,v=U&&!!_.clearcoatNormalMap,H=U&&!!_.clearcoatRoughnessMap,ae=Un&&!!_.diffuseRoughnessMap,ie=ge&&!!_.iridescenceMap,ce=ge&&!!_.iridescenceThicknessMap,pe=zt&&!!_.sheenColorMap,Q=zt&&!!_.sheenRoughnessMap,ee=!!_.specularMap,ue=!!_.specularColorMap,I=!!_.specularIntensityMap,te=De&&!!_.transmissionMap,J=De&&!!_.thicknessMap,de=!!_.gradientMap,le=!!_.alphaMap,he=_.alphaTest>0,Re=!!_.alphaHash,Ze=!!_.extensions,oe=_i;_.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Ie=et?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Xe={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:ze,fragmentShader:K,defines:_.defines,customVertexShaderID:xe,customFragmentShaderID:Se,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:Ut,batchingColor:Ut&&F._colorsTexture!==null,instancing:qe,instancingColor:qe&&F.instanceColor!==null,instancingMorph:qe&&F.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Fe,matcap:mt,envMap:bt,envMapMode:bt&&X.mapping,envMapPMREM:et,envMapMaxLod:et?Ie.length-1:null,envMapSize:et?Ie[0].width:null,aoMap:en,lightMap:kt,bumpMap:xn,normalMap:Rt,displacementMap:ui,emissiveMap:Yt,normalMapObjectSpace:Rt&&_.normalMapType===Zd,normalMapTangentSpace:Rt&&_.normalMapType===Nl,packedNormalMap:Rt&&_.normalMapType===Nl&&jy(_.normalMap.format),metalnessMap:Ln,roughnessMap:Dn,anisotropy:Nn,anisotropyMap:Ve,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:H,diffuseRoughness:Un,diffuseRoughnessMap:ae,dispersion:Et,retroreflection:At,iridescence:ge,iridescenceMap:ie,iridescenceThicknessMap:ce,sheen:zt,sheenColorMap:pe,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:ue,specularIntensityMap:I,transmission:De,transmissionMap:te,thicknessMap:J,gradientMap:de,opaque:_.transparent===!1&&_.blending===_r&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:he,alphaHash:Re,combine:_.combine,mapUv:Fe&&h(_.map.channel),aoMapUv:en&&h(_.aoMap.channel),lightMapUv:kt&&h(_.lightMap.channel),bumpMapUv:xn&&h(_.bumpMap.channel),normalMapUv:Rt&&h(_.normalMap.channel),displacementMapUv:ui&&h(_.displacementMap.channel),emissiveMapUv:Yt&&h(_.emissiveMap.channel),metalnessMapUv:Ln&&h(_.metalnessMap.channel),roughnessMapUv:Dn&&h(_.roughnessMap.channel),anisotropyMapUv:Ve&&h(_.anisotropyMap.channel),clearcoatMapUv:A&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&h(_.sheenRoughnessMap.channel),specularMapUv:ee&&h(_.specularMap.channel),specularColorMapUv:ue&&h(_.specularColorMap.channel),specularIntensityMapUv:I&&h(_.specularIntensityMap.channel),transmissionMapUv:te&&h(_.transmissionMap.channel),thicknessMapUv:J&&h(_.thicknessMap.channel),alphaMapUv:le&&h(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Rt||Nn),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(Fe||le),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Rt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:V.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Fe&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===ft,decodeVideoTextureEmissive:Yt&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===ft,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xt,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ze&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&_.extensions.multiDraw===!0||Ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let B in _.defines)w.push(B),w.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(f(w,_),g(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function f(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let w=d[_.type],B;if(w){let L=vi[w];B=uf.clone(L.uniforms)}else B=_.uniforms;return B}function S(_,w){let B=u.get(w);return B!==void 0?++B.usedTimes:(B=new Yy(n,w,_,s),c.push(B),u.set(w,B)),B}function M(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function C(_){o.remove(_)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:C,programs:c,dispose:T}}function Jy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Qy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function If(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,m,x,f,g){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:h,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:f,group:g},n[e]=y):(y.id=d.id,y.object=d,y.geometry=h,y.material=m,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=f,y.group=g),e++,y}function l(d,h,m,x,f,g,y){y.reversedDepth===!0&&(f=-f);let S=o(d,h,m,x,f,g);m.transmission>0?i.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(d,h,m,x,f,g){let y=o(d,h,m,x,f,g);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,h){t.length>1&&t.sort(d||Qy),i.length>1&&i.sort(h||If),s.length>1&&s.sort(h||If)}function p(){for(let d=e,h=n.length;d<h;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function ev(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Lf,n.set(i,[a])):s>=r.length?(a=new Lf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function tv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new He};break;case"SpotLight":t={position:new N,direction:new N,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function nv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var iv=0;function sv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rv(n){let e=new tv,t=nv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new pt,a=new pt;function o(c){let u=0,p=0,d=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let h=0,m=0,x=0,f=0,g=0,y=0,S=0,M=0,C=0,T=0,_=0,w=0,B=0,L=0;c.sort(sv);for(let V=0,O=c.length;V<O;V++){let P=c[V],$=P.color,j=P.intensity,X=P.distance,re=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===fs?re=P.shadow.map.texture:re=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=$.r*j,p+=$.g*j,d+=$.b*j;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(P.sh.coefficients[Y],j);L++}else if(P.isSunLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[m]=se,i.sunShadowMap[m]=re;let Ee=ne.getViewportCount();for(let ze=0;ze<Ee;ze++)i.sunShadowMatrix[x+ze]=ne.getMatrix(ze),i.sunShadowCascade[x+ze]=ne._cascadeData[ze];x+=Ee,m++}i.sun[h]=Y,h++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,i.directionalShadow[f]=se,i.directionalShadowMap[f]=re,i.directionalShadowMatrix[f]=P.shadow.matrix,C++}i.directional[f]=Y,f++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy($).multiplyScalar(j),Y.distance=X,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[y]=Y;let ne=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,ne.updateMatrices(P),P.castShadow&&B++),i.spotLightMatrix[y]=ne.matrix,P.castShadow){let se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,i.spotShadow[y]=se,i.spotShadowMap[y]=re,_++}y++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy($).multiplyScalar(j),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=Y,S++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let ne=P.shadow,se=t.get(P);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,se.shadowCameraNear=ne.camera.near,se.shadowCameraFar=ne.camera.far,i.pointShadow[g]=se,i.pointShadowMap[g]=re,i.pointShadowMatrix[g]=P.shadow.matrix,T++}i.point[g]=Y,g++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(j),Y.groundColor.copy(P.groundColor).multiplyScalar(j),i.hemi[M]=Y,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=d;let F=i.hash;(F.sunLength!==h||F.directionalLength!==f||F.pointLength!==g||F.spotLength!==y||F.rectAreaLength!==S||F.hemiLength!==M||F.numSunShadows!==m||F.numDirectionalShadows!==C||F.numPointShadows!==T||F.numSpotShadows!==_||F.numSpotMaps!==w||F.numLightProbes!==L)&&(i.sun.length=h,i.directional.length=f,i.spot.length=y,i.rectArea.length=S,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-B,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=L,F.sunLength=h,F.directionalLength=f,F.pointLength=g,F.spotLength=y,F.rectAreaLength=S,F.hemiLength=M,F.numSunShadows=m,F.numDirectionalShadows=C,F.numPointShadows=T,F.numSpotShadows=_,F.numSpotMaps=w,F.numLightProbes=L,i.version=iv++)}function l(c,u){let p=0,d=0,h=0,m=0,x=0,f=0,g=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let C=i.sun[p];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),p++}else if(M.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(M.isSpotLight){let C=i.spot[m];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let C=i.rectArea[x];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let C=i.point[h];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),h++}else if(M.isHemisphereLight){let C=i.hemi[f];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:i}}function Df(n){let e=new rv(n),t=[],i=[],s=[];function r(p){u.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function av(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Df(n),e.set(s,[o])):r>=a.length?(o=new Df(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`,cv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],hv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Nf=new pt,ba=new N,Eh=new N;function uv(n,e,t){let i=new rs,s=new Ce,r=new Ce,a=new Ct,o=new Do,l=new No,c={},u=t.maxTextureSize,p={[ds]:mn,[mn]:ds,[xt]:xt},d=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let m=new Gt;m.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new q(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let g=this.type;this.render=function(T,_,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===Ed&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let B=n.getRenderTarget(),L=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Ps),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=g!==this.type;O&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach($=>$.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,$=T.length;P<$;P++){let j=T[P],X=j.shadow;if(X===void 0){Ne("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let re=X.getFrameExtents();s.multiply(re),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/re.x),s.x=r.x*re.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/re.y),s.y=r.y*re.y,X.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||O===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===xr){if(j.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new En(s.x,s.y,{format:fs,type:Qn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new ki(s.x,s.y,kn),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=Fi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Qt,X.map.depthTexture.magFilter=Qt}else j.isPointLight?(X.map=new Sa(s.x),X.map.depthTexture=new ia(s.x,Jn)):(X.map=new En(s.x,s.y),X.map.depthTexture=new ki(s.x,s.y,Jn)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=Fi,this.type===Rs?(X.map.depthTexture.compareFunction=Y?ch:lh,X.map.depthTexture.minFilter=fn,X.map.depthTexture.magFilter=fn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Qt,X.map.depthTexture.magFilter=Qt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ne=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,w);let se=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let Ee=0;Ee<ne;Ee++){let ze=X.getCamera(Ee);if(j.isPointLight){let K=X.camera,xe=X.matrix,Se=j.distance||K.far;Se!==K.far&&(K.far=Se,K.updateProjectionMatrix()),ba.setFromMatrixPosition(j.matrixWorld),K.position.copy(ba),Eh.copy(K.position),Eh.add(cv[Ee]),K.up.copy(hv[Ee]),K.lookAt(Eh),K.updateMatrixWorld(),xe.makeTranslation(-ba.x,-ba.y,-ba.z),Nf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Nf,K.coordinateSystem,K.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(X.map),n.clear());let K=X.getViewport(Ee);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),V.viewport(a)}i=X.getFrustum(Ee),M(_,w,ze,j,se,this.type)}X.isPointLightShadow!==!0&&this.type===xr&&y(X,w),X.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(B,L,F)};function y(T,_){let w=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new En(s.x,s.y,{format:fs,type:Qn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,w,d,x,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,w,h,x,null)}function S(T,_,w,B){let L=null,F=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)L=F;else if(L=w.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let V=L.uuid,O=_.uuid,P=c[V];P===void 0&&(P={},c[V]=P);let $=P[O];$===void 0&&($=L.clone(),P[O]=$,_.addEventListener("dispose",C)),L=$}if(L.visible=_.visible,L.wireframe=_.wireframe,B===xr?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:p[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,w.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let V=n.properties.get(L);V.light=w}return L}function M(T,_,w,B,L,F){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===xr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let P=e.update(T),$=T.material;if(Array.isArray($)){let j=P.groups;for(let X=0,re=j.length;X<re;X++){let Y=j[X],ne=$[Y.materialIndex];if(ne&&ne.visible){let se=S(T,ne,B,F);T.onBeforeShadow(n,T,_,w,P,se,Y),n.renderBufferDirect(w,null,P,se,T,Y),T.onAfterShadow(n,T,_,w,P,se,Y)}}}else if($.visible){let j=S(T,$,B,F);T.onBeforeShadow(n,T,_,w,P,j,null),n.renderBufferDirect(w,null,P,j,T,null),T.onAfterShadow(n,T,_,w,P,j,null)}}let O=T.children;for(let P=0,$=O.length;P<$;P++)M(O[P],_,w,B,L,F)}function C(T){T.target.removeEventListener("dispose",C);for(let w in c){let B=c[w],L=T.target.uuid;L in B&&(B[L].dispose(),delete B[L])}}}function dv(n,e){function t(){let I=!1,te=new Ct,J=null,de=new Ct(0,0,0,0);return{setMask:function(le){J!==le&&!I&&(n.colorMask(le,le,le,le),J=le)},setLocked:function(le){I=le},setClear:function(le,he,Re,Ze,oe){oe===!0&&(le*=Ze,he*=Ze,Re*=Ze),te.set(le,he,Re,Ze),de.equals(te)===!1&&(n.clearColor(le,he,Re,Ze),de.copy(te))},reset:function(){I=!1,J=null,de.set(-1,0,0,0)}}}function i(){let I=!1,te=!1,J=null,de=null,le=null;return{setReversed:function(he){if(te!==he){let Re=e.get("EXT_clip_control");he?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),te=he;let Ze=le;le=null,this.setClear(Ze)}},getReversed:function(){return te},setTest:function(he){he?ve(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(he){J!==he&&!I&&(n.depthMask(he),J=he)},setFunc:function(he){if(te&&(he=of[he]),de!==he){switch(he){case go:n.depthFunc(n.NEVER);break;case xo:n.depthFunc(n.ALWAYS);break;case _o:n.depthFunc(n.LESS);break;case rr:n.depthFunc(n.LEQUAL);break;case yo:n.depthFunc(n.EQUAL);break;case vo:n.depthFunc(n.GEQUAL);break;case bo:n.depthFunc(n.GREATER);break;case Mo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=he}},setLocked:function(he){I=he},setClear:function(he){le!==he&&(le=he,te&&(he=1-he),n.clearDepth(he))},reset:function(){I=!1,J=null,de=null,le=null,te=!1}}}function s(){let I=!1,te=null,J=null,de=null,le=null,he=null,Re=null,Ze=null,oe=null;return{setTest:function(Ie){I||(Ie?ve(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ie){te!==Ie&&!I&&(n.stencilMask(Ie),te=Ie)},setFunc:function(Ie,Xe,_e){(J!==Ie||de!==Xe||le!==_e)&&(n.stencilFunc(Ie,Xe,_e),J=Ie,de=Xe,le=_e)},setOp:function(Ie,Xe,_e){(he!==Ie||Re!==Xe||Ze!==_e)&&(n.stencilOp(Ie,Xe,_e),he=Ie,Re=Xe,Ze=_e)},setLocked:function(Ie){I=Ie},setClear:function(Ie){oe!==Ie&&(n.clearStencil(Ie),oe=Ie)},reset:function(){I=!1,te=null,J=null,de=null,le=null,he=null,Re=null,Ze=null,oe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},p={},d={},h=new WeakMap,m=[],x=null,f=!1,g=null,y=null,S=null,M=null,C=null,T=null,_=null,w=new He(0,0,0),B=0,L=!1,F=null,V=null,O=null,P=null,$=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,re=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=re>=1):Y.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=re>=2);let ne=null,se={},Ee=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),K=new Ct().fromArray(Ee),xe=new Ct().fromArray(ze);function Se(I,te,J,de){let le=new Uint8Array(4),he=n.createTexture();n.bindTexture(I,he),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<J;Re++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(te+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return he}let Le={};Le[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(rr),xn(!1),Rt(Vc),ve(n.CULL_FACE),en(Ps);function ve(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function qe(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Ut(I,te){return d[I]!==te?(n.bindFramebuffer(I,te),d[I]=te,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=te),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Fe(I,te){let J=m,de=!1;if(I){J=h.get(te),J===void 0&&(J=[],h.set(te,J));let le=I.textures;if(J.length!==le.length||J[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Re=le.length;he<Re;he++)J[he]=n.COLOR_ATTACHMENT0+he;J.length=le.length,de=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,de=!0);de&&n.drawBuffers(J)}function mt(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let bt={[Is]:n.FUNC_ADD,[Cd]:n.FUNC_SUBTRACT,[Rd]:n.FUNC_REVERSE_SUBTRACT};bt[Pd]=n.MIN,bt[Id]=n.MAX;let et={[Ld]:n.ZERO,[Dd]:n.ONE,[Nd]:n.SRC_COLOR,[$c]:n.SRC_ALPHA,[zd]:n.SRC_ALPHA_SATURATE,[Bd]:n.DST_COLOR,[Fd]:n.DST_ALPHA,[Ud]:n.ONE_MINUS_SRC_COLOR,[qc]:n.ONE_MINUS_SRC_ALPHA,[kd]:n.ONE_MINUS_DST_COLOR,[Od]:n.ONE_MINUS_DST_ALPHA,[Gd]:n.CONSTANT_COLOR,[Vd]:n.ONE_MINUS_CONSTANT_COLOR,[Hd]:n.CONSTANT_ALPHA,[Wd]:n.ONE_MINUS_CONSTANT_ALPHA};function en(I,te,J,de,le,he,Re,Ze,oe,Ie){if(I===Ps){f===!0&&(qe(n.BLEND),f=!1);return}if(f===!1&&(ve(n.BLEND),f=!0),I!==Ad){if(I!==g||Ie!==L){if((y!==Is||C!==Is)&&(n.blendEquation(n.FUNC_ADD),y=Is,C=Is),Ie)switch(I){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vt:n.blendFunc(n.ONE,n.ONE);break;case Hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Oe("WebGLState: Invalid blending: ",I);break}else switch(I){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vt:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hc:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",I);break}S=null,M=null,T=null,_=null,w.set(0,0,0),B=0,g=I,L=Ie}return}le=le||te,he=he||J,Re=Re||de,(te!==y||le!==C)&&(n.blendEquationSeparate(bt[te],bt[le]),y=te,C=le),(J!==S||de!==M||he!==T||Re!==_)&&(n.blendFuncSeparate(et[J],et[de],et[he],et[Re]),S=J,M=de,T=he,_=Re),(Ze.equals(w)===!1||oe!==B)&&(n.blendColor(Ze.r,Ze.g,Ze.b,oe),w.copy(Ze),B=oe),g=I,L=!1}function kt(I,te){I.side===xt?qe(n.CULL_FACE):ve(n.CULL_FACE);let J=I.side===mn;te&&(J=!J),xn(J),I.blending===_r&&I.transparent===!1?en(Ps):en(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let de=I.stencilWrite;o.setTest(de),de&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Yt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function xn(I){F!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),F=I)}function Rt(I){I!==wd?(ve(n.CULL_FACE),I!==V&&(I===Vc?n.cullFace(n.BACK):I===Td?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),V=I}function ui(I){I!==O&&(X&&n.lineWidth(I),O=I)}function Yt(I,te,J){I?(ve(n.POLYGON_OFFSET_FILL),(P!==te||$!==J)&&(P=te,$=J,a.getReversed()&&(te=-te,J=-J),n.polygonOffset(te,J))):qe(n.POLYGON_OFFSET_FILL)}function Ln(I){I?ve(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function Dn(I){I===void 0&&(I=n.TEXTURE0+j-1),ne!==I&&(n.activeTexture(I),ne=I)}function Nn(I,te,J){J===void 0&&(ne===null?J=n.TEXTURE0+j-1:J=ne);let de=se[J];de===void 0&&(de={type:void 0,texture:void 0},se[J]=de),(de.type!==I||de.texture!==te)&&(ne!==J&&(n.activeTexture(J),ne=J),n.bindTexture(I,te||Le[I]),de.type=I,de.texture=te)}function U(){let I=se[ne];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Un(){try{n.compressedTexImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Et(){try{n.compressedTexImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function At(){try{n.texSubImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function ge(){try{n.texSubImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function Ve(){try{n.texStorage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function A(){try{n.texStorage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function v(){try{n.texImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}}function H(){try{n.texImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}}function ae(I){return p[I]!==void 0?p[I]:n.getParameter(I)}function ie(I,te){p[I]!==te&&(n.pixelStorei(I,te),p[I]=te)}function ce(I){K.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function pe(I){xe.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),xe.copy(I))}function Q(I,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let de=J.get(I);de===void 0&&(de=n.getUniformBlockIndex(te,I.name),n.uniformBlockBinding(te,de,de),J.set(I,de))}function ee(I,te,J){let le=c.get(te).get(I);l[le]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,J),l[le]=J)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},ne=null,se={},d={},l={},h=new WeakMap,m=[],x=null,f=!1,g=null,y=null,S=null,M=null,C=null,T=null,_=null,w=new He(0,0,0),B=0,L=!1,F=null,V=null,O=null,P=null,$=null,K.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:qe,bindFramebuffer:Ut,drawBuffers:Fe,useProgram:mt,setBlending:en,setMaterial:kt,setFlipSided:xn,setCullFace:Rt,setLineWidth:ui,setPolygonOffset:Yt,setScissorTest:Ln,activeTexture:Dn,bindTexture:Nn,unbindTexture:U,compressedTexImage2D:Un,compressedTexImage3D:Et,texImage2D:v,texImage3D:H,pixelStorei:ie,getParameter:ae,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:Ve,texStorage3D:A,texSubImage2D:At,texSubImage3D:ge,compressedTexSubImage2D:zt,compressedTexSubImage3D:De,scissor:ce,viewport:pe,reset:ue}}function fv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,u=new WeakMap,p=new Set,d,h=new WeakMap,m=new Set,x=new FinalizationRegistry(A=>m.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return f?new OffscreenCanvas(A,v):qr("canvas")}function y(A,v,H){let ae=1,ie=Ve(A);if((ie.width>H||ie.height>H)&&(ae=H/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ce=Math.floor(ae*ie.width),pe=Math.floor(ae*ie.height);d===void 0&&(d=g(ce,pe));let Q=v?g(ce,pe):d;return Q.width=ce,Q.height=pe,Q.getContext("2d").drawImage(A,0,0,ce,pe),Ne("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ce+"x"+pe+")."),Q}else return"data"in A&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function S(A){return A.generateMipmaps}function M(A){n.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,v,H,ae,ie,ce=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pe;ae&&(pe=e.get("EXT_texture_norm16"),pe||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8),H===n.UNSIGNED_SHORT&&pe&&(Q=pe.R16_EXT),H===n.SHORT&&pe&&(Q=pe.R16_SNORM_EXT)),v===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),v===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8),H===n.UNSIGNED_SHORT&&pe&&(Q=pe.RG16_EXT),H===n.SHORT&&pe&&(Q=pe.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),v===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),v===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),v===n.RGB&&(H===n.UNSIGNED_SHORT&&pe&&(Q=pe.RGB16_EXT),H===n.SHORT&&pe&&(Q=pe.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),v===n.RGBA){let ee=ce?$r:it.getTransfer(ie);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=ee===ft?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&pe&&(Q=pe.RGBA16_EXT),H===n.SHORT&&pe&&(Q=pe.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(A,v){let H;return A?v===null||v===Jn||v===Ds?H=n.DEPTH24_STENCIL8:v===kn?H=n.DEPTH32F_STENCIL8:v===vr&&(H=n.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Jn||v===Ds?H=n.DEPTH_COMPONENT24:v===kn?H=n.DEPTH_COMPONENT32F:v===vr&&(H=n.DEPTH_COMPONENT16),H}function w(A,v){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==Qt&&A.minFilter!==fn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function B(A){let v=new WeakRef(A);i.get(A).__ref=v,m.add(v),x.register(A,v,v)}function L(A){let v=i.get(A).__ref;v!==void 0&&(m.delete(v),x.unregister(v))}function F(A){O(A.target)}function V(A){P(A.target)}function O(A){A.removeEventListener("dispose",F),L(A),j(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&p.delete(A)}function P(A){A.removeEventListener("dispose",V),L(A),re(A)}function $(){for(let A of m){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):O(v))}m.clear(),p.clear()}function j(A){let v=i.get(A);if(v.__webglInit===void 0)return;let H=A.source,ae=h.get(H);if(ae){let ie=ae[v.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&X(A),Object.keys(ae).length===0&&h.delete(H)}i.remove(A)}function X(A){let v=i.get(A);n.deleteTexture(v.__webglTexture);let H=A.source,ae=h.get(H);delete ae[v.__cacheKey],a.memory.textures--}function re(A){let v=i.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&O(H),A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(v.__webglFramebuffer[ie]))for(let ce=0;ce<v.__webglFramebuffer[ie].length;ce++)n.deleteFramebuffer(v.__webglFramebuffer[ie][ce]);else n.deleteFramebuffer(v.__webglFramebuffer[ie]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ie])}else{if(Array.isArray(v.__webglFramebuffer))for(let ie=0;ie<v.__webglFramebuffer.length;ie++)n.deleteFramebuffer(v.__webglFramebuffer[ie]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ie=0;ie<v.__webglColorRenderbuffer.length;ie++)v.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ie]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ae=A.textures;for(let ie=0,ce=ae.length;ie<ce;ie++){let pe=i.get(ae[ie]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(ae[ie])}i.remove(A)}let Y=0;function ne(){Y=0}function se(){return Y}function Ee(A){Y=A}function ze(){let A=Y;return A>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function K(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function xe(A,v){let H=i.get(A);if(A.isVideoTexture&&zt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let ae=A.image;if(ae===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(H,A,v);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+v)}function Se(A,v){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){kt(H,A,v);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+v)}function Le(A,v){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){kt(H,A,v);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+v)}function ve(A,v){let H=i.get(A);if(A.version>0&&H.__version!==A.version){xn(H,A,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+v)}let qe={[So]:n.REPEAT,[fi]:n.CLAMP_TO_EDGE,[wo]:n.MIRRORED_REPEAT},Ut={[Qt]:n.NEAREST,[Xd]:n.NEAREST_MIPMAP_NEAREST,[pa]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[jo]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},Fe={[Kd]:n.NEVER,[hh]:n.ALWAYS,[Jd]:n.LESS,[lh]:n.LEQUAL,[Qd]:n.EQUAL,[ch]:n.GEQUAL,[ef]:n.GREATER,[tf]:n.NOTEQUAL};function mt(A,v){if(v.type===kn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===fn||v.magFilter===jo||v.magFilter===pa||v.magFilter===Gi||v.minFilter===fn||v.minFilter===jo||v.minFilter===pa||v.minFilter===Gi)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,qe[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,qe[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,qe[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Ut[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Ut[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Fe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Qt||v.minFilter!==pa&&v.minFilter!==Gi||v.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function bt(A,v){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",F),B(v));let ae=v.source,ie=h.get(ae);ie===void 0&&(ie={},h.set(ae,ie));let ce=K(v);if(ce!==A.__cacheKey){ie[ce]===void 0&&(ie[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ie[ce].usedTimes++;let pe=ie[A.__cacheKey];pe!==void 0&&(ie[A.__cacheKey].usedTimes--,pe.usedTimes===0&&X(v)),A.__cacheKey=ce,A.__webglTexture=ie[ce].texture}return H}function et(A,v,H){return Math.floor(Math.floor(A/H)/v)}function en(A,v,H,ae){let ce=A.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,H,ae,v.data);else{ce.sort((I,te)=>I.start-te.start);let pe=0;for(let I=1;I<ce.length;I++){let te=ce[pe],J=ce[I],de=te.start+te.count,le=et(J.start,v.width,4),he=et(te.start,v.width,4);J.start<=de+1&&le===he&&et(J.start+J.count-1,v.width,4)===le?te.count=Math.max(te.count,J.start+J.count-te.start):(++pe,ce[pe]=J)}ce.length=pe+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let I=0,te=ce.length;I<te;I++){let J=ce[I],de=Math.floor(J.start/4),le=Math.ceil(J.count/4),he=de%v.width,Re=Math.floor(de/v.width),Ze=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,he,Re,Ze,oe,H,ae,v.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function kt(A,v,H){let ae=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=n.TEXTURE_3D);let ie=bt(A,v),ce=v.source;t.bindTexture(ae,A.__webglTexture,n.TEXTURE0+H);let pe=i.get(ce);if(ce.version!==pe.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let oe=it.getPrimaries(it.workingColorSpace),Ie=v.colorSpace===Hi?null:it.getPrimaries(v.colorSpace),Xe=v.colorSpace===Hi||oe===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let ee=y(v.image,!1,s.maxTextureSize);ee=De(v,ee);let ue=r.convert(v.format,v.colorSpace),I=r.convert(v.type),te=T(v.internalFormat,ue,I,v.normalized,v.colorSpace,v.isVideoTexture);mt(ae,v);let J,de=v.mipmaps,le=v.isVideoTexture!==!0,he=pe.__version===void 0||ie===!0,Re=ce.dataReady,Ze=w(v,ee);if(v.isDepthTexture)te=_(v.format===Vi,v.type),he&&(le?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,ue,I,null));else if(v.isDataTexture)if(de.length>0){le&&he&&t.texStorage2D(n.TEXTURE_2D,Ze,te,de[0].width,de[0].height);for(let oe=0,Ie=de.length;oe<Ie;oe++)J=de[oe],le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,I,J.data):t.texImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,ue,I,J.data);v.generateMipmaps=!1}else le?(he&&t.texStorage2D(n.TEXTURE_2D,Ze,te,ee.width,ee.height),Re&&en(v,ee,ue,I)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,ue,I,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){le&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,te,de[0].width,de[0].height,ee.depth);for(let oe=0,Ie=de.length;oe<Ie;oe++)if(J=de[oe],v.format!==ei)if(ue!==null)if(le){if(Re)if(v.layerUpdates.size>0){let Xe=yh(J.width,J.height,v.format,v.type);for(let _e of v.layerUpdates){let gt=J.data.subarray(_e*Xe/J.data.BYTES_PER_ELEMENT,(_e+1)*Xe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,_e,J.width,J.height,1,ue,gt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,ue,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,te,J.width,J.height,ee.depth,0,J.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,ue,I,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,te,J.width,J.height,ee.depth,0,ue,I,J.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{le&&he&&t.texStorage2D(n.TEXTURE_2D,Ze,te,de[0].width,de[0].height);for(let oe=0,Ie=de.length;oe<Ie;oe++)J=de[oe],v.format!==ei?ue!==null?le?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,J.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,J.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,I,J.data):t.texImage2D(n.TEXTURE_2D,oe,te,J.width,J.height,0,ue,I,J.data)}else if(v.isDataArrayTexture)if(le){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,te,ee.width,ee.height,ee.depth),Re)if(v.layerUpdates.size>0){let oe=yh(ee.width,ee.height,v.format,v.type);for(let Ie of v.layerUpdates){let Xe=ee.data.subarray(Ie*oe/ee.data.BYTES_PER_ELEMENT,(Ie+1)*oe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,ee.width,ee.height,1,ue,I,Xe)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,I,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,ue,I,ee.data);else if(v.isData3DTexture)le?(he&&t.texStorage3D(n.TEXTURE_3D,Ze,te,ee.width,ee.height,ee.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,I,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,ue,I,ee.data);else if(v.isFramebufferTexture){if(he)if(le)t.texStorage2D(n.TEXTURE_2D,Ze,te,ee.width,ee.height);else{let oe=ee.width,Ie=ee.height;for(let Xe=0;Xe<Ze;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,te,oe,Ie,0,ue,I,null),oe>>=1,Ie>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),ee.parentNode!==oe){oe.appendChild(ee),p.add(v),oe.onpaint=Ie=>{let Xe=Ie.changedElements;for(let _e of p)Xe.includes(_e.image)&&(_e.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let Xe=n.RGBA,_e=n.RGBA,gt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,_e,gt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(le&&he){let oe=Ve(de[0]);t.texStorage2D(n.TEXTURE_2D,Ze,te,oe.width,oe.height)}for(let oe=0,Ie=de.length;oe<Ie;oe++)J=de[oe],le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue,I,J):t.texImage2D(n.TEXTURE_2D,oe,te,ue,I,J);v.generateMipmaps=!1}else if(le){if(he){let oe=Ve(ee);t.texStorage2D(n.TEXTURE_2D,Ze,te,oe.width,oe.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,I,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,ue,I,ee);S(v)&&v.mipmapsAutoUpdate===!0&&M(ae),pe.__version=ce.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function xn(A,v,H){if(v.image.length!==6)return;let ae=bt(A,v),ie=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);let ce=i.get(ie);if(ie.version!==ce.__version||ae===!0){t.activeTexture(n.TEXTURE0+H);let pe=it.getPrimaries(it.workingColorSpace),Q=v.colorSpace===Hi?null:it.getPrimaries(v.colorSpace),ee=v.colorSpace===Hi||pe===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ue=v.isCompressedTexture||v.image[0].isCompressedTexture,I=v.image[0]&&v.image[0].isDataTexture,te=[];for(let _e=0;_e<6;_e++)!ue&&!I?te[_e]=y(v.image[_e],!0,s.maxCubemapSize):te[_e]=I?v.image[_e].image:v.image[_e],te[_e]=De(v,te[_e]);let J=te[0],de=r.convert(v.format,v.colorSpace),le=r.convert(v.type),he=T(v.internalFormat,de,le,v.normalized,v.colorSpace),Re=v.isVideoTexture!==!0,Ze=ce.__version===void 0||ae===!0,oe=ie.dataReady,Ie=w(v,J);mt(n.TEXTURE_CUBE_MAP,v);let Xe;if(v.isDepthTexture){if(he=_(v.format===Vi,v.type),Ze)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,J.width,J.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,J.width,J.height,0,de,le,null)}else if(ue){Re&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,he,J.width,J.height);for(let _e=0;_e<6;_e++){Xe=te[_e].mipmaps;for(let gt=0;gt<Xe.length;gt++){let Zt=Xe[gt];v.format!==ei?de!==null?Re?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt,0,0,Zt.width,Zt.height,de,Zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt,he,Zt.width,Zt.height,0,Zt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt,0,0,Zt.width,Zt.height,de,le,Zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt,he,Zt.width,Zt.height,0,de,le,Zt.data)}}}else{if(Xe=v.mipmaps,Re&&Ze){Xe.length>0&&Ie++;let _e=Ve(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,he,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(I){Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,te[_e].width,te[_e].height,de,le,te[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,te[_e].width,te[_e].height,0,de,le,te[_e].data);for(let gt=0;gt<Xe.length;gt++){let ji=Xe[gt].image[_e].image;Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt+1,0,0,ji.width,ji.height,de,le,ji.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt+1,he,ji.width,ji.height,0,de,le,ji.data)}}else{Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,de,le,te[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,de,le,te[_e]);for(let gt=0;gt<Xe.length;gt++){let Zt=Xe[gt];Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt+1,0,0,de,le,Zt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,gt+1,he,de,le,Zt.image[_e])}}}S(v)&&v.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ce.__version=ie.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Rt(A,v,H,ae,ie,ce){let pe=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),ee=T(H.internalFormat,pe,Q,H.normalized,H.colorSpace),ue=i.get(v),I=i.get(H);if(I.__renderTarget=v,!ue.__hasExternalTextures){let te=Math.max(1,v.width>>ce),J=Math.max(1,v.height>>ce);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ce,ee,te,J,v.depth,0,pe,Q,null):t.texImage2D(ie,ce,ee,te,J,0,pe,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ie,I.__webglTexture,0,At(v)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ie,I.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ui(A,v,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){let ae=v.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,ce=_(v.stencilBuffer,ie),pe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(v),ce,v.width,v.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(v),ce,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ce,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,A)}else{let ae=v.textures;for(let ie=0;ie<ae.length;ie++){let ce=ae[ie],pe=r.convert(ce.format,ce.colorSpace),Q=r.convert(ce.type),ee=T(ce.internalFormat,pe,Q,ce.normalized,ce.colorSpace);ge(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(v),ee,v.width,v.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(v),ee,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ee,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(A,v,H){let ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(v.depthTexture);ie.__renderTarget=v;let ce=ae?v.depthTexture.image[0]:v.depthTexture.image;(!ie.__webglTexture||ce.width!==v.width||ce.height!==v.height)&&(ce.width=v.width,ce.height=v.height,v.depthTexture.needsUpdate=!0),ae?ve(v.depthTexture,0):xe(v.depthTexture,0);let pe=ie.__webglTexture,Q=At(v),ee=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,ue=v.depthTexture.format===Vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Fi)ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ee,pe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ee,pe,0);else if(v.depthTexture.format===Vi)ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ee,pe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ee,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ln(A){let v=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let ae=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let ie=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),v.__depthDisposeCallback=ie}v.__boundDepthTexture=ae}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(H)for(let ae=0;ae<6;ae++)Yt(v.__webglFramebuffer[ae],A,ae);else A.texture.mipmaps.length>0?Yt(v.__webglFramebuffer[0],A,0):Yt(v.__webglFramebuffer,A,0);else if(H){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=n.createRenderbuffer(),ui(v.__webglDepthbuffer[ae],A,!1);else{let ie=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=v.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ce)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ui(v.__webglDepthbuffer,A,!1);else{let ie=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Dn(A,v,H){let ae=i.get(A);v!==void 0&&Rt(ae.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ln(A)}function Nn(A){let v=A.texture,H=i.get(A),ae=i.get(v);A.addEventListener("dispose",V),B(A);let ie=A.textures,ce=A.isWebGLCubeRenderTarget===!0,pe=ie.length>1;if(pe||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=v.version,a.memory.textures++),ce){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let ee=0;ee<v.mipmaps.length;ee++)H.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else H.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(v.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)H.__webglFramebuffer[Q]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(pe)for(let Q=0,ee=ie.length;Q<ee;Q++){let ue=i.get(ie[Q]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ge(A)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];H.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let ue=r.convert(ee.format,ee.colorSpace),I=r.convert(ee.type),te=T(ee.internalFormat,ue,I,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),J=At(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,te,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ui(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),mt(n.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)Rt(H.__webglFramebuffer[Q][ee],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else Rt(H.__webglFramebuffer[Q],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(v)?M(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Q=0,ee=ie.length;Q<ee;Q++){let ue=ie[Q],I=i.get(ue),te=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(te=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,I.__webglTexture),mt(te,ue),Rt(H.__webglFramebuffer,A,ue,n.COLOR_ATTACHMENT0+Q,te,0),S(ue)&&M(te)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,ae.__webglTexture),mt(Q,v),v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)Rt(H.__webglFramebuffer[ee],A,v,n.COLOR_ATTACHMENT0,Q,ee);else Rt(H.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,Q,0);S(v)?M(Q):v.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Ln(A)}function U(A){let v=A.textures;for(let H=0,ae=v.length;H<ae;H++){let ie=v[H];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let ce=C(A),pe=i.get(ie).__webglTexture;t.bindTexture(ce,pe),M(ce),t.unbindTexture()}}}let Un=[];function Et(A){if(A.samples>0){if(ge(A)===!1){let v=A.textures,H=A.width,ae=A.height,ie=n.COLOR_BUFFER_BIT,ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(A),Q=v.length>1;if(Q)for(let ue=0;ue<v.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<v.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let I=i.get(v[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,H,ae,0,0,H,ae,ie,n.NEAREST),l===!0&&(Un.length=0,Un.push(n.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Un.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Un))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ue=0;ue<v.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let I=i.get(v[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function At(A){return Math.min(s.maxSamples,A.samples)}function ge(A){let v=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function zt(A){let v=a.render.frame;u.get(A)!==v&&(u.set(A,v),A.update())}function De(A,v){let H=A.colorSpace,ae=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Wr&&H!==Hi&&(it.getTransfer(H)===ft?(ae!==ei||ie!==_n)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",H)),v}function Ve(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=ne,this.getTextureUnits=se,this.setTextureUnits=Ee,this.setTexture2D=xe,this.setTexture2DArray=Se,this.setTexture3D=Le,this.setTextureCube=ve,this.rebindTextures=Dn,this.setupRenderTarget=Nn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Ln,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=ge,this.dispose=$}function pv(n,e){function t(i,s=Hi){let r,a=it.getTransfer(s);if(i===_n)return n.UNSIGNED_BYTE;if(i===Jo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nh)return n.BYTE;if(i===ih)return n.SHORT;if(i===vr)return n.UNSIGNED_SHORT;if(i===Ko)return n.INT;if(i===Jn)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===Qn)return n.HALF_FLOAT;if(i===ah)return n.ALPHA;if(i===oh)return n.RGB;if(i===ei)return n.RGBA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===Vi)return n.DEPTH_STENCIL;if(i===el)return n.RED;if(i===tl)return n.RED_INTEGER;if(i===fs)return n.RG;if(i===nl)return n.RG_INTEGER;if(i===il)return n.RGBA_INTEGER;if(i===ma||i===ga||i===xa||i===_a)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sl||i===rl||i===al||i===ol)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ll||i===cl||i===hl||i===ul||i===dl||i===ya||i===fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ll||i===cl)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ul)return r.COMPRESSED_R11_EAC;if(i===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ya)return r.COMPRESSED_RG11_EAC;if(i===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pl||i===ml||i===gl||i===xl||i===_l||i===yl||i===vl||i===bl||i===Ml||i===Sl||i===wl||i===Tl||i===El||i===Al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===El)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Al)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cl||i===Rl||i===Pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Cl)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Il||i===Ll||i===va||i===Dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xi({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends jn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,d=null,h=null,m=null,x=typeof XRWebGLBinding<"u",f=new Dh,g={},y=t.getContextAttributes(),S=null,M=null,C=[],T=[],_=new Ce,w=null,B=null,L=new dn;L.viewport=new Ct;let F=new dn;F.viewport=new Ct;let V=[L,F],O=new qo,P=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let xe=C[K];return xe===void 0&&(xe=new ur,C[K]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(K){let xe=C[K];return xe===void 0&&(xe=new ur,C[K]=xe),xe.getGripSpace()},this.getHand=function(K){let xe=C[K];return xe===void 0&&(xe=new ur,C[K]=xe),xe.getHandSpace()};function j(K){let xe=T.indexOf(K.inputSource);if(xe===-1)return;let Se=C[xe];Se!==void 0&&(Se.update(K.inputSource,K.frame,c||a),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",re);for(let K=0;K<C.length;K++){let xe=T[K];xe!==null&&(T[K]=null,C[K].disconnect(xe))}P=null,$=null,f.reset();for(let K in g)delete g[K];if(e.setRenderTarget(S),h=null,d=null,p=null,s=null,M=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),B!==null){let K=B.camera;K.fov=B.fov,K.zoom=B.zoom,K.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",X),s.addEventListener("inputsourceschange",re),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Le=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=y.stencil?Vi:Fi,Le=y.stencil?Ds:Jn);let qe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new En(d.textureWidth,d.textureHeight,{format:ei,type:_n,depthTexture:new ki(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new En(h.framebufferWidth,h.framebufferHeight,{format:ei,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function re(K){for(let xe=0;xe<K.removed.length;xe++){let Se=K.removed[xe],Le=T.indexOf(Se);Le>=0&&(T[Le]=null,C[Le].disconnect(Se))}for(let xe=0;xe<K.added.length;xe++){let Se=K.added[xe],Le=T.indexOf(Se);if(Le===-1){for(let qe=0;qe<C.length;qe++)if(qe>=T.length){T.push(Se),Le=qe;break}else if(T[qe]===null){T[qe]=Se,Le=qe;break}if(Le===-1)break}let ve=C[Le];ve&&ve.connect(Se)}}function Y(K,xe){xe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(xe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let xe=K.near,Se=K.far;f.texture!==null&&(f.depthNear>0&&(xe=f.depthNear),f.depthFar>0&&(Se=f.depthFar)),O.near=F.near=L.near=xe,O.far=F.far=L.far=Se,(P!==O.near||$!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,$=O.far),O.layers.mask=K.layers.mask|6,L.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;let Le=K.parent,ve=O.cameras;Y(O,Le);for(let qe=0;qe<ve.length;qe++)Y(ve[qe],Le);O.projectionMatrix.copy(L.projectionMatrix),O.projectionMatrixInverse.copy(L.projectionMatrixInverse),B===null&&K.isPerspectiveCamera&&(B={camera:K,fov:K.fov,zoom:K.zoom}),ne(K,O,Le)};function ne(K,xe,Se){Se===null?K.matrix.copy(xe.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(xe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(xe.projectionMatrix),K.projectionMatrixInverse.copy(xe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=lr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(K){return g[K]};let se=null;function Ee(K,xe){if(u=xe.getViewerPose(c||a),m=xe,u!==null){let Se=u.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let Le=!1;Se.length!==O.cameras.length&&(O.cameras.length=0,Le=!0);for(let Fe=0;Fe<Se.length;Fe++){let mt=Se[Fe],bt=null;if(h!==null)bt=h.getViewport(mt);else{let en=p.getViewSubImage(d,mt);bt=en.viewport,Fe===0&&(e.setRenderTargetTextures(M,en.colorTexture,en.depthStencilTexture),e.setRenderTarget(M))}let et=V[Fe];et===void 0&&(et=new dn,et.layers.enable(Fe),et.viewport=new Ct,V[Fe]=et),et.matrix.fromArray(mt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(mt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(bt.x,bt.y,bt.width,bt.height),Fe===0&&(O.matrix.copy(et.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Le===!0&&O.cameras.push(et)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=i.getBinding();let Fe=p.getDepthInformation(Se[0]);Fe&&Fe.isValid&&Fe.texture&&f.init(Fe,s.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),p=i.getBinding();for(let Fe=0;Fe<Se.length;Fe++){let mt=Se[Fe].camera;if(mt){let bt=g[mt];bt||(bt=new sa,g[mt]=bt);let et=p.getCameraImage(mt);bt.sourceTexture=et}}}}for(let Se=0;Se<C.length;Se++){let Le=T[Se],ve=C[Se];Le!==null&&ve!==void 0&&ve.update(Le,xe,c||a)}se&&se(K,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),m=null}let ze=new Uf;ze.setAnimationLoop(Ee),this.setAnimationLoop=function(K){se=K},this.dispose=function(){}}},xv=new pt,$f=new Ge;$f.set(-1,0,0,0,1,0,0,0,1);function _v(n,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function i(f,g){g.color.getRGB(f.fogColor.value,gh(n)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,y,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),p(f,g)):g.isMeshPhongMaterial?(r(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),d(f,g),g.isMeshPhysicalMaterial&&h(f,g,M)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),x(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,y,S):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===mn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===mn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let y=e.get(g),S=y.envMap,M=y.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply($f),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,y,S){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*y,f.scale.value=S*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function p(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function d(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function h(f,g,y){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function x(f,g){let y=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yv(n,e,t,i){let s={},r={};function a(y,S){let M=S.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,S){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",f));let C=S.program;i.updateUBOMapping(y,C);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let S=n.createBuffer(),M=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,C),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],M=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,_=M.length;T<_;T++){let w=M[T];if(Array.isArray(w))for(let B=0,L=w.length;B<L;B++)u(w[B],T,B,C);else u(w,T,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,S,M,C){if(d(y,S,M,C)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let B=0;B<_.length;B++){let L=_[B],F=x(L,!0);p(L,y.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function p(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function d(y,S,M,C){let T=y.value,_=S+"_"+M;if(Array.isArray(T)){C[_]===void 0&&(C[_]=[]);let w=C[_],B=!1;for(let L=0;L<T.length;L++)h(T[L],w,L)===!0&&(B=!0);return B}return h(T,C,_)}function h(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let C=S[M];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function m(y){let S=y.uniforms,M=0,C=16;for(let _=0,w=S.length;_<w;_++){let B=Array.isArray(S[_])?S[_]:[S[_]];for(let L=0,F=B.length;L<F;L++){let V=B[L],O=Array.isArray(V.value)?V.value:[V.value],P=Array.isArray(S[_])||Array.isArray(V.value),$=M;for(let X=0,re=O.length;X<re;X++){let Y=O[X],ne=x(Y,P),se=M%C,Ee=se%ne.boundary,ze=se+Ee;M+=Ee,ze!==0&&C-ze<ne.storage&&(M+=C-ze),X===0&&($=M),M+=ne.storage}let j=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new j((M-$)/Float32Array.BYTES_PER_ELEMENT),V.__offset=$}}let T=M%C;return T>0&&(M+=C-T),y.__size=M,y.__cache={},this}function x(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(y){let S=y.target;S.removeEventListener("dispose",f),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function bv(){return yi===null&&(yi=new Jr(vv,16,16,fs,Qn),yi.name="DFG_LUT",yi.minFilter=fn,yi.magFilter=fn,yi.wrapS=fi,yi.wrapT=fi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Bl=class{constructor(e={}){let{canvas:t=sf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=_n}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=h,f=new Set([il,nl,tl]),g=new Set([_n,Jn,vr,Ds,Jo,Qo]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},C=null,T=null,_=[],w=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,F=!1,V=null,O=null,P=null,$=null;this._outputColorSpace=Jt;let j=0,X=0,re=null,Y=-1,ne=null,se=new Ct,Ee=new Ct,ze=null,K=new He(0),xe=0,Se=t.width,Le=t.height,ve=1,qe=null,Ut=null,Fe=new Ct(0,0,Se,Le),mt=new Ct(0,0,Se,Le),bt=!1,et=new rs,en=new Ro,kt=!1,xn=!1,Rt=new pt,ui=new N,Yt=new Ct,Ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dn=!1;function Nn(){return re===null?ve:1}let U=i;function Un(b,D){return t.getContext(b,D)}let Et,At,ge,zt,De,Ve,A,v,H,ae,ie,ce,pe,Q,ee,ue,I,te,J,de,le,he,Re;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),U===null){let D="webgl2";if(U=Un(D,b),U===null)throw Un(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(b){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Oe("WebGLRenderer: "+b.message),b}function Ze(){Et=new L_(U),Et.init(),le=new pv(U,Et),At=new b_(U,Et,e,le),ge=new dv(U,Et),At.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),O=U.createFramebuffer(),P=U.createFramebuffer(),$=U.createFramebuffer(),zt=new U_(U),De=new Jy,Ve=new fv(U,Et,ge,De,At,le,zt),A=new I_(L),v=new Og(U),he=new y_(U,v),H=new D_(U,v,zt,he),ae=new O_(U,H,v,he,zt),te=new F_(U,At,Ve),ee=new M_(De),ie=new Ky(L,A,Et,At,he,ee),ce=new _v(L,De),pe=new ev,Q=new av(Et),I=new __(L,A,ge,ae,m,l),ue=new uv(L,ae,At),Re=new yv(U,zt,At,ge),J=new v_(U,Et,zt),de=new N_(U,Et,zt),zt.programs=ie.programs,L.capabilities=At,L.extensions=Et,L.properties=De,L.renderLists=pe,L.shadowMap=ue,L.state=ge,L.info=zt}x!==_n&&(B=new k_(x,t.width,t.height,o,s,r));let oe=new Nh(L,U);this.xr=oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=Et.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Et.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(b){b!==void 0&&(ve=b,this.setSize(Se,Le,!1))},this.getSize=function(b){return b.set(Se,Le)},this.setSize=function(b,D,Z=!0){if(oe.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=b,Le=D,t.width=Math.floor(b*ve),t.height=Math.floor(D*ve),Z===!0&&(t.style.width=b+"px",t.style.height=D+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(Se*ve,Le*ve).floor()},this.setDrawingBufferSize=function(b,D,Z){Se=b,Le=D,ve=Z,t.width=Math.floor(b*Z),t.height=Math.floor(D*Z),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(x===_n){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(se)},this.getViewport=function(b){return b.copy(Fe)},this.setViewport=function(b,D,Z,G){b.isVector4?Fe.set(b.x,b.y,b.z,b.w):Fe.set(b,D,Z,G),ge.viewport(se.copy(Fe).multiplyScalar(Nn()).round())},this.getScissor=function(b){return b.copy(mt)},this.setScissor=function(b,D,Z,G){b.isVector4?mt.set(b.x,b.y,b.z,b.w):mt.set(b,D,Z,G),ge.scissor(Ee.copy(mt).multiplyScalar(Nn()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(b){ge.setScissorTest(bt=b)},this.setOpaqueSort=function(b){qe=b},this.setTransparentSort=function(b){Ut=b},this.getClearColor=function(b){return b.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,Z=!0){let G=0;if(b){let W=!1;if(re!==null){let me=re.texture.format;W=f.has(me)}if(W){let me=re.texture.type,Me=g.has(me),fe=I.getClearColor(),be=I.getClearAlpha(),Ae=fe.r,$e=fe.g,tt=fe.b;Me?(y[0]=Ae,y[1]=$e,y[2]=tt,y[3]=be,U.clearBufferuiv(U.COLOR,0,y)):(S[0]=Ae,S[1]=$e,S[2]=tt,S[3]=be,U.clearBufferiv(U.COLOR,0,S))}else G|=U.COLOR_BUFFER_BIT}D&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),V=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),I.dispose(),pe.dispose(),Q.dispose(),Ve.dispose(),De.dispose(),A.dispose(),ae.dispose(),H.dispose(),he.dispose(),Re.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Fu),oe.removeEventListener("sessionend",Ou),bs.stop()};function Ie(b){b.preventDefault(),dh("WebGLRenderer: Context Lost."),F=!0}function Xe(){dh("WebGLRenderer: Context Restored."),F=!1;let b=zt.autoReset,D=ue.enabled,Z=ue.autoUpdate,G=ue.needsUpdate,W=ue.type;Ze(),zt.autoReset=b,ue.enabled=D,ue.autoUpdate=Z,ue.needsUpdate=G,ue.type=W}function _e(b){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function gt(b){let D=b.target;D.removeEventListener("dispose",gt),Zt(D)}function Zt(b){ji(b),De.remove(b)}function ji(b){let D=De.get(b).programs;D!==void 0&&(D.forEach(function(Z){ie.releaseProgram(Z)}),b.isShaderMaterial&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,Z,G,W,me){D===null&&(D=Ln);let Me=W.isMesh&&W.matrixWorld.determinantAffine()<0,fe=Om(b,D,Z,G,W);ge.setMaterial(G,Me);let be=Z.index,Ae=1;if(G.wireframe===!0){if(be=H.getWireframeAttribute(Z),be===void 0)return;Ae=2}let $e=Z.drawRange,tt=Z.attributes.position,we=$e.start*Ae,nt=($e.start+$e.count)*Ae;me!==null&&(we=Math.max(we,me.start*Ae),nt=Math.min(nt,(me.start+me.count)*Ae)),be!==null?(we=Math.max(we,0),nt=Math.min(nt,be.count)):tt!=null&&(we=Math.max(we,0),nt=Math.min(nt,tt.count));let Ft=nt-we;if(Ft<0||Ft===1/0)return;he.setup(W,G,fe,Z,be);let St,Mt=J;if(be!==null&&(St=v.get(be),Mt=de,Mt.setIndex(St)),W.isMesh)G.wireframe===!0?(ge.setLineWidth(G.wireframeLinewidth*Nn()),Mt.setMode(U.LINES)):Mt.setMode(U.TRIANGLES);else if(W.isLine){let sn=G.linewidth;sn===void 0&&(sn=1),ge.setLineWidth(sn*Nn()),W.isLineSegments?Mt.setMode(U.LINES):W.isLineLoop?Mt.setMode(U.LINE_LOOP):Mt.setMode(U.LINE_STRIP)}else W.isPoints?Mt.setMode(U.POINTS):W.isSprite&&Mt.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let sn=W._multiDrawStarts,Te=W._multiDrawCounts,hn=W._multiDrawCount,ut=be?v.get(be).bytesPerElement:1,Ms=De.get(G).currentProgram.getUniforms();for(let rn=0;rn<hn;rn++)Ms.setValue(U,"_gl_DrawID",rn),Mt.render(sn[rn]/ut,Te[rn])}else if(W.isInstancedMesh)Mt.renderInstances(we,Ft,W.count);else if(Z.isInstancedBufferGeometry){let sn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Te=Math.min(Z.instanceCount,sn);Mt.renderInstances(we,Ft,Te)}else Mt.render(we,Ft)};function Uu(b,D,Z,G){V!==null&&b.isNodeMaterial&&V.setObject(G,b),kt===!0&&ee.setState(b,Z,!1),b.transparent===!0&&b.side===xt&&b.forceSinglePass===!1?(b.side=mn,b.needsUpdate=!0,Lr(b,D,G),b.side=ds,b.needsUpdate=!0,Lr(b,D,G),b.side=xt):Lr(b,D,G)}this.compile=function(b,D,Z=null){Z===null&&(Z=b),V!==null&&V.renderStart(b,D,Z),T=Q.get(Z),T.init(D),w.push(T),Z.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),b!==Z&&b.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),xn=this.localClippingEnabled,kt=ee.init(this.clippingPlanes,xn),kt===!0&&ee.setGlobalState(this.clippingPlanes,D),V!==null&&ue.render(T.state.shadowsArray,Z,D);let G=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let me=W.material;if(me)if(Array.isArray(me))for(let Me=0;Me<me.length;Me++){let fe=me[Me];Uu(fe,Z,D,W),G.add(fe)}else Uu(me,Z,D,W),G.add(me)}),T=w.pop(),V!==null&&V.renderEnd(),G},this.compileAsync=function(b,D,Z=null){let G=this.compile(b,D,Z);return new Promise(W=>{function me(){if(G.forEach(function(Me){let be=De.get(Me).currentProgram;(be===void 0||be.isReady())&&G.delete(Me)}),G.size===0){W(b);return}setTimeout(me,10)}Et.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let hc=null;function Um(b){hc&&hc(b)}function Fu(){bs.stop()}function Ou(){bs.start()}let bs=new Uf;bs.setAnimationLoop(Um),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(b){hc=b,oe.setAnimationLoop(b),b===null?bs.stop():bs.start()},oe.addEventListener("sessionstart",Fu),oe.addEventListener("sessionend",Ou),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;V!==null&&V.renderStart(b,D);let Z=oe.enabled===!0&&oe.isPresenting===!0,G=B!==null&&(re===null||Z)&&B.begin(L,re);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(D),D=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(L,b,D,re),T=Q.get(b,w.length),T.init(D),T.state.textureUnits=Ve.getTextureUnits(),w.push(T),Rt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?en.setFromArrayCamera(D):et.setFromProjectionMatrix(Rt,On,D.reversedDepth),xn=this.localClippingEnabled,kt=ee.init(this.clippingPlanes,xn),C=pe.get(b,_.length),C.init(),_.push(C),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Me=L.xr.getDepthSensingMesh();Me!==null&&uc(Me,D,-1/0,L.sortObjects)}uc(b,D,0,L.sortObjects),C.finish(),V!==null&&V.updateLights(T.state.lightsArray),L.sortObjects===!0&&C.sort(qe,Ut),Dn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Dn&&I.addToRenderList(C,b),this.info.autoReset===!0&&this.info.reset(),kt===!0&&ee.beginShadows();let W=T.state.shadowsArray;if(ue.render(W,b,D),kt===!0&&ee.endShadows(),(G&&B.hasRenderPass())===!1){let Me=C.opaque,fe=C.transmissive;if(T.setupLights(),D.isArrayCamera){let be=D.cameras;if(fe.length>0)for(let Ae=0,$e=be.length;Ae<$e;Ae++){let tt=be[Ae];ku(Me,fe,b,tt)}Dn&&I.render(b);for(let Ae=0,$e=be.length;Ae<$e;Ae++){let tt=be[Ae];Bu(C,b,tt,tt.viewport)}}else fe.length>0&&ku(Me,fe,b,D),Dn&&I.render(b),Bu(C,b,D)}re!==null&&X===0&&(Ve.updateMultisampleRenderTarget(re),Ve.updateRenderTargetMipmap(re)),G&&B.end(L),b.isScene===!0&&b.onAfterRender(L,b,D),he.resetDefaultState(),Y=-1,ne=null,w.pop(),w.length>0?(T=w[w.length-1],Ve.setTextureUnits(T.state.textureUnits),kt===!0&&ee.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,V!==null&&V.renderEnd()};function uc(b,D,Z,G){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Me=D.isArrayCamera?en:et;if(!b.frustumCulled||b.intersectsFrustum(Me)){G&&Yt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Rt);let fe=ae.update(b),be=b.material;be.visible&&C.push(b,fe,be,Z,Yt.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){let Me=D.isArrayCamera?en:et;if(!b.frustumCulled||b.intersectsFrustum(Me)){let fe=ae.update(b),be=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Yt.copy(b.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Yt.copy(fe.boundingSphere.center)),Yt.applyMatrix4(b.matrixWorld).applyMatrix4(Rt)),Array.isArray(be)){let Ae=fe.groups;for(let $e=0,tt=Ae.length;$e<tt;$e++){let we=Ae[$e],nt=be[we.materialIndex];nt&&nt.visible&&C.push(b,fe,nt,Z,Yt.z,we,D)}}else be.visible&&C.push(b,fe,be,Z,Yt.z,null,D)}}}let me=b.children;for(let Me=0,fe=me.length;Me<fe;Me++)uc(me[Me],D,Z,G)}function Bu(b,D,Z,G){let{opaque:W,transmissive:me,transparent:Me}=b;T.setupLightsView(Z),kt===!0&&ee.setGlobalState(L.clippingPlanes,Z),G&&ge.viewport(se.copy(G)),W.length>0&&za(W,D,Z),me.length>0&&za(me,D,Z),Me.length>0&&za(Me,D,Z),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ku(b,D,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let we=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new En(1,1,{generateMipmaps:!0,type:we?Qn:_n,minFilter:Gi,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let me=T.state.transmissionRenderTarget[G.id],Me=G.viewport||se;me.setSize(Me.z*L.transmissionResolutionScale,Me.w*L.transmissionResolutionScale);let fe=L.getRenderTarget(),be=L.getActiveCubeFace(),Ae=L.getActiveMipmapLevel();L.setRenderTarget(me),L.getClearColor(K),xe=L.getClearAlpha(),xe<1&&L.setClearColor(16777215,.5),L.clear(),Dn&&I.render(Z);let $e=L.toneMapping;L.toneMapping=_i;let tt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),kt===!0&&ee.setGlobalState(L.clippingPlanes,G),za(b,Z,G),Ve.updateMultisampleRenderTarget(me),Ve.updateRenderTargetMipmap(me),Et.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let nt=0,Ft=D.length;nt<Ft;nt++){let St=D[nt],{object:Mt,geometry:sn,material:Te,group:hn}=St;if(Te.side===xt&&Mt.layers.test(G.layers)){let ut=Te.side;Te.side=mn,Te.needsUpdate=!0,zu(Mt,Z,G,sn,Te,hn),Te.side=ut,Te.needsUpdate=!0,we=!0}}we===!0&&(Ve.updateMultisampleRenderTarget(me),Ve.updateRenderTargetMipmap(me))}L.setRenderTarget(fe,be,Ae),L.setClearColor(K,xe),tt!==void 0&&(G.viewport=tt),L.toneMapping=$e}function za(b,D,Z){let G=D.isScene===!0?D.overrideMaterial:null;for(let W=0,me=b.length;W<me;W++){let Me=b[W],{object:fe,geometry:be,group:Ae}=Me,$e=Me.material;$e.allowOverride===!0&&G!==null&&($e=G),fe.layers.test(Z.layers)&&zu(fe,D,Z,be,$e,Ae)}}function zu(b,D,Z,G,W,me){V!==null&&W.isNodeMaterial&&V.setObject(b,W),b.onBeforeRender(L,D,Z,G,W,me),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(L,D,Z,G,b,me),W.transparent===!0&&W.side===xt&&W.forceSinglePass===!1?(W.side=mn,W.needsUpdate=!0,L.renderBufferDirect(Z,D,G,W,b,me),W.side=ds,W.needsUpdate=!0,L.renderBufferDirect(Z,D,G,W,b,me),W.side=xt):L.renderBufferDirect(Z,D,G,W,b,me),b.onAfterRender(L,D,Z,G,W,me)}function Gu(b){let D=0;for(let Z of b)Z.texture!==null&&D++;return D}function Lr(b,D,Z){D.isScene!==!0&&(D=Ln);let G=De.get(b),W=T.state.lights,me=T.state.shadowsArray,Me=W.state.version,fe=ie.getParameters(b,W.state,me,D,Z,T.state.lightProbeGridArray),be=ie.getProgramCacheKey(fe),Ae=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let $e=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=A.get(b.envMap||G.environment,$e),G.envMapRotation=G.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Ae===void 0&&(b.addEventListener("dispose",gt),Ae=new Map,G.programs=Ae,G.programVariants=new Map);let tt=Ae.get(be);if(tt!==void 0){if(G.currentProgram===tt&&G.lightsStateVersion===Me)return Hu(b,fe),tt}else fe.uniforms=ie.getUniforms(b),V!==null&&b.isNodeMaterial&&V.build(b,Z,fe),b.onBeforeCompile(fe,L),tt=ie.acquireProgram(fe,be),Ae.set(be,tt),G.uniforms=fe.uniforms;let we=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(we.clippingPlanes=ee.uniform),Hu(b,fe),G.needsLights=km(b),G.lightsStateVersion=Me,G.needsLights&&(we.ambientLightColor.value=W.state.ambient,we.lightProbe.value=W.state.probe,we.sunLights.value=W.state.sun,we.sunLightShadows.value=W.state.sunShadow,we.directionalLights.value=W.state.directional,we.directionalLightShadows.value=W.state.directionalShadow,we.spotLights.value=W.state.spot,we.spotLightShadows.value=W.state.spotShadow,we.rectAreaLights.value=W.state.rectArea,we.ltc_1.value=W.state.rectAreaLTC1,we.ltc_2.value=W.state.rectAreaLTC2,we.pointLights.value=W.state.point,we.pointLightShadows.value=W.state.pointShadow,we.hemisphereLights.value=W.state.hemi,we.sunShadowMatrix.value=W.state.sunShadowMatrix,we.sunShadowCascade.value=W.state.sunShadowCascade,we.directionalShadowMatrix.value=W.state.directionalShadowMatrix,we.spotLightMatrix.value=W.state.spotLightMatrix,we.spotLightMap.value=W.state.spotLightMap,we.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Gu(T.state.lightProbeGridArray),G.currentProgram=tt,G.uniformsList=null,tt}function Fm(b,D,Z,G,W){let me=De.get(b),Me=me.currentProgram.id+","+G+","+W,fe=me.programVariants.get(Me);return fe===void 0?(fe=Lr(b,D,Z),me.programVariants.set(Me,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=G,me.toneMapping=W),fe}function Vu(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=Mr.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function Hu(b,D){let Z=De.get(b);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function Om(b,D,Z,G,W){D.isScene!==!0&&(D=Ln),Ve.resetTextureUnits();let me=D.fog,Me=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,fe=re===null?L.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:it.workingColorSpace,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ae=A.get(G.envMap||Me,be),$e=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,tt=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!Z.morphAttributes.position,nt=!!Z.morphAttributes.normal,Ft=!!Z.morphAttributes.color,St=_i;G.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(St=L.toneMapping);let Mt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,sn=Mt!==void 0?Mt.length:0,Te=De.get(G),hn=T.state.lights;if(kt===!0&&(xn===!0||b!==ne)){let Pt=b===ne&&G.id===Y;ee.setState(G,b,Pt)}let ut=!1,Ms=!1;G.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==hn.state.version||W.isBatchedMesh&&Te.batching===!1||!W.isBatchedMesh&&Te.batching===!0||W.isBatchedMesh&&Te.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Te.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Te.instancing===!1||!W.isInstancedMesh&&Te.instancing===!0||W.isSkinnedMesh&&Te.skinning===!1||!W.isSkinnedMesh&&Te.skinning===!0||W.isInstancedMesh&&Te.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Te.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Te.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Te.instancingMorph===!1&&W.morphTexture!==null||Te.envMap!==Ae||G.fog===!0&&Te.fog!==me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ee.numPlanes||Te.numIntersection!==ee.numIntersection)||Te.vertexAlphas!==$e||Te.vertexTangents!==tt||Te.morphTargets!==we||Te.morphNormals!==nt||Te.morphColors!==Ft||Te.morphTargetsCount!==sn||Te.numLightProbeGrids!==Gu(T.state.lightProbeGridArray)?ut=!0:(Te.outputColorSpace!==fe||Te.toneMapping!==St)&&(Ms=!0):(ut=!0,Te.__version=G.version);let rn=Te.currentProgram;(ut===!0||Ms===!0)&&(rn=Ms===!0?Fm(G,D,W,fe,St):Lr(G,D,W),V&&G.isNodeMaterial&&V.onUpdateProgram(G,rn,Te));let Ga=!1,Ki=!1,Ss=!1,ct=rn.getUniforms(),tn=Te.uniforms;if(ge.useProgram(rn.program)&&(Ga=!0,Ki=!0,Ss=!0),G.id!==Y&&(Y=G.id,Ki=!0),Ga||ne!==b){ge.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ct.setValue(U,"projectionMatrix",b.projectionMatrix),ct.setValue(U,"viewMatrix",b.matrixWorldInverse);let jt=ct.map.cameraPosition;jt!==void 0&&jt.setValue(U,ui.setFromMatrixPosition(b.matrixWorld)),At.logarithmicDepthBuffer&&ct.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ct.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),ne!==b&&(ne=b,Ki=!0,Ss=!0)}if(Te.needsLights&&(hn.state.sunShadowMap.length>0&&ct.setValue(U,"sunShadowMap",hn.state.sunShadowMap,Ve),hn.state.directionalShadowMap.length>0&&ct.setValue(U,"directionalShadowMap",hn.state.directionalShadowMap,Ve),hn.state.spotShadowMap.length>0&&ct.setValue(U,"spotShadowMap",hn.state.spotShadowMap,Ve),hn.state.pointShadowMap.length>0&&ct.setValue(U,"pointShadowMap",hn.state.pointShadowMap,Ve)),W.isSkinnedMesh){ct.setOptional(U,W,"bindMatrix"),ct.setOptional(U,W,"bindMatrixInverse");let Pt=W.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ct.setValue(U,"boneTexture",Pt.boneTexture,Ve))}W.isBatchedMesh&&(ct.setOptional(U,W,"batchingTexture"),ct.setValue(U,"batchingTexture",W._matricesTexture,Ve),ct.setOptional(U,W,"batchingIdTexture"),ct.setValue(U,"batchingIdTexture",W._indirectTexture,Ve),ct.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&ct.setValue(U,"batchingColorTexture",W._colorsTexture,Ve));let $n=Z.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&te.update(W,Z,rn),(Ki||Te.receiveShadow!==W.receiveShadow)&&(Te.receiveShadow=W.receiveShadow,ct.setValue(U,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(tn.envMapIntensity.value=D.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=bv()),Ki){if(ct.setValue(U,"toneMappingExposure",L.toneMappingExposure),Te.needsLights&&Bm(tn,Ss),me&&G.fog===!0&&ce.refreshFogUniforms(tn,me),ce.refreshMaterialUniforms(tn,G,ve,Le,T.state.transmissionRenderTarget[b.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Pt=M,jt=0;for(let Ri of T.state.lightProbeGridArray)Ri.texture!==null&&(Pt.textures[jt]=Ri.texture,Pt.min[jt]=Ri.boundingBox.min,Pt.max[jt]=Ri.boundingBox.max,Pt.resolution[jt]=Ri.resolution,jt++);for(let Ri in Pt)Pt[Ri].length=jt;tn.probesSH.value=Pt.textures,tn.probesMin.value=Pt.min,tn.probesMax.value=Pt.max,tn.probesResolution.value=Pt.resolution}Mr.upload(U,Vu(Te),tn,Ve)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Mr.upload(U,Vu(Te),tn,Ve),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ct.setValue(U,"center",W.center),ct.setValue(U,"modelViewMatrix",W.modelViewMatrix),ct.setValue(U,"normalMatrix",W.normalMatrix),ct.setValue(U,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Pt=G.uniformsGroups;for(let jt=0,Ri=Pt.length;jt<Ri;jt++){let $u=Pt[jt];Re.update($u,rn),Re.bind($u,rn)}}return rn}function Bm(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function km(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(b,D,Z){let G=De.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),De.get(b.texture).__webglTexture=D,De.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let Z=De.get(b);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,Z=0){re=b,j=D,X=Z;let G=null,W=!1,me=!1;if(b){let fe=De.get(b);if(fe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(U.FRAMEBUFFER,fe.__webglFramebuffer),se.copy(b.viewport),Ee.copy(b.scissor),ze=b.scissorTest,ge.viewport(se),ge.scissor(Ee),ge.setScissorTest(ze),Y=-1;return}else if(fe.__webglFramebuffer===void 0)Ve.setupRenderTarget(b);else if(fe.__hasExternalTextures)Ve.rebindTextures(b,De.get(b.texture).__webglTexture,De.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let $e=b.depthTexture;if(fe.__boundDepthTexture!==$e){if($e!==null&&De.has($e)&&(b.width!==$e.image.width||b.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(b)}}let be=b.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let Ae=De.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ae[D])?G=Ae[D][Z]:G=Ae[D],W=!0):b.samples>0&&Ve.useMultisampledRTT(b)===!1?G=De.get(b).__webglMultisampledFramebuffer:Array.isArray(Ae)?G=Ae[Z]:G=Ae,se.copy(b.viewport),Ee.copy(b.scissor),ze=b.scissorTest}else se.copy(Fe).multiplyScalar(ve).floor(),Ee.copy(mt).multiplyScalar(ve).floor(),ze=bt;if(Z!==0&&(G=O),ge.bindFramebuffer(U.FRAMEBUFFER,G)&&ge.drawBuffers(b,G),ge.viewport(se),ge.scissor(Ee),ge.setScissorTest(ze),W){let fe=De.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,fe.__webglTexture,Z)}else if(me){let fe=D;for(let be=0;be<b.textures.length;be++){let Ae=De.get(b.textures[be]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+be,Ae.__webglTexture,Z,fe)}}else if(b!==null&&Z!==0){let fe=De.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fe.__webglTexture,Z)}Y=-1};function Wu(b){let D=De.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=At.textureFormatReadable(b.format),D.__typeReadable=At.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,Z,G,W,me,Me,fe=0){if(!(b&&b.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=De.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me],Array.isArray(be)&&(be=be[0])),be){ge.bindFramebuffer(U.FRAMEBUFFER,be);try{let Ae=b.textures[fe],$e=Ae.format,tt=Ae.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let we=Wu(Ae);if(we.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-G&&Z>=0&&Z<=b.height-W&&U.readPixels(D,Z,G,W,le.convert($e),le.convert(tt),me)}finally{let Ae=re!==null?De.get(re).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(b,D,Z,G,W,me,Me,fe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=De.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me],Array.isArray(be)&&(be=be[0])),be)if(D>=0&&D<=b.width-G&&Z>=0&&Z<=b.height-W){ge.bindFramebuffer(U.FRAMEBUFFER,be);let Ae=b.textures[fe],$e=Ae.format,tt=Ae.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let we=Wu(Ae);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,nt),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(D,Z,G,W,le.convert($e),le.convert(tt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Ft=re!==null?De.get(re).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,Ft);let St=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await af(U,St,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,nt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(nt),U.deleteSync(St),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,Z=0){let G=Math.pow(2,-Z),W=Math.floor(b.image.width*G),me=Math.floor(b.image.height*G),Me=D!==null?D.x:0,fe=D!==null?D.y:0;Ve.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Me,fe,W,me),ge.unbindTexture()},this.copyTextureToTexture=function(b,D,Z=null,G=null,W=0,me=0){let Me,fe,be,Ae,$e,tt,we,nt,Ft,St=b.isCompressedTexture?b.mipmaps[me]:b.image;if(Z!==null)Me=Z.max.x-Z.min.x,fe=Z.max.y-Z.min.y,be=Z.isBox3?Z.max.z-Z.min.z:1,Ae=Z.min.x,$e=Z.min.y,tt=Z.isBox3?Z.min.z:0;else{let ct=Math.pow(2,-W);Me=Math.floor(St.width*ct),fe=Math.floor(St.height*ct),b.isDataArrayTexture?be=St.depth:b.isData3DTexture?be=Math.floor(St.depth*ct):be=1,Ae=0,$e=0,tt=0}G!==null?(we=G.x,nt=G.y,Ft=G.z):(we=0,nt=0,Ft=0);let Mt=le.convert(D.format),sn=le.convert(D.type),Te;D.isData3DTexture?(Ve.setTexture3D(D,0),Te=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ve.setTexture2DArray(D,0),Te=U.TEXTURE_2D_ARRAY):(Ve.setTexture2D(D,0),Te=U.TEXTURE_2D),ge.activeTexture(U.TEXTURE0),ge.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ge.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ge.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let hn=ge.getParameter(U.UNPACK_ROW_LENGTH),ut=ge.getParameter(U.UNPACK_IMAGE_HEIGHT),Ms=ge.getParameter(U.UNPACK_SKIP_PIXELS),rn=ge.getParameter(U.UNPACK_SKIP_ROWS),Ga=ge.getParameter(U.UNPACK_SKIP_IMAGES);ge.pixelStorei(U.UNPACK_ROW_LENGTH,St.width),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,St.height),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,Ae),ge.pixelStorei(U.UNPACK_SKIP_ROWS,$e),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,tt);let Ki=b.isDataArrayTexture||b.isData3DTexture,Ss=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let ct=De.get(b),tn=De.get(D),$n=De.get(ct.__renderTarget),Pt=De.get(tn.__renderTarget);ge.bindFramebuffer(U.READ_FRAMEBUFFER,$n.__webglFramebuffer),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let jt=0;jt<be;jt++)Ki&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(b).__webglTexture,W,tt+jt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(D).__webglTexture,me,Ft+jt)),U.blitFramebuffer(Ae,$e,Ae+Me,$e+fe,we,nt,we+Me,nt+fe,U.DEPTH_BUFFER_BIT,U.NEAREST);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||De.has(b)){let ct=De.get(b),tn=De.get(D);ge.bindFramebuffer(U.READ_FRAMEBUFFER,P),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,$);for(let $n=0;$n<be;$n++)Ki?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ct.__webglTexture,W,tt+$n):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ct.__webglTexture,W),Ss?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tn.__webglTexture,me,Ft+$n):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,tn.__webglTexture,me),W!==0?U.blitFramebuffer(Ae,$e,Ae+Me,$e+fe,we,nt,we+Me,nt+fe,U.COLOR_BUFFER_BIT,U.NEAREST):Ss?U.copyTexSubImage3D(Te,me,we,nt,Ft+$n,Ae,$e,Me,fe):U.copyTexSubImage2D(Te,me,we,nt,Ae,$e,Me,fe);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ss?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Te,me,we,nt,Ft,Me,fe,be,Mt,sn,St.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Te,me,we,nt,Ft,Me,fe,be,Mt,St.data):U.texSubImage3D(Te,me,we,nt,Ft,Me,fe,be,Mt,sn,St):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,we,nt,Me,fe,Mt,sn,St.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,we,nt,St.width,St.height,Mt,St.data):U.texSubImage2D(U.TEXTURE_2D,me,we,nt,Me,fe,Mt,sn,St);ge.pixelStorei(U.UNPACK_ROW_LENGTH,hn),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ut),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,Ms),ge.pixelStorei(U.UNPACK_SKIP_ROWS,rn),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,Ga),me===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Te),ge.unbindTexture()},this.initRenderTarget=function(b){De.get(b).__webglFramebuffer===void 0&&Ve.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ve.setTextureCube(b,0):b.isData3DTexture?Ve.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ve.setTexture2DArray(b,0):Ve.setTexture2D(b,0),ge.unbindTexture()},this.resetState=function(){j=0,X=0,re=null,ge.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var qf={type:"change"},Fh={type:"start"},Yf={type:"end"},Gl=new Bi,Xf=new un,Mv=Math.cos(70*ti.DEG2RAD),$t=new N,yn=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Uh=1e-6,Vl=class extends fa{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hs.ROTATE,MIDDLE:hs.DOLLY,RIGHT:hs.PAN},this.touches={ONE:us.ROTATE,TWO:us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Tn,this._lastTargetPosition=new N,this._quat=new Tn().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gr,this._sphericalDelta=new gr,this._scale=1,this._panOffset=new N,this._rotateStart=new Ce,this._rotateEnd=new Ce,this._rotateDelta=new Ce,this._panStart=new Ce,this._panEnd=new Ce,this._panDelta=new Ce,this._dollyStart=new Ce,this._dollyEnd=new Ce,this._dollyDelta=new Ce,this._dollyDirection=new N,this._mouse=new Ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wv.bind(this),this._onPointerDown=Sv.bind(this),this._onPointerUp=Tv.bind(this),this._onContextMenu=Lv.bind(this),this._onMouseWheel=Cv.bind(this),this._onKeyDown=Rv.bind(this),this._onTouchStart=Pv.bind(this),this._onTouchMove=Iv.bind(this),this._onMouseDown=Ev.bind(this),this._onMouseMove=Av.bind(this),this._interceptControlDown=Dv.bind(this),this._interceptControlUp=Nv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=dt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qf),this.update(),this.state=dt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;$t.copy(t).sub(this.target),$t.applyQuaternion(this._quat),this._spherical.setFromVector3($t),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=yn:i>Math.PI&&(i-=yn),s<-Math.PI?s+=yn:s>Math.PI&&(s-=yn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if($t.setFromSpherical(this._spherical),$t.applyQuaternion(this._quatInverse),t.copy(this.target).add($t),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=$t.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=$t.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Gl.origin.copy(this.object.position),Gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Gl.direction))<Mv?this.object.lookAt(this.target):(Xf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Gl.intersectPlane(Xf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Uh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Uh||this._lastTargetPosition.distanceToSquared(this.target)>Uh?(this.dispatchEvent(qf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?yn/60*this.autoRotateSpeed*e:yn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){$t.setFromMatrixColumn(t,0),$t.multiplyScalar(-e),this._panOffset.add($t)}_panUp(e,t){this.screenSpacePanning===!0?$t.setFromMatrixColumn(t,1):($t.setFromMatrixColumn(t,0),$t.crossVectors(this.object.up,$t)),$t.multiplyScalar(e),this._panOffset.add($t)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;$t.copy(s).sub(this.target);let r=$t.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Sv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function wv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Tv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yf),this.state=dt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ev(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=dt.DOLLY;break;case hs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=dt.ROTATE}break;case hs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Fh)}function Av(n){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Cv(n){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(n.preventDefault(),this.dispatchEvent(Fh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Yf))}function Rv(n){this.enabled!==!1&&this._handleKeyDown(n)}function Pv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case us.ROTATE:if(this.enableRotate===!1){this.state=dt.NONE;break}this._handleTouchStartRotate(n),this.state=dt.TOUCH_ROTATE;break;case us.PAN:if(this.enablePan===!1){this.state=dt.NONE;break}this._handleTouchStartPan(n),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=dt.TOUCH_DOLLY_PAN;break;case us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Fh)}function Iv(n){switch(this._trackPointer(n),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=dt.NONE}}function Lv(n){this.enabled!==!1&&n.preventDefault()}function Dv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Nv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ni(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Wi=0,tp=1,Uv=2,Fv=3,si=4,Zf=["socken","waesche","decke","korb","buecher","schuhe"];function Oh(n,e,t,i,s,r){let a=n*e,o=new Float64Array(a).fill(1/0),l=new Int32Array(a).fill(-1),c=[];for(let p of t)o[p]=0,c.push(p);let u=new Uint8Array(a);for(;c.length;){let p=0;for(let x=1;x<c.length;x++)o[c[x]]<o[c[p]]&&(p=x);let d=c.splice(p,1)[0];if(u[d])continue;if(u[d]=1,i(d)){let x=[];for(let f=d;f!==-1;f=l[f])x.push(f);return x.reverse()}let h=d%n,m=d/n|0;for(let[x,f]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=h+x,y=m+f;if(g<0||y<0||g>=n||y>=e)continue;let S=y*n+g;if(u[S]||s(S)&&!i(S))continue;let M=o[d]+r(d,S);M<o[S]&&(o[S]=M,l[S]=d,c.push(S))}}return null}function Ov(n,e){let t=0,i=1;return n>=3&&e()<Math.min(.5,.1+.05*n)&&(t=1),n>=8&&e()<Math.min(.4,.03*n)&&t++,n>=5&&e()<Math.min(.4,.03*n)&&(i=2),n>=14&&e()<.25&&(i=3),{alts:t,spawns:i}}function Bv(n,e){for(let t=0;t<60;t++){let i=kv(n,e+t*7919);if(i)return i}throw new Error("Keine Karte gefunden")}function kv(n,e){let t=ni(e),i=7+Math.min(4,Math.floor(n/3)),s=5+Math.min(2,Math.floor(n/4)),r=2*i+1,a=2*s+1,o=Ov(n,t),l=(O,P)=>P*i+O,c=new Set,u=new Map,p=(O,P)=>{let $=O<P?O*9999+P:P*9999+O;return u.has($)||u.set($,1+t()*5),u.get($)},d=Math.floor(t()*s),h=Math.floor(t()*s),m=[l(0,d)],x=2+Math.floor(t()*2)+(i>=9?1:0);for(let O=0;O<x;O++){let P=(O+1)/(x+1),$=Math.max(1,Math.min(i-2,Math.round(P*(i-1)+(t()-.5)*2))),j=O%2===0==d<s/2?s-1-Math.floor(t()*2):Math.floor(t()*2);m.push(l($,j))}m.push(l(i-1,h));let f=[m[0]];for(let O=1;O<m.length;O++){let P=new Set(f),$=m[O];if(P.has($))return null;let j=Oh(i,s,[f[f.length-1]],X=>X===$,X=>P.has(X),p);if(!j)return null;f=f.concat(j.slice(1))}if(f.indexOf(l(i-1,h))!==f.length-1||f.length<i+3)return null;f.forEach(O=>c.add(O));let g=[[0,2*d+1]],y=[r-1,2*h+1],S=[{spawn:0,nodes:f}],M=0;for(let O=0;O<30&&M<o.alts;O++){let P=Math.floor(t()*(f.length-4)),$=P+3+Math.floor(t()*Math.min(8,f.length-P-3));if($>=f.length)continue;let j=f[P],X=f[$],re=Oh(i,s,[j],Y=>Y===X,Y=>c.has(Y)&&Y!==j,p);if(!(!re||re.length<4||re.length>($-P+1)*2.2+2)){re.slice(1,-1).forEach(Y=>c.add(Y));for(let Y of S.slice()){let ne=Y.nodes.indexOf(j),se=Y.nodes.indexOf(X);ne>=0&&se>ne&&S.push({spawn:Y.spawn,nodes:[...Y.nodes.slice(0,ne),...re,...Y.nodes.slice(se+1)]})}M++}}let C=1;for(let O=0;O<30&&C<o.spawns;O++){let P=t()<.5,$=1+Math.floor(t()*(i-3)),j=P?0:s-1,X=l($,j);if(c.has(X))continue;let re=[2*$+1,P?0:a-1];if(g.some(K=>K[0]===re[0]&&K[1]===re[1]))continue;let Y=new Set(f),ne=new Set(f.slice(1,Math.floor(f.length*.75))),se=Oh(i,s,[X],K=>ne.has(K),K=>c.has(K),p);if(!se||se.length<3)continue;se.slice(0,-1).forEach(K=>c.add(K));let Ee=se[se.length-1],ze=g.length;g.push(re);for(let K of S.slice()){if(K.spawn!==0)continue;let xe=K.nodes.indexOf(Ee);xe>=0&&S.push({spawn:ze,nodes:[...se.slice(0,-1),...K.nodes.slice(xe)]})}C++}let T=new Uint8Array(r*a),_=(O,P)=>P*r+O,w=O=>{let P=[g[O.spawn]],$=O.nodes[0],j=2*($%i)+1,X=2*Math.floor($/i)+1;P.push([j,X]);for(let re=1;re<O.nodes.length;re++){let Y=O.nodes[re],ne=2*(Y%i)+1,se=2*Math.floor(Y/i)+1;P.push([(j+ne)/2,(X+se)/2],[ne,se]),j=ne,X=se}return P.push(y),P},B=S.map(w);for(let O of B)for(let[P,$]of O)T[_(P,$)]=tp;g.forEach(([O,P])=>T[_(O,P)]=Uv),T[_(y[0],y[1])]=Fv;let L=[],F=.1+t()*.05;for(let O=0;O<r*a;O++)T[O]!==Wi||t()>=F||(T[O]=si,L.push({x:O%r,y:Math.floor(O/r),kind:Zf[Math.floor(t()*Zf.length)],rot:t()*Math.PI*2,v:t()}));let V=new Set(B.map(O=>O.map(P=>P.join(",")).join(";"))).size;return{night:n,seed:e,W:r,H:a,grid:T,clutter:L,spawns:g,goal:y,routes:S.map((O,P)=>({spawn:O.spawn,tiles:B[P],len:B[P].length})),branches:V}}var zn={licht:{name:"Licht",color:"#ffd27a"},funken:{name:"Funken",color:"#ff9ad5"},waerme:{name:"W\xE4rme",color:"#ff8a4c"}},yt={nachtlicht:{name:"Nachtlicht",cost:50,dtype:"licht",dmg:10,rate:1.3,range:2.6,kind:"bolt",color:16765562,desc:"Kleines warmes Licht. Schie\xDFt schnell auf einen Geist.",paths:{a:{name:"Geschwisterlicht",desc:"Schie\xDFt auf 2 Geister gleichzeitig, auf Stufe IV auf 3."},b:{name:"Nachgl\xFChen",desc:"Treffer brennen nach: 3 s lang zus\xE4tzlicher Licht-Schaden."}}},lampe:{name:"Taschenlampe",cost:120,dtype:"licht",dmg:46,rate:.42,range:4.6,kind:"beam",color:16774864,desc:"Starker Strahl, gro\xDFe Reichweite, langsam. Zielt auf den st\xE4rksten Geist.",paths:{a:{name:"Unterm Bett nachsehen",desc:"Doppelter Schaden, gegen Albtr\xE4ume dreifach."},b:{name:"R\xF6ntgenblick",desc:"Der Strahl geht durch und trifft alles auf seiner Linie."}}},kette:{name:"Lichterkette",cost:90,dtype:"funken",dmg:9,rate:.9,range:2.8,kind:"chain",chain:3,color:16751317,desc:"Funken springen von Geist zu Geist. Brechen Schilde doppelt so schnell.",paths:{a:{name:"Ganzer Weihnachtsbaum",desc:"Springt zu 2 Geistern mehr, auf Stufe IV zu 4 mehr."},b:{name:"Sicherung raus",desc:"Vierfacher Schaden an Schilden, bet\xE4ubt kurz."}}},atem:{name:"Ruhiger Atem",cost:65,dtype:null,dmg:0,rate:.25,range:2.1,kind:"aura",slow:.2,color:8378568,desc:"Macht keinen Schaden, bremst aber Geister in der N\xE4he um 20 %.",paths:{a:{name:"Bauchatmung",desc:"Deutlich gr\xF6\xDFere Reichweite."},b:{name:"Luft anhalten",desc:"H\xE4lt alle 4 s den st\xE4rksten Geist in Reichweite kurz ganz an."}}},waerme:{name:"W\xE4rmflasche",cost:85,dtype:"waerme",dmg:13,rate:.8,range:1.6,kind:"splash",color:16747084,desc:"Kurze Reichweite, w\xE4rmt alle Geister rundherum. Gut gegen Gruppen.",paths:{a:{name:"Kuschelh\xF6hle",desc:"Gr\xF6\xDFerer Bereich."},b:{name:"Frisch aufgebr\xFCht",desc:"Halb so viel mehr Schaden."}}},tagebuch:{name:"Tagebuch",cost:75,dtype:null,dmg:0,rate:0,range:2.4,kind:"support",mark:.25,color:13215999,desc:"Deckt unsichtbare Geister auf. Geister in Reichweite nehmen 25 % mehr Schaden.",paths:{a:{name:"Gedankenkarte",desc:"Gr\xF6\xDFere Reichweite."},b:{name:"Schwarz auf Wei\xDF",desc:"Geister nehmen noch mehr Schaden (+20 %)."}}},leuchtturm:{name:"Leuchtturm",cost:140,dtype:"licht",dmg:90,rate:.28,range:99,minRange:2,kind:"snipe",color:12577023,desc:"Sieht das ganze Zimmer au\xDFer 2 Feldern direkt davor, aber nicht durch herumliegenden Kram. Langsam, trifft sehr hart.",paths:{a:{name:"Nebelhorn",desc:"Der Treffer bet\xE4ubt kurz und trifft Geister daneben mit 40 % Schaden."},b:{name:"Fresnel-Linse",desc:"Geister unter 35 % Leben l\xF6sen sich nach dem Treffer sofort auf (au\xDFer Bosse)."}}},spieluhr:{name:"Spieluhr",cost:95,dtype:null,dmg:0,rate:.2,range:2.2,kind:"sleep",color:12110079,desc:"Spielt alle 5 s eine Melodie: Geister in Reichweite schlafen kurz ein und bleiben stehen. Bosse schlafen nicht.",paths:{a:{name:"Schlaflied",desc:"Geister schlafen 60 % l\xE4nger, etwas gr\xF6\xDFere Reichweite."},b:{name:"Karussell",desc:"Spielt doppelt so oft, daf\xFCr k\xFCrzerer Schlaf."}}},kerze:{name:"Kerze",cost:60,dtype:"waerme",dmg:5,rate:.8,range:2.3,kind:"ignite",color:16757594,desc:"Billig. Z\xFCndet Geister an: jeder Treffer legt eine Glut dazu, die 4 s lang brennt. Gluten stapeln sich.",paths:{a:{name:"Duftkerze",desc:"Jeder Treffer legt auch bei 2 Geistern daneben eine Glut, auf Stufe IV bei 3."},b:{name:"Kerzenreihe",desc:"4 Gluten mehr pro Geist, jede brennt 30 % st\xE4rker."}}},lavalampe:{name:"Lavalampe",cost:100,dtype:"waerme",dmg:32,rate:.3,range:2.5,kind:"mine",color:16734842,desc:"Schie\xDFt nicht. Legt Wachsblasen auf den Weg, die platzen, wenn ein Geist dr\xFCberl\xE4uft. Fliegende Geister l\xF6sen sie nicht aus.",paths:{a:{name:"Klebewachs",desc:"Blasen machen weniger Schaden, kleben aber: 3 s lang 50 % langsamer und 20 % mehr Schaden nehmen."},b:{name:"Gro\xDFer Blubb",desc:"80 % mehr Schaden und gr\xF6\xDFere Explosion."}}},projektor:{name:"Sternenprojektor",cost:110,dtype:"licht",dmg:8,rate:1,range:2,kind:"zone",slow:.12,mark:.1,color:10467583,desc:"Wirft Sterne auf den Boden: Geister darin werden langsamer, nehmen mehr Schaden und leichte Licht-Sch\xE4den. Fliegende Geister st\xFCrzen kurz ab.",paths:{a:{name:"Milchstra\xDFe",desc:"Viel gr\xF6\xDFerer Sternenhimmel."},b:{name:"Sternschnuppe",desc:"Alle 3 s trifft eine Sternschnuppe den st\xE4rksten Geist im Himmel hart."}}},kuscheltier:{name:"Kuscheltier",cost:80,dtype:null,dmg:0,rate:0,range:1.5,kind:"buff",color:14262906,desc:"Macht selbst nichts, aber T\xFCrme direkt daneben machen 15 % mehr Schaden.",paths:{a:{name:"Kuschelbande",desc:"T\xFCrme daneben machen noch einmal 15 % mehr Schaden."},b:{name:"Gute-Nacht-Kuss",desc:"T\xFCrme daneben feuern zus\xE4tzlich 20 % schneller, auf Stufe IV 30 %."}}},wecker:{name:"Wecker",cost:130,dtype:"funken",dmg:38,rate:.2,range:3,kind:"charge",color:16769126,desc:"L\xE4dt sich 5 s auf und klingelt dann: Blitze treffen bis zu 5 Geister in Reichweite und bet\xE4uben kurz.",paths:{a:{name:"Schlummertaste",desc:"Klingelt doppelt so oft, daf\xFCr schw\xE4cher."},b:{name:"Doppelglocke",desc:"Klingelt seltener, aber mehr als doppelt so stark und trifft 4 Geister mehr."}}},traumfaenger:{name:"Traumf\xE4nger",cost:120,dtype:null,dmg:0,rate:0,range:1.8,kind:"catch",color:14725375,desc:"F\xE4ngt pro Welle den st\xE4rksten Geist in Reichweite ganz weg, ohne dass er zerf\xE4llt. Ab Stufe III zwei. Bosse nicht.",paths:{a:{name:"Gro\xDFes Netz",desc:"F\xE4ngt einen Geist mehr pro Welle (Stufe IV: zwei), etwas gr\xF6\xDFere Reichweite."},b:{name:"Gute Tr\xE4ume",desc:"Jeder gefangene Geist gibt 1 Ruhe zur\xFCck."}}},drohne:{name:"W\xE4rme-Drohne",cost:105,dtype:"waerme",dmg:22,rate:2,range:2.1,kind:"drone",color:16751194,desc:"Eine kleine Drohne kreist um den Turm und w\xE4rmt alles, was sie streift. Fliegende Geister trifft sie doppelt.",paths:{a:{name:"Schwarm",desc:"Eine zweite Drohne kreist gegen\xFCber."},b:{name:"Turbo",desc:"Kreist schneller, 60 % mehr Schaden, gr\xF6\xDFerer W\xE4rmebereich."}}}},Aa=["nachtlicht","atem","kette","waerme","lampe","tagebuch","leuchtturm","kerze","spieluhr","lavalampe","projektor","kuscheltier","wecker","traumfaenger","drohne"],$i=4;function Ta(n,e,t=null){let i=yt[n],s=e-1,r={dtype:i.dtype,dmg:i.dmg*Math.pow(1.5,s),rate:i.rate*(1+.1*s),range:i.range*(1+.08*s),slow:i.slow?Math.min(.35,i.slow+.05*s):0,chain:i.chain||0,mark:i.mark?i.mark+.05*s:0,targets:1,burn:0,bossMul:1,pierce:!1,shieldMul:n==="kette"?2:1,stun:0,pause:0,minRange:i.minRange||0,splash:0,execute:0,sleep:0,heat:0,stacks:0,spread:0,mines:0,blast:0,glue:0,ground:0,star:0,buffDmg:0,buffRate:0,charges:0,heal:0,drones:0,hitR:0,spin:1,stunAll:0};i.range>=50&&(r.range=i.range);let a=e>=3?t:null,o=e>=4;return n==="nachtlicht"&&a==="a"&&(r.targets=o?3:2,r.dmg*=.85),n==="nachtlicht"&&a==="b"&&(r.burn=r.dmg*(o?.5:.4)),n==="lampe"&&a==="a"&&(r.dmg*=2,r.bossMul=1.5),n==="lampe"&&a==="b"&&(r.pierce=!0,r.range*=1.1),n==="kette"&&a==="a"&&(r.chain+=o?4:2),n==="kette"&&a==="b"&&(r.shieldMul=4,r.stun=o?.5:.3),n==="atem"&&a==="a"&&(r.range*=1.4),n==="atem"&&a==="b"&&(r.pause=o?1.5:1),n==="waerme"&&a==="a"&&(r.range*=1.35),n==="waerme"&&a==="b"&&(r.dmg*=1.5),n==="tagebuch"&&a==="a"&&(r.range*=1.4),n==="tagebuch"&&a==="b"&&(r.mark+=.2),n==="leuchtturm"&&a==="a"&&(r.stun=o?1.5:1,r.splash=.4),n==="leuchtturm"&&a==="b"&&(r.execute=o?.45:.35),n==="spieluhr"&&(r.sleep=1+.15*s,a==="a"&&(r.sleep*=1.6,r.range*=1.15),a==="b"&&(r.rate*=2,r.sleep*=.7)),n==="kerze"&&(r.heat=4*Math.pow(1.5,s),r.stacks=4+s,a==="a"&&(r.spread=o?3:2),a==="b"&&(r.stacks+=4,r.heat*=1.3)),n==="lavalampe"&&(r.mines=3+s,r.blast=.9,a==="a"&&(r.dmg*=.5,r.glue=o?4:3,r.blast=1.1),a==="b"&&(r.dmg*=1.8,r.blast=o?1.5:1.3)),n==="projektor"&&(r.ground=1.2,a==="a"&&(r.range*=1.4),a==="b"&&(r.star=r.dmg*(o?12:9))),n==="kuscheltier"&&(r.buffDmg=.15+.05*s,a==="a"&&(r.buffDmg+=.15),a==="b"&&(r.buffRate=o?.3:.2)),n==="wecker"&&(r.targets=5,r.stunAll=.3,a==="a"&&(r.rate*=2,r.dmg*=.6),a==="b"&&(r.rate*=.6,r.dmg*=2.2,r.targets+=4)),n==="traumfaenger"&&(r.charges=s>=2?2:1,a==="a"&&(r.charges+=o?2:1,r.range*=1.2),a==="b"&&(r.heal=1)),n==="drohne"&&(r.drones=1,r.hitR=1,r.orbit=1,a==="a"&&(r.drones=2),a==="b"&&(r.dmg*=1.6,r.hitR=1.2,r.spin=1.6)),r}var zv=(n,e)=>Math.round(yt[n].cost*(.75+.35*e)),Bh=n=>Math.round(n*.7),Be={gruebel:{name:"Gr\xFCbelgeist",hp:32,speed:1,reward:4,harm:1,size:.42,color:15659775,res:{},info:"Ganz normaler Geist."},fluester:{name:"Fl\xFCstern",hp:16,speed:1.9,reward:2,harm:1,size:.3,color:12179455,res:{waerme:.6},info:"Klein und schnell. W\xE4rme erwischt es schlecht."},zweifel:{name:"Zweifel",hp:46,speed:1.05,reward:5,harm:1,size:.45,color:13234360,res:{funken:1.3},splits:2,info:"Teilt sich beim Aufl\xF6sen in zwei Fl\xFCstern."},schatten:{name:"Schatten",hp:120,speed:.62,reward:9,harm:2,size:.55,color:3812693,res:{licht:.5,waerme:1.5},slowRes:.5,info:"Z\xE4h. Halbiert Licht, anf\xE4llig f\xFCr W\xE4rme. Kostet 2 Ruhe."},wolke:{name:"Sorgenwolke",hp:170,speed:.55,reward:8,harm:2,size:.7,color:9147320,res:{funken:.6,licht:1.25},burst:5,info:"Gro\xDF und langsam. Platzt beim Aufl\xF6sen in 5 Fl\xFCstern."},abwehr:{name:"Abwehr",hp:60,speed:.9,reward:7,harm:1,size:.48,color:10470360,res:{waerme:.8},shield:.8,info:"Tr\xE4gt einen Schild. Funken brechen ihn schneller."},schleife:{name:"Gr\xFCbelschleife",hp:70,speed:.85,reward:8,harm:1,size:.46,color:8380592,res:{licht:.75,funken:1.3},heal:.06,info:"Heilt Geister in ihrer N\xE4he. Anf\xE4llig f\xFCr Funken."},verdraengt:{name:"Verdr\xE4ngung",hp:55,speed:1.1,reward:7,harm:1,size:.44,color:14341887,res:{},invisible:!0,info:"Unsichtbar. Nur in Reichweite eines Tagebuchs angreifbar."},flug:{name:"Gedankensprung",hp:30,speed:.85,reward:5,harm:1,size:.38,color:16757726,res:{waerme:.7},flies:!0,info:"Fliegt in Luftlinie vom Schrank zum Bett, \xFCber alles hinweg. W\xE4rme erwischt ihn schlecht."},grossalb:{name:"Der gro\xDFe Albtraum",hp:650,speed:.4,reward:200,harm:10,size:1.3,color:3803158,res:{licht:.8},slowRes:1,boss:!0,summon:!0,summonAt:[.75,.5,.25],info:"Endgegner der letzten Nacht. Ruft dreimal Verst\xE4rkung. Kostet 10 Ruhe."},gold:{name:"Guter Gedanke",hp:34,speed:2.5,reward:0,harm:0,size:.36,color:16767050,res:{},gold:!0,info:"Selten und schnell. Erwischst du ihn, gibt es viel Mut. Sonst ist er einfach weg."},albtraum:{name:"Albtraum",hp:650,speed:.48,reward:40,harm:5,size:.85,color:5902368,res:{licht:.8},slowRes:1,boss:!0,summon:!0,info:"Boss. L\xE4sst sich nicht bremsen und ruft Geister herbei. Kostet 5 Ruhe."}},Us=["Hab ich den Herd ausgemacht?","Was, wenn alle \xFCber mich reden?","Morgen wird schrecklich.","Das war so peinlich damals.","Du schaffst das eh nicht.","Warum hast du das gesagt?","Was war das f\xFCr ein Ger\xE4usch?","Noch 4 Stunden Schlaf. Noch 3 \u2026","Die Mail klang irgendwie sauer.","Und wenn es doch was Schlimmes ist?","Alle anderen haben es im Griff.","Hast du abgeschlossen?"],ri={klar:{name:"Klare Nacht",info:"Nichts Besonderes."},vollmond:{name:"Vollmond",info:"Licht-T\xFCrme reichen 15 % weiter."},gewitter:{name:"Gewitter",info:"Funken springen einmal mehr."},regen:{name:"Regen",info:"Alles ist ruhiger: Geister 8 % langsamer."},nebel:{name:"Nebel",info:"Alle T\xFCrme reichen 8 % weniger weit, daf\xFCr gibt es 15 % mehr Mut pro Geist."}},qt={msg:{name:"Nachricht",info:"Geister in der N\xE4he werden 6 s lang 40 % schneller.",fx:"+40 % Tempo",color:7321855,dur:6,every:3.5,from:2,w:3},call:{name:"Anruf",info:"Geister in der N\xE4he bekommen 10 s lang ein Schild von 30 % ihrer Leben.",fx:"+30 % Schild",color:7332e3,dur:10,every:5,from:3,w:2},feed:{name:"Feed",info:"Geister in der N\xE4he werden 8 s lang unsichtbar. Das Tagebuch deckt sie auf.",fx:"unsichtbar",color:16747216,dur:8,every:5,from:4,w:2},news:{name:"Push-News",info:"Heilt Geister in der N\xE4he um 20 % und gibt ihnen 6 s lang 30 % weniger Schaden.",fx:"+20 % Leben, +30 % Panzer",color:16738906,dur:6,every:4.5,from:5,w:2},alarm:{name:"Wecker",info:"Klingelt laut: Alle Geister auf dem Feld werden 12 s lang 25 % schneller.",fx:"+25 % Tempo (alle)",color:16765530,dur:12,every:9,from:8,w:1.5,global:!0}},Tr=2.5;function Gv(n,e){if(n<=1)return"klar";let t=ni(e^5369127)();return t<.4?"klar":t<.55?"vollmond":t<.7?"gewitter":t<.85?"regen":"nebel"}var bi={klopf:{name:"Ein Gedanke klopft an",info:"Lass ihn rein: +{mut} Mut, aber bis zum Ende der Nacht kommen in jeder Welle 2 Schatten mehr.",mut:n=>30+6*n},tee:{name:"Tee kochen",info:"Kurz aufstehen und Tee machen: +2 Ruhe f\xFCr {cost} Mut.",cost:n=>20+4*n},fenster:{name:"Fenster auf",info:"Frische Luft: Die n\xE4chste Welle ist 15 % langsamer. Kostet {cost} Mut.",cost:n=>15+3*n},fotos:{name:"Alte Fotos",info:"Sch\xF6ne Erinnerungen: Alle T\xFCrme machen in der n\xE4chsten Welle 20 % mehr Schaden. Kostet 1 Ruhe."},gruebeln:{name:"Lieber gr\xFCbeln",info:"Statt zu schlafen nachdenken: +{mut} Mut, aber die n\xE4chste Welle hat 20 % mehr Leben.",mut:n=>50+8*n}},jf=["klopf","tee","fenster","fotos","gruebeln"],Vv=(n,e)=>({mut:bi[n].mut?bi[n].mut(e):0,cost:bi[n].cost?bi[n].cost(e):0}),Gn={kissen:{name:"Kuschelkissen",info:"Nachtlichter reichen 12 % weiter."},sterne:{name:"Leuchtsterne",info:"Licht macht 10 % mehr Schaden."},socken:{name:"Kuschelsocken",info:"W\xE4rme macht 15 % mehr Schaden."},spieluhr:{name:"Sch\xE4fchen z\xE4hlen",info:"Ruhiger Atem bremst 5 Prozentpunkte mehr."},kerze:{name:"Teelicht",info:"Lichterketten springen einmal mehr."},lesezeichen:{name:"Lesezeichen",info:"Tageb\xFCcher reichen 15 % weiter."},teddy:{name:"Teddy",info:"Die erste Welle jeder Nacht ist 20 % langsamer."},kakao:{name:"Kakao",info:"Jede Nacht startest du mit 2 Ruhe mehr."},stein:{name:"Gl\xFCcksstein",info:"Geister geben 15 % mehr Mut."},werkzeug:{name:"Schraubenzieher",info:"Verbessern kostet 10 % weniger."},spardose:{name:"Spardose",info:"Jede Nacht startest du mit 30 Mut mehr."}};function np(n,e,t=[]){let i=ni(e^31249^n*131),s=[],r={};for(let a of t)r[a]=(r[a]||0)+1;for(;s.length<3;){let a=Object.keys(Gn).filter(u=>!s.includes(u)),o=a.map(u=>Math.pow(1/3,r[u]||0)),l=i()*o.reduce((u,p)=>u+p,0),c=a[a.length-1];for(let u=0;u<a.length;u++)if(l-=o[u],l<=0){c=a[u];break}s.push(c)}return s}function Hv(n){let e={},t={};for(let i of n)e[i]=(e[i]||0)+1;for(let i in e)t[i]=2*(1-Math.pow(.5,e[i]));return t}var kh=6;function ip(n){let e=2166136261;for(let t of"nachtlicht-"+n)e^=t.charCodeAt(0),e=Math.imul(e,16777619);return e>>>0}var Mi=15;function sp(n){return 5+Math.min(5,Math.floor(n/2))}var Wv=n=>110+20*Math.min(n-1,12),rp=n=>Math.round(.2*(n.mut+n.towers.reduce((e,t)=>e+t.spent,0)));var zh=n=>10+4*n,ap=[["gruebel",1,1,5],["fluester",1,2,3],["zweifel",2,1,2],["schatten",2,3,1.5],["wolke",4,2,.8],["abwehr",3,2,1.2],["schleife",5,2,1],["verdraengt",5,3,1],["flug",5,1,1]],Kf={hpNight:1.12,hpWave:.2};function $v(n,e,t,i=1,s=1,r=[]){let a=sp(n),o=Math.pow(Kf.hpNight,n-1)*(1+Kf.hpWave*(e-1)),l=Math.max(3,Math.round((6+2*e+Math.floor(n*.8))*s)),c=Math.max(3,Math.round(l*i)),u=ap.filter(([x,f,g])=>(n>f||n===f&&e>=g)&&!r.includes(x)).map(([x,,,f])=>[x,f]),p=u.reduce((x,f)=>x+f[1],0),d=[],h=0,m=t()<.35;for(let x=0;x<c;x++){let f=t()*p,g=u[0][0];for(let[S,M]of u)if((f-=M)<0){g=S;break}d.push(x<l?[h,g,o]:[h,g,o,1]);let y=Be[g].hp>100?1.2:0;h+=y+(m?x%5===4?3.2:.35:Math.max(.45,1.1-n*.03-e*.02))}return e===a&&n===Mi?(d.push([h+2,"albtraum",o*(.7+n*.08)]),d.push([h+14,"grossalb",o*(.7+n*.08)*2.6])):e===a&&d.push([h+2,"albtraum",o*(n===1?.45:.7+n*.08)]),d}var vn={easy:{name:"Einfach",info:"Weniger Geister, keine mitwachsenden Wellen, schw\xE4chere und k\xFCrzere Handy-Buffs, 20 % mehr Mut, besondere Felder meist gut, 25 Ruhe.",lvl:0,count:.75,adapt:!1,max:1,buff:.7,dur:.5,ruhe:25,mut:1.2,tileGood:.75,tileBuff:1.15,tileBad:.7,gUp:1,gDown:2,gUpMul:.6,gDownMul:1.3},normal:{name:"Normal",info:"Wellen wachsen mit, bis 1,8-fach. Handy-Buffs wie gewohnt, 20 Ruhe.",lvl:1,count:1,adapt:!0,max:1.8,buff:1,dur:1,ruhe:20,mut:1,tileGood:.6,tileBuff:1,tileBad:1,gUp:1,gDown:1,gUpMul:1,gDownMul:1},hard:{name:"Hart",info:"25 % mehr Geister, Wellen wachsen bis 2,5-fach, Handy-Buffs 30 % st\xE4rker, 10 % weniger Mut, mehr schlechte Felder, jede Nacht ein Turm teurer und einer billiger, selten einer gesperrt, 20 Ruhe.",lvl:2,count:1.25,adapt:!0,max:2.5,buff:1.3,dur:1,ruhe:20,mut:.9,tileGood:.45,tileBuff:.85,tileBad:1.25,towerUp:1.3,towerDown:.85,lock:.25,gUp:2,gDown:1,gUpMul:1.3,gDownMul:.8},nightmare:{name:"Nightmare",info:"50 % mehr Geister, Wellen wachsen bis 3-fach und werden nie kleiner, Handy-Buffs 30 % st\xE4rker und dauerhaft, 20 % weniger Mut, meist schlechte Felder, T\xFCrme teurer und manchmal einer gesperrt, 15 Ruhe.",lvl:3,count:1.5,adapt:!0,max:3,noDown:!0,buff:1.3,dur:1,perm:!0,ruhe:15,mut:.8,tileGood:.3,tileBuff:.7,tileBad:1.5,towerUp:1.5,towerDown:.85,lock:.5,gUp:2,gDown:1,gUpMul:1.6,gDownMul:.6}},Ca=["easy","normal","hard","nightmare"],Jf=5,ii=[{id:"common",name:"Gew\xF6hnlich",w:60,color:14212328},{id:"rare",name:"Selten",w:25,color:5941503},{id:"epic",name:"Episch",w:11,color:11563263},{id:"legendary",name:"Legend\xE4r",w:4,color:16761402}],ps={power:{name:"St\xE4rke",vals:[.15,.3,.5,.8]},range:{name:"Reichweite",vals:[.1,.2,.3,.45]},speed:{name:"Tempo",vals:[.12,.25,.4,.6]}};function qv(n,e,t,i){if(e<Jf)return[];let s=ni(t^463333^e*977),r=n.W,a=n.H,o=[];for(let h of n.routes)for(let[m,x]of h.tiles)o.push([m,x]);let l=[];for(let h=0;h<a;h++)for(let m=0;m<r;m++){if(n.grid[h*r+m]!==Wi)continue;let x=0;for(let[f,g]of o)(f-m)**2+(g-h)**2<=6.25&&x++;x&&l.push({x:m,y:h,v:x})}l.sort((h,m)=>m.v-h.v);let c=l.slice(0,Math.max(8,Math.round(l.length*.25))),u=Math.min(6,2+Math.floor((e-Jf)/3)),p=[],d=ii.reduce((h,m)=>h+m.w,0);for(let h=0;h<u&&c.length;h++){let m=c.splice(Math.floor(s()*c.length),1)[0],x=s()<i.tileGood,f=s()*d,g=0;for(let T=0;T<ii.length;T++)if(f-=ii[T].w,f<=0){g=T;break}let y=Object.keys(ps),S=y[Math.floor(s()*y.length)],M=ps[S].vals[g],C=x?M*i.tileBuff:-Math.min(.7,M*.8*i.tileBad);p.push({x:m.x,y:m.y,good:x,rar:g,stat:S,v:Math.round(C*100)/100})}return p}var Qf={hp:.25,speed:.15,dmg:.2};function Xv(n,e,t){if(n<2)return[];let i=ni(e^24663^n*6151),s=ap.filter(([,l])=>n>=l).map(([l])=>l),r=[],a=new Set,o=l=>{let c=i()<.25?"*":s[Math.floor(i()*s.length)],u=Object.keys(Qf),p=u[Math.floor(i()*u.length)];a.has(c+p)&&(c="*"),a.add(c+p);let d=Qf[p]*(l?t.gUpMul:t.gDownMul)*(c==="*"?.5:1),h=(l?1:-1)*(p==="dmg"?-1:1);r.push({type:c,stat:p,v:Math.round(h*Math.min(.6,d)*100)/100,up:l})};for(let l=0;l<(t.gUp||0);l++)o(!0);for(let l=0;l<(t.gDown||0);l++)o(!1);return r}function Yv(n,e,t){let i={cost:{},locked:null};if(!t.towerUp||n<2)return i;let s=ni(e^28899^n*4099),r=Aa.filter(o=>o!=="nachtlicht"),a=()=>r.splice(Math.floor(s()*r.length),1)[0];return i.cost[a()]=t.towerUp,i.cost[a()]=t.towerDown,t.lock&&s()<t.lock&&(i.locked=a()),i}function ep(n,e,t=1){if(!n||!n.length)return;let i=Math.max(1,Math.round(e*t)),s=n[n.length-1][0],r=n[0][2];for(let a=0;a<i;a++)n.push([s*(a+1)/(i+1)+.2,"schatten",r,1]);n.sort((a,o)=>a[0]-o[0])}var wr={target:.5,gain:2,step:.5,min:.7,max:2.5},Ea=class{constructor(e,t,i=0,s={}){this.night=e,this.seed=t,this.daily=!!s.daily,this.diffId=this.daily||!vn[s.diff]?"normal":s.diff,this.diff=vn[this.diffId],this.towerMods=Yv(e,t,this.diff),this.ghostMods=Xv(e,t,this.diff),this.charms=s.charms||[],this.cc=Hv(this.charms),this.weather=Gv(e,t),this.level=Bv(e,t),this.r=ni(t^2654435769),this.mut=Wv(e)+i+30*(this.cc.spardose||0),this.maxRuhe=this.diff.ruhe+Math.round(2*(this.cc.kakao||0)),this.ruhe=this.maxRuhe,this.light={used:!1,t:0},this.phones=[],this.cleared=[],this.offer=null,this.nextMods={slow:0,dmg:0},this.waveMods={slow:0,dmg:0},this.wave=0,this.waves=sp(e),this.towers=[],this.mines=[],this.mineR=ni(t^14970),this.ghosts=[],this.queue=[],this.waveTime=0,this.state="build",this.events=[],this.nextId=1,this.stats={killed:0,leaked:0,built:0,gold:0,cleared:0,light:0,phones:0},this.routesBySpawn=this.level.spawns.map((r,a)=>this.level.routes.filter(o=>o.spawn===a)),this.occupied=new Set,this.seen=new Set,this.scale=this.diff.adapt?Math.min(this.diff.max,Math.max(wr.min,s.scale||1)):1,this.prog=[],this.lastProg=null,this.extraShadows=0,this.preview=this.makeWave(1),this.tileMods=qv(this.level,e,t,this.diff)}tileModAt(e,t){return this.tileMods.find(i=>i.x===e&&i.y===t)}costOf(e){return Math.round(yt[e].cost*(this.towerMods.cost[e]||1))}isLocked(e){return this.towerMods.locked===e}gmod(e,t){let i=0;for(let s of this.ghostMods)s.stat===t&&(s.type==="*"||s.type===e)&&!Be[e].gold&&(i+=s.v);return i}tileAt(e,t){let i=this.level;return e<0||t<0||e>=i.W||t>=i.H?-1:i.grid[t*i.W+e]}canBuild(e,t){return this.tileAt(e,t)===Wi&&!this.occupied.has(e+","+t)}towerAt(e,t){return this.towers.find(i=>i.x===e&&i.y===t)}stats_(e){return this.statsFor(e.type,e.level,e.path,e.x,e.y)}statsFor(e,t,i,s,r){let a=Ta(e,t,i),o=this.cc,l=this.weather,c=s!==void 0&&this.tileModAt(s,r);if(c){let u=1+c.v;c.stat==="power"?(a.dmg*=u,a.burn*=u,a.slow&&(a.slow=Math.min(.5,a.slow*u)),a.mark&&(a.mark*=u)):c.stat==="range"?a.range<50&&(a.range*=u):a.rate*=u}if(l==="vollmond"&&a.dtype==="licht"&&(a.range*=1.15),l==="nebel"&&(a.range*=.92),l==="gewitter"&&a.chain&&(a.chain+=1),e==="nachtlicht"&&o.kissen&&(a.range*=Math.pow(1.12,o.kissen)),a.dtype==="licht"&&o.sterne&&(a.dmg*=Math.pow(1.1,o.sterne),a.burn*=Math.pow(1.1,o.sterne)),a.dtype==="waerme"&&o.socken&&(a.dmg*=Math.pow(1.15,o.socken)),a.slow&&o.spieluhr&&(a.slow=Math.min(.45,a.slow+.05*o.spieluhr)),a.chain&&o.kerze&&(a.chain+=Math.round(o.kerze)),e==="tagebuch"&&o.lesezeichen&&(a.range*=Math.pow(1.15,o.lesezeichen)),s!==void 0&&e!=="kuscheltier"){let u=this.buffAt(s,r);u.dmg&&(a.dmg*=1+u.dmg,a.burn*=1+u.dmg,a.heat*=1+u.dmg,a.star*=1+u.dmg),u.rate&&(a.rate*=1+u.rate)}return this.state==="wave"&&this.waveMods.dmg&&(a.dmg*=1+this.waveMods.dmg,a.burn*=1+this.waveMods.dmg,a.heat*=1+this.waveMods.dmg,a.star*=1+this.waveMods.dmg),a}buffAt(e,t){let i={dmg:0,rate:0};for(let s of this.towers){if(s.type!=="kuscheltier"||s.x===e&&s.y===t)continue;let r=Ta(s.type,s.level,s.path);(s.x-e)**2+(s.y-t)**2>r.range*r.range||(i.dmg=Math.max(i.dmg,r.buffDmg),i.rate=Math.max(i.rate,r.buffRate))}return i}upCost(e){return Math.round(zv(e.type,e.level)*Math.pow(.9,this.cc.werkzeug||0))}clearCost(){return 25+5*this.night}clearClutter(e,t){let i=this.clearCost();return this.tileAt(e,t)!==si||this.mut<i||this.state==="won"||this.state==="lost"?!1:(this.mut-=i,this.level.grid[t*this.level.W+e]=Wi,this.cleared.push([e,t]),this.stats.cleared++,!0)}canLight(){return this.state==="wave"&&this.wave>=3&&!this.light.used}useLight(){return this.canLight()?(this.light.used=!0,this.light.t=5,this.stats.light++,this.events.push({t:"light"}),!0):!1}phoneAt(e,t){return this.phones.find(i=>i.x===e&&i.y===t)}dismissPhone(e){return this.phones.includes(e)?(this.phones=this.phones.filter(t=>t!==e),this.stats.phones++,this.events.push({t:"phoneOff",p:e}),!0):!1}waveRng(e,t){return ni((this.seed^t)+e*7919)}rollOffer(){if(this.offer=null,this.night<2||this.wave>=this.waves)return;let e=this.waveRng(this.wave,65509);if(e()>.4)return;let t=jf[Math.floor(e()*jf.length)];this.offer={id:t,...Vv(t,this.night)}}canTakeOffer(){let e=this.offer;return!(!e||this.state!=="build"||e.cost&&this.mut<e.cost||e.id==="fotos"&&this.ruhe<=1)}answerOffer(e){let t=this.offer;if(!t||e&&!this.canTakeOffer())return!1;if(this.offer=null,!e)return!0;if(t.id==="klopf")this.mut+=t.mut,this.extraShadows+=2,ep(this.preview,2,this.scale);else if(t.id==="tee")this.mut-=t.cost,this.ruhe=Math.min(this.maxRuhe,this.ruhe+2);else if(t.id==="fenster")this.mut-=t.cost,this.nextMods.slow=.15;else if(t.id==="fotos")this.ruhe-=1,this.nextMods.dmg=.2;else if(t.id==="gruebeln"){this.mut+=t.mut;for(let i of this.preview)i[2]*=1.2}return!0}build(e,t,i){let s=this.costOf(e);if(this.isLocked(e)||!this.canBuild(t,i)||this.mut<s||this.state==="won"||this.state==="lost")return null;this.mut-=s;let r={id:this.nextId++,type:e,x:t,y:i,level:1,path:null,spent:s,cd:0,cd2:0,target:"first",aim:null};return this.towers.push(r),this.occupied.add(t+","+i),this.stats.built++,r}needsPath(e){return e.level===2&&!e.path}upgrade(e,t){if(e.level>=$i||this.needsPath(e)&&t!=="a"&&t!=="b")return!1;let i=this.upCost(e);return this.mut<i?!1:(this.needsPath(e)&&(e.path=t),this.mut-=i,e.spent+=i,e.level++,!0)}sell(e){this.mut+=Bh(e.spent),this.towers=this.towers.filter(t=>t!==e),this.occupied.delete(e.x+","+e.y),this.mines=this.mines.filter(t=>t.owner!==e.x+","+e.y)}startWave(){if(this.state!=="build")return!1;this.wave++,this.offer=null,this.waveMods=this.nextMods,this.nextMods={slow:0,dmg:0},this.wave===1&&this.cc.teddy&&(this.waveMods.slow=Math.min(.5,this.waveMods.slow+.2*this.cc.teddy)),this.queue=this.preview||[];let e=this.waveRng(this.wave,24605),t=this.queue.length?this.queue[this.queue.length-1][0]:10;this.night>=2&&e()<.18&&(this.queue=this.queue.concat([[2+e()*Math.max(1,t-2),"gold",1]]).sort((i,s)=>i[0]-s[0])),this.phonePlan=[],this.night>=2&&e()<.5&&this.phonePlan.push([3+e()*Math.max(2,t*.6),this.pickPhone(e)]),this.night>=8&&e()<.35&&this.phonePlan.push([6+e()*Math.max(2,t*.7),this.pickPhone(e)]),this.phonePlan.sort((i,s)=>i[0]-s[0]),this.phoneR=this.waveRng(this.wave,51729),this.prog=[],this.waveTime=0;for(let i of this.towers)i.type==="traumfaenger"&&(i.charges=Ta(i.type,i.level,i.path).charges);return this.state="wave",!0}spawnGhost(e,t,i,s){let r=Be[e],a,o=0;if(i)a=i.route,o=i.d;else{let p=Math.floor(this.r()*this.level.spawns.length),d=this.routesBySpawn[p];a=r.flies?this.flyRoute(p):d[Math.floor(this.r()*d.length)]}let l=Math.round(r.hp*t*(1+this.gmod(e,"hp"))),c={id:this.nextId++,type:e,hp:l,max:l,route:a,d:o,extra:!!s,slow:0,stun:0,burn:0,burnDps:0,mark:0,visible:!r.invisible,shield:r.shield?Math.round(l*r.shield):0,shieldMax:r.shield?Math.round(l*r.shield):0,speed:r.speed*(.92+this.r()*.16)*(1+Math.min(.2,.01*(this.night-1)))*(1+this.gmod(e,"speed")),hpMul:t,x:0,y:0,alive:!0,summoned:0};this.place(c),this.ghosts.push(c);let u=!i&&!this.seen.has(e);return this.seen.add(e),this.events.push({t:i?"split":"spawn",g:c,isNew:u}),c}place(e){let t=e.route.tiles,i=Math.min(t.length-2,Math.floor(e.d)),s=Math.min(1,e.d-i),r=t[i],a=t[i+1];e.x=r[0]+(a[0]-r[0])*s,e.y=r[1]+(a[1]-r[1])*s,e.left=t.length-1-e.d}hurt(e,t,i,s={}){if(!e.alive||t<=0)return 0;let r=Be[e.type],a=t*(i?r.res[i]??1:1)*(1+e.mark+(e.glueT>0?e.glueMark:0))*(1+this.gmod(e.type,"dmg"));if(s.dot||(e.lastHit=this.waveTime),r.boss&&s.bossMul&&(a*=s.bossMul),e.bf&&e.bf.news>0&&(a*=1-Math.min(.6,.3*this.diff.buff)),e.tsh>0){let o=Math.min(e.tsh,a);e.tsh-=o,a-=o}if(e.shield>0){let o=s.shieldMul||1,l=Math.min(e.shield,a*o);e.shield-=l,a-=l/o,e.shield<=0&&this.events.push({t:"shieldBreak",g:e})}return e.hp-=a,e.hp<=0&&this.kill(e),a}kill(e,t=!1){e.alive=!1;let i=Be[e.type],s=(i.gold?40+8*this.night:i.reward*this.diff.mut)*(e.extra?0:1);i.gold||this.prog.push(e.d/(e.route.tiles.length-1)),this.mut+=Math.round(s*(this.weather==="nebel"?1.15:1)*Math.pow(1.15,this.cc.stein||0)),i.gold?this.stats.gold++:this.stats.killed++,this.events.push({t:"die",g:e});let r=t?0:i.splits||i.burst||0;for(let a=0;a<r;a++)this.spawnGhost("fluester",e.hpMul*(i.burst?.5:.8),{route:e.route,d:Math.max(0,e.d-.18*a)},e.extra)}inRange(e,t,i=!0){let s=[];for(let r of this.ghosts)r.alive&&(!i||r.visible)&&(r.x-e.x)**2+(r.y-e.y)**2<=t*t&&s.push(r);return s}sortFor(e,t){let i=e.type==="lampe"&&e.target==="first"&&!e.userSet?"strong":e.target,s=i==="strong"?r=>-(r.hp+r.shield):i==="last"?r=>-r.left:r=>r.left;return t.slice().sort((r,a)=>s(r)-s(a))}step(e){if(this.state==="wave"){for(this.waveTime+=e;this.queue.length&&this.queue[0][0]<=this.waveTime;){let[,t,i,s]=this.queue.shift();this.spawnGhost(t,i,null,s)}for(;this.phonePlan&&this.phonePlan.length&&this.phonePlan[0][0]<=this.waveTime;){let[,t]=this.phonePlan.shift(),i=this.placePhone(t);i&&(this.phones.push(i),this.events.push({t:"phone",p:i}))}this.stepPhones(e),this.light.t>0&&(this.light.t=Math.max(0,this.light.t-e));for(let t of this.ghosts)t.slow=0,t.mark=0,t.visible=!Be[t.type].invisible&&!(t.bf&&t.bf.feed>0)||this.light.t>0;for(let t of this.towers){let i=this.stats_(t),s=yt[t.type].kind;if(s==="aura"){for(let r of this.inRange(t,i.range,!1))r.slow=Math.max(r.slow,i.slow*(1-(Be[r.type].slowRes||0)));if(i.pause&&(t.cd2-=e,t.cd2<=0)){let r=this.sortFor({type:"x",target:"strong"},this.inRange(t,i.range).filter(a=>!Be[a.type].boss))[0];r&&(r.stun=Math.max(r.stun,i.pause),t.cd2=4,this.events.push({t:"pause",tower:t,g:r}))}t.pulseCd=(t.pulseCd||0)-e,t.pulseCd<=0&&(t.pulseCd=2.5,this.events.push({t:"pulse",tower:t,range:i.range}))}else if(s==="support")for(let r of this.inRange(t,i.range,!1))r.visible=!0,r.mark=Math.max(r.mark,i.mark);else if(s==="zone"){let r=this.inRange(t,i.range,!1);for(let a of r)a.slow=Math.max(a.slow,i.slow*(1-(Be[a.type].slowRes||0))),a.mark=Math.max(a.mark,i.mark),this.hurt(a,i.dmg*e,i.dtype,{dot:!0}),a.alive&&Be[a.type].flies&&!a.grounded&&(a.grounded=!0,a.stun=Math.max(a.stun,i.ground),this.events.push({t:"ground",tower:t,g:a}));if(i.star&&(t.cd2-=e,t.cd2<=0)){let a=this.sortFor({type:"x",target:"strong"},r.filter(o=>o.alive))[0];a&&(t.cd2=3,t.aim=a,this.hurt(a,i.star,i.dtype,{}),this.events.push({t:"star",tower:t,to:{x:a.x,y:a.y},g:a}))}}else if(s==="catch"&&t.charges>0){let r=this.sortFor({type:"x",target:"strong"},this.inRange(t,i.range,!1).filter(a=>!Be[a.type].boss&&!Be[a.type].gold))[0];r&&(t.charges--,this.events.push({t:"catch",tower:t,g:r,to:{x:r.x,y:r.y}}),this.kill(r,!0),i.heal&&(this.ruhe=Math.min(this.maxRuhe,this.ruhe+i.heal)))}}for(let t of this.towers){let i=this.stats_(t),s=yt[t.type];if(s.kind==="aura"||s.kind==="support"||s.kind==="zone"||s.kind==="catch"||s.kind==="buff"||(t.cd-=e,t.cd>0))continue;if(s.kind==="mine"){let o=t.x+","+t.y;if(this.mines.filter(c=>c.owner===o).length<i.mines){let c=this.pathTilesNear(t,i.range).filter(([u,p])=>!this.mines.some(d=>d.x===u&&d.y===p));if(c.length){let[u,p]=c[Math.floor(this.mineR()*c.length)],d={x:u,y:p,owner:o};this.mines.push(d),this.events.push({t:"mine",tower:t,m:d}),t.cd=1/i.rate;continue}}t.cd=.3;continue}if(s.kind==="sleep"){let o=this.inRange(t,i.range,!1).filter(l=>Be[l.type].slowRes!==1&&!(l.sleepImm>0));if(!o.length){t.cd=.2;continue}t.cd=1/i.rate;for(let l of o)l.stun=Math.max(l.stun,i.sleep),l.sleepImm=i.sleep+2.5;this.events.push({t:"sleep",tower:t,range:i.range,n:o.length});continue}if(s.kind==="drone"){let o=this.dronePos(t,i),l=new Set;for(let c of o)for(let u of this.ghosts)u.alive&&u.visible&&!l.has(u)&&(u.x-c.x)**2+(u.y-c.y)**2<=i.hitR*i.hitR&&l.add(u);if(!l.size){t.cd=.08,t.aim=null;continue}t.cd=1/i.rate;for(let c of l)this.hurt(c,i.dmg*(Be[c.type].flies?2:1),i.dtype,{});t.aim=[...l][0],this.events.push({t:"drone",tower:t,pos:o});continue}let r=this.inRange(t,i.range);if(!r.length){t.aim=null;continue}t.cd=1/i.rate;let a={bossMul:i.bossMul,shieldMul:i.shieldMul};if(s.kind==="splash"){for(let o of r)this.hurt(o,i.dmg,i.dtype,a);this.events.push({t:"splash",tower:t,range:i.range})}else if(s.kind==="chain"){let o=this.sortFor(t,r)[0],l=[],c={x:t.x,y:t.y};for(let u=0;u<i.chain&&o;u++){l.push(o),this.events.push({t:"chain",tower:t,from:{...c},to:{x:o.x,y:o.y},first:u===0}),this.hurt(o,i.dmg*Math.pow(.88,u),i.dtype,a),i.stun&&Be[o.type].slowRes!==1&&(o.stun=Math.max(o.stun,i.stun)),c={x:o.x,y:o.y};let p=o;o=this.ghosts.filter(d=>d.alive&&d.visible&&!l.includes(d)&&(d.x-p.x)**2+(d.y-p.y)**2<2.6).sort((d,h)=>(d.x-p.x)**2+(d.y-p.y)**2-((h.x-p.x)**2+(h.y-p.y)**2))[0]}t.aim=l[0]}else if(s.kind==="snipe"){let o=r.filter(c=>(c.x-t.x)**2+(c.y-t.y)**2>=i.minRange*i.minRange&&this.clearSight(t,c));if(!o.length){t.aim=null,t.cd=.2;continue}let l=this.sortFor(t,o)[0];if(t.aim=l,this.hurt(l,i.dmg,i.dtype,a),i.stun&&l.alive&&Be[l.type].slowRes!==1&&(l.stun=Math.max(l.stun,i.stun)),i.splash)for(let c of this.ghosts)c!==l&&c.alive&&(c.x-l.x)**2+(c.y-l.y)**2<1.44&&this.hurt(c,i.dmg*i.splash,i.dtype,a);i.execute&&l.alive&&!Be[l.type].boss&&l.hp/l.max<i.execute&&(l.hp=0,this.kill(l)),this.events.push({t:"snipe",tower:t,to:{x:l.x,y:l.y},g:l})}else if(s.kind==="beam"){let o=this.sortFor(t,r)[0];if(t.aim=o,i.pierce){let l=o.x-t.x,c=o.y-t.y,u=Math.hypot(l,c)||1,p=l/u,d=c/u;for(let h of this.ghosts){if(!h.alive||!h.visible)continue;let m=h.x-t.x,x=h.y-t.y,f=m*p+x*d;f<0||f>i.range||Math.abs(m*d-x*p)<.45&&this.hurt(h,i.dmg,i.dtype,a)}this.events.push({t:"beam",tower:t,to:{x:t.x+p*i.range,y:t.y+d*i.range},wide:!0})}else this.hurt(o,i.dmg,i.dtype,a),this.events.push({t:"beam",tower:t,to:{x:o.x,y:o.y},g:o})}else if(s.kind==="ignite"){let o=this.sortFor(t,r)[0];t.aim=o,this.hurt(o,i.dmg,i.dtype,a);let l=c=>{c.alive&&(c.heatMax=Math.max(c.heatMax||0,i.stacks),c.heat=Math.min(c.heatMax,(c.heat||0)+1),c.heatT=4,c.heatDps=Math.max(c.heatDps||0,i.heat))};l(o),i.spread&&this.ghosts.filter(c=>c!==o&&c.alive&&(c.x-o.x)**2+(c.y-o.y)**2<1.44).slice(0,i.spread).forEach(l),this.events.push({t:"shot",tower:t,to:{x:o.x,y:o.y},g:o})}else if(s.kind==="charge"){let o=this.sortFor(t,r).slice(0,i.targets);t.aim=o[0];for(let l of o)this.hurt(l,i.dmg,i.dtype,a),l.alive&&Be[l.type].slowRes!==1&&(l.stun=Math.max(l.stun,i.stunAll)),this.events.push({t:"chain",tower:t,from:{x:t.x,y:t.y},to:{x:l.x,y:l.y},first:l===o[0]});this.events.push({t:"ring",tower:t,range:i.range})}else{let o=this.sortFor(t,r).slice(0,i.targets);t.aim=o[0];for(let l of o)this.hurt(l,i.dmg,i.dtype,a),i.burn&&l.alive&&(l.burn=3,l.burnDps=Math.max(l.burnDps,i.burn)),this.events.push({t:"shot",tower:t,to:{x:l.x,y:l.y},g:l})}}for(let t of this.ghosts){if(!t.alive)continue;let i=Be[t.type];if(t.burn>0){if(t.burn-=e,this.hurt(t,t.burnDps*e,"licht",{dot:!0}),!t.alive)continue;t.burn<=0&&(t.burnDps=0)}if(t.heatT>0){if(t.heatT-=e,this.hurt(t,t.heat*t.heatDps*e,"waerme",{dot:!0}),!t.alive)continue;t.heatT<=0&&(t.heat=0,t.heatDps=0)}if(t.glueT>0&&(t.glueT-=e),t.sleepImm>0&&(t.sleepImm-=e),i.heal&&(t.healCd=(t.healCd||0)-e,t.healCd<=0)){t.healCd=1;for(let s of this.ghosts)s!==t&&s.alive&&!Be[s.type].boss&&(s.x-t.x)**2+(s.y-t.y)**2<2.25&&(s.hp=Math.min(s.max,s.hp+s.max*i.heal));this.events.push({t:"heal",g:t})}if(i.summon){let s=t.hp/t.max,r=i.summonAt||[.5,.25];if(t.summoned<r.length&&s<r[t.summoned]){t.summoned++;let a=t.hpMul/(.7+this.night*.08)*1.1*(i.summonAt?1/2.6:1),o=i.summonAt?8:5;for(let l=0;l<o;l++)this.spawnGhost(l<3?"gruebel":"fluester",a,{route:t.route,d:Math.max(0,t.d-.5-l*.3)},t.extra);this.events.push({t:"summon",g:t})}}if(t.stun>0){t.stun-=e;continue}if(t.d+=t.speed*this.speedMul(t)*e,t.d>=t.route.tiles.length-1){t.alive=!1;let s=i.harm;if(i.gold){this.events.push({t:"goldGone",g:t});continue}this.ruhe=Math.max(0,this.ruhe-s),this.prog.push(1),this.stats.leaked++,(this.leakTypes||(this.leakTypes={}))[t.type]=(this.leakTypes[t.type]||0)+1,this.events.push({t:"leak",g:t,harm:s});continue}this.place(t),this.mines.length&&!i.flies&&this.checkMines(t)}if(this.ghosts=this.ghosts.filter(t=>t.alive),this.ruhe<=0){this.state="lost";return}!this.queue.length&&!this.ghosts.length&&(this.mut+=zh(this.wave),this.phones=[],this.phonePlan=[],this.light.t=0,this.waveMods={slow:0,dmg:0},this.adapt(),this.preview=this.wave<this.waves?this.makeWave(this.wave+1):null,this.preview&&this.extraShadows&&ep(this.preview,this.extraShadows,this.scale),this.wave>=this.waves?this.state="won":(this.state="build",this.rollOffer()),this.events.push({t:"waveEnd",wave:this.wave}))}}speedMul(e){let t=1-e.slow;if(e.glueT>0&&(t*=.5),this.light.t>0&&(t*=.5),this.weather==="regen"&&(t*=.92),this.waveMods.slow&&(t*=1-this.waveMods.slow),e.bf){let i=this.diff.buff;e.bf.msg>0&&(t*=1+.4*i),e.bf.alarm>0&&(t*=1+.25*i)}return t}pathTilesNear(e,t){let i=[],s=this.level,r=Math.ceil(t);for(let a=e.y-r;a<=e.y+r;a++)for(let o=e.x-r;o<=e.x+r;o++){if((o-e.x)**2+(a-e.y)**2>t*t)continue;this.tileAt(o,a)===tp&&i.push([o,a])}return i}checkMines(e){for(let t=0;t<this.mines.length;t++){let i=this.mines[t];if((e.x-i.x)**2+(e.y-i.y)**2>.2)continue;let[s,r]=i.owner.split(",").map(Number),a=this.towerAt(s,r);if(this.mines.splice(t,1),!a)return;let o=this.stats_(a);for(let l of this.ghosts)!l.alive||Be[l.type].flies||(l.x-i.x)**2+(l.y-i.y)**2>o.blast*o.blast||(this.hurt(l,o.dmg,o.dtype,{}),o.glue&&l.alive&&(l.glueT=o.glue,l.glueMark=.2));this.events.push({t:"boom",tower:a,m:i,blast:o.blast,glue:!!o.glue});return}}dronePos(e,t){let i=[],s=(this.waveTime||0)*1.6*t.spin+e.id;for(let r=0;r<t.drones;r++){let a=s+r*Math.PI*2/t.drones;i.push({x:e.x+Math.cos(a)*t.orbit,y:e.y+Math.sin(a)*t.orbit})}return i}clearSight(e,t){let i=t.x-e.x,s=t.y-e.y,r=Math.ceil(Math.hypot(i,s)*4);for(let a=1;a<r;a++){let o=Math.round(e.x+i*a/r),l=Math.round(e.y+s*a/r);if((o!==e.x||l!==e.y)&&this.tileAt(o,l)===si)return!1}return!0}sightShare(e,t,i=0){let s=0,r=0;for(let a of this.level.routes)for(let[o,l]of a.tiles)(o-e)**2+(l-t)**2<i*i||(s++,this.clearSight({x:e,y:t},{x:o,y:l})&&r++);return s?r/s:0}flyRoute(e){var t;return(t=this.flyRoutes||(this.flyRoutes=[]))[e]||(t[e]=(()=>{let[i,s]=this.level.spawns[e],[r,a]=this.level.goal,o=Math.max(2,Math.ceil(Math.hypot(r-i,a-s)*2)),l=[];for(let c=0;c<=o;c++)l.push([i+(r-i)*c/o,s+(a-s)*c/o]);return{spawn:e,tiles:l,len:l.length,fly:!0}})()),this.flyRoutes[e]}adapt(){if(!this.prog.length)return;let e=this.prog.reduce((i,s)=>i+s,0)/this.prog.length;if(this.lastProg=e,!this.diff.adapt)return;let t=Math.max(-wr.step,Math.min(wr.step,(wr.target-e)*wr.gain));this.diff.noDown&&(t=Math.max(0,t)),this.scale=Math.min(this.diff.max,Math.max(wr.min,this.scale+t))}makeWave(e){return $v(this.night,e,this.r,this.scale,this.diff.count,this.isLocked("tagebuch")?["verdraengt"]:[])}pickPhone(e){let t=Object.entries(qt).filter(([a,o])=>this.night>=o.from&&!(a==="feed"&&this.isLocked("tagebuch"))),i=(this.wave-1)/Math.max(1,this.waves-1),s=t.map(([a,o],l)=>o.w*(1+i*l*.5)),r=e()*s.reduce((a,o)=>a+o,0);for(let a=0;a<t.length;a++)if(r-=s[a],r<=0)return t[a][0];return t[t.length-1][0]}stepPhones(e){for(let t of this.phones){let i=qt[t.kind];if(t.cd-=e,t.cd>0)continue;t.cd=i.every;let s=this.ghosts.filter(r=>r.alive&&(i.global||(t.x-r.x)**2+(t.y-r.y)**2<Tr*Tr));for(let r of s)this.buff(r,t.kind);this.events.push({t:"ping",p:t,n:s.length})}for(let t of this.ghosts)if(t.bf)for(let i in t.bf)t.bf[i]<=0||(t.bf[i]-=e,t.bf[i]<=0&&(t.bf[i]=0,i==="call"&&(t.tsh=0)))}buff(e,t){let i=qt[t],s=e.bf||(e.bf={}),r=this.diff;s[t]=r.perm?1/0:Math.max(s[t]||0,i.dur*r.dur*(Be[e.type].boss?.5:1)),t==="call"&&(e.tshMax=Math.round(e.max*.3*r.buff),e.tsh=Math.max(e.tsh||0,e.tshMax)),t==="news"&&(e.hp=Math.min(e.max,e.hp+e.max*.2*r.buff))}activeBuffs(){let e={};for(let t of this.ghosts)if(t.alive&&t.bf){for(let i in t.bf)if(t.bf[i]>0){let s=e[i]||(e[i]={n:0,t:0});s.n++,s.t=Math.max(s.t,t.bf[i])}}return e}placePhone(e="msg"){let t=this.level,i=this.phoneR||Math.random,s=[];for(let o of t.routes)for(let[l,c]of o.tiles.slice(2,-2))for(let[u,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=l+u,h=c+p;this.tileAt(d,h)===Wi&&!this.occupied.has(d+","+h)&&!this.phoneAt(d,h)&&s.push([d,h])}if(!s.length)return null;let[r,a]=s[Math.floor(i()*s.length)];return{x:r,y:a,id:this.nextId++,kind:e,cd:1.5}}};var ai=null,Er=null,Hl=!1;try{Hl=localStorage.getItem("nachtlicht-mute")==="1"}catch{}var op={};function Zv(){if(!ai){let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;ai=new n,Er=ai.createGain(),Er.gain.value=.25,Er.connect(ai.destination)}return ai.state==="suspended"&&ai.resume(),ai}function Ke(n,e,{type:t="sine",vol:i=.3,slide:s=0,delay:r=0}={}){let a=Zv();if(!a)return;let o=a.currentTime+r,l=a.createOscillator(),c=a.createGain();l.type=t,l.frequency.setValueAtTime(n,o),s&&l.frequency.exponentialRampToValueAtTime(Math.max(30,n*s),o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(Er),l.start(o),l.stop(o+e+.02)}var jv={shot:()=>Ke(880+Math.random()*120,.06,{type:"triangle",vol:.05}),beam:()=>Ke(1300,.18,{type:"sawtooth",vol:.04,slide:.5}),chain:()=>Ke(1600+Math.random()*300,.08,{type:"square",vol:.025}),pop:()=>Ke(520+Math.random()*200,.16,{vol:.08,slide:2.2}),leak:()=>{Ke(110,.5,{type:"sawtooth",vol:.12,slide:.6}),Ke(70,.35,{vol:.2,delay:.05})},build:()=>{Ke(440,.08,{type:"triangle",vol:.1}),Ke(660,.12,{type:"triangle",vol:.1,delay:.06})},sell:()=>Ke(660,.18,{type:"triangle",vol:.08,slide:.5}),no:()=>Ke(160,.12,{type:"square",vol:.05}),start:()=>{Ke(220,.5,{vol:.08,slide:1.5})},wave:()=>[523,659,784].forEach((n,e)=>Ke(n,.25,{type:"triangle",vol:.07,delay:e*.09})),boss:()=>{Ke(55,1.4,{type:"sawtooth",vol:.12,slide:.8}),Ke(58,1.4,{type:"sawtooth",vol:.1,slide:.8})},win:()=>[392,523,659,784,1046].forEach((n,e)=>Ke(n,.5,{type:"triangle",vol:.08,delay:e*.12})),phone:()=>{Ke(1320,.07,{type:"square",vol:.04}),Ke(1320,.07,{type:"square",vol:.04,delay:.12})},ping:()=>{Ke(1760,.05,{type:"sine",vol:.035}),Ke(2200,.06,{type:"sine",vol:.03,delay:.07})},alarm:()=>{for(let n=0;n<4;n++)Ke(n%2?1046:1318,.09,{type:"square",vol:.035,delay:n*.11})},phoneOff:()=>Ke(500,.08,{type:"triangle",vol:.06,slide:.6}),light:()=>{Ke(1800,.03,{type:"square",vol:.06}),Ke(260,.6,{vol:.08,slide:1.4,delay:.03})},gold:()=>[784,988,1175,1568].forEach((n,e)=>Ke(n,.18,{type:"triangle",vol:.07,delay:e*.05})),heart:()=>{Ke(60,.12,{vol:.25,slide:.7}),Ke(55,.12,{vol:.18,slide:.7,delay:.18})},thunder:()=>{Ke(45,1.6,{type:"sawtooth",vol:.06,slide:.6}),Ke(70,.9,{type:"square",vol:.03,slide:.5,delay:.1})},charm:()=>[659,784,1046].forEach((n,e)=>Ke(n,.3,{type:"sine",vol:.08,delay:e*.08})),ach:()=>[523,784,1046,1318].forEach((n,e)=>Ke(n,.22,{type:"triangle",vol:.07,delay:e*.07})),clear:()=>Ke(300,.2,{type:"triangle",vol:.08,slide:1.8}),lullaby:()=>[784,659,587,523].forEach((n,e)=>Ke(n,.22,{type:"sine",vol:.05,delay:e*.13})),ring:()=>{for(let n=0;n<6;n++)Ke(n%2?2093:2349,.05,{type:"square",vol:.025,delay:n*.05})},boom:()=>{Ke(90+Math.random()*30,.25,{type:"sawtooth",vol:.07,slide:.4}),Ke(400,.08,{vol:.05,slide:.3})},blub:()=>Ke(240+Math.random()*60,.12,{vol:.05,slide:1.8}),catch:()=>[523,698,880].forEach((n,e)=>Ke(n,.2,{type:"sine",vol:.06,delay:e*.06})),star:()=>Ke(2600,.3,{type:"sine",vol:.04,slide:.3}),buzz:()=>Ke(180+Math.random()*40,.08,{type:"sawtooth",vol:.02}),lose:()=>[300,240,190,150].forEach((n,e)=>Ke(n,.45,{type:"sawtooth",vol:.06,delay:e*.18}))};function ke(n){if(Hl)return;let e=performance.now();if(!(e-(op[n]||0)<45)){op[n]=e;try{jv[n]?.()}catch{}}}function cp(n){Hl=n;try{localStorage.setItem("nachtlicht-mute",n?"1":"0")}catch{}}var Gh=()=>Hl,Fs=null,lp=!1;function Vh(n){n===lp||!ai||(lp=n,Fs||(Fs=ai.createBiquadFilter(),Fs.type="lowpass",Fs.frequency.value=2e4,Er.disconnect(),Er.connect(Fs),Fs.connect(ai.destination)),Fs.frequency.setTargetAtTime(n?900:2e4,ai.currentTime,.4))}var Ra={de:"Deutsch",en:"English",es:"Espa\xF1ol",fr:"Fran\xE7ais"},Kv={de:"de-DE",en:"en-US",es:"es-ES",fr:"fr-FR"};function up(){let n=typeof navigator<"u"&&(navigator.languages||[navigator.language])||[];for(let e of n){let t=String(e||"").slice(0,2).toLowerCase();if(Ra[t])return t}return"de"}var hp={de:{sNight:"Nacht",sWave:"Welle",sRuhe:"Ruhe",sMut:"Mut",locked:"gesperrt",nightMods:"Turmpreise heute Nacht:",ghostMods:"Geister heute Nacht:",fSight:"Sieht vom Weg",allGhosts:"Alle",gHp:"Leben",gSpeed:"Tempo",gArmor:"Panzer",gPrice:"Preis",gDmgLess:"nehmen {p} % weniger Schaden",gDmgMore:"nehmen {p} % mehr Schaden",ghostModsBanner:"Die Geister haben heute eigene St\xE4rken und Schw\xE4chen, siehe oben links.",lockedTip:"{name} ist heute Nacht gesperrt.",tileGood:"Buff",tileBad:"Debuff",tileTip:"Besonderes Feld \xB7 {k} ({r}): {v} {s} f\xFCr den Turm hier.",tileHere:"{v} {s} auf diesem Feld.",tilesBanner:"{n} besondere Felder leuchten heute Nacht.",towerUpBanner:"{name} kostet heute {p} % mehr.",towerDownBanner:"{name} kostet heute {p} % weniger.",towerLockBanner:"{name} ist heute gesperrt.",sWege:"Wege",sRoom:"Zimmer",tRuhe:"Kommt ein Geist bis zum Bett, verlierst du Ruhe. Bei 0: Panikattacke.",tMut:"Mut bekommst du f\xFCr jeden aufgel\xF6sten Geist und jede geschaffte Welle.",tWege:"Wie viele verschiedene Wege zum Bett f\xFChren",tRoom:"Kennung dieses Zimmers. Bleibt gleich, bis die Nacht geschafft ist, auch nach Neuladen.",autoLong:"automatisch",autoShort:"Auto",tAuto:"Automatisch: Die n\xE4chste Welle startet nach 4 s von selbst. Der Ring zeigt, wann.",info:"Beschreibungen",tInfo:"Beschreibungen unter den Lichtern ein- und ausblenden (I)",pause:"Pause",resume:"Weiter",speed:"Tempo \xD7{s}",gfxFull:"Grafik: voll",gfxLow:"Grafik: einfach",tGfx:"Einfache Grafik: ohne Schatten, weniger Effekte, l\xE4uft fl\xFCssiger auf schwachen Ger\xE4ten",gfxHint:"Ruckelt es? Im \u2699-Men\xFC gibt es eine einfache Grafik, die fl\xFCssiger l\xE4uft.",soundOn:"Ton an",soundOff:"Ton aus",startWave:"Welle {n} starten",waveRunning:"Welle l\xE4uft \u2026",waveLeft:"Diese Welle noch:",nextWave:"N\xE4chste Welle:",lastWaveDone:"Letzte Welle geschafft, gleich ist Morgen.",invisible:"(unsichtbar)",resLbl:"Schaden",tVer:"Live-Version",local:"(lokal)",updTitle:"Neue Version da",updText:"Es gibt eine neuere Version von Nachtlicht. Neu laden? Dein Spielstand bleibt erhalten, es geht mit der n\xE4chsten Welle weiter.",updLater:"Sp\xE4ter",updNow:"Neu laden",lang:"Sprache",bossBig:"Der gro\xDFe Albtraum ist da. Halt durch bis zum Morgen.",boss:"Ein Albtraum kommt.",newGhost:"Neu: {name}. {info}",summon:"Der Albtraum ruft Verst\xE4rkung.",waveDone:"Welle {w} geschafft \xB7 +{b} Mut",whisperBig:"Du warst nie gut genug. Du wirst es nie sein.",whisperBoss:"Was, wenn es nie aufh\xF6rt?",tapAgain:"Nochmal tippen zum Bauen.",cantBuild:"Hier kann man nicht bauen.",tapNext:"{name}: Tippe auf das n\xE4chste Feld.",tapFree:"Tippe auf ein freies Feld.",noMut:"Nicht genug Mut.",wege:({n,sp:e})=>n===1?"Ein Weg f\xFChrt zu deinem Bett.":`${n} Wege f\xFChren zu deinem Bett${e>1?`, aus ${e} Schr\xE4nken`:""}. Du musst entscheiden, was du sch\xFCtzt.`,lastNight:"Die letzte Nacht. {wege} Am Ende wartet der gro\xDFe Albtraum.",nightBanner:({n,endless:e,wege:t})=>`Nacht ${n}${e?" (endlos)":""} \xB7 ${t}`,tFirst:"Vorderster",tLast:"Hinterster",tStrong:"St\xE4rkster",close:"Schlie\xDFen",level:"Stufe",path:"Pfad",pathHint:"Ab Stufe III w\xE4hlst du einen Pfad. Das gilt bis zum Verkaufen.",fDtype:"Schadensart",fDmg:"Schaden",fRate:"pro Sekunde",fRange:"Reichweite",fSlow:"Bremst",fChain:"Spr\xFCnge",fSleep:"Schlaf",fEvery:"Alle",fHeat:"Glut/s",fStacks:"Max. Gluten",fSpread:"Gluten daneben",fMines:"Blasen",fBlast:"Explosion",fGlue:"Kleben",fStar:"Sternschnuppe",fBuffDmg:"Schaden daneben",fBuffRate:"Tempo daneben",fCharges:"F\xE4nge/Welle",fHeal:"Ruhe je Fang",fDrones:"Drohnen",fTargets:"Ziele",fBurn:"Brennen/s",fMark:"Mehr Schaden",fPause:"Anhalten",aim:"Ziel:",upgrade:"Verbessern",maxLevel:"H\xF6chste Stufe",sell:"Verkaufen",intro:"Es ist sp\xE4t, und du kannst nicht schlafen. Aus dem Schrank kriechen Gr\xFCbelgeister, Zweifel und Schatten und wollen zu deinem Bett. Stell Lichter auf, atme ruhig und halt sie auf, bis es Morgen wird.",introNote:"F\xFCnfzehn N\xE4chte bis zum Morgen, danach geht es auf Wunsch endlos weiter. Jede Nacht ist ein neues, zuf\xE4lliges Zimmer. Sp\xE4ter gibt es \xF6fter mehrere Wege zum Bett: Dann reicht dein Mut nicht f\xFCr alles, und du musst w\xE4hlen.",hBuild:"<b>Bauen:</b> Turm unten w\xE4hlen (oder 1\u20136), dann auf ein freies Feld klicken. Mit Umschalt mehrere bauen.",hTower:"<b>Turm anklicken:</b> verbessern (U), verkaufen (V), Ziel w\xE4hlen. Ab Stufe III w\xE4hlst du einen von zwei Pfaden.",hDtypes:"<b>Schadensarten:</b> Licht, Funken, W\xE4rme. Manche Geister halten eine Art besser aus.",hDtypesTouch:"Tippe auf die Geister in der Vorschau oben.",hDtypesMouse:"Fahr \xFCber die Geister in der Vorschau oben links.",hMobile:"<b>Handy:</b> Turm unten w\xE4hlen, Feld antippen (zeigt die Reichweite), nochmal tippen baut. Ein Finger dreht, zwei Finger zoomen und schieben.",hCamera:"<b>Kamera:</b> ziehen dreht, Mausrad zoomt, rechte Taste schiebt.",hKeys:"<b>Leertaste</b> pausiert, <b>Enter</b> startet die n\xE4chste Welle, <b>F</b> \xE4ndert das Tempo, <b>I</b> blendet die Beschreibungen ein und aus.",cont:({n,w:e})=>`Weiter bei Nacht ${n}${e?`, Welle ${e}`:""}`,newRun:"Nacht 1 beginnen",board:"Bestenliste",best:"L\xE4ngste \xFCberstandene Nacht: {n}",bestDone:" \xB7 Du hast den Morgen schon einmal erreicht.",boardNote:"Sortiert nach \xFCberstandenen N\xE4chten, dann Welle, dann wenig verlorener Ruhe. \u2600 = den Morgen erreicht.",lbLabel:"In die Bestenliste eintragen:",lbPh:"Dein Name",lbSend:"Eintragen",lbNeedName:"Gib einen Namen ein.",lbSending:"Wird eingetragen \u2026",lbDone:"Eingetragen.",lbLoading:"Bestenliste wird geladen \u2026",lbEmpty:"Noch niemand eingetragen.",cName:"Name",cDiff:"Stufe",diffTitle:"Schwierigkeit",diffNote:"Eine andere Stufe startet einen neuen Durchlauf ab Nacht 1. Zur\xFCck \xE4ndert nichts.",menuDiff:"Schwierigkeit: {d}",cNights:"N\xE4chte",cWave:"Welle",cLeaked:"Ruhe verloren",morning:"Den Morgen erreicht",back:"Zur\xFCck",lbUnreachable:"Bestenliste nicht erreichbar",lbWait:"Bitte kurz warten.",lbFailed:"Eintragen hat nicht geklappt.",mTitle:"Morgen.",mText1:"Die Sonne kommt durchs Fenster. Die Geister sind nicht f\xFCr immer weg, das sind sie nie. Aber du wei\xDFt jetzt, wie man das Licht anl\xE4sst.",mText2:"F\xFCnfzehn N\xE4chte. {k} Geister aufgel\xF6st, {l} kamen bis zum Bett, und du bist trotzdem aufgestanden.",mNote:"Du kannst hier aufh\xF6ren. Oder weiter wach bleiben: Ab jetzt wird jede Nacht ein bisschen dunkler, ohne Ende.",endless:"Endlos weiterspielen",restart:"Von vorn",menu:"Men\xFC",wTitle:"Die Nacht ist vorbei.",wText:({k:n,l:e})=>`Drau\xDFen wird es hell. ${n} Geister hast du aufgel\xF6st${e?`, ${e} sind bis zum Bett gekommen`:", keiner kam bis zum Bett"}.`,wCarry:"Du nimmst <b>{b} Mut</b> in die n\xE4chste Nacht mit. Sie wird dunkler.",wLast:"Die n\xE4chste Nacht ist die letzte.",nightBtn:"Nacht {n}",lTitle:"Panikattacke.",lText:"Zu viele Gedanken auf einmal. Du hast Nacht {n} bis Welle {w} durchgehalten und {k} Geister aufgel\xF6st.",lNote:"Das ist okay. Atme. Versuch es nochmal im gleichen Zimmer, oder fang von vorn an.",retry:"Nacht {n} nochmal",settings:"Men\xFC",shop:"Lichter",tShop:"Kaufmen\xFC auf- und zuklappen",catHelp:"Hilfe",descShort:"Texte",bpBtn:"\u23F8 beim Bauen",tBp:"Spiel pausiert, solange du baust",bpNote:"Solange das Fach offen ist oder du einen Turm setzt, pausiert das Spiel. Mit \u201E\u23F8 beim Bauen\u201C schaltest du das jederzeit ab.",bpKeep:"Passt so",bpOff:"Nicht pausieren",infoList:"Welle & Nacht",tInfoList:"Was noch kommt, Buffs und Preise dieser Nacht ein- und ausblenden",tInfoPin:"Anheften: Liste bleibt immer sichtbar",sWeather:"Wetter",sCharms:"Talismane",light:"Licht",tLight:"Lichtschalter: einmal pro Nacht ab Welle 3. 5 s lang sind alle Geister halb so schnell und sichtbar (L).",lightOn:"Licht an!",lightLater:"Der Lichtschalter geht ab Welle 3, einmal pro Nacht.",tonight:"heute Nacht",weatherNote:"Das Wetter wechselt jede Nacht zuf\xE4llig. Die erste Nacht ist immer klar.",phonePaused:"In der Pause geht das nicht.",phoneMsg:"Ein Handy leuchtet auf und gibt Geistern in der N\xE4he Buffs. Antippen schaltet es stumm.",buffsLbl:"Buffs:",scaleTip:"Geisterzahl passt sich an: Je weniger weit die Geister kommen, desto mehr kommen in der n\xE4chsten Welle. Zus\xE4tzliche Geister geben keinen Mut.",scaleLast:"Letzte Welle kamen sie im Schnitt {p} % weit.",k_socken:"Dreckige Socken",k_waesche:"Kleiderhaufen",k_decke:"Bettw\xE4sche",k_korb:"W\xE4schekorb",k_buecher:"B\xFCcherstapel",k_schuhe:"Schuhe",clutterDesc:"Hier kann man nicht bauen. R\xE4um auf, dann ist das Feld frei.",clearBtn:"Wegr\xE4umen",offerAuto:"Ohne Antwort startet die Welle in {s} s.",quit:"Beenden",restartNight:"Nacht neu starten",restartDaily:"Zimmer neu starten",sure:"Wirklich? Nochmal klicken",toRun:"Zum normalen Durchlauf",saveCode:"Spielstand-Code",codeInfo:"Mit diesem Code l\xE4dst du deinen Spielstand in einem anderen Browser. Er bleibt immer gleich und wird nach jeder \xC4nderung automatisch gesichert. Wer den Code kennt, kann den Spielstand laden.",codeSynced:"Zuletzt gesichert: {t}",codeSaving:"Wird gesichert \u2026",copy:"Kopieren",copied:"Kopiert",codeLoadLbl:"Code aus einem anderen Browser laden:",loadBtn:"Laden",codeBad:"Der Code hat 8 Zeichen.",codeWarn:"Der Spielstand in diesem Browser wird ersetzt.",codeNone:"Zu diesem Code gibt es keinen Spielstand.",offerTitle:"Zwischendurch",take:"Annehmen",skip:"Lieber nicht",weatherBanner:"{name}: {info}",charmTitle:"Such dir einen Talisman aus",charmEff:"wirkt {e}\xD7",charmNote:"Talismane gelten bis zum Ende dieses Durchlaufs und lassen sich stapeln. Jeder weitere gleiche wirkt nur halb so stark, und was du schon hast, kommt seltener. Du kannst bis zum Start der n\xE4chsten Nacht umw\xE4hlen.",charmNone:"Noch keine Talismane.",charmPicked:"Mitgenommen: {name}",daily:"T\xE4gliches Zimmer",dailyNote:"Ein Zimmer pro Tag, f\xFCr alle gleich: Nacht {n} ohne Mitgebrachtes. Pro Name z\xE4hlt dein bester Versuch.",dailyBanner:"T\xE4gliches Zimmer {day} \xB7 {wege}",dailyWon:"Zimmer geschafft!",dailyLost:"Vorbei.",dailyText:"Welle {w} von {n}, {r} Ruhe \xFCbrig, {k} Geister aufgel\xF6st.",dailyAgain:"Nochmal versuchen",dailyTomorrow:"Morgen gibt es ein neues Zimmer.",boardAll:"Gesamt",lbAllLvl:"Alle",liveTag:"live",liveTip:"Dieser Run l\xE4uft gerade, der Stand wird nach jeder Welle aktualisiert.",liveName:"Name f\xFCr die Bestenliste (optional): Dein Run steht dann live drin und wird nach jeder Welle aktualisiert.",boardToday:"Heute",cRuhe:"Ruhe",achTitle:"Errungenschaften",achUnlocked:"Errungenschaft: {name}",hNew:"<b>Nachts:</b> Lichtschalter (L) einmal pro Nacht, Kram anklicken zum Wegr\xE4umen, leuchtende Handys antippen. Zwischen den Wellen gibt es manchmal Angebote, nach jeder Nacht einen Talisman."},en:{sNight:"Night",sWave:"Wave",sRuhe:"Calm",sMut:"Courage",locked:"locked",nightMods:"Tower prices tonight:",ghostMods:"Ghosts tonight:",fSight:"Path in sight",allGhosts:"All",gHp:"life",gSpeed:"speed",gArmor:"armor",gPrice:"price",gDmgLess:"take {p} % less damage",gDmgMore:"take {p} % more damage",ghostModsBanner:"Tonight the ghosts have their own strengths and weaknesses, see top left.",lockedTip:"{name} is locked tonight.",tileGood:"buff",tileBad:"debuff",tileTip:"Special tile \xB7 {k} ({r}): {v} {s} for the tower here.",tileHere:"{v} {s} on this tile.",tilesBanner:"{n} special tiles glow tonight.",towerUpBanner:"{name} costs {p} % more tonight.",towerDownBanner:"{name} costs {p} % less tonight.",towerLockBanner:"{name} is locked tonight.",sWege:"Paths",sRoom:"Room",tRuhe:"When a ghost reaches your bed, you lose calm. At 0: panic attack.",tMut:"You earn courage for every ghost you dissolve and every wave you survive.",tWege:"How many different paths lead to the bed",tRoom:"ID of this room. Stays the same until you finish the night, even after reloading.",autoLong:"automatic",autoShort:"Auto",tAuto:"Automatic: the next wave starts by itself after 4 s. The ring shows when.",info:"Descriptions",tInfo:"Show or hide descriptions under the lights (I)",pause:"Pause",resume:"Resume",speed:"Speed \xD7{s}",gfxFull:"Graphics: full",gfxLow:"Graphics: simple",tGfx:"Simple graphics: no shadows, fewer effects, runs smoother on weak devices",gfxHint:"Choppy? The \u2699 menu has simple graphics that run smoother.",soundOn:"Sound on",soundOff:"Sound off",startWave:"Start wave {n}",waveRunning:"Wave running \u2026",waveLeft:"Left this wave:",nextWave:"Next wave:",lastWaveDone:"Last wave done, morning is almost here.",invisible:"(invisible)",resLbl:"Damage",tVer:"Live version",local:"(local)",updTitle:"New version available",updText:"There is a newer version of Nachtlicht. Reload? Your progress is kept and you continue with the next wave.",updLater:"Later",updNow:"Reload",lang:"Language",bossBig:"The Great Nightmare is here. Hold on until morning.",boss:"A nightmare is coming.",newGhost:"New: {name}. {info}",summon:"The nightmare calls for backup.",waveDone:"Wave {w} done \xB7 +{b} courage",whisperBig:"You were never good enough. You never will be.",whisperBoss:"What if it never stops?",tapAgain:"Tap again to build.",cantBuild:"You can\u2019t build here.",tapNext:"{name}: tap the next tile.",tapFree:"Tap a free tile.",noMut:"Not enough courage.",wege:({n,sp:e})=>n===1?"One path leads to your bed.":`${n} paths lead to your bed${e>1?`, from ${e} closets`:""}. You have to decide what to protect.`,lastNight:"The last night. {wege} The Great Nightmare waits at the end.",nightBanner:({n,endless:e,wege:t})=>`Night ${n}${e?" (endless)":""} \xB7 ${t}`,tFirst:"First",tLast:"Last",tStrong:"Strongest",close:"Close",level:"Level",path:"Path",pathHint:"From level III you pick a path. It stays until you sell.",fDtype:"Damage type",fDmg:"Damage",fRate:"per second",fRange:"Range",fSlow:"Slows",fChain:"Jumps",fSleep:"Sleep",fEvery:"Every",fHeat:"Ember/s",fStacks:"Max embers",fSpread:"Embers nearby",fMines:"Bubbles",fBlast:"Blast",fGlue:"Sticky",fStar:"Shooting star",fBuffDmg:"Damage nearby",fBuffRate:"Speed nearby",fCharges:"Catches/wave",fHeal:"Calm per catch",fDrones:"Drones",fTargets:"Targets",fBurn:"Burn/s",fMark:"Extra damage",fPause:"Freeze",aim:"Target:",upgrade:"Upgrade",maxLevel:"Max level",sell:"Sell",intro:"It\u2019s late and you can\u2019t sleep. Brooding ghosts, doubts and shadows crawl out of the closet and head for your bed. Set up lights, breathe calmly and hold them off until morning.",introNote:"Fifteen nights until morning, then you can keep going endlessly if you like. Every night is a new, random room. Later there are more often several paths to the bed: your courage won\u2019t cover everything, and you have to choose.",hBuild:"<b>Build:</b> pick a tower below (or 1\u20136), then click a free tile. Hold Shift to build several.",hTower:"<b>Click a tower:</b> upgrade (U), sell (V), choose a target. From level III you pick one of two paths.",hDtypes:"<b>Damage types:</b> light, sparks, warmth. Some ghosts resist one type better.",hDtypesTouch:"Tap the ghosts in the preview at the top.",hDtypesMouse:"Hover the ghosts in the preview at the top left.",hMobile:"<b>Phone:</b> pick a tower below, tap a tile (shows the range), tap again to build. One finger rotates, two fingers zoom and pan.",hCamera:"<b>Camera:</b> drag rotates, mouse wheel zooms, right button pans.",hKeys:"<b>Space</b> pauses, <b>Enter</b> starts the next wave, <b>F</b> changes speed, <b>I</b> shows or hides descriptions.",cont:({n,w:e})=>`Continue at night ${n}${e?`, wave ${e}`:""}`,newRun:"Begin night 1",board:"Leaderboard",best:"Longest night survived: {n}",bestDone:" \xB7 You have reached the morning before.",boardNote:"Sorted by nights survived, then wave, then least calm lost. \u2600 = reached the morning.",lbLabel:"Add to the leaderboard:",lbPh:"Your name",lbSend:"Submit",lbNeedName:"Enter a name.",lbSending:"Submitting \u2026",lbDone:"Submitted.",lbLoading:"Loading leaderboard \u2026",lbEmpty:"Nobody here yet.",cName:"Name",cDiff:"Level",diffTitle:"Difficulty",diffNote:"Picking a difficulty starts a new run from night 1. Back changes nothing.",menuDiff:"Difficulty: {d}",cNights:"Nights",cWave:"Wave",cLeaked:"Calm lost",morning:"Reached the morning",back:"Back",lbUnreachable:"Leaderboard unreachable",lbWait:"Please wait a moment.",lbFailed:"Submitting didn\u2019t work.",mTitle:"Morning.",mText1:"The sun comes through the window. The ghosts aren\u2019t gone forever, they never are. But now you know how to keep the light on.",mText2:"Fifteen nights. {k} ghosts dissolved, {l} reached the bed, and you got up anyway.",mNote:"You can stop here. Or stay awake: from now on every night gets a little darker, without end.",endless:"Keep playing endlessly",restart:"Start over",menu:"Menu",wTitle:"The night is over.",wText:({k:n,l:e})=>`It\u2019s getting light outside. You dissolved ${n} ghosts${e?`, ${e} made it to the bed`:", none made it to the bed"}.`,wCarry:"You take <b>{b} courage</b> into the next night. It will be darker.",wLast:"The next night is the last one.",nightBtn:"Night {n}",lTitle:"Panic attack.",lText:"Too many thoughts at once. You held out in night {n} until wave {w} and dissolved {k} ghosts.",lNote:"That\u2019s okay. Breathe. Try again in the same room, or start over.",retry:"Night {n} again",settings:"Menu",shop:"Lights",tShop:"Expand or collapse the shop",catHelp:"Support",descShort:"Texts",bpBtn:"\u23F8 while building",tBp:"The game pauses while you build",bpNote:"While this drawer is open or you are placing a tower, the game pauses. Turn it off any time with \u201C\u23F8 while building\u201D.",bpKeep:"Fine",bpOff:"Don\u2019t pause",infoList:"Wave & night",tInfoList:"Show or hide what is coming, buffs and prices of this night",tInfoPin:"Pin: list always stays visible",sWeather:"Weather",sCharms:"Charms",light:"Light",tLight:"Light switch: once per night from wave 3. For 5 s all ghosts are half as fast and visible (L).",lightOn:"Lights on!",lightLater:"The light switch works from wave 3, once per night.",tonight:"tonight",weatherNote:"The weather changes randomly every night. The first night is always clear.",phonePaused:"Not while paused.",phoneMsg:"A phone lights up and buffs nearby ghosts. Tap it to silence it.",buffsLbl:"Buffs:",scaleTip:"The ghost count adapts: the less far ghosts get, the more come next wave. Extra ghosts give no courage.",scaleLast:"Last wave they got {p} % of the way on average.",k_socken:"Dirty socks",k_waesche:"Pile of clothes",k_decke:"Bedding",k_korb:"Laundry basket",k_buecher:"Stack of books",k_schuhe:"Shoes",clutterDesc:"You can\u2019t build here. Tidy up and the tile is free.",clearBtn:"Tidy up",offerAuto:"Without an answer the wave starts in {s} s.",quit:"Quit",restartNight:"Restart night",restartDaily:"Restart room",sure:"Sure? Click again",toRun:"Back to the regular run",saveCode:"Save code",codeInfo:"Use this code to load your progress in another browser. It never changes and is saved automatically after every change. Anyone who knows the code can load the save.",codeSynced:"Last saved: {t}",codeSaving:"Saving \u2026",copy:"Copy",copied:"Copied",codeLoadLbl:"Load a code from another browser:",loadBtn:"Load",codeBad:"The code has 8 characters.",codeWarn:"The progress in this browser will be replaced.",codeNone:"There is no save for this code.",offerTitle:"Meanwhile",take:"Accept",skip:"Rather not",weatherBanner:"{name}: {info}",charmTitle:"Pick a charm",charmEff:"counts {e}\xD7",charmNote:"Charms last until the end of this run and stack. Each extra copy works only half as well, and charms you already have show up less often. You can change your pick until the next night starts.",charmNone:"No charms yet.",charmPicked:"Taken: {name}",daily:"Daily room",dailyNote:"One room per day, the same for everyone: night {n} with nothing carried over. Your best attempt per name counts.",dailyBanner:"Daily room {day} \xB7 {wege}",dailyWon:"Room cleared!",dailyLost:"It\u2019s over.",dailyText:"Wave {w} of {n}, {r} calm left, {k} ghosts dissolved.",dailyAgain:"Try again",dailyTomorrow:"There\u2019s a new room tomorrow.",boardAll:"All time",lbAllLvl:"All",liveTag:"live",liveTip:"This run is in progress; it updates after every wave.",liveName:"Name for the leaderboard (optional): your run shows up live and updates after every wave.",boardToday:"Today",cRuhe:"Calm",achTitle:"Achievements",achUnlocked:"Achievement: {name}",hNew:"<b>At night:</b> light switch (L) once per night, click clutter to tidy it up, tap glowing phones. Between waves there are sometimes offers, after each night a charm."},es:{sNight:"Noche",sWave:"Oleada",sRuhe:"Calma",sMut:"Valor",locked:"bloqueada",nightMods:"Precios de torres esta noche:",ghostMods:"Fantasmas esta noche:",fSight:"Camino a la vista",allGhosts:"Todos",gHp:"vida",gSpeed:"velocidad",gArmor:"armadura",gPrice:"precio",gDmgLess:"reciben un {p} % menos de da\xF1o",gDmgMore:"reciben un {p} % m\xE1s de da\xF1o",ghostModsBanner:"Esta noche los fantasmas tienen sus propias fuerzas y debilidades, mira arriba a la izquierda.",lockedTip:"{name} est\xE1 bloqueada esta noche.",tileGood:"mejora",tileBad:"penalizaci\xF3n",tileTip:"Casilla especial \xB7 {k} ({r}): {v} {s} para la torre de aqu\xED.",tileHere:"{v} {s} en esta casilla.",tilesBanner:"{n} casillas especiales brillan esta noche.",towerUpBanner:"{name} cuesta un {p} % m\xE1s esta noche.",towerDownBanner:"{name} cuesta un {p} % menos esta noche.",towerLockBanner:"{name} est\xE1 bloqueada esta noche.",sWege:"Caminos",sRoom:"Cuarto",tRuhe:"Si un fantasma llega a tu cama, pierdes calma. Con 0: ataque de p\xE1nico.",tMut:"Ganas valor por cada fantasma que disuelves y cada oleada que superas.",tWege:"Cu\xE1ntos caminos distintos llevan a la cama",tRoom:"C\xF3digo de este cuarto. No cambia hasta que superes la noche, aunque recargues.",autoLong:"autom\xE1tico",autoShort:"Auto",tAuto:"Autom\xE1tico: la siguiente oleada empieza sola tras 4 s. El anillo muestra cu\xE1ndo.",info:"Descripciones",tInfo:"Mostrar u ocultar las descripciones de las luces (I)",pause:"Pausa",resume:"Seguir",speed:"Velocidad \xD7{s}",gfxFull:"Gr\xE1ficos: completos",gfxLow:"Gr\xE1ficos: simples",tGfx:"Gr\xE1ficos simples: sin sombras, menos efectos, va m\xE1s fluido en equipos lentos",gfxHint:"\xBFVa a tirones? En el men\xFA \u2699 hay gr\xE1ficos simples m\xE1s fluidos.",soundOn:"Sonido s\xED",soundOff:"Sonido no",startWave:"Empezar oleada {n}",waveRunning:"Oleada en curso \u2026",waveLeft:"Quedan en esta oleada:",nextWave:"Siguiente oleada:",lastWaveDone:"\xDAltima oleada superada, ya casi amanece.",invisible:"(invisible)",resLbl:"Da\xF1o",tVer:"Versi\xF3n publicada",local:"(local)",updTitle:"Nueva versi\xF3n",updText:"Hay una versi\xF3n m\xE1s nueva de Nachtlicht. \xBFRecargar? Tu partida se guarda y sigues con la siguiente oleada.",updLater:"M\xE1s tarde",updNow:"Recargar",lang:"Idioma",bossBig:"La Gran Pesadilla est\xE1 aqu\xED. Aguanta hasta el amanecer.",boss:"Se acerca una pesadilla.",newGhost:"Nuevo: {name}. {info}",summon:"La pesadilla pide refuerzos.",waveDone:"Oleada {w} superada \xB7 +{b} de valor",whisperBig:"Nunca fuiste suficiente. Nunca lo ser\xE1s.",whisperBoss:"\xBFY si nunca termina?",tapAgain:"Toca otra vez para construir.",cantBuild:"Aqu\xED no se puede construir.",tapNext:"{name}: toca la siguiente casilla.",tapFree:"Toca una casilla libre.",noMut:"No tienes suficiente valor.",wege:({n,sp:e})=>n===1?"Un camino lleva a tu cama.":`${n} caminos llevan a tu cama${e>1?`, desde ${e} armarios`:""}. Tienes que decidir qu\xE9 proteges.`,lastNight:"La \xFAltima noche. {wege} Al final espera la Gran Pesadilla.",nightBanner:({n,endless:e,wege:t})=>`Noche ${n}${e?" (sin fin)":""} \xB7 ${t}`,tFirst:"Primero",tLast:"\xDAltimo",tStrong:"M\xE1s fuerte",close:"Cerrar",level:"Nivel",path:"Rama",pathHint:"Desde el nivel III eliges una rama. Se mantiene hasta que lo vendas.",fDtype:"Tipo de da\xF1o",fDmg:"Da\xF1o",fRate:"por segundo",fRange:"Alcance",fSlow:"Frena",fChain:"Saltos",fSleep:"Sue\xF1o",fEvery:"Cada",fHeat:"Brasa/s",fStacks:"Brasas m\xE1x.",fSpread:"Brasas al lado",fMines:"Burbujas",fBlast:"Explosi\xF3n",fGlue:"Pegajoso",fStar:"Estrella fugaz",fBuffDmg:"Da\xF1o al lado",fBuffRate:"Ritmo al lado",fCharges:"Capturas/oleada",fHeal:"Calma por captura",fDrones:"Drones",fTargets:"Objetivos",fBurn:"Quemadura/s",fMark:"Da\xF1o extra",fPause:"Detener",aim:"Objetivo:",upgrade:"Mejorar",maxLevel:"Nivel m\xE1ximo",sell:"Vender",intro:"Es tarde y no puedes dormir. Del armario salen fantasmas rumiantes, dudas y sombras que quieren llegar a tu cama. Pon luces, respira con calma y detenlos hasta que amanezca.",introNote:"Quince noches hasta el amanecer; despu\xE9s, si quieres, sigues sin fin. Cada noche es un cuarto nuevo y aleatorio. M\xE1s adelante suele haber varios caminos a la cama: tu valor no alcanza para todo y tendr\xE1s que elegir.",hBuild:"<b>Construir:</b> elige una torre abajo (o 1\u20136) y haz clic en una casilla libre. Con May\xFAs construyes varias.",hTower:"<b>Clic en una torre:</b> mejorar (U), vender (V), elegir objetivo. Desde el nivel III eliges una de dos ramas.",hDtypes:"<b>Tipos de da\xF1o:</b> luz, chispas, calor. Algunos fantasmas resisten mejor un tipo.",hDtypesTouch:"Toca los fantasmas en la vista previa de arriba.",hDtypesMouse:"Pasa el rat\xF3n por los fantasmas en la vista previa arriba a la izquierda.",hMobile:"<b>M\xF3vil:</b> elige una torre abajo, toca una casilla (muestra el alcance) y vuelve a tocar para construir. Un dedo gira, dos dedos hacen zoom y desplazan.",hCamera:"<b>C\xE1mara:</b> arrastrar gira, la rueda hace zoom, el bot\xF3n derecho desplaza.",hKeys:"<b>Espacio</b> pausa, <b>Intro</b> empieza la siguiente oleada, <b>F</b> cambia la velocidad, <b>I</b> muestra u oculta las descripciones.",cont:({n,w:e})=>`Seguir en la noche ${n}${e?`, oleada ${e}`:""}`,newRun:"Empezar la noche 1",board:"Clasificaci\xF3n",best:"Noche m\xE1s larga superada: {n}",bestDone:" \xB7 Ya llegaste al amanecer una vez.",boardNote:"Ordenado por noches superadas, luego oleada, luego menos calma perdida. \u2600 = lleg\xF3 al amanecer.",lbLabel:"Apuntarse en la clasificaci\xF3n:",lbPh:"Tu nombre",lbSend:"Apuntar",lbNeedName:"Escribe un nombre.",lbSending:"Apuntando \u2026",lbDone:"Listo.",lbLoading:"Cargando clasificaci\xF3n \u2026",lbEmpty:"Todav\xEDa no hay nadie.",cName:"Nombre",cDiff:"Nivel",diffTitle:"Dificultad",diffNote:"Elegir una dificultad empieza una partida nueva desde la noche 1. Volver no cambia nada.",menuDiff:"Dificultad: {d}",cNights:"Noches",cWave:"Oleada",cLeaked:"Calma perdida",morning:"Lleg\xF3 al amanecer",back:"Volver",lbUnreachable:"No se puede acceder a la clasificaci\xF3n",lbWait:"Espera un momento.",lbFailed:"No se pudo apuntar.",mTitle:"Amanece.",mText1:"El sol entra por la ventana. Los fantasmas no se han ido para siempre, nunca se van. Pero ahora sabes c\xF3mo dejar la luz encendida.",mText2:"Quince noches. {k} fantasmas disueltos, {l} llegaron a la cama, y aun as\xED te levantaste.",mNote:"Puedes parar aqu\xED. O seguir en vela: a partir de ahora cada noche es un poco m\xE1s oscura, sin fin.",endless:"Seguir sin fin",restart:"Empezar de nuevo",menu:"Men\xFA",wTitle:"La noche ha terminado.",wText:({k:n,l:e})=>`Fuera empieza a clarear. Has disuelto ${n} fantasmas${e?`, ${e} llegaron a la cama`:", ninguno lleg\xF3 a la cama"}.`,wCarry:"Te llevas <b>{b} de valor</b> a la siguiente noche. Ser\xE1 m\xE1s oscura.",wLast:"La pr\xF3xima noche es la \xFAltima.",nightBtn:"Noche {n}",lTitle:"Ataque de p\xE1nico.",lText:"Demasiados pensamientos a la vez. Aguantaste la noche {n} hasta la oleada {w} y disolviste {k} fantasmas.",lNote:"No pasa nada. Respira. Int\xE9ntalo otra vez en el mismo cuarto o empieza de nuevo.",retry:"Repetir noche {n}",settings:"Men\xFA",shop:"Luces",tShop:"Abrir o cerrar la tienda",catHelp:"Apoyo",descShort:"Textos",bpBtn:"\u23F8 al construir",tBp:"El juego se pausa mientras construyes",bpNote:"Mientras este caj\xF3n est\xE1 abierto o colocas una torre, el juego se pausa. Desact\xEDvalo cuando quieras con \xAB\u23F8 al construir\xBB.",bpKeep:"Vale",bpOff:"No pausar",infoList:"Oleada y noche",tInfoList:"Mostrar u ocultar lo que viene, mejoras y precios de esta noche",tInfoPin:"Fijar: la lista siempre visible",sWeather:"Tiempo",sCharms:"Amuletos",light:"Luz",tLight:"Interruptor: una vez por noche desde la oleada 3. Durante 5 s todos los fantasmas van a mitad de velocidad y se ven (L).",lightOn:"\xA1Luz!",lightLater:"El interruptor funciona desde la oleada 3, una vez por noche.",tonight:"esta noche",weatherNote:"El tiempo cambia al azar cada noche. La primera noche siempre est\xE1 despejada.",phonePaused:"No se puede durante la pausa.",phoneMsg:"Un m\xF3vil se ilumina y potencia a los fantasmas cercanos. T\xF3calo para silenciarlo.",buffsLbl:"Mejoras:",scaleTip:"El n\xFAmero de fantasmas se adapta: cuanto menos avanzan, m\xE1s vienen en la siguiente oleada. Los fantasmas extra no dan valor.",scaleLast:"En la \xFAltima oleada avanzaron de media un {p} %.",k_socken:"Calcetines sucios",k_waesche:"Mont\xF3n de ropa",k_decke:"Ropa de cama",k_korb:"Cesto de ropa",k_buecher:"Pila de libros",k_schuhe:"Zapatos",clutterDesc:"Aqu\xED no se puede construir. Ordena y la casilla queda libre.",clearBtn:"Recoger",offerAuto:"Sin respuesta, la oleada empieza en {s} s.",quit:"Salir",restartNight:"Reiniciar noche",restartDaily:"Reiniciar cuarto",sure:"\xBFSeguro? Pulsa otra vez",toRun:"Volver a la partida normal",saveCode:"C\xF3digo de partida",codeInfo:"Con este c\xF3digo cargas tu partida en otro navegador. Nunca cambia y se guarda solo tras cada cambio. Quien conozca el c\xF3digo puede cargar la partida.",codeSynced:"Guardado por \xFAltima vez: {t}",codeSaving:"Guardando \u2026",copy:"Copiar",copied:"Copiado",codeLoadLbl:"Cargar un c\xF3digo de otro navegador:",loadBtn:"Cargar",codeBad:"El c\xF3digo tiene 8 caracteres.",codeWarn:"Se reemplazar\xE1 la partida de este navegador.",codeNone:"No hay ninguna partida con este c\xF3digo.",offerTitle:"Mientras tanto",take:"Aceptar",skip:"Mejor no",weatherBanner:"{name}: {info}",charmTitle:"Elige un amuleto",charmEff:"cuenta {e}\xD7",charmNote:"Los amuletos duran hasta el final de esta partida y se acumulan. Cada copia extra funciona solo la mitad, y los que ya tienes salen menos. Puedes cambiar tu elecci\xF3n hasta que empiece la pr\xF3xima noche.",charmNone:"A\xFAn no tienes amuletos.",charmPicked:"Te llevas: {name}",daily:"Cuarto del d\xEDa",dailyNote:"Un cuarto al d\xEDa, igual para todos: noche {n} sin nada acumulado. Cuenta tu mejor intento por nombre.",dailyBanner:"Cuarto del d\xEDa {day} \xB7 {wege}",dailyWon:"\xA1Cuarto superado!",dailyLost:"Se acab\xF3.",dailyText:"Oleada {w} de {n}, {r} de calma restante, {k} fantasmas disueltos.",dailyAgain:"Intentar otra vez",dailyTomorrow:"Ma\xF1ana habr\xE1 un cuarto nuevo.",boardAll:"General",lbAllLvl:"Todas",liveTag:"en vivo",liveTip:"Esta partida est\xE1 en curso; se actualiza tras cada oleada.",liveName:"Nombre para la clasificaci\xF3n (opcional): tu partida aparece en vivo y se actualiza tras cada oleada.",boardToday:"Hoy",cRuhe:"Calma",achTitle:"Logros",achUnlocked:"Logro: {name}",hNew:"<b>De noche:</b> interruptor de luz (L) una vez por noche, haz clic en los trastos para recogerlos, toca los m\xF3viles que brillan. Entre oleadas a veces hay ofertas, tras cada noche un amuleto."},fr:{sNight:"Nuit",sWave:"Vague",sRuhe:"Calme",sMut:"Courage",locked:"bloqu\xE9e",nightMods:"Prix des tours cette nuit :",ghostMods:"Fant\xF4mes cette nuit :",fSight:"Chemin en vue",allGhosts:"Tous",gHp:"vie",gSpeed:"vitesse",gArmor:"armure",gPrice:"prix",gDmgLess:"subissent {p} % de d\xE9g\xE2ts en moins",gDmgMore:"subissent {p} % de d\xE9g\xE2ts en plus",ghostModsBanner:"Cette nuit, les fant\xF4mes ont leurs propres forces et faiblesses, voir en haut \xE0 gauche.",lockedTip:"{name} est bloqu\xE9e cette nuit.",tileGood:"bonus",tileBad:"malus",tileTip:"Case sp\xE9ciale \xB7 {k} ({r}) : {v} {s} pour la tour ici.",tileHere:"{v} {s} sur cette case.",tilesBanner:"{n} cases sp\xE9ciales brillent cette nuit.",towerUpBanner:"{name} co\xFBte {p} % de plus cette nuit.",towerDownBanner:"{name} co\xFBte {p} % de moins cette nuit.",towerLockBanner:"{name} est bloqu\xE9e cette nuit.",sWege:"Chemins",sRoom:"Chambre",tRuhe:"Quand un fant\xF4me atteint ton lit, tu perds du calme. \xC0 0 : crise de panique.",tMut:"Tu gagnes du courage pour chaque fant\xF4me dissip\xE9 et chaque vague tenue.",tWege:"Combien de chemins diff\xE9rents m\xE8nent au lit",tRoom:"Code de cette chambre. Il reste le m\xEAme jusqu\u2019\xE0 la fin de la nuit, m\xEAme apr\xE8s rechargement.",autoLong:"automatique",autoShort:"Auto",tAuto:"Automatique : la vague suivante d\xE9marre seule apr\xE8s 4 s. L\u2019anneau indique quand.",info:"Descriptions",tInfo:"Afficher ou masquer les descriptions sous les lumi\xE8res (I)",pause:"Pause",resume:"Reprendre",speed:"Vitesse \xD7{s}",gfxFull:"Graphismes : complets",gfxLow:"Graphismes : simples",tGfx:"Graphismes simples : sans ombres, moins d\u2019effets, plus fluide sur les appareils lents",gfxHint:"\xC7a saccade ? Le menu \u2699 propose des graphismes simples plus fluides.",soundOn:"Son activ\xE9",soundOff:"Son coup\xE9",startWave:"Lancer la vague {n}",waveRunning:"Vague en cours \u2026",waveLeft:"Encore dans cette vague :",nextWave:"Vague suivante :",lastWaveDone:"Derni\xE8re vague tenue, le matin arrive.",invisible:"(invisible)",resLbl:"D\xE9g\xE2ts",tVer:"Version en ligne",local:"(local)",updTitle:"Nouvelle version",updText:"Une version plus r\xE9cente de Nachtlicht est disponible. Recharger ? Ta partie est gard\xE9e et tu reprends \xE0 la vague suivante.",updLater:"Plus tard",updNow:"Recharger",lang:"Langue",bossBig:"Le Grand Cauchemar est l\xE0. Tiens bon jusqu\u2019au matin.",boss:"Un cauchemar arrive.",newGhost:"Nouveau : {name}. {info}",summon:"Le cauchemar appelle des renforts.",waveDone:"Vague {w} tenue \xB7 +{b} courage",whisperBig:"Tu n\u2019as jamais \xE9t\xE9 \xE0 la hauteur. Tu ne le seras jamais.",whisperBoss:"Et si \xE7a ne s\u2019arr\xEAtait jamais ?",tapAgain:"Touche encore pour construire.",cantBuild:"Impossible de construire ici.",tapNext:"{name} : touche la case suivante.",tapFree:"Touche une case libre.",noMut:"Pas assez de courage.",wege:({n,sp:e})=>n===1?"Un chemin m\xE8ne \xE0 ton lit.":`${n} chemins m\xE8nent \xE0 ton lit${e>1?`, depuis ${e} placards`:""}. Tu dois choisir ce que tu prot\xE8ges.`,lastNight:"La derni\xE8re nuit. {wege} Le Grand Cauchemar attend \xE0 la fin.",nightBanner:({n,endless:e,wege:t})=>`Nuit ${n}${e?" (sans fin)":""} \xB7 ${t}`,tFirst:"Premier",tLast:"Dernier",tStrong:"Plus fort",close:"Fermer",level:"Niveau",path:"Voie",pathHint:"Au niveau III tu choisis une voie. Elle reste jusqu\u2019\xE0 la vente.",fDtype:"Type de d\xE9g\xE2ts",fDmg:"D\xE9g\xE2ts",fRate:"par seconde",fRange:"Port\xE9e",fSlow:"Ralentit",fChain:"Rebonds",fSleep:"Sommeil",fEvery:"Toutes les",fHeat:"Braise/s",fStacks:"Braises max",fSpread:"Braises \xE0 c\xF4t\xE9",fMines:"Bulles",fBlast:"Explosion",fGlue:"Collant",fStar:"\xC9toile filante",fBuffDmg:"D\xE9g\xE2ts \xE0 c\xF4t\xE9",fBuffRate:"Cadence \xE0 c\xF4t\xE9",fCharges:"Captures/vague",fHeal:"Calme par capture",fDrones:"Drones",fTargets:"Cibles",fBurn:"Br\xFBlure/s",fMark:"D\xE9g\xE2ts en plus",fPause:"Immobilise",aim:"Cible :",upgrade:"Am\xE9liorer",maxLevel:"Niveau max",sell:"Vendre",intro:"Il est tard et tu n\u2019arrives pas \xE0 dormir. Du placard sortent des fant\xF4mes ruminants, des doutes et des ombres qui veulent atteindre ton lit. Installe des lumi\xE8res, respire calmement et retiens-les jusqu\u2019au matin.",introNote:"Quinze nuits jusqu\u2019au matin, ensuite tu peux continuer sans fin si tu veux. Chaque nuit est une nouvelle chambre al\xE9atoire. Plus tard, il y a plus souvent plusieurs chemins vers le lit : ton courage ne suffit pas pour tout, et tu dois choisir.",hBuild:"<b>Construire :</b> choisis une tour en bas (ou 1\u20136), puis clique sur une case libre. Avec Maj, construis-en plusieurs.",hTower:"<b>Clic sur une tour :</b> am\xE9liorer (U), vendre (V), choisir la cible. Au niveau III tu choisis une voie parmi deux.",hDtypes:"<b>Types de d\xE9g\xE2ts :</b> lumi\xE8re, \xE9tincelles, chaleur. Certains fant\xF4mes r\xE9sistent mieux \xE0 un type.",hDtypesTouch:"Touche les fant\xF4mes dans l\u2019aper\xE7u en haut.",hDtypesMouse:"Survole les fant\xF4mes dans l\u2019aper\xE7u en haut \xE0 gauche.",hMobile:"<b>Mobile :</b> choisis une tour en bas, touche une case (montre la port\xE9e), touche encore pour construire. Un doigt fait pivoter, deux doigts zooment et d\xE9placent.",hCamera:"<b>Cam\xE9ra :</b> glisser fait pivoter, la molette zoome, le bouton droit d\xE9place.",hKeys:"<b>Espace</b> met en pause, <b>Entr\xE9e</b> lance la vague suivante, <b>F</b> change la vitesse, <b>I</b> affiche ou masque les descriptions.",cont:({n,w:e})=>`Reprendre \xE0 la nuit ${n}${e?`, vague ${e}`:""}`,newRun:"Commencer la nuit 1",board:"Classement",best:"Plus longue nuit tenue : {n}",bestDone:" \xB7 Tu as d\xE9j\xE0 atteint le matin une fois.",boardNote:"Tri\xE9 par nuits tenues, puis vague, puis le moins de calme perdu. \u2600 = a atteint le matin.",lbLabel:"S\u2019inscrire au classement :",lbPh:"Ton nom",lbSend:"Inscrire",lbNeedName:"Entre un nom.",lbSending:"Inscription \u2026",lbDone:"C\u2019est fait.",lbLoading:"Chargement du classement \u2026",lbEmpty:"Personne pour l\u2019instant.",cName:"Nom",cDiff:"Niveau",diffTitle:"Difficult\xE9",diffNote:"Choisir une difficult\xE9 lance une nouvelle partie depuis la nuit 1. Retour ne change rien.",menuDiff:"Difficult\xE9 : {d}",cNights:"Nuits",cWave:"Vague",cLeaked:"Calme perdu",morning:"A atteint le matin",back:"Retour",lbUnreachable:"Classement inaccessible",lbWait:"Attends un instant.",lbFailed:"L\u2019inscription n\u2019a pas march\xE9.",mTitle:"Le matin.",mText1:"Le soleil entre par la fen\xEAtre. Les fant\xF4mes ne sont pas partis pour toujours, ils ne le sont jamais. Mais maintenant tu sais comment laisser la lumi\xE8re allum\xE9e.",mText2:"Quinze nuits. {k} fant\xF4mes dissip\xE9s, {l} sont arriv\xE9s jusqu\u2019au lit, et pourtant, te voil\xE0 debout.",mNote:"Tu peux t\u2019arr\xEAter ici. Ou continuer \xE0 veiller : d\xE9sormais chaque nuit devient un peu plus sombre, sans fin.",endless:"Continuer sans fin",restart:"Recommencer",menu:"Menu",wTitle:"La nuit est finie.",wText:({k:n,l:e})=>`Dehors, le jour se l\xE8ve. Tu as dissip\xE9 ${n} fant\xF4mes${e?`, ${e} sont arriv\xE9s jusqu\u2019au lit`:", aucun n\u2019est arriv\xE9 jusqu\u2019au lit"}.`,wCarry:"Tu emportes <b>{b} courage</b> dans la nuit suivante. Elle sera plus sombre.",wLast:"La prochaine nuit est la derni\xE8re.",nightBtn:"Nuit {n}",lTitle:"Crise de panique.",lText:"Trop de pens\xE9es \xE0 la fois. Tu as tenu la nuit {n} jusqu\u2019\xE0 la vague {w} et dissip\xE9 {k} fant\xF4mes.",lNote:"Ce n\u2019est pas grave. Respire. R\xE9essaie dans la m\xEAme chambre, ou recommence.",retry:"Rejouer la nuit {n}",settings:"Menu",shop:"Lumi\xE8res",tShop:"Ouvrir ou fermer la boutique",catHelp:"Soutien",descShort:"Textes",bpBtn:"\u23F8 en construisant",tBp:"Le jeu se met en pause pendant que tu construis",bpNote:"Tant que ce tiroir est ouvert ou que tu poses une tour, le jeu est en pause. D\xE9sactive-le quand tu veux avec \xAB \u23F8 en construisant \xBB.",bpKeep:"\xC7a me va",bpOff:"Pas de pause",infoList:"Vague et nuit",tInfoList:"Afficher ou masquer ce qui arrive, les bonus et les prix de cette nuit",tInfoPin:"\xC9pingler : la liste reste toujours visible",sWeather:"M\xE9t\xE9o",sCharms:"Porte-bonheur",light:"Lumi\xE8re",tLight:"Interrupteur : une fois par nuit d\xE8s la vague 3. Pendant 5 s, tous les fant\xF4mes vont deux fois moins vite et sont visibles (L).",lightOn:"Lumi\xE8re !",lightLater:"L\u2019interrupteur marche d\xE8s la vague 3, une fois par nuit.",tonight:"cette nuit",weatherNote:"La m\xE9t\xE9o change au hasard chaque nuit. La premi\xE8re nuit est toujours claire.",phonePaused:"Pas pendant la pause.",phoneMsg:"Un t\xE9l\xE9phone s\u2019allume et renforce les fant\xF4mes proches. Touche-le pour le faire taire.",buffsLbl:"Bonus :",scaleTip:"Le nombre de fant\xF4mes s\u2019adapte : moins ils avancent, plus il en vient \xE0 la vague suivante. Les fant\xF4mes en plus ne donnent pas de courage.",scaleLast:"\xC0 la derni\xE8re vague, ils ont fait en moyenne {p} % du chemin.",k_socken:"Chaussettes sales",k_waesche:"Tas de v\xEAtements",k_decke:"Draps",k_korb:"Panier \xE0 linge",k_buecher:"Pile de livres",k_schuhe:"Chaussures",clutterDesc:"Impossible de construire ici. Range, et la case est libre.",clearBtn:"Ranger",offerAuto:"Sans r\xE9ponse, la vague d\xE9marre dans {s} s.",quit:"Quitter",restartNight:"Recommencer la nuit",restartDaily:"Recommencer la chambre",sure:"S\xFBr ? Clique encore",toRun:"Retour \xE0 la partie normale",saveCode:"Code de sauvegarde",codeInfo:"Avec ce code, tu charges ta partie dans un autre navigateur. Il ne change jamais et la sauvegarde se fait seule apr\xE8s chaque changement. Toute personne qui conna\xEEt le code peut charger la partie.",codeSynced:"Derni\xE8re sauvegarde : {t}",codeSaving:"Sauvegarde \u2026",copy:"Copier",copied:"Copi\xE9",codeLoadLbl:"Charger un code d\u2019un autre navigateur :",loadBtn:"Charger",codeBad:"Le code fait 8 caract\xE8res.",codeWarn:"La partie de ce navigateur sera remplac\xE9e.",codeNone:"Aucune sauvegarde pour ce code.",offerTitle:"Entre-temps",take:"Accepter",skip:"Plut\xF4t pas",weatherBanner:"{name} : {info}",charmTitle:"Choisis un porte-bonheur",charmEff:"compte {e}\xD7",charmNote:"Les porte-bonheur durent jusqu\u2019\xE0 la fin de cette partie et se cumulent. Chaque exemplaire en plus ne compte qu\u2019\xE0 moiti\xE9, et ceux que tu as d\xE9j\xE0 sortent moins souvent. Tu peux changer ton choix jusqu\u2019au d\xE9but de la nuit suivante.",charmNone:"Pas encore de porte-bonheur.",charmPicked:"Emport\xE9 : {name}",daily:"Chambre du jour",dailyNote:"Une chambre par jour, la m\xEAme pour tous : nuit {n} sans rien d\u2019avant. Ton meilleur essai par nom compte.",dailyBanner:"Chambre du jour {day} \xB7 {wege}",dailyWon:"Chambre r\xE9ussie !",dailyLost:"C\u2019est fini.",dailyText:"Vague {w} sur {n}, {r} de calme restant, {k} fant\xF4mes dissip\xE9s.",dailyAgain:"R\xE9essayer",dailyTomorrow:"Demain, il y aura une nouvelle chambre.",boardAll:"G\xE9n\xE9ral",lbAllLvl:"Tous",liveTag:"en direct",liveTip:"Cette partie est en cours ; elle se met \xE0 jour apr\xE8s chaque vague.",liveName:"Nom pour le classement (facultatif) : ta partie appara\xEEt en direct et se met \xE0 jour apr\xE8s chaque vague.",boardToday:"Aujourd\u2019hui",cRuhe:"Calme",achTitle:"Succ\xE8s",achUnlocked:"Succ\xE8s : {name}",hNew:"<b>La nuit :</b> interrupteur (L) une fois par nuit, clique sur le bazar pour le ranger, touche les t\xE9l\xE9phones qui brillent. Entre les vagues il y a parfois des offres, apr\xE8s chaque nuit un porte-bonheur."}},Wl={en:{dtypes:{licht:"Light",funken:"Sparks",waerme:"Warmth"},towers:{nachtlicht:["Night Light","Small warm light. Fires quickly at one ghost.",["Sibling Lights","Hits 2 ghosts at once, 3 at level IV."],["Afterglow","Hits keep burning: 3 s of extra light damage."]],lampe:["Flashlight","Strong beam, long range, slow. Aims at the strongest ghost.",["Check Under the Bed","Double damage, triple against nightmares."],["X-Ray Vision","The beam goes through and hits everything in its line."]],kette:["Fairy Lights","Sparks jump from ghost to ghost. Break shields twice as fast.",["Whole Christmas Tree","Jumps to 2 more ghosts, 4 more at level IV."],["Blown Fuse","Four times the damage to shields, stuns briefly."]],atem:["Calm Breath","Deals no damage, but slows nearby ghosts by 20 %.",["Belly Breathing","Much larger range."],["Hold Your Breath","Every 4 s, briefly stops the strongest ghost in range."]],waerme:["Hot Water Bottle","Short range, warms every ghost around it. Good against groups.",["Blanket Fort","Larger area."],["Freshly Boiled","50 % more damage."]],tagebuch:["Diary","Reveals invisible ghosts. Ghosts in range take 25 % more damage.",["Mind Map","Larger range."],["In Black and White","Ghosts take even more damage (+20 %)."]],leuchtturm:["Lighthouse","Sees the whole room except 2 tiles right in front, but not through clutter. Slow, hits very hard.",["Foghorn","The hit stuns briefly and deals 40 % damage to ghosts next to it."],["Fresnel Lens","Ghosts below 35 % life dissolve right after the hit (except bosses)."]],spieluhr:["Music Box","Plays a tune every 5 s: ghosts in range fall asleep briefly and stand still. Bosses stay awake.",["Lullaby","Ghosts sleep 60 % longer, slightly larger range."],["Carousel","Plays twice as often, but shorter sleep."]],kerze:["Candle","Cheap. Sets ghosts alight: each hit adds an ember that burns for 4 s. Embers stack.",["Scented Candle","Each hit also adds an ember to 2 ghosts nearby, 3 at level IV."],["Row of Candles","4 more embers per ghost, each burns 30 % hotter."]],lavalampe:["Lava Lamp","Does not shoot. Lays wax bubbles on the path that burst when a ghost walks over them. Flying ghosts don\u2019t trigger them.",["Sticky Wax","Bubbles deal less damage but stick: 50 % slower and 20 % more damage taken for 3 s."],["Big Blob","80 % more damage and a bigger blast."]],projektor:["Star Projector","Casts stars on the floor: ghosts inside are slowed, take more damage and light damage. Flying ghosts crash briefly.",["Milky Way","Much larger starry sky."],["Shooting Star","Every 3 s a shooting star hits the strongest ghost in the sky hard."]],kuscheltier:["Teddy Bear","Does nothing itself, but towers right next to it deal 15 % more damage.",["Cuddle Gang","Towers nearby deal another 15 % more damage."],["Goodnight Kiss","Towers nearby also fire 20 % faster, 30 % at level IV."]],wecker:["Alarm Clock","Charges for 5 s, then rings: lightning hits up to 5 ghosts in range and stuns briefly.",["Snooze Button","Rings twice as often, but weaker."],["Twin Bells","Rings less often but more than twice as hard and hits 4 more ghosts."]],traumfaenger:["Dreamcatcher","Catches the strongest ghost in range each wave, completely, without it splitting. Two from level III. Not bosses.",["Big Net","Catches one more ghost per wave (two at level IV), slightly larger range."],["Sweet Dreams","Each caught ghost gives back 1 calm."]],drohne:["Warm Drone","A little drone circles the tower and warms everything it brushes. Hits flying ghosts twice as hard.",["Swarm","A second drone circles opposite."],["Turbo","Circles faster, 60 % more damage, larger warm area."]]},ghosts:{gruebel:["Brooding Ghost","A perfectly ordinary ghost."],fluester:["Whisper","Small and fast. Warmth barely catches it."],zweifel:["Doubt","Splits into two whispers when dissolved."],schatten:["Shadow","Tough. Halves light, weak to warmth. Costs 2 calm."],wolke:["Worry Cloud","Big and slow. Bursts into 5 whispers when dissolved."],abwehr:["Armour","Carries a shield. Sparks break it faster."],schleife:["Rumination Loop","Heals ghosts nearby. Weak to sparks."],verdraengt:["Repression","Invisible. Can only be attacked within a diary\u2019s range."],flug:["Leap of Thought","Flies in a straight line from the wardrobe to the bed, over everything. Warmth barely catches it."],grossalb:["The Great Nightmare","Final boss of the last night. Calls for backup three times. Costs 10 calm."],albtraum:["Nightmare","Boss. Can\u2019t be slowed and summons ghosts. Costs 5 calm."]},whispers:["Did I turn off the stove?","What if everyone is talking about me?","Tomorrow will be awful.","That was so embarrassing back then.","You won\u2019t manage anyway.","Why did you say that?","What was that noise?","4 more hours of sleep. 3 more \u2026","That email sounded kind of angry.","What if it really is something bad?","Everyone else has it together.","Did you lock the door?"],weather:{klar:["Clear night","Nothing special."],vollmond:["Full moon","Light towers reach 15 % farther."],gewitter:["Thunderstorm","Sparks jump one more time."],regen:["Rain","Everything is calmer: ghosts 8 % slower."],nebel:["Fog","All towers reach 8 % less far, but each ghost gives 15 % more courage."]},phones:{msg:["Message","Nearby ghosts get 40 % faster for 6 s.","+40 % speed"],call:["Call","Nearby ghosts get a shield worth 30 % of their life for 10 s.","+30 % shield"],feed:["Feed","Nearby ghosts turn invisible for 8 s. The diary reveals them.","invisible"],news:["Push news","Heals nearby ghosts by 20 % and makes them take 30 % less damage for 6 s.","+20 % life, +30 % armor"],alarm:["Alarm clock","Rings loudly: all ghosts on the board get 25 % faster for 12 s.","+25 % speed (all)"]},rarity:{0:["Common"],1:["Rare"],2:["Epic"],3:["Legendary"]},tstats:{power:["power"],range:["range"],speed:["speed"]},diffs:{easy:["Easy","Fewer ghosts, no growing waves, weaker and shorter phone buffs, 20 % more courage, special tiles mostly good, 25 calm."],normal:["Normal","Waves grow up to 1.8\xD7. Phone buffs as usual, 20 calm."],hard:["Hard","25 % more ghosts, waves grow up to 2.5\xD7, phone buffs 30 % stronger, 10 % less courage, more bad tiles, each night one tower costs more and one less, 20 calm."],nightmare:["Nightmare","50 % more ghosts, waves grow up to 3\xD7 and never shrink, phone buffs 30 % stronger and permanent, 20 % less courage, mostly bad tiles, towers cost more and sometimes one is locked, 15 calm."]},events:{klopf:["A thought knocks","Let it in: +{mut} courage, but every wave until the end of the night brings 2 more shadows."],tee:["Make tea","Get up briefly and make tea: +2 calm for {cost} courage."],fenster:["Open the window","Fresh air: the next wave is 15 % slower. Costs {cost} courage."],fotos:["Old photos","Good memories: all towers deal 20 % more damage next wave. Costs 1 calm."],gruebeln:["Overthink instead","Think instead of sleeping: +{mut} courage, but the next wave has 20 % more health."]},charms:{kissen:["Cuddly pillow","Night lights reach 12 % farther."],sterne:["Glow stars","Light deals 10 % more damage."],socken:["Fluffy socks","Warmth deals 15 % more damage."],spieluhr:["Counting sheep","Calm breath slows 5 percentage points more."],kerze:["Tea light","Fairy lights jump one more time."],lesezeichen:["Bookmark","Diaries reach 15 % farther."],teddy:["Teddy bear","The first wave of every night is 20 % slower."],kakao:["Hot cocoa","You start every night with 2 more calm."],stein:["Lucky stone","Ghosts give 15 % more courage."],werkzeug:["Screwdriver","Upgrading costs 10 % less."],spardose:["Piggy bank","You start every night with 30 more courage."]},gold:["Good Thought","Rare and fast. Catch it for lots of courage. Otherwise it\u2019s simply gone."],ach:{night1:["First night","Survive night 1."],night5:["Halfway tired","Survive night 5."],night10:["Night owl","Survive night 10."],morning:["Morning","Survive all 15 nights."],night20:["Sleepless","Survive night 20 in endless mode."],perfect:["Calm night","Survive a night from night 3 on without losing calm."],purist:["Night lights only","Survive a night from night 3 on with only night lights."],closecall:["Close call","Survive a night with exactly 1 calm left."],gold:["Good thought","Catch a good thought."],gold10:["Optimist","Catch 10 good thoughts."],light:["Lights on","Use the light switch."],tidy:["Tidy room","Tidy up 5 tiles in one night."],phone10:["Do not disturb","Silence 10 phones."],maxed:["Fully charged","Bring a tower to level IV."],charms5:["Collector","Have 5 charms in one run."],daily:["Daily guest","Clear a daily room."],hunter:["Ghost hunter","Dissolve 2,000 ghosts in total."]}},es:{dtypes:{licht:"Luz",funken:"Chispas",waerme:"Calor"},towers:{nachtlicht:["Lamparita","Peque\xF1a luz c\xE1lida. Dispara r\xE1pido a un fantasma.",["Luces hermanas","Dispara a 2 fantasmas a la vez, a 3 en el nivel IV."],["Resplandor","Los impactos siguen quemando: 3 s de da\xF1o de luz extra."]],lampe:["Linterna","Haz potente, gran alcance, lenta. Apunta al fantasma m\xE1s fuerte.",["Mirar bajo la cama","Da\xF1o doble, triple contra pesadillas."],["Visi\xF3n de rayos X","El haz atraviesa y golpea todo lo que hay en su l\xEDnea."]],kette:["Guirnalda","Las chispas saltan de fantasma en fantasma. Rompen escudos el doble de r\xE1pido.",["\xC1rbol de Navidad entero","Salta a 2 fantasmas m\xE1s, a 4 m\xE1s en el nivel IV."],["Fusible fundido","Cu\xE1druple da\xF1o a escudos, aturde un momento."]],atem:["Respiraci\xF3n tranquila","No hace da\xF1o, pero frena un 20 % a los fantasmas cercanos.",["Respiraci\xF3n abdominal","Alcance mucho mayor."],["Contener el aliento","Cada 4 s detiene un momento al fantasma m\xE1s fuerte en alcance."]],waerme:["Bolsa de agua caliente","Alcance corto, calienta a todos los fantasmas alrededor. Buena contra grupos.",["Fuerte de mantas","\xC1rea m\xE1s grande."],["Reci\xE9n hervida","Un 50 % m\xE1s de da\xF1o."]],tagebuch:["Diario","Revela fantasmas invisibles. Los fantasmas en alcance reciben un 25 % m\xE1s de da\xF1o.",["Mapa mental","Mayor alcance."],["Negro sobre blanco","Los fantasmas reciben a\xFAn m\xE1s da\xF1o (+20 %)."]],leuchtturm:["Faro","Ve todo el cuarto salvo 2 casillas justo delante, pero no a trav\xE9s de los trastos. Lento, golpea muy fuerte.",["Sirena de niebla","El impacto aturde un momento y hace un 40 % de da\xF1o a los fantasmas de al lado."],["Lente de Fresnel","Los fantasmas con menos del 35 % de vida se disuelven tras el impacto (salvo jefes)."]],spieluhr:["Caja de m\xFAsica","Toca una melod\xEDa cada 5 s: los fantasmas en alcance se duermen un rato y se quedan quietos. Los jefes no.",["Nana","Duermen un 60 % m\xE1s, algo m\xE1s de alcance."],["Carrusel","Toca el doble de veces, pero el sue\xF1o es m\xE1s corto."]],kerze:["Vela","Barata. Prende a los fantasmas: cada golpe a\xF1ade una brasa que arde 4 s. Las brasas se acumulan.",["Vela arom\xE1tica","Cada golpe tambi\xE9n a\xF1ade una brasa a 2 fantasmas cercanos, 3 en nivel IV."],["Fila de velas","4 brasas m\xE1s por fantasma, cada una arde un 30 % m\xE1s."]],lavalampe:["L\xE1mpara de lava","No dispara. Pone burbujas de cera en el camino que estallan cuando un fantasma pasa por encima. Los voladores no las activan.",["Cera pegajosa","Menos da\xF1o, pero pegan: 3 s un 50 % m\xE1s lentos y reciben un 20 % m\xE1s de da\xF1o."],["Gran blub","80 % m\xE1s de da\xF1o y explosi\xF3n m\xE1s grande."]],projektor:["Proyector de estrellas","Proyecta estrellas en el suelo: los fantasmas dentro van m\xE1s lentos, reciben m\xE1s da\xF1o y algo de luz. Los voladores caen un momento.",["V\xEDa L\xE1ctea","Cielo estrellado mucho m\xE1s grande."],["Estrella fugaz","Cada 3 s una estrella fugaz golpea fuerte al fantasma m\xE1s fuerte del cielo."]],kuscheltier:["Peluche","No hace nada, pero las torres justo al lado hacen un 15 % m\xE1s de da\xF1o.",["Pandilla de peluches","Las torres al lado hacen otro 15 % m\xE1s de da\xF1o."],["Beso de buenas noches","Las torres al lado disparan un 20 % m\xE1s r\xE1pido, 30 % en nivel IV."]],wecker:["Despertador","Se carga 5 s y suena: rayos golpean hasta 5 fantasmas en alcance y los aturden un momento.",["Bot\xF3n de repetici\xF3n","Suena el doble de veces, pero m\xE1s flojo."],["Doble campana","Suena menos, pero m\xE1s del doble de fuerte y golpea a 4 fantasmas m\xE1s."]],traumfaenger:["Atrapasue\xF1os","Atrapa cada oleada al fantasma m\xE1s fuerte en alcance, entero y sin que se divida. Dos desde el nivel III. Jefes no.",["Red grande","Atrapa uno m\xE1s por oleada (dos en nivel IV), algo m\xE1s de alcance."],["Dulces sue\xF1os","Cada fantasma atrapado devuelve 1 de calma."]],drohne:["Dron c\xE1lido","Un peque\xF1o dron gira alrededor de la torre y calienta todo lo que roza. A los voladores les hace el doble.",["Enjambre","Un segundo dron gira enfrente."],["Turbo","Gira m\xE1s r\xE1pido, 60 % m\xE1s de da\xF1o, zona c\xE1lida m\xE1s grande."]]},ghosts:{gruebel:["Fantasma rumiante","Un fantasma de lo m\xE1s normal."],fluester:["Susurro","Peque\xF1o y r\xE1pido. El calor apenas le afecta."],zweifel:["Duda","Al disolverse se divide en dos susurros."],schatten:["Sombra","Resistente. Reduce la luz a la mitad, d\xE9bil al calor. Cuesta 2 de calma."],wolke:["Nube de preocupaci\xF3n","Grande y lenta. Al disolverse estalla en 5 susurros."],abwehr:["Coraza","Lleva un escudo. Las chispas lo rompen m\xE1s r\xE1pido."],schleife:["Bucle de rumiaci\xF3n","Cura a los fantasmas cercanos. D\xE9bil a las chispas."],verdraengt:["Represi\xF3n","Invisible. Solo se le puede atacar dentro del alcance de un diario."],flug:["Salto de idea","Vuela en l\xEDnea recta del armario a la cama, por encima de todo. El calor apenas lo alcanza."],grossalb:["La Gran Pesadilla","Jefe final de la \xFAltima noche. Pide refuerzos tres veces. Cuesta 10 de calma."],albtraum:["Pesadilla","Jefe. No se puede frenar e invoca fantasmas. Cuesta 5 de calma."]},whispers:["\xBFApagu\xE9 el fuego?","\xBFY si todos hablan de m\xED?","Ma\xF1ana ser\xE1 horrible.","Aquello fue tan vergonzoso.","Total, no lo vas a conseguir.","\xBFPor qu\xE9 dijiste eso?","\xBFQu\xE9 fue ese ruido?","Quedan 4 horas de sue\xF1o. Quedan 3 \u2026","Ese correo sonaba algo enfadado.","\xBFY si de verdad es algo grave?","Todos los dem\xE1s lo tienen controlado.","\xBFCerraste con llave?"],weather:{klar:["Noche despejada","Nada especial."],vollmond:["Luna llena","Las torres de luz llegan un 15 % m\xE1s lejos."],gewitter:["Tormenta","Las chispas saltan una vez m\xE1s."],regen:["Lluvia","Todo est\xE1 m\xE1s tranquilo: fantasmas un 8 % m\xE1s lentos."],nebel:["Niebla","Todas las torres llegan un 8 % menos lejos, pero cada fantasma da un 15 % m\xE1s de valor."]},phones:{msg:["Mensaje","Los fantasmas cercanos van un 40 % m\xE1s r\xE1pido durante 6 s.","+40 % velocidad"],call:["Llamada","Los fantasmas cercanos reciben un escudo del 30 % de su vida durante 10 s.","+30 % escudo"],feed:["Feed","Los fantasmas cercanos se vuelven invisibles durante 8 s. El diario los descubre.","invisibles"],news:["Noticia","Cura un 20 % a los fantasmas cercanos y reciben un 30 % menos de da\xF1o durante 6 s.","+20 % vida, +30 % armadura"],alarm:["Despertador","Suena fuerte: todos los fantasmas del tablero van un 25 % m\xE1s r\xE1pido durante 12 s.","+25 % velocidad (todos)"]},rarity:{0:["Com\xFAn"],1:["Rara"],2:["\xC9pica"],3:["Legendaria"]},tstats:{power:["de fuerza"],range:["de alcance"],speed:["de velocidad"]},diffs:{easy:["F\xE1cil","Menos fantasmas, sin oleadas crecientes, mejoras de m\xF3vil m\xE1s d\xE9biles y cortas, 20 % m\xE1s valor, casillas especiales casi siempre buenas, 25 de calma."],normal:["Normal","Las oleadas crecen hasta 1,8\xD7. Mejoras de m\xF3vil como siempre, 20 de calma."],hard:["Dif\xEDcil","25 % m\xE1s fantasmas, las oleadas crecen hasta 2,5\xD7, mejoras de m\xF3vil un 30 % m\xE1s fuertes, 10 % menos valor, m\xE1s casillas malas, cada noche una torre cuesta m\xE1s y otra menos, rara vez una bloqueada, 20 de calma."],nightmare:["Pesadilla","50 % m\xE1s fantasmas, las oleadas crecen hasta 3\xD7 y nunca bajan, mejoras de m\xF3vil un 30 % m\xE1s fuertes y permanentes, 20 % menos valor, casillas casi siempre malas, torres m\xE1s caras y a veces una bloqueada, 15 de calma."]},events:{klopf:["Un pensamiento llama","D\xE9jalo entrar: +{mut} de valor, pero hasta el final de la noche cada oleada trae 2 sombras m\xE1s."],tee:["Preparar t\xE9","Levantarse un momento a hacer t\xE9: +2 de calma por {cost} de valor."],fenster:["Abrir la ventana","Aire fresco: la siguiente oleada es un 15 % m\xE1s lenta. Cuesta {cost} de valor."],fotos:["Fotos antiguas","Buenos recuerdos: todas las torres hacen un 20 % m\xE1s de da\xF1o en la siguiente oleada. Cuesta 1 de calma."],gruebeln:["Mejor darle vueltas","Pensar en vez de dormir: +{mut} de valor, pero la siguiente oleada tiene un 20 % m\xE1s de vida."]},charms:{kissen:["Coj\xEDn de peluche","Las lamparitas llegan un 12 % m\xE1s lejos."],sterne:["Estrellas fosforescentes","La luz hace un 10 % m\xE1s de da\xF1o."],socken:["Calcetines suaves","El calor hace un 15 % m\xE1s de da\xF1o."],spieluhr:["Contar ovejas","La respiraci\xF3n tranquila frena 5 puntos m\xE1s."],kerze:["Vela","Las guirnaldas saltan una vez m\xE1s."],lesezeichen:["Marcap\xE1ginas","Los diarios llegan un 15 % m\xE1s lejos."],teddy:["Osito","La primera oleada de cada noche es un 20 % m\xE1s lenta."],kakao:["Cacao","Empiezas cada noche con 2 de calma m\xE1s."],stein:["Piedra de la suerte","Los fantasmas dan un 15 % m\xE1s de valor."],werkzeug:["Destornillador","Mejorar cuesta un 10 % menos."],spardose:["Hucha","Empiezas cada noche con 30 de valor m\xE1s."]},gold:["Buen pensamiento","Raro y r\xE1pido. Si lo atrapas, da mucho valor. Si no, simplemente se va."],ach:{night1:["Primera noche","Supera la noche 1."],night5:["Ojos pesados","Supera la noche 5."],night10:["Ave nocturna","Supera la noche 10."],morning:["Amanecer","Supera las 15 noches."],night20:["Insomnio","Supera la noche 20 en modo sin fin."],perfect:["Noche tranquila","Supera una noche desde la 3 sin perder calma."],purist:["Solo lamparitas","Supera una noche desde la 3 solo con lamparitas."],closecall:["Por los pelos","Supera una noche con exactamente 1 de calma."],gold:["Buen pensamiento","Atrapa un buen pensamiento."],gold10:["Optimista","Atrapa 10 buenos pensamientos."],light:["Luz","Usa el interruptor."],tidy:["Cuarto ordenado","Recoge 5 casillas en una noche."],phone10:["No molestar","Silencia 10 m\xF3viles."],maxed:["A tope","Lleva una torre al nivel IV."],charms5:["Coleccionista","Ten 5 amuletos en una partida."],daily:["Visita diaria","Supera un cuarto del d\xEDa."],hunter:["Cazafantasmas","Disuelve 2000 fantasmas en total."]}},fr:{dtypes:{licht:"Lumi\xE8re",funken:"\xC9tincelles",waerme:"Chaleur"},towers:{nachtlicht:["Veilleuse","Petite lumi\xE8re chaude. Tire vite sur un fant\xF4me.",["Lumi\xE8res s\u0153urs","Tire sur 2 fant\xF4mes \xE0 la fois, 3 au niveau IV."],["R\xE9manence","Les coups continuent de br\xFBler : 3 s de d\xE9g\xE2ts de lumi\xE8re en plus."]],lampe:["Lampe torche","Faisceau puissant, grande port\xE9e, lente. Vise le fant\xF4me le plus fort.",["Regarder sous le lit","D\xE9g\xE2ts doubl\xE9s, tripl\xE9s contre les cauchemars."],["Vision rayons X","Le faisceau traverse et touche tout sur sa ligne."]],kette:["Guirlande","Les \xE9tincelles sautent de fant\xF4me en fant\xF4me. Brisent les boucliers deux fois plus vite.",["Sapin de No\xEBl entier","Saute vers 2 fant\xF4mes de plus, 4 de plus au niveau IV."],["Plombs qui sautent","D\xE9g\xE2ts quadrupl\xE9s aux boucliers, \xE9tourdit bri\xE8vement."]],atem:["Souffle calme","Ne fait pas de d\xE9g\xE2ts, mais ralentit de 20 % les fant\xF4mes proches.",["Respiration ventrale","Port\xE9e bien plus grande."],["Retenir son souffle","Toutes les 4 s, arr\xEAte bri\xE8vement le fant\xF4me le plus fort \xE0 port\xE9e."]],waerme:["Bouillotte","Courte port\xE9e, r\xE9chauffe tous les fant\xF4mes autour. Bonne contre les groupes.",["Cabane de couettes","Zone plus grande."],["Tout juste bouillie","50 % de d\xE9g\xE2ts en plus."]],tagebuch:["Journal intime","R\xE9v\xE8le les fant\xF4mes invisibles. Les fant\xF4mes \xE0 port\xE9e subissent 25 % de d\xE9g\xE2ts en plus.",["Carte mentale","Port\xE9e plus grande."],["Noir sur blanc","Les fant\xF4mes subissent encore plus de d\xE9g\xE2ts (+20 %)."]],leuchtturm:["Phare","Voit toute la chambre sauf 2 cases juste devant, mais pas \xE0 travers le bazar. Lent, frappe tr\xE8s fort.",["Corne de brume","Le coup \xE9tourdit bri\xE8vement et inflige 40 % de d\xE9g\xE2ts aux fant\xF4mes \xE0 c\xF4t\xE9."],["Lentille de Fresnel","Les fant\xF4mes sous 35 % de vie se dissipent juste apr\xE8s le coup (sauf les boss)."]],spieluhr:["Bo\xEEte \xE0 musique","Joue une m\xE9lodie toutes les 5 s : les fant\xF4mes \xE0 port\xE9e s\u2019endorment un instant et s\u2019arr\xEAtent. Pas les boss.",["Berceuse","Ils dorment 60 % plus longtemps, port\xE9e un peu plus grande."],["Carrousel","Joue deux fois plus souvent, mais sommeil plus court."]],kerze:["Bougie","Pas ch\xE8re. Enflamme les fant\xF4mes : chaque coup ajoute une braise qui br\xFBle 4 s. Les braises s\u2019additionnent.",["Bougie parfum\xE9e","Chaque coup ajoute aussi une braise \xE0 2 fant\xF4mes voisins, 3 au niveau IV."],["Rang\xE9e de bougies","4 braises de plus par fant\xF4me, chacune br\xFBle 30 % plus fort."]],lavalampe:["Lampe \xE0 lave","Ne tire pas. Pose des bulles de cire sur le chemin qui \xE9clatent quand un fant\xF4me marche dessus. Les fant\xF4mes volants ne les d\xE9clenchent pas.",["Cire collante","Moins de d\xE9g\xE2ts, mais \xE7a colle : 3 s 50 % plus lents et 20 % de d\xE9g\xE2ts subis en plus."],["Gros blob","80 % de d\xE9g\xE2ts en plus et explosion plus grande."]],projektor:["Projecteur d\u2019\xE9toiles","Projette des \xE9toiles au sol : les fant\xF4mes dedans ralentissent, subissent plus de d\xE9g\xE2ts et un peu de lumi\xE8re. Les volants tombent un instant.",["Voie lact\xE9e","Ciel \xE9toil\xE9 bien plus grand."],["\xC9toile filante","Toutes les 3 s, une \xE9toile filante frappe fort le fant\xF4me le plus fort du ciel."]],kuscheltier:["Doudou","Ne fait rien lui-m\xEAme, mais les tours juste \xE0 c\xF4t\xE9 font 15 % de d\xE9g\xE2ts en plus.",["Bande de doudous","Les tours \xE0 c\xF4t\xE9 font encore 15 % de d\xE9g\xE2ts en plus."],["Bisou du soir","Les tours \xE0 c\xF4t\xE9 tirent aussi 20 % plus vite, 30 % au niveau IV."]],wecker:["R\xE9veil","Se charge 5 s puis sonne : des \xE9clairs frappent jusqu\u2019\xE0 5 fant\xF4mes \xE0 port\xE9e et les \xE9tourdissent un instant.",["Bouton snooze","Sonne deux fois plus souvent, mais plus faiblement."],["Double cloche","Sonne moins souvent mais plus de deux fois plus fort et touche 4 fant\xF4mes de plus."]],traumfaenger:["Attrape-r\xEAves","Attrape \xE0 chaque vague le fant\xF4me le plus fort \xE0 port\xE9e, enti\xE8rement, sans qu\u2019il se divise. Deux d\xE8s le niveau III. Pas les boss.",["Grand filet","Attrape un fant\xF4me de plus par vague (deux au niveau IV), port\xE9e un peu plus grande."],["Beaux r\xEAves","Chaque fant\xF4me attrap\xE9 rend 1 de calme."]],drohne:["Drone chaud","Un petit drone tourne autour de la tour et r\xE9chauffe tout ce qu\u2019il fr\xF4le. Touche les volants deux fois plus fort.",["Essaim","Un deuxi\xE8me drone tourne en face."],["Turbo","Tourne plus vite, 60 % de d\xE9g\xE2ts en plus, zone chaude plus grande."]]},ghosts:{gruebel:["Fant\xF4me ruminant","Un fant\xF4me tout \xE0 fait ordinaire."],fluester:["Murmure","Petit et rapide. La chaleur l\u2019atteint mal."],zweifel:["Doute","Se divise en deux murmures quand il est dissip\xE9."],schatten:["Ombre","Coriace. Divise la lumi\xE8re par deux, sensible \xE0 la chaleur. Co\xFBte 2 de calme."],wolke:["Nuage de soucis","Grand et lent. \xC9clate en 5 murmures quand il est dissip\xE9."],abwehr:["Carapace","Porte un bouclier. Les \xE9tincelles le brisent plus vite."],schleife:["Boucle de rumination","Soigne les fant\xF4mes proches. Sensible aux \xE9tincelles."],verdraengt:["Refoulement","Invisible. Ne peut \xEAtre attaqu\xE9 qu\u2019\xE0 port\xE9e d\u2019un journal intime."],flug:["Coq-\xE0-l\u2019\xE2ne","Vole en ligne droite de l\u2019armoire au lit, par-dessus tout. La chaleur l\u2019atteint mal."],grossalb:["Le Grand Cauchemar","Boss final de la derni\xE8re nuit. Appelle des renforts trois fois. Co\xFBte 10 de calme."],albtraum:["Cauchemar","Boss. Impossible \xE0 ralentir, invoque des fant\xF4mes. Co\xFBte 5 de calme."]},whispers:["J\u2019ai bien \xE9teint la plaque ?","Et si tout le monde parlait de moi ?","Demain sera horrible.","C\u2019\xE9tait tellement g\xEAnant, cette fois-l\xE0.","De toute fa\xE7on tu n\u2019y arriveras pas.","Pourquoi tu as dit \xE7a ?","C\u2019\xE9tait quoi, ce bruit ?","Encore 4 heures de sommeil. Encore 3 \u2026","Ce mail avait l\u2019air un peu f\xE2ch\xE9.","Et si c\u2019\xE9tait vraiment grave ?","Tous les autres s\u2019en sortent.","Tu as ferm\xE9 \xE0 cl\xE9 ?"],weather:{klar:["Nuit claire","Rien de sp\xE9cial."],vollmond:["Pleine lune","Les tours de lumi\xE8re portent 15 % plus loin."],gewitter:["Orage","Les \xE9tincelles rebondissent une fois de plus."],regen:["Pluie","Tout est plus calme : fant\xF4mes 8 % plus lents."],nebel:["Brouillard","Toutes les tours portent 8 % moins loin, mais chaque fant\xF4me rapporte 15 % de courage en plus."]},phones:{msg:["Message","Les fant\xF4mes proches vont 40 % plus vite pendant 6 s.","+40 % vitesse"],call:["Appel","Les fant\xF4mes proches re\xE7oivent un bouclier de 30 % de leur vie pendant 10 s.","+30 % bouclier"],feed:["Fil d\u2019actu","Les fant\xF4mes proches deviennent invisibles pendant 8 s. Le journal les r\xE9v\xE8le.","invisibles"],news:["Alerte info","Soigne les fant\xF4mes proches de 20 % et r\xE9duit leurs d\xE9g\xE2ts subis de 30 % pendant 6 s.","+20 % vie, +30 % armure"],alarm:["R\xE9veil","Sonne fort : tous les fant\xF4mes du plateau vont 25 % plus vite pendant 12 s.","+25 % vitesse (tous)"]},rarity:{0:["Commune"],1:["Rare"],2:["\xC9pique"],3:["L\xE9gendaire"]},tstats:{power:["de puissance"],range:["de port\xE9e"],speed:["de cadence"]},diffs:{easy:["Facile","Moins de fant\xF4mes, pas de vagues qui grandissent, bonus de t\xE9l\xE9phone plus faibles et plus courts, 20 % de courage en plus, cases sp\xE9ciales surtout bonnes, 25 de calme."],normal:["Normal","Les vagues grandissent jusqu\u2019\xE0 1,8\xD7. Bonus de t\xE9l\xE9phone habituels, 20 de calme."],hard:["Difficile","25 % de fant\xF4mes en plus, vagues jusqu\u2019\xE0 2,5\xD7, bonus de t\xE9l\xE9phone 30 % plus forts, 10 % de courage en moins, plus de mauvaises cases, chaque nuit une tour co\xFBte plus et une autre moins, rarement une bloqu\xE9e, 20 de calme."],nightmare:["Cauchemar","50 % de fant\xF4mes en plus, vagues jusqu\u2019\xE0 3\xD7 qui ne diminuent jamais, bonus de t\xE9l\xE9phone 30 % plus forts et permanents, 20 % de courage en moins, cases surtout mauvaises, tours plus ch\xE8res et parfois une bloqu\xE9e, 15 de calme."]},events:{klopf:["Une pens\xE9e frappe","Laisse-la entrer : +{mut} courage, mais jusqu\u2019\xE0 la fin de la nuit chaque vague am\xE8ne 2 ombres de plus."],tee:["Faire du th\xE9","Se lever un instant pour faire du th\xE9 : +2 calme pour {cost} courage."],fenster:["Ouvrir la fen\xEAtre","De l\u2019air frais : la vague suivante est 15 % plus lente. Co\xFBte {cost} courage."],fotos:["Vieilles photos","De beaux souvenirs : toutes les tours font 20 % de d\xE9g\xE2ts en plus \xE0 la vague suivante. Co\xFBte 1 de calme."],gruebeln:["Ruminer plut\xF4t","R\xE9fl\xE9chir au lieu de dormir : +{mut} courage, mais la vague suivante a 20 % de vie en plus."]},charms:{kissen:["Coussin doudou","Les veilleuses portent 12 % plus loin."],sterne:["\xC9toiles phosphorescentes","La lumi\xE8re fait 10 % de d\xE9g\xE2ts en plus."],socken:["Chaussettes douillettes","La chaleur fait 15 % de d\xE9g\xE2ts en plus."],spieluhr:["Compter les moutons","Le souffle calme ralentit de 5 points de plus."],kerze:["Bougie chauffe-plat","Les guirlandes rebondissent une fois de plus."],lesezeichen:["Marque-page","Les journaux intimes portent 15 % plus loin."],teddy:["Nounours","La premi\xE8re vague de chaque nuit est 20 % plus lente."],kakao:["Chocolat chaud","Tu commences chaque nuit avec 2 de calme en plus."],stein:["Pierre porte-bonheur","Les fant\xF4mes rapportent 15 % de courage en plus."],werkzeug:["Tournevis","Am\xE9liorer co\xFBte 10 % de moins."],spardose:["Tirelire","Tu commences chaque nuit avec 30 de courage en plus."]},gold:["Bonne pens\xE9e","Rare et rapide. Attrape-la pour beaucoup de courage. Sinon, elle repart."],ach:{night1:["Premi\xE8re nuit","Tenir la nuit 1."],night5:["Paupi\xE8res lourdes","Tenir la nuit 5."],night10:["Oiseau de nuit","Tenir la nuit 10."],morning:["Le matin","Tenir les 15 nuits."],night20:["Insomnie","Tenir la nuit 20 en mode sans fin."],perfect:["Nuit calme","Tenir une nuit d\xE8s la 3 sans perdre de calme."],purist:["Que des veilleuses","Tenir une nuit d\xE8s la 3 avec seulement des veilleuses."],closecall:["De justesse","Tenir une nuit avec exactement 1 de calme."],gold:["Bonne pens\xE9e","Attraper une bonne pens\xE9e."],gold10:["Optimiste","Attraper 10 bonnes pens\xE9es."],light:["Lumi\xE8re","Utiliser l\u2019interrupteur."],tidy:["Chambre rang\xE9e","Ranger 5 cases en une nuit."],phone10:["Ne pas d\xE9ranger","Faire taire 10 t\xE9l\xE9phones."],maxed:["\xC0 fond","Amener une tour au niveau IV."],charms5:["Collection","Avoir 5 porte-bonheur dans une partie."],daily:["Visite du jour","R\xE9ussir une chambre du jour."],hunter:["Chasseur de fant\xF4mes","Dissiper 2 000 fant\xF4mes au total."]}}},dp={night1:["Erste Nacht","\xDCberstehe Nacht 1."],night5:["Halb m\xFCde","\xDCberstehe Nacht 5."],night10:["Nachteule","\xDCberstehe Nacht 10."],morning:["Morgen","\xDCberstehe alle 15 N\xE4chte."],night20:["Schlaflos","\xDCberstehe Nacht 20 im Endlosmodus."],perfect:["Ruhige Nacht","\xDCberstehe ab Nacht 3 eine Nacht ohne Ruheverlust."],purist:["Nur Nachtlichter","\xDCberstehe ab Nacht 3 eine Nacht nur mit Nachtlichtern."],closecall:["Knapp","\xDCberstehe eine Nacht mit genau 1 Ruhe."],gold:["Guter Gedanke","Erwische einen guten Gedanken."],gold10:["Optimist","Erwische 10 gute Gedanken."],light:["Licht an","Benutze den Lichtschalter."],tidy:["Aufger\xE4umt","R\xE4um in einer Nacht 5 Felder auf."],phone10:["Nicht st\xF6ren","Schalte 10 Handys stumm."],maxed:["Voll aufgeladen","Bring einen Turm auf Stufe IV."],charms5:["Sammlerherz","Hab 5 Talismane in einem Durchlauf."],daily:["Tagesgast","Schaffe ein t\xE4gliches Zimmer."],hunter:["Geisterj\xE4ger","L\xF6se insgesamt 2.000 Geister auf."]},Bs=Object.keys(dp),$l=n=>{let e=(Wl[Os].ach||{})[n]||dp[n];return{name:e[0],desc:e[1]}};Wl.de={weather:Object.fromEntries(Object.entries(ri).map(([n,e])=>[n,[e.name,e.info]])),phones:Object.fromEntries(Object.entries(qt).map(([n,e])=>[n,[e.name,e.info,e.fx]])),diffs:Object.fromEntries(Object.entries(vn).map(([n,e])=>[n,[e.name,e.info]])),rarity:Object.fromEntries(Object.entries(ii).map(([n,e])=>[n,[e.name]])),tstats:Object.fromEntries(Object.entries(ps).map(([n,e])=>[n,[e.name]])),events:Object.fromEntries(Object.entries(bi).map(([n,e])=>[n,[e.name,e.info]])),charms:Object.fromEntries(Object.entries(Gn).map(([n,e])=>[n,[e.name,e.info]])),dtypes:Object.fromEntries(Object.entries(zn).map(([n,e])=>[n,e.name])),towers:Object.fromEntries(Object.entries(yt).map(([n,e])=>[n,[e.name,e.desc,[e.paths.a.name,e.paths.a.desc],[e.paths.b.name,e.paths.b.desc]]])),ghosts:Object.fromEntries(Object.entries(Be).map(([n,e])=>[n,[e.name,e.info]])),whispers:Us.slice()};var Os="de",ql=()=>Os,Hh=()=>Kv[Os];function Wh(n){Os=Ra[n]?n:"de";let e=Wl[Os],t=Wl.de;for(let i in zn)zn[i].name=e.dtypes[i]||t.dtypes[i];for(let i in yt){let[s,r,a,o]=e.towers[i]||t.towers[i],l=yt[i];l.name=s,l.desc=r,l.paths.a.name=a[0],l.paths.a.desc=a[1],l.paths.b.name=o[0],l.paths.b.desc=o[1]}for(let i in Be){let[s,r]=(i==="gold"?e.gold:e.ghosts[i])||t.ghosts[i];Be[i].name=s,Be[i].info=r}for(let[i,s]of[[ri,"weather"],[qt,"phones"],[vn,"diffs"],[ii,"rarity"],[ps,"tstats"],[bi,"events"],[Gn,"charms"]])for(let r in i){let[a,o,l]=(e[s]||{})[r]||t[s][r];i[r].name=a,o!==void 0&&(i[r].info=o),l&&(i[r].fx=l)}Us.splice(0,Us.length,...e.whispers),typeof document<"u"&&(document.documentElement.lang=Os)}function R(n,e={}){let t=hp[Os][n]??hp.de[n]??n;return typeof t=="function"?t(e):t.replace(/\{(\w+)\}/g,(i,s)=>e[s]!==void 0?e[s]:i)}function $h(n=document){n.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=R(e.dataset.i18n)),n.querySelectorAll("[data-i18n-title]").forEach(e=>e.title=R(e.dataset.i18nTitle))}var nn={url:"https://smkrjeclpgmbknithiqe.supabase.co",key:"sb_publishable_c3MfGT9aDZdh7pR1AGMDzA_UDhLXyqA"},oi=()=>!!(nn.url&&nn.key);function Si(){let n={apikey:nn.key,"Content-Type":"application/json"};return nn.key.startsWith("eyJ")&&(n.Authorization="Bearer "+nn.key),n}async function fp(n=20,e=null){let t=e!=null?`&lvl=eq.${e|0}`:"",i=(r,a)=>`select=name,nights,wave,leaked,finished,created_at${r?",lvl":""}${a?",run_id,live,updated_at":""}&order=${r?"lvl.desc,":""}nights.desc,wave.desc,leaked.asc,created_at.asc&limit=${n}${r?t:""}`,s=await fetch(`${nn.url}/rest/v1/scores?${i(!0,!0)}`,{headers:Si()});if(s.ok||(s=await fetch(`${nn.url}/rest/v1/scores?${i(!0,!1)}`,{headers:Si()})),s.ok||(s=await fetch(`${nn.url}/rest/v1/scores?${i(!1,!1)}`,{headers:Si()})),!s.ok)throw new Error(R("lbUnreachable"));return s.json()}async function pp({name:n,nights:e,wave:t,killed:i,leaked:s,lvl:r=1}){let a={p_name:n,p_nights:e,p_wave:t,p_killed:i,p_leaked:s},o=c=>fetch(`${nn.url}/rest/v1/rpc/submit_score`,{method:"POST",headers:Si(),body:JSON.stringify(c)}),l=await o({...a,p_lvl:r});if(l.status===404&&(l=await o(a)),!l.ok){let c=await l.text();throw new Error(/zu schnell/.test(c)?R("lbWait"):R("lbFailed"))}}var qh=!1,mp=()=>!qh;async function gp({run:n,token:e,name:t,nights:i,wave:s,killed:r,leaked:a,lvl:o=1,live:l=!0}){if(qh)return!1;let c=await fetch(`${nn.url}/rest/v1/rpc/live_score`,{method:"POST",headers:Si(),body:JSON.stringify({p_run:n,p_token:e,p_name:t,p_nights:i,p_wave:s,p_killed:r,p_leaked:a,p_lvl:o,p_live:l})});if(c.status===404)return qh=!0,!1;if(!c.ok){let u=await c.text();throw new Error(/zu schnell/.test(u)?R("lbWait"):R("lbFailed"))}return!0}async function xp(n){let e=await fetch(`${nn.url}/rest/v1/scores?select=name,nights,wave,leaked,finished,lvl,run_id,live,updated_at&run_id=eq.${encodeURIComponent(n)}`,{headers:Si()});return e.ok&&(await e.json())[0]||null}async function _p(n,e=20){let t=`select=name,won,wave,ruhe,killed&day=eq.${encodeURIComponent(n)}&order=won.desc,wave.desc,ruhe.desc,killed.desc,created_at.asc&limit=${e}`,i=await fetch(`${nn.url}/rest/v1/daily_scores?${t}`,{headers:Si()});if(!i.ok)throw new Error(R("lbUnreachable"));return i.json()}async function yp({day:n,name:e,won:t,wave:i,ruhe:s,killed:r}){let a=await fetch(`${nn.url}/rest/v1/rpc/submit_daily`,{method:"POST",headers:Si(),body:JSON.stringify({p_day:n,p_name:e,p_won:t,p_wave:i,p_ruhe:s,p_killed:r})});if(!a.ok){let o=await a.text();throw new Error(/zu schnell/.test(o)?R("lbWait"):R("lbFailed"))}}var Jv="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";function vp(){let n=new Uint32Array(8);return crypto.getRandomValues(n),Array.from(n,e=>Jv[e%32]).join("")}var bp=n=>String(n||"").toUpperCase().replace(/[^0-9A-Z]/g,"").slice(0,8),Xh=n=>n.slice(0,4)+"-"+n.slice(4);async function Mp(n,e){if(!(await fetch(`${nn.url}/rest/v1/rpc/save_game`,{method:"POST",headers:Si(),body:JSON.stringify({p_code:n,p_data:e})})).ok)throw new Error(R("lbFailed"))}async function Sp(n){let e=await fetch(`${nn.url}/rest/v1/rpc/load_game`,{method:"POST",headers:Si(),body:JSON.stringify({p_code:n})});if(!e.ok)throw new Error(R("lbUnreachable"));return e.json()}var z=n=>document.getElementById(n),yu="nachtlicht-v1",Yp={};try{Yp=JSON.parse(localStorage.getItem(yu)||"{}")}catch{}var k=Object.assign({best:0,night:1,bonus:0,auto:!1,info:!0,seenTypes:[],finished:!1,total:{killed:0,leaked:0},charms:[],ach:{},life:{killed:0,gold:0,phones:0}},Yp);Wh(k.lang||up());var _t=()=>{try{localStorage.setItem(yu,JSON.stringify(k))}catch{}Zp()},wp=0,Rr="",Qv=()=>{let n=new Date,e=t=>String(t).padStart(2,"0");return`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())}-${e(n.getHours())}-${e(n.getMinutes())}-${e(n.getSeconds())}`};function Zp(n){!k.cloud||!oi()||(clearTimeout(wp),wp=setTimeout(async()=>{try{await Mp(k.cloud,k),Rr=Qv()}catch{Rr=""}let e=document.getElementById("cloudStatus");e&&(e.textContent=Rr?R("codeSynced",{t:Rr}):R("lbUnreachable"))},n?50:3e3))}var vu=matchMedia("(prefers-reduced-motion: reduce)").matches,Lt=new Bl({antialias:!k.low,powerPreference:"high-performance"});Lt.setPixelRatio(k.low?1:Math.min(2,devicePixelRatio));Lt.outputColorSpace=Jt;Lt.shadowMap.enabled=!k.low;Lt.shadowMap.type=Rs;Lt.shadowMap.autoUpdate=!1;var La=!0,Yh=0,Tp="";Lt.domElement.id="view";document.body.prepend(Lt.domElement);var ci=new Zr;ci.background=new He(527126);ci.fog=new Yr(527126,18,42);var gn=new dn(45,1,.1,200),Wn=new Vl(gn,Lt.domElement);Wn.enableDamping=!0;Wn.maxPolarAngle=1.25;Wn.minDistance=6;Wn.maxDistance=40;Wn.mouseButtons={LEFT:0,MIDDLE:1,RIGHT:2};var ou=new oa(6978761,1182748,.9),lu=new ua(2236996,.6);ci.add(ou,lu);var xs=new ha(11188479,1.6);xs.castShadow=!0;xs.shadow.mapSize.set(2048,2048);xs.shadow.bias=-8e-4;ci.add(xs,xs.target);var zs=matchMedia("(pointer: coarse)").matches,bu=()=>innerWidth<=760||innerHeight<=500;function Mu(){document.documentElement.style.setProperty("--hdr",document.querySelector("header").offsetHeight+"px");let n=innerWidth,e=innerHeight;Lt.setSize(n,e),gn.aspect=n/e,gn.updateProjectionMatrix(),hm(),typeof E<"u"&&E&&jp()}function jp(){let n=E.level,e=gn.aspect*(1-cm()/innerWidth),t=e<.85,i=(t?n.H:n.W)+2,s=(t?n.W:n.H)+2,r=ti.degToRad(gn.fov/2),a=Math.atan(Math.tan(r)*e),o=Math.max(i/2/Math.tan(a),s/2*.9/Math.tan(r))+s*(t?.1:.25);bu()&&(o*=t?1:innerHeight<=500?1.25:1.12);let l=t?new N(.62,.78,0):new N(0,.8,.6);Wn.target.set(t?.4:0,0,t?0:.5),gn.position.copy(Wn.target).addScaledVector(l.normalize(),o),Wn.maxDistance=Math.max(40,o*1.6);let c=E.weather==="nebel"?.62:1;ci.fog.near=o*.7*c,ci.fog.far=o*1.9*c,Wn.update()}addEventListener("resize",Mu);Mu();var Kp=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let i=new as(n);return i.colorSpace=Jt,i})(),Ai=(n,e=.5)=>new Ue({map:Kp,color:n,transparent:!0,opacity:e,blending:Vt,depthWrite:!1}),Nt=new zi(1,1),Pe=(n,e={})=>new ln({color:n,roughness:.85,metalness:.05,...e}),E=null,rt=null,Su=0,wu=0,_s=1,Ye=!1,It=null,at=null,Ci=new Map,Ti=new Map,Vs=[],tc=new Map,Ua=new Map,gs=null,Kl=6,ks=0,Hn=null,Vn=null,Gs=null,wi=null,vt=0,ht=(n,e,t=0)=>new N(n-Su,t,e-wu);function eb(){rt&&(ci.remove(rt),rt.traverse(h=>{h.geometry&&h.geometry!==Nt&&h.geometry.dispose()})),Ci.clear(),Ti.clear(),tc.clear(),Ua.clear(),Vs.length=0,rt=new ot,ci.add(rt);let n=E.level;Su=(n.W-1)/2,wu=(n.H-1)/2;let e=ni(n.seed),t=new q(new Qe(n.W+3,.2,n.H+3),Pe(1317420));t.position.y=-.42,t.receiveShadow=!0,rt.add(t);let i=[],s=[];for(let h=0;h<n.H;h++)for(let m=0;m<n.W;m++){let x=n.grid[h*n.W+m];(x===Wi||x===si?i:s).push([m,h,x])}let r=new Dt,a=new ss(new Qe(1,.32,1),Pe(3811874),i.length);i.forEach(([h,m],x)=>{r.position.copy(ht(h,m,-.165)),r.updateMatrix(),a.setMatrixAt(x,r.matrix)}),a.receiveShadow=!0,rt.add(a);let o=new q(new zi(n.W,n.H),new ln({map:tb(n,e),roughness:.8,metalness:0,alphaTest:.5}));o.rotation.x=-Math.PI/2,o.position.set(0,.001,0),o.receiveShadow=!0,rt.add(o),ib(n,e);let l=new ss(new Qe(1,.12,1),Pe(8023966,{emissive:2760517}),s.length);s.forEach(([h,m],x)=>{r.position.copy(ht(h,m,-.3)),r.updateMatrix(),l.setMatrixAt(x,r.matrix),l.setColorAt(x,new He(8023966).multiplyScalar(.9+e()*.15))}),l.receiveShadow=!0,rt.add(l);let c=[8014684,4156794,9075274,4935546,6963007];for(let h=0;h<26;h++){let m=Math.floor(e()*4),x=m<2?-1.4+e()*(n.W+1.8):m===2?-1.5:n.W+.5,f=m>=2?-1.4+e()*(n.H+1.8):m===0?-1.5:n.H+.5,g=.12+e()*.3,y=new q(new Qe(.3+e()*.5,g,.3+e()*.4),Pe(c[h%5]));y.position.copy(ht(x,f,-.32+g/2)),y.rotation.y=e()*3,y.castShadow=!0,rt.add(y)}for(let h of n.clutter){let m=rb(h);m.position.copy(ht(h.x,h.y,0)),m.rotation.y=h.rot,m.traverse(x=>{x.isMesh&&(x.castShadow=!0,x.receiveShadow=!0)}),rt.add(m),tc.set(h.x+","+h.y,m)}if(gs=null,E.weather==="regen"&&!vu){let m=new Float32Array(2100);for(let f=0;f<700;f++)m[f*3]=(e()-.5)*(n.W+4),m[f*3+1]=e()*9,m[f*3+2]=(e()-.5)*(n.H+4);let x=new Gt;x.setAttribute("position",new lt(m,3)),gs=new ta(x,new fr({color:10467583,size:.06,transparent:!0,opacity:.55,depthWrite:!1})),gs.visible=!k.low,rt.add(gs)}xs.intensity=E.weather==="vollmond"?2.6:E.weather==="nebel"?1.1:1.6,n.spawns.forEach(([h,m])=>{let x=new ot,f=new q(new Qe(.9,1.5,.55),Pe(2760752));f.position.y=.45,f.castShadow=!0,x.add(f);let g=new q(new Qe(.06,1.2,.58),new Ue({color:11832575}));g.position.y=.45,x.add(g);let y=new q(Nt,Ai(10185727,.9));y.rotation.x=-Math.PI/2,y.scale.setScalar(2.2),y.position.y=-.22,x.add(y),x.position.copy(ht(h,m,0)),h===0?x.rotation.y=Math.PI/2:m===0?x.rotation.y=0:x.rotation.y=Math.PI,h===0?x.position.x-=.2:m===0?x.position.z-=.2:x.position.z+=.2,rt.add(x)});{let[h,m]=n.goal,x=new ot,f=new q(new Qe(1.5,.3,1.1),Pe(7231041));f.position.y=-.05;let g=new q(new Qe(1.4,.2,1),Pe(14673130));g.position.y=.2;let y=new q(new Qe(.95,.24,1.04),Pe(4026024));y.position.set(-.25,.24,0);let S=new q(new Qe(.32,.14,.75),Pe(16184042));S.position.set(.5,.36,0);let M=new q(new Qe(.12,.8,1.1),Pe(7231041));M.position.set(.74,.25,0);let C=new q(new We(.13,16,12),Pe(11565642));C.position.set(.2,.42,.25);for(let _ of[f,g,y,S,M,C])_.castShadow=!0,_.receiveShadow=!0,x.add(_);let T=new q(Nt,Ai(16765578,.55));T.rotation.x=-Math.PI/2,T.scale.setScalar(3.2),T.position.y=-.22,x.add(T),x.position.copy(ht(h,m,0)),x.position.x+=.35,rt.add(x),wi={g:x,glow:T,shake:0}}let u=n.routes.length*6;Hn=new ss(new We(.06,8,6),new Ue({color:13150463,transparent:!0,opacity:.8}),u),Hn.userData.items=[],n.routes.forEach(h=>{for(let m=0;m<6;m++)Hn.userData.items.push({ro:h,d:m/6*h.len})}),Hn.visible=!k.low,rt.add(Hn),Vn=new q(Nt,new Ue({color:8188064,transparent:!0,opacity:.35,depthWrite:!1})),Vn.rotation.x=-Math.PI/2,Vn.scale.setScalar(.96),Vn.visible=!1,rt.add(Vn),Gs=new q(new An(.96,1,64),new Ue({color:16777215,transparent:!0,opacity:.45,side:xt,depthWrite:!1})),Gs.rotation.x=-Math.PI/2,Gs.visible=!1,rt.add(Gs);let p=Math.max(n.W,n.H*1.4);jp(),xs.position.set(-n.W*.4,14,-n.H*.6);let d=xs.shadow.camera;d.left=-p,d.right=p,d.top=p,d.bottom=-p,d.near=1,d.far=50,d.updateProjectionMatrix()}var Ep=[["#7a3b4c","#c98a6a"],["#2f5170","#9fc0d8"],["#4f6b45","#d8c98a"],["#6e5a2f","#e0c890"],["#54407a","#c9a8ff"],["#7a4a2a","#e8b07a"]];function tb(n,e){let i=document.createElement("canvas");i.width=n.W*64,i.height=n.H*64;let s=i.getContext("2d"),r=64/3;for(let l=0;l<i.height;l+=r){let c=-e()*64*3;for(;c<i.width;){let u=64*(2+e()*3),p=30+e()*10,d=22+e()*8;s.fillStyle=`hsl(${d},${32+e()*10}%,${p}%)`,s.fillRect(c,l,u,r),s.strokeStyle="rgba(30,18,10,.18)",s.lineWidth=1;for(let h=0;h<3;h++){let m=l+3+e()*(r-6);s.beginPath(),s.moveTo(c,m),s.bezierCurveTo(c+u*.3,m+2,c+u*.6,m-2,c+u,m+e()*2),s.stroke()}s.fillStyle="rgba(20,12,6,.55)",s.fillRect(c,l,2,r),c+=u}s.fillStyle="rgba(20,12,6,.5)",s.fillRect(0,l,i.width,1.5)}let a=2+Math.floor(e()*3);for(let l=0;l<a;l++){let c=(3+Math.floor(e()*4))*64,u=(2+Math.floor(e()*3))*64,p=Math.floor(e()*(n.W*64-c)),d=Math.floor(e()*(n.H*64-u)),[h,m]=Ep[Math.floor(e()*Ep.length)],x=Math.floor(e()*3),f=e()<.35;if(s.save(),s.beginPath(),f?s.ellipse(p+c/2,d+u/2,c/2,u/2,0,0,Math.PI*2):s.rect(p,d,c,u),s.clip(),s.fillStyle=h,s.fillRect(p,d,c,u),s.fillStyle=m,x===0)for(let g=0;g<c;g+=18)s.fillRect(p+g,d,6,u);else if(x===1)for(let g=d+14;g<d+u;g+=28)for(let y=p+14+g/28%2*14;y<p+c;y+=28)s.beginPath(),s.moveTo(y,g-8),s.lineTo(y+8,g),s.lineTo(y,g+8),s.lineTo(y-8,g),s.fill();else{s.globalAlpha=.5;for(let g=0;g<40;g++)s.beginPath(),s.arc(p+e()*c,d+e()*u,3+e()*6,0,Math.PI*2),s.fill();s.globalAlpha=1}s.strokeStyle=m,s.lineWidth=7,s.globalAlpha=.9,s.beginPath(),f?s.ellipse(p+c/2,d+u/2,c/2-10,u/2-10,0,0,Math.PI*2):s.rect(p+10,d+10,c-20,u-20),s.stroke(),s.globalAlpha=1;for(let g=0;g<c*u/60;g++)s.fillStyle=e()<.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.07)",s.fillRect(p+e()*c,d+e()*u,2,2);s.restore()}s.strokeStyle="rgba(10,8,20,.32)",s.lineWidth=1.5;for(let l=0;l<=n.W;l++)s.beginPath(),s.moveTo(l*64,0),s.lineTo(l*64,i.height),s.stroke();for(let l=0;l<=n.H;l++)s.beginPath(),s.moveTo(0,l*64),s.lineTo(i.width,l*64),s.stroke();for(let l=0;l<n.H;l++)for(let c=0;c<n.W;c++){let u=n.grid[l*n.W+c];u!==Wi&&u!==si&&s.clearRect(c*64,l*64,64,64)}let o=new as(i);return o.colorSpace=Jt,o.anisotropy=Math.min(8,Lt.capabilities.getMaxAnisotropy()),o}var cu=[],Jl=2.8;function nb(n){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d"),i=[220,260,160,20][Math.floor(n()*4)];t.fillStyle=`hsl(${i},22%,26%)`,t.fillRect(0,0,256,256),t.fillStyle=`hsla(${i},25%,36%,.6)`;for(let r=0;r<256;r+=32)t.fillRect(r,0,10,256);t.fillStyle=`hsla(${i},30%,50%,.25)`;for(let r=16;r<256;r+=48)for(let a=21;a<256;a+=32)t.beginPath(),t.arc(a,r+a/32%2*24,4,0,Math.PI*2),t.fill();let s=new as(e);return s.colorSpace=Jt,s.wrapS=s.wrapT=1e3,s}function ib(n,e){cu=[];let t=nb(e),i=n.W+3,s=n.H+3,r=.18,a=[{n:new N(0,0,-1),len:i,pos:new N(0,0,-s/2),rot:0},{n:new N(0,0,1),len:i,pos:new N(0,0,s/2),rot:Math.PI},{n:new N(-1,0,0),len:s,pos:new N(-i/2,0,0),rot:Math.PI/2},{n:new N(1,0,0),len:s,pos:new N(i/2,0,0),rot:-Math.PI/2}],o=Math.floor(e()*4);a.forEach((l,c)=>{let u=new ot;u.position.copy(l.pos),u.position.y=-.32,u.rotation.y=l.rot;let p=t.clone();p.needsUpdate=!0,p.repeat.set(l.len/1.6,Jl/1.6);let d=new ln({map:p,roughness:.95}),h=new q(new Qe(l.len+r,Jl,r),d);h.position.y=Jl/2,h.receiveShadow=!0,u.add(h);let m=new q(new Qe(l.len+r+.02,.22,r+.06),Pe(14209216));m.position.y=.11,u.add(m);let x=new ot;if(u.add(x),c===o){let f=Math.min(2.6,l.len*.3),g=(e()-.5)*(l.len-f-2),y=new q(Nt,new Ue({color:E.weather==="gewitter"||E.weather==="regen"?2766160:3426170}));y.scale.set(f,1.3,1),y.position.set(g,1.6,r/2+.01),x.add(y);let S=new q(new We(.16,16,10),new Ue({color:16052440}));S.position.set(g+f*.25,1.85,r/2+.02),S.scale.z=.2,x.add(S);let M=new q(Nt,Ai(11188479,.35));M.scale.set(f*1.8,2.4,1),M.position.set(g,1.6,r/2+.03),x.add(M);let C=Pe(15262420);for(let[_,w,B,L]of[[f+.16,.08,0,.69],[f+.16,.12,0,-.69],[.08,1.4,-f/2-.04,0],[.08,1.4,f/2+.04,0],[.05,1.3,0,0]]){let F=new q(new Qe(_,w,.08),C);F.position.set(g+B,1.6+L,r/2+.04),x.add(F)}let T=new q(new Qe(f+.4,.06,.22),C);T.position.set(g,.9,r/2+.1),x.add(T)}else{let f=1+Math.floor(e()*2);for(let g=0;g<f;g++){let y=.5+e()*.6,S=.4+e()*.5,M=(e()-.5)*(l.len-3),C=new q(new Qe(y+.1,S+.1,.05),Pe(e()<.5?2759956:12560250));C.position.set(M,1.5+e()*.5,r/2+.025),x.add(C);let T=new q(Nt,Pe(new He().setHSL(e(),.35,.35)));T.scale.set(y,S,1),T.position.copy(C.position).setZ(r/2+.052),x.add(T)}}x.traverse(f=>{f.isMesh&&(f.castShadow=!1)}),rt.add(u),cu.push({g:u,body:h,decor:x,n:l.n,h:1})})}function sb(n){let e=gn.position.clone().sub(Wn.target).setY(0).normalize();for(let t of cu){let s=t.n.dot(e)>.25?.12:1;Math.abs(s-t.h)<.002||(t.h+=(s-t.h)*Math.min(1,n*6),La=!0,t.body.scale.y=t.h,t.body.position.y=Jl*t.h/2,t.decor.visible=t.h>.8)}}var Ap=[9063260,4156794,6978106,4935578,10119738,7829367,11575440],qi=new We(.5,14,10);function rb(n){let e=new ot,t=s=>Ap[Math.floor(n.v*97+s*3)%Ap.length],i=(s,r,a,o,l,c,u,p,d=0,h=0)=>{let m=new q(s,Pe(r));return m.scale.set(a,o,l),m.position.set(c,u,p),m.rotation.set(0,d,h),e.add(m),m};if(n.kind==="socken"){for(let[r,a,o,l]of[[0,-.12,.05,.4],[1,.14,-.1,-.9]]){let c=new ot;c.position.set(a,0,o),c.rotation.y=l,e.add(c);let u=new q(new st(.07,.07,.34,10),Pe(t(r)));u.rotation.z=Math.PI/2,u.position.y=.07,c.add(u);let p=new q(new st(.075,.075,.18,10),Pe(t(r)));p.position.set(.2,.07,.07),p.rotation.x=Math.PI/2,c.add(p);let d=new q(new We(.078,10,8),Pe(5917242));d.position.set(.2,.07,.16),c.add(d)}let s=new q(qi,new Ue({color:10149738,transparent:!0,opacity:.12,depthWrite:!1}));s.scale.set(.5,.3,.5),s.position.y=.35,e.add(s)}else if(n.kind==="waesche")i(qi,t(0),.85,.32,.7,0,.12,0),i(qi,t(1),.55,.26,.5,.12,.26,-.08,.6),i(qi,t(2),.45,.22,.4,-.15,.3,.1,1.2),i(new Qe(.5,.03,.12),t(3),1,1,1,.1,.38,.12,.4,.2);else if(n.kind==="decke")i(qi,14673130,.95,.28,.85,0,.1,0),i(qi,4026024,.7,.3,.6,-.08,.2,.05,.8),i(qi,14673130,.4,.22,.35,.2,.28,-.1);else if(n.kind==="korb"){let s=new q(new st(.36,.3,.42,16,1,!0),Pe(11569754,{side:xt}));s.position.y=.21,e.add(s),i(new st(.3,.3,.02,16),10123850,1,1,1,0,.01,0),i(qi,t(0),.62,.35,.62,0,.42,0),i(qi,t(4),.3,.2,.3,.15,.56,.05)}else if(n.kind==="buecher")for(let s=0;s<3+Math.floor(n.v*3);s++)i(new Qe(.5,.09,.36),t(s+2),1,1,1,s%2*.03,.045+s*.09,0,s*.35%.9);else for(let[s,r,a,o,l]of[[0,-.12,0,.3,0],[1,.15,.08,-.6,1.2]]){let c=new ot;c.position.set(r,0,a),c.rotation.set(0,o,0),e.add(c);let u=new ot;u.rotation.x=l*.9,c.add(u);let p=new q(new Qe(.16,.04,.4),Pe(15658734));p.position.y=.04,u.add(p);let d=new q(new Qe(.15,.12,.3),Pe(t(s+1)));d.position.set(0,.11,-.04),u.add(d)}return e}var Cp=(()=>{let n=[];for(let i=0;i<=12;i++){let s=i/12*(Math.PI/2);n.push(new Ce(Math.sin(s)*.5,.55+Math.cos(s)*.5))}n.reverse(),n.push(new Ce(.52,.2),new Ce(.56,0));let e=new ra(n,28),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getY(i);if(s<.05){let r=Math.atan2(t.getZ(i),t.getX(i));t.setY(i,s+Math.sin(r*7)*.08)}}return e.computeVertexNormals(),e})(),Rp=new We(.075,10,8),ab=new We(.06,10,8);function ob(n,e,t){let i=n==="gold"?1:n==="schatten"||e.boss?.15:.35,s={schatten:.95,verdraengt:.55,wolke:.88,abwehr:.95,albtraum:.95}[n]??.82,r=Pe(e.color,{emissive:e.color,emissiveIntensity:i,transparent:!0,opacity:s,roughness:.5}),a=(m,x=0,f=0,g=0,y=t)=>{let S=new q(m,r);return S.position.set(x,f,g),y.add(S),S},o=new Ue({color:1118488}),l=(m,x,f,g,y=1118488,S=t)=>{let M=y===1118488?o:new Ue({color:y});for(let C of[-1,1]){let T=new q(Rp,M);T.position.set(m,x,C*f),T.scale.set(.6*g,1.3*g,g),S.add(T)}},c=(m,x=0,f=.45)=>{let g=new q(Nt,new Ue({map:Kp,color:x,transparent:!0,opacity:f,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.scale.setScalar(m),g.position.y=.02,g},u,p=null,d=null,h=.12;if(n==="fluester"){u=a(new We(.34,18,14),.1,.55,0);let m=new q(new Kn(.3,.95,16),r);m.rotation.z=Math.PI/2,m.position.set(-.45,.55,0),t.add(m),l(.38,.6,.1,.7),h=.25,p=(x,f)=>{x.g.position.z=Math.sin(x.phase*3)*.14,m.scale.set(1+Math.sin(x.phase*6)*.15,1,1),m.rotation.y=Math.sin(x.phase*3)*.4}}else if(n==="zweifel"){let m=new ot,x=new ot;t.add(m,x),u=a(new We(.34,18,14),0,.5,0,m),a(new We(.34,18,14),0,.5,0,x);for(let[f,g]of[[m,-1],[x,1]]){let y=new q(Rp,o);y.position.set(.3,.6,g*.05),y.scale.set(.8,1.6,1.2),f.add(y);let S=new q(new Qe(.03,.03,.16),o);S.position.set(.32,.76,g*.04),S.rotation.x=g*.5,f.add(S)}p=f=>{let g=.17+Math.sin(f.phase*1.3)*.07;m.position.set(0,Math.sin(f.phase)*.06,-g),x.position.set(0,-Math.sin(f.phase)*.06,g),m.rotation.x=-.15,x.rotation.x=.15}}else if(n==="schatten"){let m=new ot;m.rotation.z=-.18,t.add(m),u=a(new st(.16,.34,1.25,14),0,.62,0,m),a(new We(.2,14,12),.05,1.38,0,m);let x=[];for(let f of[-1,1]){let g=new ot;g.position.set(.02,1.15,f*.22),m.add(g);let y=new q(new st(.035,.05,.95,8),r);y.position.y=-.47,g.add(y),x.push(g)}l(.2,1.42,.08,.6,13081599,m),t.add(c(1.6,0,.6)),h=0,p=f=>{f.g.position.y=0,x.forEach((g,y)=>{g.rotation.z=Math.sin(f.phase*1.2+y*Math.PI)*.35+.2}),m.rotation.x=Math.sin(f.phase*.6)*.06}}else if(n==="wolke"){u=a(new We(.42,16,12),0,.95,0);for(let[y,S,M,C]of[[-.35,.88,.25,.3],[.3,.9,-.28,.32],[-.2,1.15,-.2,.3],[.25,1.1,.22,.28],[.05,.82,.42,.25]])a(new We(C,14,10),y,S,M);l(.4,1,.13,.9);let m=new q(new Qe(.03,.03,.18),o);m.position.set(.42,1.16,.12),m.rotation.x=.4,t.add(m);let x=m.clone();x.position.z=-.12,x.rotation.x=-.4,t.add(x);let f=new Ue({color:10471679,transparent:!0,opacity:.8}),g=[];for(let y=0;y<9;y++){let S=new q(new st(.015,.015,.14,4),f);S.position.set((Math.random()-.5)*.7,Math.random()*.6,(Math.random()-.5)*.7),t.add(S),g.push(S)}h=.35,p=(y,S)=>{for(let M of g)M.position.y-=S*2.2,M.position.y<-.3&&(M.position.y=.6)}}else if(n==="abwehr"){let m=new ot;m.position.y=.45,t.add(m),u=a(new We(.36,18,14),0,0,0,m);let x=new Kn(.08,.36,6);for(let f=0;f<26;f++){let g=1-f/25*2,y=Math.sqrt(1-g*g),S=f*2.39996,M=new N(Math.cos(S)*y,g,Math.sin(S)*y),C=new q(x,r);C.position.copy(M.clone().multiplyScalar(.42)),C.quaternion.setFromUnitVectors(new N(0,1,0),M),m.add(C)}l(.34,.5,.11,.7),h=.02,p=(f,g,y)=>{m.rotation.z-=g*y.speed*(1-y.slow)*2.6*(y.stun>0?0:1),f.g.position.y=Math.abs(Math.sin(f.phase*2))*.05}}else if(n==="schleife"){let m=new ot;m.position.y=.55,t.add(m),u=a(new Bn(.36,.13,12,32),0,0,0,m);for(let g=0;g<4;g++){let y=new q(new We(.07,8,6),r),S=g/4*Math.PI*2;y.position.set(Math.cos(S)*.36,Math.sin(S)*.36,.13),m.add(y)}let x=new q(new We(.17,14,12),new Ue({color:16056312}));x.position.y=.55,t.add(x);let f=new q(new We(.08,10,8),o);f.position.set(.13,.55,0),t.add(f),d=new q(new Bn(.42,.03,8,32),new Ue({color:8380592,transparent:!0,opacity:.8})),d.rotation.x=Math.PI/2,d.position.y=1.15,t.add(d),h=.05,p=(g,y,S)=>{m.rotation.z-=y*3*(S.stun>0?0:1),f.position.z=Math.sin(g.phase*.7)*.06}}else if(n==="verdraengt"){let m=new st(.22,.42,1,20,6,!0),x=m.attributes.position;for(let f=0;f<x.count;f++){let g=x.getY(f);if(g<-.3){let y=Math.atan2(x.getZ(f),x.getX(f));x.setY(f,g+Math.sin(y*5)*.08)}}m.computeVertexNormals(),r.side=xt,u=a(m,0,.6,0),a(new We(.22,16,10,0,Math.PI*2,0,Math.PI/2),0,1.1,0),l(.2,.95,.08,.8),p=f=>{u.scale.set(1+Math.sin(f.phase*2)*.06,1,1+Math.cos(f.phase*2)*.06),f.g.rotation.x=Math.sin(f.phase*.8)*.1}}else if(e.boss){u=a(Cp),l(.42,.68,.17,1.2,16724804);let m=new q(new Qe(.05,.08,.36),new Ue({color:16724804}));m.position.set(.47,.42,0),t.add(m);for(let f of[-1,1]){let g=new q(new Kn(.08,.34,8),Pe(2228232));g.position.set(0,1.1,f*.24),g.rotation.x=f*.5,t.add(g)}let x=[];for(let f=0;f<6;f++){let g=f/6*Math.PI*2,y=new ot;y.position.set(Math.cos(g)*.4,.05,Math.sin(g)*.4),t.add(y);let S=new q(new Kn(.07,.9,8),r);S.rotation.x=Math.PI,S.position.y=-.2,y.add(S),x.push([y,g])}t.add(c(2.6,16719936,.5)),h=.3,p=f=>{x.forEach(([g,y],S)=>{g.rotation.set(Math.sin(f.phase+S)*.4*Math.cos(y),0,Math.sin(f.phase+S)*.4*Math.sin(y))})}}else if(n==="flug"){u=a(new We(.32,16,12),0,.5,0),l(.3,.56,.1,.7);let m=new Ue({color:e.color,transparent:!0,opacity:.55,side:xt,depthWrite:!1}),x=[];for(let f of[-1,1]){let g=new q(new Cs(.42,3),m);g.position.set(-.05,.6,f*.22),g.rotation.x=Math.PI/2,g.userData.s=f,t.add(g),x.push(g)}t.add(c(1.2,0,.3)),h=.9,p=f=>{for(let g of x)g.rotation.x=Math.PI/2+g.userData.s*Math.sin(f.phase*9)*.7}}else if(n==="gold"){u=a(new We(.42,18,14),0,.5,0),l(.36,.58,.12,.8),d=new ot,d.position.y=.5,t.add(d);for(let m=0;m<4;m++){let x=new q(Nt,Ai(16773792,.9)),f=m/4*Math.PI*2;x.position.set(Math.cos(f)*.62,Math.sin(f)*.62,0),x.scale.setScalar(.35),d.add(x)}t.add(c(2.2,16767050,.6)),p=m=>{m.g.rotation.y+=.02}}else{u=a(Cp),l(.42,.68,.15,1);let m=new q(ab,o);m.position.set(.44,.46,0),m.scale.set(.5,1.4,.9),t.add(m),p=x=>{x.g.rotation.x=Math.sin(x.phase*.5)*.14}}return u.userData.glow=i,{body:u,anim:p,extra:d,opacity:s,hover:h}}function lb(n){let e=Be[n.type],t=new ot,i=ob(n.type,e,t),s=i.body,r=i.extra||null;t.scale.setScalar(e.size*2);let a=new ot,o=new q(Nt,new Ue({color:0,transparent:!0,opacity:.6,depthTest:!1})),l=new q(Nt,new Ue({color:16747176,transparent:!0,depthTest:!1}));o.scale.set(.7,.08,1),l.scale.set(.68,.06,1),l.position.z=.001,o.renderOrder=10,l.renderOrder=11,a.add(o,l);let c=null,u=null;n.shieldMax&&(c=new q(Nt,new Ue({color:0,transparent:!0,opacity:.6,depthTest:!1})),u=new q(Nt,new Ue({color:7325951,transparent:!0,depthTest:!1})),c.scale.set(.7,.06,1),c.position.y=.075,u.scale.set(.68,.04,1),u.position.set(0,.075,.001),c.renderOrder=10,u.renderOrder=11,a.add(c,u));let p=new ot;p.add(t,a);let d=null;n.shieldMax&&(d=new q(new We(.75,20,14),new Ue({color:10475775,transparent:!0,opacity:.25,blending:Vt,depthWrite:!1})),d.position.y=.55,t.add(d));let h=new q(new An(.32,.4,24),new Ue({color:13215999,transparent:!0,opacity:.8,side:xt,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.03,h.visible=!1,p.add(h);let m=new q(new An(.42,.56,28),new Ue({color:16777215,transparent:!0,opacity:.8,side:xt,depthWrite:!1,blending:Vt}));m.rotation.x=-Math.PI/2,m.position.y=.04,m.visible=!1,p.add(m);let x=new q(Nt,new Ue({color:qt.call.color,transparent:!0,depthTest:!1}));x.scale.set(.68,.04,1),x.position.set(0,-.07,.002),x.renderOrder=12,x.visible=!1,a.add(x),rt.add(p);let f={root:p,g:t,body:s,bar:a,bg:o,fg:l,sbg:c,sfg:u,shield:d,mark:h,aura:m,tfg:x,extra:r,anim:i.anim,baseOpacity:i.opacity,hover:i.hover??.12,phase:Math.random()*6,dying:0,last:ht(n.x,n.y)};return p.position.copy(ht(n.x,n.y)),Ci.set(n.id,f),f}var cb=new An(.4,.5,40);function Jp(n){let e=yt[n.type],t=new ot,i=new q(new st(.36,.42,.22,20),Pe(3817301));i.position.y=.11,i.castShadow=!0,i.receiveShadow=!0,t.add(i);let s=new ln({color:e.color,emissive:e.color,emissiveIntensity:1.4}),r=new ot;if(t.add(r),n.type==="nachtlicht"){let p=new q(new st(.05,.07,.5,10),Pe(12169894));p.position.y=.45,t.add(p);let d=new q(new We(.18,18,14),s);d.position.y=.78,r.add(d);let h=new q(new st(.12,.24,.18,16,1,!0),Pe(15852488,{side:xt}));h.position.y=.92,r.add(h)}else if(n.type==="atem"){let p=new q(new We(.22,20,16),new ln({color:e.color,emissive:e.color,emissiveIntensity:.8,transparent:!0,opacity:.7}));p.position.y=.6,r.add(p);let d=new q(new Bn(.32,.03,8,32),s);d.position.y=.6,d.rotation.x=Math.PI/2,r.add(d),r.userData.orb=p}else if(n.type==="kette"){let p=new q(new st(.04,.05,.9,8),Pe(7231041));p.position.y=.6,t.add(p);let d=[16751317,16765562,9430015,10944410,13215999];for(let h=0;h<10;h++){let m=h/10*Math.PI*2,x=.35+h/10*.65,f=new q(new We(.06,8,6),new ln({color:d[h%5],emissive:d[h%5],emissiveIntensity:1.5}));f.position.set(Math.cos(m)*.2,x,Math.sin(m)*.2),r.add(f)}}else if(n.type==="lampe"){let p=new q(new st(.06,.06,.35,8),Pe(5593710));p.position.y=.38,t.add(p),r.position.y=.6;let d=new q(new st(.09,.09,.5,14),Pe(2830143,{metalness:.5,roughness:.4}));d.rotation.z=Math.PI/2,r.add(d);let h=new q(new st(.16,.1,.14,16),Pe(2830143,{metalness:.5}));h.rotation.z=-Math.PI/2,h.position.x=.3,r.add(h);let m=new q(new st(.14,.14,.02,16),s);m.rotation.z=Math.PI/2,m.position.x=.38,r.add(m)}else if(n.type==="waerme"){let p=new q(new Qe(.42,.5,.2),Pe(13784378,{roughness:.6}));p.position.y=.5,r.add(p);let d=new q(new st(.07,.09,.12,12),Pe(13784378));d.position.y=.8,r.add(d);let h=new q(new st(.08,.08,.08,12),Pe(3355443));h.position.y=.89,r.add(h);let m=new q(new We(.08,12,10),s);m.position.set(0,.5,.11),m.scale.z=.4,r.add(m)}else if(n.type==="leuchtturm"){for(let m=0;m<4;m++){let x=new q(new st(.2-m*.025,.23-m*.025,.24,16),Pe(m%2?15920351:13125706));x.position.y=.32+m*.24,x.castShadow=!0,t.add(x)}r.position.y=1.32;let p=new q(new We(.12,14,10),s);r.add(p);let d=new q(new Kn(.16,.18,14),Pe(2830143));d.position.y=.16,r.add(d);let h=new q(Nt,Ai(e.color,.5));h.rotation.x=-Math.PI/2,h.scale.set(1.6,.35,1),h.position.x=.8,r.add(h)}else if(n.type==="tagebuch"){r.position.y=.55;let p=new q(new Qe(.46,.08,.36),Pe(5914490));r.add(p);let d=new q(new Qe(.42,.09,.32),Pe(15920351));d.position.y=.02,r.add(d);let h=new q(new Qe(.06,.06,.06),s);h.position.set(.24,.02,0),r.add(h);let m=new q(new Bn(.14,.02,8,24),s);m.position.y=.3,r.add(m),r.rotation.z=.2}else if(n.type==="spieluhr"){let p=new q(new Qe(.42,.26,.32),Pe(9067066));p.position.y=.35,t.add(p);let d=new q(new Qe(.44,.04,.34),Pe(11565642));d.position.y=.5,t.add(d);let h=new q(new Bn(.06,.015,6,14),Pe(14205056,{metalness:.6}));h.position.set(.24,.35,0),h.rotation.y=Math.PI/2,t.add(h),r.position.y=.68;let m=new q(new st(.015,.015,.2,6),Pe(14205056));r.add(m);let x=new q(new Bn(.11,.045,8,20,Math.PI*1.3),s);x.position.set(.12,.1,0),x.rotation.z=.6,r.add(x);let f=new q(new We(.04,8,6),s);f.position.set(-.13,.12,0),r.add(f)}else if(n.type==="kerze"){let p=new q(new st(.2,.22,.04,18),Pe(13222580,{metalness:.4}));p.position.y=.24,t.add(p);let d=new q(new st(.1,.1,.42,16),Pe(15918799));d.position.y=.47,t.add(d),r.position.y=.74;let h=new q(new We(.07,12,10),s);h.scale.set(.8,1.6,.8),r.add(h);let m=new q(Nt,Ai(e.color,.8));m.scale.setScalar(.6),r.add(m),r.userData.halo=m,r.userData.flame=h}else if(n.type==="lavalampe"){let p=new q(new st(.12,.2,.2,16),Pe(6975366,{metalness:.5}));p.position.y=.32,t.add(p);let d=new q(new st(.09,.14,.5,16),new ln({color:6950960,emissive:5900836,emissiveIntensity:.6,transparent:!0,opacity:.75}));d.position.y=.67,t.add(d);let h=new q(new st(.06,.09,.1,14),Pe(6975366,{metalness:.5}));h.position.y=.97,t.add(h),r.position.y=.6;for(let m=0;m<3;m++){let x=new q(new We(.05+m*.012,10,8),s);x.position.y=m*.12,r.add(x)}}else if(n.type==="projektor"){r.position.y=.55;let p=new q(new We(.22,16,12),new ln({color:1712192,emissive:e.color,emissiveIntensity:.25,roughness:.4}));r.add(p);for(let d=0;d<12;d++){let h=d/12*Math.PI*2,m=(d%3-1)*.5,x=new q(new We(.025,6,5),s);x.position.set(Math.cos(h)*Math.cos(m)*.22,Math.sin(m)*.22,Math.sin(h)*Math.cos(m)*.22),r.add(x)}}else if(n.type==="kuscheltier"){let p=Pe(11565650),d=Pe(14727312),h=new q(new We(.2,16,12),p);h.position.y=.38,h.scale.y=1.1,t.add(h);let m=new q(new We(.13,12,10),d);m.position.set(0,.36,.1),m.scale.z=.5,t.add(m),r.position.y=.66;let x=new q(new We(.15,16,12),p);r.add(x);for(let y of[-.11,.11]){let S=new q(new We(.06,10,8),p);S.position.set(y,.12,0),r.add(S)}let f=new q(new We(.06,10,8),d);f.position.set(0,-.03,.13),r.add(f);let g=new q(new We(.04,8,6),new ln({color:16743066,emissive:16743066,emissiveIntensity:1}));g.position.set(0,.42,.19),t.add(g)}else if(n.type==="wecker"){r.position.y=.55;let p=new q(new st(.22,.22,.12,20),Pe(14173756));p.rotation.x=Math.PI/2,r.add(p);let d=new q(new Cs(.18,20),new Ue({color:16774360}));d.position.z=.062,r.add(d);for(let m of[-.13,.13]){let x=new q(new We(.09,12,8,0,Math.PI*2,0,Math.PI/2),s);x.position.set(m,.2,0),x.rotation.z=-m*2.5,r.add(x)}let h=new q(new Qe(.02,.13,.01),new Ue({color:2236962}));h.position.set(0,.05,.07),r.add(h);for(let m of[-.14,.14]){let x=new q(new st(.02,.02,.2,6),Pe(3355443));x.position.set(m,.33,0),t.add(x)}r.userData.hand=h}else if(n.type==="traumfaenger"){let p=new q(new st(.03,.04,.7,8),Pe(9071178));p.position.y=.55,t.add(p),r.position.y=.95;let d=new q(new Bn(.22,.025,8,28),Pe(13213808));r.add(d);let h=new q(new Cs(.2,8),new Ue({color:e.color,transparent:!0,opacity:.35,side:xt,wireframe:!0}));r.add(h);for(let m of[-.12,0,.12]){let x=new q(new Kn(.035,.16,6),s);x.position.set(m,-.32-Math.abs(m)*.3,0),x.rotation.z=Math.PI,r.add(x)}}else if(n.type==="drohne"){let p=new q(new st(.22,.22,.04,18),Pe(2830143));p.position.y=.24,t.add(p);let d=new q(new An(.1,.14,20),s);d.rotation.x=-Math.PI/2,d.position.y=.27,t.add(d)}r.traverse(p=>{p.isMesh&&(p.castShadow=!0)});let a=[];if(n.type==="drohne")for(let p=0;p<2;p++)a.push(db(e.color));let o=new ot;t.add(o);let l=new q(Nt,Ai(e.color,.35));l.rotation.x=-Math.PI/2,l.position.y=.01,t.add(l);let c=new q(cb,new Ue({color:8188064,transparent:!0,opacity:0,blending:Vt,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.015,c.visible=!1,t.add(c),t.position.copy(ht(n.x,n.y)),rt.add(t);let u={g:t,head:r,pips:o,glow:l,up:c,pulse:0,level:0,pop:1,drones:a};return Ti.set(n.id,u),Qp(n),u}var hb=new Qe(.18,.05,.18),ub=new st(.07,.07,.01,12);function db(n){let e=new ot;e.add(new q(hb,Pe(3817301,{metalness:.4})));for(let[s,r]of[[-.11,-.11],[.11,-.11],[-.11,.11],[.11,.11]]){let a=new q(ub,new Ue({color:13620991,transparent:!0,opacity:.5}));a.position.set(s,.04,r),e.add(a)}let t=new q(new We(.05,10,8),new ln({color:n,emissive:n,emissiveIntensity:1.6}));t.position.y=-.04,e.add(t);let i=new q(Nt,Ai(n,.5));return i.rotation.x=-Math.PI/2,i.position.y=-.5,i.scale.setScalar(1.6),e.add(i),e.visible=!1,rt.add(e),e}function Qp(n){let e=Ti.get(n.id),t=n.level+(n.path||"");if(!(!e||e.level===t)){e.level=t,e.pips.clear();for(let i=1;i<n.level;i++){let s=i>=2&&n.path==="b"?8382719:16765562,r=new q(new Bn(.39,.025,6,28),new ln({color:s,emissive:s,emissiveIntensity:.8}));r.rotation.x=Math.PI/2,r.position.y=.06+i*.07,e.pips.add(r)}e.head.scale.setScalar(1+(n.level-1)*.12),e.glow.scale.setScalar(Ta(n.type,n.level,n.path).range*1.1),e.pop=1.35}}var fb=()=>k.low?50:160;function em(n){let e=Vs[n];rt.remove(e.o),nm.has(e.o.geometry)||e.o.geometry.dispose(),e.o.material.dispose(),Vs.splice(n,1)}function Rn(n,e,t){for(;Vs.length>=fb();)em(0);rt.add(n),Vs.push({o:n,life:e,max:e,update:t})}var tm=new st(1,1,1,8,1,!0),ms=new An(.88,1,40),nm=new Set([tm,ms]),Tu=new We(.09,10,8);nm.add(Tu);function Xl(n,e,t,i,s){let r=n.distanceTo(e),a=new q(tm,new Ue({color:t,transparent:!0,opacity:.9,blending:Vt,depthWrite:!1}));a.scale.set(i,r,i),a.position.copy(n).add(e).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new N(0,1,0),e.clone().sub(n).normalize()),Rn(a,s,(o,l)=>{a.material.opacity=.9*l})}function pb(n,e,t){let i=[];for(let o=0;o<=6;o++){let l=n.clone().lerp(e,o/6);o>0&&o<6&&l.add(new N((Math.random()-.5)*.25,(Math.random()-.5)*.2,(Math.random()-.5)*.25)),i.push(l.x,l.y,l.z)}let r=new Gt;r.setAttribute("position",new lt(i,3));let a=new ea(r,new dr({color:t,transparent:!0,blending:Vt}));Rn(a,.18,(o,l)=>{a.material.opacity=l})}function Xi(n,e,t=8){k.low&&(t=Math.ceil(t/3));for(let i=0;i<t;i++){let s=new q(Tu,new Ue({color:e,transparent:!0,blending:Vt,depthWrite:!1}));s.position.copy(n);let r=new N((Math.random()-.5)*2,.8+Math.random()*1.5,(Math.random()-.5)*2);Rn(s,.6,(a,o,l)=>{s.position.addScaledVector(r,l),s.material.opacity=o,s.scale.setScalar(.5+o)})}}var Zh=n=>ht(n.x,n.y,n.type==="lampe"?.62:n.type==="nachtlicht"?.8:n.type==="leuchtturm"?1.32:.65),bn=n=>ht(n.x,n.y,.45),mb=new Qe(.24,.04,.42),Yl=new Map,gb=new We(.14,14,10);function xb(){for(let n of E.mines){if(Yl.has(n))continue;let e=new q(gb,new ln({color:16734842,emissive:16726634,emissiveIntensity:.9,transparent:!0,opacity:.85}));e.position.copy(ht(n.x,n.y,.12)),e.scale.setScalar(.01),rt.add(e),Yl.set(n,e)}for(let[n,e]of Yl){if(!E.mines.includes(n)||e.parent!==rt){e.parent&&e.parent.remove(e),e.material.dispose(),Yl.delete(n);continue}let t=Math.min(1,e.scale.x+.05);e.scale.set(t*(1+Math.sin(vt*3+n.x)*.08),t*(1-Math.sin(vt*3+n.x)*.08),t)}}function _b(n){let e=new ot,t=new q(mb,Pe(1381916,{roughness:.3}));t.position.y=.04,e.add(t);let i=qt[n.kind].color,s=new q(Nt,new Ue({color:i}));s.rotation.x=-Math.PI/2,s.scale.set(.2,.36,1),s.position.y=.065,e.add(s);let r=new q(Nt,Ai(i,.7));r.rotation.x=-Math.PI/2,r.scale.setScalar(1.6),r.position.y=.07,e.add(r);let a=new q(new An(Tr-.1,Tr,48),new Ue({color:i,transparent:!0,opacity:.35,side:xt,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.04,a.visible=!qt[n.kind].global,e.add(a),e.position.copy(ht(n.x,n.y,0)),e.rotation.y=n.id%7*.6,rt.add(e),Ua.set(n.id,{g:e,screen:s,glow:r,ring:a,p:n})}function im(n){let e=Ua.get(n);e&&(rt.remove(e.g),Ua.delete(n))}function hu(n){let e=Ci.get(n);e&&(rt.remove(e.root),Ci.delete(n),e.root.traverse(t=>{t.material&&t.material.dispose()}))}function Pp(n,e,t,i){let s=new q(ms,new Ue({color:e,transparent:!0,side:xt,depthWrite:!1,blending:Vt}));s.rotation.x=-Math.PI/2,s.position.copy(ht(n.x,n.y,.06)),Rn(s,i,(r,a)=>{s.scale.setScalar(.3+(1-a)*t),s.material.opacity=a*.7})}var jh=null;function yb(n){if(!jh){let i=document.createElement("canvas");i.width=i.height=64;let s=i.getContext("2d");s.fillStyle="#dfe6ff",s.font="bold 48px sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("z",32,34),jh=new as(i)}let e=new q(Nt,new Ue({map:jh,transparent:!0,depthWrite:!1})),t=bn(n).add(new N(.2,.5,0));e.position.copy(t),e.scale.setScalar(.35),e.quaternion.copy(gn.quaternion),Rn(e,1.2,(i,s)=>{e.position.y=t.y+(1-s)*.6,e.material.opacity=s})}function nc(){for(let n of E.events)if(n.t==="spawn"||n.t==="split"){let e=lb(n.g);n.t==="split"&&e.g.scale.multiplyScalar(.3),n.t==="spawn"&&!Be[n.g.type].gold&&(Be[n.g.type].boss||Math.random()<(E.ruhe<=6?.35:.12))&&vb(n.g),n.g.type==="grossalb"?(Pn(R("bossBig"),4e3),ke("boss")):Be[n.g.type].boss?(Pn(R("boss"),2600),ke("boss")):n.isNew&&!k.seenTypes.includes(n.g.type)&&(k.seenTypes.push(n.g.type),_t(),Pn(R("newGhost",{name:Be[n.g.type].name,info:Be[n.g.type].info}),4200))}else if(n.t==="shot"){let e=Zh(n.tower),t=bn(n.to),i=new q(Tu,new Ue({color:yt[n.tower.type].color}));Rn(i,.14,(s,r)=>{i.position.copy(e).lerp(t,1-r)}),ke("shot")}else if(n.t==="snipe"){Xl(Zh(n.tower),bn(n.to),12577023,.05,.35);let e=new q(new An(.5,.62,28),new Ue({color:12577023,transparent:!0,side:xt,depthWrite:!1,blending:Vt}));e.rotation.x=-Math.PI/2,e.position.copy(ht(n.to.x,n.to.y,.08)),Rn(e,.5,(t,i)=>{e.scale.setScalar(.6+(1-i)*1.4),e.material.opacity=i}),ke("beam")}else if(n.t==="beam")Xl(Zh(n.tower),bn(n.to),n.wide?12580607:16774864,n.wide?.12:.07,.22),ke("beam");else if(n.t==="chain")pb(n.first||n.tower.type==="wecker"?ht(n.tower.x,n.tower.y,.9):bn(n.from),bn(n.to),n.tower.type==="wecker"?16769126:16751317),ke("chain");else if(n.t==="ring"){Pp(n.tower,16769126,n.range,.5);let e=Ti.get(n.tower.id);e&&(e.pulse=1),ke("ring")}else if(n.t==="sleep"){Pp(n.tower,12110079,n.range,1.1);let e=Ti.get(n.tower.id);e&&(e.pulse=1),ke("lullaby");for(let t of E.ghosts)t.stun>0&&(t.x-n.tower.x)**2+(t.y-n.tower.y)**2<=n.range*n.range&&yb(t)}else if(n.t==="mine")ke("blub");else if(n.t==="boom"){let e=new q(ms,new Ue({color:n.glue?16743072:16734778,transparent:!0,side:xt,depthWrite:!1,blending:Vt}));e.rotation.x=-Math.PI/2,e.position.copy(ht(n.m.x,n.m.y,.08)),Rn(e,.45,(t,i)=>{e.scale.setScalar(.2+(1-i)*n.blast),e.material.opacity=i}),Xi(ht(n.m.x,n.m.y,.2),n.glue?16743072:16738890,6),ke("boom")}else if(n.t==="star")Xl(bn(n.to).add(new N(-1.2,3.5,-.6)),bn(n.to),14674175,.05,.3),Xi(bn(n.to),14674175,5),ke("star");else if(n.t==="ground")Xi(bn(n.g),10467583,5);else if(n.t==="catch")Xl(ht(n.tower.x,n.tower.y,.95),bn(n.to),14725375,.04,.4),Xi(bn(n.to),14725375,10),ke("catch");else if(n.t==="drone"){for(let e of n.pos){let t=new q(ms,new Ue({color:16751194,transparent:!0,side:xt,depthWrite:!1,blending:Vt}));t.rotation.x=-Math.PI/2,t.position.copy(ht(e.x,e.y,.1));let i=E.stats_(n.tower).hitR;Rn(t,.3,(s,r)=>{t.scale.setScalar(i*(.5+(1-r)*.5)),t.material.opacity=r*.6})}ke("buzz")}else if(n.t==="ping"){let e=qt[n.p.kind],t=e.global?Math.max(E.level.W,E.level.H)*.75:Tr,i=new q(ms,new Ue({color:e.color,transparent:!0,side:xt,depthWrite:!1,blending:Vt}));i.rotation.x=-Math.PI/2,i.position.copy(ht(n.p.x,n.p.y,.06)),Rn(i,e.global?1.4:.8,(s,r)=>{i.scale.setScalar(.2+(1-r)*t),i.material.opacity=r*.8}),ke(n.p.kind==="alarm"?"alarm":"ping")}else if(n.t==="pulse"){let e=new q(ms,new Ue({color:8378568,transparent:!0,side:xt,depthWrite:!1,blending:Vt}));e.rotation.x=-Math.PI/2,e.position.copy(ht(n.tower.x,n.tower.y,.05)),Rn(e,.9,(i,s)=>{e.scale.setScalar(.3+(1-s)*n.range),e.material.opacity=s*.7});let t=Ti.get(n.tower.id);t&&(t.pulse=1)}else if(n.t==="splash"){let e=new q(ms,new Ue({color:16747084,transparent:!0,side:xt,depthWrite:!1,blending:Vt}));e.rotation.x=-Math.PI/2,e.position.copy(ht(n.tower.x,n.tower.y,.08)),Rn(e,.4,(i,s)=>{e.scale.setScalar(.2+(1-s)*n.range),e.material.opacity=s*.8});let t=Ti.get(n.tower.id);t&&(t.pop=1.12),ke("chain")}else if(n.t==="heal"){let e=new q(ms,new Ue({color:8380592,transparent:!0,side:xt,depthWrite:!1,blending:Vt}));e.rotation.x=-Math.PI/2,e.position.copy(ht(n.g.x,n.g.y,.06)),Rn(e,.7,(t,i)=>{e.scale.setScalar(.2+(1-i)*1.5),e.material.opacity=i*.6})}else if(n.t==="shieldBreak")Xi(bn(n.g),10475775,10);else if(n.t==="pause")Xi(bn(n.g),16777215,5);else if(n.t==="summon")Pn(R("summon"),2e3),ke("boss");else if(n.t==="die"){let e=Ci.get(n.g.id);e&&(e.dying=.5,Xi(e.root.position.clone().setY(.5),Be[n.g.type].color,Be[n.g.type].boss||Be[n.g.type].gold?24:8)),Be[n.g.type].gold?(ke("gold"),k.life.gold++,_t(),Xt("gold"),k.life.gold>=10&&Xt("gold10")):ke("pop")}else n.t==="leak"?(Ci.get(n.g.id)&&hu(n.g.id),wi.shake=.5,Mb(),ke("leak")):n.t==="goldGone"?Ci.get(n.g.id)&&hu(n.g.id):n.t==="light"?(ke("light"),Pn(R("lightOn"),1200),Xt("light")):n.t==="phone"?(_b(n.p),ke("phone"),k.phoneSeen||(k.phoneSeen=!0,_t(),Pn(R("phoneMsg"),4200))):n.t==="phoneOff"?(im(n.p.id),ke("phoneOff"),k.life.phones++,_t(),k.life.phones>=10&&Xt("phone10")):n.t==="waveEnd"&&(ke("wave"),Pr(),E.state==="build"&&(Pn(R("waveDone",{w:n.wave,b:zh(n.wave)}),1800),nM(),Fa(_u(E.night-1,E.wave))));E.events.length=0}var Ql=[];function vb(n){let e=document.createElement("div");e.className="whisper",e.textContent=n.type==="grossalb"?R("whisperBig"):Be[n.type].boss?R("whisperBoss"):Us[Math.floor(Math.random()*Us.length)],z("ui").appendChild(e),Ql.push({el:e,g:n,life:3.2})}function bb(n){for(let e=Ql.length-1;e>=0;e--){let t=Ql[e];t.life-=n;let i=Ci.get(t.g.id);if(t.life<=0||!i){t.el.remove(),Ql.splice(e,1);continue}let s=i.root.position.clone().setY(1.3).project(gn);t.el.style.transform=`translate(${(s.x*.5+.5)*innerWidth}px, ${(-s.y*.5+.5)*innerHeight}px) translate(-20px, -100%)`,t.el.style.opacity=Math.min(1,t.life*2)}}var Ip=0;function Pn(n,e=2200){let t=z("banner");t.textContent=n,t.classList.add("on"),clearTimeout(Ip),Ip=setTimeout(()=>t.classList.remove("on"),e)}function Mb(){let n=z("flash");n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}var Lp=new da,Dp=new Ce,Sb=new un(new N(0,1,0),0),Ar=null,wt=null;function sm(n){let e=Lt.domElement.getBoundingClientRect();Dp.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),Lp.setFromCamera(Dp,gn);let t=new N;if(!Lp.ray.intersectPlane(Sb,t))return null;let i=Math.round(t.x+Su),s=Math.round(t.z+wu);return i<0||s<0||i>=E.level.W||s>=E.level.H?null:{x:i,y:s}}Lt.domElement.addEventListener("pointerdown",n=>{Ar={x:n.clientX,y:n.clientY,b:n.button},Eu(!1)});var Cr=null,Np="";Lt.domElement.addEventListener("pointermove",n=>{if(!E||n.pointerType==="touch")return;wt=sm(n);let e=wt&&E.tileModAt(wt.x,wt.y),t=e?e.x+","+e.y:"";t!==Np&&(Np=t,e&&Ei(mu(e)))});Lt.domElement.addEventListener("pointerleave",n=>{n.pointerType!=="touch"&&(wt=null)});Lt.domElement.addEventListener("pointerup",n=>{if(!Ar||!E)return;let e=Math.hypot(n.clientX-Ar.x,n.clientY-Ar.y),t=Ar.b;if(Ar=null,e>6)return;if(t===2){ys(null),Mn(null);return}if(t!==0)return;let i=sm(n);if(wt=i,!i){Mn(null);return}let s=E.phoneAt(i.x,i.y);if(s){Ye?(ke("no"),Ei(R("phonePaused"))):(E.dismissPhone(s),nc());return}let r=E.towerAt(i.x,i.y);if(r){ys(null),Mn(r);return}if(!It&&E.tileAt(i.x,i.y)===si){Mn({clutter:!0,x:i.x,y:i.y});return}if(!It&&E.tileModAt(i.x,i.y)){Mn(null),Ei(mu(E.tileModAt(i.x,i.y)));return}if(It&&n.pointerType==="touch"&&!(Cr&&Cr.x===i.x&&Cr.y===i.y)){Cr=i,wt=i,Ei((E.canBuild(i.x,i.y)?R("tapAgain"):R("cantBuild"))+(E.tileModAt(i.x,i.y)?" "+mu(E.tileModAt(i.x,i.y)):""));return}if(It){if(Cr=null,E.canBuild(i.x,i.y)){let a=E.build(It,i.x,i.y);a?(Jp(a),ke("build"),Da||!n.shiftKey&&E.mut<E.costOf(It)?ys(null):zs&&Ei(R("tapNext",{name:yt[It].name}))):(ke("no"),Pn(R("noMut"),1200))}else ke("no");return}Mn(null)});Lt.domElement.addEventListener("contextmenu",n=>n.preventDefault());function ys(n){if(n&&E&&E.isLocked(n)){ke("no"),Ei(R("lockedTip",{name:yt[n].name}));return}It=n&&It!==n?n:null,Cr=null,zs&&(wt=null),n&&Mn(null),Ei(It?`${yt[It].name}: ${k.info?yt[It].desc+" ":""}${zs?R("tapFree"):""}`:""),document.querySelectorAll(".tbtn").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.type===It))),n&&Eu(!1),rm(),Pr()}var Da=!1,wb=()=>{let n=document.getElementById("towers");return!!(n&&n.classList.contains("sheet"))};function Pr(){let n=!!(E&&bu()&&k.sheetPause!==!1&&(wb()||It)&&E.state==="wave");n&&!Ye?(Ye=!0,Da=!0):!n&&Da&&(Ye=!1,Da=!1)}function Kh(){let n=document.getElementById("bpBtn");n&&(n.setAttribute("aria-pressed",String(k.sheetPause!==!1)),n.textContent=R("bpBtn"))}function Eu(n){let e=z("towers");if(!e)return;e.classList.toggle("sheet",!!n);let t=document.getElementById("sheetBtn");t&&t.setAttribute("aria-expanded",String(!!n));let i=document.getElementById("bpNote");i&&(i.hidden=!(n&&!k.sheetPauseSeen)),Pr()}function rm(){let n=document.getElementById("sheetBtn");if(!n)return;let e=It&&yt[It];n.innerHTML=`<span class="chev" aria-hidden="true">\u25B4</span> ${R("shop")} <small>(${Aa.length})</small>${e?`<span class="cur" style="--c:#${e.color.toString(16).padStart(6,"0")}"><span class="dot"></span>${e.name} \xB7 ${E?E.costOf(It):e.cost}</span>`:""}`}var Up=0;function Ei(n){let e=z("tip");e&&(e.textContent=n,e.hidden=!n,clearTimeout(Up),n&&!It&&(Up=setTimeout(()=>e.hidden=!0,2500)))}function Mn(n){at=n,Ba(),Tb()}var li=null;function Tb(){li&&(li.parent&&li.parent.remove(li),li.geometry.dispose(),li=null);let n=at;if(!n||n.clutter||!E||yt[n.type].kind!=="snipe")return;let e=E.level,t=E.stats_(n).minRange,i=[];for(let a=0;a<e.H;a++)for(let o=0;o<e.W;o++){if(o===n.x&&a===n.y||E.tileAt(o,a)===si)continue;(o-n.x)**2+(a-n.y)**2<t*t?i.push([o,a,0]):E.clearSight(n,{x:o,y:a})||i.push([o,a,1])}if(!i.length)return;li=new ss(new zi(.96,.96),new Ue({color:16777215,transparent:!0,opacity:.42,depthWrite:!1}),i.length);let s=new Dt,r=new He;i.forEach(([a,o,l],c)=>{s.position.copy(ht(a,o,.03)),s.rotation.set(-Math.PI/2,0,0),s.updateMatrix(),li.setMatrixAt(c,s.matrix),li.setColorAt(c,r.setHex(l?16727381:9081e3))}),li.renderOrder=2,rt.add(li)}addEventListener("keydown",n=>{if(!E||n.target.closest("input,textarea"))return;let e=om();if(/^[0-9]$/.test(n.key)&&e[(+n.key||10)-1])ys(e[(+n.key||10)-1]);else if(n.key===" ")n.preventDefault(),document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),fu();else if(n.key==="Enter"||n.key==="n"){if(n.target.closest("button,select"))return;n.preventDefault(),oc()}else n.key==="Escape"?z("ctl").classList.contains("open")?hi(!1):(ys(null),Mn(null)):n.key==="u"&&at&&!at.clutter?uu():n.key==="v"&&at?um():n.key==="p"?fu():n.key==="f"?ym():n.key==="i"?z("infoBtn").click():n.key==="l"&&pm()});var Eb=n=>Math.floor(n).toLocaleString(Hh()),am=["licht","funken","waerme","hilfe"],ec=n=>yt[n].dtype||"hilfe",Fp=n=>n==="hilfe"?R("catHelp"):zn[n].name,Op=n=>n==="hilfe"?"#9fd8c8":zn[n].color,om=()=>am.flatMap(n=>Aa.filter(e=>ec(e)===n));function lm(){let n=z("towers");n.innerHTML=`<button id="sheetBtn" class="small" aria-expanded="false" aria-controls="tlist"></button>
    <div id="bpNote" hidden><p>${R("bpNote")}</p><div><button class="small" id="bpKeep">${R("bpKeep")}</button><button class="small" id="bpOff">${R("bpOff")}</button></div></div><div class="thead"><div class="tcats">${am.filter(s=>Aa.some(r=>ec(r)===s)).map(s=>`<button class="small" data-cat="${s}" style="--c:${Op(s)}">${Fp(s)}</button>`).join("")}<button class="small" id="descBtn" aria-pressed="${!!k.info}" title="${R("tInfo")}">${R("descShort")}</button><button class="small" id="bpBtn" title="${R("tBp")}"></button></div></div><div class="tlist" id="tlist"></div>`;let e=z("tlist");z("descBtn").onclick=()=>z("infoBtn").click(),z("sheetBtn").onclick=()=>Eu(!n.classList.contains("sheet"));let t=s=>{k.sheetPause=s,k.sheetPauseSeen=!0,_t(),z("bpNote").hidden=!0,Kh(),Pr()};z("bpKeep").onclick=()=>t(!0),z("bpOff").onclick=()=>t(!1),z("bpBtn").onclick=()=>{k.sheetPause=k.sheetPause===!1,k.sheetPauseSeen=!0,_t(),z("bpNote").hidden=!0,Kh(),Pr()},rm(),Kh(),n.querySelectorAll("[data-cat]").forEach(s=>s.onclick=()=>{let r=e.querySelector(`[data-cath="${s.dataset.cat}"]`);r&&e.scrollTo({top:r.offsetTop-e.offsetTop,behavior:vu?"auto":"smooth"})});let i=null;om().map(s=>[s,yt[s]]).forEach(([s,r],a)=>{if(ec(s)!==i){i=ec(s);let p=document.createElement("div");p.className="tcat",p.dataset.cath=i,p.style.setProperty("--c",Op(i)),p.textContent=Fp(i),e.appendChild(p)}let o=document.createElement("button");o.className="tbtn",o.dataset.type=s,o.setAttribute("aria-pressed","false"),o.style.setProperty("--c","#"+r.color.toString(16).padStart(6,"0"));let l=E?E.costOf(s):r.cost,c=E&&E.isLocked(s),u=l>r.cost?"up":l<r.cost?"down":"";o.classList.toggle("locked",!!c),o.disabled=!!c,o.innerHTML=`<span class="dot"></span><b>${r.name}</b><span class="cost">${c?`<em class="lock">${R("locked")}</em>`:`<span class="${u}">${l}</span>`} ${R("sMut")}${r.dtype?` \xB7 <i style="color:${zn[r.dtype].color}">${zn[r.dtype].name}</i>`:""}</span><kbd>${a<9?a+1:a===9?0:""}</kbd><small class="tdesc">${r.desc}</small>`,o.title=r.desc,o.onclick=()=>ys(s),e.appendChild(o)}),hm()}function cm(){let n=document.getElementById("towers");return n&&!bu()?n.offsetWidth+12:0}function hm(){let n=innerWidth,e=innerHeight,t=cm();t?gn.setViewOffset(n,e,t/2,0,n,e):gn.clearViewOffset()}var Ab=()=>({first:R("tFirst"),last:R("tLast"),strong:R("tStrong")}),Cb=["I","II","III","IV"];function Rb(n){let e=Be[n].res;return Object.entries(e).map(([t,i])=>`${zn[t].name} ${i<1?"\u2212":"+"}${Math.round(Math.abs(1-i)*100)} %`).join(", ")}function Au(){let n=at;return!n||!E?"":n.clutter?`c${n.x},${n.y},${E.mut>=E.clearCost()}`:[n.id,n.level,n.path,n.target,n.userSet,n.spent,n.level<$i&&E.mut>=E.upCost(n),E.state==="wave"].join("|")}function Pb(n){let e=z("panel"),t=(E.level.clutter.find(s=>s.x===n.x&&s.y===n.y)||{}).kind||"socken",i=E.clearCost();e.hidden=!1,e.innerHTML=`
    <button class="small close" id="panelClose" aria-label="${R("close")}">\u2715</button>
    <h3>${R("k_"+t)}</h3>
    <p class="desc">${R("clutterDesc")}</p>
    <div class="acts"><button id="clearBtn" ${E.mut<i?"disabled":""}>${R("clearBtn")} <b>${i} ${R("sMut")}</b></button></div>`,z("clearBtn").onclick=()=>{if(!E.clearClutter(n.x,n.y)){ke("no");return}let s=tc.get(n.x+","+n.y);s&&(Xi(s.position.clone().setY(.3),1322e4,12),rt.remove(s),tc.delete(n.x+","+n.y)),E.level.clutter=E.level.clutter.filter(r=>!(r.x===n.x&&r.y===n.y)),ke("clear"),Mn(null),E.stats.cleared>=5&&Xt("tidy")},z("panelClose").onclick=()=>Mn(null),e.dataset.key=Au()}function Ba(){let n=z("panel");if(at&&at.clutter){if(E.tileAt(at.x,at.y)===si)return Pb(at);at=null}if(!at||!E.towers.includes(at)){n.hidden=!0,at=null;return}let e=at,t=yt[e.type],i=E.stats_(e),s=E.needsPath(e),r=e.level<$i?E.upCost(e):0,a=e.level<$i&&!s?E.statsFor(e.type,e.level+1,e.path,e.x,e.y):null,o=(h,m,x,f=g=>g.toFixed(1))=>`<div><span>${h}</span> ${f(m)}${x!=null&&f(x)!==f(m)?` <i>\u2192 ${f(x)}</i>`:""}</div>`,l=h=>Math.round(h*100)+" %",c=e.type==="lampe"&&!e.userSet?"strong":e.target,u=t.kind==="bolt"||t.kind==="beam"||t.kind==="chain"||t.kind==="snipe"||t.kind==="ignite"||t.kind==="charge",p=e.path?`<p class="pathnow"><b>${t.paths[e.path].name}:</b> ${t.paths[e.path].desc}</p>`:"",d=s?`
    <p class="note">${R("pathHint")}</p>
    <div class="paths">${["a","b"].map(h=>`
      <button class="pathbtn" data-p="${h}" ${E.mut<r?"disabled":""}>
        <b>${t.paths[h].name}</b><small>${t.paths[h].desc}</small><em>${r} ${R("sMut")}</em>
      </button>`).join("")}</div>`:"";n.hidden=!1,n.innerHTML=`
    <button class="small close" id="panelClose" aria-label="${R("close")}">\u2715</button>
    <h3>${t.name} <small>${R("level")} ${Cb[e.level-1]}</small></h3>
    <p class="desc">${t.desc}</p>
    ${p}
    ${E.tileModAt(e.x,e.y)?`<p class="tilemod">${Vb(E.tileModAt(e.x,e.y))}</p>`:""}
    <div class="facts">
      ${t.dtype?`<div><span>${R("fDtype")}</span> <i style="color:${zn[t.dtype].color}">${zn[t.dtype].name}</i></div>`:""}
      ${i.dmg?o(R("fDmg"),i.dmg,a?.dmg):""}
      ${i.rate&&i.dmg?o(R("fRate"),i.rate,a?.rate,h=>h.toFixed(2)):""}
      ${o(R("fRange"),i.range,a?.range,h=>h>=50?"\u221E":h.toFixed(1))}
      ${t.kind==="snipe"?`<div><span>${R("fSight")}</span> ${Math.round(E.sightShare(e.x,e.y,i.minRange)*100)} %</div>`:""}
      ${i.slow?o(R("fSlow"),i.slow,a?.slow,l):""}
      ${i.chain?o(R("fChain"),i.chain,a?.chain,h=>String(h)):""}
      ${i.targets>1?o(R("fTargets"),i.targets,a?.targets,h=>String(h)):""}
      ${i.burn?o(R("fBurn"),i.burn,a?.burn):""}
      ${i.mark?o(R("fMark"),i.mark,a?.mark,l):""}
      ${i.pause?o(R("fPause"),i.pause,a?.pause,h=>h.toFixed(1)+" s"):""}
      ${i.sleep?o(R("fSleep"),i.sleep,a?.sleep,h=>h.toFixed(1)+" s"):""}
      ${i.sleep||t.kind==="mine"||t.kind==="charge"?o(R("fEvery"),1/i.rate,a&&1/a.rate,h=>h.toFixed(1)+" s"):""}
      ${i.heat?o(R("fHeat"),i.heat,a?.heat):""}
      ${i.stacks?o(R("fStacks"),i.stacks,a?.stacks,h=>String(h)):""}
      ${i.spread?o(R("fSpread"),i.spread,a?.spread,h=>String(h)):""}
      ${i.mines?o(R("fMines"),i.mines,a?.mines,h=>String(h)):""}
      ${i.blast?o(R("fBlast"),i.blast,a?.blast):""}
      ${i.glue?o(R("fGlue"),i.glue,a?.glue,h=>h.toFixed(0)+" s"):""}
      ${i.star?o(R("fStar"),i.star,a?.star):""}
      ${i.buffDmg?o(R("fBuffDmg"),i.buffDmg,a?.buffDmg,l):""}
      ${i.buffRate?o(R("fBuffRate"),i.buffRate,a?.buffRate,l):""}
      ${i.charges?o(R("fCharges"),i.charges,a?.charges,h=>String(h)):""}
      ${i.heal?o(R("fHeal"),i.heal,a?.heal,h=>"+"+h):""}
      ${i.drones?o(R("fDrones"),i.drones,a?.drones,h=>String(h)):""}
    </div>
    ${u?`<div class="target"><span>${R("aim")}</span>${Object.entries(Ab()).map(([h,m])=>`<button class="small" data-t="${h}" aria-pressed="${c===h}">${m}</button>`).join("")}</div>`:""}
    ${d}
    <div class="acts">
      ${s?"":`<button id="upBtn" ${e.level>=$i||E.mut<r?"disabled":""}>${e.level<$i?`${R("upgrade")} <b>${r} ${R("sMut")}</b>`:R("maxLevel")}</button>`}
      <button id="sellBtn">${R("sell")} <b>+${Bh(e.spent)}</b></button>
    </div>`,n.querySelectorAll("[data-t]").forEach(h=>h.onclick=()=>{e.target=h.dataset.t,e.userSet=!0,Ba()}),n.querySelectorAll("[data-p]").forEach(h=>h.onclick=()=>uu(h.dataset.p)),z("upBtn")&&(z("upBtn").onclick=()=>uu()),z("sellBtn").onclick=um,z("panelClose").onclick=()=>Mn(null),n.dataset.key=Au()}function uu(n){at&&E.upgrade(at,n)&&(Qp(at),ke("build"),at.level>=$i&&Xt("maxed"),Ba())}function um(){if(!at||at.clutter)return;let n=Ti.get(at.id);n&&(Xi(n.g.position.clone().setY(.4),16765562,10),rt.remove(n.g),n.drones.forEach(e=>rt.remove(e)),Ti.delete(at.id)),E.sell(at),ke("sell"),Mn(null)}function Ib(n){let e=Math.round((n.scale-1)*100);if(!e||!n.preview)return"";let t=n.lastProg==null?"":" "+R("scaleLast",{p:Math.round(n.lastProg*100)});return` <span class="scl ${e>0?"up":"down"}" title="${R("scaleTip")}${t}">${e>0?"+":"\u2212"}${Math.abs(e)} %</span>`}function Lb(n){let e=n.towerMods,t=Object.keys(e.cost).map(s=>{let r=Math.round((e.cost[s]-1)*100);return`<span class="tmod ${r>0?"up":"down"}">${yt[s].name} ${r>0?"+":"\u2212"}${Math.abs(r)} % ${R("gPrice")}</span>`});e.locked&&t.push(`<span class="tmod lock">${yt[e.locked].name} ${R("locked")}</span>`);let i=n.ghostMods.map(s=>{let r=Math.round(Math.abs(s.v)*100),a=s.type==="*"?R("allGhosts"):Be[s.type].name,l=`${(s.stat==="dmg"?-s.v:s.v)>0?"+":"\u2212"}${r} % ${R(s.stat==="hp"?"gHp":s.stat==="speed"?"gSpeed":"gArmor")}`;return`<span class="tmod ${s.up?"up":"down"}">${a} ${l}</span>`});return(t.length?`<br><b>${R("nightMods")}</b> ${t.join(" ")}`:"")+(i.length?`<br><b>${R("ghostMods")}</b> ${i.join(" ")}`:"")}function Bp(n){let e=n.activeBuffs(),t=Object.keys(qt).filter(i=>e[i]);return t.length?`<br><b>${R("buffsLbl")}</b> `+t.map(i=>`<span class="gh" style="--c:#${qt[i].color.toString(16).padStart(6,"0")}" title="${qt[i].info}">\u{1F4F1} ${qt[i].name} <i>${qt[i].fx}</i> ${e[i].n}\xD7 \xB7 ${isFinite(e[i].t)?Math.ceil(e[i].t)+" s":"\u221E"}</span>`).join(" "):""}function kp(n){if(!n)return R("lastWaveDone");let e={};for(let[,i]of n)e[i]=(e[i]||0)+1;let t=Object.keys(Be);return Object.entries(e).sort((i,s)=>t.indexOf(i[0])-t.indexOf(s[0])).map(([i,s])=>{let r=Rb(i),a=Be[i].info+(r?` ${R("resLbl")}: ${r}.`:"");return`<span class="gh" style="--c:#${Be[i].color.toString(16).padStart(6,"0")}" title="${a}">${s}\xD7 ${Be[i].name}${Be[i].invisible?` <i>${R("invisible")}</i>`:""}</span>`}).join(" ")}var Hs="";function dm(){let n=E,e=[n.night,n.wave,n.ruhe,Math.floor(n.mut),n.state,_s,Ye,n.offer&&n.offer.id,n.light.used,n.charms.length,n.state==="wave"?n.queue.length+":"+n.ghosts.length+":"+Bp(n):""].join("|");if(e===Hs)return;Hs=e,requestAnimationFrame(()=>{let r=document.documentElement.style;r.setProperty("--hdr",document.querySelector("header").offsetHeight+"px"),requestAnimationFrame(()=>r.setProperty("--tl",Math.round(z("topleft").getBoundingClientRect().bottom)+"px"))}),z("hNight").textContent=n.night>Mi?`${n.night} \u221E`:`${n.night}/${Mi}`,z("hDiff").textContent=["\u25BE","","\u25B4","\u25B4\u25B4"][n.diff.lvl],z("hDiff").className="diff d"+n.diff.lvl,z("hDiff").title=n.diff.name+": "+n.diff.info,z("hWave").textContent=`${n.wave}/${n.waves}`,z("hRuhe").textContent=n.ruhe,z("hMut").textContent=Eb(n.mut),z("ruheBar").style.width=Math.min(1,n.ruhe/n.maxRuhe)*100+"%",z("hWeather").textContent=mm[n.weather],z("hWeatherBox").title=`${ri[n.weather].name}: ${ri[n.weather].info}`,z("hCharms").textContent=n.charms.length,z("hCharmBox").title=n.charms.length?Fb(n.charms):R("charmNone"),z("hCharmBox").hidden=n.daily;let t=z("lightBtn");t.disabled=!n.canLight(),t.classList.toggle("ready",n.canLight()),Ob(),z("hRuheBox").classList.toggle("hot",n.ruhe<=6);let i=z("waveBtn");i.disabled=n.state!=="build",i.textContent=n.state==="wave"?R("waveRunning"):R("startWave",{n:n.wave+1});let s=n.state==="wave"?n.queue.filter(([,r])=>r!=="gold").concat(n.ghosts.map(r=>[0,r.type])):null;z("next").innerHTML=(n.state==="build"?`<b>${R("nextWave")}</b>${Ib(n)} ${kp(n.preview)}`:s&&s.length?`<b>${R("waveLeft")}</b> ${kp(s)}${Bp(n)}`:"")+Lb(n),Sm(),Mm(),document.querySelectorAll(".tbtn").forEach(r=>r.classList.toggle("poor",n.mut<n.costOf(r.dataset.type))),at&&z("panel").dataset.key!==Au()&&Ba()}function oc(){!E||!E.startWave()||(ke("start"),fm(),Pr())}var Na=0,Cu=!1,du=null,Db=6;function fm(){Na=Db}function Nb(n){!Ye&&!z("overlay").classList.contains("on")&&(Na=Math.max(0,Na-n));let e=!!(k.infoPin||Cu||Na>0);e!==du&&(du=e,z("next").classList.toggle("off",!e),z("infoToggle").setAttribute("aria-expanded",String(e)),Hs="")}z("infoToggle").onclick=()=>{let n=du;Cu=!n,Na=0,n&&k.infoPin&&(k.infoPin=!1,_t(),Ru())};var Ru=()=>{z("infoPin").setAttribute("aria-pressed",String(!!k.infoPin))};z("infoPin").onclick=()=>{k.infoPin=!k.infoPin,k.infoPin||(Cu=!1),_t(),Ru()};Ru();function pm(){if(E){if(!E.useLight()){E.state==="wave"&&!E.light.used&&Ei(R("lightLater"));return}nc()}}var Ub=15,mm={klar:"\u2726",vollmond:"\u263E",gewitter:"\u26A1",regen:"\u2602",nebel:"\u224B"},Fb=n=>{let e={};for(let t of n)e[t]=(e[t]||0)+1;return Object.entries(e).map(([t,i])=>`${Gn[t].name}${i>1?" \xD7"+i:""}: ${Gn[t].info}`).join(`
`)};function Ob(){let n=z("offer"),e=E.offer;if(!e||E.state!=="build"){n.hidden=!0,n.innerHTML="";return}n.hidden=!1,n.innerHTML=`<b>${R("offerTitle")}: ${bi[e.id].name}</b><p>${bi[e.id].info.replace("{mut}",e.mut).replace("{cost}",e.cost)}</p>
    <div class="row"><button class="primary" id="offerYes" ${E.canTakeOffer()?"":"disabled"}>${R("take")}</button><button id="offerNo">${R("skip")}</button></div>
    <span class="count" id="offerCount"></span>`,z("offerYes").onclick=()=>{E.answerOffer(!0)&&(ke("charm"),Hs="",Yi=0)},z("offerNo").onclick=()=>{E.answerOffer(!1),Hs="",Yi=0}}z("lightBtn").onclick=pm;var Zi="",Ia=!1,hi=n=>{n&&!Ia&&!Ye&&E&&(Ye=!0,Ia=!0),!n&&Ia&&(Ye=!1,Ia=!1),z("ctl").classList.toggle("open",n),z("setModal").classList.toggle("on",n),z("setBtn").setAttribute("aria-expanded",String(n)),Zi="",Pu()};function Pu(){let n=E&&E.daily;z("menuMode").textContent=Zi==="mode"?R("sure"):n?R("toRun"):R("daily"),z("menuRestart").textContent=Zi==="restart"?R("sure"):n?R("restartDaily"):R("restartNight"),z("menuMode").classList.toggle("sure",Zi==="mode"),z("menuRestart").classList.toggle("sure",Zi==="restart"),z("menuBoard").hidden=!oi(),z("menuCode").hidden=!oi(),z("menuCharms").hidden=!E||E.daily,z("menuDiff").textContent=R("menuDiff",{d:vn[k.diff||"normal"].name}),z("menuDiff").hidden=!!(E&&E.daily)}function gm(n){let e=Ye;Ye=!0;let t=k.diff||"normal",i=k.night>1||!!k.run;Bt(`<h2>${R("diffTitle")}</h2>
    ${i?`<p class="note">${R("diffNote")}</p>`:""}
    ${oi()?`<div class="lbform"><label for="runName">${R("liveName")}</label><div class="row"><input id="runName" maxlength="20" autocomplete="nickname" placeholder="${R("lbPh")}" value="${Ir(k.name||"")}"></div></div>`:""}
    <div class="diffs">${Ca.map(s=>`<button data-diff="${s}" class="${s===t?"cur":""}"><b>${vn[s].name}</b><small>${vn[s].info}</small></button>`).join("")}</div>
    <div class="acts"><button id="diffBack">${R("back")}</button></div>`),document.querySelectorAll("[data-diff]").forEach(s=>s.onclick=()=>{let r=document.getElementById("runName");r&&r.value.trim()&&(k.name=r.value.trim().slice(0,20)),Ye=!1,ke("start"),ac(s.dataset.diff)}),z("diffBack").onclick=()=>{Ye=e,n()}}z("menuDiff").onclick=()=>{hi(!1),gm(()=>Bt(null))};function xm(){if(!E)return;let n=Ye;Ye=!0;let e={};for(let t of E.charms)e[t]=(e[t]||0)+1;Bt(`<h2>${R("sCharms")}</h2>
    ${E.charms.length?`<ul class="achs">${Object.entries(e).map(([t,i])=>`<li class="got"><b>${Gn[t].name}${i>1?` \xD7${i} <small>(${R("charmEff",{e:(2*(1-.5**i)).toLocaleString(Hh())})})</small>`:""}</b><span>${Gn[t].info}</span></li>`).join("")}</ul>`:`<p class="note">${R("charmNone")}</p>`}
    <p class="note">${R("charmNote")}</p>
    <div class="acts"><button class="primary" id="charmBack">${R("back")}</button></div>`),z("charmBack").onclick=()=>{Bt(null),Ye=n}}z("hCharmBox").onclick=xm;function Bb(){if(!E)return;let n=Ye;Ye=!0,Bt(`<h2>${R("sWeather")}</h2>
    <ul class="achs">${Object.keys(ri).map(e=>`<li class="${e===E.weather?"got":""}"><b>${mm[e]} ${ri[e].name}${e===E.weather?` \xB7 ${R("tonight")}`:""}</b><span>${ri[e].info}</span></li>`).join("")}</ul>
    <p class="note">${R("weatherNote")}</p>
    <div class="acts"><button class="primary" id="weatherBack">${R("back")}</button></div>`),z("weatherBack").onclick=()=>{Bt(null),Ye=n}}z("hWeatherBox").onclick=Bb;z("menuCharms").onclick=()=>{hi(!1),xm()};z("menuCode").onclick=()=>{hi(!1);let n=Ye;Ye=!0,_m(()=>{Bt(null),Ye=n})};z("menuBoard").onclick=()=>{hi(!1);let n=Ye;Ye=!0,Oa=()=>{Bt(null),Ye=n,Oa=In},cc("all")};z("menuMode").onclick=()=>{if(E&&Zi!=="mode"){Zi="mode",Pu();return}hi(!1),E&&E.daily?kb():(lc(),ke("start"),ka())};z("menuRestart").onclick=()=>{if(E){if(Zi!=="restart"){Zi="restart",Pu();return}hi(!1),ke("start"),E.daily?ka():(k.run=null,vs(E.night,k.bonus,E.seed))}};z("menuQuit").onclick=()=>{hi(!1),E&&!E.daily&&lc(),E=null,Ye=!1,document.body.classList.remove("anxious","panic"),Vh(!1),In()};function _m(n){k.cloud||(k.cloud=vp(),_t(),Zp(!0)),Bt(`<h2>${R("saveCode")}</h2>
    <p class="note">${R("codeInfo")}</p>
    <div class="codebox"><b id="codeShow">${Xh(k.cloud)}</b><button class="small" id="codeCopy">${R("copy")}</button></div>
    <p class="note" id="cloudStatus">${Rr?R("codeSynced",{t:Rr}):R("codeSaving")}</p>
    <div class="lbform"><label for="codeIn">${R("codeLoadLbl")}</label>
      <div class="row"><input id="codeIn" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX"><button id="codeLoad">${R("loadBtn")}</button></div>
      <span id="codeStatus" class="note" role="status"></span></div>
    <div class="acts"><button id="codeBack">${R("back")}</button></div>`),z("codeBack").onclick=n,z("codeCopy").onclick=async()=>{try{await navigator.clipboard.writeText(Xh(k.cloud)),z("codeCopy").textContent=R("copied")}catch{}};let e="";z("codeLoad").onclick=async()=>{let t=bp(z("codeIn").value);if(t.length!==8){z("codeStatus").textContent=R("codeBad");return}if(e!==t){e=t,z("codeLoad").textContent=R("sure"),z("codeStatus").textContent=R("codeWarn");return}z("codeLoad").disabled=!0,z("codeStatus").textContent=R("lbLoading");try{let i=await Sp(t);if(!i||typeof i!="object"){z("codeStatus").textContent=R("codeNone"),z("codeLoad").disabled=!1;return}localStorage.setItem(yu,JSON.stringify({...i,cloud:t})),location.reload()}catch(i){z("codeStatus").textContent=i.message,z("codeLoad").disabled=!1}}}function kb(){ke("start"),k.night>1||k.run?vs(k.night,k.bonus,k.seed,k.run):ac()}z("setBtn").onclick=n=>{n.stopPropagation(),hi(!z("ctl").classList.contains("open"))};z("setClose").onclick=()=>hi(!1);addEventListener("pointerdown",n=>{n.target.closest("#ctlSet,#setBtn")||hi(!1)});function ym(){_s=_s===1?2:_s===2?3:1}function fu(){Ye=!Ye,Ia=!1,Da=!1}z("waveBtn").onclick=oc;z("next").addEventListener("click",n=>{let e=n.target.closest(".gh");e&&Ei(e.title)});z("speedBtn").onclick=ym;z("pauseBtn").onclick=fu;var vm=()=>{document.body.classList.toggle("noinfo",!k.info),z("infoBtn").setAttribute("aria-pressed",String(k.info));let n=document.getElementById("descBtn");n&&n.setAttribute("aria-pressed",String(k.info))};z("infoBtn").onclick=()=>{k.info=!k.info,_t(),vm()};vm();var bm=()=>{z("autoBtn").setAttribute("aria-pressed",String(!!k.auto))};z("autoBtn").onclick=()=>{k.auto=!k.auto,Yi=0,_t(),bm()};bm();var Jh=-1,zp=null;function zb(n){let e=!!(k.auto&&E&&E.state==="wave"),t=k.auto&&E&&E.state==="build"?Math.min(1,Yi/n):0;e!==zp&&(zp=e,z("autoBtn").classList.toggle("run",e)),(Math.abs(t-Jh)>.004||t===0!=(Jh===0))&&(Jh=t,z("autoBtn").querySelector(".ring").style.setProperty("--p",t.toFixed(3)))}var Iu=()=>{let n=Gh(),e=n?R("soundOff"):R("soundOn");z("soundBtn").innerHTML=`<span class="long">${e}</span><span class="short">${n?"\u{1F507}":"\u{1F50A}"}</span>`,z("soundBtn").title=e};function Mm(){let n=Ye?R("resume"):R("pause");z("pauseBtn").innerHTML=`<span class="ico ${Ye?"play":"pause"}"></span><span class="long"> ${n}</span>`,z("pauseBtn").title=n+" (P)",z("pauseBtn").setAttribute("aria-pressed",String(Ye))}function Sm(){let n=R("speed",{s:_s});z("speedBtn").innerHTML=`<span class="long">${n.replace(/×\d+$/,"")}</span>\xD7${_s}`,z("speedBtn").title=n}z("soundBtn").onclick=()=>{cp(!Gh()),Iu()};Iu();var Lu=()=>{let n=k.low?R("gfxLow"):R("gfxFull");z("gfxBtn").textContent=n,z("gfxBtn").title=R("tGfx"),z("gfxBtn").setAttribute("aria-pressed",String(!!k.low))};function wm(n){k.low=!!n,_t(),document.body.classList.toggle("low",k.low),Lt.setPixelRatio(k.low?1:Math.min(2,devicePixelRatio)),Lt.shadowMap.enabled=!k.low,La=!0,ci.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>t.needsUpdate=!0)}),gs&&(gs.visible=!k.low),Hn&&(Hn.visible=!k.low),Mu(),Lu()}z("gfxBtn").onclick=()=>wm(!k.low);document.body.classList.toggle("low",!!k.low);Lu();var Zl=0,Qh=0;function Gb(n){k.low||k.gfxHint||Ye||!E||E.state!=="wave"||(Zl+=n,Qh++,!(Zl<8)&&(Qh/Zl<30&&(k.gfxHint=!0,_t(),Ei(R("gfxHint"))),Zl=0,Qh=0))}function Bt(n){let e=z("overlay");if(Du=!1,!n){e.classList.remove("on");return}z("ovBox").innerHTML=n,e.classList.add("on")}function vs(n,e,t=null,i=null){Bt(null),t==null&&(t=Math.random()*2**31|0),k.charmPending&&(k.charms=(k.charms||[]).concat(k.charmPending),k.charmPending=null,_t(),k.charms.length>=5&&Xt("charms5")),E=new Ea(n,t,e,{charms:k.charms||[],scale:k.scale||1,diff:k.diff||"normal"}),fm(),i&&i.night===n&&i.seed===t&&qb(i),k.night=n,k.bonus=e,k.seed=t,i||(k.run=null),_t(),Cm();let s=E.level.branches,r=E.level.spawns.length,a=R("wege",{n:s,sp:r});n===Mi?Pn(R("lastNight",{wege:a}),5200):Pn(R("nightBanner",{n,endless:n>Mi,wege:a}),4200),Tm(4400),Am(E.weather==="klar"?4400:8200)}var ic=()=>new Date().toISOString().slice(0,10);function ka(){Bt(null);let n=ic();E=new Ea(kh,ip(n),0,{daily:!0}),E.day=n,Cm(),Pn(R("dailyBanner",{day:n,wege:R("wege",{n:E.level.branches,sp:E.level.spawns.length})}),4200),Tm(4400),Am(E.weather==="klar"?4400:8200)}function Tm(n){if(E.weather==="klar")return;let e=E;setTimeout(()=>{E===e&&Pn(R("weatherBanner",{name:ri[e.weather].name,info:ri[e.weather].info}),3600)},n)}var pu=[],Em=n=>`${n>0?"+":"\u2212"}${Math.round(Math.abs(n)*100)} %`;function mu(n){return R("tileTip",{r:ii[n.rar].name,k:n.good?R("tileGood"):R("tileBad"),v:Em(n.v),s:ps[n.stat].name})}function Vb(n){return`<b style="color:${"#"+ii[n.rar].color.toString(16).padStart(6,"0")}">${ii[n.rar].name} ${n.good?"\u25B2":"\u25BC"}</b> ${R("tileHere",{v:Em(n.v),s:ps[n.stat].name})}`}function Hb(){pu.length=0;for(let n of E.tileMods){let e=new ot;e.position.copy(ht(n.x,n.y,0));let t=ii[n.rar].color,i=new q(new An(.4,.48,32),new Ue({color:t,transparent:!0,opacity:.85,side:xt,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.025,e.add(i);let s=new q(Nt,Ai(t,.35));s.rotation.x=-Math.PI/2,s.scale.setScalar(1.1),s.position.y=.02,e.add(s);let r=new q(new Kn(.11,.24,12),new Ue({color:n.good?7332e3:16738906}));n.good||(r.rotation.x=Math.PI),r.position.y=.4,e.add(r),rt.add(e),pu.push({m:n,g:e,ring:i,arrow:r,glow:s,born:vt})}}function Wb(){for(let n of pu){let e=!!E.towerAt(n.m.x,n.m.y),t=vt-n.born;n.arrow.visible=!e,n.arrow.position.y=.4+Math.sin(vt*2.4+n.m.x)*.06,n.arrow.rotation.y+=.03;let i=Math.max(0,1-t/6);n.ring.scale.setScalar(1+i*.35*(.5+.5*Math.sin(vt*6))),n.glow.material.opacity=.25+i*.4+(n.m.rar>=2?.1*Math.sin(vt*3):0)}}function Am(n){let e=E,t=e.tileMods.length,i=e.towerMods,s=Object.keys(i.cost).find(o=>i.cost[o]>1),r=Object.keys(i.cost).find(o=>i.cost[o]<1),a=[];t&&a.push(R("tilesBanner",{n:t})),s&&a.push(R("towerUpBanner",{name:yt[s].name,p:Math.round((i.cost[s]-1)*100)})),r&&a.push(R("towerDownBanner",{name:yt[r].name,p:Math.round((1-i.cost[r])*100)})),i.locked&&a.push(R("towerLockBanner",{name:yt[i.locked].name})),e.ghostMods.length&&a.push(R("ghostModsBanner")),a.length&&setTimeout(()=>{E===e&&Pn(a.join(" "),4600)},n)}function Cm(){sc="",eb(),Hb(),lm(),Mn(null),ys(null),Hs="",Kl=5,ks=0,z("hWege").textContent=E.level.branches,z("hSeed").textContent=E.daily?E.day:Xb(E.seed)}var $b=()=>`<div class="langs" role="group" aria-label="${R("lang")}">${Object.entries(Ra).map(([n,e])=>`<button class="small" data-lang="${n}" aria-pressed="${n===ql()}">${e}</button>`).join("")}</div>`,Du=!1;function Rm(n){Ra[n]&&(k.lang=n,_t(),Wh(n),$h(),Iu(),Lu(),Nm(),z("langSel").value=ql(),E?(lm(),document.querySelectorAll(".tbtn").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.type===It))),Hs="",dm(),Ba()):Pm(),Du&&In())}function Pm(){Sm(),Mm(),z("waveBtn").textContent=R("startWave",{n:1})}Pm();z("langSel").value=ql();z("langSel").onchange=n=>Rm(n.target.value);z("ovBox").addEventListener("click",n=>{let e=n.target.closest("[data-lang]");e&&Rm(e.dataset.lang)});$h();function In(){let n=k.night>1||!!k.run;Bt(`
    <h1>Nachtlicht</h1>
    ${$b()}
    <p>${R("intro")}</p>
    <p class="note">${R("introNote")}</p>
    <ul class="help">
      ${zs?"":`<li>${R("hBuild")}</li>`}
      <li>${R("hTower")}</li>
      <li>${R("hNew")}</li>
      <li>${R("hDtypes")} ${zs?R("hDtypesTouch"):R("hDtypesMouse")}</li>
      <li>${zs?R("hMobile"):R("hCamera")}</li>
      ${zs?"":`<li>${R("hKeys")}</li>`}
    </ul>
    <div class="acts">
      ${n?`<button class="primary" id="contBtn">${R("cont",{n:k.night,w:k.run&&k.run.wave?k.run.wave+1:0})}</button>`:""}
      <button class="${n?"":"primary"}" id="newBtn">${R("newRun")}</button>
      <button id="dailyBtn">${R("daily")} \xB7 ${ic()}</button>
      ${oi()?`<button id="boardBtn">${R("board")}</button>`:""}
      ${oi()?`<button id="codeBtn">${R("saveCode")}</button>`:""}
      <button id="achBtn">${R("achTitle")} ${Bs.filter(e=>k.ach[e]).length}/${Bs.length}</button>
    </div>
    ${k.charms&&k.charms.length&&n?`<p class="note">${R("sCharms")}: ${k.charms.map(e=>Gn[e].name).join(", ")}</p>`:""}
    ${k.best?`<p class="note">${R("best",{n:k.best})}${k.finished?R("bestDone"):""}</p>`:""}`),Du=!0,z("newBtn").onclick=()=>gm(In),z("boardBtn")&&(z("boardBtn").onclick=()=>cc("all")),z("dailyBtn").onclick=()=>{ke("start"),ka()},z("achBtn").onclick=Im,z("codeBtn")&&(z("codeBtn").onclick=()=>_m(In)),n&&(z("contBtn").onclick=()=>{ke("start"),vs(k.night,k.bonus,k.seed,k.run)}),Oa=In}var sc="";function lc(){if(!E||E.state!=="build"||E.daily)return;let n=[E.wave,Math.floor(E.mut),E.ruhe,E.cleared.length,E.offer&&E.offer.id,E.preview&&E.preview.length,E.nextMods.slow,E.nextMods.dmg,E.towers.map(e=>e.id+":"+e.level+e.target).join(",")].join("|");n!==sc&&(sc=n,k.run={night:E.night,seed:E.seed,wave:E.wave,mut:E.mut,ruhe:E.ruhe,stats:E.stats,towers:E.towers.map(({type:e,x:t,y:i,level:s,path:r,spent:a,target:o,userSet:l})=>({type:e,x:t,y:i,level:s,path:r,spent:a,target:o,userSet:l})),cleared:E.cleared,mines:E.mines,lightUsed:E.light.used,offer:E.offer,nextMods:E.nextMods,preview:E.preview,scale:E.scale,shadows:E.extraShadows},_t())}function qb(n){E.wave=n.wave,E.mut=n.mut,E.ruhe=n.ruhe,Object.assign(E.stats,n.stats);for(let[e,t]of n.cleared||[])E.tileAt(e,t)===si&&(E.level.grid[t*E.level.W+e]=Wi,E.cleared.push([e,t]),E.level.clutter=E.level.clutter.filter(i=>!(i.x===e&&i.y===t)));E.light.used=!!n.lightUsed,E.mines=(n.mines||[]).filter(e=>e&&typeof e.owner=="string"),E.offer=n.offer||null,n.nextMods&&(E.nextMods=n.nextMods);for(let e of n.towers)!E.canBuild(e.x,e.y)||!yt[e.type]||(E.towers.push({id:E.nextId++,cd:0,aim:null,...e}),E.occupied.add(e.x+","+e.y));n.scale&&(E.scale=n.scale),E.extraShadows=n.shadows||0,E.preview=n.preview!==void 0?n.preview:E.wave<E.waves?E.makeWave(E.wave+1):null}var Xb=n=>(n>>>0).toString(36).toUpperCase(),Ir=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function gu(){return oi()?`<div class="lbform"><label for="lbName">${R("lbLabel")}</label>
    <div class="row"><input id="lbName" maxlength="20" autocomplete="nickname" placeholder="${R("lbPh")}" value="${Ir(k.name||"")}">
    <button id="lbSend">${R("lbSend")}</button></div><span id="lbStatus" class="note" role="status"></span></div>`:""}function Gp(n){!oi()||!z("lbSend")||(z("lbSend").onclick=async()=>{let e=z("lbName").value.trim();if(!e){z("lbStatus").textContent=R("lbNeedName");return}k.name=e,_t(),z("lbSend").disabled=!0,z("lbStatus").textContent=R("lbSending");try{await Fa(n,E?.state!=="lost",!0)||await pp({name:e,lvl:vn[k.diff||"normal"].lvl,...n}),z("lbStatus").textContent=R("lbDone"),rc()}catch(t){z("lbStatus").textContent=t.message,z("lbSend").disabled=!1}})}var eu=null,Vp=0;async function rc(n,e=eu){eu=e;let t=z("lbBoard")||(()=>{let o=document.createElement("div");return o.id="lbBoard",z("ovBox").appendChild(o),o})();!t.querySelector("table")&&(t.innerHTML=`<p class="note">${R("lbLoading")}</p>`);let s=`<div class="langs lbtabs"><button class="small" data-lvl="" aria-pressed="${e==null}">${R("lbAllLvl")}</button>${Ca.map((o,l)=>`<button class="small" data-lvl="${l}" aria-pressed="${e===l}">${vn[o].name}</button>`).join("")}</div>`,r=o=>o.live&&o.updated_at&&Date.now()-new Date(o.updated_at).getTime()<1200*1e3,a=(o,l)=>`<tr class="${o.run_id&&o.run_id===k.runId?"me":""}"><td>${l}</td><td>${Ir(o.name)}${o.finished?` <span title="${R("morning")}">\u2600</span>`:""}${r(o)?` <span class="livetag" title="${R("liveTip")}">\u25CF ${R("liveTag")}</span>`:""}</td><td>${vn[Ca[o.lvl??1]]?vn[Ca[o.lvl??1]].name:""}</td><td>${o.nights|0}</td><td>${o.wave|0}</td><td>${o.leaked|0}</td></tr>`;try{let o=await fp(20,e),l="";if(k.runId&&!o.some(c=>c.run_id===k.runId)){let c=await xp(k.runId).catch(()=>null);c&&(e==null||c.lvl===e)&&(l=a(c,"\u2026"))}t.innerHTML=s+(o.length?`<table class="lb"><thead><tr><th>#</th><th>${R("cName")}</th><th>${R("cDiff")}</th><th>${R("cNights")}</th><th>${R("cWave")}</th><th>${R("cLeaked")}</th></tr></thead><tbody>${o.map((c,u)=>a(c,u+1)).join("")+l}</tbody></table>`:`<p class="note">${R("lbEmpty")}</p>`)}catch(o){t.innerHTML=s+`<p class="note">${Ir(o.message)}</p>`}if(t.querySelectorAll("[data-lvl]").forEach(o=>o.onclick=()=>rc(n,o.dataset.lvl===""?null:+o.dataset.lvl)),n){let o=document.createElement("div");o.className="acts",o.innerHTML=`<button id="lbBack">${R("back")}</button>`,t.appendChild(o),z("lbBack").onclick=()=>Oa()}clearTimeout(Vp),Vp=setTimeout(()=>{document.body.contains(t)&&z("overlay").classList.contains("on")&&rc(n,eu)},15e3)}function Yb(){if(k.runId&&k.runToken)return;let n=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),t=>t.toString(16).padStart(2,"0")).join("");k.runId=crypto.randomUUID?crypto.randomUUID():`${n(4)}-${n(2)}-4${n(2).slice(1)}-a${n(2).slice(1)}-${n(6)}`,k.runToken=n(24),_t()}var tu=!1;async function Fa(n,e=!0,t=!1){if(!oi()||!k.name||!mp()||E&&E.daily||tu&&!t)return!1;Yb(),tu=!0;let i={run:k.runId,token:k.runToken,name:k.name,lvl:vn[k.diff||"normal"].lvl,live:e,...n};k.liveLast={nights:i.nights,wave:i.wave,killed:i.killed,leaked:i.leaked};try{return await gp(i)}catch(s){if(t)throw s;return!1}finally{tu=!1}}var Hp=null;function Wp(){return Hp=np(E.night,E.seed,k.charms||[]),`<div class="charmpick"><b>${R("charmTitle")}</b><span class="note">${R("charmNote")}</span>
    <div class="charms">${Hp.map(n=>`<button class="charm" data-charm="${n}"><b>${Gn[n].name}</b><small>${Gn[n].info}</small></button>`).join("")}</div></div>`}function $p(){document.querySelectorAll("[data-charm]").forEach(n=>n.onclick=()=>{k.charmPending=n.dataset.charm,_t(),ke("charm"),document.querySelectorAll("[data-charm]").forEach(e=>e.setAttribute("aria-pressed",String(e===n))),z("nextBtn").disabled=!1})}function Xt(n){!k.ach||k.ach[n]||!Bs.includes(n)||(k.ach[n]=new Date().toISOString().slice(0,10),_t(),ke("ach"),Zb(`\u{1F3C6} ${R("achUnlocked",{name:$l(n).name})}`))}var qp=0;function Zb(n){let e=z("toast");e.textContent=n,e.classList.add("on"),clearTimeout(qp),qp=setTimeout(()=>e.classList.remove("on"),3600)}function jb(){let n=E,e=n.night;Xt("night1"),e>=5&&Xt("night5"),e>=10&&Xt("night10"),e>=Mi&&Xt("morning"),e>=20&&Xt("night20"),e>=3&&n.stats.leaked===0&&Xt("perfect"),e>=3&&n.towers.length&&n.towers.every(t=>t.type==="nachtlicht")&&Xt("purist"),n.ruhe===1&&Xt("closecall"),k.life.killed+=n.stats.killed,_t(),k.life.killed>=2e3&&Xt("hunter")}function Im(){let n=Bs.filter(e=>k.ach[e]).length;Bt(`<h2>${R("achTitle")} <small class="note">${n}/${Bs.length}</small></h2>
    <ul class="achs">${Bs.map(e=>`<li class="${k.ach[e]?"got":""}"><b>${k.ach[e]?"\u{1F3C6}":"\u25CB"} ${$l(e).name}</b><span>${$l(e).desc}</span></li>`).join("")}</ul>
    <div class="acts"><button id="achBack">${R("back")}</button></div>`),z("achBack").onclick=In}function Kb(){if(E.state!=="won"&&E.state!=="lost"||E.ended)return;E.ended=!0;let n=E.state==="won";ke(n?"win":"lose"),n&&Xt("daily"),k.life.killed+=E.stats.killed,_t();let e={day:E.day,won:n,wave:n?E.waves:Math.max(0,E.wave-1),ruhe:E.ruhe,killed:E.stats.killed};Bt(`
    <h2 class="${n?"":"bad"}">${n?R("dailyWon"):R("dailyLost")}</h2>
    <p>${R("dailyText",{w:E.wave,n:E.waves,r:E.ruhe,k:E.stats.killed})}</p>
    <p class="note">${R("dailyTomorrow")}</p>
    ${gu()}
    <div class="acts"><button class="primary" id="againBtn">${R("dailyAgain")}</button><button id="menuBtn">${R("menu")}</button></div>`),oi()&&z("lbSend")&&(z("lbSend").onclick=async()=>{let t=z("lbName").value.trim();if(!t){z("lbStatus").textContent=R("lbNeedName");return}k.name=t,_t(),z("lbSend").disabled=!0,z("lbStatus").textContent=R("lbSending");try{await yp({name:t,...e}),z("lbStatus").textContent=R("lbDone"),xu(e.day)}catch(i){z("lbStatus").textContent=i.message,z("lbSend").disabled=!1}},xu(e.day)),z("againBtn").onclick=ka,z("menuBtn").onclick=In}async function xu(n,e){let t=z("lbBoard")||(()=>{let i=document.createElement("div");return i.id="lbBoard",z("ovBox").appendChild(i),i})();t.innerHTML=`<p class="note">${R("lbLoading")}</p>`;try{let i=await _p(n,20);t.innerHTML=i.length?`<table class="lb"><thead><tr><th>#</th><th>${R("cName")}</th><th>${R("cWave")}</th><th>${R("cRuhe")}</th></tr></thead><tbody>${i.map((s,r)=>`<tr><td>${r+1}</td><td>${Ir(s.name)}${s.won?` <span title="${R("dailyWon")}">\u2600</span>`:""}</td><td>${s.wave|0}</td><td>${s.ruhe|0}</td></tr>`).join("")}</tbody></table>`:`<p class="note">${R("lbEmpty")}</p>`}catch(i){t.innerHTML=`<p class="note">${Ir(i.message)}</p>`}if(e){let i=document.createElement("div");i.className="acts",i.innerHTML=`<button id="lbBack">${R("back")}</button>`,t.appendChild(i),z("lbBack").onclick=()=>Oa()}}var Oa=()=>In();function cc(n){Bt(`<h2>${R("board")}</h2>
    <div class="langs"><button class="small" data-board="all" aria-pressed="${n==="all"}">${R("boardAll")}</button><button class="small" data-board="day" aria-pressed="${n==="day"}">${R("boardToday")} \xB7 ${ic()}</button></div>
    <p class="note">${n==="all"?R("boardNote"):R("dailyNote",{n:kh})}</p>`),document.querySelectorAll("[data-board]").forEach(e=>e.onclick=()=>cc(e.dataset.board)),n==="all"?rc(!0):xu(ic(),!0)}var _u=(n,e)=>({nights:n,wave:e,killed:k.total.killed+(E?.stats.killed||0),leaked:k.total.leaked+(E?.stats.leaked||0)});function ac(n){k.runId&&k.liveLast&&Fa(k.liveLast,!1,!0).catch(()=>{}),k.runId=null,k.runToken=null,k.liveLast=null,n&&(k.diff=n),k.total={killed:0,leaked:0},k.run=null,k.seed=null,k.charms=[],k.charmPending=null,k.scale=1,_t(),vs(1,0)}function Jb(){if(E.daily)return Kb();if(E.state==="won"&&!E.ended){jb(),E.ended=!0;let n=rp(E);if(k.best=Math.max(k.best,E.night),k.night=E.night+1,k.bonus=n,k.seed=null,k.run=null,k.scale=E.scale,k.total.killed+=E.stats.killed,k.total.leaked+=E.stats.leaked,_t(),E.daily||Fa({nights:E.night,wave:0,killed:k.total.killed,leaked:k.total.leaked}),ke("win"),E.night===Mi){k.finished=!0,_t(),Bt(`
      <h1>${R("mTitle")}</h1>
      <p>${R("mText1")}</p>
      <p>${R("mText2",{k:k.total.killed,l:k.total.leaked})}</p>
      <p class="note">${R("mNote")}</p>
      ${Wp()}
      ${gu()}
      <div class="acts"><button class="primary" id="nextBtn" disabled>${R("endless")}</button><button id="restartBtn">${R("restart")}</button><button id="menuBtn">${R("menu")}</button></div>`),Gp({nights:Mi,wave:0,killed:k.total.killed,leaked:k.total.leaked}),$p(),z("nextBtn").onclick=()=>vs(E.night+1,n),z("restartBtn").onclick=ac,z("menuBtn").onclick=In;return}Bt(`
      <h2>${R("wTitle")}</h2>
      <p>${R("wText",{k:E.stats.killed,l:E.stats.leaked})}</p>
      <p>${R("wCarry",{b:n})}</p>
      ${E.night+1===Mi?`<p><b>${R("wLast")}</b></p>`:""}
      ${Wp()}
      <div class="acts"><button class="primary" id="nextBtn" disabled>${R("nightBtn",{n:E.night+1})}</button><button id="menuBtn">${R("menu")}</button></div>`),z("nextBtn").onclick=()=>vs(E.night+1,n),z("menuBtn").onclick=In,$p()}else E.state==="lost"&&!E.ended&&(E.ended=!0,ke("lose"),k.run=null,k.life.killed+=E.stats.killed,_t(),Fa(_u(E.night-1,E.wave),!1,!0).catch(()=>{}),k.life.killed>=2e3&&Xt("hunter"),Bt(`
      <h2 class="bad">${R("lTitle")}</h2>
      <p>${R("lText",{n:E.night,w:E.wave,k:E.stats.killed})}</p>
      <p class="note">${R("lNote")}</p>
      ${gu()}
      <div class="acts"><button class="primary" id="retryBtn">${R("retry",{n:E.night})}</button><button id="restartBtn">${R("restart")}</button></div>`),Gp(_u(E.night-1,E.wave)),z("retryBtn").onclick=()=>vs(E.night,k.bonus,E.seed),z("restartBtn").onclick=ac)}var nu=new Dt,iu=new Set,Pa=[],Qb=Object.keys(qt),Xp=performance.now(),Yi=0,su=0;function Nu(n){let e=Math.max(0,Math.min(.05,(n-Xp)/1e3));if(Xp=n,vt+=e,E){if(!Ye&&E.state==="wave"){let s=_s*2;for(let r=0;r<s;r++)E.step(e/2),nc()}else nc();let t=E.offer?Ub:4;E.state==="build"&&k.auto&&!Ye?(Yi+=e,Yi>t&&(Yi=0,oc())):Yi=0;let i=z("offerCount");zb(t),Nb(e),i&&(i.textContent=E.offer&&k.auto&&E.state==="build"?R("offerAuto",{s:Math.max(0,Math.ceil(t-Yi))}):""),tM(e),eM(e),Gb(e),su-=e,(E.state!=="wave"||Ye||su<=0)&&(su=.12,dm()),Jb(),lc()}if(bb(e),Wn.update(),Lt.shadowMap.enabled){let t=E?E.towers.length+":"+E.towers.reduce((i,s)=>i+s.level,0)+":"+E.cleared.length+":"+(rt&&rt.id):"";t!==Tp&&(Tp=t,La=!0),Yh-=e,(La||Yh<=0)&&(Lt.shadowMap.needsUpdate=!0,La=!1,Yh=.25)}Lt.render(ci,gn),requestAnimationFrame(Nu)}var jl=0;function eM(n){let e=E.state==="wave"&&E.ruhe<=6,t=e&&E.ruhe<=3;if(document.body.classList.toggle("anxious",e),document.body.classList.toggle("panic",t),Vh(e),!e||Ye){jl=0;return}jl-=n,jl<=0&&(jl=t?.7:1.05,ke("heart"))}function tM(n){sb(n);let e=Ye?0:n*(E.state==="wave"?_s:1);iu.clear();for(let a of E.towers)a.aim&&iu.add(a.aim);for(let a of E.ghosts){let o=Ci.get(a.id);if(!o)continue;let l=ht(a.x,a.y),c=l.x-o.root.position.x,u=l.z-o.root.position.z;c*c+u*u>1e-6&&(o.g.rotation.y=ti.lerp(o.g.rotation.y,Math.atan2(-u,c),.2)),o.root.position.copy(l),o.phase+=e*3,o.g.position.set(0,o.hover+Math.sin(o.phase)*.07,0),o.anim&&o.anim(o,e,a);let p=Be[a.type].size*2;o.g.scale.x<p&&o.g.scale.setScalar(Math.min(p,o.g.scale.x+n*3));let d=Be[a.type].color,h=a.stun>0?16777215:a.burn>0||a.heatT>0?16752736:a.glueT>0?16743072:a.slow>0?10481888:d;if(o.body.material.emissiveIntensity=h!==d?.9:o.body.userData.glow,o.body.material.color.setHex(h),o.body.material.opacity=a.visible?o.baseOpacity:.1+.05*Math.sin(vt*5+a.id),o.mark.visible=a.mark>0&&a.visible,Pa.length=0,a.bf)for(let m of Qb)a.bf[m]>0&&Pa.push(m);if(o.aura.visible=Pa.length>0&&a.visible,o.aura.visible){let m=Pa[Math.floor(vt*1.5)%Pa.length];o.aura.material.color.setHex(qt[m].color),o.aura.material.opacity=.55+.3*Math.sin(vt*6+a.id),o.aura.rotation.z+=e*2}if(o.tfg.visible=a.visible&&a.tsh>0,o.tfg.visible){let m=Math.min(1,a.tsh/a.tshMax);o.tfg.scale.x=.68*m,o.tfg.position.x=-.34*(1-m)}if(o.shield&&(o.shield.visible=a.shield>0,o.shield.scale.setScalar(.7+.3*a.shield/a.shieldMax),o.shield.material.opacity=.15+.1*Math.sin(vt*4)),o.extra&&(o.extra.rotation.z+=e*2),o.bar.visible=a.visible,a.visible){let m=iu.has(a)||a.lastHit!==void 0&&E.waveTime-a.lastHit<.6;o.bar.position.y=p*1.15+.25,o.bar.quaternion.copy(gn.quaternion),o.bar.scale.setScalar(m?1.55:1.2);let x=Math.max(0,a.hp/a.max);if(o.fg.scale.x=.68*x,o.fg.position.x=-.34*(1-x),o.fg.material.color.setHex(m?16727406:10133677),o.fg.material.opacity=m?1:.6,o.bg.material.opacity=m?.8:.35,o.sfg){let f=Math.max(0,a.shield/a.shieldMax);o.sbg.visible=o.sfg.visible=f>0,o.sfg.scale.x=.68*f,o.sfg.position.x=-.34*(1-f),o.sfg.material.color.setHex(m?4176127:8362668),o.sfg.material.opacity=m?1:.6,o.sbg.material.opacity=m?.8:.35}}}for(let[a,o]of Ci)o.dying>0&&(o.dying-=n,o.g.position.y+=n*2,o.body.material.opacity=Math.max(0,o.dying*1.6),o.bar.visible=!1,o.dying<=0&&hu(a));for(let a of E.towers){let o=Ti.get(a.id)||Jp(a);o.pop>1&&(o.pop=Math.max(1,o.pop-n*2),o.g.scale.setScalar(o.pop));let l=a.level<$i&&E.mut>=E.upCost(a);if(o.up.visible=l,l){let c=.5+.5*Math.sin(vt*3.2+a.id);o.up.material.opacity=.35+.5*c,o.up.scale.setScalar(1+.12*c)}if(a.type==="lampe"&&a.aim&&a.aim.alive){let c=Math.atan2(-(a.aim.y-a.y),a.aim.x-a.x);o.head.rotation.y=ti.lerp(o.head.rotation.y,c,.25)}else if(a.type==="kette")o.head.rotation.y+=n*.8;else if(a.type==="leuchtturm")a.aim&&a.aim.alive?o.head.rotation.y=ti.lerp(o.head.rotation.y,Math.atan2(-(a.aim.y-a.y),a.aim.x-a.x),.2):o.head.rotation.y+=n*.9;else if(a.type==="atem"){o.pulse=Math.max(0,o.pulse-n*1.5);let c=1+Math.sin(vt*1.4)*.08+o.pulse*.25;o.head.userData.orb.scale.setScalar(c),o.head.position.y=Math.sin(vt*1.4)*.04}else if(a.type==="nachtlicht")o.glow.material.opacity=.3+Math.sin(vt*2+a.id)*.05;else if(a.type==="tagebuch")o.head.rotation.y+=n*.6,o.head.position.y=.55+Math.sin(vt*1.6+a.id)*.05;else if(a.type==="spieluhr")o.head.rotation.y+=n*(o.pulse>0?4:.7);else if(a.type==="kerze"){let c=1+Math.sin(vt*13+a.id)*.08+Math.sin(vt*7.3)*.05;o.head.userData.flame.scale.set(.8*c,1.6*c,.8*c)}else a.type==="lavalampe"?o.head.children.forEach((c,u)=>{c.position.y=(vt*.12+u*.33)%1*.42-.12+.05}):a.type==="projektor"?o.head.rotation.y+=n*.35:a.type==="wecker"?(o.head.userData.hand.rotation.z=-vt*1.2,o.head.rotation.z=o.pulse>0?Math.sin(vt*50)*.12*o.pulse:0):a.type==="traumfaenger"&&(o.head.rotation.y=Math.sin(vt*.8+a.id)*.4);if(o.pulse>0&&a.type!=="atem"&&(o.pulse=Math.max(0,o.pulse-n*2)),o.drones.length){let c=E.stats_(a),u=E.dronePos(a,c);o.drones.forEach((p,d)=>{p.visible=d<u.length,p.visible&&(p.position.copy(ht(u[d].x,u[d].y,.75+Math.sin(vt*3+d)*.05)),p.rotation.y+=n*9)})}}xb();for(let a=Vs.length-1;a>=0;a--){let o=Vs[a];if(o.life-=n,o.life<=0){em(a);continue}o.update(o,o.life/o.max,n)}let t=k.low?[]:Hn.userData.items,i=E.state==="build"?1:.25;Hn.material.opacity=ti.lerp(Hn.material.opacity,.8*i,.05),t.forEach((a,o)=>{a.d=(a.d+n*1.6)%(a.ro.len-1);let l=a.ro.tiles,c=Math.floor(a.d),u=a.d-c,p=l[c],d=l[c+1];nu.position.copy(ht(p[0]+(d[0]-p[0])*u,p[1]+(d[1]-p[1])*u,.05+Math.sin(vt*4+o)*.04)),nu.updateMatrix(),Hn.setMatrixAt(o,nu.matrix)}),t.length&&(Hn.instanceMatrix.needsUpdate=!0),wi.shake>0?(wi.shake-=n,wi.g.rotation.z=Math.sin(vt*60)*.04*wi.shake,wi.glow.material.color.setHex(16733542)):(wi.g.rotation.z=0,wi.glow.material.color.setHex(16765578)),wi.glow.material.opacity=.35+Math.min(1,E.ruhe/20)*.35;let s=null;if(wt&&It){let a=E.canBuild(wt.x,wt.y)&&E.mut>=yt[It].cost;if(Vn.visible=!0,Vn.position.copy(ht(wt.x,wt.y,.02)),Vn.material.color.setHex(a?8188064:16737911),E.canBuild(wt.x,wt.y)){let o=E.statsFor(It,1,null,wt.x,wt.y).range;s=o<50?{x:wt.x,y:wt.y,r:o}:null}}else at&&at.clutter?(Vn.visible=!0,Vn.position.copy(ht(at.x,at.y,.02)),Vn.material.color.setHex(16765562)):Vn.visible=!1;if(at&&!at.clutter){let a=E.stats_(at).range;s=a<50?{x:at.x,y:at.y,r:a}:null}Gs.visible=!!s,s&&(Gs.position.copy(ht(s.x,s.y,.03)),Gs.scale.setScalar(s.r)),Lt.domElement.style.cursor=It?"crosshair":wt&&(E.towerAt(wt.x,wt.y)||E.phoneAt(wt.x,wt.y)||E.tileAt(wt.x,wt.y)===si)?"pointer":"grab",Wb();for(let[a,o]of Ua){if(!E.phones.includes(o.p)){im(a);continue}let l=.5+.5*Math.sin(vt*9);o.screen.material.color.setHex(qt[o.p.kind].color).offsetHSL(0,0,.15*l),o.glow.material.opacity=.4+.5*l,o.ring.material.opacity=.2+.2*l,o.g.position.y=Math.abs(Math.sin(vt*18))*.03*l}let r=E.light.t>0?Math.min(1,E.light.t*2):0;if(E.weather==="gewitter"&&E.state==="wave"&&!Ye&&!vu&&(Kl-=n,Kl<=0&&(Kl=7+Math.random()*9,ks=.35,setTimeout(()=>ke("thunder"),250))),ks>0&&(ks-=n,r=Math.max(r,ks>.2||ks>.05&&ks<.12?1.3:0)),ou.intensity=ti.lerp(ou.intensity,.9+r*1.6,.25),lu.intensity=ti.lerp(lu.intensity,.6+r*1,.25),gs&&!k.low){let a=gs.geometry.attributes.position;for(let o=0;o<a.count;o++){let l=a.getY(o)-n*9;l<0&&(l+=9),a.setY(o,l)}a.needsUpdate=!0}}window.NL={setLow:wm,get game(){return E},startDaily:ka,unlock:Xt,achScreen:Im,boardScreen:cc,get save(){return k},lb:nn,titleScreen:()=>In(),startNight:vs,startWave:oc,setBuild:ys,select:Mn,renderer:Lt,scene:ci,camera:gn,controls:Wn,frame:()=>Nu(performance.now())};var Lm=z("build").textContent.includes("__BUILD"),ru=z("ver").dataset.sha||"",Dm=null,au=!1;async function nM(){if(!(Lm||au||!ru||ru.includes("__"))){au=!0;try{let n=await fetch("version.json?t="+Date.now(),{cache:"no-store"});if(n.ok){let e=await n.json();e.sha&&e.sha!==ru&&e.sha!==Dm&&iM(e.sha)}}catch{}finally{au=!1}}}function iM(n){if(!E||E.state!=="build"||z("overlay").classList.contains("on"))return;let e=Ye;Ye=!0,Bt(`<h2>${R("updTitle")}</h2><p>${R("updText")}</p>
    <div class="acts"><button id="updLater">${R("updLater")}</button><button class="primary" id="updNow">${R("updNow")}</button></div>`),z("updNow").onclick=()=>{sc="",lc(),_t(),location.reload()},z("updLater").onclick=()=>{Dm=n,Bt(null),Ye=e}}function Nm(){Lm&&(z("build").textContent=R("local"))}Nm();In();requestAnimationFrame(Nu);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

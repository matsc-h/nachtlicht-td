(()=>{var Ji={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ku=0,wc=1,zu=2;var gs=1,Gu=2,rr=3,ji=0,un=1,Tt=2,_s=0,ar=1,dn=2,Tc=3,Ec=4,Vu=5;var xs=100,Hu=101,Wu=102,Xu=103,qu=104,$u=200,Yu=201,Zu=202,Ju=203,Ac=204,Cc=205,Ku=206,ju=207,Qu=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,to=0,no=1,io=2,$s=3,so=4,ro=5,ao=6,oo=7,Rc=0,ad=1,od=2,ri=0,Pc=1,Ic=2,Lc=3,Dc=4,Nc=5,Uc=6,Fc=7;var Oc=300,ys=301,or=302,No=303,Uo=304,lo=1e3,ei=1001,co=1002,$t=1003,ld=1004;var sa=1005;var cn=1006,Fo=1007;var Ei=1008;var pn=1009,Bc=1010,kc=1011,lr=1012,Oo=1013,qn=1014,Ln=1015,$n=1016,Bo=1017,ko=1018,vs=1020,zc=35902,Gc=35899,Vc=1021,Hc=1022,Yn=1023,bi=1026,Ai=1027,zo=1028,Go=1029,Qi=1030,Vo=1031;var Ho=1033,ra=33776,aa=33777,oa=33778,la=33779,Wo=35840,Xo=35841,qo=35842,$o=35843,Yo=36196,Zo=37492,Jo=37496,Ko=37488,jo=37489,ca=37490,Qo=37491,el=37808,tl=37809,nl=37810,il=37811,sl=37812,rl=37813,al=37814,ol=37815,ll=37816,cl=37817,hl=37818,ul=37819,dl=37820,fl=37821,pl=36492,ml=36494,gl=36495,_l=36283,xl=36284,ha=36285,yl=36286;var Dr=2300,ho=2301,Qa=2302,mc=2303,gc=2400,_c=2401,xc=2402;var cd=3200;var vl=0,hd=1,Ci="",qt="srgb",Nr="srgb-linear",Ur="linear",ct="srgb";var eo=7680;var ud=519,dd=512,fd=513,pd=514,Wc=515,md=516,gd=517,Xc=518,qc=519,_d=35044;var $c="300 es",In=2e3,Ys=2001;function Lp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Dp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xd(){let n=Fr("canvas");return n.style.display="block",n}var ou={},Zs=null;function Yc(...n){let e="THREE."+n.shift();Zs?Zs("log",e,...n):console.log(e,...n)}function yd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function De(...n){n=yd(n);let e="THREE."+n.shift();if(Zs)Zs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ue(...n){n=yd(n);let e="THREE."+n.shift();if(Zs)Zs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Pr(...n){let e=n.join(" ");e in ou||(ou[e]=!0,De(...n))}function vd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var bd={[to]:to,[io]:ao,[so]:so,[$s]:ro,[no]:no,[ao]:io,[oo]:oo,[ro]:$s},Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lu=1234567,Ir=Math.PI/180,Js=180/Math.PI;function cr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function Xe(n,e,t){return Math.max(e,Math.min(t,n))}function Zc(n,e){return(n%e+e)%e}function Np(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Up(n,e,t){return n!==e?(t-n)/(e-n):0}function Lr(n,e,t){return(1-t)*n+t*e}function Fp(n,e,t,i){return Lr(n,e,1-Math.exp(-t*i))}function Op(n,e=1){return e-Math.abs(Zc(n,e*2)-e)}function Bp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function kp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function zp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Gp(n,e){return n+Math.random()*(e-n)}function Vp(n){return n*(.5-Math.random())}function Hp(n){n!==void 0&&(lu=n);let e=lu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wp(n){return n*Ir}function Xp(n){return n*Js}function qp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function $p(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Yp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),m=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*m,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*m,o*c);break;case"ZXZ":n.set(l*m,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*h,o*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Md(n,e){if(e.constructor===Float32Array)return n;let t=Kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Sd(n,e){if(e.constructor===Float32Array)return n;let t=Kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ai={DEG2RAD:Ir,RAD2DEG:Js,generateUUID:cr,clamp:Xe,euclideanModulo:Zc,mapLinear:Np,inverseLerp:Up,lerp:Lr,damp:Fp,pingpong:Op,smoothstep:Bp,smootherstep:kp,randInt:zp,randFloat:Gp,randFloatSpread:Vp,seededRandom:Hp,degToRad:Wp,radToDeg:Xp,isPowerOfTwo:qp,ceilPowerOfTwo:$p,floorPowerOfTwo:Jc,setQuaternionFromProperEuler:Yp,normalize:Sd,denormalize:Md},nh=class nh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nh.prototype.isVector2=!0;var Ce=nh,vn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],m=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(m!==_||l!==f||c!==d||h!==g){let u=l*f+c*d+h*g+m*_;u<0&&(f=-f,d=-d,g=-g,_=-_,u=-u);let p=1-o;if(u<.9995){let y=Math.acos(u),w=Math.sin(y);p=Math.sin(p*y)/w,o=Math.sin(o*y)/w,l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,m=m*p+_*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,m=m*p+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=y,c*=y,h*=y,m*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],m=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*m+l*d-c*f,e[t+1]=l*g+h*f+c*m-o*d,e[t+2]=c*g+h*d+o*f-l*m,e[t+3]=h*g-o*m-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),m=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*m+c*d*g,this._y=c*d*m-f*h*g,this._z=c*h*g+f*d*m,this._w=c*h*m-f*d*g;break;case"YXZ":this._x=f*h*m+c*d*g,this._y=c*d*m-f*h*g,this._z=c*h*g-f*d*m,this._w=c*h*m+f*d*g;break;case"ZXY":this._x=f*h*m-c*d*g,this._y=c*d*m+f*h*g,this._z=c*h*g+f*d*m,this._w=c*h*m-f*d*g;break;case"ZYX":this._x=f*h*m-c*d*g,this._y=c*d*m+f*h*g,this._z=c*h*g-f*d*m,this._w=c*h*m+f*d*g;break;case"YZX":this._x=f*h*m+c*d*g,this._y=c*d*m+f*h*g,this._z=c*h*g-f*d*m,this._w=c*h*m-f*d*g;break;case"XZY":this._x=f*h*m-c*d*g,this._y=c*d*m-f*h*g,this._z=c*h*g+f*d*m,this._w=c*h*m+f*d*g;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],m=t[10],f=i+o+m;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>m){let d=2*Math.sqrt(1+i-o-m);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>m){let d=2*Math.sqrt(1+o-i-m);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+m-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ih=class ih{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),m=2*(r*i-a*t);return this.x=t+l*c+a*m-o*h,this.y=i+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yl.copy(this).projectOnVector(e),this.sub(Yl)}reflect(e){return this.sub(Yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ih.prototype.isVector3=!0;var N=ih,Yl=new N,cu=new vn,sh=class sh{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],m=i[7],f=i[2],d=i[5],g=i[8],_=s[0],u=s[3],p=s[6],y=s[1],w=s[4],M=s[7],A=s[2],T=s[5],x=s[8];return r[0]=a*_+o*y+l*A,r[3]=a*u+o*w+l*T,r[6]=a*p+o*M+l*x,r[1]=c*_+h*y+m*A,r[4]=c*u+h*w+m*T,r[7]=c*p+h*M+m*x,r[2]=f*_+d*y+g*A,r[5]=f*u+d*w+g*T,r[8]=f*p+d*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*m+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=m*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(e,t)),this}rotate(e){return Pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-e)),this}translate(e,t){return Pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};sh.prototype.isMatrix3=!0;var Oe=sh,Zl=new Oe,hu=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zp(){let n={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Nr]:{primaries:e,whitePoint:i,transfer:Ur,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}var je=Zp();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ls,uo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=Fr("canvas")),Ls.width=e.width,Ls.height=e.height;let s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vi(t[i]/255)*255):t[i]=vi(t[i]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jp=0,Ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jl(s[a].image)):r.push(Jl(s[a]))}else r=Jl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Jl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var Kp=0,Kl=new N,hn=class n extends Wn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ei,s=ei,r=cn,a=Ei,o=Yn,l=pn,c=n.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=cr(),this.name="",this.source=new Ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lo:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lo:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Oc;hn.DEFAULT_ANISOTROPY=1;var rh=class rh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],m=l[8],f=l[1],d=l[5],g=l[9],_=l[2],u=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(m-_)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+f)<.1&&Math.abs(m+_)<.1&&Math.abs(g+u)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(d+1)/2,A=(p+1)/2,T=(h+f)/4,x=(m+_)/4,S=(g+u)/4;return w>M&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=x/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=S/r),this.set(i,s,r,t),this}let y=Math.sqrt((u-g)*(u-g)+(m-_)*(m-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(u-g)/y,this.y=(m-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rh.prototype.isVector4=!0;var bt=rh,fo=class extends Wn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ks(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends fo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Or=class extends hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var po=class extends hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Do=class Do{constructor(e,t,i,s,r,a,o,l,c,h,m,f,d,g,_,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,m,f,d,g,_,u)}set(e,t,i,s,r,a,o,l,c,h,m,f,d,g,_,u){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=m,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Do().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ds.setFromMatrixColumn(e,0).length(),r=1/Ds.setFromMatrixColumn(e,1).length(),a=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*m,g=o*h,_=o*m;t[0]=l*h,t[4]=-l*m,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*m,g=c*h,_=c*m;t[0]=f+_*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*m,g=c*h,_=c*m;t[0]=f-_*o,t[4]=-a*m,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*m,g=o*h,_=o*m;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*m,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*m,t[8]=g*m+d,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*m+g,t[10]=f-_*m}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-m,t[8]=c*h,t[1]=f*m+_,t[5]=a*h,t[9]=d*m-g,t[2]=g*m-d,t[6]=o*h,t[10]=_*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jp,e,Qp)}lookAt(e,t,i){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Bi.crossVectors(i,xn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Bi.crossVectors(i,xn)),Bi.normalize(),Ca.crossVectors(xn,Bi),s[0]=Bi.x,s[4]=Ca.x,s[8]=xn.x,s[1]=Bi.y,s[5]=Ca.y,s[9]=xn.y,s[2]=Bi.z,s[6]=Ca.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],m=i[5],f=i[9],d=i[13],g=i[2],_=i[6],u=i[10],p=i[14],y=i[3],w=i[7],M=i[11],A=i[15],T=s[0],x=s[4],S=s[8],B=s[12],I=s[1],F=s[5],z=s[9],O=s[13],C=s[2],H=s[6],Y=s[10],W=s[14],se=s[3],q=s[7],ee=s[11],ne=s[15];return r[0]=a*T+o*I+l*C+c*se,r[4]=a*x+o*F+l*H+c*q,r[8]=a*S+o*z+l*Y+c*ee,r[12]=a*B+o*O+l*W+c*ne,r[1]=h*T+m*I+f*C+d*se,r[5]=h*x+m*F+f*H+d*q,r[9]=h*S+m*z+f*Y+d*ee,r[13]=h*B+m*O+f*W+d*ne,r[2]=g*T+_*I+u*C+p*se,r[6]=g*x+_*F+u*H+p*q,r[10]=g*S+_*z+u*Y+p*ee,r[14]=g*B+_*O+u*W+p*ne,r[3]=y*T+w*I+M*C+A*se,r[7]=y*x+w*F+M*H+A*q,r[11]=y*S+w*z+M*Y+A*ee,r[15]=y*B+w*O+M*W+A*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],m=e[6],f=e[10],d=e[14],g=e[3],_=e[7],u=e[11],p=e[15],y=l*d-c*f,w=o*d-c*m,M=o*f-l*m,A=a*d-c*h,T=a*f-l*h,x=a*m-o*h;return t*(_*y-u*w+p*M)-i*(g*y-u*A+p*T)+s*(g*w-_*A+p*x)-r*(g*M-_*T+u*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=e[9],f=e[10],d=e[11],g=e[12],_=e[13],u=e[14],p=e[15],y=t*o-i*a,w=t*l-s*a,M=t*c-r*a,A=i*l-s*o,T=i*c-r*o,x=s*c-r*l,S=h*_-m*g,B=h*u-f*g,I=h*p-d*g,F=m*u-f*_,z=m*p-d*_,O=f*p-d*u,C=y*O-w*z+M*F+A*I-T*B+x*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/C;return e[0]=(o*O-l*z+c*F)*H,e[1]=(s*z-i*O-r*F)*H,e[2]=(_*x-u*T+p*A)*H,e[3]=(f*T-m*x-d*A)*H,e[4]=(l*I-a*O-c*B)*H,e[5]=(t*O-s*I+r*B)*H,e[6]=(u*M-g*x-p*w)*H,e[7]=(h*x-f*M+d*w)*H,e[8]=(a*z-o*I+c*S)*H,e[9]=(i*I-t*z-r*S)*H,e[10]=(g*T-_*M+p*y)*H,e[11]=(m*M-h*T-d*y)*H,e[12]=(o*B-a*F-l*S)*H,e[13]=(t*F-i*B+s*S)*H,e[14]=(_*w-g*A-u*y)*H,e[15]=(h*A-m*w+f*y)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,m=o+o,f=r*c,d=r*h,g=r*m,_=a*h,u=a*m,p=o*m,y=l*c,w=l*h,M=l*m,A=i.x,T=i.y,x=i.z;return s[0]=(1-(_+p))*A,s[1]=(d+M)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(f+p))*T,s[6]=(u+y)*T,s[7]=0,s[8]=(g+w)*x,s[9]=(u-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),l=Ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,h=1/o,m=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=m,zn.elements[9]*=m,zn.elements[10]*=m,t.setFromRotationMatrix(zn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=In,l=!1){let c=this.elements,h=2*r/(t-e),m=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===In)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ys)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=In,l=!1){let c=this.elements,h=2/(t-e),m=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===In)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ys)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Do.prototype.isMatrix4=!0;var ht=Do,Ds=new N,zn=new ht,jp=new N(0,0,0),Qp=new N(1,1,1),Bi=new N,Ca=new N,xn=new N,du=new ht,fu=new vn,Mi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(du,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fu.setFromEuler(this),this.setFromQuaternion(fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},em=0,pu=new N,Ns=new vn,mi=new ht,Ra=new N,Sr=new N,tm=new N,nm=new vn,mu=new N(1,0,0),gu=new N(0,1,0),_u=new N(0,0,1),xu={type:"added"},im={type:"removed"},Us={type:"childadded",child:null},jl={type:"childremoved",child:null},At=class n extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new Mi,i=new vn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Oe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(mu,e)}rotateY(e){return this.rotateOnAxis(gu,e)}rotateZ(e){return this.rotateOnAxis(_u,e)}translateOnAxis(e,t){return pu.copy(e).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mu,e)}translateY(e){return this.translateOnAxis(gu,e)}translateZ(e){return this.translateOnAxis(_u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ra.copy(e):Ra.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Sr,Ra,this.up):mi.lookAt(Ra,Sr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(mi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xu),Us.child=e,this.dispatchEvent(Us),Us.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(im),jl.child=e,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xu),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),m=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};At.DEFAULT_UP=new N(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var st=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},sm={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let u=t.getJointPose(_,i),p=this._getHandJoint(c,_);u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=u.radius),p.visible=u!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=h.position.distanceTo(m.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new st;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function Ql(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=je.workingColorSpace){if(e=Zc(e,1),t=Xe(t,0,1),i=Xe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ql(a,r,e+1/3),this.g=Ql(a,r,e),this.b=Ql(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=wd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return je.workingToColorSpace(sn.copy(this),e),Math.round(Xe(sn.r*255,0,255))*65536+Math.round(Xe(sn.g*255,0,255))*256+Math.round(Xe(sn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(sn.copy(this),t);let i=sn.r,s=sn.g,r=sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=qt){je.workingToColorSpace(sn.copy(this),e);let t=sn.r,i=sn.g,s=sn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Pa);let i=Lr(ki.h,Pa.h,t),s=Lr(ki.s,Pa.s,t),r=Lr(ki.l,Pa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new ze;ze.NAMES=wd;var Br=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kr=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new N,gi=new N,ec=new N,_i=new N,Fs=new N,Os=new N,yu=new N,tc=new N,nc=new N,ic=new N,sc=new bt,rc=new bt,ac=new bt,Hi=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gn.subVectors(s,t),gi.subVectors(i,t),ec.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(gi),l=Gn.dot(ec),c=gi.dot(gi),h=gi.dot(ec),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let f=1/m,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return sc.setScalar(0),rc.setScalar(0),ac.setScalar(0),sc.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,i),ac.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sc,r.x),a.addScaledVector(rc,r.y),a.addScaledVector(ac,r.z),a}static isFrontFacing(e,t,i,s){return Gn.subVectors(i,t),gi.subVectors(e,t),Gn.cross(gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Gn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Fs.subVectors(s,i),Os.subVectors(r,i),tc.subVectors(e,i);let l=Fs.dot(tc),c=Os.dot(tc);if(l<=0&&c<=0)return t.copy(i);nc.subVectors(e,s);let h=Fs.dot(nc),m=Os.dot(nc);if(h>=0&&m<=h)return t.copy(s);let f=l*m-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Fs,a);ic.subVectors(e,r);let d=Fs.dot(ic),g=Os.dot(ic);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Os,o);let u=h*g-d*m;if(u<=0&&m-h>=0&&d-g>=0)return yu.subVectors(r,s),o=(m-h)/(m-h+(d-g)),t.copy(s).addScaledVector(yu,o);let p=1/(u+_+f);return a=_*p,o=f*p,t.copy(i).addScaledVector(Fs,a).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ti=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),La.subVectors(this.max,wr),Bs.subVectors(e.a,wr),ks.subVectors(e.b,wr),zs.subVectors(e.c,wr),zi.subVectors(ks,Bs),Gi.subVectors(zs,ks),hs.subVectors(Bs,zs);let t=[0,-zi.z,zi.y,0,-Gi.z,Gi.y,0,-hs.z,hs.y,zi.z,0,-zi.x,Gi.z,0,-Gi.x,hs.z,0,-hs.x,-zi.y,zi.x,0,-Gi.y,Gi.x,0,-hs.y,hs.x,0];return!oc(t,Bs,ks,zs,La)||(t=[1,0,0,0,1,0,0,0,1],!oc(t,Bs,ks,zs,La))?!1:(Da.crossVectors(zi,Gi),t=[Da.x,Da.y,Da.z],oc(t,Bs,ks,zs,La))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new N,new N,new N,new N,new N,new N,new N,new N],Vn=new N,Ia=new ti,Bs=new N,ks=new N,zs=new N,zi=new N,Gi=new N,hs=new N,wr=new N,La=new N,Da=new N,us=new N;function oc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){us.fromArray(n,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),h=i.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dt=new N,Na=new Ce,rm=0,Hn=class extends Wn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_d,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?Kc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Md(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sd(e,this.array)}};var zr=class extends Hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Gr=class extends Hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends Hn{constructor(e,t,i){super(new Float32Array(e),t,i)}},am=new ti,Tr=new N,lc=new N,ni=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):am.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Tr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(lc)),this.expandByPoint(Tr.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},om=0,Pn=new ht,cc=new At,Gs=new N,yn=new ti,Er=new ti,Xt=new N,Yt=class n extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lp(e)?Gr:zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Oe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,i){return Pn.makeTranslation(e,t,i),this.applyMatrix4(Pn),this}scale(e,t,i){return Pn.makeScale(e,t,i),this.applyMatrix4(Pn),this}lookAt(e){return cc.lookAt(e),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(yn.min,Er.min),yn.expandByPoint(Xt),Xt.addVectors(yn.max,Er.max),yn.expandByPoint(Xt)):(yn.expandByPoint(Er.min),yn.expandByPoint(Er.max))}yn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xt.fromBufferAttribute(o,c),l&&(Gs.fromBufferAttribute(e,c),Xt.add(Gs)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new N,l[B]=new N;let h=new N,m=new N,f=new N,d=new Ce,g=new Ce,_=new Ce,u=new N,p=new N;function y(B,I,F){c[B]=c[I]=c[F]=1,h.fromBufferAttribute(i,B),m.fromBufferAttribute(i,I),f.fromBufferAttribute(i,F),d.fromBufferAttribute(r,B),g.fromBufferAttribute(r,I),_.fromBufferAttribute(r,F),m.sub(h),f.sub(h),g.sub(d),_.sub(d);let z=1/(g.x*_.y-_.x*g.y);isFinite(z)&&(u.copy(m).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(z),p.copy(f).multiplyScalar(g.x).addScaledVector(m,-_.x).multiplyScalar(z),o[B].add(u),o[I].add(u),o[F].add(u),l[B].add(p),l[I].add(p),l[F].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let B=0,I=w.length;B<I;++B){let F=w[B],z=F.start,O=F.count;for(let C=z,H=z+O;C<H;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let M=new N,A=new N,T=new N,x=new N;function S(B){T.fromBufferAttribute(s,B),x.copy(T);let I=o[B];M.copy(I),M.sub(T.multiplyScalar(T.dot(I))).normalize(),A.crossVectors(x,I);let z=A.dot(l[B])<0?-1:1;a.setXYZW(B,M.x,M.y,M.z,z)}for(let B=0,I=i.count;B<I;++B)c[B]&&S(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,m=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),u=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,u),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,u),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,m=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,u=l.length;_<u;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Hn(f,h,m)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,f=c.length;m<f;m++){let d=c[m];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],m=r[c];for(let f=0,d=m.length;f<d;f++)h.push(m[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hc=new N,lm=new N,cm=new Oe,on=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=hc.subVectors(i,t).cross(lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cm.getNormalMatrix(e),s=this.coplanarPoint(hc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hm=0,ii=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=ar,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Cc,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new on().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yi=new N,uc=new N,Ua=new N,Fa=new N,Si=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){uc.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),Fa.copy(this.origin).sub(uc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ua),o=Fa.dot(this.direction),l=-Fa.dot(Ua),c=Fa.lengthSq(),h=Math.abs(1-a*a),m,f,d,g;if(h>0)if(m=a*l-o,f=a*o-l,g=r*h,m>=0)if(f>=-g)if(f<=g){let _=1/h;m*=_,f*=_,d=m*(m+a*f+2*o)+f*(a*m+f+2*l)+c}else f=r,m=Math.max(0,-(a*f+o)),d=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(a*f+o)),d=-m*m+f*(f+2*l)+c;else f<=-g?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-l),r),d=-m*m+f*(f+2*l)+c):f<=g?(m=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-l),r),d=-m*m+f*(f+2*l)+c);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),d=-m*m+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(uc).addScaledVector(Ua,f),d}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-f.z)*m,l=(e.max.z-f.z)*m):(o=(e.max.z-f.z)*m,l=(e.min.z-f.z)*m),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,_=t.y-a.y,u=t.z-a.z,p=i.x-a.x,y=i.y-a.y,w=i.z-a.z,M=Math.abs(l),A=Math.abs(c),T=Math.abs(h),x,S,B,I,F,z,O,C,H,Y,W,se;if(M>=A&&M>=T?(B=l,z=m,H=g,se=p,l>=0?(x=c,S=h,I=f,F=d,O=_,C=u,Y=y,W=w):(x=h,S=c,I=d,F=f,O=u,C=_,Y=w,W=y)):A>=T?(B=c,z=f,H=_,se=y,c>=0?(x=h,S=l,I=d,F=m,O=u,C=g,Y=w,W=p):(x=l,S=h,I=m,F=d,O=g,C=u,Y=p,W=w)):(B=h,z=d,H=u,se=w,h>=0?(x=l,S=c,I=m,F=f,O=g,C=_,Y=p,W=y):(x=c,S=l,I=f,F=m,O=_,C=g,Y=y,W=p)),B===0)return null;let q=x/B,ee=S/B,ne=1/B,Ee=I-q*z,Fe=F-ee*z,Z=O-q*H,_e=C-ee*H,Se=Y-q*se,Ie=W-ee*se,ve=Se*_e-Ie*Z,Ge=Ee*Ie-Fe*Se,It=Z*Fe-_e*Ee;if(s){if(ve<0||Ge<0||It<0)return null}else if((ve<0||Ge<0||It<0)&&(ve>0||Ge>0||It>0))return null;let Ne=ve+Ge+It;if(Ne===0)return null;let ut=ne*(ve*z+Ge*H+It*se);return(Ne>0?ut<0:ut>0)?null:this.at(ut/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vu=new ht,ds=new Si,Oa=new ni,bu=new N,Ba=new N,ka=new N,za=new N,dc=new N,Ga=new N,Mu=new N,Va=new N,re=class extends At{constructor(e=new Yt,t=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],m=r[l];h!==0&&(dc.fromBufferAttribute(m,e),a?Ga.addScaledVector(dc,h):Ga.addScaledVector(dc.sub(t),h))}t.add(Ga)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(Oa.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Oa,bu)===null||ds.origin.distanceToSquared(bu)>(e.far-e.near)**2))&&(vu.copy(r).invert(),ds.copy(e.ray).applyMatrix4(vu),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let u=f[g],p=a[u.materialIndex],y=Math.max(u.start,d.start),w=Math.min(o.count,Math.min(u.start+u.count,d.start+d.count));for(let M=y,A=w;M<A;M+=3){let T=o.getX(M),x=o.getX(M+1),S=o.getX(M+2);s=Ha(this,p,e,i,c,h,m,T,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let u=g,p=_;u<p;u+=3){let y=o.getX(u),w=o.getX(u+1),M=o.getX(u+2);s=Ha(this,a,e,i,c,h,m,y,w,M),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let u=f[g],p=a[u.materialIndex],y=Math.max(u.start,d.start),w=Math.min(l.count,Math.min(u.start+u.count,d.start+d.count));for(let M=y,A=w;M<A;M+=3){let T=M,x=M+1,S=M+2;s=Ha(this,p,e,i,c,h,m,T,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let u=g,p=_;u<p;u+=3){let y=u,w=u+1,M=u+2;s=Ha(this,a,e,i,c,h,m,y,w,M),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function um(n,e,t,i,s,r,a,o){let l;if(e.side===un?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ji,o),l===null)return null;Va.copy(o),Va.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Va);return c<t.near||c>t.far?null:{distance:c,point:Va.clone(),object:n}}function Ha(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ba),n.getVertexPosition(l,ka),n.getVertexPosition(c,za);let h=um(n,e,t,i,Ba,ka,za,Mu);if(h){let m=new N;Hi.getBarycoord(Mu,Ba,ka,za,m),s&&(h.uv=Hi.getInterpolatedAttribute(s,o,l,c,m,new Ce)),r&&(h.uv1=Hi.getInterpolatedAttribute(r,o,l,c,m,new Ce)),a&&(h.normal=Hi.getInterpolatedAttribute(a,o,l,c,m,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};Hi.getNormal(Ba,ka,za,f.normal),h.face=f,h.barycoord=m}return h}var Vr=class extends hn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=$t,h=$t,m,f){super(null,a,o,l,c,h,s,r,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends Hn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vs=new ht,Su=new ht,Wa=[],wu=new ti,dm=new ht,Ar=new re,Cr=new ni,ps=class extends re{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,dm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vs),wu.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(wu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vs),Cr.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(i),e.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Su.multiplyMatrices(i,Vs),Ar.matrixWorld=Su,Ar.raycast(e,Wa);for(let a=0,o=Wa.length;a<o;a++){let l=Wa[a];l.instanceId=r,l.object=this,t.push(l)}Wa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,zo,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fs=new ni,fm=new Ce(.5,.5),Xa=new N,Wi=class{constructor(e=new on,t=new on,i=new on,s=new on,r=new on,a=new on){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=In,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],f=r[6],d=r[7],g=r[8],_=r[9],u=r[10],p=r[11],y=r[12],w=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,p-g,A-y).normalize(),s[1].setComponents(c+a,d+h,p+g,A+y).normalize(),s[2].setComponents(c+o,d+m,p+_,A+w).normalize(),s[3].setComponents(c-o,d-m,p-_,A-w).normalize(),i)s[4].setComponents(l,f,u,M).normalize(),s[5].setComponents(c-l,d-f,p-u,A-M).normalize();else if(s[4].setComponents(c-l,d-f,p-u,A-M).normalize(),t===In)s[5].setComponents(c+l,d+f,p+u,A+M).normalize();else if(t===Ys)s[5].setComponents(l,f,u,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=fm.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Xa.x=s.normal.x>0?e.max.x:e.min.x,Xa.y=s.normal.y>0?e.max.y:e.min.y,Xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tu=new ht,mo=class n{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Wi),i[s].setFromProjectionMatrix(Tu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Wi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var er=class extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},go=new N,_o=new N,Eu=new ht,Rr=new Si,qa=new ni,fc=new N,Au=new N,Wr=class extends At{constructor(e=new Yt,t=new er){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)go.fromBufferAttribute(t,s-1),_o.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=go.distanceTo(_o);e.setAttribute("lineDistance",new ot(i,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;Eu.copy(s).invert(),Rr.copy(e.ray).applyMatrix4(Eu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=d,u=g-1;_<u;_+=c){let p=h.getX(_),y=h.getX(_+1),w=$a(this,e,Rr,l,p,y,_);w&&t.push(w)}if(this.isLineLoop){let _=h.getX(g-1),u=h.getX(d),p=$a(this,e,Rr,l,_,u,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=d,u=g-1;_<u;_+=c){let p=$a(this,e,Rr,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=$a(this,e,Rr,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $a(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(go.fromBufferAttribute(o,s),_o.fromBufferAttribute(o,r),t.distanceSqToSegment(go,_o,fc,Au)>i)return;fc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(fc);if(!(c<e.near||c>e.far))return{distance:c,point:Au.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var tr=class extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cu=new ht,yc=new Si,Ya=new ni,Za=new N,Xr=class extends At{constructor(e=new Yt,t=new tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,e.ray.intersectsSphere(Ya)===!1)return;Cu.copy(s).invert(),yc.copy(e.ray).applyMatrix4(Cu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,m=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,_=d;g<_;g++){let u=c.getX(g);Za.fromBufferAttribute(m,u),Ru(Za,u,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(m.count,a.start+a.count);for(let g=f,_=d;g<_;g++)Za.fromBufferAttribute(m,g),Ru(Za,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ru(n,e,t,i,s,r,a){let o=yc.distanceSqToPoint(n);if(o<t){let l=new N;yc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qr=class extends hn{constructor(e=[],t=ys,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ms=class extends hn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends hn{constructor(e,t,i=qn,s,r,a,o=$t,l=$t,c,h=bi,m=1){if(h!==bi&&h!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:m};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$r=class extends wi{constructor(e,t=qn,i=ys,s,r,a=$t,o=$t,l,c=bi){let h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yr=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},et=class n extends Yt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(m,2));function g(_,u,p,y,w,M,A,T,x,S,B){let I=M/x,F=A/S,z=M/2,O=A/2,C=T/2,H=x+1,Y=S+1,W=0,se=0,q=new N;for(let ee=0;ee<Y;ee++){let ne=ee*F-O;for(let Ee=0;Ee<H;Ee++){let Fe=Ee*I-z;q[_]=Fe*y,q[u]=ne*w,q[p]=C,c.push(q.x,q.y,q.z),q[_]=0,q[u]=0,q[p]=T>0?1:-1,h.push(q.x,q.y,q.z),m.push(Ee/x),m.push(1-ee/S),W+=1}}for(let ee=0;ee<S;ee++)for(let ne=0;ne<x;ne++){let Ee=f+ne+H*ee,Fe=f+ne+H*(ee+1),Z=f+(ne+1)+H*(ee+1),_e=f+(ne+1)+H*ee;l.push(Ee,Fe,_e),l.push(Fe,Z,_e),se+=6}o.addGroup(d,se,B),d+=se,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mt=class n extends Yt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],f=[],d=[],g=0,_=[],u=i/2,p=0;y(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function y(){let M=new N,A=new N,T=0,x=(t-e)/i;for(let S=0;S<=r;S++){let B=[],I=S/r,F=I*(t-e)+e;for(let z=0;z<=s;z++){let O=z/s,C=O*l+o,H=Math.sin(C),Y=Math.cos(C);A.x=F*H,A.y=-I*i+u,A.z=F*Y,m.push(A.x,A.y,A.z),M.set(H,x,Y).normalize(),f.push(M.x,M.y,M.z),d.push(O,1-I),B.push(g++)}_.push(B)}for(let S=0;S<s;S++)for(let B=0;B<r;B++){let I=_[B][S],F=_[B+1][S],z=_[B+1][S+1],O=_[B][S+1];(e>0||B!==0)&&(h.push(I,F,O),T+=3),(t>0||B!==r-1)&&(h.push(F,z,O),T+=3)}c.addGroup(p,T,0),p+=T}function w(M){let A=g,T=new Ce,x=new N,S=0,B=M===!0?e:t,I=M===!0?1:-1;for(let z=1;z<=s;z++)m.push(0,u*I,0),f.push(0,I,0),d.push(.5,.5),g++;let F=g;for(let z=0;z<=s;z++){let C=z/s*l+o,H=Math.cos(C),Y=Math.sin(C);x.x=B*Y,x.y=u*I,x.z=B*H,m.push(x.x,x.y,x.z),f.push(0,I,0),T.x=H*.5+.5,T.y=Y*.5*I+.5,d.push(T.x,T.y),g++}for(let z=0;z<s;z++){let O=A+z,C=F+z;M===!0?h.push(C,C+1,O):h.push(C+1,C,O),S+=3}c.addGroup(p,S,M===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xi=class n extends Mt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Zr=class n extends Yt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Xe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,m=new N,f=new Ce,d=new N,g=new N,_=new N,u=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:u=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-u,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:u=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-u,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let y=0;y<=t;y++){let w=i+y*h*s,M=Math.sin(w),A=Math.cos(w);for(let T=0;T<=e.length-1;T++){m.x=e[T].x*M,m.y=e[T].y,m.z=e[T].x*A,a.push(m.x,m.y,m.z),f.x=y/t,f.y=T/(e.length-1),o.push(f.x,f.y);let x=l[3*T+0]*M,S=l[3*T+1],B=l[3*T+0]*A;c.push(x,S,B)}}for(let y=0;y<t;y++)for(let w=0;w<e.length-1;w++){let M=w+y*e.length,A=M,T=M+e.length,x=M+e.length+1,S=M+1;r.push(A,T,S),r.push(x,S,T)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var qi=class n extends Yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,m=e/o,f=t/l,d=[],g=[],_=[],u=[];for(let p=0;p<h;p++){let y=p*f-a;for(let w=0;w<c;w++){let M=w*m-r;g.push(M,-y,0),_.push(0,0,1),u.push(w/o),u.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let w=y+c*p,M=y+c*(p+1),A=y+1+c*(p+1),T=y+1+c*p;d.push(w,M,T),d.push(M,A,T)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Mn=class n extends Yt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],m=e,f=(t-e)/s,d=new N,g=new Ce;for(let _=0;_<=s;_++){for(let u=0;u<=i;u++){let p=r+u/i*a;d.x=m*Math.cos(p),d.y=m*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}m+=f}for(let _=0;_<s;_++){let u=_*(i+1);for(let p=0;p<i;p++){let y=p+u,w=y,M=y+i+1,A=y+i+2,T=y+1;o.push(w,M,T),o.push(M,A,T)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ft=class n extends Yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],m=new N,f=new N,d=[],g=[],_=[],u=[];for(let p=0;p<=i;p++){let y=[],w=p/i,M=a+w*o,A=e*Math.cos(M),T=Math.sqrt(e*e-A*A),x=0;p===0&&a===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let B=S/t,I=s+B*r;m.x=-T*Math.cos(I),m.y=A,m.z=T*Math.sin(I),g.push(m.x,m.y,m.z),f.copy(m).normalize(),_.push(f.x,f.y,f.z),u.push(B+x,1-w),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let w=h[p][y+1],M=h[p][y],A=h[p+1][y],T=h[p+1][y+1];(p!==0||a>0)&&d.push(w,M,T),(p!==i-1||l<Math.PI)&&d.push(M,A,T)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ti=class n extends Yt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],m=[],f=new N,d=new N,g=new N;for(let _=0;_<=i;_++){let u=a+_/i*o;for(let p=0;p<=s;p++){let y=p/s*r;d.x=(e+t*Math.cos(u))*Math.cos(y),d.y=(e+t*Math.cos(u))*Math.sin(y),d.z=t*Math.sin(u),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),m.push(p/s),m.push(_/i)}}for(let _=1;_<=i;_++)for(let u=1;u<=s;u++){let p=(s+1)*_+u-1,y=(s+1)*(_-1)+u-1,w=(s+1)*(_-1)+u,M=(s+1)*_+u;l.push(p,y,M),l.push(y,w,M)}this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Pu(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Pu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function rn(n){let e={};for(let t=0;t<n.length;t++){let i=bs(n[t]);for(let s in i)e[s]=i[s]}return e}function Pu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function pm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Td={clone:bs,merge:rn},mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xo=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xn=class extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var yo=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ja(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var $i=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bo=class extends $i{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _c:r=e,o=2*t-i;break;case xc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:a=e,l=2*i-t;break;case xc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),_=g*g,u=_*g,p=-f*u+2*f*_-f*g,y=(1+f)*u+(-1.5-2*f)*_+(-.5+f)*g+1,w=(-1-d)*u+(1.5+d)*_+.5*g,M=d*u-d*_;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+y*a[c+A]+w*a[l+A]+M*a[m+A];return r}},Mo=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),m=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*m+a[l+f]*h;return r}},So=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wo=class extends $i{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let g=(i-t)/(s-t),_=1-g;for(let u=0;u!==o;++u)r[u]=a[c+u]*_+a[l+u]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let _=a[c+g],u=a[l+g],p=d*f+g*2,y=m[p],w=m[p+1],M=e*f+g*2,A=h[M],T=h[M+1],x=xm(i,t,y,A,s);r[g]=Ed(x,_,w,T,u)}return r}};function Ed(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function _m(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function xm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Ed(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=_m(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Sn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hs(t,this.TimeBufferType),this.values=Hs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Hs(e.times,Array),values:Hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ja(e.settings)&&(i.settings={inTangents:Hs(e.settings.inTangents,Array),outTangents:Hs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case ho:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth;break;case mc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return De("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return Qa;case this.InterpolantFactoryMethodBezier:return mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ja(this.settings)&&(Iu(this.settings.inTangents,e),Iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ja(this.settings)&&(Lu(this.settings.inTangents,e),Lu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Dp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*i,f=m-i,d=m+i;for(let g=0;g!==i;++g){let _=t[m+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[m+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Iu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Lu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=ho;var Yi=class extends Sn{constructor(e,t,i){super(e,t,i)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Dr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};To.prototype.ValueTypeName="color";var Eo=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};Eo.prototype.ValueTypeName="number";var Ao=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Jr=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Sn{constructor(e,t,i){super(e,t,i)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Dr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};Co.prototype.ValueTypeName="vector";var Ro=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,f=c.length;m<f;m+=2){let d=c[m],g=c[m+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ad=new Ro,Po=class{constructor(e){this.manager=e!==void 0?e:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Po.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Kr=class extends nr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pc=new ht,Du=new N,Nu=new N,Io=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Du.setFromMatrixPosition(e.matrixWorld),t.position.copy(Du),Nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(pc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ys||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ka=new N,ja=new vn,Qn=new N,jr=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ka,ja,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ka,ja,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new N,Uu=new Ce,Fu=new Ce,ln=class extends jr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Uu,Fu),t.subVectors(Fu,Uu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qr=class extends jr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vc=class extends Io{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new vc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ta=class extends nr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ws=-90,Xs=1,ir=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Ws,Xs,e,t);s.layers=this.layers,this.add(s);let r=new ln(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let a=new ln(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let o=new ln(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let l=new ln(Ws,Xs,e,t);l.layers=this.layers,this.add(l);let c=new ln(Ws,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===In)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(m,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Lo=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Qc="\\[\\]\\.:\\/",ym=new RegExp("["+Qc+"]","g"),eh="[^"+Qc+"]",vm="[^"+Qc.replace("\\.","")+"]",bm=/((?:WC+[\/:])*)/.source.replace("WC",eh),Mm=/(WCOD+)?/.source.replace("WCOD",vm),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),Tm=new RegExp("^"+bm+Mm+Sm+wm+"$"),Em=["material","materials","bones","map"],bc=class{constructor(e,t,i){let s=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ym,"")}static parseTrackName(e){let t=Tm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Em.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=bc;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dv=new Float32Array(1);var Ou=new ht,na=class{constructor(e,t,i=0,s=1/0){this.ray=new Si(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ou.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ou),this}intersectObject(e,t=!0,i=[]){return Mc(e,this,i,t),i.sort(Bu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Mc(e[s],this,i,t);return i.sort(Bu),i}};function Bu(n,e){return n.distance-e.distance}function Mc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Mc(r[a],e,t,!0)}}var sr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Xe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ah=class ah{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};ah.prototype.isMatrix2=!0;var Sc=ah;var ia=class extends Wn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function th(n,e,t,i){let s=Am(i);switch(t){case Vc:return n*e;case zo:return n*e/s.components*s.byteLength;case Go:return n*e/s.components*s.byteLength;case Qi:return n*e*2/s.components*s.byteLength;case Vo:return n*e*2/s.components*s.byteLength;case Hc:return n*e*3/s.components*s.byteLength;case Yn:return n*e*4/s.components*s.byteLength;case Ho:return n*e*4/s.components*s.byteLength;case ra:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oa:case la:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xo:case $o:return Math.max(n,16)*Math.max(e,8)/4;case Wo:case qo:return Math.max(n,8)*Math.max(e,8)/2;case Yo:case Zo:case Ko:case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jo:case ca:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pl:case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _l:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ha:case yl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Am(n){switch(n){case pn:case Bc:return{byteLength:1,components:1};case lr:case kc:case $n:return{byteLength:2,components:1};case Bo:case ko:return{byteLength:2,components:4};case qn:case Oo:case Ln:return{byteLength:4,components:1};case zc:case Gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Zd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Rm(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,m=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function i(o,l,c){let h=l.array,m=l.updateRanges;if(n.bindBuffer(c,o),m.length===0)n.bufferSubData(c,0,h);else{m.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<m.length;d++){let g=m[f],_=m[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,m[f]=_)}m.length=f+1;for(let d=0,g=m.length;d<g;d++){let _=m[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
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
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bm=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qm=`#define PI 3.141592653589793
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
} // validated`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,Ag=`uniform sampler2D dfgLUT;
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
}`,Cg=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform float backgroundBlurriness;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,O0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,V0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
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
}`,$0=`#define MATCAP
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
}`,Y0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,K0=`#define PHONG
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
}`,j0=`#define PHONG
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
}`,Q0=`#define STANDARD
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
}`,e_=`#define STANDARD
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
}`,t_=`#define TOON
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
}`,n_=`#define TOON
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
}`,i_=`uniform float size;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,a_=`uniform vec3 color;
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
}`,o_=`uniform float rotation;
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
}`,l_=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Pm,alphahash_pars_fragment:Im,alphamap_fragment:Lm,alphamap_pars_fragment:Dm,alphatest_fragment:Nm,alphatest_pars_fragment:Um,aomap_fragment:Fm,aomap_pars_fragment:Om,batching_pars_vertex:Bm,batching_vertex:km,begin_vertex:zm,beginnormal_vertex:Gm,bsdfs:Vm,iridescence_fragment:Hm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:Xm,clipping_planes_pars_fragment:qm,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:Km,color_vertex:jm,common:Qm,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:ag,envmap_fragment:og,envmap_common_pars_fragment:lg,envmap_pars_fragment:cg,envmap_pars_vertex:hg,envmap_physical_pars_fragment:bg,envmap_vertex:ug,fog_vertex:dg,fog_pars_vertex:fg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:_g,lights_lambert_fragment:xg,lights_lambert_pars_fragment:yg,lights_pars_begin:vg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Sg,lights_phong_fragment:wg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Eg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Cg,lights_fragment_maps:Rg,lights_fragment_end:Pg,lightprobes_pars_fragment:Ig,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:Ug,map_fragment:Fg,map_pars_fragment:Og,map_particle_fragment:Bg,map_particle_pars_fragment:kg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Vg,morphcolor_vertex:Hg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:qg,normal_fragment_begin:$g,normal_fragment_maps:Yg,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:Kg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:t0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:a0,dithering_fragment:o0,dithering_pars_fragment:l0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:d0,shadowmap_vertex:f0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:_0,skinnormal_vertex:x0,specularmap_fragment:y0,specularmap_pars_fragment:v0,tonemapping_fragment:b0,tonemapping_pars_fragment:M0,transmission_fragment:S0,transmission_pars_fragment:w0,uv_pars_fragment:T0,uv_pars_vertex:E0,uv_vertex:A0,worldpos_vertex:C0,background_vert:R0,background_frag:P0,backgroundCube_vert:I0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:N0,depth_vert:U0,depth_frag:F0,distance_vert:O0,distance_frag:B0,equirect_vert:k0,equirect_frag:z0,linedashed_vert:G0,linedashed_frag:V0,meshbasic_vert:H0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:q0,meshmatcap_vert:$0,meshmatcap_frag:Y0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:K0,meshphong_frag:j0,meshphysical_vert:Q0,meshphysical_frag:e_,meshtoon_vert:t_,meshtoon_frag:n_,points_vert:i_,points_frag:s_,shadow_vert:r_,shadow_frag:a_,sprite_vert:o_,sprite_frag:l_},ye={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},li={basic:{uniforms:rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:rn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:rn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ze(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:rn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:rn([ye.points,ye.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:rn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:rn([ye.common,ye.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:rn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:rn([ye.sprite,ye.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:rn([ye.common,ye.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:rn([ye.lights,ye.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};li.physical={uniforms:rn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var bl={r:0,b:0,g:0},c_=new ht,Jd=new Oe;Jd.set(-1,0,0,0,1,0,0,0,1);function h_(n,e,t,i,s,r){let a=new ze(0),o=s===!0?0:1,l,c,h=null,m=0,f=null;function d(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let M=y.backgroundBlurriness>0;w=e.get(w,M)}return w}function g(y){let w=!1,M=d(y);M===null?u(a,o):M&&M.isColor&&(u(M,1),w=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,w){let M=d(w);M&&M.isCubeTexture?(c===void 0&&(c=new re(new et(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:bs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(c_.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jd),c.material.toneMapped=je.getTransfer(M.colorSpace)!==ct,(h!==M||m!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,m=M.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new re(new qi(2,2),new si({name:"BackgroundMaterial",uniforms:bs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=je.getTransfer(M.colorSpace)!==ct,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||m!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,m=M.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function u(y,w){y.getRGB(bl,jc(n)),t.buffers.color.setClear(bl.r,bl.g,bl.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),o=w,u(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,u(a,o)},render:g,addToRenderList:_,dispose:p}}function u_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(F,z,O,C,H){let Y=!1,W=m(F,C,O,z);r!==W&&(r=W,c(r.object)),Y=d(F,C,O,H),Y&&g(F,C,O,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(F,z,O,C),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function m(F,z,O,C){let H=C.wireframe===!0,Y=i[z.id];Y===void 0&&(Y={},i[z.id]=Y);let W=F.isInstancedMesh===!0?F.id:0,se=Y[W];se===void 0&&(se={},Y[W]=se);let q=se[O.id];q===void 0&&(q={},se[O.id]=q);let ee=q[H];return ee===void 0&&(ee=f(l()),q[H]=ee),ee}function f(F){let z=[],O=[],C=[];for(let H=0;H<t;H++)z[H]=0,O[H]=0,C[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:O,attributeDivisors:C,object:F,attributes:{},index:null}}function d(F,z,O,C){let H=r.attributes,Y=z.attributes,W=0,se=O.getAttributes();for(let q in se)if(se[q].location>=0){let ne=H[q],Ee=Y[q];if(Ee===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(Ee=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(Ee=F.instanceColor)),ne===void 0||ne.attribute!==Ee||Ee&&ne.data!==Ee.data)return!0;W++}return r.attributesNum!==W||r.index!==C}function g(F,z,O,C){let H={},Y=z.attributes,W=0,se=O.getAttributes();for(let q in se)if(se[q].location>=0){let ne=Y[q];ne===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor));let Ee={};Ee.attribute=ne,ne&&ne.data&&(Ee.data=ne.data),H[q]=Ee,W++}r.attributes=H,r.attributesNum=W,r.index=C}function _(){let F=r.newAttributes;for(let z=0,O=F.length;z<O;z++)F[z]=0}function u(F){p(F,0)}function p(F,z){let O=r.newAttributes,C=r.enabledAttributes,H=r.attributeDivisors;O[F]=1,C[F]===0&&(n.enableVertexAttribArray(F),C[F]=1),H[F]!==z&&(n.vertexAttribDivisor(F,z),H[F]=z)}function y(){let F=r.newAttributes,z=r.enabledAttributes;for(let O=0,C=z.length;O<C;O++)z[O]!==F[O]&&(n.disableVertexAttribArray(O),z[O]=0)}function w(F,z,O,C,H,Y,W){W===!0?n.vertexAttribIPointer(F,z,O,H,Y):n.vertexAttribPointer(F,z,O,C,H,Y)}function M(F,z,O,C){_();let H=C.attributes,Y=O.getAttributes(),W=z.defaultAttributeValues;for(let se in Y){let q=Y[se];if(q.location>=0){let ee=H[se];if(ee===void 0&&(se==="instanceMatrix"&&F.instanceMatrix&&(ee=F.instanceMatrix),se==="instanceColor"&&F.instanceColor&&(ee=F.instanceColor)),ee!==void 0){let ne=ee.normalized,Ee=ee.itemSize,Fe=e.get(ee);if(Fe===void 0)continue;let Z=Fe.buffer,_e=Fe.type,Se=Fe.bytesPerElement,Ie=_e===n.INT||_e===n.UNSIGNED_INT||ee.gpuType===Oo;if(ee.isInterleavedBufferAttribute){let ve=ee.data,Ge=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,It=ee.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ne=0;Ne<q.locationSize;Ne++)p(q.location+Ne,ve.meshPerAttribute);F.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ne=0;Ne<q.locationSize;Ne++)u(q.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ne=0;Ne<q.locationSize;Ne++)w(q.location+Ne,Ee/q.locationSize,_e,ne,Ge*Se,(It+Ee/q.locationSize*Ne)*Se,Ie)}else{if(ee.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)p(q.location+ve,ee.meshPerAttribute);F.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ve=0;ve<q.locationSize;ve++)u(q.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ve=0;ve<q.locationSize;ve++)w(q.location+ve,Ee/q.locationSize,_e,ne,Ee*Se,Ee/q.locationSize*ve*Se,Ie)}}else if(W!==void 0){let ne=W[se];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(q.location,ne);break;case 3:n.vertexAttrib3fv(q.location,ne);break;case 4:n.vertexAttrib4fv(q.location,ne);break;default:n.vertexAttrib1fv(q.location,ne)}}}}y()}function A(){B();for(let F in i){let z=i[F];for(let O in z){let C=z[O];for(let H in C){let Y=C[H];for(let W in Y)h(Y[W].object),delete Y[W];delete C[H]}}delete i[F]}}function T(F){if(i[F.id]===void 0)return;let z=i[F.id];for(let O in z){let C=z[O];for(let H in C){let Y=C[H];for(let W in Y)h(Y[W].object),delete Y[W];delete C[H]}}delete i[F.id]}function x(F){for(let z in i){let O=i[z];for(let C in O){let H=O[C];if(H[F.id]===void 0)continue;let Y=H[F.id];for(let W in Y)h(Y[W].object),delete Y[W];delete H[F.id]}}}function S(F){for(let z in i){let O=i[z],C=F.isInstancedMesh===!0?F.id:0,H=O[C];if(H!==void 0){for(let Y in H){let W=H[Y];for(let se in W)h(W[se].object),delete W[se];delete H[Y]}delete O[C],Object.keys(O).length===0&&delete i[z]}}}function B(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:u,disableUnusedAttributes:y}}function d_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function f_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Yn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==pn&&x!==Ln&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(De("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:T}}function p_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new on,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let d=m.length!==0||f||i!==0||s;return s=f,i=m.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){t=h(m,f,0)},this.setState=function(m,f,d){let g=m.clippingPlanes,_=m.clipIntersection,u=m.clipShadows,p=n.get(m);if(!s||g===null||g.length===0||r&&!u)r?h(null):c();else{let y=r?0:i,w=y*4,M=p.clippingState||null;l.value=M,M=h(g,f,w,d);for(let A=0;A!==w;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(m,f,d,g){let _=m!==null?m.length:0,u=null;if(_!==0){if(u=l.value,g!==!0||u===null){let p=d+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(u===null||u.length<p)&&(u=new Float32Array(p));for(let w=0,M=d;w!==_;++w,M+=4)a.copy(m[w]).applyMatrix4(y,o),a.normal.toArray(u,M),u[M+3]=a.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,u}}var fa=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new et(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:_s});r.uniforms.tEquirect.value=t;let a=new re(s,r),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=cn),new ir(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Cd=256,m_=3,g_=20,Kd=256,jd=16,__=3,x_=new N,y_=new ze,Sl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ir(1,10,null),this._boxMesh=new re(new et(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=x_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(y_));let u=new ir(i,s,h);return u.position.copy(o),u.update(l,e),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cd,Jc(e))}_fromTexture(e,t){e.mapping===ys||e.mapping===or?this._setSize(e.image.length===0?Cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Rd(e,!1,!1),i=Math.log2(e)-m_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ys||e.mapping===or?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=v_(),this._integrationMaterial=b_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-__)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Kd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=M_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Rd(n,e,t){return new fa(n,{minFilter:Ei,generateMipmaps:e,type:$n,colorSpace:Nr,depthBuffer:t})}function pa(n,e,t){return new si({name:n,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:un,blending:_s,depthTest:!1,depthWrite:!1})}function v_(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kd}u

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
	`)}function b_(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jd}},`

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
	`)}function M_(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g_}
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
	`)}function Pd(){return pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Id(){return pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function S_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===No||d===Uo)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new fa(g.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===No||d===Uo,_=d===ys||d===or;if(g||_){let u=t.get(f),p=u!==void 0?u.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Sl(n)),u=g?i.fromEquirectangular(f,u):i.fromCubemap(f,u),u.texture.pmremVersion=f.pmremVersion,t.set(f,u),u.texture;if(u!==void 0)return u.texture;{let y=f.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Sl(n)),u=g?i.fromEquirectangular(f):i.fromCubemap(f),u.texture.pmremVersion=f.pmremVersion,t.set(f,u),f.addEventListener("dispose",h),u.texture):null}}}return f}function o(f,d){return d===No?f.mapping=ys:d===Uo&&(f.mapping=or),f}function l(f){let d=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function w_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Pr("WebGLRenderer: "+i+" extension not supported."),s}}}function T_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let u in g.attributes)e.remove(g.attributes[u]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let u in _)e.update(_[u],n.ARRAY_BUFFER)}function m(g){let _=g.index,u=g.attributes.position,p=0;if(u===void 0)return;let y=_!==null?_.array.length:u.array.length/3-1,w=u.count>=65535?Gr:zr,M=new w(Math.ceil(y/3)*6,1),A=M.array;if(_!==null){let x=_.array;p=_.version;for(let S=0,B=0;S<y;S+=3){let I=x[S+0],F=x[S+1],z=x[S+2];A[B++]=I,A[B++]=F,A[B++]=F,A[B++]=z,A[B++]=z,A[B++]=I}}else{p=u.version;for(let x=0,S=0;x<y;x+=3){let B=x+0,I=x+1,F=x+2;A[S++]=B,A[S++]=I,A[S++]=I,A[S++]=F,A[S++]=F,A[S++]=B}}M.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,M)}function f(g){let _=r.get(g);if(_){let u=g.index;u!==null&&_.version<u.version&&m(g)}else m(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function E_(n,e,t){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,f){n.drawElements(i,f,r,m*a),t.update(f,i,1)}function c(m,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,m*a,d),t.update(f,i,d))}function h(m,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,m,0,d);let _=0;for(let u=0;u<d;u++)_+=f[u];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function A_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function C_(n,e,t){let i=new WeakMap,s=new bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==m){let B=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let M=o.attributes.position.count*w,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*A*4*m),x=new Or(T,M,A,m);x.type=Ln,x.needsUpdate=!0;let S=w*4;for(let I=0;I<m;I++){let F=u[I],z=p[I],O=y[I],C=M*A*4*I;for(let H=0;H<F.count;H++){let Y=H*S;d===!0&&(s.fromBufferAttribute(F,H),T[C+Y+0]=s.x,T[C+Y+1]=s.y,T[C+Y+2]=s.z,T[C+Y+3]=0),g===!0&&(s.fromBufferAttribute(z,H),T[C+Y+4]=s.x,T[C+Y+5]=s.y,T[C+Y+6]=s.z,T[C+Y+7]=0),_===!0&&(s.fromBufferAttribute(O,H),T[C+Y+8]=s.x,T[C+Y+9]=s.y,T[C+Y+10]=s.z,T[C+Y+11]=O.itemSize===4?s.w:1)}}f={count:m,texture:x,size:new Ce(M,A)},i.set(o,f),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function R_(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,f=e.get(c,m);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var P_={[Pc]:"LINEAR_TONE_MAPPING",[Ic]:"REINHARD_TONE_MAPPING",[Lc]:"CINEON_TONE_MAPPING",[Dc]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Nc]:"CUSTOM_TONE_MAPPING"};function I_(n,e,t,i,s,r){let a=new bn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Yt;h.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ot([0,2,0,0,2,0],2));let m=new xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new re(h,m),d=new Qr(-1,1,1,-1,0,1),g=null,_=null,u=!1,p,y=null,w=[],M=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),l!==null&&l.setSize(A,T);for(let x=0;x<w.length;x++){let S=w[x];S.setSize&&S.setSize(A,T)}},this.setEffects=function(A){w=A,M=w.length>0&&w[0].isRenderPass===!0;let T=a.width,x=a.height;w.length>0&&o===null&&(o=new bn(T,x,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new bn(T,x,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(B=>B.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new wi(T,x),r===!0&&(c.format=Ai,c.type=vs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let B=0;B<w.length;B++){let I=w[B];I.setSize&&I.setSize(T,x),S&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(A,T){if(u||A.toneMapping===ri&&w.length===0)return!1;if(y=T,T!==null){let x=T.width,S=T.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return M===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=ri,!0},this.hasRenderPass=function(){return M},this.end=function(A,T){A.toneMapping=p,u=!0;let x=a,S=o;for(let B=0;B<w.length;B++){let I=w[B];I.enabled!==!1&&(I.render(A,S,x,T),I.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(g!==A.outputColorSpace||_!==A.toneMapping){g=A.outputColorSpace,_=A.toneMapping,m.defines={},je.getTransfer(g)===ct&&(m.defines.SRGB_TRANSFER="");let B=P_[_];B&&(m.defines[B]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(y),A.render(f,d),y=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),m.dispose()}}var Qd=new hn,ef=new wi(1,1),tf=new $r(1),nf=new Or,sf=new po,rf=new qr,Ld=[],Dd=[],Nd=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function ur(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ld[s];if(r===void 0&&(r=new Float32Array(s),Ld[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Tl(n,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function L_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function F_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Fd.set(i),n.uniformMatrix2fv(this.addr,!1,Fd),Bt(t,i)}}function O_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Ud.set(i),n.uniformMatrix3fv(this.addr,!1,Ud),Bt(t,i)}}function B_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Nd.set(i),n.uniformMatrix4fv(this.addr,!1,Nd),Bt(t,i)}}function k_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function V_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function H_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function W_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function X_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function El(n){return n.version===0&&(n.compareFunction=qc,n.needsUpdate=!0),n}function $_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=El(ef):r=Qd,t.setTexture2D(e||r,s)}function Y_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||sf,s)}function Z_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=El(tf):r=rf,t.setTextureCube(e||r,s)}function J_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||nf,s)}function K_(n){switch(n){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return U_;case 35674:return F_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return k_;case 35667:case 35671:return z_;case 35668:case 35672:return G_;case 35669:case 35673:return V_;case 5125:return H_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}function j_(n,e){n.uniform1fv(this.addr,e)}function Q_(n,e){let t=ur(e,this.size,2);n.uniform2fv(this.addr,t)}function ex(n,e){let t=ur(e,this.size,3);n.uniform3fv(this.addr,t)}function tx(n,e){let t=ur(e,this.size,4);n.uniform4fv(this.addr,t)}function nx(n,e){let t=ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ix(n,e){let t=ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sx(n,e){let t=ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rx(n,e){n.uniform1iv(this.addr,e)}function ax(n,e){n.uniform2iv(this.addr,e)}function ox(n,e){n.uniform3iv(this.addr,e)}function lx(n,e){n.uniform4iv(this.addr,e)}function cx(n,e){n.uniform1uiv(this.addr,e)}function hx(n,e){n.uniform2uiv(this.addr,e)}function ux(n,e){n.uniform3uiv(this.addr,e)}function dx(n,e){n.uniform4uiv(this.addr,e)}function fx(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=El(ef):a=Qd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function px(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sf,r[a])}function mx(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=El(tf):a=rf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function gx(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nf,r[a])}function _x(n){switch(n){case 5126:return j_;case 35664:return Q_;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=K_(t.type)}},hh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_x(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Od(n,e){n.seq.push(e),n.map[e.id]=e}function xx(n,e,t){let i=n.name,s=i.length;for(oh.lastIndex=0;;){let r=oh.exec(i),a=oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Od(t,c===void 0?new ch(o,n,e):new hh(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new uh(o),Od(t,m)),t=m}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);xx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Bd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var yx=37297,vx=0;function bx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var kd=new Oe;function Mx(n){je._getMatrix(kd,je.workingColorSpace,n);let e=`mat3( ${kd.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(n)){case Ur:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+bx(n.getShaderSource(e),o)}else return r}function Sx(n,e){let t=Mx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wx={[Pc]:"Linear",[Ic]:"Reinhard",[Lc]:"Cineon",[Dc]:"ACESFilmic",[Uc]:"AgX",[Fc]:"Neutral",[Nc]:"Custom"};function Tx(n,e){let t=wx[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ml=new N;function Ex(){je.getLuminanceCoefficients(Ml);let n=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function Cx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Rx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function da(n){return n!==""}function Gd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(n){return n.replace(Px,Ix)}function Ix(n,e){let t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dh(t)}var Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(n){return n.replace(Lx,Dx)}function Dx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Nx={[gs]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function Ux(n){return Nx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fx={[or]:"ENVMAP_MODE_REFRACTION"};function Ox(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Fx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bx={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function kx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Bx[n.combine]||"ENVMAP_BLENDING_NONE"}function zx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ux(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ox(t),m=kx(t),f=Ax(t),d=Cx(r),g=s.createProgram(),_,u,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(da).join(`
`),_.length>0&&(_+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(da).join(`
`),u.length>0&&(u+=`
`)):(_=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),u=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?We.tonemapping_pars_fragment:"",t.toneMapping!==ri?Tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Sx("linearToOutputTexel",t.outputColorSpace),Ex(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),a=dh(a),a=Gd(a,t),a=Vd(a,t),o=dh(o),o=Gd(o,t),o=Vd(o,t),a=Hd(a),o=Hd(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,u=["#define varying in",t.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=p+_+a,w=p+u+o,M=Bd(s,s.VERTEX_SHADER,y),A=Bd(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(I){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(A)||"",C=F.trim(),H=z.trim(),Y=O.trim(),W=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,A);else{let q=zd(s,M,"vertex"),ee=zd(s,A,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+q+`
`+ee)}else C!==""?De("WebGLProgram: Program Info Log:",C):(H===""||Y==="")&&(se=!1);se&&(I.diagnostics={runnable:W,programLog:C,vertexShader:{log:H,prefix:_},fragmentShader:{log:Y,prefix:u}})}s.deleteShader(M),s.deleteShader(A),x=new hr(s,g),S=Rx(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(g,yx)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var Gx=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ph(e),t.set(e,i)),i}},ph=class{constructor(e){this.id=Gx++,this.code=e,this.usedTimes=0}};function Vx(n){return n===Qi||n===ca||n===ha}function Hx(n,e,t,i,s,r){let a=new js,o=new fh,l=new Set,c=[],h=new Map,m=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,B,I,F,z){let O=I.fog,C=F.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||H,Y),se=f[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&De("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let ee=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ne=ee!==void 0?ee.length:0,Ee=0;C.morphAttributes.position!==void 0&&(Ee=1),C.morphAttributes.normal!==void 0&&(Ee=2),C.morphAttributes.color!==void 0&&(Ee=3);let Fe,Z,_e,Se;if(se){let xe=li[se];Fe=xe.vertexShader,Z=xe.fragmentShader}else{Fe=x.vertexShader,Z=x.fragmentShader;let xe=o.getVertexShaderStage(x),dt=o.getFragmentShaderStage(x);o.update(x,xe,dt),_e=xe.id,Se=dt.id}let Ie=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),Ge=F.isInstancedMesh===!0,It=F.isBatchedMesh===!0,Ne=!!x.map,ut=!!x.matcap,mt=!!W,Ze=mt&&W.isPMREMTexture===!0,Kt=!!x.aoMap,Ut=!!x.lightMap,fn=!!x.bumpMap&&x.wireframe===!1,St=!!x.normalMap,jn=!!x.displacementMap,Vt=!!x.emissiveMap,En=!!x.metalnessMap,An=!!x.roughnessMap,Cn=x.anisotropy>0,U=x.clearcoat>0,Rn=x.diffuseRoughness>0,yt=x.dispersion>0,vt=x.retroreflectivity>0,ge=x.iridescence>0,Ft=x.sheen>0,Le=x.transmission>0,Be=Cn&&!!x.anisotropyMap,E=U&&!!x.clearcoatMap,v=U&&!!x.clearcoatNormalMap,G=U&&!!x.clearcoatRoughnessMap,ae=Rn&&!!x.diffuseRoughnessMap,te=ge&&!!x.iridescenceMap,ce=ge&&!!x.iridescenceThicknessMap,pe=Ft&&!!x.sheenColorMap,K=Ft&&!!x.sheenRoughnessMap,j=!!x.specularMap,ue=!!x.specularColorMap,P=!!x.specularIntensityMap,Q=Le&&!!x.transmissionMap,J=Le&&!!x.thicknessMap,de=!!x.gradientMap,le=!!x.alphaMap,he=x.alphaTest>0,Re=!!x.alphaHash,He=!!x.extensions,oe=ri;x.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Pe=Ze?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ve={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:Fe,fragmentShader:Z,defines:x.defines,customVertexShaderID:_e,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:It,batchingColor:It&&F._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&F.instanceColor!==null,instancingMorph:Ge&&F.morphTexture!==null,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ne,matcap:ut,envMap:mt,envMapMode:mt&&W.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Pe.length-1:null,envMapSize:Ze?Pe[0].width:null,aoMap:Kt,lightMap:Ut,bumpMap:fn,normalMap:St,displacementMap:jn,emissiveMap:Vt,normalMapObjectSpace:St&&x.normalMapType===hd,normalMapTangentSpace:St&&x.normalMapType===vl,packedNormalMap:St&&x.normalMapType===vl&&Vx(x.normalMap.format),metalnessMap:En,roughnessMap:An,anisotropy:Cn,anisotropyMap:Be,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:Rn,diffuseRoughnessMap:ae,dispersion:yt,retroreflection:vt,iridescence:ge,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:Ft,sheenColorMap:pe,sheenRoughnessMap:K,specularMap:j,specularColorMap:ue,specularIntensityMap:P,transmission:Le,transmissionMap:Q,thicknessMap:J,gradientMap:de,opaque:x.transparent===!1&&x.blending===ar&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:he,alphaHash:Re,combine:x.combine,mapUv:Ne&&d(x.map.channel),aoMapUv:Kt&&d(x.aoMap.channel),lightMapUv:Ut&&d(x.lightMap.channel),bumpMapUv:fn&&d(x.bumpMap.channel),normalMapUv:St&&d(x.normalMap.channel),displacementMapUv:jn&&d(x.displacementMap.channel),emissiveMapUv:Vt&&d(x.emissiveMap.channel),metalnessMapUv:En&&d(x.metalnessMap.channel),roughnessMapUv:An&&d(x.roughnessMap.channel),anisotropyMapUv:Be&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:j&&d(x.specularMap.channel),specularColorMapUv:ue&&d(x.specularColorMap.channel),specularIntensityMapUv:P&&d(x.specularIntensityMap.channel),transmissionMapUv:Q&&d(x.transmissionMap.channel),thicknessMapUv:J&&d(x.thicknessMap.channel),alphaMapUv:le&&d(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(St||Cn),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!C.attributes.uv&&(Ne||le),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&St===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Ee,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:z.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ne&&x.map.isVideoTexture===!0&&je.getTransfer(x.map.colorSpace)===ct,decodeVideoTextureEmissive:Vt&&x.emissiveMap.isVideoTexture===!0&&je.getTransfer(x.emissiveMap.colorSpace)===ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Tt,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:He&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&x.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let B in x.defines)S.push(B),S.push(x.defines[B]);return x.isRawShaderMaterial===!1&&(u(S,x),p(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function u(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=f[x.type],B;if(S){let I=li[S];B=Td.clone(I.uniforms)}else B=x.uniforms;return B}function w(x,S){let B=h.get(S);return B!==void 0?++B.usedTimes:(B=new zx(n,S,x,s),c.push(B),h.set(S,B)),B}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:T}}function Wx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Xx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Xd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,_,u,p){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:u,group:p},n[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=g,y.materialVariant=a(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=u,y.group=p),e++,y}function l(f,d,g,_,u,p,y){y.reversedDepth===!0&&(u=-u);let w=o(f,d,g,_,u,p);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(f,d,g,_,u,p){let y=o(f,d,g,_,u,p);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||Xx),i.length>1&&i.sort(d||Xd),s.length>1&&s.sort(d||Xd)}function m(){for(let f=e,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function qx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new qd,n.set(i,[a])):s>=r.length?(a=new qd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function $x(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new ze};break;case"SpotLight":t={position:new N,direction:new N,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function Yx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Zx=0;function Jx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Kx(n){let e=new $x,t=Yx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new ht,a=new ht;function o(c){let h=0,m=0,f=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let d=0,g=0,_=0,u=0,p=0,y=0,w=0,M=0,A=0,T=0,x=0,S=0,B=0,I=0;c.sort(Jx);for(let z=0,O=c.length;z<O;z++){let C=c[z],H=C.color,Y=C.intensity,W=C.distance,se=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Qi?se=C.shadow.map.texture:se=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=H.r*Y,m+=H.g*Y,f+=H.b*Y;else if(C.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(C.sh.coefficients[q],Y);I++}else if(C.isSunLight){let q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ee=C.shadow,ne=t.get(C);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[g]=ne,i.sunShadowMap[g]=se;let Ee=ee.getViewportCount();for(let Fe=0;Fe<Ee;Fe++)i.sunShadowMatrix[_+Fe]=ee.getMatrix(Fe),i.sunShadowCascade[_+Fe]=ee._cascadeData[Fe];_+=Ee,g++}i.sun[d]=q,d++}else if(C.isDirectionalLight){let q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ee=C.shadow,ne=t.get(C);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,i.directionalShadow[u]=ne,i.directionalShadowMap[u]=se,i.directionalShadowMatrix[u]=C.shadow.matrix,A++}i.directional[u]=q,u++}else if(C.isSpotLight){let q=e.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(H).multiplyScalar(Y),q.distance=W,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,i.spot[y]=q;let ee=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,ee.updateMatrices(C),C.castShadow&&B++),i.spotLightMatrix[y]=ee.matrix,C.castShadow){let ne=t.get(C);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,i.spotShadow[y]=ne,i.spotShadowMap[y]=se,x++}y++}else if(C.isRectAreaLight){let q=e.get(C);q.color.copy(H).multiplyScalar(Y),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),i.rectArea[w]=q,w++}else if(C.isPointLight){let q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){let ee=C.shadow,ne=t.get(C);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,ne.shadowCameraNear=ee.camera.near,ne.shadowCameraFar=ee.camera.far,i.pointShadow[p]=ne,i.pointShadowMap[p]=se,i.pointShadowMatrix[p]=C.shadow.matrix,T++}i.point[p]=q,p++}else if(C.isHemisphereLight){let q=e.get(C);q.skyColor.copy(C.color).multiplyScalar(Y),q.groundColor.copy(C.groundColor).multiplyScalar(Y),i.hemi[M]=q,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=f;let F=i.hash;(F.sunLength!==d||F.directionalLength!==u||F.pointLength!==p||F.spotLength!==y||F.rectAreaLength!==w||F.hemiLength!==M||F.numSunShadows!==g||F.numDirectionalShadows!==A||F.numPointShadows!==T||F.numSpotShadows!==x||F.numSpotMaps!==S||F.numLightProbes!==I)&&(i.sun.length=d,i.directional.length=u,i.spot.length=y,i.rectArea.length=w,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-B,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=I,F.sunLength=d,F.directionalLength=u,F.pointLength=p,F.spotLength=y,F.rectAreaLength=w,F.hemiLength=M,F.numSunShadows=g,F.numDirectionalShadows=A,F.numPointShadows=T,F.numSpotShadows=x,F.numSpotMaps=S,F.numLightProbes=I,i.version=Zx++)}function l(c,h){let m=0,f=0,d=0,g=0,_=0,u=0,p=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let M=c[y];if(M.isSunLight){let A=i.sun[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),m++}else if(M.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),f++}else if(M.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let A=i.hemi[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),u++}}}return{setup:o,setupView:l,state:i}}function $d(n){let e=new Kx(n),t=[],i=[],s=[];function r(m){h.camera=m,t.length=0,i.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){i.push(m)}function l(){e.setup(t),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function c(m){e.setupView(t,m)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $d(n),e.set(s,[o])):r>=a.length?(o=new $d(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ey=`uniform sampler2D shadow_pass;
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
}`,ty=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],ny=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Yd=new ht,ua=new N,lh=new N;function iy(n,e,t){let i=new Wi,s=new Ce,r=new Ce,a=new bt,o=new yo,l=new vo,c={},h=t.maxTextureSize,m={[ji]:un,[un]:ji,[Tt]:Tt},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Qx,fragmentShader:ey}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Yt;g.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new re(g,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gs;let p=this.type;this.render=function(T,x,S){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||T.length===0)return;this.type===Gu&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gs);let B=n.getRenderTarget(),I=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),z=n.state;z.setBlending(_s),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=p!==this.type;O&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(H=>H.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,H=T.length;C<H;C++){let Y=T[C],W=Y.shadow;if(W===void 0){De("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let se=W.getFrameExtents();s.multiply(se),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,W.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===rr){if(Y.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new bn(s.x,s.y,{format:Qi,type:$n,minFilter:cn,magFilter:cn,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new wi(s.x,s.y,Ln),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=bi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=$t,W.map.depthTexture.magFilter=$t}else Y.isPointLight?(W.map=new fa(s.x),W.map.depthTexture=new $r(s.x,qn)):(W.map=new bn(s.x,s.y),W.map.depthTexture=new wi(s.x,s.y,qn)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=bi,this.type===gs?(W.map.depthTexture.compareFunction=q?Xc:Wc,W.map.depthTexture.minFilter=cn,W.map.depthTexture.magFilter=cn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=$t,W.map.depthTexture.magFilter=$t);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let ee=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,S);let ne=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let Ee=0;Ee<ee;Ee++){let Fe=W.getCamera(Ee);if(Y.isPointLight){let Z=W.camera,_e=W.matrix,Se=Y.distance||Z.far;Se!==Z.far&&(Z.far=Se,Z.updateProjectionMatrix()),ua.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(ua),lh.copy(Z.position),lh.add(ty[Ee]),Z.up.copy(ny[Ee]),Z.lookAt(lh),Z.updateMatrixWorld(),_e.makeTranslation(-ua.x,-ua.y,-ua.z),Yd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Yd,Z.coordinateSystem,Z.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(W.map),n.clear());let Z=W.getViewport(Ee);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),z.viewport(a)}i=W.getFrustum(Ee),M(x,S,Fe,Y,ne,this.type)}W.isPointLightShadow!==!0&&this.type===rr&&y(W,S),W.needsUpdate=!1}p=this.type,u.needsUpdate=!1,n.setRenderTarget(B,I,F)};function y(T,x){let S=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new bn(s.x,s.y,{format:Qi,type:$n}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,S,d,_,null)}function w(T,x,S,B){let I=null,F=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)I=F;else if(I=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=I.uuid,O=x.uuid,C=c[z];C===void 0&&(C={},c[z]=C);let H=C[O];H===void 0&&(H=I.clone(),C[O]=H,x.addEventListener("dispose",A)),I=H}if(I.visible=x.visible,I.wireframe=x.wireframe,B===rr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:m[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let z=n.properties.get(I);z.light=S}return I}function M(T,x,S,B,I,F){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===rr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let C=e.update(T),H=T.material;if(Array.isArray(H)){let Y=C.groups;for(let W=0,se=Y.length;W<se;W++){let q=Y[W],ee=H[q.materialIndex];if(ee&&ee.visible){let ne=w(T,ee,B,F);T.onBeforeShadow(n,T,x,S,C,ne,q),n.renderBufferDirect(S,null,C,ne,T,q),T.onAfterShadow(n,T,x,S,C,ne,q)}}}else if(H.visible){let Y=w(T,H,B,F);T.onBeforeShadow(n,T,x,S,C,Y,null),n.renderBufferDirect(S,null,C,Y,T,null),T.onAfterShadow(n,T,x,S,C,Y,null)}}let O=T.children;for(let C=0,H=O.length;C<H;C++)M(O[C],x,S,B,I,F)}function A(T){T.target.removeEventListener("dispose",A);for(let S in c){let B=c[S],I=T.target.uuid;I in B&&(B[I].dispose(),delete B[I])}}}function sy(n,e){function t(){let P=!1,Q=new bt,J=null,de=new bt(0,0,0,0);return{setMask:function(le){J!==le&&!P&&(n.colorMask(le,le,le,le),J=le)},setLocked:function(le){P=le},setClear:function(le,he,Re,He,oe){oe===!0&&(le*=He,he*=He,Re*=He),Q.set(le,he,Re,He),de.equals(Q)===!1&&(n.clearColor(le,he,Re,He),de.copy(Q))},reset:function(){P=!1,J=null,de.set(-1,0,0,0)}}}function i(){let P=!1,Q=!1,J=null,de=null,le=null;return{setReversed:function(he){if(Q!==he){let Re=e.get("EXT_clip_control");he?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),Q=he;let He=le;le=null,this.setClear(He)}},getReversed:function(){return Q},setTest:function(he){he?ve(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(he){J!==he&&!P&&(n.depthMask(he),J=he)},setFunc:function(he){if(Q&&(he=bd[he]),de!==he){switch(he){case to:n.depthFunc(n.NEVER);break;case no:n.depthFunc(n.ALWAYS);break;case io:n.depthFunc(n.LESS);break;case $s:n.depthFunc(n.LEQUAL);break;case so:n.depthFunc(n.EQUAL);break;case ro:n.depthFunc(n.GEQUAL);break;case ao:n.depthFunc(n.GREATER);break;case oo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=he}},setLocked:function(he){P=he},setClear:function(he){le!==he&&(le=he,Q&&(he=1-he),n.clearDepth(he))},reset:function(){P=!1,J=null,de=null,le=null,Q=!1}}}function s(){let P=!1,Q=null,J=null,de=null,le=null,he=null,Re=null,He=null,oe=null;return{setTest:function(Pe){P||(Pe?ve(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(Pe){Q!==Pe&&!P&&(n.stencilMask(Pe),Q=Pe)},setFunc:function(Pe,Ve,xe){(J!==Pe||de!==Ve||le!==xe)&&(n.stencilFunc(Pe,Ve,xe),J=Pe,de=Ve,le=xe)},setOp:function(Pe,Ve,xe){(he!==Pe||Re!==Ve||He!==xe)&&(n.stencilOp(Pe,Ve,xe),he=Pe,Re=Ve,He=xe)},setLocked:function(Pe){P=Pe},setClear:function(Pe){oe!==Pe&&(n.clearStencil(Pe),oe=Pe)},reset:function(){P=!1,Q=null,J=null,de=null,le=null,he=null,Re=null,He=null,oe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},m={},f={},d=new WeakMap,g=[],_=null,u=!1,p=null,y=null,w=null,M=null,A=null,T=null,x=null,S=new ze(0,0,0),B=0,I=!1,F=null,z=null,O=null,C=null,H=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,se=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=se>=1):q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=se>=2);let ee=null,ne={},Ee=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),Z=new bt().fromArray(Ee),_e=new bt().fromArray(Fe);function Se(P,Q,J,de){let le=new Uint8Array(4),he=n.createTexture();n.bindTexture(P,he),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<J;Re++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(Q+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return he}let Ie={};Ie[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc($s),fn(!1),St(wc),ve(n.CULL_FACE),Kt(_s);function ve(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Ge(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function It(P,Q){return f[P]!==Q?(n.bindFramebuffer(P,Q),f[P]=Q,P===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Q),P===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ne(P,Q){let J=g,de=!1;if(P){J=d.get(Q),J===void 0&&(J=[],d.set(Q,J));let le=P.textures;if(J.length!==le.length||J[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Re=le.length;he<Re;he++)J[he]=n.COLOR_ATTACHMENT0+he;J.length=le.length,de=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,de=!0);de&&n.drawBuffers(J)}function ut(P){return _!==P?(n.useProgram(P),_=P,!0):!1}let mt={[xs]:n.FUNC_ADD,[Hu]:n.FUNC_SUBTRACT,[Wu]:n.FUNC_REVERSE_SUBTRACT};mt[Xu]=n.MIN,mt[qu]=n.MAX;let Ze={[$u]:n.ZERO,[Yu]:n.ONE,[Zu]:n.SRC_COLOR,[Ac]:n.SRC_ALPHA,[td]:n.SRC_ALPHA_SATURATE,[Qu]:n.DST_COLOR,[Ku]:n.DST_ALPHA,[Ju]:n.ONE_MINUS_SRC_COLOR,[Cc]:n.ONE_MINUS_SRC_ALPHA,[ed]:n.ONE_MINUS_DST_COLOR,[ju]:n.ONE_MINUS_DST_ALPHA,[nd]:n.CONSTANT_COLOR,[id]:n.ONE_MINUS_CONSTANT_COLOR,[sd]:n.CONSTANT_ALPHA,[rd]:n.ONE_MINUS_CONSTANT_ALPHA};function Kt(P,Q,J,de,le,he,Re,He,oe,Pe){if(P===_s){u===!0&&(Ge(n.BLEND),u=!1);return}if(u===!1&&(ve(n.BLEND),u=!0),P!==Vu){if(P!==p||Pe!==I){if((y!==xs||A!==xs)&&(n.blendEquation(n.FUNC_ADD),y=xs,A=xs),Pe)switch(P){case ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dn:n.blendFunc(n.ONE,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ec:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ue("WebGLState: Invalid blending: ",P);break}else switch(P){case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tc:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",P);break}w=null,M=null,T=null,x=null,S.set(0,0,0),B=0,p=P,I=Pe}return}le=le||Q,he=he||J,Re=Re||de,(Q!==y||le!==A)&&(n.blendEquationSeparate(mt[Q],mt[le]),y=Q,A=le),(J!==w||de!==M||he!==T||Re!==x)&&(n.blendFuncSeparate(Ze[J],Ze[de],Ze[he],Ze[Re]),w=J,M=de,T=he,x=Re),(He.equals(S)===!1||oe!==B)&&(n.blendColor(He.r,He.g,He.b,oe),S.copy(He),B=oe),p=P,I=!1}function Ut(P,Q){P.side===Tt?Ge(n.CULL_FACE):ve(n.CULL_FACE);let J=P.side===un;Q&&(J=!J),fn(J),P.blending===ar&&P.transparent===!1?Kt(_s):Kt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let de=P.stencilWrite;o.setTest(de),de&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Vt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function fn(P){F!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),F=P)}function St(P){P!==ku?(ve(n.CULL_FACE),P!==z&&(P===wc?n.cullFace(n.BACK):P===zu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),z=P}function jn(P){P!==O&&(W&&n.lineWidth(P),O=P)}function Vt(P,Q,J){P?(ve(n.POLYGON_OFFSET_FILL),(C!==Q||H!==J)&&(C=Q,H=J,a.getReversed()&&(Q=-Q,J=-J),n.polygonOffset(Q,J))):Ge(n.POLYGON_OFFSET_FILL)}function En(P){P?ve(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function An(P){P===void 0&&(P=n.TEXTURE0+Y-1),ee!==P&&(n.activeTexture(P),ee=P)}function Cn(P,Q,J){J===void 0&&(ee===null?J=n.TEXTURE0+Y-1:J=ee);let de=ne[J];de===void 0&&(de={type:void 0,texture:void 0},ne[J]=de),(de.type!==P||de.texture!==Q)&&(ee!==J&&(n.activeTexture(J),ee=J),n.bindTexture(P,Q||Ie[P]),de.type=P,de.texture=Q)}function U(){let P=ne[ee];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Rn(){try{n.compressedTexImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function yt(){try{n.compressedTexImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function vt(){try{n.texSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ge(){try{n.texSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function Be(){try{n.texStorage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function E(){try{n.texStorage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function v(){try{n.texImage2D(...arguments)}catch(P){Ue("WebGLState:",P)}}function G(){try{n.texImage3D(...arguments)}catch(P){Ue("WebGLState:",P)}}function ae(P){return m[P]!==void 0?m[P]:n.getParameter(P)}function te(P,Q){m[P]!==Q&&(n.pixelStorei(P,Q),m[P]=Q)}function ce(P){Z.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function pe(P){_e.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),_e.copy(P))}function K(P,Q){let J=c.get(Q);J===void 0&&(J=new WeakMap,c.set(Q,J));let de=J.get(P);de===void 0&&(de=n.getUniformBlockIndex(Q,P.name),n.uniformBlockBinding(Q,de,de),J.set(P,de))}function j(P,Q,J){let le=c.get(Q).get(P);l[le]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,J),l[le]=J)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},m={},ee=null,ne={},f={},l={},d=new WeakMap,g=[],_=null,u=!1,p=null,y=null,w=null,M=null,A=null,T=null,x=null,S=new ze(0,0,0),B=0,I=!1,F=null,z=null,O=null,C=null,H=null,Z.set(0,0,n.canvas.width,n.canvas.height),_e.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Ge,bindFramebuffer:It,drawBuffers:Ne,useProgram:ut,setBlending:Kt,setMaterial:Ut,setFlipSided:fn,setCullFace:St,setLineWidth:jn,setPolygonOffset:Vt,setScissorTest:En,activeTexture:An,bindTexture:Cn,unbindTexture:U,compressedTexImage2D:Rn,compressedTexImage3D:yt,texImage2D:v,texImage3D:G,pixelStorei:te,getParameter:ae,updateUBOMapping:K,uniformBlockBinding:j,texStorage2D:Be,texStorage3D:E,texSubImage2D:vt,texSubImage3D:ge,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Le,scissor:ce,viewport:pe,reset:ue}}function ry(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,m=new Set,f,d=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,v){return u?new OffscreenCanvas(E,v):Fr("canvas")}function y(E,v,G){let ae=1,te=Be(E);if((te.width>G||te.height>G)&&(ae=G/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ce=Math.floor(ae*te.width),pe=Math.floor(ae*te.height);f===void 0&&(f=p(ce,pe));let K=v?p(ce,pe):f;return K.width=ce,K.height=pe,K.getContext("2d").drawImage(E,0,0,ce,pe),De("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+pe+")."),K}else return"data"in E&&De("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),E;return E}function w(E){return E.generateMipmaps}function M(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(E,v,G,ae,te,ce=!1){if(E!==null){if(n[E]!==void 0)return n[E];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let pe;ae&&(pe=e.get("EXT_texture_norm16"),pe||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8),G===n.UNSIGNED_SHORT&&pe&&(K=pe.R16_EXT),G===n.SHORT&&pe&&(K=pe.R16_SNORM_EXT)),v===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),v===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8),G===n.UNSIGNED_SHORT&&pe&&(K=pe.RG16_EXT),G===n.SHORT&&pe&&(K=pe.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),v===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),v===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),v===n.RGB&&(G===n.UNSIGNED_SHORT&&pe&&(K=pe.RGB16_EXT),G===n.SHORT&&pe&&(K=pe.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),v===n.RGBA){let j=ce?Ur:je.getTransfer(te);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=j===ct?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&pe&&(K=pe.RGBA16_EXT),G===n.SHORT&&pe&&(K=pe.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(E,v){let G;return E?v===null||v===qn||v===vs?G=n.DEPTH24_STENCIL8:v===Ln?G=n.DEPTH32F_STENCIL8:v===lr&&(G=n.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===qn||v===vs?G=n.DEPTH_COMPONENT24:v===Ln?G=n.DEPTH_COMPONENT32F:v===lr&&(G=n.DEPTH_COMPONENT16),G}function S(E,v){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==$t&&E.minFilter!==cn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function B(E){let v=new WeakRef(E);i.get(E).__ref=v,g.add(v),_.register(E,v,v)}function I(E){let v=i.get(E).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function F(E){O(E.target)}function z(E){C(E.target)}function O(E){E.removeEventListener("dispose",F),I(E),Y(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&m.delete(E)}function C(E){E.removeEventListener("dispose",z),I(E),se(E)}function H(){for(let E of g){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?C(v):O(v))}g.clear(),m.clear()}function Y(E){let v=i.get(E);if(v.__webglInit===void 0)return;let G=E.source,ae=d.get(G);if(ae){let te=ae[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&W(E),Object.keys(ae).length===0&&d.delete(G)}i.remove(E)}function W(E){let v=i.get(E);n.deleteTexture(v.__webglTexture);let G=E.source,ae=d.get(G);delete ae[v.__cacheKey],a.memory.textures--}function se(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=E.depthTexture;if(G&&G.renderTarget===E&&O(G),E.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(v.__webglFramebuffer[te]))for(let ce=0;ce<v.__webglFramebuffer[te].length;ce++)n.deleteFramebuffer(v.__webglFramebuffer[te][ce]);else n.deleteFramebuffer(v.__webglFramebuffer[te]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[te])}else{if(Array.isArray(v.__webglFramebuffer))for(let te=0;te<v.__webglFramebuffer.length;te++)n.deleteFramebuffer(v.__webglFramebuffer[te]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let te=0;te<v.__webglColorRenderbuffer.length;te++)v.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[te]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ae=E.textures;for(let te=0,ce=ae.length;te<ce;te++){let pe=i.get(ae[te]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(ae[te])}i.remove(E)}let q=0;function ee(){q=0}function ne(){return q}function Ee(E){q=E}function Fe(){let E=q;return E>=s.maxTextures&&De("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function Z(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function _e(E,v){let G=i.get(E);if(E.isVideoTexture&&Ft(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let ae=E.image;if(ae===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(G,E,v);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+v)}function Se(E,v){let G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){Ut(G,E,v);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+v)}function Ie(E,v){let G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){Ut(G,E,v);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+v)}function ve(E,v){let G=i.get(E);if(E.version>0&&G.__version!==E.version){fn(G,E,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+v)}let Ge={[lo]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[co]:n.MIRRORED_REPEAT},It={[$t]:n.NEAREST,[ld]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[Fo]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},Ne={[dd]:n.NEVER,[qc]:n.ALWAYS,[fd]:n.LESS,[Wc]:n.LEQUAL,[pd]:n.EQUAL,[Xc]:n.GEQUAL,[md]:n.GREATER,[gd]:n.NOTEQUAL};function ut(E,v){if(v.type===Ln&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===cn||v.magFilter===Fo||v.magFilter===sa||v.magFilter===Ei||v.minFilter===cn||v.minFilter===Fo||v.minFilter===sa||v.minFilter===Ei)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,Ge[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Ge[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Ge[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,It[v.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,It[v.minFilter]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ne[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===$t||v.minFilter!==sa&&v.minFilter!==Ei||v.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function mt(E,v){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",F),B(v));let ae=v.source,te=d.get(ae);te===void 0&&(te={},d.set(ae,te));let ce=Z(v);if(ce!==E.__cacheKey){te[ce]===void 0&&(te[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),te[ce].usedTimes++;let pe=te[E.__cacheKey];pe!==void 0&&(te[E.__cacheKey].usedTimes--,pe.usedTimes===0&&W(v)),E.__cacheKey=ce,E.__webglTexture=te[ce].texture}return G}function Ze(E,v,G){return Math.floor(Math.floor(E/G)/v)}function Kt(E,v,G,ae){let ce=E.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,G,ae,v.data);else{ce.sort((P,Q)=>P.start-Q.start);let pe=0;for(let P=1;P<ce.length;P++){let Q=ce[pe],J=ce[P],de=Q.start+Q.count,le=Ze(J.start,v.width,4),he=Ze(Q.start,v.width,4);J.start<=de+1&&le===he&&Ze(J.start+J.count-1,v.width,4)===le?Q.count=Math.max(Q.count,J.start+J.count-Q.start):(++pe,ce[pe]=J)}ce.length=pe+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let P=0,Q=ce.length;P<Q;P++){let J=ce[P],de=Math.floor(J.start/4),le=Math.ceil(J.count/4),he=de%v.width,Re=Math.floor(de/v.width),He=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,he,Re,He,oe,G,ae,v.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Ut(E,v,G){let ae=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=n.TEXTURE_3D);let te=mt(E,v),ce=v.source;t.bindTexture(ae,E.__webglTexture,n.TEXTURE0+G);let pe=i.get(ce);if(ce.version!==pe.__version||te===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let oe=je.getPrimaries(je.workingColorSpace),Pe=v.colorSpace===Ci?null:je.getPrimaries(v.colorSpace),Ve=v.colorSpace===Ci||oe===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let j=y(v.image,!1,s.maxTextureSize);j=Le(v,j);let ue=r.convert(v.format,v.colorSpace),P=r.convert(v.type),Q=T(v.internalFormat,ue,P,v.normalized,v.colorSpace,v.isVideoTexture);ut(ae,v);let J,de=v.mipmaps,le=v.isVideoTexture!==!0,he=pe.__version===void 0||te===!0,Re=ce.dataReady,He=S(v,j);if(v.isDepthTexture)Q=x(v.format===Ai,v.type),he&&(le?t.texStorage2D(n.TEXTURE_2D,1,Q,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,Q,j.width,j.height,0,ue,P,null));else if(v.isDataTexture)if(de.length>0){le&&he&&t.texStorage2D(n.TEXTURE_2D,He,Q,de[0].width,de[0].height);for(let oe=0,Pe=de.length;oe<Pe;oe++)J=de[oe],le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,P,J.data):t.texImage2D(n.TEXTURE_2D,oe,Q,J.width,J.height,0,ue,P,J.data);v.generateMipmaps=!1}else le?(he&&t.texStorage2D(n.TEXTURE_2D,He,Q,j.width,j.height),Re&&Kt(v,j,ue,P)):t.texImage2D(n.TEXTURE_2D,0,Q,j.width,j.height,0,ue,P,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){le&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,Q,de[0].width,de[0].height,j.depth);for(let oe=0,Pe=de.length;oe<Pe;oe++)if(J=de[oe],v.format!==Yn)if(ue!==null)if(le){if(Re)if(v.layerUpdates.size>0){let Ve=th(J.width,J.height,v.format,v.type);for(let xe of v.layerUpdates){let dt=J.data.subarray(xe*Ve/J.data.BYTES_PER_ELEMENT,(xe+1)*Ve/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,xe,J.width,J.height,1,ue,dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,j.depth,ue,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Q,J.width,J.height,j.depth,0,J.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,j.depth,ue,P,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Q,J.width,J.height,j.depth,0,ue,P,J.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{le&&he&&t.texStorage2D(n.TEXTURE_2D,He,Q,de[0].width,de[0].height);for(let oe=0,Pe=de.length;oe<Pe;oe++)J=de[oe],v.format!==Yn?ue!==null?le?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,J.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Q,J.width,J.height,0,J.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,J.width,J.height,ue,P,J.data):t.texImage2D(n.TEXTURE_2D,oe,Q,J.width,J.height,0,ue,P,J.data)}else if(v.isDataArrayTexture)if(le){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,Q,j.width,j.height,j.depth),Re)if(v.layerUpdates.size>0){let oe=th(j.width,j.height,v.format,v.type);for(let Pe of v.layerUpdates){let Ve=j.data.subarray(Pe*oe/j.data.BYTES_PER_ELEMENT,(Pe+1)*oe/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pe,j.width,j.height,1,ue,P,Ve)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ue,P,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,j.width,j.height,j.depth,0,ue,P,j.data);else if(v.isData3DTexture)le?(he&&t.texStorage3D(n.TEXTURE_3D,He,Q,j.width,j.height,j.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ue,P,j.data)):t.texImage3D(n.TEXTURE_3D,0,Q,j.width,j.height,j.depth,0,ue,P,j.data);else if(v.isFramebufferTexture){if(he)if(le)t.texStorage2D(n.TEXTURE_2D,He,Q,j.width,j.height);else{let oe=j.width,Pe=j.height;for(let Ve=0;Ve<He;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,Q,oe,Pe,0,ue,P,null),oe>>=1,Pe>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),j.parentNode!==oe){oe.appendChild(j),m.add(v),oe.onpaint=Pe=>{let Ve=Pe.changedElements;for(let xe of m)Ve.includes(xe.image)&&(xe.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let Ve=n.RGBA,xe=n.RGBA,dt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ve,xe,dt,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(le&&he){let oe=Be(de[0]);t.texStorage2D(n.TEXTURE_2D,He,Q,oe.width,oe.height)}for(let oe=0,Pe=de.length;oe<Pe;oe++)J=de[oe],le?Re&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue,P,J):t.texImage2D(n.TEXTURE_2D,oe,Q,ue,P,J);v.generateMipmaps=!1}else if(le){if(he){let oe=Be(j);t.texStorage2D(n.TEXTURE_2D,He,Q,oe.width,oe.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,P,j)}else t.texImage2D(n.TEXTURE_2D,0,Q,ue,P,j);w(v)&&v.mipmapsAutoUpdate===!0&&M(ae),pe.__version=ce.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function fn(E,v,G){if(v.image.length!==6)return;let ae=mt(E,v),te=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+G);let ce=i.get(te);if(te.version!==ce.__version||ae===!0){t.activeTexture(n.TEXTURE0+G);let pe=je.getPrimaries(je.workingColorSpace),K=v.colorSpace===Ci?null:je.getPrimaries(v.colorSpace),j=v.colorSpace===Ci||pe===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ue=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,Q=[];for(let xe=0;xe<6;xe++)!ue&&!P?Q[xe]=y(v.image[xe],!0,s.maxCubemapSize):Q[xe]=P?v.image[xe].image:v.image[xe],Q[xe]=Le(v,Q[xe]);let J=Q[0],de=r.convert(v.format,v.colorSpace),le=r.convert(v.type),he=T(v.internalFormat,de,le,v.normalized,v.colorSpace),Re=v.isVideoTexture!==!0,He=ce.__version===void 0||ae===!0,oe=te.dataReady,Pe=S(v,J);ut(n.TEXTURE_CUBE_MAP,v);let Ve;if(v.isDepthTexture){if(he=x(v.format===Ai,v.type),He)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,J.width,J.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,he,J.width,J.height,0,de,le,null)}else if(ue){Re&&He&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,he,J.width,J.height);for(let xe=0;xe<6;xe++){Ve=Q[xe].mipmaps;for(let dt=0;dt<Ve.length;dt++){let Ht=Ve[dt];v.format!==Yn?de!==null?Re?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt,0,0,Ht.width,Ht.height,de,Ht.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt,he,Ht.width,Ht.height,0,Ht.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt,0,0,Ht.width,Ht.height,de,le,Ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt,he,Ht.width,Ht.height,0,de,le,Ht.data)}}}else{if(Ve=v.mipmaps,Re&&He){Ve.length>0&&Pe++;let xe=Be(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,he,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(P){Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Q[xe].width,Q[xe].height,de,le,Q[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,he,Q[xe].width,Q[xe].height,0,de,le,Q[xe].data);for(let dt=0;dt<Ve.length;dt++){let Fi=Ve[dt].image[xe].image;Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt+1,0,0,Fi.width,Fi.height,de,le,Fi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt+1,he,Fi.width,Fi.height,0,de,le,Fi.data)}}else{Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,de,le,Q[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,he,de,le,Q[xe]);for(let dt=0;dt<Ve.length;dt++){let Ht=Ve[dt];Re?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt+1,0,0,de,le,Ht.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,dt+1,he,de,le,Ht.image[xe])}}}w(v)&&v.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ce.__version=te.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function St(E,v,G,ae,te,ce){let pe=r.convert(G.format,G.colorSpace),K=r.convert(G.type),j=T(G.internalFormat,pe,K,G.normalized,G.colorSpace),ue=i.get(v),P=i.get(G);if(P.__renderTarget=v,!ue.__hasExternalTextures){let Q=Math.max(1,v.width>>ce),J=Math.max(1,v.height>>ce);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,ce,j,Q,J,v.depth,0,pe,K,null):t.texImage2D(te,ce,j,Q,J,0,pe,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,te,P.__webglTexture,0,vt(v)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,te,P.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function jn(E,v,G){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){let ae=v.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,ce=x(v.stencilBuffer,te),pe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(v),ce,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(v),ce,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ce,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,E)}else{let ae=v.textures;for(let te=0;te<ae.length;te++){let ce=ae[te],pe=r.convert(ce.format,ce.colorSpace),K=r.convert(ce.type),j=T(ce.internalFormat,pe,K,ce.normalized,ce.colorSpace);ge(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(v),j,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(v),j,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,j,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(E,v,G){let ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(v.depthTexture);te.__renderTarget=v;let ce=ae?v.depthTexture.image[0]:v.depthTexture.image;(!te.__webglTexture||ce.width!==v.width||ce.height!==v.height)&&(ce.width=v.width,ce.height=v.height,v.depthTexture.needsUpdate=!0),ae?ve(v.depthTexture,0):_e(v.depthTexture,0);let pe=te.__webglTexture,K=vt(v),j=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ue=v.depthTexture.format===Ai?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===bi)ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,j,pe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ue,j,pe,0);else if(v.depthTexture.format===Ai)ge(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,j,pe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ue,j,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function En(E){let v=i.get(E),G=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let ae=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=ae}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let ae=0;ae<6;ae++)Vt(v.__webglFramebuffer[ae],E,ae);else E.texture.mipmaps.length>0?Vt(v.__webglFramebuffer[0],E,0):Vt(v.__webglFramebuffer,E,0);else if(G){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=n.createRenderbuffer(),jn(v.__webglDepthbuffer[ae],E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=v.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ce)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),jn(v.__webglDepthbuffer,E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function An(E,v,G){let ae=i.get(E);v!==void 0&&St(ae.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&En(E)}function Cn(E){let v=E.texture,G=i.get(E),ae=i.get(v);E.addEventListener("dispose",z),B(E);let te=E.textures,ce=E.isWebGLCubeRenderTarget===!0,pe=te.length>1;if(pe||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=v.version,a.memory.textures++),ce){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let j=0;j<v.mipmaps.length;j++)G.__webglFramebuffer[K][j]=n.createFramebuffer()}else G.__webglFramebuffer[K]=n.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)G.__webglFramebuffer[K]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(pe)for(let K=0,j=te.length;K<j;K++){let ue=i.get(te[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&ge(E)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<te.length;K++){let j=te[K];G.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let ue=r.convert(j.format,j.colorSpace),P=r.convert(j.type),Q=T(j.internalFormat,ue,P,j.normalized,j.colorSpace,E.isXRRenderTarget===!0),J=vt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,Q,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,G.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),jn(G.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),ut(n.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)St(G.__webglFramebuffer[K][j],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else St(G.__webglFramebuffer[K],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(v)?M(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let K=0,j=te.length;K<j;K++){let ue=te[K],P=i.get(ue),Q=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,P.__webglTexture),ut(Q,ue),St(G.__webglFramebuffer,E,ue,n.COLOR_ATTACHMENT0+K,Q,0),w(ue)&&M(Q)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,ae.__webglTexture),ut(K,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)St(G.__webglFramebuffer[j],E,v,n.COLOR_ATTACHMENT0,K,j);else St(G.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,K,0);w(v)?M(K):v.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&En(E)}function U(E){let v=E.textures;for(let G=0,ae=v.length;G<ae;G++){let te=v[G];if(w(te)&&te.mipmapsAutoUpdate===!0){let ce=A(E),pe=i.get(te).__webglTexture;t.bindTexture(ce,pe),M(ce),t.unbindTexture()}}}let Rn=[];function yt(E){if(E.samples>0){if(ge(E)===!1){let v=E.textures,G=E.width,ae=E.height,te=n.COLOR_BUFFER_BIT,ce=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(E),K=v.length>1;if(K)for(let ue=0;ue<v.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<v.length;ue++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let P=i.get(v[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,G,ae,0,0,G,ae,te,n.NEAREST),l===!0&&(Rn.length=0,Rn.push(n.COLOR_ATTACHMENT0+ue),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Rn.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Rn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<v.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let P=i.get(v[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function vt(E){return Math.min(s.maxSamples,E.samples)}function ge(E){let v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ft(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Le(E,v){let G=E.colorSpace,ae=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Nr&&G!==Ci&&(je.getTransfer(G)===ct?(ae!==Yn||te!==pn)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",G)),v}function Be(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=ee,this.getTextureUnits=ne,this.setTextureUnits=Ee,this.setTexture2D=_e,this.setTexture2DArray=Se,this.setTexture3D=Ie,this.setTextureCube=ve,this.rebindTextures=An,this.setupRenderTarget=Cn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=En,this.setupFrameBufferTexture=St,this.useMultisampledRTT=ge,this.dispose=H}function ay(n,e){function t(i,s=Ci){let r,a=je.getTransfer(s);if(i===pn)return n.UNSIGNED_BYTE;if(i===Bo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ko)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bc)return n.BYTE;if(i===kc)return n.SHORT;if(i===lr)return n.UNSIGNED_SHORT;if(i===Oo)return n.INT;if(i===qn)return n.UNSIGNED_INT;if(i===Ln)return n.FLOAT;if(i===$n)return n.HALF_FLOAT;if(i===Vc)return n.ALPHA;if(i===Hc)return n.RGB;if(i===Yn)return n.RGBA;if(i===bi)return n.DEPTH_COMPONENT;if(i===Ai)return n.DEPTH_STENCIL;if(i===zo)return n.RED;if(i===Go)return n.RED_INTEGER;if(i===Qi)return n.RG;if(i===Vo)return n.RG_INTEGER;if(i===Ho)return n.RGBA_INTEGER;if(i===ra||i===aa||i===oa||i===la)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wo||i===Xo||i===qo||i===$o)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yo||i===Zo||i===Jo||i===Ko||i===jo||i===ca||i===Qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yo||i===Zo)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ko)return r.COMPRESSED_R11_EAC;if(i===jo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ca)return r.COMPRESSED_RG11_EAC;if(i===Qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===el)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===il)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===al)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ol)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ll)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ul)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pl||i===ml||i===gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===pl)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_l||i===xl||i===ha||i===yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new si({vertexShader:oy,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends Wn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",u=new mh,p={},y=t.getContextAttributes(),w=null,M=null,A=[],T=[],x=new Ce,S=null,B=null,I=new ln;I.viewport=new bt;let F=new ln;F.viewport=new bt;let z=[I,F],O=new Lo,C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let _e=A[Z];return _e===void 0&&(_e=new Qs,A[Z]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(Z){let _e=A[Z];return _e===void 0&&(_e=new Qs,A[Z]=_e),_e.getGripSpace()},this.getHand=function(Z){let _e=A[Z];return _e===void 0&&(_e=new Qs,A[Z]=_e),_e.getHandSpace()};function Y(Z){let _e=T.indexOf(Z.inputSource);if(_e===-1)return;let Se=A[_e];Se!==void 0&&(Se.update(Z.inputSource,Z.frame,c||a),Se.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",se);for(let Z=0;Z<A.length;Z++){let _e=T[Z];_e!==null&&(T[Z]=null,A[Z].disconnect(_e))}C=null,H=null,u.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(w),d=null,f=null,m=null,s=null,M=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),B!==null){let Z=B.camera;Z.fov=B.fov,Z.zoom=B.zoom,Z.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ie=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=y.stencil?Ai:bi,Ie=y.stencil?vs:qn);let Ge={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(Ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new bn(f.textureWidth,f.textureHeight,{format:Yn,type:pn,depthTexture:new wi(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new bn(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function se(Z){for(let _e=0;_e<Z.removed.length;_e++){let Se=Z.removed[_e],Ie=T.indexOf(Se);Ie>=0&&(T[Ie]=null,A[Ie].disconnect(Se))}for(let _e=0;_e<Z.added.length;_e++){let Se=Z.added[_e],Ie=T.indexOf(Se);if(Ie===-1){for(let Ge=0;Ge<A.length;Ge++)if(Ge>=T.length){T.push(Se),Ie=Ge;break}else if(T[Ge]===null){T[Ge]=Se,Ie=Ge;break}if(Ie===-1)break}let ve=A[Ie];ve&&ve.connect(Se)}}function q(Z,_e){_e===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(_e.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let _e=Z.near,Se=Z.far;u.texture!==null&&(u.depthNear>0&&(_e=u.depthNear),u.depthFar>0&&(Se=u.depthFar)),O.near=F.near=I.near=_e,O.far=F.far=I.far=Se,(C!==O.near||H!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),C=O.near,H=O.far),O.layers.mask=Z.layers.mask|6,I.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;let Ie=Z.parent,ve=O.cameras;q(O,Ie);for(let Ge=0;Ge<ve.length;Ge++)q(ve[Ge],Ie);O.projectionMatrix.copy(I.projectionMatrix),O.projectionMatrixInverse.copy(I.projectionMatrixInverse),B===null&&Z.isPerspectiveCamera&&(B={camera:Z,fov:Z.fov,zoom:Z.zoom}),ee(Z,O,Ie)};function ee(Z,_e,Se){Se===null?Z.matrix.copy(_e.matrixWorld):(Z.matrix.copy(Se.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(_e.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(_e.projectionMatrix),Z.projectionMatrixInverse.copy(_e.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Js*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(O)},this.getCameraTexture=function(Z){return p[Z]};let ne=null;function Ee(Z,_e){if(h=_e.getViewerPose(c||a),g=_e,h!==null){let Se=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Ie=!1;Se.length!==O.cameras.length&&(O.cameras.length=0,Ie=!0);for(let Ne=0;Ne<Se.length;Ne++){let ut=Se[Ne],mt=null;if(d!==null)mt=d.getViewport(ut);else{let Kt=m.getViewSubImage(f,ut);mt=Kt.viewport,Ne===0&&(e.setRenderTargetTextures(M,Kt.colorTexture,Kt.depthStencilTexture),e.setRenderTarget(M))}let Ze=z[Ne];Ze===void 0&&(Ze=new ln,Ze.layers.enable(Ne),Ze.viewport=new bt,z[Ne]=Ze),Ze.matrix.fromArray(ut.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(ut.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(mt.x,mt.y,mt.width,mt.height),Ne===0&&(O.matrix.copy(Ze.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ie===!0&&O.cameras.push(Ze)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=i.getBinding();let Ne=m.getDepthInformation(Se[0]);Ne&&Ne.isValid&&Ne.texture&&u.init(Ne,s.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),m=i.getBinding();for(let Ne=0;Ne<Se.length;Ne++){let ut=Se[Ne].camera;if(ut){let mt=p[ut];mt||(mt=new Yr,p[ut]=mt);let Ze=m.getCameraImage(ut);mt.sourceTexture=Ze}}}}for(let Se=0;Se<A.length;Se++){let Ie=T[Se],ve=A[Se];Ie!==null&&ve!==void 0&&ve.update(Ie,_e,c||a)}ne&&ne(Z,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),g=null}let Fe=new Zd;Fe.setAnimationLoop(Ee),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}},cy=new ht,af=new Oe;af.set(-1,0,0,0,1,0,0,0,1);function hy(n,e){function t(u,p){u.matrixAutoUpdate===!0&&u.updateMatrix(),p.value.copy(u.matrix)}function i(u,p){p.color.getRGB(u.fogColor.value,jc(n)),p.isFog?(u.fogNear.value=p.near,u.fogFar.value=p.far):p.isFogExp2&&(u.fogDensity.value=p.density)}function s(u,p,y,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(u,p):p.isMeshLambertMaterial?(r(u,p),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(u,p),m(u,p)):p.isMeshPhongMaterial?(r(u,p),h(u,p),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(u,p),f(u,p),p.isMeshPhysicalMaterial&&d(u,p,M)):p.isMeshMatcapMaterial?(r(u,p),g(u,p)):p.isMeshDepthMaterial?r(u,p):p.isMeshDistanceMaterial?(r(u,p),_(u,p)):p.isMeshNormalMaterial?r(u,p):p.isLineBasicMaterial?(a(u,p),p.isLineDashedMaterial&&o(u,p)):p.isPointsMaterial?l(u,p,y,w):p.isSpriteMaterial?c(u,p):p.isShadowMaterial?(u.color.value.copy(p.color),u.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(u,p){u.opacity.value=p.opacity,p.color&&u.diffuse.value.copy(p.color),p.emissive&&u.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(u.map.value=p.map,t(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.bumpMap&&(u.bumpMap.value=p.bumpMap,t(p.bumpMap,u.bumpMapTransform),u.bumpScale.value=p.bumpScale,p.side===un&&(u.bumpScale.value*=-1)),p.normalMap&&(u.normalMap.value=p.normalMap,t(p.normalMap,u.normalMapTransform),u.normalScale.value.copy(p.normalScale),p.side===un&&u.normalScale.value.negate()),p.displacementMap&&(u.displacementMap.value=p.displacementMap,t(p.displacementMap,u.displacementMapTransform),u.displacementScale.value=p.displacementScale,u.displacementBias.value=p.displacementBias),p.emissiveMap&&(u.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,u.emissiveMapTransform)),p.specularMap&&(u.specularMap.value=p.specularMap,t(p.specularMap,u.specularMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest);let y=e.get(p),w=y.envMap,M=y.envMapRotation;w&&(u.envMap.value=w,u.envMapRotation.value.setFromMatrix4(cy.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(af),u.reflectivity.value=p.reflectivity,u.ior.value=p.ior,u.refractionRatio.value=p.refractionRatio),p.lightMap&&(u.lightMap.value=p.lightMap,u.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,u.lightMapTransform)),p.aoMap&&(u.aoMap.value=p.aoMap,u.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,u.aoMapTransform))}function a(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,p.map&&(u.map.value=p.map,t(p.map,u.mapTransform))}function o(u,p){u.dashSize.value=p.dashSize,u.totalSize.value=p.dashSize+p.gapSize,u.scale.value=p.scale}function l(u,p,y,w){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.size.value=p.size*y,u.scale.value=w*.5,p.map&&(u.map.value=p.map,t(p.map,u.uvTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function c(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.rotation.value=p.rotation,p.map&&(u.map.value=p.map,t(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function h(u,p){u.specular.value.copy(p.specular),u.shininess.value=Math.max(p.shininess,1e-4)}function m(u,p){p.gradientMap&&(u.gradientMap.value=p.gradientMap)}function f(u,p){u.metalness.value=p.metalness,p.metalnessMap&&(u.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,u.metalnessMapTransform)),u.roughness.value=p.roughness,p.roughnessMap&&(u.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,u.roughnessMapTransform)),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)}function d(u,p,y){u.ior.value=p.ior,p.diffuseRoughness>0&&(u.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),p.sheen>0&&(u.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),u.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(u.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,u.sheenColorMapTransform)),p.sheenRoughnessMap&&(u.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,u.sheenRoughnessMapTransform))),p.clearcoat>0&&(u.clearcoat.value=p.clearcoat,u.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(u.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,u.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(u.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&u.clearcoatNormalScale.value.negate())),p.dispersion>0&&(u.dispersion.value=p.dispersion),p.retroreflectivity>0&&(u.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(u.iridescence.value=p.iridescence,u.iridescenceIOR.value=p.iridescenceIOR,u.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(u.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,u.iridescenceMapTransform)),p.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),p.transmission>0&&(u.transmission.value=p.transmission,u.transmissionSamplerMap.value=y.texture,u.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(u.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,u.transmissionMapTransform)),u.thickness.value=p.thickness,p.thicknessMap&&(u.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=p.attenuationDistance,u.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(u.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(u.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=p.specularIntensity,u.specularColor.value.copy(p.specularColor),p.specularColorMap&&(u.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,u.specularColorMapTransform)),p.specularIntensityMap&&(u.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,p){p.matcap&&(u.matcap.value=p.matcap)}function _(u,p){let y=e.get(p).light;u.referencePosition.value.setFromMatrixPosition(y.matrixWorld),u.nearDistance.value=y.shadow.camera.near,u.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uy(n,e,t,i){let s={},r={};function a(y,w){let M=w.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,w){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",u));let A=w.program;i.updateUBOMapping(y,A);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let w=n.createBuffer(),M=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],M=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,x=M.length;T<x;T++){let S=M[T];if(Array.isArray(S))for(let B=0,I=S.length;B<I;B++)h(S[B],T,B,A);else h(S,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,w,M,A){if(f(y,w,M,A)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let B=0;B<x.length;B++){let I=x[B],F=_(I,!0);m(I,y.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else m(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function m(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function f(y,w,M,A){let T=y.value,x=w+"_"+M;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let S=A[x],B=!1;for(let I=0;I<T.length;I++)d(T[I],S,I)===!0&&(B=!0);return B}return d(T,A,x)}function d(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let A=w[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let w=y.uniforms,M=0,A=16;for(let x=0,S=w.length;x<S;x++){let B=Array.isArray(w[x])?w[x]:[w[x]];for(let I=0,F=B.length;I<F;I++){let z=B[I],O=Array.isArray(z.value)?z.value:[z.value],C=Array.isArray(w[x])||Array.isArray(z.value),H=M;for(let W=0,se=O.length;W<se;W++){let q=O[W],ee=_(q,C),ne=M%A,Ee=ne%ee.boundary,Fe=ne+Ee;M+=Ee,Fe!==0&&A-Fe<ee.storage&&(M+=A-Fe),W===0&&(H=M),M+=ee.storage}let Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((M-H)/Float32Array.BYTES_PER_ELEMENT),z.__offset=H}}let T=M%A;return T>0&&(M+=A-T),y.__size=M,y.__cache={},this}function _(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):De("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function u(y){let w=y.target;w.removeEventListener("dispose",u),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function fy(){return oi===null&&(oi=new Vr(dy,16,16,Qi,$n),oi.name="DFG_LUT",oi.minFilter=cn,oi.magFilter=cn,oi.wrapS=ei,oi.wrapT=ei,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var wl=class{constructor(e={}){let{canvas:t=xd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:d=pn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=d,u=new Set([Ho,Vo,Go]),p=new Set([pn,qn,lr,vs,Bo,ko]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,T=null,x=[],S=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,z=null,O=null,C=null,H=null;this._outputColorSpace=qt;let Y=0,W=0,se=null,q=-1,ee=null,ne=new bt,Ee=new bt,Fe=null,Z=new ze(0),_e=0,Se=t.width,Ie=t.height,ve=1,Ge=null,It=null,Ne=new bt(0,0,Se,Ie),ut=new bt(0,0,Se,Ie),mt=!1,Ze=new Wi,Kt=new mo,Ut=!1,fn=!1,St=new ht,jn=new N,Vt=new bt,En={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},An=!1;function Cn(){return se===null?ve:1}let U=i;function Rn(b,L){return t.getContext(b,L)}let yt,vt,ge,Ft,Le,Be,E,v,G,ae,te,ce,pe,K,j,ue,P,Q,J,de,le,he,Re;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){let L="webgl2";if(U=Rn(L,b),U===null)throw Rn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(b){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ue("WebGLRenderer: "+b.message),b}function He(){yt=new w_(U),yt.init(),le=new ay(U,yt),vt=new f_(U,yt,e,le),ge=new sy(U,yt),vt.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),O=U.createFramebuffer(),C=U.createFramebuffer(),H=U.createFramebuffer(),Ft=new A_(U),Le=new Wx,Be=new ry(U,yt,ge,Le,vt,le,Ft),E=new S_(I),v=new Rm(U),he=new u_(U,v),G=new T_(U,v,Ft,he),ae=new R_(U,G,v,he,Ft),Q=new C_(U,vt,Be),j=new p_(Le),te=new Hx(I,E,yt,vt,he,j),ce=new hy(I,Le),pe=new qx,K=new jx(yt),P=new h_(I,E,ge,ae,g,l),ue=new iy(I,ae,vt),Re=new uy(U,Ft,vt,ge),J=new d_(U,yt,Ft),de=new E_(U,yt,Ft),Ft.programs=te.programs,I.capabilities=vt,I.extensions=yt,I.properties=Le,I.renderLists=pe,I.shadowMap=ue,I.state=ge,I.info=Ft}_!==pn&&(B=new I_(_,t.width,t.height,o,s,r));let oe=new gh(I,U);this.xr=oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=yt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=yt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(b){b!==void 0&&(ve=b,this.setSize(Se,Ie,!1))},this.getSize=function(b){return b.set(Se,Ie)},this.setSize=function(b,L,$=!0){if(oe.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=b,Ie=L,t.width=Math.floor(b*ve),t.height=Math.floor(L*ve),$===!0&&(t.style.width=b+"px",t.style.height=L+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(Se*ve,Ie*ve).floor()},this.setDrawingBufferSize=function(b,L,$){Se=b,Ie=L,ve=$,t.width=Math.floor(b*$),t.height=Math.floor(L*$),this.setViewport(0,0,b,L)},this.setEffects=function(b){if(_===pn){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let L=0;L<b.length;L++)if(b[L].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ne)},this.getViewport=function(b){return b.copy(Ne)},this.setViewport=function(b,L,$,k){b.isVector4?Ne.set(b.x,b.y,b.z,b.w):Ne.set(b,L,$,k),ge.viewport(ne.copy(Ne).multiplyScalar(Cn()).round())},this.getScissor=function(b){return b.copy(ut)},this.setScissor=function(b,L,$,k){b.isVector4?ut.set(b.x,b.y,b.z,b.w):ut.set(b,L,$,k),ge.scissor(Ee.copy(ut).multiplyScalar(Cn()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(b){ge.setScissorTest(mt=b)},this.setOpaqueSort=function(b){Ge=b},this.setTransparentSort=function(b){It=b},this.getClearColor=function(b){return b.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(b=!0,L=!0,$=!0){let k=0;if(b){let V=!1;if(se!==null){let me=se.texture.format;V=u.has(me)}if(V){let me=se.texture.type,Me=p.has(me),fe=P.getClearColor(),be=P.getClearAlpha(),Ae=fe.r,ke=fe.g,Je=fe.b;Me?(y[0]=Ae,y[1]=ke,y[2]=Je,y[3]=be,U.clearBufferuiv(U.COLOR,0,y)):(w[0]=Ae,w[1]=ke,w[2]=Je,w[3]=be,U.clearBufferiv(U.COLOR,0,w))}else k|=U.COLOR_BUFFER_BIT}L&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),z=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),P.dispose(),pe.dispose(),K.dispose(),Be.dispose(),Le.dispose(),E.dispose(),ae.dispose(),G.dispose(),he.dispose(),Re.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Kh),oe.removeEventListener("sessionend",jh),os.stop()};function Pe(b){b.preventDefault(),Yc("WebGLRenderer: Context Lost."),F=!0}function Ve(){Yc("WebGLRenderer: Context Restored."),F=!1;let b=Ft.autoReset,L=ue.enabled,$=ue.autoUpdate,k=ue.needsUpdate,V=ue.type;He(),Ft.autoReset=b,ue.enabled=L,ue.autoUpdate=$,ue.needsUpdate=k,ue.type=V}function xe(b){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function dt(b){let L=b.target;L.removeEventListener("dispose",dt),Ht(L)}function Ht(b){Fi(b),Le.remove(b)}function Fi(b){let L=Le.get(b).programs;L!==void 0&&(L.forEach(function($){te.releaseProgram($)}),b.isShaderMaterial&&te.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,$,k,V,me){L===null&&(L=En);let Me=V.isMesh&&V.matrixWorld.determinantAffine()<0,fe=Rp(b,L,$,k,V);ge.setMaterial(k,Me);let be=$.index,Ae=1;if(k.wireframe===!0){if(be=G.getWireframeAttribute($),be===void 0)return;Ae=2}let ke=$.drawRange,Je=$.attributes.position,we=ke.start*Ae,Ke=(ke.start+ke.count)*Ae;me!==null&&(we=Math.max(we,me.start*Ae),Ke=Math.min(Ke,(me.start+me.count)*Ae)),be!==null?(we=Math.max(we,0),Ke=Math.min(Ke,be.count)):Je!=null&&(we=Math.max(we,0),Ke=Math.min(Ke,Je.count));let Lt=Ke-we;if(Lt<0||Lt===1/0)return;he.setup(V,k,fe,$,be);let _t,gt=J;if(be!==null&&(_t=v.get(be),gt=de,gt.setIndex(_t)),V.isMesh)k.wireframe===!0?(ge.setLineWidth(k.wireframeLinewidth*Cn()),gt.setMode(U.LINES)):gt.setMode(U.TRIANGLES);else if(V.isLine){let en=k.linewidth;en===void 0&&(en=1),ge.setLineWidth(en*Cn()),V.isLineSegments?gt.setMode(U.LINES):V.isLineLoop?gt.setMode(U.LINE_LOOP):gt.setMode(U.LINE_STRIP)}else V.isPoints?gt.setMode(U.POINTS):V.isSprite&&gt.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))gt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let en=V._multiDrawStarts,Te=V._multiDrawCounts,an=V._multiDrawCount,at=be?v.get(be).bytesPerElement:1,ls=Le.get(k).currentProgram.getUniforms();for(let tn=0;tn<an;tn++)ls.setValue(U,"_gl_DrawID",tn),gt.render(en[tn]/at,Te[tn])}else if(V.isInstancedMesh)gt.renderInstances(we,Lt,V.count);else if($.isInstancedBufferGeometry){let en=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Te=Math.min($.instanceCount,en);gt.renderInstances(we,Lt,Te)}else gt.render(we,Lt)};function Jh(b,L,$,k){z!==null&&b.isNodeMaterial&&z.setObject(k,b),Ut===!0&&j.setState(b,$,!1),b.transparent===!0&&b.side===Tt&&b.forceSinglePass===!1?(b.side=un,b.needsUpdate=!0,Mr(b,L,k),b.side=ji,b.needsUpdate=!0,Mr(b,L,k),b.side=Tt):Mr(b,L,k)}this.compile=function(b,L,$=null){$===null&&($=b),z!==null&&z.renderStart(b,L,$),T=K.get($),T.init(L),S.push(T),$.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),b!==$&&b.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),fn=this.localClippingEnabled,Ut=j.init(this.clippingPlanes,fn),Ut===!0&&j.setGlobalState(this.clippingPlanes,L),z!==null&&ue.render(T.state.shadowsArray,$,L);let k=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let me=V.material;if(me)if(Array.isArray(me))for(let Me=0;Me<me.length;Me++){let fe=me[Me];Jh(fe,$,L,V),k.add(fe)}else Jh(me,$,L,V),k.add(me)}),T=S.pop(),z!==null&&z.renderEnd(),k},this.compileAsync=function(b,L,$=null){let k=this.compile(b,L,$);return new Promise(V=>{function me(){if(k.forEach(function(Me){let be=Le.get(Me).currentProgram;(be===void 0||be.isReady())&&k.delete(Me)}),k.size===0){V(b);return}setTimeout(me,10)}yt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ql=null;function Ap(b){ql&&ql(b)}function Kh(){os.stop()}function jh(){os.start()}let os=new Zd;os.setAnimationLoop(Ap),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(b){ql=b,oe.setAnimationLoop(b),b===null?os.stop():os.start()},oe.addEventListener("sessionstart",Kh),oe.addEventListener("sessionend",jh),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;z!==null&&z.renderStart(b,L);let $=oe.enabled===!0&&oe.isPresenting===!0,k=B!==null&&(se===null||$)&&B.begin(I,se);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(L),L=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(I,b,L,se),T=K.get(b,S.length),T.init(L),T.state.textureUnits=Be.getTextureUnits(),S.push(T),St.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Kt.setFromArrayCamera(L):Ze.setFromProjectionMatrix(St,In,L.reversedDepth),fn=this.localClippingEnabled,Ut=j.init(this.clippingPlanes,fn),A=pe.get(b,x.length),A.init(),x.push(A),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Me=I.xr.getDepthSensingMesh();Me!==null&&$l(Me,L,-1/0,I.sortObjects)}$l(b,L,0,I.sortObjects),A.finish(),z!==null&&z.updateLights(T.state.lightsArray),I.sortObjects===!0&&A.sort(Ge,It),An=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,An&&P.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&j.beginShadows();let V=T.state.shadowsArray;if(ue.render(V,b,L),Ut===!0&&j.endShadows(),(k&&B.hasRenderPass())===!1){let Me=A.opaque,fe=A.transmissive;if(T.setupLights(),L.isArrayCamera){let be=L.cameras;if(fe.length>0)for(let Ae=0,ke=be.length;Ae<ke;Ae++){let Je=be[Ae];eu(Me,fe,b,Je)}An&&P.render(b);for(let Ae=0,ke=be.length;Ae<ke;Ae++){let Je=be[Ae];Qh(A,b,Je,Je.viewport)}}else fe.length>0&&eu(Me,fe,b,L),An&&P.render(b),Qh(A,b,L)}se!==null&&W===0&&(Be.updateMultisampleRenderTarget(se),Be.updateRenderTargetMipmap(se)),k&&B.end(I),b.isScene===!0&&b.onAfterRender(I,b,L),he.resetDefaultState(),q=-1,ee=null,S.pop(),S.length>0?(T=S[S.length-1],Be.setTextureUnits(T.state.textureUnits),Ut===!0&&j.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,z!==null&&z.renderEnd()};function $l(b,L,$,k){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Me=L.isArrayCamera?Kt:Ze;if(!b.frustumCulled||b.intersectsFrustum(Me)){k&&Vt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(St);let fe=ae.update(b),be=b.material;be.visible&&A.push(b,fe,be,$,Vt.z,null,L)}}else if(b.isMesh||b.isLine||b.isPoints){let Me=L.isArrayCamera?Kt:Ze;if(!b.frustumCulled||b.intersectsFrustum(Me)){let fe=ae.update(b),be=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Vt.copy(b.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Vt.copy(fe.boundingSphere.center)),Vt.applyMatrix4(b.matrixWorld).applyMatrix4(St)),Array.isArray(be)){let Ae=fe.groups;for(let ke=0,Je=Ae.length;ke<Je;ke++){let we=Ae[ke],Ke=be[we.materialIndex];Ke&&Ke.visible&&A.push(b,fe,Ke,$,Vt.z,we,L)}}else be.visible&&A.push(b,fe,be,$,Vt.z,null,L)}}}let me=b.children;for(let Me=0,fe=me.length;Me<fe;Me++)$l(me[Me],L,$,k)}function Qh(b,L,$,k){let{opaque:V,transmissive:me,transparent:Me}=b;T.setupLightsView($),Ut===!0&&j.setGlobalState(I.clippingPlanes,$),k&&ge.viewport(ne.copy(k)),V.length>0&&Ea(V,L,$),me.length>0&&Ea(me,L,$),Me.length>0&&Ea(Me,L,$),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function eu(b,L,$,k){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let we=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new bn(1,1,{generateMipmaps:!0,type:we?$n:pn,minFilter:Ei,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let me=T.state.transmissionRenderTarget[k.id],Me=k.viewport||ne;me.setSize(Me.z*I.transmissionResolutionScale,Me.w*I.transmissionResolutionScale);let fe=I.getRenderTarget(),be=I.getActiveCubeFace(),Ae=I.getActiveMipmapLevel();I.setRenderTarget(me),I.getClearColor(Z),_e=I.getClearAlpha(),_e<1&&I.setClearColor(16777215,.5),I.clear(),An&&P.render($);let ke=I.toneMapping;I.toneMapping=ri;let Je=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),Ut===!0&&j.setGlobalState(I.clippingPlanes,k),Ea(b,$,k),Be.updateMultisampleRenderTarget(me),Be.updateRenderTargetMipmap(me),yt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Ke=0,Lt=L.length;Ke<Lt;Ke++){let _t=L[Ke],{object:gt,geometry:en,material:Te,group:an}=_t;if(Te.side===Tt&&gt.layers.test(k.layers)){let at=Te.side;Te.side=un,Te.needsUpdate=!0,tu(gt,$,k,en,Te,an),Te.side=at,Te.needsUpdate=!0,we=!0}}we===!0&&(Be.updateMultisampleRenderTarget(me),Be.updateRenderTargetMipmap(me))}I.setRenderTarget(fe,be,Ae),I.setClearColor(Z,_e),Je!==void 0&&(k.viewport=Je),I.toneMapping=ke}function Ea(b,L,$){let k=L.isScene===!0?L.overrideMaterial:null;for(let V=0,me=b.length;V<me;V++){let Me=b[V],{object:fe,geometry:be,group:Ae}=Me,ke=Me.material;ke.allowOverride===!0&&k!==null&&(ke=k),fe.layers.test($.layers)&&tu(fe,L,$,be,ke,Ae)}}function tu(b,L,$,k,V,me){z!==null&&V.isNodeMaterial&&z.setObject(b,V),b.onBeforeRender(I,L,$,k,V,me),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(I,L,$,k,b,me),V.transparent===!0&&V.side===Tt&&V.forceSinglePass===!1?(V.side=un,V.needsUpdate=!0,I.renderBufferDirect($,L,k,V,b,me),V.side=ji,V.needsUpdate=!0,I.renderBufferDirect($,L,k,V,b,me),V.side=Tt):I.renderBufferDirect($,L,k,V,b,me),b.onAfterRender(I,L,$,k,V,me)}function nu(b){let L=0;for(let $ of b)$.texture!==null&&L++;return L}function Mr(b,L,$){L.isScene!==!0&&(L=En);let k=Le.get(b),V=T.state.lights,me=T.state.shadowsArray,Me=V.state.version,fe=te.getParameters(b,V.state,me,L,$,T.state.lightProbeGridArray),be=te.getProgramCacheKey(fe),Ae=k.programs;k.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;let ke=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;k.envMap=E.get(b.envMap||k.environment,ke),k.envMapRotation=k.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,Ae===void 0&&(b.addEventListener("dispose",dt),Ae=new Map,k.programs=Ae,k.programVariants=new Map);let Je=Ae.get(be);if(Je!==void 0){if(k.currentProgram===Je&&k.lightsStateVersion===Me)return su(b,fe),Je}else fe.uniforms=te.getUniforms(b),z!==null&&b.isNodeMaterial&&z.build(b,$,fe),b.onBeforeCompile(fe,I),Je=te.acquireProgram(fe,be),Ae.set(be,Je),k.uniforms=fe.uniforms;let we=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(we.clippingPlanes=j.uniform),su(b,fe),k.needsLights=Ip(b),k.lightsStateVersion=Me,k.needsLights&&(we.ambientLightColor.value=V.state.ambient,we.lightProbe.value=V.state.probe,we.sunLights.value=V.state.sun,we.sunLightShadows.value=V.state.sunShadow,we.directionalLights.value=V.state.directional,we.directionalLightShadows.value=V.state.directionalShadow,we.spotLights.value=V.state.spot,we.spotLightShadows.value=V.state.spotShadow,we.rectAreaLights.value=V.state.rectArea,we.ltc_1.value=V.state.rectAreaLTC1,we.ltc_2.value=V.state.rectAreaLTC2,we.pointLights.value=V.state.point,we.pointLightShadows.value=V.state.pointShadow,we.hemisphereLights.value=V.state.hemi,we.sunShadowMatrix.value=V.state.sunShadowMatrix,we.sunShadowCascade.value=V.state.sunShadowCascade,we.directionalShadowMatrix.value=V.state.directionalShadowMatrix,we.spotLightMatrix.value=V.state.spotLightMatrix,we.spotLightMap.value=V.state.spotLightMap,we.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=nu(T.state.lightProbeGridArray),k.currentProgram=Je,k.uniformsList=null,Je}function Cp(b,L,$,k,V){let me=Le.get(b),Me=me.currentProgram.id+","+k+","+V,fe=me.programVariants.get(Me);return fe===void 0?(fe=Mr(b,L,$),me.programVariants.set(Me,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=k,me.toneMapping=V),fe}function iu(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=hr.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function su(b,L){let $=Le.get(b);$.outputColorSpace=L.outputColorSpace,$.batching=L.batching,$.batchingColor=L.batchingColor,$.instancing=L.instancing,$.instancingColor=L.instancingColor,$.instancingMorph=L.instancingMorph,$.skinning=L.skinning,$.morphTargets=L.morphTargets,$.morphNormals=L.morphNormals,$.morphColors=L.morphColors,$.morphTargetsCount=L.morphTargetsCount,$.numClippingPlanes=L.numClippingPlanes,$.numIntersection=L.numClipIntersection,$.vertexAlphas=L.vertexAlphas,$.vertexTangents=L.vertexTangents,$.toneMapping=L.toneMapping}function Rp(b,L,$,k,V){L.isScene!==!0&&(L=En),Be.resetTextureUnits();let me=L.fog,Me=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,fe=se===null?I.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:je.workingColorSpace,be=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ae=E.get(k.envMap||Me,be),ke=k.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Je=!!$.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),we=!!$.morphAttributes.position,Ke=!!$.morphAttributes.normal,Lt=!!$.morphAttributes.color,_t=ri;k.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(_t=I.toneMapping);let gt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,en=gt!==void 0?gt.length:0,Te=Le.get(k),an=T.state.lights;if(Ut===!0&&(fn===!0||b!==ee)){let wt=b===ee&&k.id===q;j.setState(k,b,wt)}let at=!1,ls=!1;k.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==an.state.version||V.isBatchedMesh&&Te.batching===!1||!V.isBatchedMesh&&Te.batching===!0||V.isBatchedMesh&&Te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Te.instancing===!1||!V.isInstancedMesh&&Te.instancing===!0||V.isSkinnedMesh&&Te.skinning===!1||!V.isSkinnedMesh&&Te.skinning===!0||V.isInstancedMesh&&Te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Te.instancingMorph===!1&&V.morphTexture!==null||Te.envMap!==Ae||k.fog===!0&&Te.fog!==me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==j.numPlanes||Te.numIntersection!==j.numIntersection)||Te.vertexAlphas!==ke||Te.vertexTangents!==Je||Te.morphTargets!==we||Te.morphNormals!==Ke||Te.morphColors!==Lt||Te.morphTargetsCount!==en||Te.numLightProbeGrids!==nu(T.state.lightProbeGridArray)?at=!0:(Te.outputColorSpace!==fe||Te.toneMapping!==_t)&&(ls=!0):(at=!0,Te.__version=k.version);let tn=Te.currentProgram;(at===!0||ls===!0)&&(tn=ls===!0?Cp(k,L,V,fe,_t):Mr(k,L,V),z&&k.isNodeMaterial&&z.onUpdateProgram(k,tn,Te));let Aa=!1,Oi=!1,cs=!1,it=tn.getUniforms(),jt=Te.uniforms;if(ge.useProgram(tn.program)&&(Aa=!0,Oi=!0,cs=!0),k.id!==q&&(q=k.id,Oi=!0),Aa||ee!==b){ge.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),it.setValue(U,"projectionMatrix",b.projectionMatrix),it.setValue(U,"viewMatrix",b.matrixWorldInverse);let Wt=it.map.cameraPosition;Wt!==void 0&&Wt.setValue(U,jn.setFromMatrixPosition(b.matrixWorld)),vt.logarithmicDepthBuffer&&it.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&it.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),ee!==b&&(ee=b,Oi=!0,cs=!0)}if(Te.needsLights&&(an.state.sunShadowMap.length>0&&it.setValue(U,"sunShadowMap",an.state.sunShadowMap,Be),an.state.directionalShadowMap.length>0&&it.setValue(U,"directionalShadowMap",an.state.directionalShadowMap,Be),an.state.spotShadowMap.length>0&&it.setValue(U,"spotShadowMap",an.state.spotShadowMap,Be),an.state.pointShadowMap.length>0&&it.setValue(U,"pointShadowMap",an.state.pointShadowMap,Be)),V.isSkinnedMesh){it.setOptional(U,V,"bindMatrix"),it.setOptional(U,V,"bindMatrixInverse");let wt=V.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),it.setValue(U,"boneTexture",wt.boneTexture,Be))}V.isBatchedMesh&&(it.setOptional(U,V,"batchingTexture"),it.setValue(U,"batchingTexture",V._matricesTexture,Be),it.setOptional(U,V,"batchingIdTexture"),it.setValue(U,"batchingIdTexture",V._indirectTexture,Be),it.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&it.setValue(U,"batchingColorTexture",V._colorsTexture,Be));let kn=$.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&Q.update(V,$,tn),(Oi||Te.receiveShadow!==V.receiveShadow)&&(Te.receiveShadow=V.receiveShadow,it.setValue(U,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null&&(jt.envMapIntensity.value=L.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=fy()),Oi){if(it.setValue(U,"toneMappingExposure",I.toneMappingExposure),Te.needsLights&&Pp(jt,cs),me&&k.fog===!0&&ce.refreshFogUniforms(jt,me),ce.refreshMaterialUniforms(jt,k,ve,Ie,T.state.transmissionRenderTarget[b.id]),Te.needsLights&&Te.numLightProbeGrids>0){let wt=M,Wt=0;for(let pi of T.state.lightProbeGridArray)pi.texture!==null&&(wt.textures[Wt]=pi.texture,wt.min[Wt]=pi.boundingBox.min,wt.max[Wt]=pi.boundingBox.max,wt.resolution[Wt]=pi.resolution,Wt++);for(let pi in wt)wt[pi].length=Wt;jt.probesSH.value=wt.textures,jt.probesMin.value=wt.min,jt.probesMax.value=wt.max,jt.probesResolution.value=wt.resolution}hr.upload(U,iu(Te),jt,Be)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(hr.upload(U,iu(Te),jt,Be),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&it.setValue(U,"center",V.center),it.setValue(U,"modelViewMatrix",V.modelViewMatrix),it.setValue(U,"normalMatrix",V.normalMatrix),it.setValue(U,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let wt=k.uniformsGroups;for(let Wt=0,pi=wt.length;Wt<pi;Wt++){let au=wt[Wt];Re.update(au,tn),Re.bind(au,tn)}}return tn}function Pp(b,L){b.ambientLightColor.needsUpdate=L,b.lightProbe.needsUpdate=L,b.sunLights.needsUpdate=L,b.sunLightShadows.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function Ip(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(b,L,$){let k=Le.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Le.get(b.texture).__webglTexture=L,Le.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:$,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,L){let $=Le.get(b);$.__webglFramebuffer=L,$.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(b,L=0,$=0){se=b,Y=L,W=$;let k=null,V=!1,me=!1;if(b){let fe=Le.get(b);if(fe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(U.FRAMEBUFFER,fe.__webglFramebuffer),ne.copy(b.viewport),Ee.copy(b.scissor),Fe=b.scissorTest,ge.viewport(ne),ge.scissor(Ee),ge.setScissorTest(Fe),q=-1;return}else if(fe.__webglFramebuffer===void 0)Be.setupRenderTarget(b);else if(fe.__hasExternalTextures)Be.rebindTextures(b,Le.get(b.texture).__webglTexture,Le.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ke=b.depthTexture;if(fe.__boundDepthTexture!==ke){if(ke!==null&&Le.has(ke)&&(b.width!==ke.image.width||b.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(b)}}let be=b.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let Ae=Le.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ae[L])?k=Ae[L][$]:k=Ae[L],V=!0):b.samples>0&&Be.useMultisampledRTT(b)===!1?k=Le.get(b).__webglMultisampledFramebuffer:Array.isArray(Ae)?k=Ae[$]:k=Ae,ne.copy(b.viewport),Ee.copy(b.scissor),Fe=b.scissorTest}else ne.copy(Ne).multiplyScalar(ve).floor(),Ee.copy(ut).multiplyScalar(ve).floor(),Fe=mt;if($!==0&&(k=O),ge.bindFramebuffer(U.FRAMEBUFFER,k)&&ge.drawBuffers(b,k),ge.viewport(ne),ge.scissor(Ee),ge.setScissorTest(Fe),V){let fe=Le.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,fe.__webglTexture,$)}else if(me){let fe=L;for(let be=0;be<b.textures.length;be++){let Ae=Le.get(b.textures[be]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+be,Ae.__webglTexture,$,fe)}}else if(b!==null&&$!==0){let fe=Le.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fe.__webglTexture,$)}q=-1};function ru(b){let L=Le.get(b);return(L.__readFormat!==b.format||L.__readType!==b.type)&&(L.__readFormat=b.format,L.__readType=b.type,L.__formatReadable=vt.textureFormatReadable(b.format),L.__typeReadable=vt.textureTypeReadable(b.type)),L}this.readRenderTargetPixels=function(b,L,$,k,V,me,Me,fe=0){if(!(b&&b.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Le.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me],Array.isArray(be)&&(be=be[0])),be){ge.bindFramebuffer(U.FRAMEBUFFER,be);try{let Ae=b.textures[fe],ke=Ae.format,Je=Ae.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let we=ru(Ae);if(we.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-k&&$>=0&&$<=b.height-V&&U.readPixels(L,$,k,V,le.convert(ke),le.convert(Je),me)}finally{let Ae=se!==null?Le.get(se).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(b,L,$,k,V,me,Me,fe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Le.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me],Array.isArray(be)&&(be=be[0])),be)if(L>=0&&L<=b.width-k&&$>=0&&$<=b.height-V){ge.bindFramebuffer(U.FRAMEBUFFER,be);let Ae=b.textures[fe],ke=Ae.format,Je=Ae.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let we=ru(Ae);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ke),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(L,$,k,V,le.convert(ke),le.convert(Je),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Lt=se!==null?Le.get(se).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,Lt);let _t=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await vd(U,_t,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ke),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ke),U.deleteSync(_t),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,L=null,$=0){let k=Math.pow(2,-$),V=Math.floor(b.image.width*k),me=Math.floor(b.image.height*k),Me=L!==null?L.x:0,fe=L!==null?L.y:0;Be.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Me,fe,V,me),ge.unbindTexture()},this.copyTextureToTexture=function(b,L,$=null,k=null,V=0,me=0){let Me,fe,be,Ae,ke,Je,we,Ke,Lt,_t=b.isCompressedTexture?b.mipmaps[me]:b.image;if($!==null)Me=$.max.x-$.min.x,fe=$.max.y-$.min.y,be=$.isBox3?$.max.z-$.min.z:1,Ae=$.min.x,ke=$.min.y,Je=$.isBox3?$.min.z:0;else{let it=Math.pow(2,-V);Me=Math.floor(_t.width*it),fe=Math.floor(_t.height*it),b.isDataArrayTexture?be=_t.depth:b.isData3DTexture?be=Math.floor(_t.depth*it):be=1,Ae=0,ke=0,Je=0}k!==null?(we=k.x,Ke=k.y,Lt=k.z):(we=0,Ke=0,Lt=0);let gt=le.convert(L.format),en=le.convert(L.type),Te;L.isData3DTexture?(Be.setTexture3D(L,0),Te=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Be.setTexture2DArray(L,0),Te=U.TEXTURE_2D_ARRAY):(Be.setTexture2D(L,0),Te=U.TEXTURE_2D),ge.activeTexture(U.TEXTURE0),ge.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),ge.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ge.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let an=ge.getParameter(U.UNPACK_ROW_LENGTH),at=ge.getParameter(U.UNPACK_IMAGE_HEIGHT),ls=ge.getParameter(U.UNPACK_SKIP_PIXELS),tn=ge.getParameter(U.UNPACK_SKIP_ROWS),Aa=ge.getParameter(U.UNPACK_SKIP_IMAGES);ge.pixelStorei(U.UNPACK_ROW_LENGTH,_t.width),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t.height),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,Ae),ge.pixelStorei(U.UNPACK_SKIP_ROWS,ke),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,Je);let Oi=b.isDataArrayTexture||b.isData3DTexture,cs=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let it=Le.get(b),jt=Le.get(L),kn=Le.get(it.__renderTarget),wt=Le.get(jt.__renderTarget);ge.bindFramebuffer(U.READ_FRAMEBUFFER,kn.__webglFramebuffer),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Wt=0;Wt<be;Wt++)Oi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.get(b).__webglTexture,V,Je+Wt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.get(L).__webglTexture,me,Lt+Wt)),U.blitFramebuffer(Ae,ke,Ae+Me,ke+fe,we,Ke,we+Me,Ke+fe,U.DEPTH_BUFFER_BIT,U.NEAREST);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||Le.has(b)){let it=Le.get(b),jt=Le.get(L);ge.bindFramebuffer(U.READ_FRAMEBUFFER,C),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let kn=0;kn<be;kn++)Oi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,it.__webglTexture,V,Je+kn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,it.__webglTexture,V),cs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,jt.__webglTexture,me,Lt+kn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,jt.__webglTexture,me),V!==0?U.blitFramebuffer(Ae,ke,Ae+Me,ke+fe,we,Ke,we+Me,Ke+fe,U.COLOR_BUFFER_BIT,U.NEAREST):cs?U.copyTexSubImage3D(Te,me,we,Ke,Lt+kn,Ae,ke,Me,fe):U.copyTexSubImage2D(Te,me,we,Ke,Ae,ke,Me,fe);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else cs?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Te,me,we,Ke,Lt,Me,fe,be,gt,en,_t.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(Te,me,we,Ke,Lt,Me,fe,be,gt,_t.data):U.texSubImage3D(Te,me,we,Ke,Lt,Me,fe,be,gt,en,_t):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,we,Ke,Me,fe,gt,en,_t.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,we,Ke,_t.width,_t.height,gt,_t.data):U.texSubImage2D(U.TEXTURE_2D,me,we,Ke,Me,fe,gt,en,_t);ge.pixelStorei(U.UNPACK_ROW_LENGTH,an),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,at),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,ls),ge.pixelStorei(U.UNPACK_SKIP_ROWS,tn),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,Aa),me===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(Te),ge.unbindTexture()},this.initRenderTarget=function(b){Le.get(b).__webglFramebuffer===void 0&&Be.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Be.setTextureCube(b,0):b.isData3DTexture?Be.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Be.setTexture2DArray(b,0):Be.setTexture2D(b,0),ge.unbindTexture()},this.resetState=function(){Y=0,W=0,se=null,ge.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var of={type:"change"},xh={type:"start"},cf={type:"end"},Al=new Si,lf=new on,py=Math.cos(70*ai.DEG2RAD),kt=new N,mn=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_h=1e-6,Cl=class extends ia{constructor(e,t=null){super(e,t),this.state=lt.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ji.ROTATE,MIDDLE:Ji.DOLLY,RIGHT:Ji.PAN},this.touches={ONE:Ki.ROTATE,TWO:Ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new vn,this._lastTargetPosition=new N,this._quat=new vn().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sr,this._sphericalDelta=new sr,this._scale=1,this._panOffset=new N,this._rotateStart=new Ce,this._rotateEnd=new Ce,this._rotateDelta=new Ce,this._panStart=new Ce,this._panEnd=new Ce,this._panDelta=new Ce,this._dollyStart=new Ce,this._dollyEnd=new Ce,this._dollyDelta=new Ce,this._dollyDirection=new N,this._mouse=new Ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gy.bind(this),this._onPointerDown=my.bind(this),this._onPointerUp=_y.bind(this),this._onContextMenu=wy.bind(this),this._onMouseWheel=vy.bind(this),this._onKeyDown=by.bind(this),this._onTouchStart=My.bind(this),this._onTouchMove=Sy.bind(this),this._onMouseDown=xy.bind(this),this._onMouseMove=yy.bind(this),this._interceptControlDown=Ty.bind(this),this._interceptControlUp=Ey.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=lt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(of),this.update(),this.state=lt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;kt.copy(t).sub(this.target),kt.applyQuaternion(this._quat),this._spherical.setFromVector3(kt),this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=mn:i>Math.PI&&(i-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(kt.setFromSpherical(this._spherical),kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=kt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Al.origin.copy(this.object.position),Al.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Al.direction))<py?this.object.lookAt(this.target):(lf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Al.intersectPlane(lf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>_h||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_h||this._lastTargetPosition.distanceToSquared(this.target)>_h?(this.dispatchEvent(of),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?mn/60*this.autoRotateSpeed*e:mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kt.setFromMatrixColumn(t,0),kt.multiplyScalar(-e),this._panOffset.add(kt)}_panUp(e,t){this.screenSpacePanning===!0?kt.setFromMatrixColumn(t,1):(kt.setFromMatrixColumn(t,0),kt.crossVectors(this.object.up,kt)),kt.multiplyScalar(e),this._panOffset.add(kt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;kt.copy(s).sub(this.target);let r=kt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function my(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function gy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function _y(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cf),this.state=lt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function xy(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=lt.DOLLY;break;case Ji.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=lt.ROTATE}break;case Ji.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=lt.PAN}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(xh)}function yy(n){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function vy(n){this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(n.preventDefault(),this.dispatchEvent(xh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(cf))}function by(n){this.enabled!==!1&&this._handleKeyDown(n)}function My(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ki.ROTATE:if(this.enableRotate===!1){this.state=lt.NONE;break}this._handleTouchStartRotate(n),this.state=lt.TOUCH_ROTATE;break;case Ki.PAN:if(this.enablePan===!1){this.state=lt.NONE;break}this._handleTouchStartPan(n),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case Ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=lt.TOUCH_DOLLY_PAN;break;case Ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(xh)}function Sy(n){switch(this._trackPointer(n),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=lt.NONE}}function wy(n){this.enabled!==!1&&n.preventDefault()}function Ty(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ey(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ms(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var es=0,Ay=1,Cy=2,Ry=3,Ri=4,hf=["socken","waesche","decke","korb","buecher","schuhe"];function yh(n,e,t,i,s,r){let a=n*e,o=new Float64Array(a).fill(1/0),l=new Int32Array(a).fill(-1),c=[];for(let m of t)o[m]=0,c.push(m);let h=new Uint8Array(a);for(;c.length;){let m=0;for(let _=1;_<c.length;_++)o[c[_]]<o[c[m]]&&(m=_);let f=c.splice(m,1)[0];if(h[f])continue;if(h[f]=1,i(f)){let _=[];for(let u=f;u!==-1;u=l[u])_.push(u);return _.reverse()}let d=f%n,g=f/n|0;for(let[_,u]of[[1,0],[-1,0],[0,1],[0,-1]]){let p=d+_,y=g+u;if(p<0||y<0||p>=n||y>=e)continue;let w=y*n+p;if(h[w]||s(w)&&!i(w))continue;let M=o[f]+r(f,w);M<o[w]&&(o[w]=M,l[w]=f,c.push(w))}}return null}function Py(n,e){let t=0,i=1;return n>=3&&e()<Math.min(.5,.1+.05*n)&&(t=1),n>=8&&e()<Math.min(.4,.03*n)&&t++,n>=5&&e()<Math.min(.4,.03*n)&&(i=2),n>=14&&e()<.25&&(i=3),{alts:t,spawns:i}}function Iy(n,e){for(let t=0;t<60;t++){let i=Ly(n,e+t*7919);if(i)return i}throw new Error("Keine Karte gefunden")}function Ly(n,e){let t=Ms(e),i=7+Math.min(4,Math.floor(n/3)),s=5+Math.min(2,Math.floor(n/4)),r=2*i+1,a=2*s+1,o=Py(n,t),l=(O,C)=>C*i+O,c=new Set,h=new Map,m=(O,C)=>{let H=O<C?O*9999+C:C*9999+O;return h.has(H)||h.set(H,1+t()*5),h.get(H)},f=Math.floor(t()*s),d=Math.floor(t()*s),g=[l(0,f)],_=2+Math.floor(t()*2)+(i>=9?1:0);for(let O=0;O<_;O++){let C=(O+1)/(_+1),H=Math.max(1,Math.min(i-2,Math.round(C*(i-1)+(t()-.5)*2))),Y=O%2===0==f<s/2?s-1-Math.floor(t()*2):Math.floor(t()*2);g.push(l(H,Y))}g.push(l(i-1,d));let u=[g[0]];for(let O=1;O<g.length;O++){let C=new Set(u),H=g[O];if(C.has(H))return null;let Y=yh(i,s,[u[u.length-1]],W=>W===H,W=>C.has(W),m);if(!Y)return null;u=u.concat(Y.slice(1))}if(u.indexOf(l(i-1,d))!==u.length-1||u.length<i+3)return null;u.forEach(O=>c.add(O));let p=[[0,2*f+1]],y=[r-1,2*d+1],w=[{spawn:0,nodes:u}],M=0;for(let O=0;O<30&&M<o.alts;O++){let C=Math.floor(t()*(u.length-4)),H=C+3+Math.floor(t()*Math.min(8,u.length-C-3));if(H>=u.length)continue;let Y=u[C],W=u[H],se=yh(i,s,[Y],q=>q===W,q=>c.has(q)&&q!==Y,m);if(!(!se||se.length<4||se.length>(H-C+1)*2.2+2)){se.slice(1,-1).forEach(q=>c.add(q));for(let q of w.slice()){let ee=q.nodes.indexOf(Y),ne=q.nodes.indexOf(W);ee>=0&&ne>ee&&w.push({spawn:q.spawn,nodes:[...q.nodes.slice(0,ee),...se,...q.nodes.slice(ne+1)]})}M++}}let A=1;for(let O=0;O<30&&A<o.spawns;O++){let C=t()<.5,H=1+Math.floor(t()*(i-3)),Y=C?0:s-1,W=l(H,Y);if(c.has(W))continue;let se=[2*H+1,C?0:a-1];if(p.some(Z=>Z[0]===se[0]&&Z[1]===se[1]))continue;let q=new Set(u),ee=new Set(u.slice(1,Math.floor(u.length*.75))),ne=yh(i,s,[W],Z=>ee.has(Z),Z=>c.has(Z),m);if(!ne||ne.length<3)continue;ne.slice(0,-1).forEach(Z=>c.add(Z));let Ee=ne[ne.length-1],Fe=p.length;p.push(se);for(let Z of w.slice()){if(Z.spawn!==0)continue;let _e=Z.nodes.indexOf(Ee);_e>=0&&w.push({spawn:Fe,nodes:[...ne.slice(0,-1),...Z.nodes.slice(_e)]})}A++}let T=new Uint8Array(r*a),x=(O,C)=>C*r+O,S=O=>{let C=[p[O.spawn]],H=O.nodes[0],Y=2*(H%i)+1,W=2*Math.floor(H/i)+1;C.push([Y,W]);for(let se=1;se<O.nodes.length;se++){let q=O.nodes[se],ee=2*(q%i)+1,ne=2*Math.floor(q/i)+1;C.push([(Y+ee)/2,(W+ne)/2],[ee,ne]),Y=ee,W=ne}return C.push(y),C},B=w.map(S);for(let O of B)for(let[C,H]of O)T[x(C,H)]=Ay;p.forEach(([O,C])=>T[x(O,C)]=Cy),T[x(y[0],y[1])]=Ry;let I=[],F=.1+t()*.05;for(let O=0;O<r*a;O++)T[O]!==es||t()>=F||(T[O]=Ri,I.push({x:O%r,y:Math.floor(O/r),kind:hf[Math.floor(t()*hf.length)],rot:t()*Math.PI*2,v:t()}));let z=new Set(B.map(O=>O.map(C=>C.join(",")).join(";"))).size;return{night:n,seed:e,W:r,H:a,grid:T,clutter:I,spawns:p,goal:y,routes:w.map((O,C)=>({spawn:O.spawn,tiles:B[C],len:B[C].length})),branches:z}}var hi={licht:{name:"Licht",color:"#ffd27a"},funken:{name:"Funken",color:"#ff9ad5"},waerme:{name:"W\xE4rme",color:"#ff8a4c"}},Ct={nachtlicht:{name:"Nachtlicht",cost:50,dtype:"licht",dmg:10,rate:1.3,range:2.6,kind:"bolt",color:16765562,desc:"Kleines warmes Licht. Schie\xDFt schnell auf einen Geist.",paths:{a:{name:"Geschwisterlicht",desc:"Schie\xDFt auf 2 Geister gleichzeitig, auf Stufe IV auf 3."},b:{name:"Nachgl\xFChen",desc:"Treffer brennen nach: 3 s lang zus\xE4tzlicher Licht-Schaden."}}},lampe:{name:"Taschenlampe",cost:120,dtype:"licht",dmg:46,rate:.42,range:4.6,kind:"beam",color:16774864,desc:"Starker Strahl, gro\xDFe Reichweite, langsam. Zielt auf den st\xE4rksten Geist.",paths:{a:{name:"Unterm Bett nachsehen",desc:"Doppelter Schaden, gegen Albtr\xE4ume dreifach."},b:{name:"R\xF6ntgenblick",desc:"Der Strahl geht durch und trifft alles auf seiner Linie."}}},kette:{name:"Lichterkette",cost:90,dtype:"funken",dmg:9,rate:.9,range:2.8,kind:"chain",chain:3,color:16751317,desc:"Funken springen von Geist zu Geist. Brechen Schilde doppelt so schnell.",paths:{a:{name:"Ganzer Weihnachtsbaum",desc:"Springt zu 2 Geistern mehr, auf Stufe IV zu 4 mehr."},b:{name:"Sicherung raus",desc:"Vierfacher Schaden an Schilden, bet\xE4ubt kurz."}}},atem:{name:"Ruhiger Atem",cost:65,dtype:null,dmg:0,rate:.25,range:2.1,kind:"aura",slow:.2,color:8378568,desc:"Macht keinen Schaden, bremst aber Geister in der N\xE4he um 20 %.",paths:{a:{name:"Bauchatmung",desc:"Deutlich gr\xF6\xDFere Reichweite."},b:{name:"Luft anhalten",desc:"H\xE4lt alle 4 s den st\xE4rksten Geist in Reichweite kurz ganz an."}}},waerme:{name:"W\xE4rmflasche",cost:85,dtype:"waerme",dmg:13,rate:.8,range:1.6,kind:"splash",color:16747084,desc:"Kurze Reichweite, w\xE4rmt alle Geister rundherum. Gut gegen Gruppen.",paths:{a:{name:"Kuschelh\xF6hle",desc:"Gr\xF6\xDFerer Bereich."},b:{name:"Frisch aufgebr\xFCht",desc:"Halb so viel mehr Schaden."}}},tagebuch:{name:"Tagebuch",cost:75,dtype:null,dmg:0,rate:0,range:2.4,kind:"support",mark:.25,color:13215999,desc:"Deckt unsichtbare Geister auf. Geister in Reichweite nehmen 25 % mehr Schaden.",paths:{a:{name:"Gedankenkarte",desc:"Gr\xF6\xDFere Reichweite."},b:{name:"Schwarz auf Wei\xDF",desc:"Geister nehmen noch mehr Schaden (+20 %)."}}}},vh=["nachtlicht","atem","kette","waerme","lampe","tagebuch"],Pi=4;function bh(n,e,t=null){let i=Ct[n],s=e-1,r={dtype:i.dtype,dmg:i.dmg*Math.pow(1.5,s),rate:i.rate*(1+.1*s),range:i.range*(1+.08*s),slow:i.slow?Math.min(.35,i.slow+.05*s):0,chain:i.chain||0,mark:i.mark?i.mark+.05*s:0,targets:1,burn:0,bossMul:1,pierce:!1,shieldMul:n==="kette"?2:1,stun:0,pause:0},a=e>=3?t:null,o=e>=4;return n==="nachtlicht"&&a==="a"&&(r.targets=o?3:2,r.dmg*=.85),n==="nachtlicht"&&a==="b"&&(r.burn=r.dmg*(o?.5:.4)),n==="lampe"&&a==="a"&&(r.dmg*=2,r.bossMul=1.5),n==="lampe"&&a==="b"&&(r.pierce=!0,r.range*=1.1),n==="kette"&&a==="a"&&(r.chain+=o?4:2),n==="kette"&&a==="b"&&(r.shieldMul=4,r.stun=o?.5:.3),n==="atem"&&a==="a"&&(r.range*=1.4),n==="atem"&&a==="b"&&(r.pause=o?1.5:1),n==="waerme"&&a==="a"&&(r.range*=1.35),n==="waerme"&&a==="b"&&(r.dmg*=1.5),n==="tagebuch"&&a==="a"&&(r.range*=1.4),n==="tagebuch"&&a==="b"&&(r.mark+=.2),r}var Dy=(n,e)=>Math.round(Ct[n].cost*(.75+.35*e)),Mh=n=>Math.round(n*.7),Qe={gruebel:{name:"Gr\xFCbelgeist",hp:32,speed:1,reward:4,harm:1,size:.42,color:15659775,res:{},info:"Ganz normaler Geist."},fluester:{name:"Fl\xFCstern",hp:16,speed:1.9,reward:2,harm:1,size:.3,color:12179455,res:{waerme:.6},info:"Klein und schnell. W\xE4rme erwischt es schlecht."},zweifel:{name:"Zweifel",hp:46,speed:1.05,reward:5,harm:1,size:.45,color:13234360,res:{funken:1.3},splits:2,info:"Teilt sich beim Aufl\xF6sen in zwei Fl\xFCstern."},schatten:{name:"Schatten",hp:120,speed:.62,reward:9,harm:2,size:.55,color:3812693,res:{licht:.5,waerme:1.5},slowRes:.5,info:"Z\xE4h. Halbiert Licht, anf\xE4llig f\xFCr W\xE4rme. Kostet 2 Ruhe."},wolke:{name:"Sorgenwolke",hp:170,speed:.55,reward:8,harm:2,size:.7,color:9147320,res:{funken:.6,licht:1.25},burst:5,info:"Gro\xDF und langsam. Platzt beim Aufl\xF6sen in 5 Fl\xFCstern."},abwehr:{name:"Abwehr",hp:60,speed:.9,reward:7,harm:1,size:.48,color:10470360,res:{waerme:.8},shield:.8,info:"Tr\xE4gt einen Schild. Funken brechen ihn schneller."},schleife:{name:"Gr\xFCbelschleife",hp:70,speed:.85,reward:8,harm:1,size:.46,color:8380592,res:{licht:.75,funken:1.3},heal:.06,info:"Heilt Geister in ihrer N\xE4he. Anf\xE4llig f\xFCr Funken."},verdraengt:{name:"Verdr\xE4ngung",hp:55,speed:1.1,reward:7,harm:1,size:.44,color:14341887,res:{},invisible:!0,info:"Unsichtbar. Nur in Reichweite eines Tagebuchs angreifbar."},grossalb:{name:"Der gro\xDFe Albtraum",hp:650,speed:.4,reward:200,harm:10,size:1.3,color:3803158,res:{licht:.8},slowRes:1,boss:!0,summon:!0,summonAt:[.75,.5,.25],info:"Endgegner der letzten Nacht. Ruft dreimal Verst\xE4rkung. Kostet 10 Ruhe."},gold:{name:"Guter Gedanke",hp:34,speed:2.5,reward:0,harm:0,size:.36,color:16767050,res:{},gold:!0,info:"Selten und schnell. Erwischst du ihn, gibt es viel Mut. Sonst ist er einfach weg."},albtraum:{name:"Albtraum",hp:650,speed:.48,reward:40,harm:5,size:.85,color:5902368,res:{licht:.8},slowRes:1,boss:!0,summon:!0,info:"Boss. L\xE4sst sich nicht bremsen und ruft Geister herbei. Kostet 5 Ruhe."}},Ss=["Hab ich den Herd ausgemacht?","Was, wenn alle \xFCber mich reden?","Morgen wird schrecklich.","Das war so peinlich damals.","Du schaffst das eh nicht.","Warum hast du das gesagt?","Was war das f\xFCr ein Ger\xE4usch?","Noch 4 Stunden Schlaf. Noch 3 \u2026","Die Mail klang irgendwie sauer.","Und wenn es doch was Schlimmes ist?","Alle anderen haben es im Griff.","Hast du abgeschlossen?"],Zn={klar:{name:"Klare Nacht",info:"Nichts Besonderes."},vollmond:{name:"Vollmond",info:"Licht-T\xFCrme reichen 15 % weiter."},gewitter:{name:"Gewitter",info:"Funken springen einmal mehr."},regen:{name:"Regen",info:"Alles ist ruhiger: Geister 8 % langsamer."},nebel:{name:"Nebel",info:"Alle T\xFCrme reichen 8 % weniger weit, daf\xFCr gibt es 15 % mehr Mut pro Geist."}},zt={msg:{name:"Nachricht",info:"Geister in der N\xE4he werden 6 s lang 40 % schneller.",fx:"+40 % Tempo",color:7321855,dur:6,every:3.5,from:2,w:3},call:{name:"Anruf",info:"Geister in der N\xE4he bekommen 10 s lang ein Schild von 30 % ihrer Leben.",fx:"Schild 30 %",color:7332e3,dur:10,every:5,from:3,w:2},feed:{name:"Feed",info:"Geister in der N\xE4he werden 8 s lang unsichtbar. Das Tagebuch deckt sie auf.",fx:"unsichtbar",color:16747216,dur:8,every:5,from:4,w:2},news:{name:"Push-News",info:"Heilt Geister in der N\xE4he um 20 % und gibt ihnen 6 s lang 30 % weniger Schaden.",fx:"+20 % Heilung, \u221230 % Schaden",color:16738906,dur:6,every:4.5,from:5,w:2},alarm:{name:"Wecker",info:"Klingelt laut: Alle Geister auf dem Feld werden 12 s lang 25 % schneller.",fx:"alle +25 % Tempo",color:16765530,dur:12,every:9,from:8,w:1.5,global:!0}},fr=2.5;function Ny(n,e){if(n<=1)return"klar";let t=Ms(e^5369127)();return t<.4?"klar":t<.55?"vollmond":t<.7?"gewitter":t<.85?"regen":"nebel"}var ci={klopf:{name:"Ein Gedanke klopft an",info:"Lass ihn rein: +{mut} Mut, aber bis zum Ende der Nacht kommen in jeder Welle 2 Schatten mehr.",mut:n=>30+6*n},tee:{name:"Tee kochen",info:"Kurz aufstehen und Tee machen: +2 Ruhe f\xFCr {cost} Mut.",cost:n=>20+4*n},fenster:{name:"Fenster auf",info:"Frische Luft: Die n\xE4chste Welle ist 15 % langsamer. Kostet {cost} Mut.",cost:n=>15+3*n},fotos:{name:"Alte Fotos",info:"Sch\xF6ne Erinnerungen: Alle T\xFCrme machen in der n\xE4chsten Welle 20 % mehr Schaden. Kostet 1 Ruhe."},gruebeln:{name:"Lieber gr\xFCbeln",info:"Statt zu schlafen nachdenken: +{mut} Mut, aber die n\xE4chste Welle hat 20 % mehr Leben.",mut:n=>50+8*n}},uf=["klopf","tee","fenster","fotos","gruebeln"],Uy=(n,e)=>({mut:ci[n].mut?ci[n].mut(e):0,cost:ci[n].cost?ci[n].cost(e):0}),Nn={kissen:{name:"Kuschelkissen",info:"Nachtlichter reichen 12 % weiter."},sterne:{name:"Leuchtsterne",info:"Licht macht 10 % mehr Schaden."},socken:{name:"Kuschelsocken",info:"W\xE4rme macht 15 % mehr Schaden."},spieluhr:{name:"Spieluhr",info:"Ruhiger Atem bremst 5 Prozentpunkte mehr."},kerze:{name:"Teelicht",info:"Lichterketten springen einmal mehr."},lesezeichen:{name:"Lesezeichen",info:"Tageb\xFCcher reichen 15 % weiter."},teddy:{name:"Teddy",info:"Die erste Welle jeder Nacht ist 20 % langsamer."},kakao:{name:"Kakao",info:"Jede Nacht startest du mit 2 Ruhe mehr."},stein:{name:"Gl\xFCcksstein",info:"Geister geben 15 % mehr Mut."},werkzeug:{name:"Schraubenzieher",info:"Verbessern kostet 10 % weniger."},spardose:{name:"Spardose",info:"Jede Nacht startest du mit 30 Mut mehr."}};function pf(n,e,t=[]){let i=Ms(e^31249^n*131),s=[],r={};for(let a of t)r[a]=(r[a]||0)+1;for(;s.length<3;){let a=Object.keys(Nn).filter(h=>!s.includes(h)),o=a.map(h=>Math.pow(1/3,r[h]||0)),l=i()*o.reduce((h,m)=>h+m,0),c=a[a.length-1];for(let h=0;h<a.length;h++)if(l-=o[h],l<=0){c=a[h];break}s.push(c)}return s}function Fy(n){let e={},t={};for(let i of n)e[i]=(e[i]||0)+1;for(let i in e)t[i]=2*(1-Math.pow(.5,e[i]));return t}var Sh=6;function mf(n){let e=2166136261;for(let t of"nachtlicht-"+n)e^=t.charCodeAt(0),e=Math.imul(e,16777619);return e>>>0}var ui=15;function gf(n){return 5+Math.min(5,Math.floor(n/2))}var Oy=n=>110+20*Math.min(n-1,12),_f=n=>Math.round(.2*(n.mut+n.towers.reduce((e,t)=>e+t.spent,0)));var wh=n=>10+4*n,By=[["gruebel",1,1,5],["fluester",1,2,3],["zweifel",2,1,2],["schatten",2,3,1.5],["wolke",4,2,.8],["abwehr",3,2,1.2],["schleife",5,2,1],["verdraengt",5,3,1]],df={hpNight:1.12,hpWave:.2};function ky(n,e,t,i=1,s=1){let r=gf(n),a=Math.pow(df.hpNight,n-1)*(1+df.hpWave*(e-1)),o=Math.max(3,Math.round((6+2*e+Math.floor(n*.8))*s)),l=Math.max(3,Math.round(o*i)),c=By.filter(([,g,_])=>n>g||n===g&&e>=_).map(([g,,,_])=>[g,_]),h=c.reduce((g,_)=>g+_[1],0),m=[],f=0,d=t()<.35;for(let g=0;g<l;g++){let _=t()*h,u=c[0][0];for(let[y,w]of c)if((_-=w)<0){u=y;break}m.push(g<o?[f,u,a]:[f,u,a,1]);let p=Qe[u].hp>100?1.2:0;f+=p+(d?g%5===4?3.2:.35:Math.max(.45,1.1-n*.03-e*.02))}return e===r&&n===ui?(m.push([f+2,"albtraum",a*(.7+n*.08)]),m.push([f+14,"grossalb",a*(.7+n*.08)*2.6])):e===r&&m.push([f+2,"albtraum",a*(n===1?.45:.7+n*.08)]),m}var Dn={easy:{name:"Einfach",info:"Weniger Geister, keine mitwachsenden Wellen, schw\xE4chere und k\xFCrzere Handy-Buffs, 25 Ruhe.",lvl:0,count:.75,adapt:!1,max:1,buff:.7,dur:.5,ruhe:25},normal:{name:"Normal",info:"Wellen wachsen mit, bis 1,8-fach. Handy-Buffs wie gewohnt, 20 Ruhe.",lvl:1,count:1,adapt:!0,max:1.8,buff:1,dur:1,ruhe:20},hard:{name:"Hart",info:"25 % mehr Geister, Wellen wachsen bis 2,5-fach, Handy-Buffs 30 % st\xE4rker, 20 Ruhe.",lvl:2,count:1.25,adapt:!0,max:2.5,buff:1.3,dur:1,ruhe:20},nightmare:{name:"Nightmare",info:"50 % mehr Geister, Wellen wachsen bis 3-fach und werden nie kleiner, Handy-Buffs 30 % st\xE4rker und dauerhaft, 15 Ruhe.",lvl:3,count:1.5,adapt:!0,max:3,noDown:!0,buff:1.3,dur:1,perm:!0,ruhe:15}},Rl=["easy","normal","hard","nightmare"];function ff(n,e,t=1){if(!n||!n.length)return;let i=Math.max(1,Math.round(e*t)),s=n[n.length-1][0],r=n[0][2];for(let a=0;a<i;a++)n.push([s*(a+1)/(i+1)+.2,"schatten",r,1]);n.sort((a,o)=>a[0]-o[0])}var dr={target:.5,gain:2,step:.5,min:.7,max:2.5},ma=class{constructor(e,t,i=0,s={}){this.night=e,this.seed=t,this.daily=!!s.daily,this.diffId=this.daily||!Dn[s.diff]?"normal":s.diff,this.diff=Dn[this.diffId],this.charms=s.charms||[],this.cc=Fy(this.charms),this.weather=Ny(e,t),this.level=Iy(e,t),this.r=Ms(t^2654435769),this.mut=Oy(e)+i+30*(this.cc.spardose||0),this.maxRuhe=this.diff.ruhe+Math.round(2*(this.cc.kakao||0)),this.ruhe=this.maxRuhe,this.light={used:!1,t:0},this.phones=[],this.cleared=[],this.offer=null,this.nextMods={slow:0,dmg:0},this.waveMods={slow:0,dmg:0},this.wave=0,this.waves=gf(e),this.towers=[],this.ghosts=[],this.queue=[],this.waveTime=0,this.state="build",this.events=[],this.nextId=1,this.stats={killed:0,leaked:0,built:0,gold:0,cleared:0,light:0,phones:0},this.routesBySpawn=this.level.spawns.map((r,a)=>this.level.routes.filter(o=>o.spawn===a)),this.occupied=new Set,this.seen=new Set,this.scale=this.diff.adapt?Math.min(this.diff.max,Math.max(dr.min,s.scale||1)):1,this.prog=[],this.lastProg=null,this.extraShadows=0,this.preview=this.makeWave(1)}tileAt(e,t){let i=this.level;return e<0||t<0||e>=i.W||t>=i.H?-1:i.grid[t*i.W+e]}canBuild(e,t){return this.tileAt(e,t)===es&&!this.occupied.has(e+","+t)}towerAt(e,t){return this.towers.find(i=>i.x===e&&i.y===t)}stats_(e){return this.statsFor(e.type,e.level,e.path)}statsFor(e,t,i){let s=bh(e,t,i),r=this.cc,a=this.weather;return a==="vollmond"&&s.dtype==="licht"&&(s.range*=1.15),a==="nebel"&&(s.range*=.92),a==="gewitter"&&s.chain&&(s.chain+=1),e==="nachtlicht"&&r.kissen&&(s.range*=Math.pow(1.12,r.kissen)),s.dtype==="licht"&&r.sterne&&(s.dmg*=Math.pow(1.1,r.sterne),s.burn*=Math.pow(1.1,r.sterne)),s.dtype==="waerme"&&r.socken&&(s.dmg*=Math.pow(1.15,r.socken)),s.slow&&r.spieluhr&&(s.slow=Math.min(.45,s.slow+.05*r.spieluhr)),s.chain&&r.kerze&&(s.chain+=Math.round(r.kerze)),e==="tagebuch"&&r.lesezeichen&&(s.range*=Math.pow(1.15,r.lesezeichen)),this.state==="wave"&&this.waveMods.dmg&&(s.dmg*=1+this.waveMods.dmg,s.burn*=1+this.waveMods.dmg),s}upCost(e){return Math.round(Dy(e.type,e.level)*Math.pow(.9,this.cc.werkzeug||0))}clearCost(){return 25+5*this.night}clearClutter(e,t){let i=this.clearCost();return this.tileAt(e,t)!==Ri||this.mut<i||this.state==="won"||this.state==="lost"?!1:(this.mut-=i,this.level.grid[t*this.level.W+e]=es,this.cleared.push([e,t]),this.stats.cleared++,!0)}canLight(){return this.state==="wave"&&this.wave>=3&&!this.light.used}useLight(){return this.canLight()?(this.light.used=!0,this.light.t=5,this.stats.light++,this.events.push({t:"light"}),!0):!1}phoneAt(e,t){return this.phones.find(i=>i.x===e&&i.y===t)}dismissPhone(e){return this.phones.includes(e)?(this.phones=this.phones.filter(t=>t!==e),this.stats.phones++,this.events.push({t:"phoneOff",p:e}),!0):!1}waveRng(e,t){return Ms((this.seed^t)+e*7919)}rollOffer(){if(this.offer=null,this.night<2||this.wave>=this.waves)return;let e=this.waveRng(this.wave,65509);if(e()>.4)return;let t=uf[Math.floor(e()*uf.length)];this.offer={id:t,...Uy(t,this.night)}}canTakeOffer(){let e=this.offer;return!(!e||this.state!=="build"||e.cost&&this.mut<e.cost||e.id==="fotos"&&this.ruhe<=1)}answerOffer(e){let t=this.offer;if(!t||e&&!this.canTakeOffer())return!1;if(this.offer=null,!e)return!0;if(t.id==="klopf")this.mut+=t.mut,this.extraShadows+=2,ff(this.preview,2,this.scale);else if(t.id==="tee")this.mut-=t.cost,this.ruhe=Math.min(this.maxRuhe,this.ruhe+2);else if(t.id==="fenster")this.mut-=t.cost,this.nextMods.slow=.15;else if(t.id==="fotos")this.ruhe-=1,this.nextMods.dmg=.2;else if(t.id==="gruebeln"){this.mut+=t.mut;for(let i of this.preview)i[2]*=1.2}return!0}build(e,t,i){let s=Ct[e].cost;if(!this.canBuild(t,i)||this.mut<s||this.state==="won"||this.state==="lost")return null;this.mut-=s;let r={id:this.nextId++,type:e,x:t,y:i,level:1,path:null,spent:s,cd:0,cd2:0,target:"first",aim:null};return this.towers.push(r),this.occupied.add(t+","+i),this.stats.built++,r}needsPath(e){return e.level===2&&!e.path}upgrade(e,t){if(e.level>=Pi||this.needsPath(e)&&t!=="a"&&t!=="b")return!1;let i=this.upCost(e);return this.mut<i?!1:(this.needsPath(e)&&(e.path=t),this.mut-=i,e.spent+=i,e.level++,!0)}sell(e){this.mut+=Mh(e.spent),this.towers=this.towers.filter(t=>t!==e),this.occupied.delete(e.x+","+e.y)}startWave(){if(this.state!=="build")return!1;this.wave++,this.offer=null,this.waveMods=this.nextMods,this.nextMods={slow:0,dmg:0},this.wave===1&&this.cc.teddy&&(this.waveMods.slow=Math.min(.5,this.waveMods.slow+.2*this.cc.teddy)),this.queue=this.preview||[];let e=this.waveRng(this.wave,24605),t=this.queue.length?this.queue[this.queue.length-1][0]:10;return this.night>=2&&e()<.18&&(this.queue=this.queue.concat([[2+e()*Math.max(1,t-2),"gold",1]]).sort((i,s)=>i[0]-s[0])),this.phonePlan=[],this.night>=2&&e()<.5&&this.phonePlan.push([3+e()*Math.max(2,t*.6),this.pickPhone(e)]),this.night>=8&&e()<.35&&this.phonePlan.push([6+e()*Math.max(2,t*.7),this.pickPhone(e)]),this.phonePlan.sort((i,s)=>i[0]-s[0]),this.phoneR=this.waveRng(this.wave,51729),this.prog=[],this.waveTime=0,this.state="wave",!0}spawnGhost(e,t,i,s){let r=Qe[e],a,o=0;if(i)a=i.route,o=i.d;else{let m=Math.floor(this.r()*this.level.spawns.length),f=this.routesBySpawn[m];a=f[Math.floor(this.r()*f.length)]}let l=Math.round(r.hp*t),c={id:this.nextId++,type:e,hp:l,max:l,route:a,d:o,extra:!!s,slow:0,stun:0,burn:0,burnDps:0,mark:0,visible:!r.invisible,shield:r.shield?Math.round(l*r.shield):0,shieldMax:r.shield?Math.round(l*r.shield):0,speed:r.speed*(.92+this.r()*.16)*(1+Math.min(.2,.01*(this.night-1))),hpMul:t,x:0,y:0,alive:!0,summoned:0};this.place(c),this.ghosts.push(c);let h=!i&&!this.seen.has(e);return this.seen.add(e),this.events.push({t:i?"split":"spawn",g:c,isNew:h}),c}place(e){let t=e.route.tiles,i=Math.min(t.length-2,Math.floor(e.d)),s=Math.min(1,e.d-i),r=t[i],a=t[i+1];e.x=r[0]+(a[0]-r[0])*s,e.y=r[1]+(a[1]-r[1])*s,e.left=t.length-1-e.d}hurt(e,t,i,s={}){if(!e.alive||t<=0)return 0;let r=Qe[e.type],a=t*(i?r.res[i]??1:1)*(1+e.mark);if(s.dot||(e.lastHit=this.waveTime),r.boss&&s.bossMul&&(a*=s.bossMul),e.bf&&e.bf.news>0&&(a*=1-Math.min(.6,.3*this.diff.buff)),e.tsh>0){let o=Math.min(e.tsh,a);e.tsh-=o,a-=o}if(e.shield>0){let o=s.shieldMul||1,l=Math.min(e.shield,a*o);e.shield-=l,a-=l/o,e.shield<=0&&this.events.push({t:"shieldBreak",g:e})}return e.hp-=a,e.hp<=0&&this.kill(e),a}kill(e){e.alive=!1;let t=Qe[e.type],i=(t.gold?40+8*this.night:t.reward)*(e.extra?0:1);t.gold||this.prog.push(e.d/(e.route.tiles.length-1)),this.mut+=Math.round(i*(this.weather==="nebel"?1.15:1)*Math.pow(1.15,this.cc.stein||0)),t.gold?this.stats.gold++:this.stats.killed++,this.events.push({t:"die",g:e});let s=t.splits||t.burst||0;for(let r=0;r<s;r++)this.spawnGhost("fluester",e.hpMul*(t.burst?.5:.8),{route:e.route,d:Math.max(0,e.d-.18*r)},e.extra)}inRange(e,t,i=!0){let s=[];for(let r of this.ghosts)r.alive&&(!i||r.visible)&&(r.x-e.x)**2+(r.y-e.y)**2<=t*t&&s.push(r);return s}sortFor(e,t){let i=e.type==="lampe"&&e.target==="first"&&!e.userSet?"strong":e.target,s=i==="strong"?r=>-(r.hp+r.shield):i==="last"?r=>-r.left:r=>r.left;return t.slice().sort((r,a)=>s(r)-s(a))}step(e){if(this.state==="wave"){for(this.waveTime+=e;this.queue.length&&this.queue[0][0]<=this.waveTime;){let[,t,i,s]=this.queue.shift();this.spawnGhost(t,i,null,s)}for(;this.phonePlan&&this.phonePlan.length&&this.phonePlan[0][0]<=this.waveTime;){let[,t]=this.phonePlan.shift(),i=this.placePhone(t);i&&(this.phones.push(i),this.events.push({t:"phone",p:i}))}this.stepPhones(e),this.light.t>0&&(this.light.t=Math.max(0,this.light.t-e));for(let t of this.ghosts)t.slow=0,t.mark=0,t.visible=!Qe[t.type].invisible&&!(t.bf&&t.bf.feed>0)||this.light.t>0;for(let t of this.towers){let i=this.stats_(t),s=Ct[t.type].kind;if(s==="aura"){for(let r of this.inRange(t,i.range,!1))r.slow=Math.max(r.slow,i.slow*(1-(Qe[r.type].slowRes||0)));if(i.pause&&(t.cd2-=e,t.cd2<=0)){let r=this.sortFor({type:"x",target:"strong"},this.inRange(t,i.range).filter(a=>!Qe[a.type].boss))[0];r&&(r.stun=Math.max(r.stun,i.pause),t.cd2=4,this.events.push({t:"pause",tower:t,g:r}))}t.pulseCd=(t.pulseCd||0)-e,t.pulseCd<=0&&(t.pulseCd=2.5,this.events.push({t:"pulse",tower:t,range:i.range}))}else if(s==="support")for(let r of this.inRange(t,i.range,!1))r.visible=!0,r.mark=Math.max(r.mark,i.mark)}for(let t of this.towers){let i=this.stats_(t),s=Ct[t.type];if(s.kind==="aura"||s.kind==="support"||(t.cd-=e,t.cd>0))continue;let r=this.inRange(t,i.range);if(!r.length){t.aim=null;continue}t.cd=1/i.rate;let a={bossMul:i.bossMul,shieldMul:i.shieldMul};if(s.kind==="splash"){for(let o of r)this.hurt(o,i.dmg,i.dtype,a);this.events.push({t:"splash",tower:t,range:i.range})}else if(s.kind==="chain"){let o=this.sortFor(t,r)[0],l=[],c={x:t.x,y:t.y};for(let h=0;h<i.chain&&o;h++){l.push(o),this.events.push({t:"chain",tower:t,from:{...c},to:{x:o.x,y:o.y},first:h===0}),this.hurt(o,i.dmg*Math.pow(.88,h),i.dtype,a),i.stun&&Qe[o.type].slowRes!==1&&(o.stun=Math.max(o.stun,i.stun)),c={x:o.x,y:o.y};let m=o;o=this.ghosts.filter(f=>f.alive&&f.visible&&!l.includes(f)&&(f.x-m.x)**2+(f.y-m.y)**2<2.6).sort((f,d)=>(f.x-m.x)**2+(f.y-m.y)**2-((d.x-m.x)**2+(d.y-m.y)**2))[0]}t.aim=l[0]}else if(s.kind==="beam"){let o=this.sortFor(t,r)[0];if(t.aim=o,i.pierce){let l=o.x-t.x,c=o.y-t.y,h=Math.hypot(l,c)||1,m=l/h,f=c/h;for(let d of this.ghosts){if(!d.alive||!d.visible)continue;let g=d.x-t.x,_=d.y-t.y,u=g*m+_*f;u<0||u>i.range||Math.abs(g*f-_*m)<.45&&this.hurt(d,i.dmg,i.dtype,a)}this.events.push({t:"beam",tower:t,to:{x:t.x+m*i.range,y:t.y+f*i.range},wide:!0})}else this.hurt(o,i.dmg,i.dtype,a),this.events.push({t:"beam",tower:t,to:{x:o.x,y:o.y},g:o})}else{let o=this.sortFor(t,r).slice(0,i.targets);t.aim=o[0];for(let l of o)this.hurt(l,i.dmg,i.dtype,a),i.burn&&l.alive&&(l.burn=3,l.burnDps=Math.max(l.burnDps,i.burn)),this.events.push({t:"shot",tower:t,to:{x:l.x,y:l.y},g:l})}}for(let t of this.ghosts){if(!t.alive)continue;let i=Qe[t.type];if(t.burn>0){if(t.burn-=e,this.hurt(t,t.burnDps*e,"licht",{dot:!0}),!t.alive)continue;t.burn<=0&&(t.burnDps=0)}if(i.heal&&(t.healCd=(t.healCd||0)-e,t.healCd<=0)){t.healCd=1;for(let s of this.ghosts)s!==t&&s.alive&&!Qe[s.type].boss&&(s.x-t.x)**2+(s.y-t.y)**2<2.25&&(s.hp=Math.min(s.max,s.hp+s.max*i.heal));this.events.push({t:"heal",g:t})}if(i.summon){let s=t.hp/t.max,r=i.summonAt||[.5,.25];if(t.summoned<r.length&&s<r[t.summoned]){t.summoned++;let a=t.hpMul/(.7+this.night*.08)*1.1*(i.summonAt?1/2.6:1),o=i.summonAt?8:5;for(let l=0;l<o;l++)this.spawnGhost(l<3?"gruebel":"fluester",a,{route:t.route,d:Math.max(0,t.d-.5-l*.3)},t.extra);this.events.push({t:"summon",g:t})}}if(t.stun>0){t.stun-=e;continue}if(t.d+=t.speed*this.speedMul(t)*e,t.d>=t.route.tiles.length-1){t.alive=!1;let s=i.harm;if(i.gold){this.events.push({t:"goldGone",g:t});continue}this.ruhe=Math.max(0,this.ruhe-s),this.prog.push(1),this.stats.leaked++,(this.leakTypes||(this.leakTypes={}))[t.type]=(this.leakTypes[t.type]||0)+1,this.events.push({t:"leak",g:t,harm:s});continue}this.place(t)}if(this.ghosts=this.ghosts.filter(t=>t.alive),this.ruhe<=0){this.state="lost";return}!this.queue.length&&!this.ghosts.length&&(this.mut+=wh(this.wave),this.phones=[],this.phonePlan=[],this.light.t=0,this.waveMods={slow:0,dmg:0},this.adapt(),this.preview=this.wave<this.waves?this.makeWave(this.wave+1):null,this.preview&&this.extraShadows&&ff(this.preview,this.extraShadows,this.scale),this.wave>=this.waves?this.state="won":(this.state="build",this.rollOffer()),this.events.push({t:"waveEnd",wave:this.wave}))}}speedMul(e){let t=1-e.slow;if(this.light.t>0&&(t*=.5),this.weather==="regen"&&(t*=.92),this.waveMods.slow&&(t*=1-this.waveMods.slow),e.bf){let i=this.diff.buff;e.bf.msg>0&&(t*=1+.4*i),e.bf.alarm>0&&(t*=1+.25*i)}return t}adapt(){if(!this.prog.length)return;let e=this.prog.reduce((i,s)=>i+s,0)/this.prog.length;if(this.lastProg=e,!this.diff.adapt)return;let t=Math.max(-dr.step,Math.min(dr.step,(dr.target-e)*dr.gain));this.diff.noDown&&(t=Math.max(0,t)),this.scale=Math.min(this.diff.max,Math.max(dr.min,this.scale+t))}makeWave(e){return ky(this.night,e,this.r,this.scale,this.diff.count)}pickPhone(e){let t=Object.entries(zt).filter(([,a])=>this.night>=a.from),i=(this.wave-1)/Math.max(1,this.waves-1),s=t.map(([a,o],l)=>o.w*(1+i*l*.5)),r=e()*s.reduce((a,o)=>a+o,0);for(let a=0;a<t.length;a++)if(r-=s[a],r<=0)return t[a][0];return t[t.length-1][0]}stepPhones(e){for(let t of this.phones){let i=zt[t.kind];if(t.cd-=e,t.cd>0)continue;t.cd=i.every;let s=this.ghosts.filter(r=>r.alive&&(i.global||(t.x-r.x)**2+(t.y-r.y)**2<fr*fr));for(let r of s)this.buff(r,t.kind);this.events.push({t:"ping",p:t,n:s.length})}for(let t of this.ghosts)if(t.bf)for(let i in t.bf)t.bf[i]<=0||(t.bf[i]-=e,t.bf[i]<=0&&(t.bf[i]=0,i==="call"&&(t.tsh=0)))}buff(e,t){let i=zt[t],s=e.bf||(e.bf={}),r=this.diff;s[t]=r.perm?1/0:Math.max(s[t]||0,i.dur*r.dur*(Qe[e.type].boss?.5:1)),t==="call"&&(e.tshMax=Math.round(e.max*.3*r.buff),e.tsh=Math.max(e.tsh||0,e.tshMax)),t==="news"&&(e.hp=Math.min(e.max,e.hp+e.max*.2*r.buff))}activeBuffs(){let e={};for(let t of this.ghosts)if(t.alive&&t.bf){for(let i in t.bf)if(t.bf[i]>0){let s=e[i]||(e[i]={n:0,t:0});s.n++,s.t=Math.max(s.t,t.bf[i])}}return e}placePhone(e="msg"){let t=this.level,i=this.phoneR||Math.random,s=[];for(let o of t.routes)for(let[l,c]of o.tiles.slice(2,-2))for(let[h,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let f=l+h,d=c+m;this.tileAt(f,d)===es&&!this.occupied.has(f+","+d)&&!this.phoneAt(f,d)&&s.push([f,d])}if(!s.length)return null;let[r,a]=s[Math.floor(i()*s.length)];return{x:r,y:a,id:this.nextId++,kind:e,cd:1.5}}};var Jn=null,pr=null,Pl=!1;try{Pl=localStorage.getItem("nachtlicht-mute")==="1"}catch{}var xf={};function zy(){if(!Jn){let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;Jn=new n,pr=Jn.createGain(),pr.gain.value=.25,pr.connect(Jn.destination)}return Jn.state==="suspended"&&Jn.resume(),Jn}function rt(n,e,{type:t="sine",vol:i=.3,slide:s=0,delay:r=0}={}){let a=zy();if(!a)return;let o=a.currentTime+r,l=a.createOscillator(),c=a.createGain();l.type=t,l.frequency.setValueAtTime(n,o),s&&l.frequency.exponentialRampToValueAtTime(Math.max(30,n*s),o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(pr),l.start(o),l.stop(o+e+.02)}var Gy={shot:()=>rt(880+Math.random()*120,.06,{type:"triangle",vol:.05}),beam:()=>rt(1300,.18,{type:"sawtooth",vol:.04,slide:.5}),chain:()=>rt(1600+Math.random()*300,.08,{type:"square",vol:.025}),pop:()=>rt(520+Math.random()*200,.16,{vol:.08,slide:2.2}),leak:()=>{rt(110,.5,{type:"sawtooth",vol:.12,slide:.6}),rt(70,.35,{vol:.2,delay:.05})},build:()=>{rt(440,.08,{type:"triangle",vol:.1}),rt(660,.12,{type:"triangle",vol:.1,delay:.06})},sell:()=>rt(660,.18,{type:"triangle",vol:.08,slide:.5}),no:()=>rt(160,.12,{type:"square",vol:.05}),start:()=>{rt(220,.5,{vol:.08,slide:1.5})},wave:()=>[523,659,784].forEach((n,e)=>rt(n,.25,{type:"triangle",vol:.07,delay:e*.09})),boss:()=>{rt(55,1.4,{type:"sawtooth",vol:.12,slide:.8}),rt(58,1.4,{type:"sawtooth",vol:.1,slide:.8})},win:()=>[392,523,659,784,1046].forEach((n,e)=>rt(n,.5,{type:"triangle",vol:.08,delay:e*.12})),phone:()=>{rt(1320,.07,{type:"square",vol:.04}),rt(1320,.07,{type:"square",vol:.04,delay:.12})},ping:()=>{rt(1760,.05,{type:"sine",vol:.035}),rt(2200,.06,{type:"sine",vol:.03,delay:.07})},alarm:()=>{for(let n=0;n<4;n++)rt(n%2?1046:1318,.09,{type:"square",vol:.035,delay:n*.11})},phoneOff:()=>rt(500,.08,{type:"triangle",vol:.06,slide:.6}),light:()=>{rt(1800,.03,{type:"square",vol:.06}),rt(260,.6,{vol:.08,slide:1.4,delay:.03})},gold:()=>[784,988,1175,1568].forEach((n,e)=>rt(n,.18,{type:"triangle",vol:.07,delay:e*.05})),heart:()=>{rt(60,.12,{vol:.25,slide:.7}),rt(55,.12,{vol:.18,slide:.7,delay:.18})},thunder:()=>{rt(45,1.6,{type:"sawtooth",vol:.06,slide:.6}),rt(70,.9,{type:"square",vol:.03,slide:.5,delay:.1})},charm:()=>[659,784,1046].forEach((n,e)=>rt(n,.3,{type:"sine",vol:.08,delay:e*.08})),ach:()=>[523,784,1046,1318].forEach((n,e)=>rt(n,.22,{type:"triangle",vol:.07,delay:e*.07})),clear:()=>rt(300,.2,{type:"triangle",vol:.08,slide:1.8}),lose:()=>[300,240,190,150].forEach((n,e)=>rt(n,.45,{type:"sawtooth",vol:.06,delay:e*.18}))};function qe(n){if(Pl)return;let e=performance.now();if(!(e-(xf[n]||0)<45)){xf[n]=e;try{Gy[n]?.()}catch{}}}function vf(n){Pl=n;try{localStorage.setItem("nachtlicht-mute",n?"1":"0")}catch{}}var Th=()=>Pl,ws=null,yf=!1;function Eh(n){n===yf||!Jn||(yf=n,ws||(ws=Jn.createBiquadFilter(),ws.type="lowpass",ws.frequency.value=2e4,pr.disconnect(),pr.connect(ws),ws.connect(Jn.destination)),ws.frequency.setTargetAtTime(n?900:2e4,Jn.currentTime,.4))}var ga={de:"Deutsch",en:"English",es:"Espa\xF1ol",fr:"Fran\xE7ais"},Vy={de:"de-DE",en:"en-US",es:"es-ES",fr:"fr-FR"};function Mf(){let n=typeof navigator<"u"&&(navigator.languages||[navigator.language])||[];for(let e of n){let t=String(e||"").slice(0,2).toLowerCase();if(ga[t])return t}return"de"}var bf={de:{sNight:"Nacht",sWave:"Welle",sRuhe:"Ruhe",sMut:"Mut",sWege:"Wege",sRoom:"Zimmer",tRuhe:"Kommt ein Geist bis zum Bett, verlierst du Ruhe. Bei 0: Panikattacke.",tMut:"Mut bekommst du f\xFCr jeden aufgel\xF6sten Geist und jede geschaffte Welle.",tWege:"Wie viele verschiedene Wege zum Bett f\xFChren",tRoom:"Kennung dieses Zimmers. Bleibt gleich, bis die Nacht geschafft ist, auch nach Neuladen.",autoLong:"automatisch",autoShort:"auto",tAuto:"N\xE4chste Welle startet nach 4 s von selbst",info:"Beschreibungen",tInfo:"Beschreibungen unter den Lichtern ein- und ausblenden (I)",pause:"Pause",resume:"Weiter",speed:"Tempo \xD7{s}",soundOn:"Ton an",soundOff:"Ton aus",startWave:"Welle {n} starten",waveRunning:"Welle l\xE4uft \u2026",waveLeft:"Diese Welle noch:",nextWave:"N\xE4chste Welle:",lastWaveDone:"Letzte Welle geschafft, gleich ist Morgen.",invisible:"(unsichtbar)",resLbl:"Schaden",tVer:"Live-Version",local:"(lokal)",updTitle:"Neue Version da",updText:"Es gibt eine neuere Version von Nachtlicht. Neu laden? Dein Spielstand bleibt erhalten, es geht mit der n\xE4chsten Welle weiter.",updLater:"Sp\xE4ter",updNow:"Neu laden",lang:"Sprache",bossBig:"Der gro\xDFe Albtraum ist da. Halt durch bis zum Morgen.",boss:"Ein Albtraum kommt.",newGhost:"Neu: {name}. {info}",summon:"Der Albtraum ruft Verst\xE4rkung.",waveDone:"Welle {w} geschafft \xB7 +{b} Mut",whisperBig:"Du warst nie gut genug. Du wirst es nie sein.",whisperBoss:"Was, wenn es nie aufh\xF6rt?",tapAgain:"Nochmal tippen zum Bauen.",cantBuild:"Hier kann man nicht bauen.",tapNext:"{name}: Tippe auf das n\xE4chste Feld.",tapFree:"Tippe auf ein freies Feld.",noMut:"Nicht genug Mut.",wege:({n,sp:e})=>n===1?"Ein Weg f\xFChrt zu deinem Bett.":`${n} Wege f\xFChren zu deinem Bett${e>1?`, aus ${e} Schr\xE4nken`:""}. Du musst entscheiden, was du sch\xFCtzt.`,lastNight:"Die letzte Nacht. {wege} Am Ende wartet der gro\xDFe Albtraum.",nightBanner:({n,endless:e,wege:t})=>`Nacht ${n}${e?" (endlos)":""} \xB7 ${t}`,tFirst:"Vorderster",tLast:"Hinterster",tStrong:"St\xE4rkster",close:"Schlie\xDFen",level:"Stufe",path:"Pfad",pathHint:"Ab Stufe III w\xE4hlst du einen Pfad. Das gilt bis zum Verkaufen.",fDtype:"Schadensart",fDmg:"Schaden",fRate:"pro Sekunde",fRange:"Reichweite",fSlow:"Bremst",fChain:"Spr\xFCnge",fTargets:"Ziele",fBurn:"Brennen/s",fMark:"Mehr Schaden",fPause:"Anhalten",aim:"Ziel:",upgrade:"Verbessern",maxLevel:"H\xF6chste Stufe",sell:"Verkaufen",intro:"Es ist sp\xE4t, und du kannst nicht schlafen. Aus dem Schrank kriechen Gr\xFCbelgeister, Zweifel und Schatten und wollen zu deinem Bett. Stell Lichter auf, atme ruhig und halt sie auf, bis es Morgen wird.",introNote:"F\xFCnfzehn N\xE4chte bis zum Morgen, danach geht es auf Wunsch endlos weiter. Jede Nacht ist ein neues, zuf\xE4lliges Zimmer. Sp\xE4ter gibt es \xF6fter mehrere Wege zum Bett: Dann reicht dein Mut nicht f\xFCr alles, und du musst w\xE4hlen.",hBuild:"<b>Bauen:</b> Turm unten w\xE4hlen (oder 1\u20136), dann auf ein freies Feld klicken. Mit Umschalt mehrere bauen.",hTower:"<b>Turm anklicken:</b> verbessern (U), verkaufen (V), Ziel w\xE4hlen. Ab Stufe III w\xE4hlst du einen von zwei Pfaden.",hDtypes:"<b>Schadensarten:</b> Licht, Funken, W\xE4rme. Manche Geister halten eine Art besser aus.",hDtypesTouch:"Tippe auf die Geister in der Vorschau oben.",hDtypesMouse:"Fahr \xFCber die Geister in der Vorschau oben links.",hMobile:"<b>Handy:</b> Turm unten w\xE4hlen, Feld antippen (zeigt die Reichweite), nochmal tippen baut. Ein Finger dreht, zwei Finger zoomen und schieben.",hCamera:"<b>Kamera:</b> ziehen dreht, Mausrad zoomt, rechte Taste schiebt.",hKeys:"<b>Leertaste</b> pausiert, <b>Enter</b> startet die n\xE4chste Welle, <b>F</b> \xE4ndert das Tempo, <b>I</b> blendet die Beschreibungen ein und aus.",cont:({n,w:e})=>`Weiter bei Nacht ${n}${e?`, Welle ${e}`:""}`,newRun:"Nacht 1 beginnen",board:"Bestenliste",best:"L\xE4ngste \xFCberstandene Nacht: {n}",bestDone:" \xB7 Du hast den Morgen schon einmal erreicht.",boardNote:"Sortiert nach \xFCberstandenen N\xE4chten, dann Welle, dann wenig verlorener Ruhe. \u2600 = den Morgen erreicht.",lbLabel:"In die Bestenliste eintragen:",lbPh:"Dein Name",lbSend:"Eintragen",lbNeedName:"Gib einen Namen ein.",lbSending:"Wird eingetragen \u2026",lbDone:"Eingetragen.",lbLoading:"Bestenliste wird geladen \u2026",lbEmpty:"Noch niemand eingetragen.",cName:"Name",cDiff:"Stufe",diffTitle:"Schwierigkeit",diffNote:"Eine andere Stufe startet einen neuen Durchlauf ab Nacht 1. Zur\xFCck \xE4ndert nichts.",menuDiff:"Schwierigkeit: {d}",cNights:"N\xE4chte",cWave:"Welle",cLeaked:"Ruhe verloren",morning:"Den Morgen erreicht",back:"Zur\xFCck",lbUnreachable:"Bestenliste nicht erreichbar",lbWait:"Bitte kurz warten.",lbFailed:"Eintragen hat nicht geklappt.",mTitle:"Morgen.",mText1:"Die Sonne kommt durchs Fenster. Die Geister sind nicht f\xFCr immer weg, das sind sie nie. Aber du wei\xDFt jetzt, wie man das Licht anl\xE4sst.",mText2:"F\xFCnfzehn N\xE4chte. {k} Geister aufgel\xF6st, {l} kamen bis zum Bett, und du bist trotzdem aufgestanden.",mNote:"Du kannst hier aufh\xF6ren. Oder weiter wach bleiben: Ab jetzt wird jede Nacht ein bisschen dunkler, ohne Ende.",endless:"Endlos weiterspielen",restart:"Von vorn",menu:"Men\xFC",wTitle:"Die Nacht ist vorbei.",wText:({k:n,l:e})=>`Drau\xDFen wird es hell. ${n} Geister hast du aufgel\xF6st${e?`, ${e} sind bis zum Bett gekommen`:", keiner kam bis zum Bett"}.`,wCarry:"Du nimmst <b>{b} Mut</b> in die n\xE4chste Nacht mit. Sie wird dunkler.",wLast:"Die n\xE4chste Nacht ist die letzte.",nightBtn:"Nacht {n}",lTitle:"Panikattacke.",lText:"Zu viele Gedanken auf einmal. Du hast Nacht {n} bis Welle {w} durchgehalten und {k} Geister aufgel\xF6st.",lNote:"Das ist okay. Atme. Versuch es nochmal im gleichen Zimmer, oder fang von vorn an.",retry:"Nacht {n} nochmal",settings:"Einstellungen",sWeather:"Wetter",sCharms:"Talismane",light:"Licht",tLight:"Lichtschalter: einmal pro Nacht ab Welle 3. 5 s lang sind alle Geister halb so schnell und sichtbar (L).",lightOn:"Licht an!",lightLater:"Der Lichtschalter geht ab Welle 3, einmal pro Nacht.",tonight:"heute Nacht",weatherNote:"Das Wetter wechselt jede Nacht zuf\xE4llig. Die erste Nacht ist immer klar.",phonePaused:"In der Pause geht das nicht.",phoneMsg:"Ein Handy leuchtet auf und gibt Geistern in der N\xE4he Buffs. Antippen schaltet es stumm.",buffsLbl:"Buffs:",scaleTip:"Geisterzahl passt sich an: Je weniger weit die Geister kommen, desto mehr kommen in der n\xE4chsten Welle. Zus\xE4tzliche Geister geben keinen Mut.",scaleLast:"Letzte Welle kamen sie im Schnitt {p} % weit.",k_socken:"Dreckige Socken",k_waesche:"Kleiderhaufen",k_decke:"Bettw\xE4sche",k_korb:"W\xE4schekorb",k_buecher:"B\xFCcherstapel",k_schuhe:"Schuhe",clutterDesc:"Hier kann man nicht bauen. R\xE4um auf, dann ist das Feld frei.",clearBtn:"Wegr\xE4umen",offerAuto:"Ohne Antwort startet die Welle in {s} s.",quit:"Beenden",restartNight:"Nacht neu starten",restartDaily:"Zimmer neu starten",sure:"Wirklich? Nochmal klicken",toRun:"Zum normalen Durchlauf",saveCode:"Spielstand-Code",codeInfo:"Mit diesem Code l\xE4dst du deinen Spielstand in einem anderen Browser. Er bleibt immer gleich und wird nach jeder \xC4nderung automatisch gesichert. Wer den Code kennt, kann den Spielstand laden.",codeSynced:"Zuletzt gesichert: {t}",codeSaving:"Wird gesichert \u2026",copy:"Kopieren",copied:"Kopiert",codeLoadLbl:"Code aus einem anderen Browser laden:",loadBtn:"Laden",codeBad:"Der Code hat 8 Zeichen.",codeWarn:"Der Spielstand in diesem Browser wird ersetzt.",codeNone:"Zu diesem Code gibt es keinen Spielstand.",offerTitle:"Zwischendurch",take:"Annehmen",skip:"Lieber nicht",weatherBanner:"{name}: {info}",charmTitle:"Such dir einen Talisman aus",charmEff:"wirkt {e}\xD7",charmNote:"Talismane gelten bis zum Ende dieses Durchlaufs und lassen sich stapeln. Jeder weitere gleiche wirkt nur halb so stark, und was du schon hast, kommt seltener.",charmNone:"Noch keine Talismane.",charmPicked:"Mitgenommen: {name}",daily:"T\xE4gliches Zimmer",dailyNote:"Ein Zimmer pro Tag, f\xFCr alle gleich: Nacht {n} ohne Mitgebrachtes. Pro Name z\xE4hlt dein bester Versuch.",dailyBanner:"T\xE4gliches Zimmer {day} \xB7 {wege}",dailyWon:"Zimmer geschafft!",dailyLost:"Vorbei.",dailyText:"Welle {w} von {n}, {r} Ruhe \xFCbrig, {k} Geister aufgel\xF6st.",dailyAgain:"Nochmal versuchen",dailyTomorrow:"Morgen gibt es ein neues Zimmer.",boardAll:"Gesamt",boardToday:"Heute",cRuhe:"Ruhe",achTitle:"Errungenschaften",achUnlocked:"Errungenschaft: {name}",hNew:"<b>Nachts:</b> Lichtschalter (L) einmal pro Nacht, Kram anklicken zum Wegr\xE4umen, leuchtende Handys antippen. Zwischen den Wellen gibt es manchmal Angebote, nach jeder Nacht einen Talisman."},en:{sNight:"Night",sWave:"Wave",sRuhe:"Calm",sMut:"Courage",sWege:"Paths",sRoom:"Room",tRuhe:"When a ghost reaches your bed, you lose calm. At 0: panic attack.",tMut:"You earn courage for every ghost you dissolve and every wave you survive.",tWege:"How many different paths lead to the bed",tRoom:"ID of this room. Stays the same until you finish the night, even after reloading.",autoLong:"automatic",autoShort:"auto",tAuto:"Next wave starts by itself after 4 s",info:"Descriptions",tInfo:"Show or hide descriptions under the lights (I)",pause:"Pause",resume:"Resume",speed:"Speed \xD7{s}",soundOn:"Sound on",soundOff:"Sound off",startWave:"Start wave {n}",waveRunning:"Wave running \u2026",waveLeft:"Left this wave:",nextWave:"Next wave:",lastWaveDone:"Last wave done, morning is almost here.",invisible:"(invisible)",resLbl:"Damage",tVer:"Live version",local:"(local)",updTitle:"New version available",updText:"There is a newer version of Nachtlicht. Reload? Your progress is kept and you continue with the next wave.",updLater:"Later",updNow:"Reload",lang:"Language",bossBig:"The Great Nightmare is here. Hold on until morning.",boss:"A nightmare is coming.",newGhost:"New: {name}. {info}",summon:"The nightmare calls for backup.",waveDone:"Wave {w} done \xB7 +{b} courage",whisperBig:"You were never good enough. You never will be.",whisperBoss:"What if it never stops?",tapAgain:"Tap again to build.",cantBuild:"You can\u2019t build here.",tapNext:"{name}: tap the next tile.",tapFree:"Tap a free tile.",noMut:"Not enough courage.",wege:({n,sp:e})=>n===1?"One path leads to your bed.":`${n} paths lead to your bed${e>1?`, from ${e} closets`:""}. You have to decide what to protect.`,lastNight:"The last night. {wege} The Great Nightmare waits at the end.",nightBanner:({n,endless:e,wege:t})=>`Night ${n}${e?" (endless)":""} \xB7 ${t}`,tFirst:"First",tLast:"Last",tStrong:"Strongest",close:"Close",level:"Level",path:"Path",pathHint:"From level III you pick a path. It stays until you sell.",fDtype:"Damage type",fDmg:"Damage",fRate:"per second",fRange:"Range",fSlow:"Slows",fChain:"Jumps",fTargets:"Targets",fBurn:"Burn/s",fMark:"Extra damage",fPause:"Freeze",aim:"Target:",upgrade:"Upgrade",maxLevel:"Max level",sell:"Sell",intro:"It\u2019s late and you can\u2019t sleep. Brooding ghosts, doubts and shadows crawl out of the closet and head for your bed. Set up lights, breathe calmly and hold them off until morning.",introNote:"Fifteen nights until morning, then you can keep going endlessly if you like. Every night is a new, random room. Later there are more often several paths to the bed: your courage won\u2019t cover everything, and you have to choose.",hBuild:"<b>Build:</b> pick a tower below (or 1\u20136), then click a free tile. Hold Shift to build several.",hTower:"<b>Click a tower:</b> upgrade (U), sell (V), choose a target. From level III you pick one of two paths.",hDtypes:"<b>Damage types:</b> light, sparks, warmth. Some ghosts resist one type better.",hDtypesTouch:"Tap the ghosts in the preview at the top.",hDtypesMouse:"Hover the ghosts in the preview at the top left.",hMobile:"<b>Phone:</b> pick a tower below, tap a tile (shows the range), tap again to build. One finger rotates, two fingers zoom and pan.",hCamera:"<b>Camera:</b> drag rotates, mouse wheel zooms, right button pans.",hKeys:"<b>Space</b> pauses, <b>Enter</b> starts the next wave, <b>F</b> changes speed, <b>I</b> shows or hides descriptions.",cont:({n,w:e})=>`Continue at night ${n}${e?`, wave ${e}`:""}`,newRun:"Begin night 1",board:"Leaderboard",best:"Longest night survived: {n}",bestDone:" \xB7 You have reached the morning before.",boardNote:"Sorted by nights survived, then wave, then least calm lost. \u2600 = reached the morning.",lbLabel:"Add to the leaderboard:",lbPh:"Your name",lbSend:"Submit",lbNeedName:"Enter a name.",lbSending:"Submitting \u2026",lbDone:"Submitted.",lbLoading:"Loading leaderboard \u2026",lbEmpty:"Nobody here yet.",cName:"Name",cDiff:"Level",diffTitle:"Difficulty",diffNote:"Picking a difficulty starts a new run from night 1. Back changes nothing.",menuDiff:"Difficulty: {d}",cNights:"Nights",cWave:"Wave",cLeaked:"Calm lost",morning:"Reached the morning",back:"Back",lbUnreachable:"Leaderboard unreachable",lbWait:"Please wait a moment.",lbFailed:"Submitting didn\u2019t work.",mTitle:"Morning.",mText1:"The sun comes through the window. The ghosts aren\u2019t gone forever, they never are. But now you know how to keep the light on.",mText2:"Fifteen nights. {k} ghosts dissolved, {l} reached the bed, and you got up anyway.",mNote:"You can stop here. Or stay awake: from now on every night gets a little darker, without end.",endless:"Keep playing endlessly",restart:"Start over",menu:"Menu",wTitle:"The night is over.",wText:({k:n,l:e})=>`It\u2019s getting light outside. You dissolved ${n} ghosts${e?`, ${e} made it to the bed`:", none made it to the bed"}.`,wCarry:"You take <b>{b} courage</b> into the next night. It will be darker.",wLast:"The next night is the last one.",nightBtn:"Night {n}",lTitle:"Panic attack.",lText:"Too many thoughts at once. You held out in night {n} until wave {w} and dissolved {k} ghosts.",lNote:"That\u2019s okay. Breathe. Try again in the same room, or start over.",retry:"Night {n} again",settings:"Settings",sWeather:"Weather",sCharms:"Charms",light:"Light",tLight:"Light switch: once per night from wave 3. For 5 s all ghosts are half as fast and visible (L).",lightOn:"Lights on!",lightLater:"The light switch works from wave 3, once per night.",tonight:"tonight",weatherNote:"The weather changes randomly every night. The first night is always clear.",phonePaused:"Not while paused.",phoneMsg:"A phone lights up and buffs nearby ghosts. Tap it to silence it.",buffsLbl:"Buffs:",scaleTip:"The ghost count adapts: the less far ghosts get, the more come next wave. Extra ghosts give no courage.",scaleLast:"Last wave they got {p} % of the way on average.",k_socken:"Dirty socks",k_waesche:"Pile of clothes",k_decke:"Bedding",k_korb:"Laundry basket",k_buecher:"Stack of books",k_schuhe:"Shoes",clutterDesc:"You can\u2019t build here. Tidy up and the tile is free.",clearBtn:"Tidy up",offerAuto:"Without an answer the wave starts in {s} s.",quit:"Quit",restartNight:"Restart night",restartDaily:"Restart room",sure:"Sure? Click again",toRun:"Back to the regular run",saveCode:"Save code",codeInfo:"Use this code to load your progress in another browser. It never changes and is saved automatically after every change. Anyone who knows the code can load the save.",codeSynced:"Last saved: {t}",codeSaving:"Saving \u2026",copy:"Copy",copied:"Copied",codeLoadLbl:"Load a code from another browser:",loadBtn:"Load",codeBad:"The code has 8 characters.",codeWarn:"The progress in this browser will be replaced.",codeNone:"There is no save for this code.",offerTitle:"Meanwhile",take:"Accept",skip:"Rather not",weatherBanner:"{name}: {info}",charmTitle:"Pick a charm",charmEff:"counts {e}\xD7",charmNote:"Charms last until the end of this run and stack. Each extra copy works only half as well, and charms you already have show up less often.",charmNone:"No charms yet.",charmPicked:"Taken: {name}",daily:"Daily room",dailyNote:"One room per day, the same for everyone: night {n} with nothing carried over. Your best attempt per name counts.",dailyBanner:"Daily room {day} \xB7 {wege}",dailyWon:"Room cleared!",dailyLost:"It\u2019s over.",dailyText:"Wave {w} of {n}, {r} calm left, {k} ghosts dissolved.",dailyAgain:"Try again",dailyTomorrow:"There\u2019s a new room tomorrow.",boardAll:"All time",boardToday:"Today",cRuhe:"Calm",achTitle:"Achievements",achUnlocked:"Achievement: {name}",hNew:"<b>At night:</b> light switch (L) once per night, click clutter to tidy it up, tap glowing phones. Between waves there are sometimes offers, after each night a charm."},es:{sNight:"Noche",sWave:"Oleada",sRuhe:"Calma",sMut:"Valor",sWege:"Caminos",sRoom:"Cuarto",tRuhe:"Si un fantasma llega a tu cama, pierdes calma. Con 0: ataque de p\xE1nico.",tMut:"Ganas valor por cada fantasma que disuelves y cada oleada que superas.",tWege:"Cu\xE1ntos caminos distintos llevan a la cama",tRoom:"C\xF3digo de este cuarto. No cambia hasta que superes la noche, aunque recargues.",autoLong:"autom\xE1tico",autoShort:"auto",tAuto:"La siguiente oleada empieza sola tras 4 s",info:"Descripciones",tInfo:"Mostrar u ocultar las descripciones de las luces (I)",pause:"Pausa",resume:"Seguir",speed:"Velocidad \xD7{s}",soundOn:"Sonido s\xED",soundOff:"Sonido no",startWave:"Empezar oleada {n}",waveRunning:"Oleada en curso \u2026",waveLeft:"Quedan en esta oleada:",nextWave:"Siguiente oleada:",lastWaveDone:"\xDAltima oleada superada, ya casi amanece.",invisible:"(invisible)",resLbl:"Da\xF1o",tVer:"Versi\xF3n publicada",local:"(local)",updTitle:"Nueva versi\xF3n",updText:"Hay una versi\xF3n m\xE1s nueva de Nachtlicht. \xBFRecargar? Tu partida se guarda y sigues con la siguiente oleada.",updLater:"M\xE1s tarde",updNow:"Recargar",lang:"Idioma",bossBig:"La Gran Pesadilla est\xE1 aqu\xED. Aguanta hasta el amanecer.",boss:"Se acerca una pesadilla.",newGhost:"Nuevo: {name}. {info}",summon:"La pesadilla pide refuerzos.",waveDone:"Oleada {w} superada \xB7 +{b} de valor",whisperBig:"Nunca fuiste suficiente. Nunca lo ser\xE1s.",whisperBoss:"\xBFY si nunca termina?",tapAgain:"Toca otra vez para construir.",cantBuild:"Aqu\xED no se puede construir.",tapNext:"{name}: toca la siguiente casilla.",tapFree:"Toca una casilla libre.",noMut:"No tienes suficiente valor.",wege:({n,sp:e})=>n===1?"Un camino lleva a tu cama.":`${n} caminos llevan a tu cama${e>1?`, desde ${e} armarios`:""}. Tienes que decidir qu\xE9 proteges.`,lastNight:"La \xFAltima noche. {wege} Al final espera la Gran Pesadilla.",nightBanner:({n,endless:e,wege:t})=>`Noche ${n}${e?" (sin fin)":""} \xB7 ${t}`,tFirst:"Primero",tLast:"\xDAltimo",tStrong:"M\xE1s fuerte",close:"Cerrar",level:"Nivel",path:"Rama",pathHint:"Desde el nivel III eliges una rama. Se mantiene hasta que lo vendas.",fDtype:"Tipo de da\xF1o",fDmg:"Da\xF1o",fRate:"por segundo",fRange:"Alcance",fSlow:"Frena",fChain:"Saltos",fTargets:"Objetivos",fBurn:"Quemadura/s",fMark:"Da\xF1o extra",fPause:"Detener",aim:"Objetivo:",upgrade:"Mejorar",maxLevel:"Nivel m\xE1ximo",sell:"Vender",intro:"Es tarde y no puedes dormir. Del armario salen fantasmas rumiantes, dudas y sombras que quieren llegar a tu cama. Pon luces, respira con calma y detenlos hasta que amanezca.",introNote:"Quince noches hasta el amanecer; despu\xE9s, si quieres, sigues sin fin. Cada noche es un cuarto nuevo y aleatorio. M\xE1s adelante suele haber varios caminos a la cama: tu valor no alcanza para todo y tendr\xE1s que elegir.",hBuild:"<b>Construir:</b> elige una torre abajo (o 1\u20136) y haz clic en una casilla libre. Con May\xFAs construyes varias.",hTower:"<b>Clic en una torre:</b> mejorar (U), vender (V), elegir objetivo. Desde el nivel III eliges una de dos ramas.",hDtypes:"<b>Tipos de da\xF1o:</b> luz, chispas, calor. Algunos fantasmas resisten mejor un tipo.",hDtypesTouch:"Toca los fantasmas en la vista previa de arriba.",hDtypesMouse:"Pasa el rat\xF3n por los fantasmas en la vista previa arriba a la izquierda.",hMobile:"<b>M\xF3vil:</b> elige una torre abajo, toca una casilla (muestra el alcance) y vuelve a tocar para construir. Un dedo gira, dos dedos hacen zoom y desplazan.",hCamera:"<b>C\xE1mara:</b> arrastrar gira, la rueda hace zoom, el bot\xF3n derecho desplaza.",hKeys:"<b>Espacio</b> pausa, <b>Intro</b> empieza la siguiente oleada, <b>F</b> cambia la velocidad, <b>I</b> muestra u oculta las descripciones.",cont:({n,w:e})=>`Seguir en la noche ${n}${e?`, oleada ${e}`:""}`,newRun:"Empezar la noche 1",board:"Clasificaci\xF3n",best:"Noche m\xE1s larga superada: {n}",bestDone:" \xB7 Ya llegaste al amanecer una vez.",boardNote:"Ordenado por noches superadas, luego oleada, luego menos calma perdida. \u2600 = lleg\xF3 al amanecer.",lbLabel:"Apuntarse en la clasificaci\xF3n:",lbPh:"Tu nombre",lbSend:"Apuntar",lbNeedName:"Escribe un nombre.",lbSending:"Apuntando \u2026",lbDone:"Listo.",lbLoading:"Cargando clasificaci\xF3n \u2026",lbEmpty:"Todav\xEDa no hay nadie.",cName:"Nombre",cDiff:"Nivel",diffTitle:"Dificultad",diffNote:"Elegir una dificultad empieza una partida nueva desde la noche 1. Volver no cambia nada.",menuDiff:"Dificultad: {d}",cNights:"Noches",cWave:"Oleada",cLeaked:"Calma perdida",morning:"Lleg\xF3 al amanecer",back:"Volver",lbUnreachable:"No se puede acceder a la clasificaci\xF3n",lbWait:"Espera un momento.",lbFailed:"No se pudo apuntar.",mTitle:"Amanece.",mText1:"El sol entra por la ventana. Los fantasmas no se han ido para siempre, nunca se van. Pero ahora sabes c\xF3mo dejar la luz encendida.",mText2:"Quince noches. {k} fantasmas disueltos, {l} llegaron a la cama, y aun as\xED te levantaste.",mNote:"Puedes parar aqu\xED. O seguir en vela: a partir de ahora cada noche es un poco m\xE1s oscura, sin fin.",endless:"Seguir sin fin",restart:"Empezar de nuevo",menu:"Men\xFA",wTitle:"La noche ha terminado.",wText:({k:n,l:e})=>`Fuera empieza a clarear. Has disuelto ${n} fantasmas${e?`, ${e} llegaron a la cama`:", ninguno lleg\xF3 a la cama"}.`,wCarry:"Te llevas <b>{b} de valor</b> a la siguiente noche. Ser\xE1 m\xE1s oscura.",wLast:"La pr\xF3xima noche es la \xFAltima.",nightBtn:"Noche {n}",lTitle:"Ataque de p\xE1nico.",lText:"Demasiados pensamientos a la vez. Aguantaste la noche {n} hasta la oleada {w} y disolviste {k} fantasmas.",lNote:"No pasa nada. Respira. Int\xE9ntalo otra vez en el mismo cuarto o empieza de nuevo.",retry:"Repetir noche {n}",settings:"Ajustes",sWeather:"Tiempo",sCharms:"Amuletos",light:"Luz",tLight:"Interruptor: una vez por noche desde la oleada 3. Durante 5 s todos los fantasmas van a mitad de velocidad y se ven (L).",lightOn:"\xA1Luz!",lightLater:"El interruptor funciona desde la oleada 3, una vez por noche.",tonight:"esta noche",weatherNote:"El tiempo cambia al azar cada noche. La primera noche siempre est\xE1 despejada.",phonePaused:"No se puede durante la pausa.",phoneMsg:"Un m\xF3vil se ilumina y potencia a los fantasmas cercanos. T\xF3calo para silenciarlo.",buffsLbl:"Mejoras:",scaleTip:"El n\xFAmero de fantasmas se adapta: cuanto menos avanzan, m\xE1s vienen en la siguiente oleada. Los fantasmas extra no dan valor.",scaleLast:"En la \xFAltima oleada avanzaron de media un {p} %.",k_socken:"Calcetines sucios",k_waesche:"Mont\xF3n de ropa",k_decke:"Ropa de cama",k_korb:"Cesto de ropa",k_buecher:"Pila de libros",k_schuhe:"Zapatos",clutterDesc:"Aqu\xED no se puede construir. Ordena y la casilla queda libre.",clearBtn:"Recoger",offerAuto:"Sin respuesta, la oleada empieza en {s} s.",quit:"Salir",restartNight:"Reiniciar noche",restartDaily:"Reiniciar cuarto",sure:"\xBFSeguro? Pulsa otra vez",toRun:"Volver a la partida normal",saveCode:"C\xF3digo de partida",codeInfo:"Con este c\xF3digo cargas tu partida en otro navegador. Nunca cambia y se guarda solo tras cada cambio. Quien conozca el c\xF3digo puede cargar la partida.",codeSynced:"Guardado por \xFAltima vez: {t}",codeSaving:"Guardando \u2026",copy:"Copiar",copied:"Copiado",codeLoadLbl:"Cargar un c\xF3digo de otro navegador:",loadBtn:"Cargar",codeBad:"El c\xF3digo tiene 8 caracteres.",codeWarn:"Se reemplazar\xE1 la partida de este navegador.",codeNone:"No hay ninguna partida con este c\xF3digo.",offerTitle:"Mientras tanto",take:"Aceptar",skip:"Mejor no",weatherBanner:"{name}: {info}",charmTitle:"Elige un amuleto",charmEff:"cuenta {e}\xD7",charmNote:"Los amuletos duran hasta el final de esta partida y se acumulan. Cada copia extra funciona solo la mitad, y los que ya tienes salen menos.",charmNone:"A\xFAn no tienes amuletos.",charmPicked:"Te llevas: {name}",daily:"Cuarto del d\xEDa",dailyNote:"Un cuarto al d\xEDa, igual para todos: noche {n} sin nada acumulado. Cuenta tu mejor intento por nombre.",dailyBanner:"Cuarto del d\xEDa {day} \xB7 {wege}",dailyWon:"\xA1Cuarto superado!",dailyLost:"Se acab\xF3.",dailyText:"Oleada {w} de {n}, {r} de calma restante, {k} fantasmas disueltos.",dailyAgain:"Intentar otra vez",dailyTomorrow:"Ma\xF1ana habr\xE1 un cuarto nuevo.",boardAll:"General",boardToday:"Hoy",cRuhe:"Calma",achTitle:"Logros",achUnlocked:"Logro: {name}",hNew:"<b>De noche:</b> interruptor de luz (L) una vez por noche, haz clic en los trastos para recogerlos, toca los m\xF3viles que brillan. Entre oleadas a veces hay ofertas, tras cada noche un amuleto."},fr:{sNight:"Nuit",sWave:"Vague",sRuhe:"Calme",sMut:"Courage",sWege:"Chemins",sRoom:"Chambre",tRuhe:"Quand un fant\xF4me atteint ton lit, tu perds du calme. \xC0 0 : crise de panique.",tMut:"Tu gagnes du courage pour chaque fant\xF4me dissip\xE9 et chaque vague tenue.",tWege:"Combien de chemins diff\xE9rents m\xE8nent au lit",tRoom:"Code de cette chambre. Il reste le m\xEAme jusqu\u2019\xE0 la fin de la nuit, m\xEAme apr\xE8s rechargement.",autoLong:"automatique",autoShort:"auto",tAuto:"La vague suivante d\xE9marre seule apr\xE8s 4 s",info:"Descriptions",tInfo:"Afficher ou masquer les descriptions sous les lumi\xE8res (I)",pause:"Pause",resume:"Reprendre",speed:"Vitesse \xD7{s}",soundOn:"Son activ\xE9",soundOff:"Son coup\xE9",startWave:"Lancer la vague {n}",waveRunning:"Vague en cours \u2026",waveLeft:"Encore dans cette vague :",nextWave:"Vague suivante :",lastWaveDone:"Derni\xE8re vague tenue, le matin arrive.",invisible:"(invisible)",resLbl:"D\xE9g\xE2ts",tVer:"Version en ligne",local:"(local)",updTitle:"Nouvelle version",updText:"Une version plus r\xE9cente de Nachtlicht est disponible. Recharger ? Ta partie est gard\xE9e et tu reprends \xE0 la vague suivante.",updLater:"Plus tard",updNow:"Recharger",lang:"Langue",bossBig:"Le Grand Cauchemar est l\xE0. Tiens bon jusqu\u2019au matin.",boss:"Un cauchemar arrive.",newGhost:"Nouveau : {name}. {info}",summon:"Le cauchemar appelle des renforts.",waveDone:"Vague {w} tenue \xB7 +{b} courage",whisperBig:"Tu n\u2019as jamais \xE9t\xE9 \xE0 la hauteur. Tu ne le seras jamais.",whisperBoss:"Et si \xE7a ne s\u2019arr\xEAtait jamais ?",tapAgain:"Touche encore pour construire.",cantBuild:"Impossible de construire ici.",tapNext:"{name} : touche la case suivante.",tapFree:"Touche une case libre.",noMut:"Pas assez de courage.",wege:({n,sp:e})=>n===1?"Un chemin m\xE8ne \xE0 ton lit.":`${n} chemins m\xE8nent \xE0 ton lit${e>1?`, depuis ${e} placards`:""}. Tu dois choisir ce que tu prot\xE8ges.`,lastNight:"La derni\xE8re nuit. {wege} Le Grand Cauchemar attend \xE0 la fin.",nightBanner:({n,endless:e,wege:t})=>`Nuit ${n}${e?" (sans fin)":""} \xB7 ${t}`,tFirst:"Premier",tLast:"Dernier",tStrong:"Plus fort",close:"Fermer",level:"Niveau",path:"Voie",pathHint:"Au niveau III tu choisis une voie. Elle reste jusqu\u2019\xE0 la vente.",fDtype:"Type de d\xE9g\xE2ts",fDmg:"D\xE9g\xE2ts",fRate:"par seconde",fRange:"Port\xE9e",fSlow:"Ralentit",fChain:"Rebonds",fTargets:"Cibles",fBurn:"Br\xFBlure/s",fMark:"D\xE9g\xE2ts en plus",fPause:"Immobilise",aim:"Cible :",upgrade:"Am\xE9liorer",maxLevel:"Niveau max",sell:"Vendre",intro:"Il est tard et tu n\u2019arrives pas \xE0 dormir. Du placard sortent des fant\xF4mes ruminants, des doutes et des ombres qui veulent atteindre ton lit. Installe des lumi\xE8res, respire calmement et retiens-les jusqu\u2019au matin.",introNote:"Quinze nuits jusqu\u2019au matin, ensuite tu peux continuer sans fin si tu veux. Chaque nuit est une nouvelle chambre al\xE9atoire. Plus tard, il y a plus souvent plusieurs chemins vers le lit : ton courage ne suffit pas pour tout, et tu dois choisir.",hBuild:"<b>Construire :</b> choisis une tour en bas (ou 1\u20136), puis clique sur une case libre. Avec Maj, construis-en plusieurs.",hTower:"<b>Clic sur une tour :</b> am\xE9liorer (U), vendre (V), choisir la cible. Au niveau III tu choisis une voie parmi deux.",hDtypes:"<b>Types de d\xE9g\xE2ts :</b> lumi\xE8re, \xE9tincelles, chaleur. Certains fant\xF4mes r\xE9sistent mieux \xE0 un type.",hDtypesTouch:"Touche les fant\xF4mes dans l\u2019aper\xE7u en haut.",hDtypesMouse:"Survole les fant\xF4mes dans l\u2019aper\xE7u en haut \xE0 gauche.",hMobile:"<b>Mobile :</b> choisis une tour en bas, touche une case (montre la port\xE9e), touche encore pour construire. Un doigt fait pivoter, deux doigts zooment et d\xE9placent.",hCamera:"<b>Cam\xE9ra :</b> glisser fait pivoter, la molette zoome, le bouton droit d\xE9place.",hKeys:"<b>Espace</b> met en pause, <b>Entr\xE9e</b> lance la vague suivante, <b>F</b> change la vitesse, <b>I</b> affiche ou masque les descriptions.",cont:({n,w:e})=>`Reprendre \xE0 la nuit ${n}${e?`, vague ${e}`:""}`,newRun:"Commencer la nuit 1",board:"Classement",best:"Plus longue nuit tenue : {n}",bestDone:" \xB7 Tu as d\xE9j\xE0 atteint le matin une fois.",boardNote:"Tri\xE9 par nuits tenues, puis vague, puis le moins de calme perdu. \u2600 = a atteint le matin.",lbLabel:"S\u2019inscrire au classement :",lbPh:"Ton nom",lbSend:"Inscrire",lbNeedName:"Entre un nom.",lbSending:"Inscription \u2026",lbDone:"C\u2019est fait.",lbLoading:"Chargement du classement \u2026",lbEmpty:"Personne pour l\u2019instant.",cName:"Nom",cDiff:"Niveau",diffTitle:"Difficult\xE9",diffNote:"Choisir une difficult\xE9 lance une nouvelle partie depuis la nuit 1. Retour ne change rien.",menuDiff:"Difficult\xE9 : {d}",cNights:"Nuits",cWave:"Vague",cLeaked:"Calme perdu",morning:"A atteint le matin",back:"Retour",lbUnreachable:"Classement inaccessible",lbWait:"Attends un instant.",lbFailed:"L\u2019inscription n\u2019a pas march\xE9.",mTitle:"Le matin.",mText1:"Le soleil entre par la fen\xEAtre. Les fant\xF4mes ne sont pas partis pour toujours, ils ne le sont jamais. Mais maintenant tu sais comment laisser la lumi\xE8re allum\xE9e.",mText2:"Quinze nuits. {k} fant\xF4mes dissip\xE9s, {l} sont arriv\xE9s jusqu\u2019au lit, et pourtant, te voil\xE0 debout.",mNote:"Tu peux t\u2019arr\xEAter ici. Ou continuer \xE0 veiller : d\xE9sormais chaque nuit devient un peu plus sombre, sans fin.",endless:"Continuer sans fin",restart:"Recommencer",menu:"Menu",wTitle:"La nuit est finie.",wText:({k:n,l:e})=>`Dehors, le jour se l\xE8ve. Tu as dissip\xE9 ${n} fant\xF4mes${e?`, ${e} sont arriv\xE9s jusqu\u2019au lit`:", aucun n\u2019est arriv\xE9 jusqu\u2019au lit"}.`,wCarry:"Tu emportes <b>{b} courage</b> dans la nuit suivante. Elle sera plus sombre.",wLast:"La prochaine nuit est la derni\xE8re.",nightBtn:"Nuit {n}",lTitle:"Crise de panique.",lText:"Trop de pens\xE9es \xE0 la fois. Tu as tenu la nuit {n} jusqu\u2019\xE0 la vague {w} et dissip\xE9 {k} fant\xF4mes.",lNote:"Ce n\u2019est pas grave. Respire. R\xE9essaie dans la m\xEAme chambre, ou recommence.",retry:"Rejouer la nuit {n}",settings:"R\xE9glages",sWeather:"M\xE9t\xE9o",sCharms:"Porte-bonheur",light:"Lumi\xE8re",tLight:"Interrupteur : une fois par nuit d\xE8s la vague 3. Pendant 5 s, tous les fant\xF4mes vont deux fois moins vite et sont visibles (L).",lightOn:"Lumi\xE8re !",lightLater:"L\u2019interrupteur marche d\xE8s la vague 3, une fois par nuit.",tonight:"cette nuit",weatherNote:"La m\xE9t\xE9o change au hasard chaque nuit. La premi\xE8re nuit est toujours claire.",phonePaused:"Pas pendant la pause.",phoneMsg:"Un t\xE9l\xE9phone s\u2019allume et renforce les fant\xF4mes proches. Touche-le pour le faire taire.",buffsLbl:"Bonus :",scaleTip:"Le nombre de fant\xF4mes s\u2019adapte : moins ils avancent, plus il en vient \xE0 la vague suivante. Les fant\xF4mes en plus ne donnent pas de courage.",scaleLast:"\xC0 la derni\xE8re vague, ils ont fait en moyenne {p} % du chemin.",k_socken:"Chaussettes sales",k_waesche:"Tas de v\xEAtements",k_decke:"Draps",k_korb:"Panier \xE0 linge",k_buecher:"Pile de livres",k_schuhe:"Chaussures",clutterDesc:"Impossible de construire ici. Range, et la case est libre.",clearBtn:"Ranger",offerAuto:"Sans r\xE9ponse, la vague d\xE9marre dans {s} s.",quit:"Quitter",restartNight:"Recommencer la nuit",restartDaily:"Recommencer la chambre",sure:"S\xFBr ? Clique encore",toRun:"Retour \xE0 la partie normale",saveCode:"Code de sauvegarde",codeInfo:"Avec ce code, tu charges ta partie dans un autre navigateur. Il ne change jamais et la sauvegarde se fait seule apr\xE8s chaque changement. Toute personne qui conna\xEEt le code peut charger la partie.",codeSynced:"Derni\xE8re sauvegarde : {t}",codeSaving:"Sauvegarde \u2026",copy:"Copier",copied:"Copi\xE9",codeLoadLbl:"Charger un code d\u2019un autre navigateur :",loadBtn:"Charger",codeBad:"Le code fait 8 caract\xE8res.",codeWarn:"La partie de ce navigateur sera remplac\xE9e.",codeNone:"Aucune sauvegarde pour ce code.",offerTitle:"Entre-temps",take:"Accepter",skip:"Plut\xF4t pas",weatherBanner:"{name} : {info}",charmTitle:"Choisis un porte-bonheur",charmEff:"compte {e}\xD7",charmNote:"Les porte-bonheur durent jusqu\u2019\xE0 la fin de cette partie et se cumulent. Chaque exemplaire en plus ne compte qu\u2019\xE0 moiti\xE9, et ceux que tu as d\xE9j\xE0 sortent moins souvent.",charmNone:"Pas encore de porte-bonheur.",charmPicked:"Emport\xE9 : {name}",daily:"Chambre du jour",dailyNote:"Une chambre par jour, la m\xEAme pour tous : nuit {n} sans rien d\u2019avant. Ton meilleur essai par nom compte.",dailyBanner:"Chambre du jour {day} \xB7 {wege}",dailyWon:"Chambre r\xE9ussie !",dailyLost:"C\u2019est fini.",dailyText:"Vague {w} sur {n}, {r} de calme restant, {k} fant\xF4mes dissip\xE9s.",dailyAgain:"R\xE9essayer",dailyTomorrow:"Demain, il y aura une nouvelle chambre.",boardAll:"G\xE9n\xE9ral",boardToday:"Aujourd\u2019hui",cRuhe:"Calme",achTitle:"Succ\xE8s",achUnlocked:"Succ\xE8s : {name}",hNew:"<b>La nuit :</b> interrupteur (L) une fois par nuit, clique sur le bazar pour le ranger, touche les t\xE9l\xE9phones qui brillent. Entre les vagues il y a parfois des offres, apr\xE8s chaque nuit un porte-bonheur."}},Il={en:{dtypes:{licht:"Light",funken:"Sparks",waerme:"Warmth"},towers:{nachtlicht:["Night Light","Small warm light. Fires quickly at one ghost.",["Sibling Lights","Hits 2 ghosts at once, 3 at level IV."],["Afterglow","Hits keep burning: 3 s of extra light damage."]],lampe:["Flashlight","Strong beam, long range, slow. Aims at the strongest ghost.",["Check Under the Bed","Double damage, triple against nightmares."],["X-Ray Vision","The beam goes through and hits everything in its line."]],kette:["Fairy Lights","Sparks jump from ghost to ghost. Break shields twice as fast.",["Whole Christmas Tree","Jumps to 2 more ghosts, 4 more at level IV."],["Blown Fuse","Four times the damage to shields, stuns briefly."]],atem:["Calm Breath","Deals no damage, but slows nearby ghosts by 20 %.",["Belly Breathing","Much larger range."],["Hold Your Breath","Every 4 s, briefly stops the strongest ghost in range."]],waerme:["Hot Water Bottle","Short range, warms every ghost around it. Good against groups.",["Blanket Fort","Larger area."],["Freshly Boiled","50 % more damage."]],tagebuch:["Diary","Reveals invisible ghosts. Ghosts in range take 25 % more damage.",["Mind Map","Larger range."],["In Black and White","Ghosts take even more damage (+20 %)."]]},ghosts:{gruebel:["Brooding Ghost","A perfectly ordinary ghost."],fluester:["Whisper","Small and fast. Warmth barely catches it."],zweifel:["Doubt","Splits into two whispers when dissolved."],schatten:["Shadow","Tough. Halves light, weak to warmth. Costs 2 calm."],wolke:["Worry Cloud","Big and slow. Bursts into 5 whispers when dissolved."],abwehr:["Armour","Carries a shield. Sparks break it faster."],schleife:["Rumination Loop","Heals ghosts nearby. Weak to sparks."],verdraengt:["Repression","Invisible. Can only be attacked within a diary\u2019s range."],grossalb:["The Great Nightmare","Final boss of the last night. Calls for backup three times. Costs 10 calm."],albtraum:["Nightmare","Boss. Can\u2019t be slowed and summons ghosts. Costs 5 calm."]},whispers:["Did I turn off the stove?","What if everyone is talking about me?","Tomorrow will be awful.","That was so embarrassing back then.","You won\u2019t manage anyway.","Why did you say that?","What was that noise?","4 more hours of sleep. 3 more \u2026","That email sounded kind of angry.","What if it really is something bad?","Everyone else has it together.","Did you lock the door?"],weather:{klar:["Clear night","Nothing special."],vollmond:["Full moon","Light towers reach 15 % farther."],gewitter:["Thunderstorm","Sparks jump one more time."],regen:["Rain","Everything is calmer: ghosts 8 % slower."],nebel:["Fog","All towers reach 8 % less far, but each ghost gives 15 % more courage."]},phones:{msg:["Message","Nearby ghosts get 40 % faster for 6 s.","+40 % speed"],call:["Call","Nearby ghosts get a shield worth 30 % of their life for 10 s.","shield 30 %"],feed:["Feed","Nearby ghosts turn invisible for 8 s. The diary reveals them.","invisible"],news:["Push news","Heals nearby ghosts by 20 % and makes them take 30 % less damage for 6 s.","+20 % heal, \u221230 % damage"],alarm:["Alarm clock","Rings loudly: all ghosts on the board get 25 % faster for 12 s.","all +25 % speed"]},diffs:{easy:["Easy","Fewer ghosts, no growing waves, weaker and shorter phone buffs, 25 calm."],normal:["Normal","Waves grow up to 1.8\xD7. Phone buffs as usual, 20 calm."],hard:["Hard","25 % more ghosts, waves grow up to 2.5\xD7, phone buffs 30 % stronger, 20 calm."],nightmare:["Nightmare","50 % more ghosts, waves grow up to 3\xD7 and never shrink, phone buffs 30 % stronger and permanent, 15 calm."]},events:{klopf:["A thought knocks","Let it in: +{mut} courage, but every wave until the end of the night brings 2 more shadows."],tee:["Make tea","Get up briefly and make tea: +2 calm for {cost} courage."],fenster:["Open the window","Fresh air: the next wave is 15 % slower. Costs {cost} courage."],fotos:["Old photos","Good memories: all towers deal 20 % more damage next wave. Costs 1 calm."],gruebeln:["Overthink instead","Think instead of sleeping: +{mut} courage, but the next wave has 20 % more health."]},charms:{kissen:["Cuddly pillow","Night lights reach 12 % farther."],sterne:["Glow stars","Light deals 10 % more damage."],socken:["Fluffy socks","Warmth deals 15 % more damage."],spieluhr:["Music box","Calm breath slows 5 percentage points more."],kerze:["Tea light","Fairy lights jump one more time."],lesezeichen:["Bookmark","Diaries reach 15 % farther."],teddy:["Teddy bear","The first wave of every night is 20 % slower."],kakao:["Hot cocoa","You start every night with 2 more calm."],stein:["Lucky stone","Ghosts give 15 % more courage."],werkzeug:["Screwdriver","Upgrading costs 10 % less."],spardose:["Piggy bank","You start every night with 30 more courage."]},gold:["Good Thought","Rare and fast. Catch it for lots of courage. Otherwise it\u2019s simply gone."],ach:{night1:["First night","Survive night 1."],night5:["Halfway tired","Survive night 5."],night10:["Night owl","Survive night 10."],morning:["Morning","Survive all 15 nights."],night20:["Sleepless","Survive night 20 in endless mode."],perfect:["Calm night","Survive a night from night 3 on without losing calm."],purist:["Night lights only","Survive a night from night 3 on with only night lights."],closecall:["Close call","Survive a night with exactly 1 calm left."],gold:["Good thought","Catch a good thought."],gold10:["Optimist","Catch 10 good thoughts."],light:["Lights on","Use the light switch."],tidy:["Tidy room","Tidy up 5 tiles in one night."],phone10:["Do not disturb","Silence 10 phones."],maxed:["Fully charged","Bring a tower to level IV."],charms5:["Collector","Have 5 charms in one run."],daily:["Daily guest","Clear a daily room."],hunter:["Ghost hunter","Dissolve 2,000 ghosts in total."]}},es:{dtypes:{licht:"Luz",funken:"Chispas",waerme:"Calor"},towers:{nachtlicht:["Lamparita","Peque\xF1a luz c\xE1lida. Dispara r\xE1pido a un fantasma.",["Luces hermanas","Dispara a 2 fantasmas a la vez, a 3 en el nivel IV."],["Resplandor","Los impactos siguen quemando: 3 s de da\xF1o de luz extra."]],lampe:["Linterna","Haz potente, gran alcance, lenta. Apunta al fantasma m\xE1s fuerte.",["Mirar bajo la cama","Da\xF1o doble, triple contra pesadillas."],["Visi\xF3n de rayos X","El haz atraviesa y golpea todo lo que hay en su l\xEDnea."]],kette:["Guirnalda","Las chispas saltan de fantasma en fantasma. Rompen escudos el doble de r\xE1pido.",["\xC1rbol de Navidad entero","Salta a 2 fantasmas m\xE1s, a 4 m\xE1s en el nivel IV."],["Fusible fundido","Cu\xE1druple da\xF1o a escudos, aturde un momento."]],atem:["Respiraci\xF3n tranquila","No hace da\xF1o, pero frena un 20 % a los fantasmas cercanos.",["Respiraci\xF3n abdominal","Alcance mucho mayor."],["Contener el aliento","Cada 4 s detiene un momento al fantasma m\xE1s fuerte en alcance."]],waerme:["Bolsa de agua caliente","Alcance corto, calienta a todos los fantasmas alrededor. Buena contra grupos.",["Fuerte de mantas","\xC1rea m\xE1s grande."],["Reci\xE9n hervida","Un 50 % m\xE1s de da\xF1o."]],tagebuch:["Diario","Revela fantasmas invisibles. Los fantasmas en alcance reciben un 25 % m\xE1s de da\xF1o.",["Mapa mental","Mayor alcance."],["Negro sobre blanco","Los fantasmas reciben a\xFAn m\xE1s da\xF1o (+20 %)."]]},ghosts:{gruebel:["Fantasma rumiante","Un fantasma de lo m\xE1s normal."],fluester:["Susurro","Peque\xF1o y r\xE1pido. El calor apenas le afecta."],zweifel:["Duda","Al disolverse se divide en dos susurros."],schatten:["Sombra","Resistente. Reduce la luz a la mitad, d\xE9bil al calor. Cuesta 2 de calma."],wolke:["Nube de preocupaci\xF3n","Grande y lenta. Al disolverse estalla en 5 susurros."],abwehr:["Coraza","Lleva un escudo. Las chispas lo rompen m\xE1s r\xE1pido."],schleife:["Bucle de rumiaci\xF3n","Cura a los fantasmas cercanos. D\xE9bil a las chispas."],verdraengt:["Represi\xF3n","Invisible. Solo se le puede atacar dentro del alcance de un diario."],grossalb:["La Gran Pesadilla","Jefe final de la \xFAltima noche. Pide refuerzos tres veces. Cuesta 10 de calma."],albtraum:["Pesadilla","Jefe. No se puede frenar e invoca fantasmas. Cuesta 5 de calma."]},whispers:["\xBFApagu\xE9 el fuego?","\xBFY si todos hablan de m\xED?","Ma\xF1ana ser\xE1 horrible.","Aquello fue tan vergonzoso.","Total, no lo vas a conseguir.","\xBFPor qu\xE9 dijiste eso?","\xBFQu\xE9 fue ese ruido?","Quedan 4 horas de sue\xF1o. Quedan 3 \u2026","Ese correo sonaba algo enfadado.","\xBFY si de verdad es algo grave?","Todos los dem\xE1s lo tienen controlado.","\xBFCerraste con llave?"],weather:{klar:["Noche despejada","Nada especial."],vollmond:["Luna llena","Las torres de luz llegan un 15 % m\xE1s lejos."],gewitter:["Tormenta","Las chispas saltan una vez m\xE1s."],regen:["Lluvia","Todo est\xE1 m\xE1s tranquilo: fantasmas un 8 % m\xE1s lentos."],nebel:["Niebla","Todas las torres llegan un 8 % menos lejos, pero cada fantasma da un 15 % m\xE1s de valor."]},phones:{msg:["Mensaje","Los fantasmas cercanos van un 40 % m\xE1s r\xE1pido durante 6 s.","+40 % velocidad"],call:["Llamada","Los fantasmas cercanos reciben un escudo del 30 % de su vida durante 10 s.","escudo 30 %"],feed:["Feed","Los fantasmas cercanos se vuelven invisibles durante 8 s. El diario los descubre.","invisibles"],news:["Noticia","Cura un 20 % a los fantasmas cercanos y reciben un 30 % menos de da\xF1o durante 6 s.","+20 % curaci\xF3n, \u221230 % da\xF1o"],alarm:["Despertador","Suena fuerte: todos los fantasmas del tablero van un 25 % m\xE1s r\xE1pido durante 12 s.","todos +25 % velocidad"]},diffs:{easy:["F\xE1cil","Menos fantasmas, sin oleadas crecientes, mejoras de m\xF3vil m\xE1s d\xE9biles y cortas, 25 de calma."],normal:["Normal","Las oleadas crecen hasta 1,8\xD7. Mejoras de m\xF3vil como siempre, 20 de calma."],hard:["Dif\xEDcil","25 % m\xE1s fantasmas, las oleadas crecen hasta 2,5\xD7, mejoras de m\xF3vil un 30 % m\xE1s fuertes, 20 de calma."],nightmare:["Pesadilla","50 % m\xE1s fantasmas, las oleadas crecen hasta 3\xD7 y nunca bajan, mejoras de m\xF3vil un 30 % m\xE1s fuertes y permanentes, 15 de calma."]},events:{klopf:["Un pensamiento llama","D\xE9jalo entrar: +{mut} de valor, pero hasta el final de la noche cada oleada trae 2 sombras m\xE1s."],tee:["Preparar t\xE9","Levantarse un momento a hacer t\xE9: +2 de calma por {cost} de valor."],fenster:["Abrir la ventana","Aire fresco: la siguiente oleada es un 15 % m\xE1s lenta. Cuesta {cost} de valor."],fotos:["Fotos antiguas","Buenos recuerdos: todas las torres hacen un 20 % m\xE1s de da\xF1o en la siguiente oleada. Cuesta 1 de calma."],gruebeln:["Mejor darle vueltas","Pensar en vez de dormir: +{mut} de valor, pero la siguiente oleada tiene un 20 % m\xE1s de vida."]},charms:{kissen:["Coj\xEDn de peluche","Las lamparitas llegan un 12 % m\xE1s lejos."],sterne:["Estrellas fosforescentes","La luz hace un 10 % m\xE1s de da\xF1o."],socken:["Calcetines suaves","El calor hace un 15 % m\xE1s de da\xF1o."],spieluhr:["Caja de m\xFAsica","La respiraci\xF3n tranquila frena 5 puntos m\xE1s."],kerze:["Vela","Las guirnaldas saltan una vez m\xE1s."],lesezeichen:["Marcap\xE1ginas","Los diarios llegan un 15 % m\xE1s lejos."],teddy:["Osito","La primera oleada de cada noche es un 20 % m\xE1s lenta."],kakao:["Cacao","Empiezas cada noche con 2 de calma m\xE1s."],stein:["Piedra de la suerte","Los fantasmas dan un 15 % m\xE1s de valor."],werkzeug:["Destornillador","Mejorar cuesta un 10 % menos."],spardose:["Hucha","Empiezas cada noche con 30 de valor m\xE1s."]},gold:["Buen pensamiento","Raro y r\xE1pido. Si lo atrapas, da mucho valor. Si no, simplemente se va."],ach:{night1:["Primera noche","Supera la noche 1."],night5:["Ojos pesados","Supera la noche 5."],night10:["Ave nocturna","Supera la noche 10."],morning:["Amanecer","Supera las 15 noches."],night20:["Insomnio","Supera la noche 20 en modo sin fin."],perfect:["Noche tranquila","Supera una noche desde la 3 sin perder calma."],purist:["Solo lamparitas","Supera una noche desde la 3 solo con lamparitas."],closecall:["Por los pelos","Supera una noche con exactamente 1 de calma."],gold:["Buen pensamiento","Atrapa un buen pensamiento."],gold10:["Optimista","Atrapa 10 buenos pensamientos."],light:["Luz","Usa el interruptor."],tidy:["Cuarto ordenado","Recoge 5 casillas en una noche."],phone10:["No molestar","Silencia 10 m\xF3viles."],maxed:["A tope","Lleva una torre al nivel IV."],charms5:["Coleccionista","Ten 5 amuletos en una partida."],daily:["Visita diaria","Supera un cuarto del d\xEDa."],hunter:["Cazafantasmas","Disuelve 2000 fantasmas en total."]}},fr:{dtypes:{licht:"Lumi\xE8re",funken:"\xC9tincelles",waerme:"Chaleur"},towers:{nachtlicht:["Veilleuse","Petite lumi\xE8re chaude. Tire vite sur un fant\xF4me.",["Lumi\xE8res s\u0153urs","Tire sur 2 fant\xF4mes \xE0 la fois, 3 au niveau IV."],["R\xE9manence","Les coups continuent de br\xFBler : 3 s de d\xE9g\xE2ts de lumi\xE8re en plus."]],lampe:["Lampe torche","Faisceau puissant, grande port\xE9e, lente. Vise le fant\xF4me le plus fort.",["Regarder sous le lit","D\xE9g\xE2ts doubl\xE9s, tripl\xE9s contre les cauchemars."],["Vision rayons X","Le faisceau traverse et touche tout sur sa ligne."]],kette:["Guirlande","Les \xE9tincelles sautent de fant\xF4me en fant\xF4me. Brisent les boucliers deux fois plus vite.",["Sapin de No\xEBl entier","Saute vers 2 fant\xF4mes de plus, 4 de plus au niveau IV."],["Plombs qui sautent","D\xE9g\xE2ts quadrupl\xE9s aux boucliers, \xE9tourdit bri\xE8vement."]],atem:["Souffle calme","Ne fait pas de d\xE9g\xE2ts, mais ralentit de 20 % les fant\xF4mes proches.",["Respiration ventrale","Port\xE9e bien plus grande."],["Retenir son souffle","Toutes les 4 s, arr\xEAte bri\xE8vement le fant\xF4me le plus fort \xE0 port\xE9e."]],waerme:["Bouillotte","Courte port\xE9e, r\xE9chauffe tous les fant\xF4mes autour. Bonne contre les groupes.",["Cabane de couettes","Zone plus grande."],["Tout juste bouillie","50 % de d\xE9g\xE2ts en plus."]],tagebuch:["Journal intime","R\xE9v\xE8le les fant\xF4mes invisibles. Les fant\xF4mes \xE0 port\xE9e subissent 25 % de d\xE9g\xE2ts en plus.",["Carte mentale","Port\xE9e plus grande."],["Noir sur blanc","Les fant\xF4mes subissent encore plus de d\xE9g\xE2ts (+20 %)."]]},ghosts:{gruebel:["Fant\xF4me ruminant","Un fant\xF4me tout \xE0 fait ordinaire."],fluester:["Murmure","Petit et rapide. La chaleur l\u2019atteint mal."],zweifel:["Doute","Se divise en deux murmures quand il est dissip\xE9."],schatten:["Ombre","Coriace. Divise la lumi\xE8re par deux, sensible \xE0 la chaleur. Co\xFBte 2 de calme."],wolke:["Nuage de soucis","Grand et lent. \xC9clate en 5 murmures quand il est dissip\xE9."],abwehr:["Carapace","Porte un bouclier. Les \xE9tincelles le brisent plus vite."],schleife:["Boucle de rumination","Soigne les fant\xF4mes proches. Sensible aux \xE9tincelles."],verdraengt:["Refoulement","Invisible. Ne peut \xEAtre attaqu\xE9 qu\u2019\xE0 port\xE9e d\u2019un journal intime."],grossalb:["Le Grand Cauchemar","Boss final de la derni\xE8re nuit. Appelle des renforts trois fois. Co\xFBte 10 de calme."],albtraum:["Cauchemar","Boss. Impossible \xE0 ralentir, invoque des fant\xF4mes. Co\xFBte 5 de calme."]},whispers:["J\u2019ai bien \xE9teint la plaque ?","Et si tout le monde parlait de moi ?","Demain sera horrible.","C\u2019\xE9tait tellement g\xEAnant, cette fois-l\xE0.","De toute fa\xE7on tu n\u2019y arriveras pas.","Pourquoi tu as dit \xE7a ?","C\u2019\xE9tait quoi, ce bruit ?","Encore 4 heures de sommeil. Encore 3 \u2026","Ce mail avait l\u2019air un peu f\xE2ch\xE9.","Et si c\u2019\xE9tait vraiment grave ?","Tous les autres s\u2019en sortent.","Tu as ferm\xE9 \xE0 cl\xE9 ?"],weather:{klar:["Nuit claire","Rien de sp\xE9cial."],vollmond:["Pleine lune","Les tours de lumi\xE8re portent 15 % plus loin."],gewitter:["Orage","Les \xE9tincelles rebondissent une fois de plus."],regen:["Pluie","Tout est plus calme : fant\xF4mes 8 % plus lents."],nebel:["Brouillard","Toutes les tours portent 8 % moins loin, mais chaque fant\xF4me rapporte 15 % de courage en plus."]},phones:{msg:["Message","Les fant\xF4mes proches vont 40 % plus vite pendant 6 s.","+40 % vitesse"],call:["Appel","Les fant\xF4mes proches re\xE7oivent un bouclier de 30 % de leur vie pendant 10 s.","bouclier 30 %"],feed:["Fil d\u2019actu","Les fant\xF4mes proches deviennent invisibles pendant 8 s. Le journal les r\xE9v\xE8le.","invisibles"],news:["Alerte info","Soigne les fant\xF4mes proches de 20 % et r\xE9duit leurs d\xE9g\xE2ts subis de 30 % pendant 6 s.","+20 % soin, \u221230 % d\xE9g\xE2ts"],alarm:["R\xE9veil","Sonne fort : tous les fant\xF4mes du plateau vont 25 % plus vite pendant 12 s.","tous +25 % vitesse"]},diffs:{easy:["Facile","Moins de fant\xF4mes, pas de vagues qui grandissent, bonus de t\xE9l\xE9phone plus faibles et plus courts, 25 de calme."],normal:["Normal","Les vagues grandissent jusqu\u2019\xE0 1,8\xD7. Bonus de t\xE9l\xE9phone habituels, 20 de calme."],hard:["Difficile","25 % de fant\xF4mes en plus, vagues jusqu\u2019\xE0 2,5\xD7, bonus de t\xE9l\xE9phone 30 % plus forts, 20 de calme."],nightmare:["Cauchemar","50 % de fant\xF4mes en plus, vagues jusqu\u2019\xE0 3\xD7 qui ne diminuent jamais, bonus de t\xE9l\xE9phone 30 % plus forts et permanents, 15 de calme."]},events:{klopf:["Une pens\xE9e frappe","Laisse-la entrer : +{mut} courage, mais jusqu\u2019\xE0 la fin de la nuit chaque vague am\xE8ne 2 ombres de plus."],tee:["Faire du th\xE9","Se lever un instant pour faire du th\xE9 : +2 calme pour {cost} courage."],fenster:["Ouvrir la fen\xEAtre","De l\u2019air frais : la vague suivante est 15 % plus lente. Co\xFBte {cost} courage."],fotos:["Vieilles photos","De beaux souvenirs : toutes les tours font 20 % de d\xE9g\xE2ts en plus \xE0 la vague suivante. Co\xFBte 1 de calme."],gruebeln:["Ruminer plut\xF4t","R\xE9fl\xE9chir au lieu de dormir : +{mut} courage, mais la vague suivante a 20 % de vie en plus."]},charms:{kissen:["Coussin doudou","Les veilleuses portent 12 % plus loin."],sterne:["\xC9toiles phosphorescentes","La lumi\xE8re fait 10 % de d\xE9g\xE2ts en plus."],socken:["Chaussettes douillettes","La chaleur fait 15 % de d\xE9g\xE2ts en plus."],spieluhr:["Bo\xEEte \xE0 musique","Le souffle calme ralentit de 5 points de plus."],kerze:["Bougie chauffe-plat","Les guirlandes rebondissent une fois de plus."],lesezeichen:["Marque-page","Les journaux intimes portent 15 % plus loin."],teddy:["Nounours","La premi\xE8re vague de chaque nuit est 20 % plus lente."],kakao:["Chocolat chaud","Tu commences chaque nuit avec 2 de calme en plus."],stein:["Pierre porte-bonheur","Les fant\xF4mes rapportent 15 % de courage en plus."],werkzeug:["Tournevis","Am\xE9liorer co\xFBte 10 % de moins."],spardose:["Tirelire","Tu commences chaque nuit avec 30 de courage en plus."]},gold:["Bonne pens\xE9e","Rare et rapide. Attrape-la pour beaucoup de courage. Sinon, elle repart."],ach:{night1:["Premi\xE8re nuit","Tenir la nuit 1."],night5:["Paupi\xE8res lourdes","Tenir la nuit 5."],night10:["Oiseau de nuit","Tenir la nuit 10."],morning:["Le matin","Tenir les 15 nuits."],night20:["Insomnie","Tenir la nuit 20 en mode sans fin."],perfect:["Nuit calme","Tenir une nuit d\xE8s la 3 sans perdre de calme."],purist:["Que des veilleuses","Tenir une nuit d\xE8s la 3 avec seulement des veilleuses."],closecall:["De justesse","Tenir une nuit avec exactement 1 de calme."],gold:["Bonne pens\xE9e","Attraper une bonne pens\xE9e."],gold10:["Optimiste","Attraper 10 bonnes pens\xE9es."],light:["Lumi\xE8re","Utiliser l\u2019interrupteur."],tidy:["Chambre rang\xE9e","Ranger 5 cases en une nuit."],phone10:["Ne pas d\xE9ranger","Faire taire 10 t\xE9l\xE9phones."],maxed:["\xC0 fond","Amener une tour au niveau IV."],charms5:["Collection","Avoir 5 porte-bonheur dans une partie."],daily:["Visite du jour","R\xE9ussir une chambre du jour."],hunter:["Chasseur de fant\xF4mes","Dissiper 2 000 fant\xF4mes au total."]}}},Sf={night1:["Erste Nacht","\xDCberstehe Nacht 1."],night5:["Halb m\xFCde","\xDCberstehe Nacht 5."],night10:["Nachteule","\xDCberstehe Nacht 10."],morning:["Morgen","\xDCberstehe alle 15 N\xE4chte."],night20:["Schlaflos","\xDCberstehe Nacht 20 im Endlosmodus."],perfect:["Ruhige Nacht","\xDCberstehe ab Nacht 3 eine Nacht ohne Ruheverlust."],purist:["Nur Nachtlichter","\xDCberstehe ab Nacht 3 eine Nacht nur mit Nachtlichtern."],closecall:["Knapp","\xDCberstehe eine Nacht mit genau 1 Ruhe."],gold:["Guter Gedanke","Erwische einen guten Gedanken."],gold10:["Optimist","Erwische 10 gute Gedanken."],light:["Licht an","Benutze den Lichtschalter."],tidy:["Aufger\xE4umt","R\xE4um in einer Nacht 5 Felder auf."],phone10:["Nicht st\xF6ren","Schalte 10 Handys stumm."],maxed:["Voll aufgeladen","Bring einen Turm auf Stufe IV."],charms5:["Sammlerherz","Hab 5 Talismane in einem Durchlauf."],daily:["Tagesgast","Schaffe ein t\xE4gliches Zimmer."],hunter:["Geisterj\xE4ger","L\xF6se insgesamt 2.000 Geister auf."]},Es=Object.keys(Sf),Ll=n=>{let e=(Il[Ts].ach||{})[n]||Sf[n];return{name:e[0],desc:e[1]}};Il.de={weather:Object.fromEntries(Object.entries(Zn).map(([n,e])=>[n,[e.name,e.info]])),phones:Object.fromEntries(Object.entries(zt).map(([n,e])=>[n,[e.name,e.info,e.fx]])),diffs:Object.fromEntries(Object.entries(Dn).map(([n,e])=>[n,[e.name,e.info]])),events:Object.fromEntries(Object.entries(ci).map(([n,e])=>[n,[e.name,e.info]])),charms:Object.fromEntries(Object.entries(Nn).map(([n,e])=>[n,[e.name,e.info]])),dtypes:Object.fromEntries(Object.entries(hi).map(([n,e])=>[n,e.name])),towers:Object.fromEntries(Object.entries(Ct).map(([n,e])=>[n,[e.name,e.desc,[e.paths.a.name,e.paths.a.desc],[e.paths.b.name,e.paths.b.desc]]])),ghosts:Object.fromEntries(Object.entries(Qe).map(([n,e])=>[n,[e.name,e.info]])),whispers:Ss.slice()};var Ts="de",Dl=()=>Ts,Ah=()=>Vy[Ts];function Ch(n){Ts=ga[n]?n:"de";let e=Il[Ts],t=Il.de;for(let i in hi)hi[i].name=e.dtypes[i]||t.dtypes[i];for(let i in Ct){let[s,r,a,o]=e.towers[i]||t.towers[i],l=Ct[i];l.name=s,l.desc=r,l.paths.a.name=a[0],l.paths.a.desc=a[1],l.paths.b.name=o[0],l.paths.b.desc=o[1]}for(let i in Qe){let[s,r]=(i==="gold"?e.gold:e.ghosts[i])||t.ghosts[i];Qe[i].name=s,Qe[i].info=r}for(let[i,s]of[[Zn,"weather"],[zt,"phones"],[Dn,"diffs"],[ci,"events"],[Nn,"charms"]])for(let r in i){let[a,o,l]=(e[s]||{})[r]||t[s][r];i[r].name=a,i[r].info=o,l&&(i[r].fx=l)}Ss.splice(0,Ss.length,...e.whispers),typeof document<"u"&&(document.documentElement.lang=Ts)}function D(n,e={}){let t=bf[Ts][n]??bf.de[n]??n;return typeof t=="function"?t(e):t.replace(/\{(\w+)\}/g,(i,s)=>e[s]!==void 0?e[s]:i)}function Rh(n=document){n.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=D(e.dataset.i18n)),n.querySelectorAll("[data-i18n-title]").forEach(e=>e.title=D(e.dataset.i18nTitle))}var gn={url:"https://smkrjeclpgmbknithiqe.supabase.co",key:"sb_publishable_c3MfGT9aDZdh7pR1AGMDzA_UDhLXyqA"},Ii=()=>!!(gn.url&&gn.key);function As(){let n={apikey:gn.key,"Content-Type":"application/json"};return gn.key.startsWith("eyJ")&&(n.Authorization="Bearer "+gn.key),n}async function wf(n=20){let e=i=>`select=name,nights,wave,leaked,finished,created_at${i?",lvl":""}&order=${i?"lvl.desc,":""}nights.desc,wave.desc,leaked.asc,created_at.asc&limit=${n}`,t=await fetch(`${gn.url}/rest/v1/scores?${e(!0)}`,{headers:As()});if(t.ok||(t=await fetch(`${gn.url}/rest/v1/scores?${e(!1)}`,{headers:As()})),!t.ok)throw new Error(D("lbUnreachable"));return t.json()}async function Tf({name:n,nights:e,wave:t,killed:i,leaked:s,lvl:r=1}){let a={p_name:n,p_nights:e,p_wave:t,p_killed:i,p_leaked:s},o=c=>fetch(`${gn.url}/rest/v1/rpc/submit_score`,{method:"POST",headers:As(),body:JSON.stringify(c)}),l=await o({...a,p_lvl:r});if(l.status===404&&(l=await o(a)),!l.ok){let c=await l.text();throw new Error(/zu schnell/.test(c)?D("lbWait"):D("lbFailed"))}}async function Ef(n,e=20){let t=`select=name,won,wave,ruhe,killed&day=eq.${encodeURIComponent(n)}&order=won.desc,wave.desc,ruhe.desc,killed.desc,created_at.asc&limit=${e}`,i=await fetch(`${gn.url}/rest/v1/daily_scores?${t}`,{headers:As()});if(!i.ok)throw new Error(D("lbUnreachable"));return i.json()}async function Af({day:n,name:e,won:t,wave:i,ruhe:s,killed:r}){let a=await fetch(`${gn.url}/rest/v1/rpc/submit_daily`,{method:"POST",headers:As(),body:JSON.stringify({p_day:n,p_name:e,p_won:t,p_wave:i,p_ruhe:s,p_killed:r})});if(!a.ok){let o=await a.text();throw new Error(/zu schnell/.test(o)?D("lbWait"):D("lbFailed"))}}var Hy="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";function Cf(){let n=new Uint32Array(8);return crypto.getRandomValues(n),Array.from(n,e=>Hy[e%32]).join("")}var Rf=n=>String(n||"").toUpperCase().replace(/[^0-9A-Z]/g,"").slice(0,8),Ph=n=>n.slice(0,4)+"-"+n.slice(4);async function Pf(n,e){if(!(await fetch(`${gn.url}/rest/v1/rpc/save_game`,{method:"POST",headers:As(),body:JSON.stringify({p_code:n,p_data:e})})).ok)throw new Error(D("lbFailed"))}async function If(n){let e=await fetch(`${gn.url}/rest/v1/rpc/load_game`,{method:"POST",headers:As(),body:JSON.stringify({p_code:n})});if(!e.ok)throw new Error(D("lbUnreachable"));return e.json()}var X=n=>document.getElementById(n),Gh="nachtlicht-v1",Jf={};try{Jf=JSON.parse(localStorage.getItem(Gh)||"{}")}catch{}var ie=Object.assign({best:0,night:1,bonus:0,auto:!1,info:!0,seenTypes:[],finished:!1,total:{killed:0,leaked:0},charms:[],ach:{},life:{killed:0,gold:0,phones:0}},Jf);Ch(ie.lang||Mf());var Pt=()=>{try{localStorage.setItem(Gh,JSON.stringify(ie))}catch{}Kf()},Lf=0,xr="",Wy=()=>{let n=new Date,e=t=>String(t).padStart(2,"0");return`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())}-${e(n.getHours())}-${e(n.getMinutes())}-${e(n.getSeconds())}`};function Kf(n){!ie.cloud||!Ii()||(clearTimeout(Lf),Lf=setTimeout(async()=>{try{await Pf(ie.cloud,ie),xr=Wy()}catch{xr=""}let e=document.getElementById("cloudStatus");e&&(e.textContent=xr?D("codeSynced",{t:xr}):D("lbUnreachable"))},n?50:3e3))}var jf=matchMedia("(prefers-reduced-motion: reduce)").matches,Jt=new wl({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});Jt.setPixelRatio(Math.min(2,devicePixelRatio));Jt.outputColorSpace=qt;Jt.shadowMap.enabled=!0;Jt.shadowMap.type=gs;Jt.domElement.id="view";document.body.prepend(Jt.domElement);var fi=new kr;fi.background=new ze(527126);fi.fog=new Br(527126,18,42);var Bn=new ln(45,1,.1,200),On=new Cl(Bn,Jt.domElement);On.enableDamping=!0;On.maxPolarAngle=1.25;On.minDistance=6;On.maxDistance=40;On.mouseButtons={LEFT:0,MIDDLE:1,RIGHT:2};var Nh=new Kr(6978761,1182748,.9),Uh=new ta(2236996,.6);fi.add(Nh,Uh);var ns=new ea(11188479,1.6);ns.castShadow=!0;ns.shadow.mapSize.set(2048,2048);ns.shadow.bias=-8e-4;fi.add(ns,ns.target);var Ps=matchMedia("(pointer: coarse)").matches,Xy=()=>innerWidth<=760||innerHeight<=500;function Qf(){document.documentElement.style.setProperty("--hdr",document.querySelector("header").offsetHeight+"px");let n=innerWidth,e=innerHeight;Jt.setSize(n,e),Bn.aspect=n/e,Bn.updateProjectionMatrix(),typeof R<"u"&&R&&ep()}function ep(){let n=R.level,e=Bn.aspect,t=e<.85,i=(t?n.H:n.W)+2,s=(t?n.W:n.H)+2,r=ai.degToRad(Bn.fov/2),a=Math.atan(Math.tan(r)*e),o=Math.max(i/2/Math.tan(a),s/2*.9/Math.tan(r))+s*(t?.1:.25);Xy()&&(o*=t?1:innerHeight<=500?1.25:1.12);let l=t?new N(.62,.78,0):new N(0,.8,.6);On.target.set(t?.4:0,0,t?0:.5),Bn.position.copy(On.target).addScaledVector(l.normalize(),o),On.maxDistance=Math.max(40,o*1.6);let c=R.weather==="nebel"?.62:1;fi.fog.near=o*.7*c,fi.fog.far=o*1.9*c,On.update()}addEventListener("resize",Qf);Qf();var tp=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);let i=new ms(n);return i.colorSpace=qt,i})(),vr=(n,e=.5)=>new $e({map:tp,color:n,transparent:!0,opacity:e,blending:dn,depthWrite:!1}),Qt=new qi(1,1),Ye=(n,e={})=>new Xn({color:n,roughness:.85,metalness:.05,...e}),R=null,pt=null,Vh=0,Hh=0,is=1,tt=!1,Zt=null,nt=null,Kn=new Map,as=new Map,xa=[],Bl=new Map,ba=new Map,ya=null,Ul=6,Cs=0,Di=null,Un=null,Is=null,di=null,_n=0,Et=(n,e,t=0)=>new N(n-Vh,t,e-Hh);function qy(){pt&&(fi.remove(pt),pt.traverse(d=>{d.geometry&&d.geometry!==Qt&&d.geometry.dispose()})),Kn.clear(),as.clear(),Bl.clear(),ba.clear(),xa.length=0,pt=new st,fi.add(pt);let n=R.level;Vh=(n.W-1)/2,Hh=(n.H-1)/2;let e=Ms(n.seed),t=new re(new et(n.W+3,.2,n.H+3),Ye(1317420));t.position.y=-.42,t.receiveShadow=!0,pt.add(t);let i=[],s=[];for(let d=0;d<n.H;d++)for(let g=0;g<n.W;g++){let _=n.grid[d*n.W+g];(_===es||_===Ri?i:s).push([g,d,_])}let r=new At,a=new ps(new et(1,.32,1),Ye(3811874),i.length);i.forEach(([d,g],_)=>{r.position.copy(Et(d,g,-.165)),r.updateMatrix(),a.setMatrixAt(_,r.matrix)}),a.receiveShadow=!0,pt.add(a);let o=new re(new qi(n.W,n.H),new Xn({map:$y(n,e),roughness:.8,metalness:0,alphaTest:.5}));o.rotation.x=-Math.PI/2,o.position.set(0,.001,0),o.receiveShadow=!0,pt.add(o),Zy(n,e);let l=new ps(new et(1,.12,1),Ye(8023966,{emissive:2760517}),s.length);s.forEach(([d,g],_)=>{r.position.copy(Et(d,g,-.3)),r.updateMatrix(),l.setMatrixAt(_,r.matrix),l.setColorAt(_,new ze(8023966).multiplyScalar(.9+e()*.15))}),l.receiveShadow=!0,pt.add(l);let c=[8014684,4156794,9075274,4935546,6963007];for(let d=0;d<26;d++){let g=Math.floor(e()*4),_=g<2?-1.4+e()*(n.W+1.8):g===2?-1.5:n.W+.5,u=g>=2?-1.4+e()*(n.H+1.8):g===0?-1.5:n.H+.5,p=.12+e()*.3,y=new re(new et(.3+e()*.5,p,.3+e()*.4),Ye(c[d%5]));y.position.copy(Et(_,u,-.32+p/2)),y.rotation.y=e()*3,y.castShadow=!0,pt.add(y)}for(let d of n.clutter){let g=Ky(d);g.position.copy(Et(d.x,d.y,0)),g.rotation.y=d.rot,g.traverse(_=>{_.isMesh&&(_.castShadow=!0,_.receiveShadow=!0)}),pt.add(g),Bl.set(d.x+","+d.y,g)}if(ya=null,R.weather==="regen"&&!jf){let g=new Float32Array(2100);for(let u=0;u<700;u++)g[u*3]=(e()-.5)*(n.W+4),g[u*3+1]=e()*9,g[u*3+2]=(e()-.5)*(n.H+4);let _=new Yt;_.setAttribute("position",new ot(g,3)),ya=new Xr(_,new tr({color:10467583,size:.06,transparent:!0,opacity:.55,depthWrite:!1})),pt.add(ya)}ns.intensity=R.weather==="vollmond"?2.6:R.weather==="nebel"?1.1:1.6,n.spawns.forEach(([d,g])=>{let _=new st,u=new re(new et(.9,1.5,.55),Ye(2760752));u.position.y=.45,u.castShadow=!0,_.add(u);let p=new re(new et(.06,1.2,.58),new $e({color:11832575}));p.position.y=.45,_.add(p);let y=new re(Qt,vr(10185727,.9));y.rotation.x=-Math.PI/2,y.scale.setScalar(2.2),y.position.y=-.22,_.add(y),_.position.copy(Et(d,g,0)),d===0?_.rotation.y=Math.PI/2:g===0?_.rotation.y=0:_.rotation.y=Math.PI,d===0?_.position.x-=.2:g===0?_.position.z-=.2:_.position.z+=.2,pt.add(_)});{let[d,g]=n.goal,_=new st,u=new re(new et(1.5,.3,1.1),Ye(7231041));u.position.y=-.05;let p=new re(new et(1.4,.2,1),Ye(14673130));p.position.y=.2;let y=new re(new et(.95,.24,1.04),Ye(4026024));y.position.set(-.25,.24,0);let w=new re(new et(.32,.14,.75),Ye(16184042));w.position.set(.5,.36,0);let M=new re(new et(.12,.8,1.1),Ye(7231041));M.position.set(.74,.25,0);let A=new re(new ft(.13,16,12),Ye(11565642));A.position.set(.2,.42,.25);for(let x of[u,p,y,w,M,A])x.castShadow=!0,x.receiveShadow=!0,_.add(x);let T=new re(Qt,vr(16765578,.55));T.rotation.x=-Math.PI/2,T.scale.setScalar(3.2),T.position.y=-.22,_.add(T),_.position.copy(Et(d,g,0)),_.position.x+=.35,pt.add(_),di={g:_,glow:T,shake:0}}let h=n.routes.length*6;Di=new ps(new ft(.06,8,6),new $e({color:13150463,transparent:!0,opacity:.8}),h),Di.userData.items=[],n.routes.forEach(d=>{for(let g=0;g<6;g++)Di.userData.items.push({ro:d,d:g/6*d.len})}),pt.add(Di),Un=new re(Qt,new $e({color:8188064,transparent:!0,opacity:.35,depthWrite:!1})),Un.rotation.x=-Math.PI/2,Un.scale.setScalar(.96),Un.visible=!1,pt.add(Un),Is=new re(new Mn(.96,1,64),new $e({color:16777215,transparent:!0,opacity:.45,side:Tt,depthWrite:!1})),Is.rotation.x=-Math.PI/2,Is.visible=!1,pt.add(Is);let m=Math.max(n.W,n.H*1.4);ep(),ns.position.set(-n.W*.4,14,-n.H*.6);let f=ns.shadow.camera;f.left=-m,f.right=m,f.top=m,f.bottom=-m,f.near=1,f.far=50,f.updateProjectionMatrix()}var Df=[["#7a3b4c","#c98a6a"],["#2f5170","#9fc0d8"],["#4f6b45","#d8c98a"],["#6e5a2f","#e0c890"],["#54407a","#c9a8ff"],["#7a4a2a","#e8b07a"]];function $y(n,e){let i=document.createElement("canvas");i.width=n.W*64,i.height=n.H*64;let s=i.getContext("2d"),r=64/3;for(let l=0;l<i.height;l+=r){let c=-e()*64*3;for(;c<i.width;){let h=64*(2+e()*3),m=30+e()*10,f=22+e()*8;s.fillStyle=`hsl(${f},${32+e()*10}%,${m}%)`,s.fillRect(c,l,h,r),s.strokeStyle="rgba(30,18,10,.18)",s.lineWidth=1;for(let d=0;d<3;d++){let g=l+3+e()*(r-6);s.beginPath(),s.moveTo(c,g),s.bezierCurveTo(c+h*.3,g+2,c+h*.6,g-2,c+h,g+e()*2),s.stroke()}s.fillStyle="rgba(20,12,6,.55)",s.fillRect(c,l,2,r),c+=h}s.fillStyle="rgba(20,12,6,.5)",s.fillRect(0,l,i.width,1.5)}let a=2+Math.floor(e()*3);for(let l=0;l<a;l++){let c=(3+Math.floor(e()*4))*64,h=(2+Math.floor(e()*3))*64,m=Math.floor(e()*(n.W*64-c)),f=Math.floor(e()*(n.H*64-h)),[d,g]=Df[Math.floor(e()*Df.length)],_=Math.floor(e()*3),u=e()<.35;if(s.save(),s.beginPath(),u?s.ellipse(m+c/2,f+h/2,c/2,h/2,0,0,Math.PI*2):s.rect(m,f,c,h),s.clip(),s.fillStyle=d,s.fillRect(m,f,c,h),s.fillStyle=g,_===0)for(let p=0;p<c;p+=18)s.fillRect(m+p,f,6,h);else if(_===1)for(let p=f+14;p<f+h;p+=28)for(let y=m+14+p/28%2*14;y<m+c;y+=28)s.beginPath(),s.moveTo(y,p-8),s.lineTo(y+8,p),s.lineTo(y,p+8),s.lineTo(y-8,p),s.fill();else{s.globalAlpha=.5;for(let p=0;p<40;p++)s.beginPath(),s.arc(m+e()*c,f+e()*h,3+e()*6,0,Math.PI*2),s.fill();s.globalAlpha=1}s.strokeStyle=g,s.lineWidth=7,s.globalAlpha=.9,s.beginPath(),u?s.ellipse(m+c/2,f+h/2,c/2-10,h/2-10,0,0,Math.PI*2):s.rect(m+10,f+10,c-20,h-20),s.stroke(),s.globalAlpha=1;for(let p=0;p<c*h/60;p++)s.fillStyle=e()<.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.07)",s.fillRect(m+e()*c,f+e()*h,2,2);s.restore()}s.strokeStyle="rgba(10,8,20,.32)",s.lineWidth=1.5;for(let l=0;l<=n.W;l++)s.beginPath(),s.moveTo(l*64,0),s.lineTo(l*64,i.height),s.stroke();for(let l=0;l<=n.H;l++)s.beginPath(),s.moveTo(0,l*64),s.lineTo(i.width,l*64),s.stroke();for(let l=0;l<n.H;l++)for(let c=0;c<n.W;c++){let h=n.grid[l*n.W+c];h!==es&&h!==Ri&&s.clearRect(c*64,l*64,64,64)}let o=new ms(i);return o.colorSpace=qt,o.anisotropy=Math.min(8,Jt.capabilities.getMaxAnisotropy()),o}var Fh=[],Fl=2.8;function Yy(n){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d"),i=[220,260,160,20][Math.floor(n()*4)];t.fillStyle=`hsl(${i},22%,26%)`,t.fillRect(0,0,256,256),t.fillStyle=`hsla(${i},25%,36%,.6)`;for(let r=0;r<256;r+=32)t.fillRect(r,0,10,256);t.fillStyle=`hsla(${i},30%,50%,.25)`;for(let r=16;r<256;r+=48)for(let a=21;a<256;a+=32)t.beginPath(),t.arc(a,r+a/32%2*24,4,0,Math.PI*2),t.fill();let s=new ms(e);return s.colorSpace=qt,s.wrapS=s.wrapT=1e3,s}function Zy(n,e){Fh=[];let t=Yy(e),i=n.W+3,s=n.H+3,r=.18,a=[{n:new N(0,0,-1),len:i,pos:new N(0,0,-s/2),rot:0},{n:new N(0,0,1),len:i,pos:new N(0,0,s/2),rot:Math.PI},{n:new N(-1,0,0),len:s,pos:new N(-i/2,0,0),rot:Math.PI/2},{n:new N(1,0,0),len:s,pos:new N(i/2,0,0),rot:-Math.PI/2}],o=Math.floor(e()*4);a.forEach((l,c)=>{let h=new st;h.position.copy(l.pos),h.position.y=-.32,h.rotation.y=l.rot;let m=t.clone();m.needsUpdate=!0,m.repeat.set(l.len/1.6,Fl/1.6);let f=new Xn({map:m,roughness:.95}),d=new re(new et(l.len+r,Fl,r),f);d.position.y=Fl/2,d.receiveShadow=!0,h.add(d);let g=new re(new et(l.len+r+.02,.22,r+.06),Ye(14209216));g.position.y=.11,h.add(g);let _=new st;if(h.add(_),c===o){let u=Math.min(2.6,l.len*.3),p=(e()-.5)*(l.len-u-2),y=new re(Qt,new $e({color:R.weather==="gewitter"||R.weather==="regen"?2766160:3426170}));y.scale.set(u,1.3,1),y.position.set(p,1.6,r/2+.01),_.add(y);let w=new re(new ft(.16,16,10),new $e({color:16052440}));w.position.set(p+u*.25,1.85,r/2+.02),w.scale.z=.2,_.add(w);let M=new re(Qt,vr(11188479,.35));M.scale.set(u*1.8,2.4,1),M.position.set(p,1.6,r/2+.03),_.add(M);let A=Ye(15262420);for(let[x,S,B,I]of[[u+.16,.08,0,.69],[u+.16,.12,0,-.69],[.08,1.4,-u/2-.04,0],[.08,1.4,u/2+.04,0],[.05,1.3,0,0]]){let F=new re(new et(x,S,.08),A);F.position.set(p+B,1.6+I,r/2+.04),_.add(F)}let T=new re(new et(u+.4,.06,.22),A);T.position.set(p,.9,r/2+.1),_.add(T)}else{let u=1+Math.floor(e()*2);for(let p=0;p<u;p++){let y=.5+e()*.6,w=.4+e()*.5,M=(e()-.5)*(l.len-3),A=new re(new et(y+.1,w+.1,.05),Ye(e()<.5?2759956:12560250));A.position.set(M,1.5+e()*.5,r/2+.025),_.add(A);let T=new re(Qt,Ye(new ze().setHSL(e(),.35,.35)));T.scale.set(y,w,1),T.position.copy(A.position).setZ(r/2+.052),_.add(T)}}_.traverse(u=>{u.isMesh&&(u.castShadow=!1)}),pt.add(h),Fh.push({g:h,body:d,decor:_,n:l.n,h:1})})}function Jy(n){let e=Bn.position.clone().sub(On.target).setY(0).normalize();for(let t of Fh){let s=t.n.dot(e)>.25?.12:1;t.h+=(s-t.h)*Math.min(1,n*6),t.body.scale.y=t.h,t.body.position.y=Fl*t.h/2,t.decor.visible=t.h>.8}}var Nf=[9063260,4156794,6978106,4935578,10119738,7829367,11575440],Li=new ft(.5,14,10);function Ky(n){let e=new st,t=s=>Nf[Math.floor(n.v*97+s*3)%Nf.length],i=(s,r,a,o,l,c,h,m,f=0,d=0)=>{let g=new re(s,Ye(r));return g.scale.set(a,o,l),g.position.set(c,h,m),g.rotation.set(0,f,d),e.add(g),g};if(n.kind==="socken"){for(let[r,a,o,l]of[[0,-.12,.05,.4],[1,.14,-.1,-.9]]){let c=new st;c.position.set(a,0,o),c.rotation.y=l,e.add(c);let h=new re(new Mt(.07,.07,.34,10),Ye(t(r)));h.rotation.z=Math.PI/2,h.position.y=.07,c.add(h);let m=new re(new Mt(.075,.075,.18,10),Ye(t(r)));m.position.set(.2,.07,.07),m.rotation.x=Math.PI/2,c.add(m);let f=new re(new ft(.078,10,8),Ye(5917242));f.position.set(.2,.07,.16),c.add(f)}let s=new re(Li,new $e({color:10149738,transparent:!0,opacity:.12,depthWrite:!1}));s.scale.set(.5,.3,.5),s.position.y=.35,e.add(s)}else if(n.kind==="waesche")i(Li,t(0),.85,.32,.7,0,.12,0),i(Li,t(1),.55,.26,.5,.12,.26,-.08,.6),i(Li,t(2),.45,.22,.4,-.15,.3,.1,1.2),i(new et(.5,.03,.12),t(3),1,1,1,.1,.38,.12,.4,.2);else if(n.kind==="decke")i(Li,14673130,.95,.28,.85,0,.1,0),i(Li,4026024,.7,.3,.6,-.08,.2,.05,.8),i(Li,14673130,.4,.22,.35,.2,.28,-.1);else if(n.kind==="korb"){let s=new re(new Mt(.36,.3,.42,16,1,!0),Ye(11569754,{side:Tt}));s.position.y=.21,e.add(s),i(new Mt(.3,.3,.02,16),10123850,1,1,1,0,.01,0),i(Li,t(0),.62,.35,.62,0,.42,0),i(Li,t(4),.3,.2,.3,.15,.56,.05)}else if(n.kind==="buecher")for(let s=0;s<3+Math.floor(n.v*3);s++)i(new et(.5,.09,.36),t(s+2),1,1,1,s%2*.03,.045+s*.09,0,s*.35%.9);else for(let[s,r,a,o,l]of[[0,-.12,0,.3,0],[1,.15,.08,-.6,1.2]]){let c=new st;c.position.set(r,0,a),c.rotation.set(0,o,0),e.add(c);let h=new st;h.rotation.x=l*.9,c.add(h);let m=new re(new et(.16,.04,.4),Ye(15658734));m.position.y=.04,h.add(m);let f=new re(new et(.15,.12,.3),Ye(t(s+1)));f.position.set(0,.11,-.04),h.add(f)}return e}var Uf=(()=>{let n=[];for(let i=0;i<=12;i++){let s=i/12*(Math.PI/2);n.push(new Ce(Math.sin(s)*.5,.55+Math.cos(s)*.5))}n.reverse(),n.push(new Ce(.52,.2),new Ce(.56,0));let e=new Zr(n,28),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getY(i);if(s<.05){let r=Math.atan2(t.getZ(i),t.getX(i));t.setY(i,s+Math.sin(r*7)*.08)}}return e.computeVertexNormals(),e})(),Ff=new ft(.075,10,8),jy=new ft(.06,10,8);function Qy(n,e,t){let i=n==="gold"?1:n==="schatten"||e.boss?.15:.35,s={schatten:.95,verdraengt:.55,wolke:.88,abwehr:.95,albtraum:.95}[n]??.82,r=Ye(e.color,{emissive:e.color,emissiveIntensity:i,transparent:!0,opacity:s,roughness:.5}),a=(g,_=0,u=0,p=0,y=t)=>{let w=new re(g,r);return w.position.set(_,u,p),w.castShadow=!0,y.add(w),w},o=new $e({color:1118488}),l=(g,_,u,p,y=1118488,w=t)=>{let M=y===1118488?o:new $e({color:y});for(let A of[-1,1]){let T=new re(Ff,M);T.position.set(g,_,A*u),T.scale.set(.6*p,1.3*p,p),w.add(T)}},c=(g,_=0,u=.45)=>{let p=new re(Qt,new $e({map:tp,color:_,transparent:!0,opacity:u,depthWrite:!1}));return p.rotation.x=-Math.PI/2,p.scale.setScalar(g),p.position.y=.02,p},h,m=null,f=null,d=.12;if(n==="fluester"){h=a(new ft(.34,18,14),.1,.55,0);let g=new re(new Xi(.3,.95,16),r);g.rotation.z=Math.PI/2,g.position.set(-.45,.55,0),t.add(g),l(.38,.6,.1,.7),d=.25,m=(_,u)=>{_.g.position.z=Math.sin(_.phase*3)*.14,g.scale.set(1+Math.sin(_.phase*6)*.15,1,1),g.rotation.y=Math.sin(_.phase*3)*.4}}else if(n==="zweifel"){let g=new st,_=new st;t.add(g,_),h=a(new ft(.34,18,14),0,.5,0,g),a(new ft(.34,18,14),0,.5,0,_);for(let[u,p]of[[g,-1],[_,1]]){let y=new re(Ff,o);y.position.set(.3,.6,p*.05),y.scale.set(.8,1.6,1.2),u.add(y);let w=new re(new et(.03,.03,.16),o);w.position.set(.32,.76,p*.04),w.rotation.x=p*.5,u.add(w)}m=u=>{let p=.17+Math.sin(u.phase*1.3)*.07;g.position.set(0,Math.sin(u.phase)*.06,-p),_.position.set(0,-Math.sin(u.phase)*.06,p),g.rotation.x=-.15,_.rotation.x=.15}}else if(n==="schatten"){let g=new st;g.rotation.z=-.18,t.add(g),h=a(new Mt(.16,.34,1.25,14),0,.62,0,g),a(new ft(.2,14,12),.05,1.38,0,g);let _=[];for(let u of[-1,1]){let p=new st;p.position.set(.02,1.15,u*.22),g.add(p);let y=new re(new Mt(.035,.05,.95,8),r);y.position.y=-.47,p.add(y),_.push(p)}l(.2,1.42,.08,.6,13081599,g),t.add(c(1.6,0,.6)),d=0,m=u=>{u.g.position.y=0,_.forEach((p,y)=>{p.rotation.z=Math.sin(u.phase*1.2+y*Math.PI)*.35+.2}),g.rotation.x=Math.sin(u.phase*.6)*.06}}else if(n==="wolke"){h=a(new ft(.42,16,12),0,.95,0);for(let[y,w,M,A]of[[-.35,.88,.25,.3],[.3,.9,-.28,.32],[-.2,1.15,-.2,.3],[.25,1.1,.22,.28],[.05,.82,.42,.25]])a(new ft(A,14,10),y,w,M);l(.4,1,.13,.9);let g=new re(new et(.03,.03,.18),o);g.position.set(.42,1.16,.12),g.rotation.x=.4,t.add(g);let _=g.clone();_.position.z=-.12,_.rotation.x=-.4,t.add(_);let u=new $e({color:10471679,transparent:!0,opacity:.8}),p=[];for(let y=0;y<9;y++){let w=new re(new Mt(.015,.015,.14,4),u);w.position.set((Math.random()-.5)*.7,Math.random()*.6,(Math.random()-.5)*.7),t.add(w),p.push(w)}d=.35,m=(y,w)=>{for(let M of p)M.position.y-=w*2.2,M.position.y<-.3&&(M.position.y=.6)}}else if(n==="abwehr"){let g=new st;g.position.y=.45,t.add(g),h=a(new ft(.36,18,14),0,0,0,g);let _=new Xi(.08,.36,6);for(let u=0;u<26;u++){let p=1-u/25*2,y=Math.sqrt(1-p*p),w=u*2.39996,M=new N(Math.cos(w)*y,p,Math.sin(w)*y),A=new re(_,r);A.position.copy(M.clone().multiplyScalar(.42)),A.quaternion.setFromUnitVectors(new N(0,1,0),M),g.add(A)}l(.34,.5,.11,.7),d=.02,m=(u,p,y)=>{g.rotation.z-=p*y.speed*(1-y.slow)*2.6*(y.stun>0?0:1),u.g.position.y=Math.abs(Math.sin(u.phase*2))*.05}}else if(n==="schleife"){let g=new st;g.position.y=.55,t.add(g),h=a(new Ti(.36,.13,12,32),0,0,0,g);for(let p=0;p<4;p++){let y=new re(new ft(.07,8,6),r),w=p/4*Math.PI*2;y.position.set(Math.cos(w)*.36,Math.sin(w)*.36,.13),g.add(y)}let _=new re(new ft(.17,14,12),new $e({color:16056312}));_.position.y=.55,t.add(_);let u=new re(new ft(.08,10,8),o);u.position.set(.13,.55,0),t.add(u),f=new re(new Ti(.42,.03,8,32),new $e({color:8380592,transparent:!0,opacity:.8})),f.rotation.x=Math.PI/2,f.position.y=1.15,t.add(f),d=.05,m=(p,y,w)=>{g.rotation.z-=y*3*(w.stun>0?0:1),u.position.z=Math.sin(p.phase*.7)*.06}}else if(n==="verdraengt"){let g=new Mt(.22,.42,1,20,6,!0),_=g.attributes.position;for(let u=0;u<_.count;u++){let p=_.getY(u);if(p<-.3){let y=Math.atan2(_.getZ(u),_.getX(u));_.setY(u,p+Math.sin(y*5)*.08)}}g.computeVertexNormals(),r.side=Tt,h=a(g,0,.6,0),a(new ft(.22,16,10,0,Math.PI*2,0,Math.PI/2),0,1.1,0),l(.2,.95,.08,.8),m=u=>{h.scale.set(1+Math.sin(u.phase*2)*.06,1,1+Math.cos(u.phase*2)*.06),u.g.rotation.x=Math.sin(u.phase*.8)*.1}}else if(e.boss){h=a(Uf),l(.42,.68,.17,1.2,16724804);let g=new re(new et(.05,.08,.36),new $e({color:16724804}));g.position.set(.47,.42,0),t.add(g);for(let u of[-1,1]){let p=new re(new Xi(.08,.34,8),Ye(2228232));p.position.set(0,1.1,u*.24),p.rotation.x=u*.5,t.add(p)}let _=[];for(let u=0;u<6;u++){let p=u/6*Math.PI*2,y=new st;y.position.set(Math.cos(p)*.4,.05,Math.sin(p)*.4),t.add(y);let w=new re(new Xi(.07,.9,8),r);w.rotation.x=Math.PI,w.position.y=-.2,y.add(w),_.push([y,p])}t.add(c(2.6,16719936,.5)),d=.3,m=u=>{_.forEach(([p,y],w)=>{p.rotation.set(Math.sin(u.phase+w)*.4*Math.cos(y),0,Math.sin(u.phase+w)*.4*Math.sin(y))})}}else if(n==="gold"){h=a(new ft(.42,18,14),0,.5,0),l(.36,.58,.12,.8),f=new st,f.position.y=.5,t.add(f);for(let g=0;g<4;g++){let _=new re(Qt,vr(16773792,.9)),u=g/4*Math.PI*2;_.position.set(Math.cos(u)*.62,Math.sin(u)*.62,0),_.scale.setScalar(.35),f.add(_)}t.add(c(2.2,16767050,.6)),m=g=>{g.g.rotation.y+=.02}}else{h=a(Uf),l(.42,.68,.15,1);let g=new re(jy,o);g.position.set(.44,.46,0),g.scale.set(.5,1.4,.9),t.add(g),m=_=>{_.g.rotation.x=Math.sin(_.phase*.5)*.14}}return h.userData.glow=i,{body:h,anim:m,extra:f,opacity:s,hover:d}}function ev(n){let e=Qe[n.type],t=new st,i=Qy(n.type,e,t),s=i.body,r=i.extra||null;t.scale.setScalar(e.size*2);let a=new st,o=new re(Qt,new $e({color:0,transparent:!0,opacity:.6,depthTest:!1})),l=new re(Qt,new $e({color:16747176,transparent:!0,depthTest:!1}));o.scale.set(.7,.08,1),l.scale.set(.68,.06,1),l.position.z=.001,o.renderOrder=10,l.renderOrder=11,a.add(o,l);let c=null,h=null;n.shieldMax&&(c=new re(Qt,new $e({color:0,transparent:!0,opacity:.6,depthTest:!1})),h=new re(Qt,new $e({color:7325951,transparent:!0,depthTest:!1})),c.scale.set(.7,.06,1),c.position.y=.075,h.scale.set(.68,.04,1),h.position.set(0,.075,.001),c.renderOrder=10,h.renderOrder=11,a.add(c,h));let m=new st;m.add(t,a);let f=null;n.shieldMax&&(f=new re(new ft(.75,20,14),new $e({color:10475775,transparent:!0,opacity:.25,blending:dn,depthWrite:!1})),f.position.y=.55,t.add(f));let d=new re(new Mn(.32,.4,24),new $e({color:13215999,transparent:!0,opacity:.8,side:Tt,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=.03,d.visible=!1,m.add(d);let g=new re(new Mn(.42,.56,28),new $e({color:16777215,transparent:!0,opacity:.8,side:Tt,depthWrite:!1,blending:dn}));g.rotation.x=-Math.PI/2,g.position.y=.04,g.visible=!1,m.add(g);let _=new re(Qt,new $e({color:zt.call.color,transparent:!0,depthTest:!1}));_.scale.set(.68,.04,1),_.position.set(0,-.07,.002),_.renderOrder=12,_.visible=!1,a.add(_),pt.add(m);let u={root:m,g:t,body:s,bar:a,bg:o,fg:l,sbg:c,sfg:h,shield:f,mark:d,aura:g,tfg:_,extra:r,anim:i.anim,baseOpacity:i.opacity,hover:i.hover??.12,phase:Math.random()*6,dying:0,last:Et(n.x,n.y)};return m.position.copy(Et(n.x,n.y)),Kn.set(n.id,u),u}var tv=new Mn(.4,.5,40);function np(n){let e=Ct[n.type],t=new st,i=new re(new Mt(.36,.42,.22,20),Ye(3817301));i.position.y=.11,i.castShadow=!0,i.receiveShadow=!0,t.add(i);let s=new Xn({color:e.color,emissive:e.color,emissiveIntensity:1.4}),r=new st;if(t.add(r),n.type==="nachtlicht"){let h=new re(new Mt(.05,.07,.5,10),Ye(12169894));h.position.y=.45,t.add(h);let m=new re(new ft(.18,18,14),s);m.position.y=.78,r.add(m);let f=new re(new Mt(.12,.24,.18,16,1,!0),Ye(15852488,{side:Tt}));f.position.y=.92,r.add(f)}else if(n.type==="atem"){let h=new re(new ft(.22,20,16),new Xn({color:e.color,emissive:e.color,emissiveIntensity:.8,transparent:!0,opacity:.7}));h.position.y=.6,r.add(h);let m=new re(new Ti(.32,.03,8,32),s);m.position.y=.6,m.rotation.x=Math.PI/2,r.add(m),r.userData.orb=h}else if(n.type==="kette"){let h=new re(new Mt(.04,.05,.9,8),Ye(7231041));h.position.y=.6,t.add(h);let m=[16751317,16765562,9430015,10944410,13215999];for(let f=0;f<10;f++){let d=f/10*Math.PI*2,g=.35+f/10*.65,_=new re(new ft(.06,8,6),new Xn({color:m[f%5],emissive:m[f%5],emissiveIntensity:1.5}));_.position.set(Math.cos(d)*.2,g,Math.sin(d)*.2),r.add(_)}}else if(n.type==="lampe"){let h=new re(new Mt(.06,.06,.35,8),Ye(5593710));h.position.y=.38,t.add(h),r.position.y=.6;let m=new re(new Mt(.09,.09,.5,14),Ye(2830143,{metalness:.5,roughness:.4}));m.rotation.z=Math.PI/2,r.add(m);let f=new re(new Mt(.16,.1,.14,16),Ye(2830143,{metalness:.5}));f.rotation.z=-Math.PI/2,f.position.x=.3,r.add(f);let d=new re(new Mt(.14,.14,.02,16),s);d.rotation.z=Math.PI/2,d.position.x=.38,r.add(d)}else if(n.type==="waerme"){let h=new re(new et(.42,.5,.2),Ye(13784378,{roughness:.6}));h.position.y=.5,r.add(h);let m=new re(new Mt(.07,.09,.12,12),Ye(13784378));m.position.y=.8,r.add(m);let f=new re(new Mt(.08,.08,.08,12),Ye(3355443));f.position.y=.89,r.add(f);let d=new re(new ft(.08,12,10),s);d.position.set(0,.5,.11),d.scale.z=.4,r.add(d)}else if(n.type==="tagebuch"){r.position.y=.55;let h=new re(new et(.46,.08,.36),Ye(5914490));r.add(h);let m=new re(new et(.42,.09,.32),Ye(15920351));m.position.y=.02,r.add(m);let f=new re(new et(.06,.06,.06),s);f.position.set(.24,.02,0),r.add(f);let d=new re(new Ti(.14,.02,8,24),s);d.position.y=.3,r.add(d),r.rotation.z=.2}r.traverse(h=>{h.isMesh&&(h.castShadow=!0)});let a=new st;t.add(a);let o=new re(Qt,vr(e.color,.35));o.rotation.x=-Math.PI/2,o.position.y=.01,t.add(o);let l=new re(tv,new $e({color:8188064,transparent:!0,opacity:0,blending:dn,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=.015,l.visible=!1,t.add(l),t.position.copy(Et(n.x,n.y)),pt.add(t);let c={g:t,head:r,pips:a,glow:o,up:l,pulse:0,level:0,pop:1};return as.set(n.id,c),ip(n),c}function ip(n){let e=as.get(n.id),t=n.level+(n.path||"");if(!(!e||e.level===t)){e.level=t,e.pips.clear();for(let i=1;i<n.level;i++){let s=i>=2&&n.path==="b"?8382719:16765562,r=new re(new Ti(.39,.025,6,28),new Xn({color:s,emissive:s,emissiveIntensity:.8}));r.rotation.x=Math.PI/2,r.position.y=.06+i*.07,e.pips.add(r)}e.head.scale.setScalar(1+(n.level-1)*.12),e.glow.scale.setScalar(bh(n.type,n.level,n.path).range*1.1),e.pop=1.35}}function ts(n,e,t){pt.add(n),xa.push({o:n,life:e,max:e,update:t})}var Wh=new ft(.09,10,8);function nv(n,e,t,i,s){let r=n.distanceTo(e),a=new re(new Mt(i,i,r,8,1,!0),new $e({color:t,transparent:!0,opacity:.9,blending:dn,depthWrite:!1}));a.position.copy(n).add(e).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new N(0,1,0),e.clone().sub(n).normalize()),ts(a,s,(o,l)=>{a.material.opacity=.9*l})}function iv(n,e,t){let i=[];for(let o=0;o<=6;o++){let l=n.clone().lerp(e,o/6);o>0&&o<6&&l.add(new N((Math.random()-.5)*.25,(Math.random()-.5)*.2,(Math.random()-.5)*.25)),i.push(l.x,l.y,l.z)}let r=new Yt;r.setAttribute("position",new ot(i,3));let a=new Wr(r,new er({color:t,transparent:!0,blending:dn}));ts(a,.18,(o,l)=>{a.material.opacity=l})}function va(n,e,t=8){for(let i=0;i<t;i++){let s=new re(Wh,new $e({color:e,transparent:!0,blending:dn,depthWrite:!1}));s.position.copy(n);let r=new N((Math.random()-.5)*2,.8+Math.random()*1.5,(Math.random()-.5)*2);ts(s,.6,(a,o,l)=>{s.position.addScaledVector(r,l),s.material.opacity=o,s.scale.setScalar(.5+o)})}}var Of=n=>Et(n.x,n.y,n.type==="lampe"?.62:n.type==="nachtlicht"?.8:.65),mr=n=>Et(n.x,n.y,.45),sv=new et(.24,.04,.42);function rv(n){let e=new st,t=new re(sv,Ye(1381916,{roughness:.3}));t.position.y=.04,e.add(t);let i=zt[n.kind].color,s=new re(Qt,new $e({color:i}));s.rotation.x=-Math.PI/2,s.scale.set(.2,.36,1),s.position.y=.065,e.add(s);let r=new re(Qt,vr(i,.7));r.rotation.x=-Math.PI/2,r.scale.setScalar(1.6),r.position.y=.07,e.add(r);let a=new re(new Mn(fr-.1,fr,48),new $e({color:i,transparent:!0,opacity:.35,side:Tt,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.04,a.visible=!zt[n.kind].global,e.add(a),e.position.copy(Et(n.x,n.y,0)),e.rotation.y=n.id%7*.6,pt.add(e),ba.set(n.id,{g:e,screen:s,glow:r,ring:a,p:n})}function sp(n){let e=ba.get(n);e&&(pt.remove(e.g),ba.delete(n))}function kl(){for(let n of R.events)if(n.t==="spawn"||n.t==="split"){let e=ev(n.g);n.t==="split"&&e.g.scale.multiplyScalar(.3),n.t==="spawn"&&!Qe[n.g.type].gold&&(Qe[n.g.type].boss||Math.random()<(R.ruhe<=6?.35:.12))&&av(n.g),n.g.type==="grossalb"?(Fn(D("bossBig"),4e3),qe("boss")):Qe[n.g.type].boss?(Fn(D("boss"),2600),qe("boss")):n.isNew&&!ie.seenTypes.includes(n.g.type)&&(ie.seenTypes.push(n.g.type),Pt(),Fn(D("newGhost",{name:Qe[n.g.type].name,info:Qe[n.g.type].info}),4200))}else if(n.t==="shot"){let e=Of(n.tower),t=mr(n.to),i=new re(Wh,new $e({color:Ct.nachtlicht.color}));ts(i,.14,(s,r)=>{i.position.copy(e).lerp(t,1-r)}),qe("shot")}else if(n.t==="beam")nv(Of(n.tower),mr(n.to),n.wide?12580607:16774864,n.wide?.12:.07,.22),qe("beam");else if(n.t==="chain")iv(n.first?Et(n.tower.x,n.tower.y,.9):mr(n.from),mr(n.to),16751317),qe("chain");else if(n.t==="ping"){let e=zt[n.p.kind],t=e.global?Math.max(R.level.W,R.level.H)*.75:fr,i=new re(new Mn(.88,1,48),new $e({color:e.color,transparent:!0,side:Tt,depthWrite:!1,blending:dn}));i.rotation.x=-Math.PI/2,i.position.copy(Et(n.p.x,n.p.y,.06)),ts(i,e.global?1.4:.8,(s,r)=>{i.scale.setScalar(.2+(1-r)*t),i.material.opacity=r*.8}),qe(n.p.kind==="alarm"?"alarm":"ping")}else if(n.t==="pulse"){let e=new re(new Mn(.9,1,48),new $e({color:8378568,transparent:!0,side:Tt,depthWrite:!1,blending:dn}));e.rotation.x=-Math.PI/2,e.position.copy(Et(n.tower.x,n.tower.y,.05)),ts(e,.9,(i,s)=>{e.scale.setScalar(.3+(1-s)*n.range),e.material.opacity=s*.7});let t=as.get(n.tower.id);t&&(t.pulse=1)}else if(n.t==="splash"){let e=new re(new Mn(.85,1,40),new $e({color:16747084,transparent:!0,side:Tt,depthWrite:!1,blending:dn}));e.rotation.x=-Math.PI/2,e.position.copy(Et(n.tower.x,n.tower.y,.08)),ts(e,.4,(i,s)=>{e.scale.setScalar(.2+(1-s)*n.range),e.material.opacity=s*.8});let t=as.get(n.tower.id);t&&(t.pop=1.12),qe("chain")}else if(n.t==="heal"){let e=new re(new Mn(.9,1,32),new $e({color:8380592,transparent:!0,side:Tt,depthWrite:!1,blending:dn}));e.rotation.x=-Math.PI/2,e.position.copy(Et(n.g.x,n.g.y,.06)),ts(e,.7,(t,i)=>{e.scale.setScalar(.2+(1-i)*1.5),e.material.opacity=i*.6})}else if(n.t==="shieldBreak")va(mr(n.g),10475775,10);else if(n.t==="pause")va(mr(n.g),16777215,5);else if(n.t==="summon")Fn(D("summon"),2e3),qe("boss");else if(n.t==="die"){let e=Kn.get(n.g.id);e&&(e.dying=.5,va(e.root.position.clone().setY(.5),Qe[n.g.type].color,Qe[n.g.type].boss||Qe[n.g.type].gold?24:8)),Qe[n.g.type].gold?(qe("gold"),ie.life.gold++,Pt(),Gt("gold"),ie.life.gold>=10&&Gt("gold10")):qe("pop")}else if(n.t==="leak"){let e=Kn.get(n.g.id);e&&(pt.remove(e.root),Kn.delete(n.g.id)),di.shake=.5,lv(),qe("leak")}else if(n.t==="goldGone"){let e=Kn.get(n.g.id);e&&(pt.remove(e.root),Kn.delete(n.g.id))}else n.t==="light"?(qe("light"),Fn(D("lightOn"),1200),Gt("light")):n.t==="phone"?(rv(n.p),qe("phone"),ie.phoneSeen||(ie.phoneSeen=!0,Pt(),Fn(D("phoneMsg"),4200))):n.t==="phoneOff"?(sp(n.p.id),qe("phoneOff"),ie.life.phones++,Pt(),ie.life.phones>=10&&Gt("phone10")):n.t==="waveEnd"&&(qe("wave"),R.state==="build"&&(Fn(D("waveDone",{w:n.wave,b:wh(n.wave)}),1800),Iv()));R.events.length=0}var Ol=[];function av(n){let e=document.createElement("div");e.className="whisper",e.textContent=n.type==="grossalb"?D("whisperBig"):Qe[n.type].boss?D("whisperBoss"):Ss[Math.floor(Math.random()*Ss.length)],X("ui").appendChild(e),Ol.push({el:e,g:n,life:3.2})}function ov(n){for(let e=Ol.length-1;e>=0;e--){let t=Ol[e];t.life-=n;let i=Kn.get(t.g.id);if(t.life<=0||!i){t.el.remove(),Ol.splice(e,1);continue}let s=i.root.position.clone().setY(1.3).project(Bn);t.el.style.transform=`translate(${(s.x*.5+.5)*innerWidth}px, ${(-s.y*.5+.5)*innerHeight}px) translate(-20px, -100%)`,t.el.style.opacity=Math.min(1,t.life*2)}}var Bf=0;function Fn(n,e=2200){let t=X("banner");t.textContent=n,t.classList.add("on"),clearTimeout(Bf),Bf=setTimeout(()=>t.classList.remove("on"),e)}function lv(){let n=X("flash");n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}var kf=new na,zf=new Ce,cv=new on(new N(0,1,0),0),gr=null,Rt=null;function rp(n){let e=Jt.domElement.getBoundingClientRect();zf.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),kf.setFromCamera(zf,Bn);let t=new N;if(!kf.ray.intersectPlane(cv,t))return null;let i=Math.round(t.x+Vh),s=Math.round(t.z+Hh);return i<0||s<0||i>=R.level.W||s>=R.level.H?null:{x:i,y:s}}Jt.domElement.addEventListener("pointerdown",n=>{gr={x:n.clientX,y:n.clientY,b:n.button}});var _r=null;Jt.domElement.addEventListener("pointermove",n=>{R&&n.pointerType!=="touch"&&(Rt=rp(n))});Jt.domElement.addEventListener("pointerleave",n=>{n.pointerType!=="touch"&&(Rt=null)});Jt.domElement.addEventListener("pointerup",n=>{if(!gr||!R)return;let e=Math.hypot(n.clientX-gr.x,n.clientY-gr.y),t=gr.b;if(gr=null,e>6)return;if(t===2){ss(null),wn(null);return}if(t!==0)return;let i=rp(n);if(Rt=i,!i){wn(null);return}let s=R.phoneAt(i.x,i.y);if(s){tt?(qe("no"),yr(D("phonePaused"))):(R.dismissPhone(s),kl());return}let r=R.towerAt(i.x,i.y);if(r){ss(null),wn(r);return}if(!Zt&&R.tileAt(i.x,i.y)===Ri){wn({clutter:!0,x:i.x,y:i.y});return}if(Zt&&n.pointerType==="touch"&&!(_r&&_r.x===i.x&&_r.y===i.y)){_r=i,Rt=i,yr(R.canBuild(i.x,i.y)?D("tapAgain"):D("cantBuild"));return}if(Zt){if(_r=null,R.canBuild(i.x,i.y)){let a=R.build(Zt,i.x,i.y);a?(np(a),qe("build"),!n.shiftKey&&R.mut<Ct[Zt].cost?ss(null):Ps&&yr(D("tapNext",{name:Ct[Zt].name}))):(qe("no"),Fn(D("noMut"),1200))}else qe("no");return}wn(null)});Jt.domElement.addEventListener("contextmenu",n=>n.preventDefault());function ss(n){Zt=n&&Zt!==n?n:null,_r=null,Ps&&(Rt=null),n&&wn(null),yr(Zt?`${Ct[Zt].name}: ${ie.info?Ct[Zt].desc+" ":""}${Ps?D("tapFree"):""}`:""),document.querySelectorAll(".tbtn").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.type===Zt)))}var Gf=0;function yr(n){let e=X("tip");e&&(e.textContent=n,e.hidden=!n,clearTimeout(Gf),n&&!Zt&&(Gf=setTimeout(()=>e.hidden=!0,2500)))}function wn(n){nt=n,wa()}addEventListener("keydown",n=>{if(!R||n.target.closest("input,textarea"))return;let e=vh;if(n.key>="1"&&n.key<=String(e.length))ss(e[+n.key-1]);else if(n.key===" ")n.preventDefault(),document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),Bh();else if(n.key==="Enter"||n.key==="n"){if(n.target.closest("button,select"))return;n.preventDefault(),Hl()}else n.key==="Escape"?(ss(null),wn(null)):n.key==="u"&&nt&&!nt.clutter?Oh():n.key==="v"&&nt?op():n.key==="p"?Bh():n.key==="f"?pp():n.key==="i"?X("infoBtn").click():n.key==="l"&&cp()});var hv=n=>Math.floor(n).toLocaleString(Ah());function ap(){let n=X("towers");n.innerHTML="",vh.map(e=>[e,Ct[e]]).forEach(([e,t],i)=>{let s=document.createElement("button");s.className="tbtn",s.dataset.type=e,s.setAttribute("aria-pressed","false"),s.style.setProperty("--c","#"+t.color.toString(16).padStart(6,"0")),s.innerHTML=`<span class="dot"></span><b>${t.name}</b><span class="cost">${t.cost} ${D("sMut")}${t.dtype?` \xB7 <i style="color:${hi[t.dtype].color}">${hi[t.dtype].name}</i>`:""}</span><kbd>${i+1}</kbd><small class="tdesc">${t.desc}</small>`,s.title=t.desc,s.onclick=()=>ss(e),n.appendChild(s)})}var uv=()=>({first:D("tFirst"),last:D("tLast"),strong:D("tStrong")}),dv=["I","II","III","IV"];function fv(n){let e=Qe[n].res;return Object.entries(e).map(([t,i])=>`${hi[t].name} ${i<1?"\u2212":"+"}${Math.round(Math.abs(1-i)*100)} %`).join(", ")}function Xh(){let n=nt;return!n||!R?"":n.clutter?`c${n.x},${n.y},${R.mut>=R.clearCost()}`:[n.id,n.level,n.path,n.target,n.userSet,n.spent,n.level<Pi&&R.mut>=R.upCost(n),R.state==="wave"].join("|")}function pv(n){let e=X("panel"),t=(R.level.clutter.find(s=>s.x===n.x&&s.y===n.y)||{}).kind||"socken",i=R.clearCost();e.hidden=!1,e.innerHTML=`
    <button class="small close" id="panelClose" aria-label="${D("close")}">\u2715</button>
    <h3>${D("k_"+t)}</h3>
    <p class="desc">${D("clutterDesc")}</p>
    <div class="acts"><button id="clearBtn" ${R.mut<i?"disabled":""}>${D("clearBtn")} <b>${i} ${D("sMut")}</b></button></div>`,X("clearBtn").onclick=()=>{if(!R.clearClutter(n.x,n.y)){qe("no");return}let s=Bl.get(n.x+","+n.y);s&&(va(s.position.clone().setY(.3),1322e4,12),pt.remove(s),Bl.delete(n.x+","+n.y)),R.level.clutter=R.level.clutter.filter(r=>!(r.x===n.x&&r.y===n.y)),qe("clear"),wn(null),R.stats.cleared>=5&&Gt("tidy")},X("panelClose").onclick=()=>wn(null),e.dataset.key=Xh()}function wa(){let n=X("panel");if(nt&&nt.clutter){if(R.tileAt(nt.x,nt.y)===Ri)return pv(nt);nt=null}if(!nt||!R.towers.includes(nt)){n.hidden=!0,nt=null;return}let e=nt,t=Ct[e.type],i=R.stats_(e),s=R.needsPath(e),r=e.level<Pi?R.upCost(e):0,a=e.level<Pi&&!s?R.statsFor(e.type,e.level+1,e.path):null,o=(d,g,_,u=p=>p.toFixed(1))=>`<div><span>${d}</span> ${u(g)}${_!==void 0&&u(_)!==u(g)?` <i>\u2192 ${u(_)}</i>`:""}</div>`,l=d=>Math.round(d*100)+" %",c=e.type==="lampe"&&!e.userSet?"strong":e.target,h=t.kind==="bolt"||t.kind==="beam"||t.kind==="chain",m=e.path?`<p class="pathnow"><b>${t.paths[e.path].name}:</b> ${t.paths[e.path].desc}</p>`:"",f=s?`
    <p class="note">${D("pathHint")}</p>
    <div class="paths">${["a","b"].map(d=>`
      <button class="pathbtn" data-p="${d}" ${R.mut<r?"disabled":""}>
        <b>${t.paths[d].name}</b><small>${t.paths[d].desc}</small><em>${r} ${D("sMut")}</em>
      </button>`).join("")}</div>`:"";n.hidden=!1,n.innerHTML=`
    <button class="small close" id="panelClose" aria-label="${D("close")}">\u2715</button>
    <h3>${t.name} <small>${D("level")} ${dv[e.level-1]}</small></h3>
    <p class="desc">${t.desc}</p>
    ${m}
    <div class="facts">
      ${t.dtype?`<div><span>${D("fDtype")}</span> <i style="color:${hi[t.dtype].color}">${hi[t.dtype].name}</i></div>`:""}
      ${i.dmg?o(D("fDmg"),i.dmg,a?.dmg):""}
      ${i.rate&&i.dmg?o(D("fRate"),i.rate,a?.rate,d=>d.toFixed(2)):""}
      ${o(D("fRange"),i.range,a?.range)}
      ${i.slow?o(D("fSlow"),i.slow,a?.slow,l):""}
      ${i.chain?o(D("fChain"),i.chain,a?.chain,d=>String(d)):""}
      ${i.targets>1?o(D("fTargets"),i.targets,a?.targets,d=>String(d)):""}
      ${i.burn?o(D("fBurn"),i.burn,a?.burn):""}
      ${i.mark?o(D("fMark"),i.mark,a?.mark,l):""}
      ${i.pause?o(D("fPause"),i.pause,a?.pause,d=>d.toFixed(1)+" s"):""}
    </div>
    ${h?`<div class="target"><span>${D("aim")}</span>${Object.entries(uv()).map(([d,g])=>`<button class="small" data-t="${d}" aria-pressed="${c===d}">${g}</button>`).join("")}</div>`:""}
    ${f}
    <div class="acts">
      ${s?"":`<button id="upBtn" ${e.level>=Pi||R.mut<r?"disabled":""}>${e.level<Pi?`${D("upgrade")} <b>${r} ${D("sMut")}</b>`:D("maxLevel")}</button>`}
      <button id="sellBtn">${D("sell")} <b>+${Mh(e.spent)}</b></button>
    </div>`,n.querySelectorAll("[data-t]").forEach(d=>d.onclick=()=>{e.target=d.dataset.t,e.userSet=!0,wa()}),n.querySelectorAll("[data-p]").forEach(d=>d.onclick=()=>Oh(d.dataset.p)),X("upBtn")&&(X("upBtn").onclick=()=>Oh()),X("sellBtn").onclick=op,X("panelClose").onclick=()=>wn(null),n.dataset.key=Xh()}function Oh(n){nt&&R.upgrade(nt,n)&&(ip(nt),qe("build"),nt.level>=Pi&&Gt("maxed"),wa())}function op(){if(!nt||nt.clutter)return;let n=as.get(nt.id);n&&(va(n.g.position.clone().setY(.4),16765562,10),pt.remove(n.g),as.delete(nt.id)),R.sell(nt),qe("sell"),wn(null)}function mv(n){let e=Math.round((n.scale-1)*100);if(!e||!n.preview)return"";let t=n.lastProg==null?"":" "+D("scaleLast",{p:Math.round(n.lastProg*100)});return` <span class="scl ${e>0?"up":"down"}" title="${D("scaleTip")}${t}">${e>0?"+":"\u2212"}${Math.abs(e)} %</span>`}function Vf(n){let e=n.activeBuffs(),t=Object.keys(zt).filter(i=>e[i]);return t.length?`<br><b>${D("buffsLbl")}</b> `+t.map(i=>`<span class="gh" style="--c:#${zt[i].color.toString(16).padStart(6,"0")}" title="${zt[i].info}">\u{1F4F1} ${zt[i].name} <i>${zt[i].fx}</i> ${e[i].n}\xD7 \xB7 ${isFinite(e[i].t)?Math.ceil(e[i].t)+" s":"\u221E"}</span>`).join(" "):""}function Hf(n){if(!n)return D("lastWaveDone");let e={};for(let[,i]of n)e[i]=(e[i]||0)+1;let t=Object.keys(Qe);return Object.entries(e).sort((i,s)=>t.indexOf(i[0])-t.indexOf(s[0])).map(([i,s])=>{let r=fv(i),a=Qe[i].info+(r?` ${D("resLbl")}: ${r}.`:"");return`<span class="gh" style="--c:#${Qe[i].color.toString(16).padStart(6,"0")}" title="${a}">${s}\xD7 ${Qe[i].name}${Qe[i].invisible?` <i>${D("invisible")}</i>`:""}</span>`}).join(" ")}var br="";function lp(){let n=R,e=[n.night,n.wave,n.ruhe,Math.floor(n.mut),n.state,is,tt,n.offer&&n.offer.id,n.light.used,n.charms.length,n.state==="wave"?n.queue.length+":"+n.ghosts.length+":"+Vf(n):""].join("|");if(e===br)return;br=e,requestAnimationFrame(()=>{let r=document.documentElement.style;r.setProperty("--hdr",document.querySelector("header").offsetHeight+"px"),requestAnimationFrame(()=>r.setProperty("--tl",Math.round(X("topleft").getBoundingClientRect().bottom)+"px"))}),X("hNight").textContent=n.night>ui?`${n.night} \u221E`:`${n.night}/${ui}`,X("hDiff").textContent=n.diffId==="normal"?"":"\xB7 "+n.diff.name,X("hDiff").className="diff d"+n.diff.lvl,X("hDiff").title=n.diff.info,X("hWave").textContent=`${n.wave}/${n.waves}`,X("hRuhe").textContent=n.ruhe,X("hMut").textContent=hv(n.mut),X("ruheBar").style.width=Math.min(1,n.ruhe/n.maxRuhe)*100+"%",X("hWeather").textContent=hp[n.weather],X("hWeatherBox").title=`${Zn[n.weather].name}: ${Zn[n.weather].info}`,X("hCharms").textContent=n.charms.length,X("hCharmBox").title=n.charms.length?_v(n.charms):D("charmNone"),X("hCharmBox").hidden=n.daily;let t=X("lightBtn");t.disabled=!n.canLight(),t.classList.toggle("ready",n.canLight()),xv(),X("hRuheBox").classList.toggle("hot",n.ruhe<=6);let i=X("waveBtn");i.disabled=n.state!=="build",i.textContent=n.state==="wave"?D("waveRunning"):D("startWave",{n:n.wave+1});let s=n.state==="wave"?n.queue.filter(([,r])=>r!=="gold").concat(n.ghosts.map(r=>[0,r.type])):null;X("next").innerHTML=n.state==="build"?`<b>${D("nextWave")}</b>${mv(n)} ${Hf(n.preview)}`:s&&s.length?`<b>${D("waveLeft")}</b> ${Hf(s)}${Vf(n)}`:"",_p(),gp(),document.querySelectorAll(".tbtn").forEach(r=>r.classList.toggle("poor",n.mut<Ct[r.dataset.type].cost)),nt&&X("panel").dataset.key!==Xh()&&wa()}function Hl(){!R||!R.startWave()||qe("start")}function cp(){if(R){if(!R.useLight()){R.state==="wave"&&!R.light.used&&yr(D("lightLater"));return}kl()}}var gv=15,hp={klar:"\u2726",vollmond:"\u263E",gewitter:"\u26A1",regen:"\u2602",nebel:"\u224B"},_v=n=>{let e={};for(let t of n)e[t]=(e[t]||0)+1;return Object.entries(e).map(([t,i])=>`${Nn[t].name}${i>1?" \xD7"+i:""}: ${Nn[t].info}`).join(`
`)};function xv(){let n=X("offer"),e=R.offer;if(!e||R.state!=="build"){n.hidden=!0,n.innerHTML="";return}n.hidden=!1,n.innerHTML=`<b>${D("offerTitle")}: ${ci[e.id].name}</b><p>${ci[e.id].info.replace("{mut}",e.mut).replace("{cost}",e.cost)}</p>
    <div class="row"><button class="primary" id="offerYes" ${R.canTakeOffer()?"":"disabled"}>${D("take")}</button><button id="offerNo">${D("skip")}</button></div>
    <span class="count" id="offerCount"></span>`,X("offerYes").onclick=()=>{R.answerOffer(!0)&&(qe("charm"),br="",Rs=0)},X("offerNo").onclick=()=>{R.answerOffer(!1),br="",Rs=0}}X("lightBtn").onclick=cp;var Ni="",_a=!1,Ui=n=>{n&&!_a&&!tt&&R&&(tt=!0,_a=!0),!n&&_a&&(tt=!1,_a=!1),X("ctl").classList.toggle("open",n),X("setBtn").setAttribute("aria-expanded",String(n)),Ni="",qh()};function qh(){let n=R&&R.daily;X("menuMode").textContent=Ni==="mode"?D("sure"):n?D("toRun"):D("daily"),X("menuRestart").textContent=Ni==="restart"?D("sure"):n?D("restartDaily"):D("restartNight"),X("menuMode").classList.toggle("sure",Ni==="mode"),X("menuRestart").classList.toggle("sure",Ni==="restart"),X("menuBoard").hidden=!Ii(),X("menuCode").hidden=!Ii(),X("menuCharms").hidden=!R||R.daily,X("menuDiff").textContent=D("menuDiff",{d:Dn[ie.diff||"normal"].name}),X("menuDiff").hidden=!!(R&&R.daily)}function up(n){let e=tt;tt=!0;let t=ie.diff||"normal",i=ie.night>1||!!ie.run;Nt(`<h2>${D("diffTitle")}</h2>
    ${i?`<p class="note">${D("diffNote")}</p>`:""}
    <div class="diffs">${Rl.map(s=>`<button data-diff="${s}" class="${s===t?"cur":""}"><b>${Dn[s].name}</b><small>${Dn[s].info}</small></button>`).join("")}</div>
    <div class="acts"><button id="diffBack">${D("back")}</button></div>`),document.querySelectorAll("[data-diff]").forEach(s=>s.onclick=()=>{tt=!1,qe("start"),Vl(s.dataset.diff)}),X("diffBack").onclick=()=>{tt=e,n()}}X("menuDiff").onclick=()=>{Ui(!1),up(()=>Nt(null))};function dp(){if(!R)return;let n=tt;tt=!0;let e={};for(let t of R.charms)e[t]=(e[t]||0)+1;Nt(`<h2>${D("sCharms")}</h2>
    ${R.charms.length?`<ul class="achs">${Object.entries(e).map(([t,i])=>`<li class="got"><b>${Nn[t].name}${i>1?` \xD7${i} <small>(${D("charmEff",{e:(2*(1-.5**i)).toLocaleString(Ah())})})</small>`:""}</b><span>${Nn[t].info}</span></li>`).join("")}</ul>`:`<p class="note">${D("charmNone")}</p>`}
    <p class="note">${D("charmNote")}</p>
    <div class="acts"><button class="primary" id="charmBack">${D("back")}</button></div>`),X("charmBack").onclick=()=>{Nt(null),tt=n}}X("hCharmBox").onclick=dp;function yv(){if(!R)return;let n=tt;tt=!0,Nt(`<h2>${D("sWeather")}</h2>
    <ul class="achs">${Object.keys(Zn).map(e=>`<li class="${e===R.weather?"got":""}"><b>${hp[e]} ${Zn[e].name}${e===R.weather?` \xB7 ${D("tonight")}`:""}</b><span>${Zn[e].info}</span></li>`).join("")}</ul>
    <p class="note">${D("weatherNote")}</p>
    <div class="acts"><button class="primary" id="weatherBack">${D("back")}</button></div>`),X("weatherBack").onclick=()=>{Nt(null),tt=n}}X("hWeatherBox").onclick=yv;X("menuCharms").onclick=()=>{Ui(!1),dp()};X("menuCode").onclick=()=>{Ui(!1);let n=tt;tt=!0,fp(()=>{Nt(null),tt=n})};X("menuBoard").onclick=()=>{Ui(!1);let n=tt;tt=!0,Sa=()=>{Nt(null),tt=n,Sa=Tn},Xl("all")};X("menuMode").onclick=()=>{if(R&&Ni!=="mode"){Ni="mode",qh();return}Ui(!1),R&&R.daily?vv():(Wl(),qe("start"),Ta())};X("menuRestart").onclick=()=>{if(R){if(Ni!=="restart"){Ni="restart",qh();return}Ui(!1),qe("start"),R.daily?Ta():(ie.run=null,rs(R.night,ie.bonus,R.seed))}};X("menuQuit").onclick=()=>{Ui(!1),R&&!R.daily&&Wl(),R=null,tt=!1,document.body.classList.remove("anxious","panic"),Eh(!1),Tn()};function fp(n){ie.cloud||(ie.cloud=Cf(),Pt(),Kf(!0)),Nt(`<h2>${D("saveCode")}</h2>
    <p class="note">${D("codeInfo")}</p>
    <div class="codebox"><b id="codeShow">${Ph(ie.cloud)}</b><button class="small" id="codeCopy">${D("copy")}</button></div>
    <p class="note" id="cloudStatus">${xr?D("codeSynced",{t:xr}):D("codeSaving")}</p>
    <div class="lbform"><label for="codeIn">${D("codeLoadLbl")}</label>
      <div class="row"><input id="codeIn" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX"><button id="codeLoad">${D("loadBtn")}</button></div>
      <span id="codeStatus" class="note" role="status"></span></div>
    <div class="acts"><button id="codeBack">${D("back")}</button></div>`),X("codeBack").onclick=n,X("codeCopy").onclick=async()=>{try{await navigator.clipboard.writeText(Ph(ie.cloud)),X("codeCopy").textContent=D("copied")}catch{}};let e="";X("codeLoad").onclick=async()=>{let t=Rf(X("codeIn").value);if(t.length!==8){X("codeStatus").textContent=D("codeBad");return}if(e!==t){e=t,X("codeLoad").textContent=D("sure"),X("codeStatus").textContent=D("codeWarn");return}X("codeLoad").disabled=!0,X("codeStatus").textContent=D("lbLoading");try{let i=await If(t);if(!i||typeof i!="object"){X("codeStatus").textContent=D("codeNone"),X("codeLoad").disabled=!1;return}localStorage.setItem(Gh,JSON.stringify({...i,cloud:t})),location.reload()}catch(i){X("codeStatus").textContent=i.message,X("codeLoad").disabled=!1}}}function vv(){qe("start"),ie.night>1||ie.run?rs(ie.night,ie.bonus,ie.seed,ie.run):Vl()}X("setBtn").onclick=n=>{n.stopPropagation(),Ui(!X("ctl").classList.contains("open"))};addEventListener("pointerdown",n=>{n.target.closest("#ctlSet,#setBtn")||Ui(!1)});function pp(){is=is===1?2:is===2?3:1}function Bh(){tt=!tt,_a=!1}X("waveBtn").onclick=Hl;X("next").addEventListener("click",n=>{let e=n.target.closest(".gh");e&&yr(e.title)});X("speedBtn").onclick=pp;X("pauseBtn").onclick=Bh;var mp=()=>{document.body.classList.toggle("noinfo",!ie.info),X("infoBtn").setAttribute("aria-pressed",String(ie.info))};X("infoBtn").onclick=()=>{ie.info=!ie.info,Pt(),mp()};mp();X("autoChk").checked=ie.auto;X("autoChk").onchange=n=>{ie.auto=n.target.checked,Pt()};var $h=()=>{let n=Th(),e=n?D("soundOff"):D("soundOn");X("soundBtn").innerHTML=`<span class="long">${e}</span><span class="short">${n?"\u{1F507}":"\u{1F50A}"}</span>`,X("soundBtn").title=e};function gp(){let n=tt?D("resume"):D("pause");X("pauseBtn").innerHTML=`<span class="ico ${tt?"play":"pause"}"></span><span class="long"> ${n}</span>`,X("pauseBtn").title=n+" (P)",X("pauseBtn").setAttribute("aria-pressed",String(tt))}function _p(){let n=D("speed",{s:is});X("speedBtn").innerHTML=`<span class="long">${n.replace(/×\d+$/,"")}</span>\xD7${is}`,X("speedBtn").title=n}X("soundBtn").onclick=()=>{vf(!Th()),$h()};$h();function Nt(n){let e=X("overlay");if(Yh=!1,!n){e.classList.remove("on");return}X("ovBox").innerHTML=n,e.classList.add("on")}function rs(n,e,t=null,i=null){Nt(null),t==null&&(t=Math.random()*2**31|0),R=new ma(n,t,e,{charms:ie.charms||[],scale:ie.scale||1,diff:ie.diff||"normal"}),i&&i.night===n&&i.seed===t&&Mv(i),ie.night=n,ie.bonus=e,ie.seed=t,i||(ie.run=null),Pt(),yp();let s=R.level.branches,r=R.level.spawns.length,a=D("wege",{n:s,sp:r});n===ui?Fn(D("lastNight",{wege:a}),5200):Fn(D("nightBanner",{n,endless:n>ui,wege:a}),4200),xp(4400)}var zl=()=>new Date().toISOString().slice(0,10);function Ta(){Nt(null);let n=zl();R=new ma(Sh,mf(n),0,{daily:!0}),R.day=n,yp(),Fn(D("dailyBanner",{day:n,wege:D("wege",{n:R.level.branches,sp:R.level.spawns.length})}),4200),xp(4400)}function xp(n){if(R.weather==="klar")return;let e=R;setTimeout(()=>{R===e&&Fn(D("weatherBanner",{name:Zn[e.weather].name,info:Zn[e.weather].info}),3600)},n)}function yp(){Gl="",qy(),ap(),wn(null),ss(null),br="",Ul=5,Cs=0,X("hWege").textContent=R.level.branches,X("hSeed").textContent=R.daily?R.day:Sv(R.seed)}var bv=()=>`<div class="langs" role="group" aria-label="${D("lang")}">${Object.entries(ga).map(([n,e])=>`<button class="small" data-lang="${n}" aria-pressed="${n===Dl()}">${e}</button>`).join("")}</div>`,Yh=!1;function vp(n){ga[n]&&(ie.lang=n,Pt(),Ch(n),Rh(),$h(),Ep(),X("langSel").value=Dl(),R?(ap(),document.querySelectorAll(".tbtn").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.type===Zt))),br="",lp(),wa()):bp(),Yh&&Tn())}function bp(){_p(),gp(),X("waveBtn").textContent=D("startWave",{n:1})}bp();X("langSel").value=Dl();X("langSel").onchange=n=>vp(n.target.value);X("ovBox").addEventListener("click",n=>{let e=n.target.closest("[data-lang]");e&&vp(e.dataset.lang)});Rh();function Tn(){let n=ie.night>1||!!ie.run;Nt(`
    <h1>Nachtlicht</h1>
    ${bv()}
    <p>${D("intro")}</p>
    <p class="note">${D("introNote")}</p>
    <ul class="help">
      ${Ps?"":`<li>${D("hBuild")}</li>`}
      <li>${D("hTower")}</li>
      <li>${D("hNew")}</li>
      <li>${D("hDtypes")} ${Ps?D("hDtypesTouch"):D("hDtypesMouse")}</li>
      <li>${Ps?D("hMobile"):D("hCamera")}</li>
      ${Ps?"":`<li>${D("hKeys")}</li>`}
    </ul>
    <div class="acts">
      ${n?`<button class="primary" id="contBtn">${D("cont",{n:ie.night,w:ie.run&&ie.run.wave?ie.run.wave+1:0})}</button>`:""}
      <button class="${n?"":"primary"}" id="newBtn">${D("newRun")}</button>
      <button id="dailyBtn">${D("daily")} \xB7 ${zl()}</button>
      ${Ii()?`<button id="boardBtn">${D("board")}</button>`:""}
      ${Ii()?`<button id="codeBtn">${D("saveCode")}</button>`:""}
      <button id="achBtn">${D("achTitle")} ${Es.filter(e=>ie.ach[e]).length}/${Es.length}</button>
    </div>
    ${ie.charms&&ie.charms.length&&n?`<p class="note">${D("sCharms")}: ${ie.charms.map(e=>Nn[e].name).join(", ")}</p>`:""}
    ${ie.best?`<p class="note">${D("best",{n:ie.best})}${ie.finished?D("bestDone"):""}</p>`:""}`),Yh=!0,X("newBtn").onclick=()=>up(Tn),X("boardBtn")&&(X("boardBtn").onclick=()=>Xl("all")),X("dailyBtn").onclick=()=>{qe("start"),Ta()},X("achBtn").onclick=Sp,X("codeBtn")&&(X("codeBtn").onclick=()=>fp(Tn)),n&&(X("contBtn").onclick=()=>{qe("start"),rs(ie.night,ie.bonus,ie.seed,ie.run)}),Sa=Tn}var Gl="";function Wl(){if(!R||R.state!=="build"||R.daily)return;let n=[R.wave,Math.floor(R.mut),R.ruhe,R.cleared.length,R.offer&&R.offer.id,R.preview&&R.preview.length,R.nextMods.slow,R.nextMods.dmg,R.towers.map(e=>e.id+":"+e.level+e.target).join(",")].join("|");n!==Gl&&(Gl=n,ie.run={night:R.night,seed:R.seed,wave:R.wave,mut:R.mut,ruhe:R.ruhe,stats:R.stats,towers:R.towers.map(({type:e,x:t,y:i,level:s,path:r,spent:a,target:o,userSet:l})=>({type:e,x:t,y:i,level:s,path:r,spent:a,target:o,userSet:l})),cleared:R.cleared,lightUsed:R.light.used,offer:R.offer,nextMods:R.nextMods,preview:R.preview,scale:R.scale,shadows:R.extraShadows},Pt())}function Mv(n){R.wave=n.wave,R.mut=n.mut,R.ruhe=n.ruhe,Object.assign(R.stats,n.stats);for(let[e,t]of n.cleared||[])R.tileAt(e,t)===Ri&&(R.level.grid[t*R.level.W+e]=es,R.cleared.push([e,t]),R.level.clutter=R.level.clutter.filter(i=>!(i.x===e&&i.y===t)));R.light.used=!!n.lightUsed,R.offer=n.offer||null,n.nextMods&&(R.nextMods=n.nextMods);for(let e of n.towers)!R.canBuild(e.x,e.y)||!Ct[e.type]||(R.towers.push({id:R.nextId++,cd:0,aim:null,...e}),R.occupied.add(e.x+","+e.y));n.scale&&(R.scale=n.scale),R.extraShadows=n.shadows||0,R.preview=n.preview!==void 0?n.preview:R.wave<R.waves?R.makeWave(R.wave+1):null}var Sv=n=>(n>>>0).toString(36).toUpperCase(),Ma=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function kh(){return Ii()?`<div class="lbform"><label for="lbName">${D("lbLabel")}</label>
    <div class="row"><input id="lbName" maxlength="20" autocomplete="nickname" placeholder="${D("lbPh")}" value="${Ma(ie.name||"")}">
    <button id="lbSend">${D("lbSend")}</button></div><span id="lbStatus" class="note" role="status"></span></div>`:""}function Wf(n){!Ii()||!X("lbSend")||(X("lbSend").onclick=async()=>{let e=X("lbName").value.trim();if(!e){X("lbStatus").textContent=D("lbNeedName");return}ie.name=e,Pt(),X("lbSend").disabled=!0,X("lbStatus").textContent=D("lbSending");try{await Tf({name:e,lvl:Dn[ie.diff||"normal"].lvl,...n}),X("lbStatus").textContent=D("lbDone"),Mp()}catch(t){X("lbStatus").textContent=t.message,X("lbSend").disabled=!1}})}async function Mp(n){let e=X("lbBoard")||(()=>{let t=document.createElement("div");return t.id="lbBoard",X("ovBox").appendChild(t),t})();e.innerHTML=`<p class="note">${D("lbLoading")}</p>`;try{let t=await wf(20);e.innerHTML=t.length?`<table class="lb"><thead><tr><th>#</th><th>${D("cName")}</th><th>${D("cDiff")}</th><th>${D("cNights")}</th><th>${D("cWave")}</th><th>${D("cLeaked")}</th></tr></thead><tbody>${t.map((i,s)=>`<tr><td>${s+1}</td><td>${Ma(i.name)}${i.finished?` <span title="${D("morning")}">\u2600</span>`:""}</td><td>${Dn[Rl[i.lvl??1]]?Dn[Rl[i.lvl??1]].name:""}</td><td>${i.nights|0}</td><td>${i.wave|0}</td><td>${i.leaked|0}</td></tr>`).join("")}</tbody></table>`:`<p class="note">${D("lbEmpty")}</p>`}catch(t){e.innerHTML=`<p class="note">${Ma(t.message)}</p>`}if(n){let t=document.createElement("div");t.className="acts",t.innerHTML=`<button id="lbBack">${D("back")}</button>`,e.appendChild(t),X("lbBack").onclick=()=>Sa()}}var Xf=null;function qf(){return Xf=pf(R.night,R.seed,ie.charms||[]),`<div class="charmpick"><b>${D("charmTitle")}</b><span class="note">${D("charmNote")}</span>
    <div class="charms">${Xf.map(n=>`<button class="charm" data-charm="${n}"><b>${Nn[n].name}</b><small>${Nn[n].info}</small></button>`).join("")}</div></div>`}function $f(){document.querySelectorAll("[data-charm]").forEach(n=>n.onclick=()=>{n.disabled||(ie.charms=(ie.charms||[]).concat(n.dataset.charm),Pt(),qe("charm"),document.querySelectorAll("[data-charm]").forEach(e=>{e.disabled=e!==n,e.setAttribute("aria-pressed",String(e===n))}),X("nextBtn").disabled=!1,ie.charms.length>=5&&Gt("charms5"))})}function Gt(n){!ie.ach||ie.ach[n]||!Es.includes(n)||(ie.ach[n]=new Date().toISOString().slice(0,10),Pt(),qe("ach"),wv(`\u{1F3C6} ${D("achUnlocked",{name:Ll(n).name})}`))}var Yf=0;function wv(n){let e=X("toast");e.textContent=n,e.classList.add("on"),clearTimeout(Yf),Yf=setTimeout(()=>e.classList.remove("on"),3600)}function Tv(){let n=R,e=n.night;Gt("night1"),e>=5&&Gt("night5"),e>=10&&Gt("night10"),e>=ui&&Gt("morning"),e>=20&&Gt("night20"),e>=3&&n.stats.leaked===0&&Gt("perfect"),e>=3&&n.towers.length&&n.towers.every(t=>t.type==="nachtlicht")&&Gt("purist"),n.ruhe===1&&Gt("closecall"),ie.life.killed+=n.stats.killed,Pt(),ie.life.killed>=2e3&&Gt("hunter")}function Sp(){let n=Es.filter(e=>ie.ach[e]).length;Nt(`<h2>${D("achTitle")} <small class="note">${n}/${Es.length}</small></h2>
    <ul class="achs">${Es.map(e=>`<li class="${ie.ach[e]?"got":""}"><b>${ie.ach[e]?"\u{1F3C6}":"\u25CB"} ${Ll(e).name}</b><span>${Ll(e).desc}</span></li>`).join("")}</ul>
    <div class="acts"><button id="achBack">${D("back")}</button></div>`),X("achBack").onclick=Tn}function Ev(){if(R.state!=="won"&&R.state!=="lost"||R.ended)return;R.ended=!0;let n=R.state==="won";qe(n?"win":"lose"),n&&Gt("daily"),ie.life.killed+=R.stats.killed,Pt();let e={day:R.day,won:n,wave:n?R.waves:Math.max(0,R.wave-1),ruhe:R.ruhe,killed:R.stats.killed};Nt(`
    <h2 class="${n?"":"bad"}">${n?D("dailyWon"):D("dailyLost")}</h2>
    <p>${D("dailyText",{w:R.wave,n:R.waves,r:R.ruhe,k:R.stats.killed})}</p>
    <p class="note">${D("dailyTomorrow")}</p>
    ${kh()}
    <div class="acts"><button class="primary" id="againBtn">${D("dailyAgain")}</button><button id="menuBtn">${D("menu")}</button></div>`),Ii()&&X("lbSend")&&(X("lbSend").onclick=async()=>{let t=X("lbName").value.trim();if(!t){X("lbStatus").textContent=D("lbNeedName");return}ie.name=t,Pt(),X("lbSend").disabled=!0,X("lbStatus").textContent=D("lbSending");try{await Af({name:t,...e}),X("lbStatus").textContent=D("lbDone"),zh(e.day)}catch(i){X("lbStatus").textContent=i.message,X("lbSend").disabled=!1}},zh(e.day)),X("againBtn").onclick=Ta,X("menuBtn").onclick=Tn}async function zh(n,e){let t=X("lbBoard")||(()=>{let i=document.createElement("div");return i.id="lbBoard",X("ovBox").appendChild(i),i})();t.innerHTML=`<p class="note">${D("lbLoading")}</p>`;try{let i=await Ef(n,20);t.innerHTML=i.length?`<table class="lb"><thead><tr><th>#</th><th>${D("cName")}</th><th>${D("cWave")}</th><th>${D("cRuhe")}</th></tr></thead><tbody>${i.map((s,r)=>`<tr><td>${r+1}</td><td>${Ma(s.name)}${s.won?` <span title="${D("dailyWon")}">\u2600</span>`:""}</td><td>${s.wave|0}</td><td>${s.ruhe|0}</td></tr>`).join("")}</tbody></table>`:`<p class="note">${D("lbEmpty")}</p>`}catch(i){t.innerHTML=`<p class="note">${Ma(i.message)}</p>`}if(e){let i=document.createElement("div");i.className="acts",i.innerHTML=`<button id="lbBack">${D("back")}</button>`,t.appendChild(i),X("lbBack").onclick=()=>Sa()}}var Sa=()=>Tn();function Xl(n){Nt(`<h2>${D("board")}</h2>
    <div class="langs"><button class="small" data-board="all" aria-pressed="${n==="all"}">${D("boardAll")}</button><button class="small" data-board="day" aria-pressed="${n==="day"}">${D("boardToday")} \xB7 ${zl()}</button></div>
    <p class="note">${n==="all"?D("boardNote"):D("dailyNote",{n:Sh})}</p>`),document.querySelectorAll("[data-board]").forEach(e=>e.onclick=()=>Xl(e.dataset.board)),n==="all"?Mp(!0):zh(zl(),!0)}var Av=(n,e)=>({nights:n,wave:e,killed:ie.total.killed+(R?.stats.killed||0),leaked:ie.total.leaked+(R?.stats.leaked||0)});function Vl(n){n&&(ie.diff=n),ie.total={killed:0,leaked:0},ie.run=null,ie.seed=null,ie.charms=[],ie.scale=1,Pt(),rs(1,0)}function Cv(){if(R.daily)return Ev();if(R.state==="won"&&!R.ended){Tv(),R.ended=!0;let n=_f(R);if(ie.best=Math.max(ie.best,R.night),ie.night=R.night+1,ie.bonus=n,ie.seed=null,ie.run=null,ie.scale=R.scale,ie.total.killed+=R.stats.killed,ie.total.leaked+=R.stats.leaked,Pt(),qe("win"),R.night===ui){ie.finished=!0,Pt(),Nt(`
      <h1>${D("mTitle")}</h1>
      <p>${D("mText1")}</p>
      <p>${D("mText2",{k:ie.total.killed,l:ie.total.leaked})}</p>
      <p class="note">${D("mNote")}</p>
      ${qf()}
      ${kh()}
      <div class="acts"><button class="primary" id="nextBtn" disabled>${D("endless")}</button><button id="restartBtn">${D("restart")}</button><button id="menuBtn">${D("menu")}</button></div>`),Wf({nights:ui,wave:0,killed:ie.total.killed,leaked:ie.total.leaked}),$f(),X("nextBtn").onclick=()=>rs(R.night+1,n),X("restartBtn").onclick=Vl,X("menuBtn").onclick=Tn;return}Nt(`
      <h2>${D("wTitle")}</h2>
      <p>${D("wText",{k:R.stats.killed,l:R.stats.leaked})}</p>
      <p>${D("wCarry",{b:n})}</p>
      ${R.night+1===ui?`<p><b>${D("wLast")}</b></p>`:""}
      ${qf()}
      <div class="acts"><button class="primary" id="nextBtn" disabled>${D("nightBtn",{n:R.night+1})}</button><button id="menuBtn">${D("menu")}</button></div>`),X("nextBtn").onclick=()=>rs(R.night+1,n),X("menuBtn").onclick=Tn,$f()}else R.state==="lost"&&!R.ended&&(R.ended=!0,qe("lose"),ie.run=null,ie.life.killed+=R.stats.killed,Pt(),ie.life.killed>=2e3&&Gt("hunter"),Nt(`
      <h2 class="bad">${D("lTitle")}</h2>
      <p>${D("lText",{n:R.night,w:R.wave,k:R.stats.killed})}</p>
      <p class="note">${D("lNote")}</p>
      ${kh()}
      <div class="acts"><button class="primary" id="retryBtn">${D("retry",{n:R.night})}</button><button id="restartBtn">${D("restart")}</button></div>`),Wf(Av(R.night-1,R.wave)),X("retryBtn").onclick=()=>rs(R.night,ie.bonus,R.seed),X("restartBtn").onclick=Vl)}var Ih=new At,Zf=performance.now(),Rs=0;function Zh(n){let e=Math.min(.05,(n-Zf)/1e3);if(Zf=n,_n+=e,R){if(!tt&&R.state==="wave"){let s=is*2;for(let r=0;r<s;r++)R.step(e/2),kl()}else kl();let t=R.offer?gv:4;R.state==="build"&&ie.auto&&!tt?(Rs+=e,Rs>t&&(Rs=0,Hl())):Rs=0;let i=X("offerCount");i&&(i.textContent=R.offer&&ie.auto&&R.state==="build"?D("offerAuto",{s:Math.max(0,Math.ceil(t-Rs))}):""),Pv(e),Rv(e),lp(),Cv(),Wl()}ov(e),On.update(),Jt.render(fi,Bn),requestAnimationFrame(Zh)}var Nl=0;function Rv(n){let e=R.state==="wave"&&R.ruhe<=6,t=e&&R.ruhe<=3;if(document.body.classList.toggle("anxious",e),document.body.classList.toggle("panic",t),Eh(e),!e||tt){Nl=0;return}Nl-=n,Nl<=0&&(Nl=t?.7:1.05,qe("heart"))}function Pv(n){Jy(n);let e=tt?0:n*(R.state==="wave"?is:1);for(let a of R.ghosts){let o=Kn.get(a.id);if(!o)continue;let l=Et(a.x,a.y),c=l.x-o.root.position.x,h=l.z-o.root.position.z;c*c+h*h>1e-6&&(o.g.rotation.y=ai.lerp(o.g.rotation.y,Math.atan2(-h,c),.2)),o.root.position.copy(l),o.phase+=e*3,o.g.position.set(0,o.hover+Math.sin(o.phase)*.07,0),o.anim&&o.anim(o,e,a);let m=Qe[a.type].size*2;o.g.scale.x<m&&o.g.scale.setScalar(Math.min(m,o.g.scale.x+n*3));let f=Qe[a.type].color,d=a.stun>0?16777215:a.burn>0?16752736:a.slow>0?10481888:f;o.body.material.emissiveIntensity=d!==f?.9:o.body.userData.glow,o.body.material.color.setHex(d),o.body.material.opacity=a.visible?o.baseOpacity:.1+.05*Math.sin(_n*5+a.id),o.mark.visible=a.mark>0&&a.visible;let g=a.bf?Object.keys(zt).filter(_=>a.bf[_]>0):[];if(o.aura.visible=g.length>0&&a.visible,o.aura.visible){let _=g[Math.floor(_n*1.5)%g.length];o.aura.material.color.setHex(zt[_].color),o.aura.material.opacity=.55+.3*Math.sin(_n*6+a.id),o.aura.rotation.z+=e*2}if(o.tfg.visible=a.visible&&a.tsh>0,o.tfg.visible){let _=Math.min(1,a.tsh/a.tshMax);o.tfg.scale.x=.68*_,o.tfg.position.x=-.34*(1-_)}if(o.shield&&(o.shield.visible=a.shield>0,o.shield.scale.setScalar(.7+.3*a.shield/a.shieldMax),o.shield.material.opacity=.15+.1*Math.sin(_n*4)),o.extra&&(o.extra.rotation.z+=e*2),o.bar.visible=a.visible,a.visible){let _=R.towers.some(p=>p.aim===a)||a.lastHit!==void 0&&R.waveTime-a.lastHit<.6;o.bar.position.y=m*1.15+.25,o.bar.quaternion.copy(Bn.quaternion),o.bar.scale.setScalar(_?1.55:1.2);let u=Math.max(0,a.hp/a.max);if(o.fg.scale.x=.68*u,o.fg.position.x=-.34*(1-u),o.fg.material.color.setHex(_?16727406:10133677),o.fg.material.opacity=_?1:.6,o.bg.material.opacity=_?.8:.35,o.sfg){let p=Math.max(0,a.shield/a.shieldMax);o.sbg.visible=o.sfg.visible=p>0,o.sfg.scale.x=.68*p,o.sfg.position.x=-.34*(1-p),o.sfg.material.color.setHex(_?4176127:8362668),o.sfg.material.opacity=_?1:.6,o.sbg.material.opacity=_?.8:.35}}}for(let[a,o]of Kn)o.dying>0&&(o.dying-=n,o.g.position.y+=n*2,o.body.material.opacity=Math.max(0,o.dying*1.6),o.bar.visible=!1,o.dying<=0&&(pt.remove(o.root),Kn.delete(a)));for(let a of R.towers){let o=as.get(a.id)||np(a);o.pop>1&&(o.pop=Math.max(1,o.pop-n*2),o.g.scale.setScalar(o.pop));let l=a.level<Pi&&R.mut>=R.upCost(a);if(o.up.visible=l,l){let c=.5+.5*Math.sin(_n*3.2+a.id);o.up.material.opacity=.35+.5*c,o.up.scale.setScalar(1+.12*c)}if(a.type==="lampe"&&a.aim&&a.aim.alive){let c=Math.atan2(-(a.aim.y-a.y),a.aim.x-a.x);o.head.rotation.y=ai.lerp(o.head.rotation.y,c,.25)}else if(a.type==="kette")o.head.rotation.y+=n*.8;else if(a.type==="atem"){o.pulse=Math.max(0,o.pulse-n*1.5);let c=1+Math.sin(_n*1.4)*.08+o.pulse*.25;o.head.userData.orb.scale.setScalar(c),o.head.position.y=Math.sin(_n*1.4)*.04}else a.type==="nachtlicht"?o.glow.material.opacity=.3+Math.sin(_n*2+a.id)*.05:a.type==="tagebuch"&&(o.head.rotation.y+=n*.6,o.head.position.y=.55+Math.sin(_n*1.6+a.id)*.05)}for(let a=xa.length-1;a>=0;a--){let o=xa[a];if(o.life-=n,o.life<=0){pt.remove(o.o),o.o.geometry!==Wh&&o.o.geometry.dispose(),o.o.material.dispose(),xa.splice(a,1);continue}o.update(o,o.life/o.max,n)}let t=Di.userData.items,i=R.state==="build"?1:.25;Di.material.opacity=ai.lerp(Di.material.opacity,.8*i,.05),t.forEach((a,o)=>{a.d=(a.d+n*1.6)%(a.ro.len-1);let l=a.ro.tiles,c=Math.floor(a.d),h=a.d-c,m=l[c],f=l[c+1];Ih.position.copy(Et(m[0]+(f[0]-m[0])*h,m[1]+(f[1]-m[1])*h,.05+Math.sin(_n*4+o)*.04)),Ih.updateMatrix(),Di.setMatrixAt(o,Ih.matrix)}),Di.instanceMatrix.needsUpdate=!0,di.shake>0?(di.shake-=n,di.g.rotation.z=Math.sin(_n*60)*.04*di.shake,di.glow.material.color.setHex(16733542)):(di.g.rotation.z=0,di.glow.material.color.setHex(16765578)),di.glow.material.opacity=.35+Math.min(1,R.ruhe/20)*.35;let s=null;if(Rt&&Zt){let a=R.canBuild(Rt.x,Rt.y)&&R.mut>=Ct[Zt].cost;Un.visible=!0,Un.position.copy(Et(Rt.x,Rt.y,.02)),Un.material.color.setHex(a?8188064:16737911),R.canBuild(Rt.x,Rt.y)&&(s={x:Rt.x,y:Rt.y,r:R.statsFor(Zt,1,null).range})}else nt&&nt.clutter?(Un.visible=!0,Un.position.copy(Et(nt.x,nt.y,.02)),Un.material.color.setHex(16765562)):Un.visible=!1;nt&&!nt.clutter&&(s={x:nt.x,y:nt.y,r:R.stats_(nt).range}),Is.visible=!!s,s&&(Is.position.copy(Et(s.x,s.y,.03)),Is.scale.setScalar(s.r)),Jt.domElement.style.cursor=Zt?"crosshair":Rt&&(R.towerAt(Rt.x,Rt.y)||R.phoneAt(Rt.x,Rt.y)||R.tileAt(Rt.x,Rt.y)===Ri)?"pointer":"grab";for(let[a,o]of ba){if(!R.phones.includes(o.p)){sp(a);continue}let l=.5+.5*Math.sin(_n*9);o.screen.material.color.setHex(zt[o.p.kind].color).offsetHSL(0,0,.15*l),o.glow.material.opacity=.4+.5*l,o.ring.material.opacity=.2+.2*l,o.g.position.y=Math.abs(Math.sin(_n*18))*.03*l}let r=R.light.t>0?Math.min(1,R.light.t*2):0;if(R.weather==="gewitter"&&R.state==="wave"&&!tt&&!jf&&(Ul-=n,Ul<=0&&(Ul=7+Math.random()*9,Cs=.35,setTimeout(()=>qe("thunder"),250))),Cs>0&&(Cs-=n,r=Math.max(r,Cs>.2||Cs>.05&&Cs<.12?1.3:0)),Nh.intensity=ai.lerp(Nh.intensity,.9+r*1.6,.25),Uh.intensity=ai.lerp(Uh.intensity,.6+r*1,.25),ya){let a=ya.geometry.attributes.position;for(let o=0;o<a.count;o++){let l=a.getY(o)-n*9;l<0&&(l+=9),a.setY(o,l)}a.needsUpdate=!0}}window.NL={get game(){return R},startDaily:Ta,unlock:Gt,achScreen:Sp,boardScreen:Xl,get save(){return ie},lb:gn,titleScreen:()=>Tn(),startNight:rs,startWave:Hl,setBuild:ss,select:wn,renderer:Jt,scene:fi,camera:Bn,controls:On,frame:()=>Zh(performance.now())};var wp=X("build").textContent.includes("__BUILD"),Lh=X("ver").dataset.sha||"",Tp=null,Dh=!1;async function Iv(){if(!(wp||Dh||!Lh||Lh.includes("__"))){Dh=!0;try{let n=await fetch("version.json?t="+Date.now(),{cache:"no-store"});if(n.ok){let e=await n.json();e.sha&&e.sha!==Lh&&e.sha!==Tp&&Lv(e.sha)}}catch{}finally{Dh=!1}}}function Lv(n){if(!R||R.state!=="build"||X("overlay").classList.contains("on"))return;let e=tt;tt=!0,Nt(`<h2>${D("updTitle")}</h2><p>${D("updText")}</p>
    <div class="acts"><button id="updLater">${D("updLater")}</button><button class="primary" id="updNow">${D("updNow")}</button></div>`),X("updNow").onclick=()=>{Gl="",Wl(),Pt(),location.reload()},X("updLater").onclick=()=>{Tp=n,Nt(null),tt=e}}function Ep(){wp&&(X("build").textContent=D("local"))}Ep();Tn();requestAnimationFrame(Zh);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
